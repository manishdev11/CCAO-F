import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_QUESTIONS,
  EXAM_DOMAINS,
  QUESTION_BY_ID,
  isAnswerCorrect,
  shuffleArray,
} from '../data/questions';
import {
  ActiveSession,
  AttemptRecord,
  ExamDomain,
  OptionKey,
  PersistedProgress,
  QuestionStat,
  SessionMode,
} from '../types/exam';

const STORAGE_KEY = 'ccao_f_exam_center_v1';

const DEFAULT_PROGRESS: PersistedProgress = {
  version: 1,
  attempts: [],
  questionStats: {},
  bookmarkedIds: [],
  activeSession: null,
};

function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      version: 1,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      questionStats:
        parsed.questionStats && typeof parsed.questionStats === 'object'
          ? parsed.questionStats
          : {},
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      activeSession: parsed.activeSession ?? null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export interface TimedExamConfig {
  count: number;
  durationMinutes: number;
  shuffle: boolean;
  passingScorePercent: number;
}

export interface StudySessionConfig {
  questionIds: number[];
  title: string;
  mode: SessionMode;
  shuffle?: boolean;
}

export interface DomainReadinessRow {
  domain: ExamDomain;
  total: number;
  answered: number;
  mastered: number;
  missed: number;
  accuracyPercent: number | null;
}

export function useExamStore() {
  const [progress, setProgress] = useState<PersistedProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [progress]);

  const startTimedExam = useCallback((config: TimedExamConfig) => {
    const allIds = ALL_QUESTIONS.map((q) => q.id);
    const pool = config.shuffle ? shuffleArray(allIds) : allIds;
    const selectedIds = pool.slice(0, Math.min(config.count, allIds.length));

    const session: ActiveSession = {
      id: `session_${Date.now()}`,
      mode: 'timed',
      title:
        selectedIds.length === ALL_QUESTIONS.length
          ? 'Full Timed Exam (81 Questions)'
          : `Timed Exam (${selectedIds.length} Questions)`,
      questionIds: selectedIds,
      currentIndex: 0,
      answers: {},
      checkedIds: [],
      flaggedIds: [],
      eliminatedOptions: {},
      startedAt: new Date().toISOString(),
      elapsedSeconds: 0,
      durationLimitSeconds: config.durationMinutes * 60,
      passingScorePercent: config.passingScorePercent,
      isPaused: false,
    };

    setProgress((prev) => ({ ...prev, activeSession: session }));
    return session;
  }, []);

  const startStudySession = useCallback((config: StudySessionConfig) => {
    if (config.questionIds.length === 0) return null;
    const orderedIds = config.shuffle ? shuffleArray(config.questionIds) : [...config.questionIds];

    const session: ActiveSession = {
      id: `session_${Date.now()}`,
      mode: config.mode,
      title: config.title,
      questionIds: orderedIds,
      currentIndex: 0,
      answers: {},
      checkedIds: [],
      flaggedIds: [],
      eliminatedOptions: {},
      startedAt: new Date().toISOString(),
      elapsedSeconds: 0,
      durationLimitSeconds: null,
      passingScorePercent: 75,
      isPaused: false,
    };

    setProgress((prev) => ({ ...prev, activeSession: session }));
    return session;
  }, []);

  const setCurrentIndex = useCallback((index: number) => {
    setProgress((prev) => {
      if (!prev.activeSession) return prev;
      const clamped = Math.max(0, Math.min(index, prev.activeSession.questionIds.length - 1));
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          currentIndex: clamped,
        },
      };
    });
  }, []);

  const selectOption = useCallback((questionId: number, optionKey: OptionKey) => {
    setProgress((prev) => {
      const session = prev.activeSession;
      if (!session) return prev;
      // Lock editing once checked in non-timed modes
      if (session.mode !== 'timed' && session.checkedIds.includes(questionId)) {
        return prev;
      }

      const question = QUESTION_BY_ID[questionId];
      if (!question) return prev;

      const existing = session.answers[questionId] ?? [];
      let nextSelection: OptionKey[];

      if (question.requiredSelections === 1) {
        nextSelection = [optionKey];
      } else if (existing.includes(optionKey)) {
        nextSelection = existing.filter((k) => k !== optionKey);
      } else if (existing.length < question.requiredSelections) {
        nextSelection = [...existing, optionKey];
      } else {
        // Keep ergonomics smooth: replace oldest selected option with newest
        nextSelection = [...existing.slice(1), optionKey];
      }

      return {
        ...prev,
        activeSession: {
          ...session,
          answers: {
            ...session.answers,
            [questionId]: nextSelection,
          },
        },
      };
    });
  }, []);

  const clearSelection = useCallback((questionId: number) => {
    setProgress((prev) => {
      const session = prev.activeSession;
      if (!session) return prev;
      if (session.mode !== 'timed' && session.checkedIds.includes(questionId)) {
        return prev;
      }
      const nextAnswers = { ...session.answers };
      delete nextAnswers[questionId];
      return {
        ...prev,
        activeSession: {
          ...session,
          answers: nextAnswers,
        },
      };
    });
  }, []);

  const toggleEliminateOption = useCallback((questionId: number, optionKey: OptionKey) => {
    setProgress((prev) => {
      const session = prev.activeSession;
      if (!session) return prev;
      const current = session.eliminatedOptions[questionId] ?? [];
      const next = current.includes(optionKey)
        ? current.filter((k) => k !== optionKey)
        : [...current, optionKey];
      return {
        ...prev,
        activeSession: {
          ...session,
          eliminatedOptions: {
            ...session.eliminatedOptions,
            [questionId]: next,
          },
        },
      };
    });
  }, []);

  const toggleFlag = useCallback((questionId: number) => {
    setProgress((prev) => {
      const session = prev.activeSession;
      if (!session) return prev;
      const exists = session.flaggedIds.includes(questionId);
      const nextFlags = exists
        ? session.flaggedIds.filter((id) => id !== questionId)
        : [...session.flaggedIds, questionId];
      return {
        ...prev,
        activeSession: {
          ...session,
          flaggedIds: nextFlags,
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: number) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      const nextBookmarks = exists
        ? prev.bookmarkedIds.filter((id) => id !== questionId)
        : [...prev.bookmarkedIds, questionId].sort((a, b) => a - b);
      return {
        ...prev,
        bookmarkedIds: nextBookmarks,
      };
    });
  }, []);

  const recordQuestionResult = useCallback((questionId: number, correct: boolean) => {
    setProgress((prev) => {
      const existingStat: QuestionStat | undefined = prev.questionStats[questionId];
      const updatedStat: QuestionStat = {
        attempts: (existingStat?.attempts ?? 0) + 1,
        correct: (existingStat?.correct ?? 0) + (correct ? 1 : 0),
        lastResult: correct ? 'correct' : 'incorrect',
        lastAnsweredAt: new Date().toISOString(),
      };
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: updatedStat,
        },
      };
    });
  }, []);

  const checkStudyAnswer = useCallback((questionId: number) => {
    setProgress((prev) => {
      const session = prev.activeSession;
      if (!session || session.mode === 'timed') return prev;
      if (session.checkedIds.includes(questionId)) return prev;

      const question = QUESTION_BY_ID[questionId];
      if (!question) return prev;
      const selected = session.answers[questionId];
      if (!selected || selected.length === 0) return prev;

      const correct = isAnswerCorrect(question, selected);
      const existingStat: QuestionStat | undefined = prev.questionStats[questionId];
      const updatedStat: QuestionStat = {
        attempts: (existingStat?.attempts ?? 0) + 1,
        correct: (existingStat?.correct ?? 0) + (correct ? 1 : 0),
        lastResult: correct ? 'correct' : 'incorrect',
        lastAnsweredAt: new Date().toISOString(),
      };

      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: updatedStat,
        },
        activeSession: {
          ...session,
          checkedIds: [...session.checkedIds, questionId],
        },
      };
    });
  }, []);

  const togglePause = useCallback(() => {
    setProgress((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          isPaused: !prev.activeSession.isPaused,
        },
      };
    });
  }, []);

  const tickSecond = useCallback(() => {
    setProgress((prev) => {
      if (!prev.activeSession || prev.activeSession.isPaused) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          elapsedSeconds: prev.activeSession.elapsedSeconds + 1,
        },
      };
    });
  }, []);

  const submitActiveSession = useCallback((): AttemptRecord | null => {
    const session = progress.activeSession;
    if (!session) return null;

    const now = new Date().toISOString();
    let correctCount = 0;

    for (const qId of session.questionIds) {
      const question = QUESTION_BY_ID[qId];
      if (!question) continue;
      const selected = session.answers[qId];
      if (isAnswerCorrect(question, selected)) {
        correctCount += 1;
      }
    }

    const totalQuestions = session.questionIds.length;
    const percentage =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    const createdAttempt: AttemptRecord = {
      id: `attempt_${Date.now()}`,
      completedAt: now,
      mode: session.mode,
      title: session.title,
      questionIds: session.questionIds,
      answers: session.answers,
      flaggedIds: session.flaggedIds,
      totalQuestions,
      correctCount,
      percentage,
      passingScorePercent: session.passingScorePercent,
      passed: percentage >= session.passingScorePercent,
      durationSeconds: session.elapsedSeconds,
    };

    setProgress((prev) => {
      const currentSession = prev.activeSession;
      if (!currentSession) return prev;

      const nextStats = { ...prev.questionStats };

      for (const qId of currentSession.questionIds) {
        const question = QUESTION_BY_ID[qId];
        if (!question) continue;
        const selected = currentSession.answers[qId];
        const correct = isAnswerCorrect(question, selected);

        const alreadyCheckedInStudy =
          currentSession.mode !== 'timed' && currentSession.checkedIds.includes(qId);

        const shouldRecordStat =
          currentSession.mode === 'timed' ||
          (selected && selected.length > 0 && !alreadyCheckedInStudy);

        if (shouldRecordStat) {
          const existing = nextStats[qId];
          nextStats[qId] = {
            attempts: (existing?.attempts ?? 0) + 1,
            correct: (existing?.correct ?? 0) + (correct ? 1 : 0),
            lastResult: correct ? 'correct' : 'incorrect',
            lastAnsweredAt: now,
          };
        }
      }

      return {
        ...prev,
        questionStats: nextStats,
        attempts: [createdAttempt, ...prev.attempts],
        activeSession: null,
      };
    });

    return createdAttempt;
  }, [progress.activeSession]);

  const discardActiveSession = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      activeSession: null,
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const derived = useMemo(() => {
    const masteredIds: number[] = [];
    const missedIds: number[] = [];
    const unseenIds: number[] = [];

    for (const q of ALL_QUESTIONS) {
      const stat = progress.questionStats[q.id];
      if (!stat) {
        unseenIds.push(q.id);
      } else if (stat.lastResult === 'correct') {
        masteredIds.push(q.id);
      } else {
        missedIds.push(q.id);
      }
    }

    const timedAttempts = progress.attempts.filter((a) => a.mode === 'timed');
    const averageScorePool = timedAttempts.length > 0 ? timedAttempts : progress.attempts;
    const averageScorePercent =
      averageScorePool.length > 0
        ? Math.round(
            averageScorePool.reduce((sum, item) => sum + item.percentage, 0) /
              averageScorePool.length
          )
        : null;

    const domainBreakdown: DomainReadinessRow[] = EXAM_DOMAINS.map((domain) => {
      const domainQuestions = ALL_QUESTIONS.filter((q) => q.domain === domain);
      let answered = 0;
      let mastered = 0;
      let missed = 0;

      for (const q of domainQuestions) {
        const stat = progress.questionStats[q.id];
        if (stat) {
          answered += 1;
          if (stat.lastResult === 'correct') mastered += 1;
          else missed += 1;
        }
      }

      return {
        domain,
        total: domainQuestions.length,
        answered,
        mastered,
        missed,
        accuracyPercent: answered > 0 ? Math.round((mastered / answered) * 100) : null,
      };
    });

    return {
      masteredIds,
      missedIds,
      unseenIds,
      averageScorePercent,
      timedAttemptsCount: timedAttempts.length,
      domainBreakdown,
    };
  }, [progress.attempts, progress.questionStats]);

  return {
    progress,
    derived,
    startTimedExam,
    startStudySession,
    setCurrentIndex,
    selectOption,
    clearSelection,
    toggleEliminateOption,
    toggleFlag,
    toggleBookmark,
    recordQuestionResult,
    checkStudyAnswer,
    togglePause,
    tickSecond,
    submitActiveSession,
    discardActiveSession,
    resetAllProgress,
  };
}

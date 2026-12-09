import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  Moon,
  Pause,
  Play,
  Strikethrough,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  QUESTION_BY_ID,
  formatOptionKeys,
  isAnswerCorrect,
} from '../data/questions';
import { ThemeMode } from '../hooks/useTheme';
import { ActiveSession, OptionKey } from '../types/exam';
import { formatClock, getModeLabel } from '../utils/formatters';

interface TestRunnerViewProps {
  session: ActiveSession;
  bookmarkedIds: number[];
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectOption: (questionId: number, key: OptionKey) => void;
  onClearSelection: (questionId: number) => void;
  onToggleEliminate: (questionId: number, key: OptionKey) => void;
  onToggleFlag: (questionId: number) => void;
  onToggleBookmark: (questionId: number) => void;
  onCheckAnswer: (questionId: number) => void;
  onNavigateIndex: (index: number) => void;
  onTogglePause: () => void;
  onTickSecond: () => void;
  onSubmitSession: () => void;
  onExitToDashboard: () => void;
}

type MatrixFilter = 'all' | 'unanswered' | 'flagged';

export function TestRunnerView({
  session,
  bookmarkedIds,
  theme,
  onToggleTheme,
  onSelectOption,
  onClearSelection,
  onToggleEliminate,
  onToggleFlag,
  onToggleBookmark,
  onCheckAnswer,
  onNavigateIndex,
  onTogglePause,
  onTickSecond,
  onSubmitSession,
  onExitToDashboard,
}: TestRunnerViewProps) {
  const [matrixFilter, setMatrixFilter] = useState<MatrixFilter>('all');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const isTimed = session.mode === 'timed';
  const currentQuestionId = session.questionIds[session.currentIndex];
  const question = QUESTION_BY_ID[currentQuestionId];
  const selectedKeys = session.answers[currentQuestionId] ?? [];
  const eliminatedKeys = session.eliminatedOptions[currentQuestionId] ?? [];
  const isChecked = !isTimed && session.checkedIds.includes(currentQuestionId);
  const isFlagged = session.flaggedIds.includes(currentQuestionId);
  const isBookmarked = bookmarkedIds.includes(currentQuestionId);

  const remainingSeconds =
    session.durationLimitSeconds !== null
      ? Math.max(0, session.durationLimitSeconds - session.elapsedSeconds)
      : null;

  const isLowTime = remainingSeconds !== null && remainingSeconds <= 300;

  useEffect(() => {
    if (session.isPaused) return;
    const interval = window.setInterval(() => {
      onTickSecond();
    }, 1000);
    return () => window.clearInterval(interval);
  }, [session.isPaused, onTickSecond]);

  useEffect(() => {
    if (isTimed && remainingSeconds === 0 && session.durationLimitSeconds !== null) {
      onSubmitSession();
    }
  }, [isTimed, remainingSeconds, session.durationLimitSeconds, onSubmitSession]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (session.isPaused || showSubmitModal) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (!question) return;

      const keyUpper = e.key.toUpperCase();
      const optionMap: Record<string, OptionKey> = {
        A: 'A',
        B: 'B',
        C: 'C',
        D: 'D',
        E: 'E',
        '1': 'A',
        '2': 'B',
        '3': 'C',
        '4': 'D',
        '5': 'E',
      };

      if (optionMap[keyUpper]) {
        const optKey = optionMap[keyUpper];
        if (question.options.some((o) => o.key === optKey)) {
          e.preventDefault();
          onSelectOption(question.id, optKey);
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (session.currentIndex < session.questionIds.length - 1) {
          onNavigateIndex(session.currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (session.currentIndex > 0) {
          onNavigateIndex(session.currentIndex - 1);
        }
      } else if (keyUpper === 'F') {
        e.preventDefault();
        onToggleFlag(question.id);
      } else if (keyUpper === 'B') {
        e.preventDefault();
        onToggleBookmark(question.id);
      } else if (e.key === 'Enter') {
        if (!isTimed && !isChecked && selectedKeys.length === question.requiredSelections) {
          e.preventDefault();
          onCheckAnswer(question.id);
        } else if (
          (!isTimed && isChecked) ||
          (isTimed && selectedKeys.length === question.requiredSelections)
        ) {
          if (session.currentIndex < session.questionIds.length - 1) {
            e.preventDefault();
            onNavigateIndex(session.currentIndex + 1);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    question,
    session.isPaused,
    session.currentIndex,
    session.questionIds.length,
    showSubmitModal,
    isTimed,
    isChecked,
    selectedKeys.length,
    onSelectOption,
    onNavigateIndex,
    onToggleFlag,
    onToggleBookmark,
    onCheckAnswer,
  ]);

  const summary = useMemo(() => {
    let answered = 0;
    let firstUnansweredIndex = -1;
    let firstFlaggedIndex = -1;

    session.questionIds.forEach((qId, idx) => {
      const q = QUESTION_BY_ID[qId];
      const ans = session.answers[qId] ?? [];
      const isComplete = q ? ans.length >= q.requiredSelections : ans.length > 0;
      if (isComplete) {
        answered += 1;
      } else if (firstUnansweredIndex === -1) {
        firstUnansweredIndex = idx;
      }
      if (session.flaggedIds.includes(qId) && firstFlaggedIndex === -1) {
        firstFlaggedIndex = idx;
      }
    });

    return {
      total: session.questionIds.length,
      answered,
      unanswered: session.questionIds.length - answered,
      flagged: session.flaggedIds.length,
      firstUnansweredIndex,
      firstFlaggedIndex,
    };
  }, [session.questionIds, session.answers, session.flaggedIds]);

  const filteredMatrixItems = useMemo(() => {
    return session.questionIds
      .map((qId, index) => ({ qId, index }))
      .filter(({ qId }) => {
        const q = QUESTION_BY_ID[qId];
        const ans = session.answers[qId] ?? [];
        const isComplete = q ? ans.length >= q.requiredSelections : ans.length > 0;
        if (matrixFilter === 'unanswered') return !isComplete;
        if (matrixFilter === 'flagged') return session.flaggedIds.includes(qId);
        return true;
      });
  }, [session.questionIds, session.answers, session.flaggedIds, matrixFilter]);

  if (!question) {
    return null;
  }

  const isSelectionComplete = selectedKeys.length === question.requiredSelections;
  const checkedCorrect = isChecked ? isAnswerCorrect(question, selectedKeys) : false;
  const completionPct =
    summary.total > 0 ? Math.round((summary.answered / summary.total) * 100) : 0;

  const renderNavigatorBody = () => (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-[#0F172A] dark:text-white">
          Question Navigator
        </h2>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {summary.answered}/{summary.total} done
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800">
        {(
          [
            { id: 'all', label: `All (${summary.total})` },
            { id: 'unanswered', label: `Open (${summary.unanswered})` },
            { id: 'flagged', label: `Flag (${summary.flagged})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMatrixFilter(tab.id)}
            className={`py-1.5 px-1 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              matrixFilter === tab.id
                ? 'bg-white dark:bg-slate-800 text-[#0F2744] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Number Grid */}
      {filteredMatrixItems.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
          No questions match this filter.
        </p>
      ) : (
        <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-6 gap-1.5 max-h-[340px] overflow-y-auto pr-1">
          {filteredMatrixItems.map(({ qId, index }) => {
            const qItem = QUESTION_BY_ID[qId];
            const ans = session.answers[qId] ?? [];
            const isComplete = qItem ? ans.length >= qItem.requiredSelections : ans.length > 0;
            const itemFlagged = session.flaggedIds.includes(qId);
            const itemChecked = !isTimed && session.checkedIds.includes(qId);
            const itemCorrect = itemChecked && qItem ? isAnswerCorrect(qItem, ans) : false;
            const isCurrent = index === session.currentIndex;

            let tileStyle =
              'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#0F2744] dark:hover:border-sky-400';
            if (itemChecked) {
              tileStyle = itemCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600/80 dark:border-emerald-500/70 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/60 border-rose-600/80 dark:border-rose-500/70 text-rose-800 dark:text-rose-300';
            } else if (isComplete) {
              tileStyle =
                'bg-[#0F2744] dark:bg-sky-500 border-[#0F2744] dark:border-sky-500 text-white dark:text-slate-950';
            } else if (ans.length > 0) {
              tileStyle =
                'bg-sky-50 dark:bg-sky-950/50 border-[#0369A1] dark:border-sky-400 text-[#0F2744] dark:text-sky-300';
            }

            return (
              <button
                key={qId}
                type="button"
                onClick={() => {
                  onNavigateIndex(index);
                  setMobileDrawerOpen(false);
                }}
                aria-label={`Question ${index + 1}${itemFlagged ? ', flagged' : ''}${
                  isComplete ? ', answered' : ', unanswered'
                }`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`relative h-9 rounded-lg text-xs font-mono font-medium border transition-all tabular-nums cursor-pointer ${tileStyle} ${
                  isCurrent
                    ? 'ring-2 ring-[#0284C7] dark:ring-sky-400 ring-offset-1 dark:ring-offset-[#111827]'
                    : ''
                }`}
              >
                {index + 1}
                {itemFlagged && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-500"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#0F2744] dark:bg-sky-500 inline-block" />
          Answered
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 inline-block" />
          Open
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm border border-slate-300 dark:border-slate-700 relative inline-block bg-white dark:bg-slate-900">
            <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500" />
          </span>
          Flagged
        </span>
        {!isTimed && (
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-50 dark:bg-emerald-950 border border-emerald-600 inline-block" />
              Correct
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-rose-50 dark:bg-rose-950 border border-rose-600 inline-block" />
              Incorrect
            </span>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => setShowSubmitModal(true)}
        className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
      >
        {isTimed ? 'Review & Submit Exam' : 'Finish & View Score Report'}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen app-canvas flex flex-col">
      {/* Focused Frosted Proctoring Header + Bottom Progress Rail */}
      <header className="sticky top-0 z-30 bg-white/85 dark:bg-[#090D16]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onExitToDashboard}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F2744] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Save & Exit</span>
            </button>
            <span
              className="hidden sm:inline text-slate-300 dark:text-slate-700"
              aria-hidden="true"
            >
              |
            </span>
            <div className="truncate text-sm font-semibold text-[#0F172A] dark:text-white">
              {session.title}
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            {/* Live Clock */}
            <div
              className={`inline-flex items-center gap-2 font-mono text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'text-[#B91C1C] dark:text-rose-400'
                  : 'text-[#0F2744] dark:text-sky-400'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {remainingSeconds !== null
                  ? formatClock(remainingSeconds)
                  : formatClock(session.elapsedSeconds)}
              </span>
              {isLowTime && (
                <span className="hidden md:inline font-sans text-xs font-medium">Low Time</span>
              )}
            </div>

            {isTimed && (
              <button
                type="button"
                onClick={onTogglePause}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg whitespace-nowrap cursor-pointer"
              >
                {session.isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="font-mono tabular-nums">
                {session.currentIndex + 1}/{summary.total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-lg active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              {isTimed ? 'Submit Exam' : 'Finish Session'}
            </button>
          </div>
        </div>

        {/* Integrated 2px Session Completion Rail */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden"
        >
          <div
            className="h-full bg-[#0F2744] dark:bg-sky-400 transition-all duration-300 ease-out"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </header>

      {/* Main Two-Zone Workspace */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Active Question Sheet (~68%) */}
          <motion.section
            key={question.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-6"
          >
            {/* Quiet Unboxed Metadata Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-[#0F2744] dark:text-sky-400 tabular-nums">
                  Question {session.currentIndex + 1} of {summary.total}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">Bank #{question.id}</span>
                <span aria-hidden="true">·</span>
                <span>{getModeLabel(session.mode)}</span>
                <span aria-hidden="true">·</span>
                <span>{question.domain}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFlag(question.id)}
                  aria-pressed={isFlagged}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    isFlagged
                      ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500/70 text-amber-800 dark:text-amber-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current' : ''}`} />
                  {isFlagged ? 'Flagged' : 'Flag'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(question.id)}
                  aria-pressed={isBookmarked}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    isBookmarked
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-[#0F2744] dark:border-sky-400 text-[#0F2744] dark:text-sky-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  {isBookmarked ? 'Saved' : 'Bookmark'}
                </button>
              </div>
            </div>

            {/* Question Stem */}
            <div className="space-y-4">
              <p className="text-[16px] sm:text-[17px] text-[#0F172A] dark:text-slate-100 leading-[1.68] max-w-[68ch]">
                {question.prompt}
              </p>

              {/* Sequence / Ordering Candidate Steps */}
              {question.steps && (
                <ol className="bg-slate-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-2.5 text-sm text-slate-800 dark:text-slate-200 max-w-[68ch]">
                  {question.steps.map((step) => (
                    <li key={step.label} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0F2744] dark:text-sky-400 pt-0.5 shrink-0 tabular-nums">
                        {step.label}
                      </span>
                      <span className="leading-relaxed">{step.text}</span>
                    </li>
                  ))}
                </ol>
              )}

              {/* Selection Rule Prompt */}
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {question.requiredSelections === 2 ? (
                    <>
                      Select exactly two options{' '}
                      <span className="font-mono text-[#0369A1] dark:text-sky-400 tabular-nums">
                        ({selectedKeys.length}/2 selected)
                      </span>
                    </>
                  ) : (
                    'Select one option'
                  )}
                </span>
                <span className="hidden sm:inline text-slate-400 dark:text-slate-500">
                  Right-click any option to strike out
                </span>
              </div>
            </div>

            {/* Answer Option Rows */}
            <div
              role={question.requiredSelections === 1 ? 'radiogroup' : 'group'}
              aria-label="Answer choices"
              className="space-y-2.5"
            >
              {question.options.map((option) => {
                const isSelected = selectedKeys.includes(option.key);
                const isEliminated = eliminatedKeys.includes(option.key);
                const isCorrectKey = question.correctAnswers.includes(option.key);

                let rowClass =
                  'bg-white dark:bg-slate-900/60 border-slate-200/90 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 text-[#0F172A] dark:text-slate-100';
                let keyClass =
                  'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                let stateLabel: { text: string; tone: 'correct' | 'incorrect' } | null = null;

                if (isChecked) {
                  if (isCorrectKey && isSelected) {
                    rowClass =
                      'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    keyClass =
                      'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-500';
                    stateLabel = { text: 'Correct', tone: 'correct' };
                  } else if (isCorrectKey && !isSelected) {
                    rowClass =
                      'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    keyClass =
                      'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-500';
                    stateLabel = { text: 'Answer Key', tone: 'correct' };
                  } else if (!isCorrectKey && isSelected) {
                    rowClass =
                      'bg-rose-50/90 dark:bg-rose-950/45 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                    keyClass =
                      'bg-rose-600 dark:bg-rose-500 text-white border-rose-600 dark:border-rose-500';
                    stateLabel = { text: 'Incorrect', tone: 'incorrect' };
                  } else {
                    rowClass =
                      'bg-white dark:bg-slate-900/30 border-slate-200/70 dark:border-slate-800/70 text-slate-400 dark:text-slate-500';
                    keyClass =
                      'bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800';
                  }
                } else if (isSelected) {
                  rowClass =
                    'bg-sky-50/75 dark:bg-sky-950/40 border-[#0F2744] dark:border-sky-400 text-[#0F172A] dark:text-white shadow-[0_0_0_1px_rgba(15,39,68,0.12)] dark:shadow-[0_0_0_1px_rgba(56,189,248,0.2)]';
                  keyClass =
                    'bg-[#0F2744] dark:bg-sky-400 text-white dark:text-slate-950 border-[#0F2744] dark:border-sky-400';
                }

                return (
                  <div
                    key={option.key}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      onToggleEliminate(question.id, option.key);
                    }}
                    className={`group flex items-stretch rounded-xl border transition-all duration-150 ${rowClass}`}
                  >
                    <button
                      type="button"
                      disabled={isChecked}
                      onClick={() => onSelectOption(question.id, option.key)}
                      aria-pressed={isSelected}
                      className="flex-1 flex items-start gap-3.5 p-4 text-left cursor-pointer disabled:cursor-default"
                    >
                      <span
                        className={`mt-0.5 w-7 h-7 rounded-lg border font-mono text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${keyClass}`}
                      >
                        {option.key}
                      </span>

                      <span
                        className={`flex-1 text-[15px] leading-relaxed ${
                          isEliminated && !isChecked
                            ? 'line-through text-slate-400 dark:text-slate-600'
                            : ''
                        }`}
                      >
                        {option.text}
                      </span>

                      {stateLabel && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 pt-1 ${
                            stateLabel.tone === 'correct'
                              ? 'text-[#047857] dark:text-emerald-400'
                              : 'text-[#B91C1C] dark:text-rose-400'
                          }`}
                        >
                          {stateLabel.tone === 'correct' ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <X className="w-3.5 h-3.5" />
                          )}
                          {stateLabel.text}
                        </span>
                      )}
                    </button>

                    {!isChecked && (
                      <button
                        type="button"
                        onClick={() => onToggleEliminate(question.id, option.key)}
                        title={
                          isEliminated
                            ? `Restore option ${option.key}`
                            : `Cross out option ${option.key}`
                        }
                        aria-label={
                          isEliminated
                            ? `Restore option ${option.key}`
                            : `Cross out option ${option.key}`
                        }
                        aria-pressed={isEliminated}
                        className={`px-3 border-l border-slate-200/70 dark:border-slate-800/80 flex items-center justify-center rounded-r-xl transition-colors cursor-pointer ${
                          isEliminated
                            ? 'text-[#0F2744] dark:text-sky-400 bg-slate-100/90 dark:bg-slate-800'
                            : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <Strikethrough className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Study / Drill Mode Instant Answer-Key Verification Bar */}
            {isChecked && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
                role="status"
                className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  checkedCorrect
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600/80 dark:border-emerald-500/70 text-emerald-950 dark:text-emerald-100'
                    : 'bg-rose-50/90 dark:bg-rose-950/45 border-rose-600/80 dark:border-rose-500/70 text-rose-950 dark:text-rose-100'
                }`}
              >
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  {checkedCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#047857] dark:text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#B91C1C] dark:text-rose-400 shrink-0" />
                  )}
                  <span>
                    {checkedCorrect
                      ? 'Correct — Matches Official PDF Answer Key'
                      : 'Incorrect — Review Official PDF Answer Key'}
                  </span>
                </div>
                <div className="text-xs font-mono tabular-nums flex items-center gap-3">
                  <span>Your answer: {formatOptionKeys(selectedKeys)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold">
                    Answer Key: {formatOptionKeys(question.correctAnswers)}
                  </span>
                </div>
              </motion.div>
            )}

            {/* Bottom Controls */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={session.currentIndex === 0}
                  onClick={() => onNavigateIndex(session.currentIndex - 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </button>

                {!isChecked && selectedKeys.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onClearSelection(question.id)}
                    className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {!isTimed && !isChecked && (
                  <button
                    type="button"
                    disabled={!isSelectionComplete}
                    onClick={() => onCheckAnswer(question.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0369A1] hover:bg-[#0284C7] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 disabled:opacity-45 disabled:cursor-not-allowed rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    Check Answer
                  </button>
                )}

                {session.currentIndex < summary.total - 1 ? (
                  <button
                    type="button"
                    onClick={() => onNavigateIndex(session.currentIndex + 1)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer ${
                      isTimed || isChecked
                        ? 'text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950'
                        : 'text-[#0F2744] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
                  >
                    {isTimed ? 'Review & Submit' : 'View Score Report'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <p className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:block">
              Shortcuts: A–E or 1–5 select · Left / Right arrows move · F flag · B bookmark · Enter
              check or advance
            </p>
          </motion.section>

          {/* Right Zone: Desktop Navigator Deck (~32%) */}
          <aside className="hidden lg:block lg:col-span-4 bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5 sticky top-22">
            {renderNavigatorBody()}
          </aside>
        </div>
      </main>

      {/* Mobile Navigator Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Question navigator"
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
        >
          <div className="bg-white dark:bg-[#111827] w-full max-w-sm h-full p-5 overflow-y-auto space-y-4 border-l border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="font-display text-base font-semibold text-[#0F172A] dark:text-white">
                Navigator
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigator"
                className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderNavigatorBody()}
          </div>
        </div>
      )}

      {/* Paused Exam Shield */}
      {session.isPaused && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 text-center shadow-xl">
            <h2 id="pause-title" className="text-lg font-semibold text-[#0F172A] dark:text-white">
              Exam Timer Paused
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Questions are hidden while the countdown timer is paused. Your selections remain
              saved locally.
            </p>
            <div className="font-mono text-2xl font-semibold text-[#0F2744] dark:text-sky-400 tabular-nums">
              {remainingSeconds !== null
                ? formatClock(remainingSeconds)
                : formatClock(session.elapsedSeconds)}
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExitToDashboard}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
              >
                Save & Exit
              </button>
              <button
                type="button"
                onClick={onTogglePause}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Resume Exam
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pre-Submission Checklist Modal */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="space-y-1">
              <h2
                id="submit-dialog-title"
                className="text-lg font-semibold text-[#0F172A] dark:text-white"
              >
                {isTimed ? 'Submit Exam for Grading?' : 'Finish Practice Session?'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Review your completion checklist before generating your official Answer-Key score
                report.
              </p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900/70 text-center">
              <div className="p-3">
                <p className="font-mono text-lg font-semibold text-[#0F2744] dark:text-white tabular-nums">
                  {summary.answered}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Answered</p>
              </div>
              <div className="p-3">
                <p
                  className={`font-mono text-lg font-semibold tabular-nums ${
                    summary.unanswered > 0
                      ? 'text-[#B91C1C] dark:text-rose-400'
                      : 'text-[#047857] dark:text-emerald-400'
                  }`}
                >
                  {summary.unanswered}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Open</p>
              </div>
              <div className="p-3">
                <p className="font-mono text-lg font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                  {summary.flagged}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Flagged</p>
              </div>
            </div>

            {(summary.unanswered > 0 || summary.flagged > 0) && (
              <div className="flex flex-wrap gap-2">
                {summary.firstUnansweredIndex !== -1 && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigateIndex(summary.firstUnansweredIndex);
                      setShowSubmitModal(false);
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-[#0369A1] dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 rounded-lg cursor-pointer"
                  >
                    Jump to First Open (#{summary.firstUnansweredIndex + 1})
                  </button>
                )}
                {summary.firstFlaggedIndex !== -1 && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigateIndex(summary.firstFlaggedIndex);
                      setShowSubmitModal(false);
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg cursor-pointer"
                  >
                    Jump to First Flagged (#{summary.firstFlaggedIndex + 1})
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer"
              >
                Return to Questions
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitModal(false);
                  onSubmitSession();
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl cursor-pointer"
              >
                Submit & Score
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

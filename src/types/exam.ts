export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type ExamDomain =
  | 'Prompting & Iteration'
  | 'Claude Features & Projects'
  | 'Model Selection & Capabilities'
  | 'Verification & Output Quality'
  | 'Workflow Integration & Optimization'
  | 'Governance, Ethics & Escalation';

export type QuestionType = 'single' | 'multi';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface ExamQuestion {
  id: number;
  domain: ExamDomain;
  type: QuestionType;
  requiredSelections: 1 | 2;
  isSequence?: boolean;
  prompt: string;
  steps?: { label: string; text: string }[];
  options: QuestionOption[];
  correctAnswers: OptionKey[];
}

export type SessionMode = 'timed' | 'study' | 'missed' | 'domain' | 'bookmarks';

export interface ActiveSession {
  id: string;
  mode: SessionMode;
  title: string;
  questionIds: number[];
  currentIndex: number;
  answers: Record<number, OptionKey[]>;
  checkedIds: number[];
  flaggedIds: number[];
  eliminatedOptions: Record<number, OptionKey[]>;
  startedAt: string;
  elapsedSeconds: number;
  durationLimitSeconds: number | null;
  passingScorePercent: number;
  isPaused: boolean;
}

export interface QuestionStat {
  attempts: number;
  correct: number;
  lastResult: 'correct' | 'incorrect';
  lastAnsweredAt: string;
}

export interface AttemptRecord {
  id: string;
  completedAt: string;
  mode: SessionMode;
  title: string;
  questionIds: number[];
  answers: Record<number, OptionKey[]>;
  flaggedIds: number[];
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  passingScorePercent: number;
  passed: boolean;
  durationSeconds: number;
}

export interface PersistedProgress {
  version: number;
  attempts: AttemptRecord[];
  questionStats: Record<number, QuestionStat>;
  bookmarkedIds: number[];
  activeSession: ActiveSession | null;
}

export type AppView = 'dashboard' | 'runner' | 'report' | 'bank' | 'history' | 'bookmarks';

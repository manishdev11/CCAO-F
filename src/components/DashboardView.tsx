import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Moon,
  Play,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_QUESTIONS, EXAM_DOMAINS } from '../data/questions';
import { DomainReadinessRow, StudySessionConfig, TimedExamConfig } from '../hooks/useExamStore';
import { ThemeMode } from '../hooks/useTheme';
import { ActiveSession, ExamDomain, QuestionStat } from '../types/exam';
import { formatClock, getModeLabel } from '../utils/formatters';
import { ReadinessRing } from './ReadinessRing';

interface DashboardViewProps {
  activeSession: ActiveSession | null;
  questionStats: Record<number, QuestionStat>;
  masteredCount: number;
  missedIds: number[];
  unseenIds: number[];
  bookmarkedCount: number;
  averageScorePercent: number | null;
  totalAttempts: number;
  domainBreakdown: DomainReadinessRow[];
  theme: ThemeMode;
  onToggleTheme: () => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onStartTimedExam: (config: TimedExamConfig) => void;
  onStartStudySession: (config: StudySessionConfig) => void;
  onNavigateBank: () => void;
}

const TIMED_PRESETS = [
  { id: 'full', label: '81Q · 90m', count: 81, durationMinutes: 90 },
  { id: 'standard', label: '40Q · 45m', count: 40, durationMinutes: 45 },
  { id: 'quick', label: '20Q · 25m', count: 20, durationMinutes: 25 },
] as const;

type StudySubset = 'all' | 'unseen' | 'multi' | 'sequence';

export function DashboardView({
  activeSession,
  questionStats,
  masteredCount,
  missedIds,
  unseenIds,
  bookmarkedCount,
  averageScorePercent,
  totalAttempts,
  domainBreakdown,
  theme,
  onToggleTheme,
  onResumeSession,
  onDiscardSession,
  onStartTimedExam,
  onStartStudySession,
  onNavigateBank,
}: DashboardViewProps) {
  const [timedPresetId, setTimedPresetId] = useState<'full' | 'standard' | 'quick'>('full');
  const [timedShuffle, setTimedShuffle] = useState(true);
  const [passingScore, setPassingScore] = useState(75);

  const [studyDomain, setStudyDomain] = useState<'all' | ExamDomain>('all');
  const [studySubset, setStudySubset] = useState<StudySubset>('all');
  const [studyShuffle, setStudyShuffle] = useState(false);

  const selectedPreset =
    TIMED_PRESETS.find((p) => p.id === timedPresetId) ?? TIMED_PRESETS[0];

  const matchingStudyIds = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (studyDomain !== 'all' && q.domain !== studyDomain) return false;
      if (studySubset === 'unseen' && questionStats[q.id]) return false;
      if (studySubset === 'multi' && q.type !== 'multi') return false;
      if (studySubset === 'sequence' && !q.isSequence) return false;
      return true;
    }).map((q) => q.id);
  }, [studyDomain, studySubset, questionStats]);

  const handleLaunchStudy = () => {
    if (matchingStudyIds.length === 0) return;
    const domainPart = studyDomain === 'all' ? 'All Domains' : studyDomain;
    const subsetLabel =
      studySubset === 'all'
        ? ''
        : studySubset === 'unseen'
          ? ' · Unseen'
          : studySubset === 'multi'
            ? ' · Select Two'
            : ' · Sequence';
    onStartStudySession({
      questionIds: matchingStudyIds,
      title: `Study Mode: ${domainPart}${subsetLabel}`,
      mode: studyDomain === 'all' ? 'study' : 'domain',
      shuffle: studyShuffle,
    });
  };

  const handleLaunchMissedDrill = () => {
    if (missedIds.length === 0) return;
    onStartStudySession({
      questionIds: missedIds,
      title: `Missed-Question Drill (${missedIds.length} Questions)`,
      mode: 'missed',
      shuffle: true,
    });
  };

  const handlePracticeDomain = (domain: ExamDomain) => {
    const ids = ALL_QUESTIONS.filter((q) => q.domain === domain).map((q) => q.id);
    onStartStudySession({
      questionIds: ids,
      title: `Domain Practice: ${domain}`,
      mode: 'domain',
      shuffle: false,
    });
  };

  const answeredInActive = activeSession ? Object.keys(activeSession.answers).length : 0;
  const masteryPercent = Math.round((masteredCount / ALL_QUESTIONS.length) * 100);

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Active Session Recovery Banner */}
      {activeSession && (
        <motion.section
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Resume in-progress session"
          className="bg-sky-50/80 dark:bg-sky-950/35 border border-sky-200/90 dark:border-sky-800/60 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0369A1] dark:text-sky-400">
              Saved Session Ready to Resume
            </p>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-white">
              {activeSession.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-mono tabular-nums">
              {getModeLabel(activeSession.mode)} · Question {activeSession.currentIndex + 1} of{' '}
              {activeSession.questionIds.length} · {answeredInActive} answered
              {activeSession.durationLimitSeconds !== null && (
                <>
                  {' · '}
                  {formatClock(
                    Math.max(0, activeSession.durationLimitSeconds - activeSession.elapsedSeconds)
                  )}{' '}
                  left
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onDiscardSession}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={onResumeSession}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Resume Session
            </button>
          </div>
        </motion.section>
      )}

      {/* Asymmetric 2-Column Modern Bento Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Editorial Hero Block */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Anthropic Certification Prep · 81 Questions · Official PDF Answer Keys
              </p>

              {/* Workspace Appearance Switcher */}
              <div
                role="group"
                aria-label="Color theme"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80"
              >
                <button
                  type="button"
                  onClick={() => theme === 'dark' && onToggleTheme()}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => theme === 'light' && onToggleTheme()}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-slate-950 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  Dark
                </button>
              </div>
            </div>

            <h1 className="text-3xl sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.12] text-[#0F172A] dark:text-white">
              Claude Certified Associate Foundations
            </h1>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[58ch]">
              Practice all 81 CCAO-F exam items under realistic proctored conditions, verify
              selections instantly against the official PDF answer keys, and drill missed questions
              until every domain is exam-ready.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                onStartTimedExam({
                  count: 81,
                  durationMinutes: 90,
                  shuffle: true,
                  passingScorePercent: 75,
                })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl shadow-xs active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              Start Full 81-Question Exam
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onNavigateBank}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Browse Question Bank
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Right Readiness Ring Bento Card */}
        <div className="lg:col-span-5 bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Overall Bank Mastery
              </p>
              <p className="font-mono text-2xl font-semibold text-[#0F172A] dark:text-white tabular-nums">
                {masteredCount}
                <span className="text-sm font-normal text-slate-400 dark:text-slate-500">
                  {' '}
                  / {ALL_QUESTIONS.length}
                </span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {unseenIds.length} unseen · {bookmarkedCount} bookmarked
              </p>
            </div>

            <ReadinessRing
              percentage={masteryPercent}
              label={`${masteryPercent}%`}
              sublabel="Mastered"
              size={112}
              strokeWidth={8}
              tone={masteryPercent >= 75 ? 'emerald' : 'navy'}
            />
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-200/80 dark:divide-slate-800 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <div className="pr-3 space-y-0.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Avg Score
              </p>
              <p className="font-mono text-lg font-semibold text-[#0F172A] dark:text-white tabular-nums">
                {averageScorePercent !== null ? `${averageScorePercent}%` : '—'}
              </p>
            </div>

            <div className="px-3 space-y-0.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Missed Queue
              </p>
              <p
                className={`font-mono text-lg font-semibold tabular-nums ${
                  missedIds.length > 0
                    ? 'text-[#DC2626] dark:text-rose-400'
                    : 'text-[#059669] dark:text-emerald-400'
                }`}
              >
                {missedIds.length}
              </p>
            </div>

            <div className="pl-3 space-y-0.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Sessions
              </p>
              <p className="font-mono text-lg font-semibold text-[#0F172A] dark:text-white tabular-nums">
                {totalAttempts}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Modes Bento Grid */}
      <section aria-labelledby="modes-heading" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="modes-heading"
              className="text-lg font-semibold tracking-tight text-[#0F172A] dark:text-white"
            >
              Practice Modes
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Choose a timed simulation, targeted study run, or automatic missed-item drill.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Mode 1: Timed Exam Simulator */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#0F2744] dark:text-sky-400" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Pass target {passingScore}%
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
                  Timed Exam Simulator
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Proctored countdown clock, silent answer locking, flag queue, and full PDF
                  answer-key report at submission.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Exam Length
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  {TIMED_PRESETS.map((preset) => {
                    const active = timedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setTimedPresetId(preset.id)}
                        className={`py-1.5 px-2 text-xs font-mono font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-slate-800 text-[#0F2744] dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={timedShuffle}
                    onChange={(e) => setTimedShuffle(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 accent-[#0F2744] dark:accent-sky-400"
                  />
                  Shuffle order
                </label>

                <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span>Pass</span>
                  <select
                    value={passingScore}
                    onChange={(e) => setPassingScore(Number(e.target.value))}
                    className="font-mono text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-slate-800 dark:text-slate-200"
                  >
                    <option value={70}>70%</option>
                    <option value={75}>75%</option>
                    <option value={80}>80%</option>
                  </select>
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onStartTimedExam({
                  count: selectedPreset.count,
                  durationMinutes: selectedPreset.durationMinutes,
                  shuffle: timedShuffle,
                  passingScorePercent: passingScore,
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
            >
              Start Timed Exam
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mode 2: Study Mode */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/70 flex items-center justify-center">
                  <BookOpen
                    className="w-4 h-4 text-[#0369A1] dark:text-sky-400"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {matchingStudyIds.length} matching
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
                  Study Mode
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Untimed practice with instant Check Answer verification directly against the
                  official PDF answer key.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <label
                  htmlFor="study-domain-select"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Domain Filter
                </label>
                <select
                  id="study-domain-select"
                  value={studyDomain}
                  onChange={(e) => setStudyDomain(e.target.value as 'all' | ExamDomain)}
                  className="w-full text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200"
                >
                  <option value="all">All 6 Exam Domains (81)</option>
                  {EXAM_DOMAINS.map((d) => {
                    const count = ALL_QUESTIONS.filter((q) => q.domain === d).length;
                    return (
                      <option key={d} value={d}>
                        {d} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Question Subset
                </span>
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'unseen', label: 'Unseen' },
                      { id: 'multi', label: 'Select 2' },
                      { id: 'sequence', label: 'Order' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStudySubset(item.id)}
                      className={`py-1.5 px-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                        studySubset === item.id
                          ? 'bg-white dark:bg-slate-800 text-[#0F2744] dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={studyShuffle}
                  onChange={(e) => setStudyShuffle(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 accent-[#0F2744] dark:accent-sky-400"
                />
                Shuffle question order
              </label>
            </div>

            <button
              type="button"
              disabled={matchingStudyIds.length === 0}
              onClick={handleLaunchStudy}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F2744] dark:text-sky-300 bg-[#F0F5FA] dark:bg-sky-950/50 hover:bg-[#E2EDF7] dark:hover:bg-sky-900/50 border border-slate-300/80 dark:border-sky-800/70 disabled:opacity-45 disabled:cursor-not-allowed rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
            >
              {matchingStudyIds.length > 0
                ? `Start Study (${matchingStudyIds.length}Q)`
                : 'No matching questions'}
              {matchingStudyIds.length > 0 && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Mode 3: Missed-Question Drill */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-800/60 flex items-center justify-center">
                  <RotateCcw
                    className="w-4 h-4 text-[#B91C1C] dark:text-rose-400"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {missedIds.length > 0 ? 'Active queue' : 'Queue clear'}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
                  Missed-Question Drill
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Automatically queues every question answered incorrectly. Solving an item clears
                  it from remediation.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-1">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Items Pending Review
                </p>
                <p className="font-mono text-3xl font-semibold text-[#0F172A] dark:text-white tabular-nums">
                  {missedIds.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {missedIds.length > 0
                    ? 'Instant PDF answer-key verification enabled for every drill question.'
                    : 'Zero missed questions right now. Complete an exam or study run to track weak items.'}
                </p>
              </div>
            </div>

            {missedIds.length > 0 ? (
              <button
                type="button"
                onClick={handleLaunchMissedDrill}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
              >
                Drill {missedIds.length} Missed {missedIds.length === 1 ? 'Question' : 'Questions'}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onStartStudySession({
                    questionIds:
                      unseenIds.length > 0 ? unseenIds : ALL_QUESTIONS.map((q) => q.id),
                    title:
                      unseenIds.length > 0
                        ? `Unseen Questions Study (${unseenIds.length}Q)`
                        : 'Full Bank Review (81Q)',
                    mode: 'study',
                    shuffle: true,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
              >
                {unseenIds.length > 0
                  ? `Practice ${unseenIds.length} Unseen Questions`
                  : 'Review All 81 Questions'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Domain Readiness Breakdown */}
      <section aria-labelledby="domains-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="domains-heading"
            className="text-lg font-semibold tracking-tight text-[#0F172A] dark:text-white"
          >
            Domain Readiness Breakdown
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Mastery progress across all six CCAO-F competency domains based on your latest answer
            per item.
          </p>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-6">Exam Domain</th>
                <th className="py-3.5 px-4 text-right">Bank</th>
                <th className="py-3.5 px-4 text-right">Mastered</th>
                <th className="py-3.5 px-4 text-right">Missed</th>
                <th className="py-3.5 px-4 text-right">Accuracy</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80 text-sm">
              {domainBreakdown.map((row) => {
                const masteredPct = Math.round((row.mastered / row.total) * 100);
                const missedPct = Math.round((row.missed / row.total) * 100);
                return (
                  <tr
                    key={row.domain}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="font-medium text-[#0F172A] dark:text-slate-100">
                        {row.domain}
                      </div>
                      <div className="mt-2 h-1.5 w-48 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                        {masteredPct > 0 && (
                          <div
                            className="h-full bg-[#059669] dark:bg-emerald-400 transition-all duration-300"
                            style={{ width: `${masteredPct}%` }}
                          />
                        )}
                        {missedPct > 0 && (
                          <div
                            className="h-full bg-[#DC2626] dark:bg-rose-400 transition-all duration-300"
                            style={{ width: `${missedPct}%` }}
                          />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {row.total}
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-medium text-[#047857] dark:text-emerald-400 tabular-nums">
                      {row.mastered}
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-medium text-[#B91C1C] dark:text-rose-400 tabular-nums">
                      {row.missed}
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-semibold text-[#0F172A] dark:text-white tabular-nums">
                      {row.accuracyPercent !== null ? `${row.accuracyPercent}%` : '—'}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => handlePracticeDomain(row.domain)}
                        className="px-3.5 py-1.5 text-xs font-medium text-[#0F2744] dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Practice
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

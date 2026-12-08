import { useMemo, useState } from 'react';
import { ArrowRight, Clock, BookOpen, RotateCcw, Play } from 'lucide-react';
import { ALL_QUESTIONS, EXAM_DOMAINS } from '../data/questions';
import { DomainReadinessRow, StudySessionConfig, TimedExamConfig } from '../hooks/useExamStore';
import { ActiveSession, ExamDomain, QuestionStat } from '../types/exam';
import { formatClock, getModeLabel } from '../utils/formatters';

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

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Active Session Recovery Banner */}
      {activeSession && (
        <section
          aria-label="Resume in-progress session"
          className="bg-[#F0F5FA] border border-[#CBD5E1] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0369A1]">
              In-Progress Session Saved Locally
            </p>
            <h2 className="text-base font-semibold text-[#0F172A]">
              {activeSession.title}
            </h2>
            <p className="text-sm text-slate-600 font-mono tabular-nums">
              {getModeLabel(activeSession.mode)} · Question {activeSession.currentIndex + 1} of{' '}
              {activeSession.questionIds.length} · {answeredInActive} answered
              {activeSession.durationLimitSeconds !== null && (
                <>
                  {' · '}
                  {formatClock(
                    Math.max(0, activeSession.durationLimitSeconds - activeSession.elapsedSeconds)
                  )}{' '}
                  remaining
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onDiscardSession}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={onResumeSession}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Resume Session
            </button>
          </div>
        </section>
      )}

      {/* Hero Header */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-medium text-slate-500">
            Anthropic Certification Prep · 81 Verified Questions · Official Answer Keys
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Claude Certified Associate Foundations (CCAO-F)
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Simulate timed proctored assessments, verify selections immediately against the PDF
            answer keys in Study Mode, and clear missed questions with targeted drills. All
            progress saves automatically in your browser.
          </p>
        </div>

        {/* Full-Width 4-Metric Readiness Strip */}
        <div className="bg-white border border-slate-200 rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-slate-200">
          <div className="p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Questions Mastered</p>
            <p className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
              {masteredCount}
              <span className="text-sm font-normal text-slate-400"> / {ALL_QUESTIONS.length}</span>
            </p>
            <p className="text-xs text-slate-500 font-mono tabular-nums">
              {Math.round((masteredCount / ALL_QUESTIONS.length) * 100)}% of full bank
            </p>
          </div>

          <div className="p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Average Exam Score</p>
            <p className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
              {averageScorePercent !== null ? `${averageScorePercent}%` : '—'}
            </p>
            <p className="text-xs text-slate-500 font-mono tabular-nums">
              {totalAttempts === 0
                ? 'No completed attempts yet'
                : `${totalAttempts} completed ${totalAttempts === 1 ? 'session' : 'sessions'}`}
            </p>
          </div>

          <div className="p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Missed Queue</p>
            <p
              className={`font-mono text-2xl font-semibold tabular-nums ${
                missedIds.length > 0 ? 'text-[#B91C1C]' : 'text-[#047857]'
              }`}
            >
              {missedIds.length}
            </p>
            <p className="text-xs text-slate-500">
              {missedIds.length > 0 ? 'Ready for targeted drill' : 'No missed items pending'}
            </p>
          </div>

          <div className="p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Unseen / Bookmarked</p>
            <p className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
              {unseenIds.length}
              <span className="text-sm font-normal text-slate-400"> / {bookmarkedCount}</span>
            </p>
            <p className="text-xs text-slate-500">Unseen remaining · Saved</p>
          </div>
        </div>
      </section>

      {/* Practice Modes Section */}
      <section aria-labelledby="modes-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="modes-heading" className="text-lg font-semibold text-[#0F172A]">
            Practice Modes
          </h2>
          <button
            type="button"
            onClick={onNavigateBank}
            className="text-sm font-medium text-[#0369A1] hover:text-[#0F2744] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse all 81 questions
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Mode 1: Timed Exam Simulator */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-[#0F172A]">Timed Exam Simulator</h3>
                <Clock className="w-4 h-4 text-[#0F2744] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Exam-condition run with countdown clock, silent answer locking, flag queue, and
                full answer-key grading at submission.
              </p>

              {/* Preset Segmented Control */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-slate-600">Exam Length</span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-md">
                  {TIMED_PRESETS.map((preset) => {
                    const active = timedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setTimedPresetId(preset.id)}
                        className={`py-1.5 px-2 text-xs font-mono font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white text-[#0F2744] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={timedShuffle}
                    onChange={(e) => setTimedShuffle(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 accent-[#0F2744]"
                  />
                  Shuffle order
                </label>

                <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                  <span>Pass target</span>
                  <select
                    value={passingScore}
                    onChange={(e) => setPassingScore(Number(e.target.value))}
                    className="font-mono text-xs bg-white border border-slate-300 rounded px-2 py-1 text-slate-800"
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
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Start Timed Exam
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mode 2: Study Mode */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-[#0F172A]">Study Mode</h3>
                <BookOpen className="w-4 h-4 text-[#0369A1] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Untimed practice with instant Check Answer verification directly against the
                official PDF answer key on every question.
              </p>

              <div className="space-y-2">
                <label
                  htmlFor="study-domain-select"
                  className="block text-xs font-medium text-slate-600"
                >
                  Domain Filter
                </label>
                <select
                  id="study-domain-select"
                  value={studyDomain}
                  onChange={(e) => setStudyDomain(e.target.value as 'all' | ExamDomain)}
                  className="w-full text-sm bg-white border border-slate-300 rounded-md px-3 py-2 text-slate-800"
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
                <span className="block text-xs font-medium text-slate-600">Question Subset</span>
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-md">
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
                      className={`py-1.5 px-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                        studySubset === item.id
                          ? 'bg-white text-[#0F2744] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={studyShuffle}
                  onChange={(e) => setStudyShuffle(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-[#0F2744]"
                />
                Shuffle question order
              </label>
            </div>

            <button
              type="button"
              disabled={matchingStudyIds.length === 0}
              onClick={handleLaunchStudy}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F2744] bg-[#F0F5FA] hover:bg-[#E2EDF7] border border-[#CBD5E1] disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {matchingStudyIds.length > 0
                ? `Start Study (${matchingStudyIds.length}Q)`
                : 'No matching questions'}
              {matchingStudyIds.length > 0 && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Mode 3: Missed-Question Drill */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-[#0F172A]">Missed-Question Drill</h3>
                <RotateCcw className="w-4 h-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Focused remediation queue that pulls every question you previously answered
                incorrectly. Answering correctly clears the item from this queue.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-1.5">
                <p className="text-xs font-medium text-slate-500">Current Remediation Queue</p>
                <p className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                  {missedIds.length}{' '}
                  <span className="text-sm font-sans font-normal text-slate-600">
                    {missedIds.length === 1 ? 'question' : 'questions'}
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  {missedIds.length > 0
                    ? 'Instant PDF answer-key feedback enabled.'
                    : 'Complete a Timed Exam or Study session to populate missed items automatically.'}
                </p>
              </div>
            </div>

            {missedIds.length > 0 ? (
              <button
                type="button"
                onClick={handleLaunchMissedDrill}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md transition-colors whitespace-nowrap cursor-pointer"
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors whitespace-nowrap cursor-pointer"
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
          <h2 id="domains-heading" className="text-lg font-semibold text-[#0F172A]">
            Domain Readiness Breakdown
          </h2>
          <p className="text-sm text-slate-600">
            Performance across the six CCAO-F competency domains based on your most recent answer
            per question.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-5">Exam Domain</th>
                <th className="py-3 px-4 text-right">Questions</th>
                <th className="py-3 px-4 text-right">Mastered</th>
                <th className="py-3 px-4 text-right">Missed</th>
                <th className="py-3 px-4 text-right">Accuracy</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {domainBreakdown.map((row) => (
                <tr key={row.domain} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 font-medium text-[#0F172A]">
                    <div>{row.domain}</div>
                    <div className="mt-1.5 h-1.5 w-40 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0F2744] transition-all duration-200"
                        style={{
                          width: `${Math.round((row.mastered / row.total) * 100)}%`,
                        }}
                      />
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-600 tabular-nums">
                    {row.total}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-[#047857] tabular-nums">
                    {row.mastered}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-[#B91C1C] tabular-nums">
                    {row.missed}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-medium text-[#0F172A] tabular-nums">
                    {row.accuracyPercent !== null ? `${row.accuracyPercent}%` : '—'}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => handlePracticeDomain(row.domain)}
                      className="px-3 py-1.5 text-xs font-medium text-[#0F2744] bg-white hover:bg-[#F0F5FA] border border-slate-300 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Practice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

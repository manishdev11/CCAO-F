import { useState } from 'react';
import { BookmarksView } from './components/BookmarksView';
import { DashboardView } from './components/DashboardView';
import { HistoryView } from './components/HistoryView';
import { ScoreReportView } from './components/ScoreReportView';
import { StudyBankView } from './components/StudyBankView';
import { TestRunnerView } from './components/TestRunnerView';
import { TopBar } from './components/TopBar';
import { StudySessionConfig, TimedExamConfig, useExamStore } from './hooks/useExamStore';
import { AppView, AttemptRecord } from './types/exam';

const QUICK_EXAM_OPTIONS = [
  { id: 'full', label: 'Full Exam — 81 Questions · 90 min', count: 81, durationMinutes: 90 },
  { id: 'standard', label: 'Standard — 40 Questions · 45 min', count: 40, durationMinutes: 45 },
  { id: 'quick', label: 'Quick — 20 Questions · 25 min', count: 20, durationMinutes: 25 },
] as const;

export default function App() {
  const {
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
    checkStudyAnswer,
    togglePause,
    tickSecond,
    submitActiveSession,
    discardActiveSession,
    resetAllProgress,
  } = useExamStore();

  const [view, setView] = useState<AppView>('dashboard');
  const [activeReport, setActiveReport] = useState<AttemptRecord | null>(null);
  const [showQuickExamModal, setShowQuickExamModal] = useState(false);
  const [quickPreset, setQuickPreset] = useState<'full' | 'standard' | 'quick'>('full');
  const [quickShuffle, setQuickShuffle] = useState(true);

  const handleStartTimedExam = (config: TimedExamConfig) => {
    startTimedExam(config);
    setView('runner');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleStartStudySession = (config: StudySessionConfig) => {
    const started = startStudySession(config);
    if (started) {
      setView('runner');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleSubmitSession = () => {
    const attempt = submitActiveSession();
    if (attempt) {
      setActiveReport(attempt);
      setView('report');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      setView('dashboard');
    }
  };

  const handleOpenReport = (attempt: AttemptRecord) => {
    setActiveReport(attempt);
    setView('report');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleDrillMissedFromAttempt = (missedIds: number[]) => {
    handleStartStudySession({
      questionIds: missedIds,
      title: `Missed Questions Drill (${missedIds.length} Questions)`,
      mode: 'missed',
      shuffle: true,
    });
  };

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Active Test Runner takes over full focused proctoring frame
  if (view === 'runner' && progress.activeSession) {
    return (
      <TestRunnerView
        session={progress.activeSession}
        bookmarkedIds={progress.bookmarkedIds}
        onSelectOption={selectOption}
        onClearSelection={clearSelection}
        onToggleEliminate={toggleEliminateOption}
        onToggleFlag={toggleFlag}
        onToggleBookmark={toggleBookmark}
        onCheckAnswer={checkStudyAnswer}
        onNavigateIndex={setCurrentIndex}
        onTogglePause={togglePause}
        onTickSecond={tickSecond}
        onSubmitSession={handleSubmitSession}
        onExitToDashboard={() => handleNavigate('dashboard')}
      />
    );
  }

  const chosenQuick =
    QUICK_EXAM_OPTIONS.find((opt) => opt.id === quickPreset) ?? QUICK_EXAM_OPTIONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        activeView={view}
        onNavigate={handleNavigate}
        onQuickStartExam={() => setShowQuickExamModal(true)}
      />

      <div className="flex-1">
        {view === 'dashboard' && (
          <DashboardView
            activeSession={progress.activeSession}
            questionStats={progress.questionStats}
            masteredCount={derived.masteredIds.length}
            missedIds={derived.missedIds}
            unseenIds={derived.unseenIds}
            bookmarkedCount={progress.bookmarkedIds.length}
            averageScorePercent={derived.averageScorePercent}
            totalAttempts={progress.attempts.length}
            domainBreakdown={derived.domainBreakdown}
            onResumeSession={() => {
              if (progress.activeSession) {
                setView('runner');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }
            }}
            onDiscardSession={discardActiveSession}
            onStartTimedExam={handleStartTimedExam}
            onStartStudySession={handleStartStudySession}
            onNavigateBank={() => handleNavigate('bank')}
          />
        )}

        {view === 'bank' && (
          <StudyBankView
            questionStats={progress.questionStats}
            bookmarkedIds={progress.bookmarkedIds}
            onToggleBookmark={toggleBookmark}
            onStartStudySession={handleStartStudySession}
          />
        )}

        {view === 'history' && (
          <HistoryView
            attempts={progress.attempts}
            onOpenReport={handleOpenReport}
            onStartExam={() => setShowQuickExamModal(true)}
            onResetAllProgress={resetAllProgress}
          />
        )}

        {view === 'bookmarks' && (
          <BookmarksView
            bookmarkedIds={progress.bookmarkedIds}
            questionStats={progress.questionStats}
            onToggleBookmark={toggleBookmark}
            onStartStudySession={handleStartStudySession}
            onNavigateBank={() => handleNavigate('bank')}
          />
        )}

        {view === 'report' && activeReport && (
          <ScoreReportView
            attempt={activeReport}
            bookmarkedIds={progress.bookmarkedIds}
            onToggleBookmark={toggleBookmark}
            onDrillMissedFromAttempt={handleDrillMissedFromAttempt}
            onReturnDashboard={() => handleNavigate('dashboard')}
          />
        )}
      </div>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            CCAO-F Exam Center · Claude Certified Associate Foundations (81 Questions)
          </span>
          <span>Answer keys match uploaded source bank · Progress saved in browser storage</span>
        </div>
      </footer>

      {/* Quick Start Exam Modal from Top Bar CTA */}
      {showQuickExamModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-exam-title"
          className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-md w-full p-6 space-y-5">
            <div className="space-y-1">
              <h2 id="quick-exam-title" className="text-lg font-semibold text-[#0F172A]">
                Start Timed Exam
              </h2>
              <p className="text-sm text-slate-600">
                Choose your exam length. Answers are graded against the official PDF answer key at
                submission.
              </p>
            </div>

            {progress.activeSession && (
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-md p-3 text-xs text-[#92400E] space-y-2">
                <p>
                  You currently have an unfinished session ({progress.activeSession.title}). Starting
                  a new exam will replace it.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowQuickExamModal(false);
                    setView('runner');
                  }}
                  className="font-semibold underline cursor-pointer"
                >
                  Resume existing session instead
                </button>
              </div>
            )}

            <div className="space-y-2">
              {QUICK_EXAM_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 p-3 rounded-md border text-sm cursor-pointer transition-colors ${
                    quickPreset === opt.id
                      ? 'bg-[#F0F5FA] border-[#0F2744] text-[#0F2744] font-medium'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="quick-preset"
                    value={opt.id}
                    checked={quickPreset === opt.id}
                    onChange={() => setQuickPreset(opt.id)}
                    className="accent-[#0F2744]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={quickShuffle}
                onChange={(e) => setQuickShuffle(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-[#0F2744]"
              />
              Shuffle question order
            </label>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowQuickExamModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowQuickExamModal(false);
                  handleStartTimedExam({
                    count: chosenQuick.count,
                    durationMinutes: chosenQuick.durationMinutes,
                    shuffle: quickShuffle,
                    passingScorePercent: 75,
                  });
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] rounded-md cursor-pointer"
              >
                Begin Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

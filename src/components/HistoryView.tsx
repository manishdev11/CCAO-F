import { useState } from 'react';
import { CheckCircle2, Trash2, XCircle } from 'lucide-react';
import { AttemptRecord } from '../types/exam';
import { formatDateTime, formatDurationReadable, getModeLabel } from '../utils/formatters';

interface HistoryViewProps {
  attempts: AttemptRecord[];
  onOpenReport: (attempt: AttemptRecord) => void;
  onStartExam: () => void;
  onResetAllProgress: () => void;
}

export function HistoryView({
  attempts,
  onOpenReport,
  onStartExam,
  onResetAllProgress,
}: HistoryViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Exam History
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Locally stored archive of completed Timed Exams, Study Mode runs, and Missed Drills.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#B91C1C] dark:text-rose-400 bg-white dark:bg-slate-900 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          Reset Local Progress
        </button>
      </div>

      {attempts.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-12 text-center space-y-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-white">
            No completed sessions yet
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Finish a Timed Exam or submit a Study Mode session to log your score, domain breakdown,
            and full Answer-Key review here.
          </p>
          <button
            type="button"
            onClick={onStartExam}
            className="px-4 py-2.5 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl active:scale-[0.985] transition-all cursor-pointer"
          >
            Start Timed Exam
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-6">Completed</th>
                <th className="py-3.5 px-4">Session</th>
                <th className="py-3.5 px-4">Mode</th>
                <th className="py-3.5 px-4 text-right">Score</th>
                <th className="py-3.5 px-4">Outcome</th>
                <th className="py-3.5 px-4 text-right">Duration</th>
                <th className="py-3.5 px-6 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80 text-sm">
              {attempts.map((attempt) => (
                <tr
                  key={attempt.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-400 whitespace-nowrap font-mono text-xs tabular-nums">
                    {formatDateTime(attempt.completedAt)}
                  </td>
                  <td className="py-4 px-4 font-medium text-[#0F172A] dark:text-slate-100">
                    {attempt.title}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {getModeLabel(attempt.mode)}
                  </td>
                  <td className="py-4 px-4 text-right font-mono font-semibold text-[#0F172A] dark:text-white whitespace-nowrap tabular-nums">
                    {attempt.percentage}%{' '}
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      ({attempt.correctCount}/{attempt.totalQuestions})
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    {attempt.passed ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Passed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B91C1C] dark:text-rose-400">
                        <XCircle className="w-4 h-4 shrink-0" />
                        Needs Review
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap tabular-nums">
                    {formatDurationReadable(attempt.durationSeconds)}
                  </td>
                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenReport(attempt)}
                      className="px-3.5 py-1.5 text-xs font-medium text-[#0F2744] dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      View Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Modal for Reset */}
      {confirmReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-4"
        >
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2
              id="reset-dialog-title"
              className="text-lg font-semibold text-[#0F172A] dark:text-white"
            >
              Reset All Local Progress?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              This clears your exam history, mastery statistics, missed-question queue, bookmarks,
              and any saved in-progress session stored in this browser. This cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-xl cursor-pointer"
              >
                Clear All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

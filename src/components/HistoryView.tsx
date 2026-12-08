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
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Exam History</h1>
          <p className="text-sm text-slate-600">
            Locally stored record of completed Timed Exams, Study Mode runs, and Missed Drills.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#B91C1C] bg-white hover:bg-[#FEF2F2] border border-slate-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          Reset Local Progress
        </button>
      </div>

      {attempts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">No completed sessions yet</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Finish a Timed Exam or submit a Study Mode session to log your score, domain breakdown,
            and full Answer-Key review here.
          </p>
          <button
            type="button"
            onClick={onStartExam}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] rounded-md transition-colors cursor-pointer"
          >
            Start Timed Exam
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-5">Completed</th>
                <th className="py-3 px-4">Session</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4 text-right">Score</th>
                <th className="py-3 px-4">Outcome</th>
                <th className="py-3 px-4 text-right">Duration</th>
                <th className="py-3 px-5 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {attempts.map((attempt) => (
                <tr key={attempt.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap font-mono text-xs tabular-nums">
                    {formatDateTime(attempt.completedAt)}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#0F172A]">{attempt.title}</td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                    {getModeLabel(attempt.mode)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#0F172A] whitespace-nowrap tabular-nums">
                    {attempt.percentage}%{' '}
                    <span className="font-normal text-slate-500">
                      ({attempt.correctCount}/{attempt.totalQuestions})
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {attempt.passed ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Passed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <XCircle className="w-4 h-4 shrink-0" />
                        Needs Review
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                    {formatDurationReadable(attempt.durationSeconds)}
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenReport(attempt)}
                      className="px-3 py-1.5 text-xs font-medium text-[#0F2744] bg-white hover:bg-[#F0F5FA] border border-slate-300 rounded-md transition-colors cursor-pointer"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-md w-full p-6 space-y-4">
            <h2 id="reset-dialog-title" className="text-lg font-semibold text-[#0F172A]">
              Reset All Local Progress?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This clears your exam history, mastery statistics, missed-question queue, bookmarks,
              and any saved in-progress session stored in this browser. This cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md cursor-pointer"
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

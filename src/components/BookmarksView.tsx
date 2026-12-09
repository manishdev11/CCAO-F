import { useState } from 'react';
import { Bookmark, Check, Eye, EyeOff, Play } from 'lucide-react';
import { QUESTION_BY_ID, formatOptionKeys } from '../data/questions';
import { StudySessionConfig } from '../hooks/useExamStore';
import { ExamQuestion, QuestionStat } from '../types/exam';

interface BookmarksViewProps {
  bookmarkedIds: number[];
  questionStats: Record<number, QuestionStat>;
  onToggleBookmark: (id: number) => void;
  onStartStudySession: (config: StudySessionConfig) => void;
  onNavigateBank: () => void;
}

export function BookmarksView({
  bookmarkedIds,
  questionStats,
  onToggleBookmark,
  onStartStudySession,
  onNavigateBank,
}: BookmarksViewProps) {
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});

  const bookmarkedQuestions = bookmarkedIds
    .map((id) => QUESTION_BY_ID[id])
    .filter((q): q is ExamQuestion => Boolean(q));

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Bookmarked Questions
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Saved questions for focused revision before exam day.
          </p>
        </div>

        {bookmarkedQuestions.length > 0 && (
          <button
            type="button"
            onClick={() =>
              onStartStudySession({
                questionIds: bookmarkedIds,
                title: `Bookmarks Drill (${bookmarkedIds.length} Questions)`,
                mode: 'bookmarks',
                shuffle: false,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-xl active:scale-[0.985] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Practice Bookmarked ({bookmarkedQuestions.length})
          </button>
        )}
      </div>

      {bookmarkedQuestions.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-12 text-center space-y-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-white">
            No bookmarked questions yet
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Click Bookmark during any Timed Exam, Study session, or in the Study Bank to build a
            custom review list.
          </p>
          <button
            type="button"
            onClick={onNavigateBank}
            className="px-4 py-2.5 text-sm font-medium text-[#0F2744] dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100/70 dark:hover:bg-sky-900/50 border border-slate-300 dark:border-sky-800 rounded-xl transition-colors cursor-pointer"
          >
            Open Study Bank
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarkedQuestions.map((q) => {
            const stat = questionStats[q.id];
            const isShown = Boolean(revealedIds[q.id]);

            return (
              <article
                key={q.id}
                className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-[#0F2744] dark:text-sky-400 tabular-nums">
                      Question {q.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.domain}</span>
                    {stat && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            stat.lastResult === 'correct'
                              ? 'text-[#047857] dark:text-emerald-400 font-medium'
                              : 'text-[#B91C1C] dark:text-rose-400 font-medium'
                          }
                        >
                          {stat.lastResult === 'correct' ? 'Mastered' : 'Missed'}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                    >
                      {isShown ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                      {isShown ? 'Hide Answer Key' : 'Show Answer Key'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F2744] dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100/70 dark:hover:bg-sky-900/50 border border-[#0F2744]/30 dark:border-sky-700 rounded-lg cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                      Remove
                    </button>
                  </div>
                </div>

                <p className="text-[15px] text-[#0F172A] dark:text-slate-100 leading-relaxed max-w-[74ch]">
                  {q.prompt}
                </p>

                {q.steps && (
                  <ol className="bg-slate-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-2 text-sm text-slate-800 dark:text-slate-200 max-w-[74ch]">
                    {q.steps.map((step) => (
                      <li key={step.label} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-sky-400 pt-0.5 shrink-0 tabular-nums">
                          {step.label}
                        </span>
                        <span>{step.text}</span>
                      </li>
                    ))}
                  </ol>
                )}

                <ul className="space-y-2 max-w-[74ch]">
                  {q.options.map((opt) => {
                    const highlightCorrect = isShown && q.correctAnswers.includes(opt.key);
                    return (
                      <li
                        key={opt.key}
                        className={`flex items-start gap-3 px-3.5 py-2.5 rounded-xl border text-sm ${
                          highlightCorrect
                            ? 'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100'
                            : 'bg-white dark:bg-slate-900/50 border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold pt-0.5 shrink-0 ${
                            highlightCorrect
                              ? 'text-[#047857] dark:text-emerald-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {opt.key}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                        {highlightCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#047857] dark:text-emerald-400 shrink-0 pt-0.5">
                            <Check className="w-3.5 h-3.5" />
                            Answer Key
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {isShown && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2 text-xs font-medium text-[#047857] dark:text-emerald-400">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>
                      Official PDF Answer Key:{' '}
                      <span className="font-mono font-semibold">
                        {formatOptionKeys(q.correctAnswers)}
                      </span>
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

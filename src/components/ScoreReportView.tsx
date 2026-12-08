import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Flag,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import {
  EXAM_DOMAINS,
  QUESTION_BY_ID,
  formatOptionKeys,
  isAnswerCorrect,
} from '../data/questions';
import { AttemptRecord, ExamDomain } from '../types/exam';
import { formatDateTime, formatDurationReadable, getModeLabel } from '../utils/formatters';

interface ScoreReportViewProps {
  attempt: AttemptRecord;
  bookmarkedIds: number[];
  onToggleBookmark: (questionId: number) => void;
  onDrillMissedFromAttempt: (missedIds: number[]) => void;
  onReturnDashboard: () => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'flagged';

export function ScoreReportView({
  attempt,
  bookmarkedIds,
  onToggleBookmark,
  onDrillMissedFromAttempt,
  onReturnDashboard,
}: ScoreReportViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const evaluatedItems = useMemo(() => {
    return attempt.questionIds
      .map((qId, idx) => {
        const question = QUESTION_BY_ID[qId];
        if (!question) return null;
        const selected = attempt.answers[qId] ?? [];
        const correct = isAnswerCorrect(question, selected);
        const flagged = attempt.flaggedIds.includes(qId);
        return {
          index: idx + 1,
          question,
          selected,
          correct,
          flagged,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [attempt]);

  const missedQuestionIds = useMemo(
    () => evaluatedItems.filter((item) => !item.correct).map((item) => item.question.id),
    [evaluatedItems]
  );

  const counts = useMemo(() => {
    return {
      all: evaluatedItems.length,
      incorrect: evaluatedItems.filter((i) => !i.correct).length,
      correct: evaluatedItems.filter((i) => i.correct).length,
      flagged: evaluatedItems.filter((i) => i.flagged).length,
    };
  }, [evaluatedItems]);

  const domainResults = useMemo(() => {
    const map = new Map<ExamDomain, { total: number; correct: number }>();
    for (const domain of EXAM_DOMAINS) {
      map.set(domain, { total: 0, correct: 0 });
    }
    for (const item of evaluatedItems) {
      const entry = map.get(item.question.domain);
      if (entry) {
        entry.total += 1;
        if (item.correct) entry.correct += 1;
      }
    }
    return EXAM_DOMAINS.map((domain) => {
      const entry = map.get(domain)!;
      return {
        domain,
        total: entry.total,
        correct: entry.correct,
        percent: entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : null,
      };
    }).filter((row) => row.total > 0);
  }, [evaluatedItems]);

  const visibleReviewItems = useMemo(() => {
    return evaluatedItems.filter((item) => {
      if (reviewFilter === 'incorrect') return !item.correct;
      if (reviewFilter === 'correct') return item.correct;
      if (reviewFilter === 'flagged') return item.flagged;
      return true;
    });
  }, [evaluatedItems, reviewFilter]);

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onReturnDashboard}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F2744] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          Completed {formatDateTime(attempt.completedAt)}
        </span>
      </div>

      {/* Score Summary Banner */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{getModeLabel(attempt.mode)}</span>
              <span aria-hidden="true">·</span>
              <span>Pass threshold {attempt.passingScorePercent}%</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Duration {formatDurationReadable(attempt.durationSeconds)}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{attempt.title}</h1>
            <div className="flex items-center gap-2 pt-1">
              {attempt.passed ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857]">
                  <CheckCircle2 className="w-5 h-5" />
                  Passed — Met {attempt.passingScorePercent}% Benchmark
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C]">
                  <XCircle className="w-5 h-5" />
                  Needs Review — Below {attempt.passingScorePercent}% Benchmark
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="text-left lg:text-right">
              <p className="text-xs font-medium text-slate-500">Final Score</p>
              <p
                className={`font-mono text-4xl font-bold tabular-nums ${
                  attempt.passed ? 'text-[#047857]' : 'text-[#B91C1C]'
                }`}
              >
                {attempt.percentage}%
              </p>
              <p className="font-mono text-xs text-slate-600 tabular-nums">
                {attempt.correctCount} of {attempt.totalQuestions} correct
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-3">
          {missedQuestionIds.length > 0 && (
            <button
              type="button"
              onClick={() => onDrillMissedFromAttempt(missedQuestionIds)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Drill {missedQuestionIds.length} Missed From This Session
            </button>
          )}
          <button
            type="button"
            onClick={onReturnDashboard}
            className="px-4 py-2 text-sm font-medium text-[#0F2744] bg-[#F0F5FA] hover:bg-[#E2EDF7] border border-slate-300 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            Return to Dashboard
          </button>
        </div>
      </section>

      {/* Domain Score Breakdown */}
      <section aria-labelledby="report-domains-heading" className="space-y-3">
        <h2 id="report-domains-heading" className="text-lg font-semibold text-[#0F172A]">
          Domain Performance
        </h2>
        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-5">Exam Domain</th>
                <th className="py-3 px-4 text-right">Correct</th>
                <th className="py-3 px-4 text-right">Total</th>
                <th className="py-3 px-5 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {domainResults.map((row) => (
                <tr key={row.domain}>
                  <td className="py-3 px-5 font-medium text-[#0F172A]">{row.domain}</td>
                  <td className="py-3 px-4 text-right font-mono text-slate-700 tabular-nums">
                    {row.correct}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-500 tabular-nums">
                    {row.total}
                  </td>
                  <td
                    className={`py-3 px-5 text-right font-mono font-semibold tabular-nums ${
                      (row.percent ?? 0) >= attempt.passingScorePercent
                        ? 'text-[#047857]'
                        : 'text-[#B91C1C]'
                    }`}
                  >
                    {row.percent !== null ? `${row.percent}%` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Answer-Key Review Section */}
      <section aria-labelledby="review-list-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 id="review-list-heading" className="text-lg font-semibold text-[#0F172A]">
            Official Answer-Key Review
          </h2>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-md self-start sm:self-auto">
            {(
              [
                { id: 'all', label: `All (${counts.all})` },
                { id: 'incorrect', label: `Incorrect (${counts.incorrect})` },
                { id: 'correct', label: `Correct (${counts.correct})` },
                { id: 'flagged', label: `Flagged (${counts.flagged})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  reviewFilter === tab.id
                    ? 'bg-white text-[#0F2744] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {visibleReviewItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-10 text-center text-sm text-slate-600">
            No questions fall under this filter.
          </div>
        ) : (
          <div className="space-y-4">
            {visibleReviewItems.map(({ index, question, selected, correct, flagged }) => {
              const isBookmarked = bookmarkedIds.includes(question.id);
              return (
                <article
                  key={`${attempt.id}_${question.id}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#0F2744] tabular-nums">
                        #{index} (Bank Q{question.id})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{question.domain}</span>
                      <span aria-hidden="true">·</span>
                      {correct ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                          <Check className="w-3.5 h-3.5" />
                          Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                          <X className="w-3.5 h-3.5" />
                          {selected.length === 0 ? 'Unanswered' : 'Incorrect'}
                        </span>
                      )}
                      {flagged && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#B45309]">
                            <Flag className="w-3 h-3 fill-current" />
                            Flagged
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(question.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'bg-[#F0F5FA] border-[#0F2744] text-[#0F2744]'
                          : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                      />
                      {isBookmarked ? 'Saved' : 'Bookmark'}
                    </button>
                  </div>

                  <p className="text-[15px] text-[#0F172A] leading-relaxed max-w-[74ch]">
                    {question.prompt}
                  </p>

                  {question.steps && (
                    <ol className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-sm text-slate-800 max-w-[74ch]">
                      {question.steps.map((step) => (
                        <li key={step.label} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5 shrink-0 tabular-nums">
                            {step.label}
                          </span>
                          <span>{step.text}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  <ul className="space-y-2 max-w-[74ch]">
                    {question.options.map((opt) => {
                      const isCorrectOpt = question.correctAnswers.includes(opt.key);
                      const isUserSelected = selected.includes(opt.key);

                      let itemClass = 'bg-white border-slate-200 text-slate-600';
                      let label: string | null = null;
                      let labelTone: 'correct' | 'incorrect' | null = null;

                      if (isCorrectOpt && isUserSelected) {
                        itemClass = 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]';
                        label = 'Your Answer · Answer Key';
                        labelTone = 'correct';
                      } else if (isCorrectOpt) {
                        itemClass = 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]';
                        label = 'Official Answer Key';
                        labelTone = 'correct';
                      } else if (isUserSelected) {
                        itemClass = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                        label = 'Your Answer (Incorrect)';
                        labelTone = 'incorrect';
                      }

                      return (
                        <li
                          key={opt.key}
                          className={`flex items-start gap-3 px-3.5 py-2.5 rounded-md border text-sm ${itemClass}`}
                        >
                          <span className="font-mono text-xs font-semibold pt-0.5 shrink-0">
                            {opt.key}.
                          </span>
                          <span className="flex-1 leading-relaxed">{opt.text}</span>
                          {label && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 pt-0.5 ${
                                labelTone === 'correct'
                                  ? 'text-[#047857]'
                                  : 'text-[#B91C1C]'
                              }`}
                            >
                              {labelTone === 'correct' ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <X className="w-3.5 h-3.5" />
                              )}
                              {label}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-600 tabular-nums">
                    <span>Your Answer: {formatOptionKeys(selected)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#047857]">
                      Official PDF Answer Key: {formatOptionKeys(question.correctAnswers)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

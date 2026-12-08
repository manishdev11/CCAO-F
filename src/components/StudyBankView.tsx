import { useMemo, useState } from 'react';
import { Bookmark, Check, Eye, EyeOff, Play, Search } from 'lucide-react';
import { ALL_QUESTIONS, EXAM_DOMAINS, formatOptionKeys } from '../data/questions';
import { StudySessionConfig } from '../hooks/useExamStore';
import { ExamDomain, QuestionStat } from '../types/exam';

interface StudyBankViewProps {
  questionStats: Record<number, QuestionStat>;
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
  onStartStudySession: (config: StudySessionConfig) => void;
}

type StatusFilter = 'all' | 'mastered' | 'missed' | 'unseen';
type TypeFilter = 'all' | 'single' | 'multi' | 'sequence';

export function StudyBankView({
  questionStats,
  bookmarkedIds,
  onToggleBookmark,
  onStartStudySession,
}: StudyBankViewProps) {
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'all' | ExamDomain>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);

  const filteredQuestions = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return ALL_QUESTIONS.filter((q) => {
      if (domainFilter !== 'all' && q.domain !== domainFilter) return false;

      const stat = questionStats[q.id];
      if (statusFilter === 'mastered' && stat?.lastResult !== 'correct') return false;
      if (statusFilter === 'missed' && stat?.lastResult !== 'incorrect') return false;
      if (statusFilter === 'unseen' && stat) return false;

      if (typeFilter === 'single' && (q.type !== 'single' || q.isSequence)) return false;
      if (typeFilter === 'multi' && q.type !== 'multi') return false;
      if (typeFilter === 'sequence' && !q.isSequence) return false;

      if (qLower) {
        const inPrompt = q.prompt.toLowerCase().includes(qLower);
        const inId = `question ${q.id}`.includes(qLower) || String(q.id) === qLower;
        const inOptions = q.options.some((opt) => opt.text.toLowerCase().includes(qLower));
        const inSteps = q.steps?.some((s) => s.text.toLowerCase().includes(qLower)) ?? false;
        if (!inPrompt && !inId && !inOptions && !inSteps) return false;
      }
      return true;
    });
  }, [query, domainFilter, statusFilter, typeFilter, questionStats]);

  const toggleReveal = (id: number) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleRevealAll = () => {
    const next = !revealAll;
    setRevealAll(next);
    if (!next) {
      setRevealedIds({});
    }
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            CCAO-F Question Bank
          </h1>
          <p className="text-sm text-slate-600">
            Search and review all 81 verified questions with official PDF answer keys.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleToggleRevealAll}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {revealAll ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {revealAll ? 'Hide All Keys' : 'Reveal All Keys'}
          </button>

          <button
            type="button"
            disabled={filteredQuestions.length === 0}
            onClick={() =>
              onStartStudySession({
                questionIds: filteredQuestions.map((q) => q.id),
                title: `Filtered Study (${filteredQuestions.length} Questions)`,
                mode: 'study',
                shuffle: false,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Practice Filtered ({filteredQuestions.length})
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-lg p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword, topic, or question number..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-6">
            <select
              aria-label="Filter by exam domain"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as 'all' | ExamDomain)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-800"
            >
              <option value="all">All 6 Exam Domains</option>
              {EXAM_DOMAINS.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
              {(
                [
                  { id: 'all', label: 'All Status' },
                  { id: 'unseen', label: 'Unseen' },
                  { id: 'mastered', label: 'Mastered' },
                  { id: 'missed', label: 'Missed' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-white text-[#0F2744] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
              {(
                [
                  { id: 'all', label: 'All Types' },
                  { id: 'single', label: 'Single' },
                  { id: 'multi', label: 'Select Two' },
                  { id: 'sequence', label: 'Sequence' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTypeFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    typeFilter === tab.id
                      ? 'bg-white text-[#0F2744] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 font-mono tabular-nums">
            Showing {filteredQuestions.length} of {ALL_QUESTIONS.length}
          </p>
        </div>
      </section>

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#0F172A]">No questions match your filters</p>
          <p className="text-sm text-slate-600">
            Clear your search term or reset one of the active filters to view questions.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setDomainFilter('all');
              setStatusFilter('all');
              setTypeFilter('all');
            }}
            className="px-4 py-2 text-sm font-medium text-[#0F2744] bg-[#F0F5FA] border border-slate-300 rounded-md hover:bg-[#E2EDF7] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const stat = questionStats[q.id];
            const isBookmarked = bookmarkedIds.includes(q.id);
            const isKeyShown = revealAll || Boolean(revealedIds[q.id]);

            return (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#0F2744] tabular-nums">
                      Question {q.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {q.type === 'multi'
                        ? 'Select two'
                        : q.isSequence
                          ? 'Sequence order'
                          : 'Single choice'}
                    </span>
                    {stat && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            stat.lastResult === 'correct'
                              ? 'text-[#047857] font-medium'
                              : 'text-[#B91C1C] font-medium'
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
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {isKeyShown ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                      {isKeyShown ? 'Hide Answer Key' : 'Show Answer Key'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-pressed={isBookmarked}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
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
                </div>

                <p className="text-[15px] text-[#0F172A] leading-relaxed max-w-[74ch]">
                  {q.prompt}
                </p>

                {q.steps && (
                  <ol className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-sm text-slate-800 max-w-[74ch]">
                    {q.steps.map((step) => (
                      <li key={step.label} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5 shrink-0 tabular-nums">
                          {step.label}.
                        </span>
                        <span>{step.text}</span>
                      </li>
                    ))}
                  </ol>
                )}

                <ul className="space-y-2 max-w-[74ch]">
                  {q.options.map((opt) => {
                    const isCorrectOpt = q.correctAnswers.includes(opt.key);
                    const highlightCorrect = isKeyShown && isCorrectOpt;
                    return (
                      <li
                        key={opt.key}
                        className={`flex items-start gap-3 px-3.5 py-2.5 rounded-md border text-sm transition-colors ${
                          highlightCorrect
                            ? 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold pt-0.5 shrink-0 ${
                            highlightCorrect ? 'text-[#047857]' : 'text-slate-500'
                          }`}
                        >
                          {opt.key}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                        {highlightCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#047857] shrink-0 pt-0.5">
                            <Check className="w-3.5 h-3.5" />
                            Answer Key
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {isKeyShown && (
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-[#047857]">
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

import { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  EXAM_DOMAINS,
  formatOptionKeys,
  isAnswerCorrect,
} from '../data/questions';
import { StudySessionConfig } from '../hooks/useExamStore';
import { ExamDomain, ExamQuestion, OptionKey, QuestionStat } from '../types/exam';

interface StudyBankViewProps {
  questionStats: Record<number, QuestionStat>;
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
  onRecordQuestionResult: (questionId: number, correct: boolean) => void;
  onStartStudySession: (config: StudySessionConfig) => void;
}

type StatusFilter = 'all' | 'mastered' | 'missed' | 'unseen';
type TypeFilter = 'all' | 'single' | 'multi' | 'sequence';

export function StudyBankView({
  questionStats,
  bookmarkedIds,
  onToggleBookmark,
  onRecordQuestionResult,
  onStartStudySession,
}: StudyBankViewProps) {
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'all' | ExamDomain>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, OptionKey[]>>({});
  const [verifiedIds, setVerifiedIds] = useState<Record<number, boolean>>({});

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

  const handleSelectOption = (question: ExamQuestion, key: OptionKey) => {
    if (verifiedIds[question.id]) return;

    setSelectedAnswers((prev) => {
      const existing = prev[question.id] ?? [];
      let nextSelection: OptionKey[];

      if (question.requiredSelections === 1) {
        nextSelection = [key];
      } else if (existing.includes(key)) {
        nextSelection = existing.filter((k) => k !== key);
      } else if (existing.length < question.requiredSelections) {
        nextSelection = [...existing, key];
      } else {
        nextSelection = [...existing.slice(1), key];
      }

      return {
        ...prev,
        [question.id]: nextSelection,
      };
    });
  };

  const handleVerifyQuestion = (question: ExamQuestion) => {
    const selected = selectedAnswers[question.id] ?? [];
    if (selected.length !== question.requiredSelections) return;

    const correct = isAnswerCorrect(question, selected);
    setVerifiedIds((prev) => ({ ...prev, [question.id]: true }));
    onRecordQuestionResult(question.id, correct);
  };

  const handleResetQuestion = (questionId: number) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setVerifiedIds((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            CCAO-F Question Bank
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Select an answer and click Verify right here, or reveal the official PDF answer key on
            any of the 81 questions.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleRevealAll}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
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
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 disabled:opacity-45 disabled:cursor-not-allowed rounded-xl active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Practice Filtered ({filteredQuestions.length})
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword, topic, or question number..."
              className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
          </div>

          <div className="md:col-span-6">
            <select
              aria-label="Filter by exam domain"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as 'all' | ExamDomain)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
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

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl">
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
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-white dark:bg-slate-800 text-[#0F2744] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl">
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
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    typeFilter === tab.id
                      ? 'bg-white dark:bg-slate-800 text-[#0F2744] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            Showing {filteredQuestions.length} of {ALL_QUESTIONS.length}
          </p>
        </div>
      </section>

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#0F172A] dark:text-white">
            No questions match your filters
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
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
            className="px-4 py-2 text-sm font-medium text-[#0F2744] dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 border border-slate-300 dark:border-sky-800 rounded-xl hover:bg-sky-100/70 dark:hover:bg-sky-900/50 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const stat = questionStats[q.id];
            const isBookmarked = bookmarkedIds.includes(q.id);
            const selected = selectedAnswers[q.id] ?? [];
            const isVerified = Boolean(verifiedIds[q.id]);
            const isVerifiedCorrect = isVerified ? isAnswerCorrect(q, selected) : false;
            const isKeyShown = revealAll || Boolean(revealedIds[q.id]) || isVerified;
            const canVerify = selected.length === q.requiredSelections;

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
                    {!isVerified && (
                      <button
                        type="button"
                        onClick={() => toggleReveal(q.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {isKeyShown ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                        {isKeyShown ? 'Hide Answer Key' : 'Show Answer Key'}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-pressed={isBookmarked}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        isBookmarked
                          ? 'bg-sky-50 dark:bg-sky-950/50 border-[#0F2744] dark:border-sky-400 text-[#0F2744] dark:text-sky-300'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                      />
                      {isBookmarked ? 'Saved' : 'Bookmark'}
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

                {/* Interactive Selectable Options */}
                <div
                  role={q.requiredSelections === 1 ? 'radiogroup' : 'group'}
                  aria-label={`Options for Question ${q.id}`}
                  className="space-y-2 max-w-[74ch]"
                >
                  {q.options.map((opt) => {
                    const isSelected = selected.includes(opt.key);
                    const isCorrectOpt = q.correctAnswers.includes(opt.key);

                    let rowClass =
                      'bg-white dark:bg-slate-900/50 border-slate-200/90 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 text-slate-800 dark:text-slate-200';
                    let keyClass =
                      'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                    let badge: { label: string; tone: 'correct' | 'incorrect' } | null = null;

                    if (isVerified) {
                      if (isCorrectOpt && isSelected) {
                        rowClass =
                          'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                        keyClass =
                          'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-500';
                        badge = { label: 'Correct', tone: 'correct' };
                      } else if (isCorrectOpt) {
                        rowClass =
                          'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                        keyClass =
                          'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-500';
                        badge = { label: 'Answer Key', tone: 'correct' };
                      } else if (isSelected) {
                        rowClass =
                          'bg-rose-50/90 dark:bg-rose-950/45 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                        keyClass =
                          'bg-rose-600 dark:bg-rose-500 text-white border-rose-600 dark:border-rose-500';
                        badge = { label: 'Incorrect', tone: 'incorrect' };
                      } else {
                        rowClass =
                          'bg-white dark:bg-slate-900/30 border-slate-200/70 dark:border-slate-800/70 text-slate-400 dark:text-slate-500';
                        keyClass =
                          'bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800';
                      }
                    } else if (isSelected) {
                      rowClass =
                        'bg-sky-50/80 dark:bg-sky-950/40 border-[#0F2744] dark:border-sky-400 text-[#0F172A] dark:text-white';
                      keyClass =
                        'bg-[#0F2744] dark:bg-sky-400 text-white dark:text-slate-950 border-[#0F2744] dark:border-sky-400';
                    } else if (isKeyShown && isCorrectOpt) {
                      rowClass =
                        'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                      keyClass =
                        'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-500';
                      badge = { label: 'Answer Key', tone: 'correct' };
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={isVerified}
                        onClick={() => handleSelectOption(q, opt.key)}
                        aria-pressed={isSelected}
                        className={`w-full text-left flex items-start gap-3 px-3.5 py-3 rounded-xl border text-sm transition-all duration-150 cursor-pointer disabled:cursor-default ${rowClass}`}
                      >
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-md border font-mono text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${keyClass}`}
                        >
                          {opt.key}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                        {badge && (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 pt-0.5 ${
                              badge.tone === 'correct'
                                ? 'text-[#047857] dark:text-emerald-400'
                                : 'text-[#B91C1C] dark:text-rose-400'
                            }`}
                          >
                            {badge.tone === 'correct' ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <X className="w-3.5 h-3.5" />
                            )}
                            {badge.label}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Inline Verify & Result Controls */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 max-w-[74ch] space-y-3">
                  {isVerified ? (
                    <div
                      role="status"
                      className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isVerifiedCorrect
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-600/80 dark:border-emerald-500/70 text-emerald-950 dark:text-emerald-100'
                          : 'bg-rose-50/90 dark:bg-rose-950/45 border-rose-600/80 dark:border-rose-500/70 text-rose-950 dark:text-rose-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                        {isVerifiedCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-[#047857] dark:text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#B91C1C] dark:text-rose-400 shrink-0" />
                        )}
                        <span>
                          {isVerifiedCorrect ? 'Correct' : 'Incorrect'} · Your answer:{' '}
                          <span className="font-mono">{formatOptionKeys(selected)}</span> · Official
                          Answer Key:{' '}
                          <span className="font-mono">{formatOptionKeys(q.correctAnswers)}</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleResetQuestion(q.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Try Again
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {q.requiredSelections === 2 ? (
                          <>
                            Select two options to verify{' '}
                            <span className="font-mono text-[#0369A1] dark:text-sky-400 tabular-nums">
                              ({selected.length}/2 selected)
                            </span>
                          </>
                        ) : selected.length === 1 ? (
                          <>
                            Selected:{' '}
                            <span className="font-mono font-semibold text-[#0F2744] dark:text-sky-400">
                              {formatOptionKeys(selected)}
                            </span>
                          </>
                        ) : (
                          'Click an option above to verify your answer'
                        )}
                      </span>

                      <div className="flex items-center gap-2">
                        {selected.length > 0 && (
                          <button
                            type="button"
                            onClick={() => handleResetQuestion(q.id)}
                            className="px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={!canVerify}
                          onClick={() => handleVerifyQuestion(q)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-[#0369A1] hover:bg-[#0284C7] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Verify Answer
                        </button>
                      </div>
                    </div>
                  )}

                  {!isVerified && isKeyShown && (
                    <div className="flex items-center gap-2 text-xs font-medium text-[#047857] dark:text-emerald-400">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>
                        Official PDF Answer Key:{' '}
                        <span className="font-mono font-semibold">
                          {formatOptionKeys(q.correctAnswers)}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

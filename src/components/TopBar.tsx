import { AppView } from '../types/exam';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onQuickStartExam: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'bank', label: 'Study Bank' },
  { id: 'history', label: 'Exam History' },
  { id: 'bookmarks', label: 'Bookmarks' },
];

export function TopBar({ activeView, onNavigate, onQuickStartExam }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#090D16]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0F2744] dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          CCAO-F Exam Center
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'text-[#0F2744] dark:text-white font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-[#0F2744] dark:hover:text-white'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#0F2744] dark:bg-sky-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickStartExam}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 rounded-lg shadow-xs active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Exam
          </button>
        </div>
      </div>

      {/* Compact single-row mobile navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t border-slate-200/70 dark:border-slate-800/70 bg-white/90 dark:bg-[#090D16]/90 px-2"
      >
        {NAV_ITEMS.map((item) => {
          const isCurrent = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-2.5 px-2 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isCurrent
                  ? 'border-[#0F2744] dark:border-sky-400 text-[#0F2744] dark:text-white'
                  : 'border-transparent text-slate-500 dark:text-slate-400'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

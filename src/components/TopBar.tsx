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
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="font-display text-lg font-bold tracking-tight text-[#0F2744] whitespace-nowrap shrink-0 cursor-pointer"
        >
          CCAO-F Exam Center
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'text-[#0F2744] font-semibold'
                    : 'text-slate-600 hover:text-[#0F2744]'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0F2744]"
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
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F2744] hover:bg-[#16365D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Exam
          </button>
        </div>
      </div>

      {/* Compact single-row mobile navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t border-slate-100 bg-white px-2"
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
                  ? 'border-[#0F2744] text-[#0F2744]'
                  : 'border-transparent text-slate-600'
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

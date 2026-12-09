interface ReadinessRingProps {
  percentage: number;
  label: string;
  sublabel: string;
  size?: number;
  strokeWidth?: number;
  tone?: 'navy' | 'emerald' | 'crimson';
}

export function ReadinessRing({
  percentage,
  label,
  sublabel,
  size = 132,
  strokeWidth = 9,
  tone = 'navy',
}: ReadinessRingProps) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColorClass =
    tone === 'emerald'
      ? 'stroke-[#059669] dark:stroke-emerald-400'
      : tone === 'crimson'
        ? 'stroke-[#DC2626] dark:stroke-rose-400'
        : 'stroke-[#0F2744] dark:stroke-sky-400';

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200/80 dark:stroke-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${strokeColorClass} transition-[stroke-dashoffset] duration-500 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
        <span className="font-mono text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-white tabular-nums leading-none">
          {label}
        </span>
        <span className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-none">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

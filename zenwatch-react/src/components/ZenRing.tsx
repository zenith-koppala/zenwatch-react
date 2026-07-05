interface ZenRingProps {
  pct: number;
  size?: 'sm' | 'lg';
  colorClass?: string;
}

export default function ZenRing({ pct, size = 'sm', colorClass = 'stroke-[var(--accent)]' }: ZenRingProps) {
  const box = size === 'lg' ? 64 : 30;
  const r = size === 'lg' ? 27 : 12;
  const c = 2 * Math.PI * r;
  const offset = c - (c * pct) / 100;

  return (
    <div className="relative shrink-0" style={{ width: box, height: box }}>
      <svg viewBox={`0 0 ${box} ${box}`} style={{ width: box, height: box, transform: 'rotate(-90deg)' }}>
        <circle cx={box / 2} cy={box / 2} r={r} fill="none" strokeWidth={3} className="stroke-paper/15" />
        <circle
          cx={box / 2}
          cy={box / 2}
          r={r}
          fill="none"
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className={`${colorClass} transition-[stroke-dashoffset] duration-700 ease-out`}
        />
      </svg>
      <div
        className={`absolute inset-0 flex items-center justify-center font-mono text-paper ${
          size === 'lg' ? 'text-base' : 'text-[10px]'
        }`}
      >
        {pct}
        {size === 'lg' ? '%' : ''}
      </div>
    </div>
  );
}

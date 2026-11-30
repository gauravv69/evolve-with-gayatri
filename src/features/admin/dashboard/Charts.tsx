import { formatINR } from '@/lib/utils/format';

interface Point { label: string; value: number }

/** Small dependency-free SVG charts. Swap for a chart library later if richer interaction is needed. */
export function BarChart({ data, title }: { data: Point[]; title: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const H = 150; const W = 100 / data.length;
  return (
    <figure>
      <svg viewBox={`0 0 100 ${H + 22}`} role="img" aria-label={title} className="h-48 w-full" preserveAspectRatio="none">
        {[0, 0.5, 1].map((g) => <line key={g} x1="0" x2="100" y1={H - g * H} y2={H - g * H} stroke="#773F4B" strokeOpacity="0.1" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />)}
        {data.map((d, i) => {
          const h = (d.value / max) * (H - 10);
          return <rect key={d.label} x={i * W + W * 0.2} y={H - h} width={W * 0.6} height={h} rx="1.2" fill="#773F4B" fillOpacity={d.value ? 0.9 : 0.15}><title>{`${d.label}: ${d.value}`}</title></rect>;
        })}
      </svg>
      <div className="mt-1 flex">{data.map((d) => <span key={d.label} className="flex-1 text-center text-[10px] text-muted">{d.label}</span>)}</div>
    </figure>
  );
}

export function AreaChart({ data, title }: { data: Point[]; title: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const H = 150; const step = 100 / Math.max(1, data.length - 1);
  const pts = data.map((d, i) => [i * step, H - (d.value / max) * (H - 14)] as const);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  return (
    <figure>
      <svg viewBox={`0 0 100 ${H}`} role="img" aria-label={title} className="h-48 w-full" preserveAspectRatio="none">
        <defs><linearGradient id="rev" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#C89A9E" stopOpacity="0.55" /><stop offset="1" stopColor="#C89A9E" stopOpacity="0" /></linearGradient></defs>
        {[0, 0.5, 1].map((g) => <line key={g} x1="0" x2="100" y1={H - g * (H - 14)} y2={H - g * (H - 14)} stroke="#773F4B" strokeOpacity="0.1" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />)}
        <path d={`${line} L100,${H} L0,${H} Z`} fill="url(#rev)" />
        <path d={line} fill="none" stroke="#773F4B" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between">{data.map((d) => <span key={d.label} className="text-[10px] text-muted" title={formatINR(d.value)}>{d.label}</span>)}</div>
    </figure>
  );
}

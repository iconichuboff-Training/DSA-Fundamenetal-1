// Lightweight pure-SVG Big-O growth curve visualizer for crisp mobile rendering

const W = 320;
const H = 205;
const PAD_L = 34;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 28;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;

const MAX_N = 12;
const MAX_Y = 64; // caps O(n^2) cleanly inside the chart area

const CURVES = [
  {
    id: 'O(1)',
    label: 'O(1)',
    color: '#059669',
    fn: () => 2.5,
  },
  {
    id: 'O(log n)',
    label: 'O(log n)',
    color: '#0284c7',
    fn: (n) => Math.log2(n + 1) * 2.6,
  },
  {
    id: 'O(n)',
    label: 'O(n)',
    color: '#d97706',
    fn: (n) => n * 2.4,
  },
  {
    id: 'O(n log n)',
    label: 'O(n log n)',
    color: '#7c3aed',
    fn: (n) => n * Math.log2(n + 1) * 1.15,
  },
  {
    id: 'O(n^2)',
    label: 'O(n²)',
    color: '#e11d48',
    fn: (n) => n * n * 0.65,
  },
];

function buildPath(fn) {
  const pts = [];
  const samples = 48;
  for (let s = 0; s <= samples; s++) {
    const n = (s / samples) * MAX_N;
    const rawY = Math.min(fn(n), MAX_Y);
    const x = PAD_L + (n / MAX_N) * PLOT_W;
    const y = PAD_T + PLOT_H - (rawY / MAX_Y) * PLOT_H;
    pts.push(`${s === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export default function BigOGraphVisual({ state }) {
  const { activeCurve, badge, exampleOps, analogy } = state;
  const showAllBright = activeCurve === 'all' || activeCurve === 'all-intro';

  return (
    <div className="space-y-2.5">
      {/* Top Tag */}
      {badge && (
        <div className="flex items-center justify-between text-xs">
          <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono font-bold text-white">
            {showAllBright ? 'All Curves' : activeCurve.replace('^2', '²')}
          </span>
          <span className="font-semibold text-slate-600">{badge}</span>
        </div>
      )}

      {/* SVG Graph */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Big-O Time Complexity Graph">
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = PAD_T + PLOT_H - t * PLOT_H;
            return (
              <line
                key={t}
                x1={PAD_L}
                y1={y}
                x2={W - PAD_R}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            );
          })}

          {/* Axes */}
          <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + PLOT_H} stroke="#334155" strokeWidth="1.5" />
          <line x1={PAD_L} y1={PAD_T + PLOT_H} x2={W - PAD_R} y2={PAD_T + PLOT_H} stroke="#334155" strokeWidth="1.5" />

          {/* Axis Labels */}
          <text
            x={PAD_L + PLOT_W / 2}
            y={H - 7}
            textAnchor="middle"
            className="fill-slate-600 text-[10px] font-semibold"
          >
            Input Size (n) →
          </text>
          <text
            x={11}
            y={PAD_T + PLOT_H / 2}
            textAnchor="middle"
            transform={`rotate(-90 11 ${PAD_T + PLOT_H / 2})`}
            className="fill-slate-600 text-[10px] font-semibold"
          >
            Operations ↑
          </text>

          {/* Curves */}
          {CURVES.map((curve) => {
            const isHighlighted = showAllBright || activeCurve === curve.id;
            const isExact = activeCurve === curve.id;
            return (
              <path
                key={curve.id}
                d={buildPath(curve.fn)}
                fill="none"
                stroke={curve.color}
                strokeWidth={isExact ? 4 : isHighlighted ? 2.6 : 1.5}
                strokeOpacity={isExact ? 1 : showAllBright ? 0.92 : 0.2}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            );
          })}
        </svg>
      </div>

      {/* Interactive Legend Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {CURVES.map((c) => {
          const isExact = activeCurve === c.id;
          return (
            <span
              key={c.id}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold transition-all duration-300 ${
                isExact
                  ? 'scale-105 border-slate-900 bg-slate-900 text-white shadow-sm'
                  : showAllBright
                  ? 'border-slate-200 bg-white text-slate-800'
                  : 'border-slate-200 bg-slate-50 text-slate-400'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              {c.label}
            </span>
          );
        })}
      </div>

      {/* Example Operations & Analogy */}
      {(exampleOps || analogy) && (
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-center text-[11px]">
          {exampleOps && (
            <div className="font-mono font-bold text-indigo-900">{exampleOps}</div>
          )}
          {analogy && <div className="mt-0.5 font-medium text-slate-600">{analogy}</div>}
        </div>
      )}
    </div>
  );
}

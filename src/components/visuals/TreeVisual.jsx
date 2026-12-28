const NODES = [
  { val: 50, x: 160, y: 34 },
  { val: 30, x: 85, y: 98 },
  { val: 70, x: 235, y: 98 },
  { val: 20, x: 45, y: 162 },
  { val: 40, x: 125, y: 162 },
  { val: 60, x: 195, y: 162 },
  { val: 80, x: 275, y: 162 },
];

const EDGES = [
  { from: 50, to: 30 },
  { from: 50, to: 70 },
  { from: 30, to: 20 },
  { from: 30, to: 40 },
  { from: 70, to: 60 },
  { from: 70, to: 80 },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.val, n]));

const TONE_SVG = {
  root: { fill: '#4f46e5', stroke: '#312e81', text: '#ffffff' },
  parent: { fill: '#e0e7ff', stroke: '#6366f1', text: '#1e1b4b' },
  leaf: { fill: '#10b981', stroke: '#047857', text: '#ffffff' },
  left: { fill: '#dbeafe', stroke: '#2563eb', text: '#1e3a8a' },
  right: { fill: '#fef3c7', stroke: '#d97706', text: '#78350f' },
  active: { fill: '#f59e0b', stroke: '#b45309', text: '#ffffff' },
  next: { fill: '#e0f2fe', stroke: '#0284c7', text: '#0c4a6e' },
  visited: { fill: '#cbd5e1', stroke: '#64748b', text: '#0f172a' },
  found: { fill: '#059669', stroke: '#065f46', text: '#ffffff' },
  skip: { fill: '#f1f5f9', stroke: '#cbd5e1', text: '#94a3b8' },
  dim: { fill: '#f8fafc', stroke: '#cbd5e1', text: '#64748b' },
};

export default function TreeVisual({ state }) {
  const { badge, nodeTone = {}, activeEdges = [], visitedOrder = [], note } = state;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono font-bold text-white">
          {badge || 'Binary Search Tree'}
        </span>
        <span className="font-mono text-[10px] font-bold text-slate-500">
          7 nodes
        </span>
      </div>

      {/* SVG Tree Canvas */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-1">
        <svg viewBox="0 0 320 198" className="h-auto w-full" role="img" aria-label="Binary Search Tree">
          {/* Edges */}
          {EDGES.map(({ from, to }) => {
            const a = NODE_MAP[from];
            const b = NODE_MAP[to];
            const key = `${from}-${to}`;
            const isActive = activeEdges.includes(key);
            return (
              <line
                key={key}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={isActive ? '#f59e0b' : '#cbd5e1'}
                strokeWidth={isActive ? 4 : 2.5}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((n) => {
            const toneKey = nodeTone[n.val] || 'parent';
            const style = TONE_SVG[toneKey] || TONE_SVG.parent;
            const isEmphasized = toneKey === 'root' || toneKey === 'active' || toneKey === 'found';
            return (
              <g key={n.val} className="transition-all duration-300">
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={isEmphasized ? 21 : 18}
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth={isEmphasized ? 3 : 2}
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  fill={style.text}
                  className="font-mono text-[13px] font-extrabold"
                >
                  {n.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Traversal Output Strip */}
      {visitedOrder.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            Inorder Output (Sorted)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visitedOrder.map((v) => (
              <span
                key={v}
                className="animate-pop-in rounded-md bg-emerald-600 px-2 py-0.5 font-mono text-xs font-extrabold text-white"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      )}

      {note && (
        <p className="rounded-xl bg-indigo-50 px-3 py-1.5 text-center text-[11px] font-semibold text-indigo-900">
          {note}
        </p>
      )}
    </div>
  );
}

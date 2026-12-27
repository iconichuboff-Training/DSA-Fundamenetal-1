const TONE_STYLES = {
  active: 'border-indigo-400 bg-indigo-50 text-indigo-950 shadow-xs',
  base: 'border-amber-400 bg-amber-50 text-amber-950',
  compare: 'border-rose-400 bg-rose-50 text-rose-950',
  sorted: 'border-emerald-500 bg-emerald-100 text-emerald-950 font-extrabold shadow-xs',
  dim: 'border-slate-200 bg-slate-50 text-slate-400 opacity-75',
};

export default function MergeSortVisual({ state }) {
  const { phase, rows = [], note } = state;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span
          className={`rounded-lg px-2.5 py-1 font-mono font-bold uppercase ${
            phase === 'divide'
              ? 'bg-indigo-100 text-indigo-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {phase === 'divide' ? '1. Divide (Split)' : phase === 'done' ? 'Sorted!' : '2. Conquer (Merge)'}
        </span>
        <span className="font-mono text-[11px] font-bold text-slate-500">O(n log n)</span>
      </div>

      {/* Tree Layers */}
      <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="animate-fade-slide space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {row.label}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {row.groups.map((grp, gIdx) => (
                <div
                  key={gIdx}
                  className={`flex items-center gap-1 rounded-xl border-2 px-1.5 py-1 transition-all duration-300 ${
                    TONE_STYLES[grp.tone] || TONE_STYLES.active
                  }`}
                >
                  {grp.vals.map((v, vIdx) => (
                    <span
                      key={vIdx}
                      className="flex h-7 min-w-[26px] items-center justify-center rounded-md bg-white/80 px-1 font-mono text-xs font-extrabold"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {note && (
        <div className="rounded-xl bg-slate-900 px-3 py-1.5 text-center font-mono text-[11px] font-semibold text-amber-300">
          {note}
        </div>
      )}
    </div>
  );
}

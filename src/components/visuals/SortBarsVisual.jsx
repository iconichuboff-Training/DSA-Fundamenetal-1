export default function SortBarsVisual({ state }) {
  const {
    array = [],
    comparing = [],
    swapping = [],
    sorted = [],
    pivot = null,
    pivotLabel = 'pivot',
    activeRange = null,
    passLabel,
    comparisons = 0,
    swaps = 0,
    keyBanner = null,
  } = state;

  const maxVal = Math.max(...array, 1);

  return (
    <div className="space-y-3">
      {/* Counters Row */}
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono font-bold text-white">
          {passLabel || 'Sort'}
        </span>
        <div className="flex items-center gap-1.5 font-mono font-bold">
          <span className="rounded-lg bg-amber-100 px-2 py-1 text-amber-800">
            cmp: {comparisons}
          </span>
          <span className="rounded-lg bg-rose-100 px-2 py-1 text-rose-800">
            moves: {swaps}
          </span>
        </div>
      </div>

      {/* Optional lifted key banner (Insertion Sort) */}
      {keyBanner && (
        <div className="animate-fade-slide rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-center font-mono text-xs font-bold text-indigo-800">
          {keyBanner}
        </div>
      )}

      {/* Vertical Bars Stage */}
      <div className="flex h-40 items-end justify-around gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 pb-2 pt-6">
        {array.map((val, idx) => {
          const isSwapping = swapping.includes(idx);
          const isComparing = comparing.includes(idx);
          const isPivot = pivot === idx;
          const isSorted = sorted.includes(idx);
          const outOfRange =
            activeRange && (idx < activeRange[0] || idx > activeRange[1]) && !isSorted;

          const heightPct = Math.max(22, Math.round((val / maxVal) * 100));

          const barColor = isSwapping
            ? 'bg-rose-500 border-rose-700 text-white -translate-y-1.5 shadow-md'
            : isPivot
            ? 'bg-indigo-600 border-indigo-800 text-white shadow-md'
            : isComparing
            ? 'bg-amber-400 border-amber-600 text-amber-950 shadow-sm'
            : isSorted
            ? 'bg-emerald-500 border-emerald-700 text-white'
            : outOfRange
            ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-50'
            : 'bg-sky-200 border-sky-400 text-sky-950';

          return (
            <div key={idx} className="relative flex h-full flex-1 flex-col items-center justify-end">
              {isPivot && (
                <span className="absolute -top-5 rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                  {pivotLabel}
                </span>
              )}
              <div
                style={{ height: `${heightPct}%` }}
                className={`flex w-full max-w-[44px] items-start justify-center rounded-t-xl border-2 pt-1.5 font-mono text-xs font-extrabold transition-all duration-300 ease-out ${barColor}`}
              >
                {val}
              </div>
              <span className="mt-1 font-mono text-[10px] font-semibold text-slate-400">
                {idx}
              </span>
            </div>
          );
        })}
      </div>

      {/* Color Legend */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-semibold text-slate-600">
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" /> compare
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> swap/shift
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-indigo-600" /> {pivotLabel}
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> sorted
        </span>
      </div>
    </div>
  );
}

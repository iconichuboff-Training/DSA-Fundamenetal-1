export default function SearchVisual({ state }) {
  const {
    algo,
    arr = [],
    target,
    current,
    checked = [],
    eliminated = [],
    low,
    high,
    mid,
    found,
    comparisons = 0,
  } = state;

  const isBinary = algo === 'binary';

  return (
    <div className="space-y-3">
      {/* Header Metrics */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="rounded-lg bg-indigo-100 px-2.5 py-1 font-mono font-bold text-indigo-800">
          target = {target}
        </span>
        <div className="flex items-center gap-2">
          {isBinary && low !== undefined && high !== undefined && (
            <span className="rounded-lg bg-sky-100 px-2 py-1 font-mono text-[11px] font-bold text-sky-800">
              [{low}..{high}]
            </span>
          )}
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono font-bold text-slate-700">
            cmp: {comparisons}
          </span>
        </div>
      </div>

      {/* Array Cells */}
      <div className="pt-6">
        <div
          className={`grid gap-1.5 ${
            arr.length <= 6 ? 'grid-cols-6' : 'grid-cols-8'
          }`}
        >
          {arr.map((val, idx) => {
            const isFound = found === idx;
            const isCurrent = isBinary ? mid === idx : current === idx;
            const isEliminated = eliminated.includes(idx);
            const isChecked = checked.includes(idx) && !isFound && !isCurrent;

            const pointers = [];
            if (isBinary) {
              if (low === idx) pointers.push({ text: 'L', cls: 'bg-sky-600' });
              if (mid === idx) pointers.push({ text: 'M', cls: 'bg-amber-500' });
              if (high === idx) pointers.push({ text: 'H', cls: 'bg-violet-600' });
            } else if (current === idx) {
              pointers.push({ text: 'i', cls: isFound ? 'bg-emerald-600' : 'bg-amber-500' });
            }

            const boxStyle = isFound
              ? 'border-emerald-500 bg-emerald-500 text-white scale-105 shadow-md ring-2 ring-emerald-200'
              : isCurrent
              ? 'border-amber-500 bg-amber-100 text-amber-950 scale-105 shadow-sm'
              : isEliminated
              ? 'border-slate-200 bg-slate-100 text-slate-300 opacity-50 line-through'
              : isChecked
              ? 'border-slate-200 bg-slate-100 text-slate-400'
              : 'border-slate-300 bg-white text-slate-900';

            return (
              <div key={idx} className="relative flex flex-col items-center">
                {pointers.length > 0 && (
                  <div className="absolute -top-6 flex gap-0.5">
                    {pointers.map((p) => (
                      <span
                        key={p.text}
                        className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white shadow-xs ${p.cls}`}
                      >
                        {p.text}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  className={`flex h-12 w-full items-center justify-center rounded-xl border-2 font-mono ${
                    arr.length <= 6 ? 'text-base' : 'text-xs'
                  } font-extrabold transition-all duration-300 ${boxStyle}`}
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
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">
        {isBinary ? (
          <>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-600" /> L=low
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" /> M=mid
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-violet-600" /> H=high
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-300" /> eliminated
            </span>
          </>
        ) : (
          <>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" /> checking
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-300" /> checked
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> found
            </span>
          </>
        )}
      </div>
    </div>
  );
}

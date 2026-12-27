import { ArrowDown } from 'lucide-react';

export default function ArrayIndexVisual({ state }) {
  const { nums = [], target, current, foundIndex, checked = [], status } = state;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="rounded-lg bg-indigo-100 px-2.5 py-1 font-mono font-bold text-indigo-800">
          target = {target}
        </span>
        <span
          className={`rounded-lg px-2.5 py-1 font-mono font-bold transition-colors ${
            foundIndex >= 0
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          foundIndex = {foundIndex}
        </span>
      </div>

      {/* Index vs Value Header */}
      <div className="rounded-xl bg-slate-50 px-3 py-3 pt-7">
        <div className="grid grid-cols-5 gap-2">
          {nums.map((val, idx) => {
            const isCurrent = current === idx;
            const isFound = foundIndex === idx || (isCurrent && status === 'match');
            const isChecked = checked.includes(idx) && !isCurrent && !isFound;

            const boxClasses = isFound
              ? 'border-emerald-500 bg-emerald-100 text-emerald-950 scale-105 shadow-md ring-2 ring-emerald-300'
              : isCurrent
              ? 'border-amber-500 bg-amber-50 text-amber-950 scale-[1.03] shadow-sm'
              : isChecked
              ? 'border-slate-200 bg-slate-100 text-slate-400'
              : 'border-slate-300 bg-white text-slate-900';

            return (
              <div key={idx} className="relative flex flex-col items-center">
                {isCurrent && (
                  <div className="absolute -top-7 flex flex-col items-center text-amber-600">
                    <span className="rounded bg-amber-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                      i={idx}
                    </span>
                    <ArrowDown className="h-3 w-3" />
                  </div>
                )}

                <div
                  className={`flex h-14 w-full flex-col items-center justify-center rounded-xl border-2 transition-all duration-300 ${boxClasses}`}
                >
                  <span className="text-[9px] font-semibold uppercase tracking-wide opacity-60">
                    val
                  </span>
                  <span className="font-mono text-lg font-extrabold leading-none">{val}</span>
                </div>

                <div
                  className={`mt-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                    isFound
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200/80 text-slate-700'
                  }`}
                >
                  [{idx}]
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-4 text-[10px] font-semibold text-slate-500">
          <span>Top box = Value</span>
          <span>•</span>
          <span>Bottom tag = Index (starts at 0)</span>
        </div>
      </div>

      {/* Output Banner */}
      {foundIndex >= 0 && (
        <div className="animate-pop-in flex items-center justify-between rounded-xl border-2 border-emerald-400 bg-emerald-50 px-3 py-2 font-mono text-xs font-bold text-emerald-900">
          <span>nums[{foundIndex}] == {target}</span>
          <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-white">
            Index: {foundIndex}
          </span>
        </div>
      )}
    </div>
  );
}

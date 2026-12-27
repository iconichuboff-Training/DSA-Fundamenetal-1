import { CheckCircle2, XCircle } from 'lucide-react';

export default function TwoSumVisual({ state }) {
  const { arr = [], target, i, j, sum, matched, matches = [], checks, done } = state;

  return (
    <div className="space-y-3">
      {/* Top Status Chips */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="rounded-lg bg-indigo-100 px-2.5 py-1 font-mono font-bold text-indigo-800">
          target = {target}
        </span>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono font-semibold text-slate-600">
          checks: {checks}
        </span>
      </div>

      {/* Array with i & j pointers */}
      <div className="pt-5">
        <div className="grid grid-cols-5 gap-2">
          {arr.map((val, idx) => {
            const isI = i === idx;
            const isJ = j === idx;
            const inCurrentPair = isI || isJ;
            const boxStyle =
              inCurrentPair && matched === true
                ? 'border-emerald-500 bg-emerald-100 text-emerald-950 scale-105 shadow-md'
                : inCurrentPair && matched === false
                ? 'border-amber-400 bg-amber-50 text-amber-950 scale-[1.03]'
                : isI
                ? 'border-indigo-500 bg-indigo-50 text-indigo-950'
                : isJ
                ? 'border-sky-500 bg-sky-50 text-sky-950'
                : 'border-slate-200 bg-slate-50 text-slate-700';

            return (
              <div key={idx} className="relative flex flex-col items-center">
                {/* Pointer Tag */}
                <div className="absolute -top-6 flex gap-1">
                  {isI && (
                    <span className="rounded-md bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white shadow-xs">
                      i={idx}
                    </span>
                  )}
                  {isJ && (
                    <span className="rounded-md bg-sky-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white shadow-xs">
                      j={idx}
                    </span>
                  )}
                </div>

                {/* Box */}
                <div
                  className={`flex h-14 w-full items-center justify-center rounded-xl border-2 font-mono text-lg font-extrabold transition-all duration-300 ${boxStyle}`}
                >
                  {val}
                </div>

                {/* Index */}
                <span className="mt-1 font-mono text-[10px] font-semibold text-slate-400">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live if Condition Evaluation */}
      <div
        className={`flex items-center justify-between rounded-xl border-2 px-3 py-2.5 font-mono text-xs font-bold transition-all duration-300 ${
          matched === true
            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
            : matched === false
            ? 'border-slate-300 bg-slate-100 text-slate-600'
            : 'border-slate-200 bg-slate-50 text-slate-500'
        }`}
      >
        {i !== null && j !== null ? (
          <>
            <span>
              {arr[i]} + {arr[j]} = {sum} {matched ? '==' : '!='} {target}
            </span>
            <span className="flex items-center gap-1 uppercase">
              {matched ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">TRUE</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-slate-400" />
                  <span className="text-slate-500">FALSE</span>
                </>
              )}
            </span>
          </>
        ) : (
          <span className="w-full text-center">
            {done ? 'Nested loop complete!' : 'if (arr[i] + arr[j] == 9)'}
          </span>
        )}
      </div>

      {/* Collected Matching Pairs */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
        <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Matching Pairs Found ({matches.length})
        </div>
        {matches.length === 0 ? (
          <div className="font-mono text-xs text-slate-400">[ none yet ]</div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {matches.map((m, idx) => (
              <span
                key={idx}
                className="animate-pop-in inline-flex items-center gap-1 rounded-lg border border-emerald-400 bg-emerald-100 px-2.5 py-1 font-mono text-xs font-extrabold text-emerald-900"
              >
                ({m.a}, {m.b})
                <span className="text-[10px] font-semibold text-emerald-700">
                  [{m.i},{m.j}]
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

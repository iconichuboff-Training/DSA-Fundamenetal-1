import { Zap, AlertTriangle } from 'lucide-react';

export default function DpTableVisual({ state }) {
  const {
    mode,
    dp = [],
    active,
    baseCases = [],
    sources = [],
    formula,
    badge,
    note,
    comparison,
  } = state;

  return (
    <div className="space-y-3">
      {/* Top Badge */}
      <div className="flex items-center justify-between text-xs">
        <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono font-bold text-white">
          {badge || 'DP Table'}
        </span>
        <span className="font-mono text-[10px] font-bold text-indigo-700">
          fib(0..6)
        </span>
      </div>

      {/* Overlap Mini Diagram on Intro */}
      {mode === 'overlap' && (
        <div className="rounded-xl border-2 border-amber-200 bg-amber-50/70 p-3 text-center">
          <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-200 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-900">
            <AlertTriangle className="h-3 w-3" /> Repeated Work in Recursion
          </div>
          <div className="space-y-1.5 font-mono text-xs font-bold">
            <div className="mx-auto w-fit rounded-lg bg-white px-3 py-1 shadow-xs text-slate-900">
              fib(4)
            </div>
            <div className="flex justify-center gap-6 text-slate-400">
              <span>↙</span>
              <span>↘</span>
            </div>
            <div className="flex justify-center gap-4">
              <span className="rounded-lg bg-white px-2.5 py-1 shadow-xs text-slate-800">
                fib(3)
              </span>
              <span className="rounded-lg border-2 border-rose-500 bg-rose-100 px-2.5 py-1 text-rose-800">
                fib(2) ★
              </span>
            </div>
            <div className="flex justify-center gap-12 text-slate-400">
              <span>↙ ↘</span>
              <span className="text-[10px] text-rose-600">duplicate!</span>
            </div>
            <div className="flex justify-start pl-6 gap-2 sm:pl-14">
              <span className="rounded-lg border-2 border-rose-500 bg-rose-100 px-2 py-0.5 text-rose-800">
                fib(2) ★
              </span>
              <span className="rounded-lg bg-white px-2 py-0.5 text-slate-600">
                fib(1)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* DP Array Table */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
          <span>DP Table (saved answers)</span>
          <span className="font-mono">dp[i]</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {dp.map((val, idx) => {
            const isActive = active === idx;
            const isSrc1 = sources[0] === idx;
            const isSrc2 = sources[1] === idx;
            const isBase = baseCases.includes(idx) && !isSrc1 && !isSrc2 && !isActive;

            const boxStyle = isActive
              ? 'border-emerald-500 bg-emerald-500 text-white scale-105 shadow-md ring-2 ring-emerald-200'
              : isSrc1
              ? 'border-sky-500 bg-sky-100 text-sky-950 shadow-xs'
              : isSrc2
              ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-xs'
              : isBase
              ? 'border-indigo-300 bg-indigo-50 text-indigo-900'
              : val !== null
              ? 'border-slate-300 bg-white text-slate-900'
              : 'border-dashed border-slate-300 bg-slate-100 text-slate-300';

            return (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`flex h-12 w-full items-center justify-center rounded-xl border-2 font-mono text-base font-extrabold transition-all duration-300 ${boxStyle}`}
                >
                  {val !== null ? val : '?'}
                </div>
                <span
                  className={`mt-1 font-mono text-[10px] font-bold ${
                    isActive
                      ? 'text-emerald-700'
                      : isSrc1
                      ? 'text-sky-700'
                      : isSrc2
                      ? 'text-amber-700'
                      : 'text-slate-400'
                  }`}
                >
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Formula Bar */}
      {formula && (
        <div className="animate-fade-slide rounded-xl border-2 border-indigo-200 bg-indigo-50 px-3 py-2 text-center font-mono text-xs font-extrabold text-indigo-950">
          {formula}
        </div>
      )}

      {/* Speed Comparison on Final Step */}
      {comparison && (
        <div className="grid grid-cols-1 gap-1.5 text-xs font-bold">
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-rose-800">
            {comparison.slow}
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-400 bg-emerald-100 px-3 py-2 text-emerald-950">
            <Zap className="h-4 w-4 text-emerald-700" />
            {comparison.fast}
          </div>
        </div>
      )}

      {note && (
        <p className="rounded-xl bg-slate-900 px-3 py-1.5 text-center text-[11px] font-semibold text-amber-300">
          {note}
        </p>
      )}
    </div>
  );
}

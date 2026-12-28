import { Coins, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';

export default function CoinChangeVisual({ state }) {
  const {
    coins = [],
    amount,
    dp = [],
    current,
    options = [],
    greedyTrap,
    combo = [],
    badge,
    hint,
    done,
  } = state;

  return (
    <div className="space-y-3">
      {/* Coins & Target Header */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <Coins className="h-4 w-4 text-amber-600" />
          <div className="flex gap-1">
            {coins.map((c) => (
              <span
                key={c}
                className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-100 font-mono text-xs font-extrabold text-amber-950 shadow-2xs"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
        <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono font-bold text-white">
          {badge || `Target: ${amount}`}
        </span>
      </div>

      {/* Greedy Trap Warning on Intro */}
      {greedyTrap && (
        <div className="rounded-xl border-2 border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-900">
          <div className="mb-0.5 flex items-center gap-1.5 font-extrabold text-rose-700">
            <AlertTriangle className="h-4 w-4" />
            Greedy Trap!
          </div>
          Greedy grabs the biggest coin first: <span className="font-mono font-bold">4 + 1 + 1 = 3 coins</span>.
          Can DP beat 3 coins?
        </div>
      )}

      {/* DP Table dp[0..6] */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
          <span>Minimum Coins Table</span>
          <span className="font-mono">amount → coins</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {dp.map((val, amt) => {
            const isCurr = current === amt;
            const isUsed = options.some((o) => o.rem === amt);
            const isBestSrc = options.some((o) => o.isBest && o.rem === amt);

            const boxStyle =
              done && amt === amount
                ? 'border-emerald-600 bg-emerald-600 text-white scale-110 shadow-md ring-2 ring-emerald-200'
                : isCurr
                ? 'border-indigo-600 bg-indigo-600 text-white scale-105 shadow-md'
                : isBestSrc
                ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                : isUsed
                ? 'border-amber-400 bg-amber-50 text-amber-950'
                : val !== '∞'
                ? 'border-slate-300 bg-white text-slate-900'
                : 'border-dashed border-slate-300 bg-slate-100 text-slate-400';

            return (
              <div key={amt} className="flex flex-col items-center">
                <div
                  className={`flex h-11 w-full items-center justify-center rounded-xl border-2 font-mono text-sm font-extrabold transition-all duration-300 ${boxStyle}`}
                >
                  {val}
                </div>
                <span
                  className={`mt-1 font-mono text-[10px] font-bold ${
                    isCurr ? 'text-indigo-700' : 'text-slate-500'
                  }`}
                >
                  ₹{amt}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Candidate Coin Checks */}
      {options.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Test Coins That Fit Amount {current}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {options.map((opt) => (
              <div
                key={opt.coin}
                className={`animate-fade-slide flex items-center justify-between rounded-xl border-2 px-3 py-1.5 font-mono text-xs font-bold ${
                  opt.isBest
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                <span>
                  coin {opt.coin} → 1 + best({opt.rem}) = 1 + {opt.prev}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                    opt.isBest ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {opt.isBest && <CheckCircle2 className="h-3 w-3" />}
                  {opt.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Best Combination Summary */}
      {done && (
        <div className="animate-pop-in space-y-2 rounded-xl border-2 border-emerald-500 bg-emerald-100 p-3 text-center">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
            Optimal DP Solution
          </div>
          <div className="flex items-center justify-center gap-2">
            {combo.map((c, idx) => (
              <span
                key={idx}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-700 bg-emerald-600 font-mono text-base font-extrabold text-white shadow-sm"
              >
                {c}
              </span>
            ))}
            <span className="font-mono text-sm font-extrabold text-emerald-950">
              = {amount} (2 coins!)
            </span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-800">
            Beats Greedy&apos;s 3 coins (4 + 1 + 1)!
          </div>
        </div>
      )}

      {hint && !done && (
        <div className="flex items-start gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-900">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
          <span>{hint}</span>
        </div>
      )}
    </div>
  );
}

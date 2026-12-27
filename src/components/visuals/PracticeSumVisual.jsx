import { CheckCircle2, XCircle, Lightbulb, Target } from 'lucide-react';

export default function PracticeSumVisual({ state }) {
  const { arr = [], target, first, second, sum, matched, hint, foundPair, tries = 0, done } = state;

  return (
    <div className="space-y-3">
      {/* Logic Header */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-100 px-2.5 py-1 font-extrabold text-indigo-800">
          <Target className="h-3.5 w-3.5" />
          Target Sum = {target}
        </span>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono font-bold text-slate-600">
          Tries: {tries}
        </span>
      </div>

      {/* Array Numbers */}
      <div className="pt-6">
        <div className="grid grid-cols-5 gap-2">
          {arr.map((val, idx) => {
            const isFirst = first === idx;
            const isSecond = second === idx;
            const isPicked = isFirst || isSecond;

            const boxStyle =
              isPicked && matched === true
                ? 'border-emerald-500 bg-emerald-500 text-white scale-105 shadow-md ring-2 ring-emerald-200'
                : isPicked && matched === false
                ? 'border-amber-400 bg-amber-50 text-amber-950 scale-[1.03]'
                : isFirst
                ? 'border-indigo-500 bg-indigo-50 text-indigo-950'
                : 'border-slate-200 bg-slate-50 text-slate-700';

            return (
              <div key={idx} className="relative flex flex-col items-center">
                {isFirst && (
                  <span className="absolute -top-6 rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                    1st
                  </span>
                )}
                {isSecond && (
                  <span className="absolute -top-6 rounded-md bg-sky-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                    2nd
                  </span>
                )}

                <div
                  className={`flex h-14 w-full items-center justify-center rounded-xl border-2 font-mono text-xl font-extrabold transition-all duration-300 ${boxStyle}`}
                >
                  {val}
                </div>

                <span className="mt-1 font-mono text-[10px] font-semibold text-slate-400">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Plain Math Comparison Card */}
      <div
        className={`flex items-center justify-between rounded-xl border-2 px-3.5 py-2.5 text-sm font-extrabold transition-all duration-300 ${
          matched === true
            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
            : matched === false
            ? 'border-amber-300 bg-amber-50/70 text-amber-950'
            : 'border-slate-200 bg-slate-50 text-slate-600'
        }`}
      >
        {first !== null && second !== null ? (
          <>
            <span className="font-mono">
              {arr[first]} + {arr[second]} = {sum}
            </span>
            <span className="inline-flex items-center gap-1 text-xs uppercase">
              {matched ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">Equals {target}!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-amber-600" />
                  <span className="text-amber-800">Not {target}</span>
                </>
              )}
            </span>
          </>
        ) : (
          <span className="w-full text-center text-xs">? + ? = {target}</span>
        )}
      </div>

      {/* Answer / Logical Hint */}
      {foundPair && done ? (
        <div className="animate-pop-in flex items-center justify-between rounded-xl border-2 border-emerald-500 bg-emerald-100 px-3.5 py-2.5 text-xs font-extrabold text-emerald-950">
          <span>Answer Pair</span>
          <span className="font-mono text-sm">
            {foundPair.a} + {foundPair.b} = {target} [{foundPair.i}, {foundPair.j}]
          </span>
        </div>
      ) : (
        hint && (
          <div className="flex items-start gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-900">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
            <span>{hint}</span>
          </div>
        )
      )}
    </div>
  );
}

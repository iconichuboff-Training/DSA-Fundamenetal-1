import { Box, Terminal, Play } from 'lucide-react';

const COLOR_STYLES = {
  sky: 'border-sky-400 bg-sky-50 text-sky-900',
  amber: 'border-amber-400 bg-amber-50 text-amber-900',
  violet: 'border-violet-400 bg-violet-50 text-violet-900',
  emerald: 'border-emerald-400 bg-emerald-50 text-emerald-900',
};

const BADGE_STYLES = {
  sky: 'bg-sky-600 text-white',
  amber: 'bg-amber-600 text-white',
  violet: 'bg-violet-600 text-white',
  emerald: 'bg-emerald-600 text-white',
};

export default function JavaBasicsVisual({ state }) {
  const { phase, vars = [], consoleLines = [], activeVar, secondaryActiveVar, highlightBadge, expression } = state;

  return (
    <div className="space-y-3">
      {/* Program Shell Indicator */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
            {phase === 'main' ? <Play className="h-3.5 w-3.5 fill-current" /> : <Box className="h-3.5 w-3.5" />}
          </div>
          <div>
            <div className="font-mono text-xs font-bold text-slate-900">
              {phase === 'class' ? 'class Main { ... }' : 'Main.main()'}
            </div>
            <div className="text-[10px] font-medium text-slate-500">
              {phase === 'class'
                ? 'Container holding code'
                : phase === 'main'
                ? 'JVM starts executing here'
                : 'Stack memory variables'}
            </div>
          </div>
        </div>
        {highlightBadge && (
          <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-[10px] font-bold text-indigo-700">
            {highlightBadge}
          </span>
        )}
      </div>

      {/* Memory Boxes Grid */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
          <span>Memory Boxes</span>
          <span>{vars.length} / 4 allocated</span>
        </div>

        {vars.length === 0 ? (
          <div className="flex h-24 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-xs font-medium text-slate-400">
            No variables created yet — step forward to allocate memory.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {vars.map((v) => {
              const isActive = activeVar === v.name || secondaryActiveVar === v.name;
              return (
                <div
                  key={v.name}
                  className={`animate-pop-in relative rounded-xl border-2 p-2.5 transition-all duration-300 ${
                    COLOR_STYLES[v.color] || COLOR_STYLES.sky
                  } ${isActive ? 'scale-[1.03] ring-2 ring-indigo-500 ring-offset-1 shadow-md' : 'shadow-xs'}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        BADGE_STYLES[v.color] || BADGE_STYLES.sky
                      }`}
                    >
                      {v.type}
                    </span>
                    <span className="font-mono text-[9px] font-semibold opacity-70">{v.size}</span>
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-extrabold tracking-tight text-slate-900">
                    {v.value}
                  </div>
                  <div className="font-mono text-[11px] font-semibold opacity-80">
                    name: <span className="font-bold">{v.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Expression Join Helper */}
      {expression && (
        <div className="animate-fade-slide rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-center font-mono text-xs font-bold text-indigo-800">
          {expression}
        </div>
      )}

      {/* Output Console */}
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-emerald-300">
        <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <Terminal className="h-3 w-3" />
          Console Output
        </div>
        <div className="min-h-[44px] px-3 py-2 font-mono text-xs">
          {consoleLines.length === 0 ? (
            <span className="text-slate-600">// waiting for System.out.println()</span>
          ) : (
            consoleLines.map((line, idx) => (
              <div
                key={idx}
                className={`animate-fade-slide ${
                  idx > 0 ? 'mt-0.5 text-[10px] text-slate-400' : 'font-bold text-emerald-300'
                }`}
              >
                &gt; {line}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

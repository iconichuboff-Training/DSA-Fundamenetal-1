import { ArrowRight, Terminal } from 'lucide-react';

const ROLE_STYLES = {
  highlight: 'border-indigo-500 bg-indigo-50 text-indigo-950 shadow-md ring-2 ring-indigo-200',
  active: 'border-amber-500 bg-amber-50 text-amber-950 scale-105 shadow-md ring-2 ring-amber-200',
  visited: 'border-slate-300 bg-slate-100 text-slate-600',
  new: 'border-violet-500 bg-violet-50 text-violet-950 scale-105 shadow-md ring-2 ring-violet-200',
  sorted: 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm',
  deleted: 'border-rose-400 border-dashed bg-rose-50 text-rose-500 opacity-60 line-through',
};

export default function LinkedListVisual({ state }) {
  const { mode, nodes = [], badge, comparison, note, output } = state;

  return (
    <div className="space-y-3">
      {/* Top Badge */}
      <div className="flex items-center justify-between text-xs">
        <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono font-bold text-white">
          {badge || 'Linked List'}
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {mode === 'anatomy' ? 'Structure' : 'Singly Linked'}
        </span>
      </div>

      {/* Node Anatomy View */}
      {mode === 'anatomy' ? (
        <div className="space-y-3 py-2">
          <div className="flex items-center justify-center gap-2">
            <div className="animate-pop-in flex overflow-hidden rounded-2xl border-2 border-indigo-500 bg-white shadow-md">
              <div className="flex flex-col items-center justify-center border-r-2 border-indigo-200 bg-indigo-50 px-5 py-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  data
                </span>
                <span className="font-mono text-2xl font-extrabold text-indigo-950">10</span>
              </div>
              <div className="flex flex-col items-center justify-center bg-sky-50 px-4 py-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">
                  next
                </span>
                <ArrowRight className="mt-1 h-5 w-5 text-sky-600" />
              </div>
            </div>
            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs font-bold text-slate-400">
              next node
            </div>
          </div>

          {comparison && (
            <div className="grid grid-cols-1 gap-1.5 text-[11px] font-semibold">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">
                {comparison.left}
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-900">
                {comparison.right}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Chain View */
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 pb-3 pt-7">
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-7">
            {nodes.map((node) => {
              const style =
                ROLE_STYLES[node.role] || 'border-slate-300 bg-white text-slate-900 shadow-xs';
              return (
                <div key={node.id} className="relative flex items-center gap-1.5">
                  {/* Tags above node */}
                  {(node.tag || node.pointer) && (
                    <div className="absolute -top-6 left-1/2 flex -translate-x-1/2 gap-1 whitespace-nowrap">
                      {node.tag && (
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                          {node.tag}
                        </span>
                      )}
                      {node.pointer && (
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-white ${
                            node.pointer === 'new'
                              ? 'bg-violet-600'
                              : node.pointer === 'next'
                              ? 'bg-emerald-600'
                              : 'bg-amber-500'
                          }`}
                        >
                          {node.pointer}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Node Box: [data | •] */}
                  <div
                    className={`flex items-stretch overflow-hidden rounded-xl border-2 transition-all duration-300 ${style}`}
                  >
                    <div className="flex h-11 min-w-[40px] items-center justify-center px-2 font-mono text-base font-extrabold">
                      {node.data}
                    </div>
                    <div className="flex w-5 items-center justify-center border-l border-current/20 bg-black/5">
                      <span className="h-2 w-2 rounded-full bg-current opacity-70" />
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </div>
              );
            })}

            {/* null terminator */}
            <span className="rounded-lg border-2 border-dashed border-slate-300 bg-white px-2 py-2 font-mono text-xs font-extrabold text-slate-400">
              null
            </span>
          </div>
        </div>
      )}

      {output && (
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs font-bold text-emerald-300">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">&gt; {output}</span>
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

import { ArrowUp, ArrowDown, Layers, ListOrdered } from 'lucide-react';

export default function StackQueueVisual({ state }) {
  const {
    stack = [],
    queue = [],
    stackAction,
    queueAction,
    highlightStack = null,
    highlightQueue = null,
    peekStack = null,
    peekQueue = null,
    removedStack = null,
    removedQueue = null,
    note,
    summary,
    uses,
  } = state;

  return (
    <div className="space-y-3">
      {/* Dual Mobile Columns */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* STACK (LIFO) */}
        <div className="flex flex-col rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-900">
              <Layers className="h-3.5 w-3.5 text-indigo-600" />
              Stack
            </span>
            <span className="rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
              LIFO
            </span>
          </div>

          <div className="mb-2 rounded-lg bg-white px-2 py-1 text-center font-mono text-[10px] font-bold text-indigo-800 shadow-2xs">
            {stackAction}
          </div>

          {/* Removed indicator */}
          <div className="mb-1 flex h-5 items-center justify-center">
            {removedStack !== null ? (
              <span className="animate-pop-in inline-flex items-center gap-0.5 rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-rose-700">
                <ArrowUp className="h-3 w-3" /> out: {removedStack}
              </span>
            ) : (
              <span className="font-mono text-[9px] font-semibold text-indigo-400">
                ↕ TOP in/out
              </span>
            )}
          </div>

          {/* Open-top Bucket */}
          <div className="flex min-h-[128px] flex-col-reverse justify-start gap-1.5 rounded-b-xl border-x-2 border-b-2 border-indigo-300 bg-white/80 p-2">
            {stack.length === 0 ? (
              <div className="my-auto text-center font-mono text-[10px] font-semibold text-slate-300">
                empty
              </div>
            ) : (
              stack.map((val, idx) => {
                const isTop = idx === stack.length - 1;
                const isNew = highlightStack === idx;
                const isPeek = peekStack === idx;
                return (
                  <div
                    key={`${val}-${idx}`}
                    className={`animate-pop-in flex h-9 items-center justify-between rounded-lg border-2 px-2.5 font-mono text-sm font-extrabold transition-all duration-300 ${
                      isPeek
                        ? 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-200'
                        : isNew
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                        : 'border-indigo-300 bg-indigo-50 text-indigo-950'
                    }`}
                  >
                    <span>{val}</span>
                    {isTop && (
                      <span className="text-[8px] font-bold uppercase opacity-70">top</span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* QUEUE (FIFO) */}
        <div className="flex flex-col rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-900">
              <ListOrdered className="h-3.5 w-3.5 text-emerald-600" />
              Queue
            </span>
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
              FIFO
            </span>
          </div>

          <div className="mb-2 rounded-lg bg-white px-2 py-1 text-center font-mono text-[10px] font-bold text-emerald-800 shadow-2xs">
            {queueAction}
          </div>

          {/* Exit indicator */}
          <div className="mb-1 flex h-5 items-center justify-center">
            {removedQueue !== null ? (
              <span className="animate-pop-in inline-flex items-center gap-0.5 rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-rose-700">
                <ArrowUp className="h-3 w-3" /> out: {removedQueue}
              </span>
            ) : (
              <span className="font-mono text-[9px] font-semibold text-emerald-600">
                ↑ FRONT out
              </span>
            )}
          </div>

          {/* Open-top & open-bottom Lane */}
          <div className="flex min-h-[128px] flex-col justify-start gap-1.5 rounded-sm border-x-2 border-emerald-300 bg-white/80 p-2">
            {queue.length === 0 ? (
              <div className="my-auto text-center font-mono text-[10px] font-semibold text-slate-300">
                empty
              </div>
            ) : (
              queue.map((val, idx) => {
                const isFront = idx === 0;
                const isRear = idx === queue.length - 1;
                const isNew = highlightQueue === idx;
                const isPeek = peekQueue === idx;
                return (
                  <div
                    key={`${val}-${idx}`}
                    className={`animate-pop-in flex h-9 items-center justify-between rounded-lg border-2 px-2.5 font-mono text-sm font-extrabold transition-all duration-300 ${
                      isPeek
                        ? 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-200'
                        : isNew
                        ? 'border-sky-500 bg-sky-100 text-sky-950'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    }`}
                  >
                    <span>{val}</span>
                    <span className="text-[8px] font-bold uppercase opacity-70">
                      {isFront && isRear ? 'f/r' : isFront ? 'front' : isRear ? 'rear' : ''}
                    </span>
                  </div>
                );
              })
            )}
          </div>
          <div className="mt-1 flex items-center justify-center gap-0.5 font-mono text-[9px] font-semibold text-emerald-600">
            <ArrowDown className="h-3 w-3" /> REAR in
          </div>
        </div>
      </div>

      {/* Real-World Summary */}
      {summary && uses && (
        <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-2 text-indigo-900">
            <div className="mb-0.5 font-extrabold uppercase tracking-wider text-indigo-700">
              Stack Uses
            </div>
            {uses.stack}
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-emerald-900">
            <div className="mb-0.5 font-extrabold uppercase tracking-wider text-emerald-700">
              Queue Uses
            </div>
            {uses.queue}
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

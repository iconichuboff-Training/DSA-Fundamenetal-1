import { ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function PracticeSwapVisual({ state }) {
  const { a, b, temp, transfer, highlight = [], warning, done, output } = state;

  const boxes = [
    { key: 'a', label: 'a', val: a, color: 'indigo' },
    { key: 'temp', label: 'temp', val: temp, color: 'amber' },
    { key: 'b', label: 'b', val: b, color: 'sky' },
  ];

  const getBoxStyle = (box) => {
    const isHighlighted = highlight.includes(box.key);
    if (box.val === null) {
      return 'border-dashed border-slate-300 bg-slate-50 text-slate-300';
    }
    if (done && (box.key === 'a' || box.key === 'b')) {
      return 'border-emerald-500 bg-emerald-100 text-emerald-950 shadow-md ring-2 ring-emerald-200';
    }
    if (isHighlighted && box.key === 'temp') {
      return 'border-amber-500 bg-amber-100 text-amber-950 scale-105 shadow-md ring-2 ring-amber-300';
    }
    if (isHighlighted && box.key === 'a') {
      return 'border-indigo-500 bg-indigo-100 text-indigo-950 scale-105 shadow-md ring-2 ring-indigo-300';
    }
    if (isHighlighted && box.key === 'b') {
      return 'border-sky-500 bg-sky-100 text-sky-950 scale-105 shadow-md ring-2 ring-sky-300';
    }
    return 'border-slate-300 bg-white text-slate-900';
  };

  return (
    <div className="space-y-3">
      {/* Three Memory Boxes */}
      <div className="grid grid-cols-3 gap-3 py-2">
        {boxes.map((box) => {
          const isTarget = transfer?.to === box.key;
          const isSource = transfer?.from === box.key;
          return (
            <div key={box.key} className="flex flex-col items-center">
              <div className="mb-1 flex items-center gap-1">
                <span
                  className={`font-mono text-xs font-extrabold ${
                    box.key === 'temp' ? 'text-amber-700' : 'text-slate-700'
                  }`}
                >
                  {box.label}
                </span>
                {isSource && (
                  <span className="rounded bg-slate-200 px-1 text-[9px] font-bold text-slate-700">
                    OUT
                  </span>
                )}
                {isTarget && (
                  <span className="rounded bg-emerald-600 px-1 text-[9px] font-bold text-white">
                    IN
                  </span>
                )}
              </div>
              <div
                className={`flex h-20 w-full items-center justify-center rounded-2xl border-2 font-mono text-3xl font-extrabold transition-all duration-300 ${getBoxStyle(
                  box
                )} ${isTarget ? 'animate-float-swap' : ''}`}
              >
                {box.val !== null ? box.val : '—'}
              </div>
              <span className="mt-1 text-[10px] font-semibold text-slate-400">
                {box.key === 'temp' ? 'backup box' : 'variable'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Transfer Indicator */}
      {transfer && (
        <div className="animate-pop-in flex items-center justify-center gap-2 rounded-xl border-2 border-indigo-300 bg-indigo-50 px-3 py-2 font-mono text-sm font-extrabold text-indigo-900">
          <span className="rounded bg-white px-2 py-0.5 shadow-xs">
            {transfer.from} ({transfer.value})
          </span>
          <ArrowRight className="h-4 w-4 text-indigo-600" />
          <span className="rounded bg-indigo-600 px-2 py-0.5 text-white">
            {transfer.to} = {transfer.value}
          </span>
        </div>
      )}

      {/* Warning Note on Initial Step */}
      {warning && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>{warning}</span>
        </div>
      )}

      {/* Final Result */}
      {done && (
        <div className="animate-pop-in flex items-center justify-between rounded-xl border-2 border-emerald-500 bg-emerald-100 px-3.5 py-2.5 text-xs font-extrabold text-emerald-950">
          <span className="font-mono text-sm">{output}</span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> Swapped
          </span>
        </div>
      )}
    </div>
  );
}

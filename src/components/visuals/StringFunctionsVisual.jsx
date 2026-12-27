export default function StringFunctionsVisual({ state }) {
  const { text = 'HELLO JAVA', displayText, activeIndices = [], rangeMarker, methodCall, result, resultType, note } = state;
  const shown = displayText || text;

  const resultBadgeClass =
    resultType === 'boolean-true'
      ? 'border-emerald-400 bg-emerald-100 text-emerald-900'
      : resultType === 'number'
      ? 'border-amber-400 bg-amber-100 text-amber-900'
      : resultType === 'char'
      ? 'border-sky-400 bg-sky-100 text-sky-900'
      : resultType === 'string'
      ? 'border-violet-400 bg-violet-100 text-violet-900'
      : 'border-slate-300 bg-slate-100 text-slate-800';

  return (
    <div className="space-y-3">
      {/* Method Call Banner */}
      <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-900 px-3 py-2 text-xs">
        <span className="font-mono font-bold text-amber-300">{methodCall}</span>
        <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300">
          len={text.length}
        </span>
      </div>

      {/* Character-Index Grid */}
      <div className="grid grid-cols-10 gap-1 py-1">
        {shown.split('').map((ch, idx) => {
          const isActive = activeIndices.includes(idx);
          const isSpace = ch === ' ';
          return (
            <div key={idx} className="flex flex-col items-center">
              <div
                className={`flex h-11 w-full items-center justify-center rounded-lg border-2 font-mono text-sm font-extrabold transition-all duration-300 ${
                  isActive
                    ? 'scale-105 border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {isSpace ? (
                  <span className="text-[10px] opacity-60">␣</span>
                ) : (
                  ch
                )}
              </div>
              <span
                className={`mt-1 font-mono text-[10px] font-bold ${
                  isActive ? 'text-indigo-700' : 'text-slate-400'
                }`}
              >
                {idx}
              </span>
            </div>
          );
        })}
      </div>

      {/* Range Marker for substring */}
      {rangeMarker && (
        <div className="rounded-lg bg-indigo-50 px-3 py-1 text-center font-mono text-[11px] font-bold text-indigo-800">
          start = {rangeMarker.start} (inclusive) → end = {rangeMarker.end} (exclusive)
        </div>
      )}

      {/* Return Value Box */}
      <div
        className={`animate-fade-slide flex items-center justify-between rounded-xl border-2 px-3 py-2.5 ${resultBadgeClass}`}
      >
        <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
          Returns
        </span>
        <span className="font-mono text-base font-extrabold">{result}</span>
      </div>

      {note && (
        <p className="text-center text-[11px] font-medium text-slate-500">{note}</p>
      )}
    </div>
  );
}

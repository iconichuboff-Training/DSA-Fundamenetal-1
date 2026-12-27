const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'static',
  'void',
  'class',
  'int',
  'double',
  'boolean',
  'char',
  'String',
  'for',
  'while',
  'if',
  'else',
  'return',
  'break',
  'true',
  'false',
  'new',
]);

function renderHighlightedLine(line) {
  const commentIndex = line.indexOf('//');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';

  // Tokenize strings, words, numbers, and symbols
  const tokens = codePart.match(/"[^"]*"|\b\w+\b|\s+|[^\s\w"]/g) || [];

  return (
    <>
      {tokens.map((tok, idx) => {
        if (tok.startsWith('"')) {
          return (
            <span key={idx} className="text-emerald-300">
              {tok}
            </span>
          );
        }
        if (JAVA_KEYWORDS.has(tok)) {
          return (
            <span key={idx} className="text-sky-300 font-semibold">
              {tok}
            </span>
          );
        }
        if (/^\d+(\.\d+)?$/.test(tok)) {
          return (
            <span key={idx} className="text-amber-300">
              {tok}
            </span>
          );
        }
        if (tok === 'System' || tok === 'out' || tok === 'println') {
          return (
            <span key={idx} className="text-indigo-200">
              {tok}
            </span>
          );
        }
        return <span key={idx}>{tok}</span>;
      })}
      {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
    </>
  );
}

export default function CodeBlock({ code, activeLine, compact = false }) {
  if (!code) return null;
  const lines = code.split('\n');

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/90 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] font-medium tracking-wide text-slate-400">
          Java
        </span>
      </div>
      <div className="code-scroll overflow-x-auto py-2">
        <pre className={`font-mono ${compact ? 'text-[11px] leading-[1.45]' : 'text-[12px] leading-[1.55]'} text-slate-100`}>
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const isActive = activeLine === lineNum;
            return (
              <div
                key={lineNum}
                className={`flex min-w-max items-start px-3 transition-all duration-200 ${
                  isActive
                    ? 'border-l-4 border-amber-400 bg-amber-400/20 text-white'
                    : 'border-l-4 border-transparent text-slate-300'
                }`}
              >
                <span
                  className={`mr-3 w-4 shrink-0 select-none text-right text-[11px] ${
                    isActive ? 'font-bold text-amber-300' : 'text-slate-600'
                  }`}
                >
                  {lineNum}
                </span>
                <code className="pr-3">{line.length ? renderHighlightedLine(line) : ' '}</code>
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
}

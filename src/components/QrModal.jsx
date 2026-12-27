import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, X, ExternalLink } from 'lucide-react';
import { buildStudentLiveUrl } from '../lib/room.js';

export default function QrModal({ roomCode, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const liveUrl = buildStudentLiveUrl(roomCode);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Student Join QR
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 active:scale-95"
            aria-label="Close QR modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600">
          Scan with any phone camera to follow live — no login required.
        </p>

        <div className="my-5 inline-flex rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-sm">
          <QRCodeSVG value={liveUrl} size={210} level="M" includeMargin={false} />
        </div>

        <div className="mb-4 rounded-2xl bg-slate-100 px-4 py-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Room Code
          </div>
          <div className="font-mono text-3xl font-extrabold tracking-[0.22em] text-slate-900">
            {roomCode}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Link Copied!' : 'Copy Live Link'}
          </button>
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 active:scale-[0.98]"
          >
            <ExternalLink className="h-4 w-4" />
            Open
          </a>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Presentation,
  Smartphone,
  ArrowRight,
  Radio,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { generateRoomCode, normalizeRoomCode } from '../lib/room.js';
import { isSupabaseConfigured } from '../lib/supabase.js';
import { TOPICS, getGroupedTopics } from '../topics/index.js';

export default function Home() {
  const navigate = useNavigate();
  const [roomInput, setRoomInput] = useState('');
  const [error, setError] = useState('');
  const groups = getGroupedTopics();

  const handleJoin = (e) => {
    e.preventDefault();
    const cleaned = normalizeRoomCode(roomInput);
    if (cleaned.length < 3) {
      setError('Enter a valid room code (at least 3 characters).');
      return;
    }
    setError('');
    navigate(`/live?room=${encodeURIComponent(cleaned)}`);
  };

  const handleStartHost = () => {
    const code = generateRoomCode(5);
    navigate(`/host?room=${encodeURIComponent(code)}`);
  };

  return (
    <div className="min-h-dvh bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-md flex-col gap-5">
        {/* Header / Brand */}
        <header className="text-center">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            <Radio className="h-3.5 w-3.5 animate-pulse text-indigo-600" />
            {isSupabaseConfigured ? 'Supabase Realtime Ready' : 'Local Demo Mode (Two-Tab Sync)'}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            ClassBoard <span className="text-indigo-600">Live</span>
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-600">
            Live visual lessons for Linked List, Stack &amp; Queue, Tree, DP &amp; Coin Change.
          </p>
        </header>

        {/* Action 1: Join as Student */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Join as Student</h2>
              <p className="text-xs font-medium text-slate-500">
                No login needed. Enter the code on the board.
              </p>
            </div>
          </div>

          <form onSubmit={handleJoin} className="space-y-3">
            <input
              type="text"
              value={roomInput}
              onChange={(e) => {
                setRoomInput(normalizeRoomCode(e.target.value));
                if (error) setError('');
              }}
              placeholder="ROOM CODE"
              inputMode="text"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3.5 text-center font-mono text-2xl font-extrabold tracking-[0.22em] text-slate-900 uppercase outline-none transition-colors placeholder:text-base placeholder:tracking-widest placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white"
            />
            {error && <p className="text-center text-xs font-semibold text-rose-600">{error}</p>}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-base font-extrabold text-white shadow-sm transition-transform active:scale-[0.98]"
            >
              Join Live Class
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-3 px-2">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            or teach
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* Action 2: Start Tutor Session */}
        <section className="rounded-3xl border border-indigo-200 bg-indigo-600 p-5 text-white shadow-md">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-white">
              <Presentation className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold">Start Tutor Session</h2>
              <p className="text-xs font-medium text-indigo-100">
                Get a QR code &amp; one-handed mobile remote.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartHost}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-base font-extrabold text-indigo-700 shadow-sm transition-transform active:scale-[0.98]"
          >
            <Sparkles className="h-5 w-5" />
            Create Room &amp; Open Remote
          </button>
        </section>

        {/* Included Topics Preview */}
        <footer className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-indigo-600" />
              Ready-to-Teach Curriculum
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
              {TOPICS.length} Topics
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {groups.map((g) => (
              <span
                key={g.name}
                className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600"
              >
                {g.name.replace(/^\d+\.\s*/, '')}
              </span>
            ))}
          </div>
          {!isSupabaseConfigured && (
            <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-900">
              <strong>Demo Tip:</strong> Start a tutor session, click the QR icon, then click{' '}
              <em>Open</em> to watch real-time sync across two tabs before adding Supabase keys.
            </p>
          )}
        </footer>
      </div>
    </div>
  );
}

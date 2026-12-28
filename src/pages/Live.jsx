import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ThumbsUp,
  HelpCircle,
  Lock,
  Unlock,
  ChevronLeft,
  ChevronRight,
  Radio,
  ArrowRight,
  Home as HomeIcon,
} from 'lucide-react';
import { createRoomSync } from '../lib/sync.js';
import { normalizeRoomCode, loadCachedRoomState } from '../lib/room.js';
import { DEFAULT_TOPIC_ID, getTopicById } from '../topics/index.js';
import TopicVisual from '../components/TopicVisual.jsx';
import CodeBlock from '../components/CodeBlock.jsx';

export default function Live() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roomCode = normalizeRoomCode(searchParams.get('room'));

  const [manualInput, setManualInput] = useState('');
  const [tutorState, setTutorState] = useState(() => {
    const cached = loadCachedRoomState(roomCode);
    return (
      cached || {
        topic: DEFAULT_TOPIC_ID,
        step: 0,
        locked: true,
        playing: false,
        showCode: false,
      }
    );
  });
  const [localStep, setLocalStep] = useState(() => {
    const cached = loadCachedRoomState(roomCode);
    return cached ? cached.step : 0;
  });
  const [hasReceivedLive, setHasReceivedLive] = useState(() => Boolean(loadCachedRoomState(roomCode)));
  const [connection, setConnection] = useState({ status: 'connecting', mode: 'demo' });
  const [sentVote, setSentVote] = useState(null); // 'got_it' | 're_explain' | null

  const syncRef = useRef(null);

  useEffect(() => {
    if (!roomCode) return undefined;

    const sync = createRoomSync({
      roomCode,
      role: 'student',
      onState: (incoming) => {
        setHasReceivedLive(true);
        setTutorState((prev) => {
          const topicChanged = prev.topic !== incoming.topic;
          const stepChanged = prev.step !== incoming.step;
          if (incoming.locked || topicChanged) {
            setLocalStep(incoming.step);
          }
          if (topicChanged || stepChanged) {
            setSentVote(null);
          }
          return incoming;
        });
      },
      onConnectionChange: (info) => {
        setConnection(info);
      },
    });
    syncRef.current = sync;

    return () => {
      sync.destroy();
      syncRef.current = null;
    };
  }, [roomCode]);

  // If no room code was passed in URL, prompt right here
  if (!roomCode) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-50 p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const code = normalizeRoomCode(manualInput);
            if (code.length >= 3) {
              navigate(`/live?room=${encodeURIComponent(code)}`);
            }
          }}
          className="w-full max-w-sm space-y-4 rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm"
        >
          <h1 className="text-xl font-extrabold text-slate-900">Enter Classroom Code</h1>
          <p className="text-xs font-medium text-slate-500">
            Ask your tutor for the code on the board or scan the QR code.
          </p>
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(normalizeRoomCode(e.target.value))}
            placeholder="ROOM CODE"
            autoCapitalize="characters"
            className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-center font-mono text-2xl font-extrabold tracking-[0.2em] uppercase outline-none focus:border-indigo-500 focus:bg-white"
          />
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3.5 text-sm font-extrabold text-white active:scale-[0.98]"
          >
            Join Session
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link to="/" className="inline-block text-xs font-bold text-slate-500 hover:text-slate-800">
            Back to Home
          </Link>
        </form>
      </div>
    );
  }

  const currentTopic = getTopicById(tutorState.topic);
  const maxStep = Math.max(0, currentTopic.steps.length - 1);
  const displayedStepIndex = tutorState.locked
    ? Math.min(Math.max(0, tutorState.step), maxStep)
    : Math.min(Math.max(0, localStep), maxStep);
  const stepData = currentTopic.steps[displayedStepIndex];
  const progressPct = maxStep === 0 ? 100 : Math.round((displayedStepIndex / maxStep) * 100);
  const isOutOfSync = !tutorState.locked && localStep !== tutorState.step;

  const handleFeedback = (type) => {
    setSentVote(type);
    syncRef.current?.sendFeedback(type, `${currentTopic.id}:${displayedStepIndex}`);
  };

  return (
    <div className={`min-h-dvh bg-slate-50 ${tutorState.locked ? 'pb-24' : 'pb-40'}`}>
      <div className="mx-auto w-full max-w-md space-y-3 px-3 pt-3">
        {/* Minimal Student Top Bar */}
        <header className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-xs">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 active:scale-95"
              aria-label="Home"
            >
              <HomeIcon className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-1.5">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  connection.status === 'connected'
                    ? 'bg-emerald-500'
                    : 'bg-amber-400 animate-pulse'
                }`}
              />
              <span className="font-mono text-xs font-extrabold tracking-widest text-slate-900">
                {roomCode}
              </span>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              tutorState.locked
                ? 'bg-indigo-50 text-indigo-700'
                : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {tutorState.locked ? (
              <>
                <Lock className="h-3 w-3" />
                Following Tutor
              </>
            ) : (
              <>
                <Unlock className="h-3 w-3" />
                Self-Paced
              </>
            )}
          </span>
        </header>

        {/* Waiting hint if no tutor broadcast received yet */}
        {!hasReceivedLive && (
          <div className="flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-800">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            Waiting for tutor&apos;s live slide… showing topic 1.
          </div>
        )}

        {/* Topic & Step Header */}
        <section className="rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
              {currentTopic.group}
            </span>
            <span className="font-mono text-[11px] font-bold text-slate-500">
              Step {displayedStepIndex + 1} / {currentTopic.steps.length}
            </span>
          </div>
          <h1 className="mt-0.5 text-lg font-extrabold tracking-tight text-slate-900">
            {currentTopic.title}
          </h1>
          {currentTopic.definition && (
            <p className="mt-1 rounded-xl bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-slate-600">
              <span className="font-bold text-slate-800">Definition:</span> {currentTopic.definition}
            </p>
          )}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="mt-2 text-sm font-bold text-slate-800">{stepData?.title}</div>
        </section>

        {/* Animated Visual Area */}
        <div key={`${currentTopic.id}-${displayedStepIndex}`} className="animate-fade-slide">
          <TopicVisual topic={currentTopic} step={stepData} />
        </div>

        {/* Concise 1-Line Explanation */}
        <section className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 px-3.5 py-2.5">
          <p className="text-center text-sm font-bold leading-snug text-indigo-950">
            {stepData?.explanation}
          </p>
        </section>

        {/* Compact Java Code — only visible after tutor grants permission */}
        {tutorState.showCode && currentTopic.code && (
          <div className="animate-fade-slide">
            <CodeBlock code={currentTopic.code} activeLine={stepData?.line} compact />
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <footer className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 pt-2.5 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-md">
        <div className="mx-auto max-w-md space-y-2">
          {/* Self-Paced Controls (only when tutor unlocks) */}
          {!tutorState.locked && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setLocalStep((s) => Math.max(0, s - 1));
                  setSentVote(null);
                }}
                disabled={displayedStepIndex <= 0}
                className="flex h-11 flex-1 items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-100 text-xs font-extrabold text-slate-800 active:scale-95 disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              {isOutOfSync && (
                <button
                  type="button"
                  onClick={() => setLocalStep(tutorState.step)}
                  className="h-11 rounded-xl bg-indigo-100 px-3 text-[11px] font-extrabold text-indigo-800 active:scale-95"
                >
                  Sync #{tutorState.step + 1}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setLocalStep((s) => Math.min(maxStep, s + 1));
                  setSentVote(null);
                }}
                disabled={displayedStepIndex >= maxStep}
                className="flex h-11 flex-1 items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-100 text-xs font-extrabold text-slate-800 active:scale-95 disabled:opacity-35"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Lightweight Silent Feedback Buttons */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleFeedback('got_it')}
              className={`flex h-13 items-center justify-center gap-2 rounded-2xl border-2 text-sm font-extrabold transition-all active:scale-95 ${
                sentVote === 'got_it'
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-md'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900'
              }`}
            >
              <ThumbsUp className="h-4 w-4" />
              {sentVote === 'got_it' ? 'Sent: Got It!' : 'Got It'}
            </button>

            <button
              type="button"
              onClick={() => handleFeedback('re_explain')}
              className={`flex h-13 items-center justify-center gap-2 rounded-2xl border-2 text-sm font-extrabold transition-all active:scale-95 ${
                sentVote === 're_explain'
                  ? 'border-amber-500 bg-amber-500 text-white shadow-md'
                  : 'border-amber-300 bg-amber-50 text-amber-900'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              {sentVote === 're_explain' ? 'Pinged Tutor!' : 'Re-explain'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

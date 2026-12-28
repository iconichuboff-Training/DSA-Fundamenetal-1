import { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  QrCode,
  Users,
  ThumbsUp,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Lock,
  Unlock,
  Home as HomeIcon,
  Code2,
  Eye,
  EyeOff,
  SkipBack,
  SkipForward,
  KeyRound,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { createRoomSync } from '../lib/sync.js';
import {
  generateRoomCode,
  normalizeRoomCode,
  loadCachedRoomState,
} from '../lib/room.js';
import {
  DEFAULT_TOPIC_ID,
  TOPICS,
  getTopicById,
  getGroupedTopics,
} from '../topics/index.js';
import TopicVisual from '../components/TopicVisual.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import QrModal from '../components/QrModal.jsx';

const groupedTopics = getGroupedTopics();
const TUTOR_AUTH_KEY = 'classboard-tutor-verified';
const TUTOR_PASSWORD = import.meta.env.VITE_TUTOR_PASSWORD || 'Yuva10';

function checkTutorVerified() {
  try {
    return sessionStorage.getItem(TUTOR_AUTH_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Host() {
  const [searchParams] = useSearchParams();
  const roomHint = normalizeRoomCode(searchParams.get('room'));
  const [verified, setVerified] = useState(checkTutorVerified);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (verified) {
    return <HostRemote />;
  }

  const handleUnlock = (e) => {
    e.preventDefault();
    if (password.trim() === TUTOR_PASSWORD) {
      try {
        sessionStorage.setItem(TUTOR_AUTH_KEY, '1');
      } catch {
        // Ignore storage errors in private browsing
      }
      setError('');
      setVerified(true);
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-50 px-4 py-8">
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
            <KeyRound className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Tutor Verification
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-500">
            Enter the tutor password to open the classroom remote.
          </p>
          {roomHint && (
            <span className="mt-2.5 inline-block rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-slate-700">
              ROOM: {roomHint}
            </span>
          )}
        </div>

        <form onSubmit={handleUnlock} className="space-y-3.5">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter tutor password"
              autoFocus
              autoComplete="current-password"
              className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 py-3.5 pl-4 pr-12 text-center font-mono text-lg font-bold tracking-wider text-slate-900 outline-none transition-colors placeholder:font-sans placeholder:text-sm placeholder:font-medium placeholder:tracking-normal placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/70"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {error && (
            <div className="animate-fade-slide flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition-transform active:scale-[0.98]"
          >
            Unlock Tutor Remote
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800"
          >
            <HomeIcon className="h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function HostRemote() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRoom = normalizeRoomCode(searchParams.get('room'));

  const [roomCode] = useState(() => initialRoom || generateRoomCode(5));
  const [sessionState, setSessionState] = useState(() => {
    const cached = loadCachedRoomState(initialRoom || roomCode);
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

  const [studentCount, setStudentCount] = useState(0);
  const [connection, setConnection] = useState({ status: 'connecting', mode: 'demo' });
  const [qrOpen, setQrOpen] = useState(false);
  const [previewCode, setPreviewCode] = useState(false);
  const [feedbackPulse, setFeedbackPulse] = useState(null);
  // Map of clientId -> 'got_it' | 're_explain' for current step
  const [feedbackByClient, setFeedbackByClient] = useState({});

  const syncRef = useRef(null);
  const latestStateRef = useRef(sessionState);
  latestStateRef.current = sessionState;

  // Ensure URL carries the room code so refreshing keeps the same classroom
  useEffect(() => {
    if (initialRoom !== roomCode) {
      setSearchParams({ room: roomCode }, { replace: true });
    }
  }, [initialRoom, roomCode, setSearchParams]);

  const currentTopic = getTopicById(sessionState.topic);
  const currentTopicIdx = TOPICS.findIndex((t) => t.id === currentTopic.id);
  const prevTopic = currentTopicIdx > 0 ? TOPICS[currentTopicIdx - 1] : null;
  const nextTopic =
    currentTopicIdx >= 0 && currentTopicIdx < TOPICS.length - 1
      ? TOPICS[currentTopicIdx + 1]
      : null;
  const maxStep = Math.max(0, currentTopic.steps.length - 1);
  const safeStep = Math.min(Math.max(0, sessionState.step), maxStep);
  const isLastStep = safeStep >= maxStep;
  const currentStepData = currentTopic.steps[safeStep];
  const stepKey = `${currentTopic.id}:${safeStep}`;

  const resetFeedbackTallies = useCallback(() => {
    setFeedbackByClient({});
  }, []);

  // Broadcast helper
  const commitState = useCallback(
    (updater, clearFeedback = false) => {
      setSessionState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        const payload = {
          topic: next.topic,
          step: next.step,
          locked: Boolean(next.locked),
          playing: Boolean(next.playing),
          showCode: Boolean(next.showCode),
        };
        if (syncRef.current) {
          syncRef.current.broadcastState(payload);
        }
        return payload;
      });
      if (clearFeedback) {
        resetFeedbackTallies();
      }
    },
    [resetFeedbackTallies]
  );

  // Connect room transport
  useEffect(() => {
    const sync = createRoomSync({
      roomCode,
      role: 'host',
      onRequestState: () => {
        sync.broadcastState(latestStateRef.current);
      },
      onStudentCount: (count) => {
        setStudentCount(count);
      },
      onConnectionChange: (info) => {
        setConnection(info);
      },
      onFeedback: (payload) => {
        if (!payload?.clientId) return;
        setFeedbackByClient((prev) => ({
          ...prev,
          [payload.clientId]: payload.type,
        }));
        setFeedbackPulse(payload.type);
        setTimeout(() => setFeedbackPulse(null), 500);
      },
    });
    syncRef.current = sync;
    sync.broadcastState(latestStateRef.current);

    return () => {
      sync.destroy();
      syncRef.current = null;
    };
  }, [roomCode]);

  // Auto-step playback timer
  useEffect(() => {
    if (!sessionState.playing) return undefined;

    const intervalMs = currentTopic.autoPlayMs || 2000;
    const timer = setInterval(() => {
      setSessionState((prev) => {
        const topicObj = getTopicById(prev.topic);
        const last = topicObj.steps.length - 1;
        if (prev.step >= last) {
          const stopped = { ...prev, playing: false };
          syncRef.current?.broadcastState(stopped);
          return stopped;
        }
        const next = { ...prev, step: prev.step + 1 };
        syncRef.current?.broadcastState(next);
        resetFeedbackTallies();
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [sessionState.playing, currentTopic.autoPlayMs, resetFeedbackTallies]);

  // Action handlers
  const handleTopicChange = useCallback(
    (newTopicId) => {
      commitState(
        (prev) => ({
          topic: newTopicId,
          step: 0,
          locked: prev.locked,
          playing: false,
          showCode: false,
        }),
        true
      );
      setPreviewCode(false);
    },
    [commitState]
  );

  const handleToggleStudentCode = () => {
    commitState((prev) => ({ ...prev, showCode: !prev.showCode }), false);
  };

  const handlePrevTopic = useCallback(() => {
    if (prevTopic) handleTopicChange(prevTopic.id);
  }, [prevTopic, handleTopicChange]);

  const handleNextTopic = useCallback(() => {
    if (nextTopic) handleTopicChange(nextTopic.id);
  }, [nextTopic, handleTopicChange]);

  const handlePrev = useCallback(() => {
    commitState((prev) => {
      if (prev.step <= 0) return prev;
      return { ...prev, step: prev.step - 1, playing: false };
    }, true);
  }, [commitState]);

  const handleNext = useCallback(() => {
    commitState((prev) => {
      const topicObj = getTopicById(prev.topic);
      if (prev.step >= topicObj.steps.length - 1) return prev;
      return { ...prev, step: prev.step + 1, playing: false };
    }, true);
  }, [commitState]);

  const handleReset = () => {
    commitState((prev) => ({ ...prev, step: 0, playing: false }), true);
  };

  const handleTogglePlay = () => {
    commitState((prev) => {
      const topicObj = getTopicById(prev.topic);
      if (!prev.playing && prev.step >= topicObj.steps.length - 1) {
        return { ...prev, step: 0, playing: true };
      }
      return { ...prev, playing: !prev.playing };
    }, false);
  };

  const handleToggleLock = () => {
    commitState((prev) => ({ ...prev, locked: !prev.locked }), false);
  };

  // Optional keyboard navigation for laptop/clicker teaching
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Compute feedback totals
  let gotItCount = 0;
  let reExplainCount = 0;
  Object.values(feedbackByClient).forEach((v) => {
    if (v === 'got_it') gotItCount += 1;
    if (v === 're_explain') reExplainCount += 1;
  });

  const progressPct = maxStep === 0 ? 100 : Math.round((safeStep / maxStep) * 100);

  return (
    <div className="min-h-dvh bg-slate-100 pb-52">
      <div className="mx-auto w-full max-w-md px-3 pt-3 space-y-3">
        {/* Top Host Bar */}
        <header className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 active:scale-95"
              aria-label="Back to home"
            >
              <HomeIcon className="h-4 w-4" />
            </Link>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Room
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    connection.status === 'connected' ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'
                  }`}
                />
                <span className="text-[10px] font-semibold text-slate-500">
                  {connection.mode === 'supabase' ? 'Live' : 'Demo'}
                </span>
              </div>
              <div className="font-mono text-base font-extrabold tracking-[0.16em] text-slate-900 leading-none">
                {roomCode}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-1 rounded-xl bg-indigo-50 px-2.5 py-1.5 text-xs font-extrabold text-indigo-800"
              title="Connected students"
            >
              <Users className="h-3.5 w-3.5" />
              <span>{studentCount}</span>
            </div>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="flex h-10 items-center gap-1.5 rounded-xl bg-slate-900 px-3 text-xs font-bold text-white shadow-sm active:scale-95"
            >
              <QrCode className="h-4 w-4" />
              QR
            </button>
          </div>
        </header>

        {/* Live Student Feedback Counters */}
        <section className="grid grid-cols-2 gap-2.5">
          <div
            className={`flex items-center justify-between rounded-2xl border-2 px-3.5 py-2.5 transition-all duration-200 ${
              feedbackPulse === 'got_it'
                ? 'scale-[1.03] border-emerald-500 bg-emerald-100 shadow-md'
                : 'border-emerald-200 bg-emerald-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-emerald-700" />
              <span className="text-xs font-extrabold text-emerald-900">Got It</span>
            </div>
            <span className="font-mono text-xl font-extrabold text-emerald-800">
              {gotItCount}
            </span>
          </div>

          <div
            className={`flex items-center justify-between rounded-2xl border-2 px-3.5 py-2.5 transition-all duration-200 ${
              feedbackPulse === 're_explain'
                ? 'scale-[1.03] border-amber-500 bg-amber-100 shadow-md'
                : 'border-amber-200 bg-amber-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-amber-700" />
              <span className="text-xs font-extrabold text-amber-900">Re-explain</span>
            </div>
            <span className="font-mono text-xl font-extrabold text-amber-800">
              {reExplainCount}
            </span>
          </div>
        </section>

        {/* Topic Selector Dropdown (Grouped) + Prev/Next Topic Buttons */}
        <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="topic-select"
              className="text-[10px] font-bold uppercase tracking-wider text-slate-500"
            >
              Active Topic
            </label>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600">
              Topic {currentTopicIdx + 1} / {TOPICS.length}
            </span>
          </div>
          <select
            id="topic-select"
            value={sessionState.topic}
            onChange={(e) => handleTopicChange(e.target.value)}
            className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
          >
            {groupedTopics.map((group) => (
              <optgroup key={group.name} label={group.name}>
                {group.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.steps.length} steps)
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handlePrevTopic}
              disabled={!prevTopic}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 transition-all active:scale-95 disabled:opacity-35 disabled:active:scale-100"
            >
              <SkipBack className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{prevTopic ? prevTopic.shortTitle : 'Prev Topic'}</span>
            </button>
            <button
              type="button"
              onClick={handleNextTopic}
              disabled={!nextTopic}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 text-xs font-extrabold text-indigo-800 transition-all active:scale-95 disabled:opacity-35 disabled:active:scale-100"
            >
              <span className="truncate">{nextTopic ? `Next: ${nextTopic.shortTitle}` : 'Last Topic'}</span>
              <SkipForward className="h-3.5 w-3.5 shrink-0" />
            </button>
          </div>

          {/* Topic Definition */}
          {currentTopic.definition && (
            <p className="mt-2 rounded-xl bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-slate-600">
              <span className="font-bold text-slate-800">Define:</span> {currentTopic.definition}
            </p>
          )}

          {/* Progress */}
          <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-slate-600">
            <span className="truncate pr-2">{currentStepData?.title}</span>
            <span className="shrink-0 font-mono text-indigo-700">
              {safeStep + 1} / {currentTopic.steps.length}
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </section>

        {/* Live Slide Preview */}
        <TopicVisual key={stepKey} topic={currentTopic} step={currentStepData} />

        {/* 1-Line Explanation + Tutor Code Permission */}
        <section className="space-y-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-semibold leading-snug text-slate-800">
              {currentStepData?.explanation}
            </p>
            {!currentTopic.code && (
              <span className="shrink-0 rounded-lg bg-violet-100 px-2 py-1 text-[10px] font-extrabold text-violet-800">
                Logic Only
              </span>
            )}
          </div>

          {currentTopic.code && (
            <div className="flex items-center gap-2 border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={handleToggleStudentCode}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-all active:scale-95 ${
                  sessionState.showCode
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                    : 'border-slate-300 bg-slate-50 text-slate-800'
                }`}
              >
                {sessionState.showCode ? (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Code Shown to Students
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Show Code to Students
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPreviewCode((v) => !v)}
                className={`flex shrink-0 items-center gap-1 rounded-xl border-2 px-3 py-2 text-xs font-bold active:scale-95 ${
                  previewCode
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
                title="Private tutor code preview"
              >
                <Code2 className="h-3.5 w-3.5" />
                {previewCode ? 'Hide' : 'My View'}
              </button>
            </div>
          )}
        </section>

        {currentTopic.code && previewCode && (
          <CodeBlock code={currentTopic.code} activeLine={currentStepData?.line} compact />
        )}
      </div>

      {/* Fixed Bottom One-Handed Tutor Controls */}
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 pt-2.5 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-md">
        <div className="mx-auto max-w-md space-y-2.5">
          {/* Row 1: Follow Lock + Reset + Play/Pause */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleToggleLock}
              className={`flex h-12 items-center justify-center gap-1.5 rounded-xl border-2 text-xs font-extrabold transition-all active:scale-95 ${
                sessionState.locked
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800'
                  : 'border-slate-300 bg-slate-50 text-slate-700'
              }`}
            >
              {sessionState.locked ? (
                <>
                  <Lock className="h-4 w-4" />
                  Locked
                </>
              ) : (
                <>
                  <Unlock className="h-4 w-4" />
                  Unlocked
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className={`flex h-12 items-center justify-center gap-1.5 rounded-xl border-2 text-xs font-extrabold transition-all active:scale-95 ${
                sessionState.playing
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-slate-300 bg-white text-slate-800'
              }`}
            >
              {sessionState.playing ? (
                <>
                  <Pause className="h-4 w-4 fill-current" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Auto
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-slate-300 bg-white text-xs font-extrabold text-slate-800 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          {/* Row 2: Giant Thumb-Friendly Prev / Next */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={safeStep <= 0}
              className="flex h-16 items-center justify-center gap-1 rounded-2xl border-2 border-slate-300 bg-slate-100 text-base font-extrabold text-slate-900 transition-all active:scale-95 disabled:opacity-35 disabled:active:scale-100"
            >
              <ChevronLeft className="h-6 w-6" />
              Prev
            </button>

            {isLastStep && nextTopic ? (
              <button
                type="button"
                onClick={handleNextTopic}
                className="flex h-16 flex-col items-center justify-center rounded-2xl bg-emerald-600 px-2 text-white shadow-md transition-all active:scale-95"
              >
                <span className="flex items-center gap-1 text-sm font-extrabold leading-tight">
                  Next Topic
                  <SkipForward className="h-4 w-4" />
                </span>
                <span className="max-w-full truncate text-[10px] font-semibold text-emerald-100">
                  {nextTopic.shortTitle}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                disabled={isLastStep}
                className="flex h-16 items-center justify-center gap-1 rounded-2xl bg-indigo-600 text-base font-extrabold text-white shadow-md transition-all active:scale-95 disabled:opacity-35 disabled:active:scale-100"
              >
                Next
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>
        </div>
      </nav>

      <QrModal roomCode={roomCode} isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}

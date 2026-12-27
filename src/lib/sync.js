import { supabase, isSupabaseConfigured } from './supabase.js';
import {
  normalizeRoomCode,
  getClientId,
  saveCachedRoomState,
  loadCachedRoomState,
} from './room.js';

/**
 * Unified lightweight realtime room transport.
 *
 * Uses Supabase Realtime (Broadcast + Presence) when VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY are configured. Otherwise automatically falls back
 * to the browser BroadcastChannel API (+ localStorage snapshot) so Host and
 * Student views can be tested side-by-side in two tabs with zero setup.
 *
 * Primary broadcast state payload:
 *   { topic: string, step: number, locked: boolean, playing: boolean, showCode: boolean }
 */
export function createRoomSync({
  roomCode,
  role, // 'host' | 'student'
  onState,
  onFeedback,
  onRequestState,
  onStudentCount,
  onConnectionChange,
}) {
  const code = normalizeRoomCode(roomCode);
  const channelName = `classboard:${code}`;
  const clientId = getClientId(role);
  const mode = isSupabaseConfigured ? 'supabase' : 'demo';

  let destroyed = false;
  let supabaseChannel = null;
  let broadcastChannel = null;
  let heartbeatTimer = null;
  let pruneTimer = null;
  const activeStudents = new Map(); // clientId -> lastSeenMs (for demo mode)

  const reportCount = (count) => {
    if (!destroyed && onStudentCount) {
      onStudentCount(count);
    }
  };

  const reportStatus = (status) => {
    if (!destroyed && onConnectionChange) {
      onConnectionChange({ status, mode });
    }
  };

  const handleStatePayload = (payload) => {
    if (!payload || typeof payload.topic !== 'string' || typeof payload.step !== 'number') {
      return;
    }
    const clean = {
      topic: payload.topic,
      step: payload.step,
      locked: Boolean(payload.locked),
      playing: Boolean(payload.playing),
      showCode: Boolean(payload.showCode),
    };
    saveCachedRoomState(code, clean);
    if (!destroyed && onState) {
      onState(clean);
    }
  };

  const handleFeedbackPayload = (payload) => {
    if (!payload || (payload.type !== 'got_it' && payload.type !== 're_explain')) return;
    if (!destroyed && onFeedback) {
      onFeedback(payload);
    }
  };

  const emitMessage = (event, payload) => {
    if (destroyed) return;
    if (mode === 'supabase' && supabaseChannel) {
      supabaseChannel.send({
        type: 'broadcast',
        event,
        payload,
      });
    } else if (broadcastChannel) {
      broadcastChannel.postMessage({ event, payload });
    }
  };

  const setupDemoTransport = () => {
    if (typeof BroadcastChannel !== 'undefined') {
      broadcastChannel = new BroadcastChannel(channelName);
      broadcastChannel.onmessage = (e) => {
        const { event, payload } = e.data || {};
        if (!event) return;
        if (event === 'state') {
          handleStatePayload(payload);
        } else if (event === 'feedback') {
          handleFeedbackPayload(payload);
        } else if (event === 'request_state' && role === 'host') {
          if (onRequestState) onRequestState();
        } else if (event === 'presence_ping' && payload?.role === 'student' && payload?.clientId) {
          activeStudents.set(payload.clientId, Date.now());
          reportCount(activeStudents.size);
        } else if (event === 'presence_leave' && payload?.clientId) {
          activeStudents.delete(payload.clientId);
          reportCount(activeStudents.size);
        }
      };
    }

    reportStatus('connected');

    if (role === 'student') {
      // Immediately hydrate from localStorage if host already broadcast earlier
      const cached = loadCachedRoomState(code);
      if (cached && onState) {
        onState(cached);
      }
      // Ask live host for the latest state and announce presence
      emitMessage('request_state', { clientId });
      emitMessage('presence_ping', { clientId, role: 'student' });

      heartbeatTimer = setInterval(() => {
        emitMessage('presence_ping', { clientId, role: 'student' });
      }, 2500);
    }

    if (role === 'host') {
      reportCount(0);
      pruneTimer = setInterval(() => {
        const cutoff = Date.now() - 7500;
        let changed = false;
        for (const [id, lastSeen] of activeStudents.entries()) {
          if (lastSeen < cutoff) {
            activeStudents.delete(id);
            changed = true;
          }
        }
        if (changed) reportCount(activeStudents.size);
      }, 3000);
    }
  };

  const setupSupabaseTransport = () => {
    reportStatus('connecting');

    supabaseChannel = supabase.channel(channelName, {
      config: {
        broadcast: { self: false, ack: false },
        presence: { key: clientId },
      },
    });

    supabaseChannel
      .on('broadcast', { event: 'state' }, ({ payload }) => {
        handleStatePayload(payload);
      })
      .on('broadcast', { event: 'feedback' }, ({ payload }) => {
        handleFeedbackPayload(payload);
      })
      .on('broadcast', { event: 'request_state' }, () => {
        if (role === 'host' && onRequestState) {
          onRequestState();
        }
      })
      .on('presence', { event: 'sync' }, () => {
        const state = supabaseChannel.presenceState();
        let count = 0;
        Object.values(state).forEach((entries) => {
          if (Array.isArray(entries) && entries.some((item) => item.role === 'student')) {
            count += 1;
          }
        });
        reportCount(count);
      })
      .subscribe(async (status) => {
        if (destroyed) return;
        if (status === 'SUBSCRIBED') {
          reportStatus('connected');
          await supabaseChannel.track({ role, clientId, joinedAt: Date.now() });
          if (role === 'student') {
            emitMessage('request_state', { clientId });
          } else if (role === 'host' && onRequestState) {
            onRequestState();
          }
        } else if (status === 'TIMED_OUT' || status === 'CHANNEL_ERROR' || status === 'CLOSED') {
          reportStatus('reconnecting');
        }
      });
  };

  // Start chosen transport
  if (mode === 'supabase') {
    setupSupabaseTransport();
  } else {
    setupDemoTransport();
  }

  // Re-sync cleanly when student wakes phone or regains connectivity
  const handleVisibilityOrOnline = () => {
    if (destroyed) return;
    if (document.visibilityState === 'visible' || navigator.onLine) {
      if (role === 'student') {
        if (mode === 'supabase' && supabaseChannel) {
          supabaseChannel.track({ role, clientId, joinedAt: Date.now() }).catch(() => {});
        }
        emitMessage('request_state', { clientId });
        emitMessage('presence_ping', { clientId, role: 'student' });
      }
    }
  };

  const handleBeforeUnload = () => {
    if (role === 'student' && mode === 'demo' && broadcastChannel) {
      broadcastChannel.postMessage({ event: 'presence_leave', payload: { clientId } });
    }
  };

  window.addEventListener('visibilitychange', handleVisibilityOrOnline);
  window.addEventListener('online', handleVisibilityOrOnline);
  window.addEventListener('pagehide', handleBeforeUnload);
  window.addEventListener('beforeunload', handleBeforeUnload);

  return {
    mode,
    clientId,
    broadcastState(state) {
      const payload = {
        topic: state.topic,
        step: state.step,
        locked: Boolean(state.locked),
        playing: Boolean(state.playing),
        showCode: Boolean(state.showCode),
      };
      saveCachedRoomState(code, payload);
      emitMessage('state', payload);
    },
    sendFeedback(type, stepKey) {
      emitMessage('feedback', {
        type,
        clientId,
        stepKey: stepKey || '',
        ts: Date.now(),
      });
    },
    requestState() {
      emitMessage('request_state', { clientId });
    },
    destroy() {
      destroyed = true;
      clearInterval(heartbeatTimer);
      clearInterval(pruneTimer);
      window.removeEventListener('visibilitychange', handleVisibilityOrOnline);
      window.removeEventListener('online', handleVisibilityOrOnline);
      window.removeEventListener('pagehide', handleBeforeUnload);
      window.removeEventListener('beforeunload', handleBeforeUnload);

      if (broadcastChannel) {
        if (role === 'student') {
          try {
            broadcastChannel.postMessage({ event: 'presence_leave', payload: { clientId } });
          } catch {
            // channel already closed
          }
        }
        broadcastChannel.close();
        broadcastChannel = null;
      }

      if (supabaseChannel && supabase) {
        supabase.removeChannel(supabaseChannel);
        supabaseChannel = null;
      }
    },
  };
}

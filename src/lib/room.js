// Room code generation, normalization, client identity & local persistence helpers

const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // omits ambiguous I, O, 0, 1

export function generateRoomCode(length = 5) {
  let code = '';
  const values = new Uint32Array(length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(values);
    for (let i = 0; i < length; i++) {
      code += ROOM_ALPHABET[values[i] % ROOM_ALPHABET.length];
    }
  } else {
    for (let i = 0; i < length; i++) {
      code += ROOM_ALPHABET[Math.floor(Math.random() * ROOM_ALPHABET.length)];
    }
  }
  return code;
}

export function normalizeRoomCode(raw) {
  if (!raw) return '';
  return String(raw)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8);
}

export function buildStudentLiveUrl(roomCode) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/live?room=${encodeURIComponent(normalizeRoomCode(roomCode))}`;
}

export function getClientId(role = 'student') {
  const key = `classboard-client-${role}`;
  try {
    let id = sessionStorage.getItem(key);
    if (!id) {
      id = `${role}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `${role}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function saveCachedRoomState(roomCode, state) {
  const code = normalizeRoomCode(roomCode);
  if (!code || !state) return;
  try {
    localStorage.setItem(`classboard-state-${code}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function loadCachedRoomState(roomCode) {
  const code = normalizeRoomCode(roomCode);
  if (!code) return null;
  try {
    const raw = localStorage.getItem(`classboard-state-${code}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.topic === 'string' &&
      typeof parsed.step === 'number'
    ) {
      return {
        topic: parsed.topic,
        step: parsed.step,
        locked: Boolean(parsed.locked),
        playing: Boolean(parsed.playing),
        showCode: Boolean(parsed.showCode),
      };
    }
  } catch {
    return null;
  }
  return null;
}

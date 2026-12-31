// Destination B1 Quest — v152 Latest Gemini AI Male TTS (0ms RAM+IDB Cache + Hover Prefetch) -> Online Neural Male -> Local System Male & SFX
// Priority 1: Highest realtime Gemini AI TTS Male (auto-discovered from Google API, voice: Charon en-US)
//             with L1 RAM AudioBuffer cache (0ms), L2 IndexedDB persistent cache, and hover/lesson prefetch.
// Priority 2: Online Neural Male (Edge Microsoft Andrew/Guy/Brian Online -> Chrome Google UK English Male)
// Priority 3 (Lowest): Local System Male (Microsoft Mark -> Microsoft David -> macOS Alex/Daniel), strictly blocking female voices.

let audioCtx = null;
let voiceVolume = 1.0; // Default 100% baseline
let sfxVolume = 0.9;

export function getVoiceVolume() { return voiceVolume; }
export function getSfxVolume() { return sfxVolume; }
export function getAppVolume() { return voiceVolume; }

export function setVoiceVolume(vol) {
  const num = Number(vol);
  if (!Number.isFinite(num)) return voiceVolume;
  voiceVolume = num > 1 ? 1.0 : Math.max(0, Math.min(1, num));
  return voiceVolume;
}

export function setSfxVolume(vol) {
  const num = Number(vol);
  if (!Number.isFinite(num)) return sfxVolume;
  sfxVolume = Math.max(0, Math.min(2.0, num));
  return sfxVolume;
}

export function setAppVolume(vol) {
  return setVoiceVolume(vol);
}

let idleSuspendTimer = null;
let idleCloseTimer = null;
let activeSfxCount = 0;
let activeAiSpeakPending = 0;

function clearIdleAudioTimers() {
  if (idleSuspendTimer) { clearTimeout(idleSuspendTimer); idleSuspendTimer = null; }
  if (idleCloseTimer) { clearTimeout(idleCloseTimer); idleCloseTimer = null; }
}

function scheduleAudioCtxIdleSuspend(suspendDelayMs = 140, closeDelayMs = 850) {
  clearIdleAudioTimers();
  idleSuspendTimer = setTimeout(() => {
    idleSuspendTimer = null;
    if (activeAudioSource || activeSfxCount > 0 || activeAiSpeakPending > 0) return;
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  }, suspendDelayMs);
  idleCloseTimer = setTimeout(() => {
    idleCloseTimer = null;
    if (activeAudioSource || activeSfxCount > 0 || activeAiSpeakPending > 0) return;
    if (audioCtx && audioCtx.state !== 'closed') {
      const toClose = audioCtx;
      audioCtx = null;
      toClose.close().catch(() => {});
    }
  }, closeDelayMs);
}

// v212: Decode WAV -> AudioBuffer using OfflineAudioContext so background prefetch / cache decode NEVER opens hardware speakers!
async function decodeWavWithoutHardware(arrayBuf) {
  const OfflineCls = typeof window !== 'undefined' && (window.OfflineAudioContext || window.webkitOfflineAudioContext);
  if (OfflineCls) {
    try {
      const offCtx = new OfflineCls(1, 1, 24000);
      return await offCtx.decodeAudioData(arrayBuf);
    } catch (_) { globalThis.__hinoDiag?.('sound-fx', _); }
  }
  const ctx = getCtx({ autoResume: false });
  if (!ctx) return null;
  const decoded = await ctx.decodeAudioData(arrayBuf);
  scheduleAudioCtxIdleSuspend(500, 2000);
  return decoded;
}

function getCtx({ autoResume = true } = {}) {
  if (typeof window === 'undefined') return null;
  clearIdleAudioTimers();
  if (audioCtx && audioCtx.state === 'closed') {
    audioCtx = null;
  }
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (autoResume && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !activeAudioSource && activeSfxCount === 0 && audioCtx && audioCtx.state !== 'closed') {
      clearIdleAudioTimers();
      const toClose = audioCtx;
      audioCtx = null;
      toClose.close().catch(() => {});
    }
  });
}

export function playSound(type, enabled = true) {
  if (!enabled || sfxVolume <= 0.01) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (type === 'correct') {
    playTone(ctx, 523.25, now, 0.11, 'triangle', 0.14);
    playTone(ctx, 659.25, now + 0.08, 0.22, 'triangle', 0.16);
  } else if (type === 'wrong') {
    playTone(ctx, 210, now, 0.12, 'sawtooth', 0.08);
    playTone(ctx, 170, now + 0.11, 0.18, 'sawtooth', 0.08);
  } else if (type === 'flip') {
    playTone(ctx, 440, now, 0.06, 'sine', 0.07);
  } else if (type === 'click') {
    playTone(ctx, 560, now, 0.04, 'sine', 0.06);
  } else if (type === 'match') {
    playTone(ctx, 587.33, now, 0.08, 'triangle', 0.12);
    playTone(ctx, 880, now + 0.07, 0.16, 'triangle', 0.14);
  } else if (type === 'levelup') {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      playTone(ctx, freq, now + i * 0.085, 0.24, 'triangle', 0.15);
    });
  }
}

function playTone(ctx, freq, startTime, duration, wave, gainVal) {
  if (sfxVolume <= 0.01) return;
  const boostedGain = Math.max(0.002, Math.min(0.85, gainVal * Math.min(2.0, sfxVolume)));
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(boostedGain, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  gain.gain.linearRampToValueAtTime(0, startTime + duration + 0.015);

  osc.connect(gain);
  gain.connect(ctx.destination);
  activeSfxCount++;
  osc.onended = () => {
    activeSfxCount = Math.max(0, activeSfxCount - 1);
    try { osc.disconnect(); gain.disconnect(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
    if (activeSfxCount === 0 && !activeAudioSource) {
      scheduleAudioCtxIdleSuspend(120, 800);
    }
  };
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

// ============================================================================
// PRIORITY 1: LATEST GEMINI AI MALE TTS (0ms RAM + IndexedDB CACHE + PREFETCH)
// ============================================================================
const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_TTS_MODEL_CACHE_KEY = 'dest_b1_gemini_tts_model_v2';
const GEMINI_TTS_LIVE_CACHE_KEY = 'dest_b1_gemini_tts_live_models_v1';
const GEMINI_TTS_LIVE_TTL_MS = 6 * 60 * 60 * 1000; // Refresh live model list every 6h or immediately on 404
// v237: Only real verified Gemini TTS models in fallback list; newer models are auto-discovered live from Google /v1beta/models
export const GEMINI_TTS_MODELS = [
  'gemini-2.5-flash-preview-tts',
  'gemini-2.5-pro-preview-tts'
];
const PRIMARY_TTS_MODEL = GEMINI_TTS_MODELS[0];
let liveTtsModels = [];
let liveTtsSyncedAt = 0;
let liveTtsSyncPromise = null;

export function scoreTtsModelId(modelId = '') {
  const id = String(modelId || '').trim().toLowerCase();
  if (!id || !/tts/.test(id)) return -1;
  if (/deprecated|legacy/.test(id)) return -1;
  const verMatch = id.match(/gemini-(\d+)(?:\.(\d+))?/);
  const major = verMatch ? Number(verMatch[1]) || 0 : 0;
  const minor = verMatch && verMatch[2] ? Number(verMatch[2]) || 0 : 0;
  let score = major * 1000 + minor * 100;
  // Prefer stable GA over preview/exp
  if (!/preview|exp/.test(id)) score += 40;
  // v237: Highest suitable newest Flash TTS first (fast + high free-tier quota), then Flash-Lite, then Pro TTS (separate quota failover)
  if (/-flash-lite(?:-|$)/.test(id)) score += 26;
  else if (/-flash(?:-|$)/.test(id)) score += 32;
  else if (/-pro(?:-|$)/.test(id)) score += 20;
  return score;
}

export function rankRealtimeTtsModels(modelList = []) {
  const seen = new Set();
  const scored = [];
  for (const raw of modelList) {
    const id = String(raw || '').replace(/^models\//, '').trim();
    if (!id || seen.has(id)) continue;
    const sc = scoreTtsModelId(id);
    if (sc < 0) continue;
    seen.add(id);
    scored.push({ id, sc });
  }
  scored.sort((a, b) => (b.sc - a.sc) || b.id.localeCompare(a.id));
  return scored.map(x => x.id);
}

function loadCachedLiveTtsModels() {
  try {
    const raw = localStorage.getItem(GEMINI_TTS_LIVE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.models) && parsed.models.length && (Date.now() - (Number(parsed.ts) || 0) < GEMINI_TTS_LIVE_TTL_MS)) {
      liveTtsModels = parsed.models;
      liveTtsSyncedAt = Number(parsed.ts) || Date.now();
      return liveTtsModels;
    }
  } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  return null;
}

export async function syncRealtimeTtsModels(apiKey = null, { force = false } = {}) {
  const key = String(apiKey || getSavedGeminiApiKey() || '').trim();
  if (!key) return liveTtsModels.length ? liveTtsModels : [...GEMINI_TTS_MODELS];
  if (!force && liveTtsModels.length && (Date.now() - liveTtsSyncedAt < GEMINI_TTS_LIVE_TTL_MS)) {
    return liveTtsModels;
  }
  if (!force && !liveTtsModels.length) {
    const cached = loadCachedLiveTtsModels();
    if (cached?.length) return cached;
  }
  if (liveTtsSyncPromise && !force) return liveTtsSyncPromise;

  liveTtsSyncPromise = (async () => {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`,
        { signal: ctrl?.signal }
      );
      if (timer) clearTimeout(timer);
      if (!res.ok) return liveTtsModels.length ? liveTtsModels : [...GEMINI_TTS_MODELS];
      const data = await res.json();
      const usable = (data?.models || [])
        .filter(m => {
          const methods = Array.isArray(m?.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
          const name = String(m?.name || '');
          const desc = String(m?.description || '');
          return methods.includes('generateContent') && /tts/i.test(name) && !/deprecated|shut down|discontinued/i.test(desc);
        })
        .map(m => String(m.name || '').replace(/^models\//, ''));
      const ranked = rankRealtimeTtsModels(usable);
      if (ranked.length) {
        liveTtsModels = ranked;
        liveTtsSyncedAt = Date.now();
        // Auto-lock the highest live TTS model available right now
        try {
          localStorage.setItem(GEMINI_TTS_LIVE_CACHE_KEY, JSON.stringify({ ts: liveTtsSyncedAt, models: ranked }));
          localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, ranked[0]);
        } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
        return ranked;
      }
    } catch (_) {
      if (timer) clearTimeout(timer);
    } finally {
      liveTtsSyncPromise = null;
    }
    return liveTtsModels.length ? liveTtsModels : [...GEMINI_TTS_MODELS];
  })();
  return liveTtsSyncPromise;
}
const AI_MALE_VOICE_NAME = 'Charon'; // Crisp, natural American Male academic/narrator voice

const AI_TTS_DB_NAME = 'HiNoAiTtsCacheV1';
const AI_TTS_STORE = 'clips';
const MAX_RAM_CLIPS = 120;

const ramAudioBufferCache = new Map(); // cacheKey -> AudioBuffer (true 0ms playback)
const ramWavBufferCache = new Map();   // cacheKey -> ArrayBuffer (permanent WAV backup for HTMLAudio fallback)
const inflightAiFetches = new Map();   // cacheKey -> Promise<{audioBuffer, wavBuf}|null>
const modelCooldownUntil = new Map();  // modelId -> timestamp ms
const modelFailStreak = new Map();     // modelId -> consecutive 429 count
let lastAiTtsError = { status: 0, reason: '', isQuota: false, modelId: '', at: 0 };
let ttsFallbackMutedUntil = 0;
let activePrefetchCount = 0;
let aiTtsDbPromise = null;

export function getLastAiTtsError() {
  return { ...lastAiTtsError };
}

export function muteAiTtsFallbackNotice(durationMs = 10 * 60 * 1000) {
  ttsFallbackMutedUntil = Date.now() + Math.max(15000, Number(durationMs) || 600000);
}

function formatTtsApiError(status, apiMsg = '') {
  const cleanMsg = String(apiMsg || '').trim();
  if (status === 429) {
    return { status: 429, isQuota: true, reason: 'Google giới hạn lượt giọng AI (429)' };
  }
  if (status === 403 || status === 401) {
    return { status, isQuota: false, reason: `API Key bị từ chối (${status}) — kiểm tra lại key trong Cài đặt` };
  }
  if (status === 400) {
    return { status: 400, isQuota: false, reason: cleanMsg ? `Yêu cầu không hợp lệ (400): ${cleanMsg.slice(0, 70)}` : 'API Key hoặc yêu cầu không hợp lệ (400)' };
  }
  if (status === 404) {
    return { status: 404, isQuota: false, reason: 'Model giọng AI đang bảo trì (404)' };
  }
  if (status >= 500) {
    return { status, isQuota: false, reason: `Máy chủ giọng AI Google tạm bận (${status})` };
  }
  return { status: status || 0, isQuota: false, reason: cleanMsg || 'Mạng chậm hoặc quá thời gian kết nối giọng AI' };
}

function getSavedGeminiApiKey() {
  try { return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim(); } catch (_) { return ''; }
}

function makeAiClipKey(text) {
  const norm = String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\.+$/, '')
    .toLowerCase();
  return `${AI_MALE_VOICE_NAME.toLowerCase()}:${norm}`;
}

function openAiTtsDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!aiTtsDbPromise) {
    aiTtsDbPromise = new Promise(resolve => {
      try {
        const req = indexedDB.open(AI_TTS_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(AI_TTS_STORE)) {
            db.createObjectStore(AI_TTS_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }
  return aiTtsDbPromise;
}

// v174: Request browser Persistent Storage so saved AI voice clips live permanently forever
export function requestPermanentAudioStorage() {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      navigator.storage.persist().catch(() => {});
    }
  } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
}

function extractWavArrayBuffer(val) {
  if (!val) return null;
  if (val instanceof ArrayBuffer) return val;
  if (ArrayBuffer.isView(val) && val.buffer instanceof ArrayBuffer) {
    return val.buffer.slice(val.byteOffset, val.byteOffset + val.byteLength);
  }
  return null;
}

export function normalizeStoredClipRecord(raw) {
  if (!raw) return null;
  const directBuf = extractWavArrayBuffer(raw);
  // Backward compatible with legacy raw ArrayBuffer entries (score 0 so higher models can upgrade them)
  if (directBuf) {
    return { wav: directBuf, modelId: 'legacy-cached', modelScore: 0, savedAt: 0, permanent: true };
  }
  const nestedBuf = extractWavArrayBuffer(raw.wav);
  if (nestedBuf) {
    const score = Number.isFinite(Number(raw.modelScore))
      ? Number(raw.modelScore)
      : Math.max(0, scoreTtsModelId(raw.modelId || ''));
    return {
      wav: nestedBuf,
      modelId: String(raw.modelId || 'unknown'),
      modelScore: score,
      savedAt: Number(raw.savedAt) || 0,
      permanent: true
    };
  }
  return null;
}

export function shouldReplaceCachedClip(existingRecord, incomingModelId) {
  if (!existingRecord) return true;
  const incomingScore = Math.max(0, scoreTtsModelId(incomingModelId || ''));
  const existingScore = Number.isFinite(Number(existingRecord.modelScore))
    ? Number(existingRecord.modelScore)
    : Math.max(0, scoreTtsModelId(existingRecord.modelId || ''));
  // Strictly prioritize higher model; NEVER let a lower/equal model overwrite a higher model's permanent audio
  return incomingScore > existingScore;
}

async function idbGetClipRaw(db, k) {
  return new Promise(resolve => {
    try {
      const tx = db.transaction(AI_TTS_STORE, 'readonly');
      const req = tx.objectStore(AI_TTS_STORE).get(k);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
}

async function idbGetClip(key) {
  try {
    const db = await openAiTtsDb();
    if (!db) return null;
    let raw = await idbGetClipRaw(db, key);
    // Backward-compatible lookup for previously saved clips with trailing period
    if (!raw && !key.endsWith('.')) {
      raw = await idbGetClipRaw(db, `${key}.`);
    }
    return normalizeStoredClipRecord(raw);
  } catch (_) {
    return null;
  }
}

async function idbPutClipPermanent(key, wavBuffer, modelId) {
  try {
    const db = await openAiTtsDb();
    if (!db || !wavBuffer) return false;
    const incomingScore = Math.max(0, scoreTtsModelId(modelId || ''));
    const existing = await idbGetClip(key);
    if (existing && !shouldReplaceCachedClip(existing, modelId)) {
      return false; // Keep existing higher-ranked model audio permanently
    }
    requestPermanentAudioStorage();
    const record = {
      wav: wavBuffer,
      modelId: String(modelId || getSavedTtsModel()),
      modelScore: incomingScore,
      savedAt: Date.now(),
      permanent: true
    };
    await new Promise(resolve => {
      const tx = db.transaction(AI_TTS_STORE, 'readwrite');
      tx.objectStore(AI_TTS_STORE).put(record, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    return true;
  } catch (_) {
    return false;
  }
}

// v174: Scan IndexedDB once on startup to guarantee 1 permanent clip per word (highest model wins, purge all lower-model duplicates)
async function dedupeAndPurgeLowerModelClips() {
  try {
    const db = await openAiTtsDb();
    if (!db) return;
    const entries = await new Promise(resolve => {
      const out = [];
      const tx = db.transaction(AI_TTS_STORE, 'readonly');
      const store = tx.objectStore(AI_TTS_STORE);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) { resolve(out); return; }
        out.push({ key: String(cursor.key || ''), rec: normalizeStoredClipRecord(cursor.value) });
        cursor.continue();
      };
      req.onerror = () => resolve(out);
    });
    if (!entries.length) return;

    // Group by normalized word/text after voice prefix (e.g. "charon:hello" or "model:charon:hello" -> "hello")
    const bestByCanonical = new Map();
    const keysToDelete = [];
    for (const item of entries) {
      if (!item.rec || !item.rec.wav || item.rec.wav.byteLength <= 44) {
        keysToDelete.push(item.key);
        continue;
      }
      const voicePrefix = `${AI_MALE_VOICE_NAME.toLowerCase()}:`;
      const rawKeyLower = String(item.key || '').trim().toLowerCase();
      const textPart = rawKeyLower.startsWith(voicePrefix)
        ? rawKeyLower.slice(voicePrefix.length).trim()
        : (rawKeyLower.includes(':') ? rawKeyLower.slice(rawKeyLower.indexOf(':') + 1).trim() : rawKeyLower);
      const canonicalKey = makeAiClipKey(textPart);
      const prev = bestByCanonical.get(canonicalKey);
      if (!prev || item.rec.modelScore > prev.rec.modelScore) {
        if (prev && prev.key !== canonicalKey) keysToDelete.push(prev.key);
        bestByCanonical.set(canonicalKey, { key: item.key, rec: item.rec });
      } else {
        if (item.key !== canonicalKey) keysToDelete.push(item.key);
      }
    }

    const toMigrate = [];
    for (const [canonicalKey, winner] of bestByCanonical.entries()) {
      if (winner.key !== canonicalKey) {
        toMigrate.push({ canonicalKey, rec: winner.rec });
        keysToDelete.push(winner.key);
      }
    }
    if (!toMigrate.length && !keysToDelete.length) return;

    await new Promise(resolve => {
      const tx = db.transaction(AI_TTS_STORE, 'readwrite');
      const store = tx.objectStore(AI_TTS_STORE);
      for (const m of toMigrate) store.put(m.rec, m.canonicalKey);
      for (const k of new Set(keysToDelete)) store.delete(k);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
}

function putRamCache(key, audioBuffer, wavBuf = null) {
  if (audioBuffer) {
    if (ramAudioBufferCache.size >= MAX_RAM_CLIPS) {
      const oldestKey = ramAudioBufferCache.keys().next().value;
      if (oldestKey) ramAudioBufferCache.delete(oldestKey);
    }
    ramAudioBufferCache.set(key, audioBuffer);
  }
  if (wavBuf && wavBuf.byteLength > 44) {
    if (ramWavBufferCache.size >= MAX_RAM_CLIPS) {
      const oldestKey = ramWavBufferCache.keys().next().value;
      if (oldestKey) ramWavBufferCache.delete(oldestKey);
    }
    ramWavBufferCache.set(key, wavBuf);
  }
}

export function pcm16ToWavArrayBuffer(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const dataSize = pcmBytes.byteLength;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);
  const writeStr = (offset, s) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true);  // AudioFormat = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true); // ByteRate
  view.setUint16(32, numChannels * 2, true); // BlockAlign
  view.setUint16(34, 16, true); // BitsPerSample
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  new Uint8Array(buf, 44).set(pcmBytes);
  return buf;
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function parseSampleRateFromMime(mimeType) {
  const m = String(mimeType || '').match(/rate=(\d+)/i);
  const n = m ? Number(m[1]) : 24000;
  return Number.isFinite(n) && n >= 8000 && n <= 96000 ? n : 24000;
}

async function fetchGeminiAiTtsWav(preparedText, { timeoutMs = 6500, forceFresh = false } = {}) {
  const apiKey = getSavedGeminiApiKey();
  if (!apiKey) {
    lastAiTtsError = { status: 0, isQuota: false, reason: 'Chưa nhập Gemini API Key', modelId: '', at: Date.now() };
    return null;
  }

  // Always resolve & lock the highest live TTS model in real time from Google API
  const liveList = await syncRealtimeTtsModels(apiKey, { force: forceFresh });
  const now = Date.now();
  const orderedModels = [...new Set([...(liveList || []), ...GEMINI_TTS_MODELS])]
    ;
  const candidates = forceFresh
    ? orderedModels
    : orderedModels.filter(m => (modelCooldownUntil.get(m) || 0) <= now);
  if (!candidates.length) {
    if (!lastAiTtsError.reason) {
      lastAiTtsError = { status: 429, isQuota: true, reason: 'Giọng AI đang tạm nghỉ do giới hạn lượt (429)', modelId: '', at: now };
    }
    return null;
  }

  const body = {
    contents: [{
      parts: [{ text: preparedText }]
    }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      temperature: 1.0,
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: AI_MALE_VOICE_NAME
          }
        }
      }
    }
  };

  for (const modelId of candidates) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl?.signal
      });
      if (timer) clearTimeout(timer);

      if (!res.ok) {
        let apiMsg = '';
        try {
          const errJson = await res.json();
          apiMsg = String(errJson?.error?.message || '').trim();
        } catch (_) { globalThis.__hinoDiag?.('sound-fx', _); }
        const errInfo = formatTtsApiError(res.status, apiMsg);
        lastAiTtsError = { ...errInfo, modelId, at: Date.now() };
        if (res.status === 404) {
          // Model retired/unavailable on this key -> evict from live cache, skip 24h & refresh live model list
          modelCooldownUntil.set(modelId, Date.now() + 24 * 60 * 60 * 1000);
          liveTtsModels = liveTtsModels.filter(m => m !== modelId);
          try {
            if (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) === modelId) localStorage.removeItem(GEMINI_TTS_MODEL_CACHE_KEY);
          } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
          syncRealtimeTtsModels(apiKey, { force: true }).catch(() => {});
        } else if (res.status === 429) {
          const streak = (modelFailStreak.get(modelId) || 0) + 1;
          modelFailStreak.set(modelId, streak);
          const cdMs = streak === 1 ? 65000 : (streak === 2 ? 300000 : 900000);
          modelCooldownUntil.set(modelId, Date.now() + cdMs);
          try { globalThis.__hinoTrackAiQuota?.('tts', { rateLimited: true, model: modelId }); } catch (_) {}
        } else if (res.status === 401 || res.status === 403 || res.status === 400) {
          modelCooldownUntil.set(modelId, Date.now() + 10 * 60 * 1000);
        } else {
          modelCooldownUntil.set(modelId, Date.now() + 20000);
        }
        continue;
      }

      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find(p => p?.inlineData?.data);
      if (!audioPart?.inlineData?.data) {
        lastAiTtsError = { status: 200, isQuota: false, reason: 'Model AI không trả về dữ liệu âm thanh', modelId, at: Date.now() };
        modelCooldownUntil.set(modelId, Date.now() + 12000);
        continue;
      }

      const mime = String(audioPart.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000');
      const rawBytes = base64ToUint8Array(audioPart.inlineData.data);
      if (!rawBytes || rawBytes.byteLength < 64) continue;

      let wavBuf;
      if (/wav/i.test(mime) && rawBytes[0] === 0x52 && rawBytes[1] === 0x49) {
        wavBuf = rawBytes.buffer.slice(rawBytes.byteOffset, rawBytes.byteOffset + rawBytes.byteLength);
      } else {
        const sr = parseSampleRateFromMime(mime);
        wavBuf = pcm16ToWavArrayBuffer(rawBytes, sr, 1);
      }

      modelFailStreak.delete(modelId);
      modelCooldownUntil.delete(modelId);
      lastAiTtsError = { status: 0, reason: '', isQuota: false, modelId, at: 0 };
      try {
        const tk = Number(data?.usageMetadata?.totalTokenCount) || Math.max(120, Math.round((preparedText?.length || 20) * 6));
        globalThis.__hinoTrackAiQuota?.('tts', { tokens: tk, req: 1, model: modelId });
      } catch (_) {}
      try { localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, modelId); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
      return { wavBuf, modelId };
    } catch (err) {
      if (timer) clearTimeout(timer);
      const isAbort = err && err.name === 'AbortError';
      lastAiTtsError = {
        status: 0,
        isQuota: false,
        reason: isAbort ? 'Quá thời gian chờ giọng AI (mạng chậm)' : 'Lỗi kết nối mạng tới giọng AI',
        modelId,
        at: Date.now()
      };
      modelCooldownUntil.set(modelId, Date.now() + 15000);
    }
  }
  return null;
}

function hasAnyTtsCooldownActive() {
  const now = Date.now();
  for (const until of modelCooldownUntil.values()) {
    if (until > now) return true;
  }
  return false;
}

async function upgradeClipInBackgroundIfHigherModel(key, preparedText, existingRec) {
  if (!getSavedGeminiApiKey()) return;
  // v237: ONLY upgrade when a strictly newer model was actually verified live from Google API and no cooldown is active
  if (!liveTtsModels.length || hasAnyTtsCooldownActive()) return;
  const highestLiveModel = liveTtsModels[0];
  if (!shouldReplaceCachedClip(existingRec, highestLiveModel)) return;
  if (inflightAiFetches.has('upg:' + key)) return;
  const upg = (async () => {
    try {
      const fetched = await fetchGeminiAiTtsWav(preparedText, { timeoutMs: 10000 });
      if (!fetched?.wavBuf) return;
      if (!shouldReplaceCachedClip(existingRec, fetched.modelId)) return;
      const saved = await idbPutClipPermanent(key, fetched.wavBuf.slice(0), fetched.modelId);
      if (saved) {
        const decoded = await decodeWavWithoutHardware(fetched.wavBuf.slice(0)).catch(() => null);
        putRamCache(key, decoded, fetched.wavBuf.slice(0));
      }
    } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  })();
  inflightAiFetches.set('upg:' + key, upg);
  try { await upg; } finally { inflightAiFetches.delete('upg:' + key); }
}

async function resolveAiAudioPayload(preparedText, { isPrefetch = false } = {}) {
  const key = makeAiClipKey(preparedText);
  if (ramAudioBufferCache.has(key) || ramWavBufferCache.has(key)) {
    return {
      audioBuffer: ramAudioBufferCache.get(key) || null,
      wavBuf: ramWavBufferCache.get(key) || null,
      fromPermanentCache: true
    };
  }
  if (inflightAiFetches.has(key)) return inflightAiFetches.get(key);

  const p = (async () => {
    if (typeof window === 'undefined') return null;

    // 1. ALWAYS check permanent IndexedDB storage FIRST (works forever offline / even on 429 — NEVER falls back to system voice!)
    const cachedRec = await idbGetClip(key);
    if (cachedRec?.wav && cachedRec.wav.byteLength > 44) {
      const wavCopy = cachedRec.wav.slice(0);
      let decoded = null;
      try {
        decoded = await decodeWavWithoutHardware(cachedRec.wav.slice(0));
      } catch (__e) {
        globalThis.__hinoDiag?.('sound-fx', __e);
      }
      putRamCache(key, decoded, wavCopy);
      // Only upgrade in background if a strictly higher REAL model was verified live from Google API
      if (!isPrefetch && liveTtsModels.length && !hasAnyTtsCooldownActive() && getSavedGeminiApiKey()) {
        if (shouldReplaceCachedClip(cachedRec, liveTtsModels[0])) {
          upgradeClipInBackgroundIfHigherModel(key, preparedText, cachedRec).catch(() => {});
        }
      }
      return { audioBuffer: decoded, wavBuf: wavCopy, fromPermanentCache: true };
    }

    // 2. Word not yet saved permanently -> call highest suitable realtime Gemini TTS model & persist forever
    if (!getSavedGeminiApiKey()) return null;
    if (isPrefetch && activePrefetchCount >= 2) return null;
    if (isPrefetch) activePrefetchCount++;
    try {
      const fetched = await fetchGeminiAiTtsWav(preparedText, { timeoutMs: isPrefetch ? 10000 : 12000 });
      if (!fetched?.wavBuf) return null;
      const wavCopy = fetched.wavBuf.slice(0);
      await idbPutClipPermanent(key, fetched.wavBuf.slice(0), fetched.modelId);
      let decoded = null;
      try {
        decoded = await decodeWavWithoutHardware(fetched.wavBuf.slice(0));
      } catch (__e) {
        globalThis.__hinoDiag?.('sound-fx', __e);
      }
      putRamCache(key, decoded, wavCopy);
      return { audioBuffer: decoded, wavBuf: wavCopy, fromPermanentCache: false };
    } catch (_) {
      return null;
    } finally {
      if (isPrefetch) activePrefetchCount = Math.max(0, activePrefetchCount - 1);
    }
  })();

  inflightAiFetches.set(key, p);
  try {
    return await p;
  } finally {
    inflightAiFetches.delete(key);
  }
}

// ============================================================================
// PRIORITY 2 (ONLINE NEURAL MALE) & PRIORITY 3 LOWEST (LOCAL SYSTEM MALE)
// ============================================================================
// Explicit Female voice blacklist — NEVER pick female voices (incl. Chrome's female "Google US English" & Windows "Microsoft Zira")
const FEMALE_VOICE_RE = /(?:\b(?:zira|samantha|victoria|karen|moira|tessa|fiona|veena|jenny|aria|ava|emma|michelle|ana|ashley|amber|cora|elizabeth|jane|monica|nancy|sara|sonia|libby|maisie|hazel|susan|eva|heera|kalpana|catherine|linda|kathy|vicki|princess|allison|female|woman|girl)\b|^google\s+us\s+english$)/i;

// Tier 2: Online Neural Male voices (Edge Azure Neural Male -> Chrome Google UK English Male)
const ONLINE_NEURAL_MALE_PATTERNS = [
  /andrew.*online|andrew.*natural/i,
  /guy.*online|guy.*natural/i,
  /brian.*online|brian.*natural/i,
  /christopher.*online|christopher.*natural/i,
  /steffan.*online|steffan.*natural/i,
  /eric.*online|eric.*natural/i,
  /davis.*online|tony.*online|roger.*online/i,
  /ryan.*online|ryan.*natural/i,
  /google\s+uk\s+english\s+male/i
];

// Tier 3 (LOWEST priority): Local OS System Male voices
const LOCAL_SYSTEM_MALE_PATTERNS = [
  /microsoft\s+mark/i,
  /microsoft\s+david/i,
  /alex\b/i,
  /nathan.*enhanced|nathan/i,
  /evan.*enhanced|evan/i,
  /tom.*enhanced|tom\b/i,
  /aaron/i,
  /daniel.*enhanced|daniel\b/i,
  /arthur\b|oliver\b|george\b|james\b|ryan\b|rishi\b/i,
  /\bmale\b/i
];

let cachedVoices = [];
let lockedOnlineNeuralVoice = null;
let lockedLocalSystemVoice = null;

function isFemaleVoice(v) {
  return FEMALE_VOICE_RE.test(String(v?.name || '').trim());
}

function getAvailableVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length) cachedVoices = list;
  return cachedVoices.length ? cachedVoices : list;
}

function findByPriority(pool, patterns, excludeMultilingual = false) {
  const filtered = pool.filter(v => {
    const name = String(v?.name || '');
    if (excludeMultilingual && /multilingual/i.test(name)) return false;
    if (isFemaleVoice(v)) return false;
    return /^en/i.test(String(v?.lang || ''));
  });
  const usVoices = filtered.filter(v => /^en[-_]US$/i.test(v.lang));
  for (const re of patterns) {
    const usMatch = usVoices.find(v => re.test(v.name));
    if (usMatch) return usMatch;
    const enMatch = filtered.find(v => re.test(v.name));
    if (enMatch) return enMatch;
  }
  return null;
}

export function selectBestMaleVoiceFromPool(pool) {
  if (!Array.isArray(pool) || !pool.length) return { onlineNeural: null, localSystem: null };
  // Tier 2: Online Neural Male (Edge Andrew/Guy/Brian Online -> Chrome Google UK English Male)
  const onlineNeural =
    findByPriority(pool, ONLINE_NEURAL_MALE_PATTERNS, true) ||
    findByPriority(pool, ONLINE_NEURAL_MALE_PATTERNS, false) ||
    null;

  // Tier 3 (Lowest): Local OS System Male (Microsoft Mark -> Microsoft David -> macOS Alex/Daniel)
  const nonFemaleEn = pool.filter(v => /^en/i.test(String(v?.lang || '')) && !/multilingual/i.test(v.name || '') && !isFemaleVoice(v));
  const nonFemaleUs = nonFemaleEn.filter(v => /^en[-_]US$/i.test(v.lang));
  const localSystem =
    findByPriority(pool, LOCAL_SYSTEM_MALE_PATTERNS, true) ||
    findByPriority(pool, LOCAL_SYSTEM_MALE_PATTERNS, false) ||
    nonFemaleUs.find(v => v.localService) ||
    nonFemaleUs[0] ||
    nonFemaleEn[0] ||
    pool.find(v => /^en[-_]US$/i.test(v.lang)) ||
    pool.find(v => /^en/i.test(v.lang)) ||
    null;

  return { onlineNeural, localSystem };
}

function warmVoices() {
  bindVoicesChangedLazy();
  const pool = getAvailableVoices();
  if (!pool.length) return;
  const { onlineNeural, localSystem } = selectBestMaleVoiceFromPool(pool);
  lockedOnlineNeuralVoice = onlineNeural;
  lockedLocalSystemVoice = localSystem;
}

function waitForVoicesReady(maxMs = 350) {
  if (getAvailableVoices().length > 0) {
    warmVoices();
    return Promise.resolve();
  }
  return new Promise(resolve => {
    const start = Date.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      warmVoices();
      resolve();
    };
    const timer = setInterval(() => {
      if (getAvailableVoices().length > 0 || Date.now() - start >= maxMs) {
        clearInterval(timer);
        finish();
      }
    }, 35);
  });
}

// v225: Do NOT call speechSynthesis.getVoices() on page load — waking Windows Speech runtime causes idle speaker hiss.
let voicesChangedBound = false;
function bindVoicesChangedLazy() {
  if (voicesChangedBound || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  voicesChangedBound = true;
  try {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      lockedOnlineNeuralVoice = null;
      lockedLocalSystemVoice = null;
    });
  } catch (_) {}
}

export function pickAmericanMaleVoice() {
  if (getSavedGeminiApiKey()) {
    return { voice: { name: `${getSavedTtsModel()} (${AI_MALE_VOICE_NAME})` }, isNatural: true, tier: 'gemini-ai-tts' };
  }
  warmVoices();
  if (lockedOnlineNeuralVoice) return { voice: lockedOnlineNeuralVoice, isNatural: true, tier: 'online-neural' };
  return { voice: lockedLocalSystemVoice, isNatural: false, tier: 'local-system' };
}

export function getSavedTtsModel() {
  if (liveTtsModels.length) return liveTtsModels[0];
  try {
    const cached = loadCachedLiveTtsModels();
    if (cached?.length) return cached[0];
    const saved = (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '').trim();
    if (saved && scoreTtsModelId(saved) >= 0) return saved;
  } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  return PRIMARY_TTS_MODEL;
}

export function saveTtsModel(modelId = PRIMARY_TTS_MODEL) {
  const clean = (modelId && scoreTtsModelId(modelId) >= 0) ? String(modelId).trim() : PRIMARY_TTS_MODEL;
  try { localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, clean); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  return clean;
}

export function resetAiTtsCooldown() {
  modelCooldownUntil.clear();
  modelFailStreak.clear();
  ttsFallbackMutedUntil = 0;
  lastAiTtsError = { status: 0, reason: '', isQuota: false, modelId: '', at: 0 };
  if (getSavedGeminiApiKey()) {
    syncRealtimeTtsModels(null, { force: true }).catch(() => {});
  }
}

export async function reactivateAiTts(rawText = '', rate = ENGLISH_SPEECH_RATE) {
  const apiKey = getSavedGeminiApiKey();
  if (!apiKey) {
    return { ok: false, status: 0, isQuota: false, reason: 'Chưa nhập Gemini API Key trong Cài đặt' };
  }
  modelCooldownUntil.clear();
  modelFailStreak.clear();
  ttsFallbackMutedUntil = 0;
  const prepared = verifyAndPrepareEnglishSpeech(rawText || 'Hello');
  try {
    const ctx = getCtx();
    if (ctx && ctx.state === 'suspended') await ctx.resume().catch(() => {});
  } catch (_) { globalThis.__hinoDiag?.('sound-fx', _); }
  const fetched = await fetchGeminiAiTtsWav(prepared, { timeoutMs: 9000, forceFresh: true });
  if (!fetched?.wavBuf) {
    // Mute the floating pill for 10 minutes so it NEVER loops endlessly!
    muteAiTtsFallbackNotice(10 * 60 * 1000);
    return {
      ok: false,
      status: lastAiTtsError.status || 0,
      isQuota: !!lastAiTtsError.isQuota,
      reason: lastAiTtsError.reason || 'Không thể kết nối giọng AI lúc này'
    };
  }
  const key = makeAiClipKey(prepared);
  await idbPutClipPermanent(key, fetched.wavBuf.slice(0), fetched.modelId).catch(() => {});
  try {
    const ctx = getCtx();
    if (ctx) {
      const decoded = await ctx.decodeAudioData(fetched.wavBuf.slice(0));
      putRamCache(key, decoded, fetched.wavBuf.slice(0));
      stopSpeaking();
      const mySeq = speechSeq;
      playDecodedAiBuffer(decoded, rate, mySeq, null);
    }
  } catch (_) { globalThis.__hinoDiag?.('sound-fx', _); }
  return { ok: true, modelId: fetched.modelId };
}

// Background warm-sync highest live TTS model + lock permanent browser storage + purge any lower-model duplicates
if (typeof window !== 'undefined') {
  // v237: Purge any stale non-existent 3.8 TTS model names cached by older versions
  try {
    const prevSaved = localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '';
    if (/gemini-3\.8-/i.test(prevSaved)) localStorage.removeItem(GEMINI_TTS_MODEL_CACHE_KEY);
    const prevLiveRaw = localStorage.getItem(GEMINI_TTS_LIVE_CACHE_KEY);
    if (prevLiveRaw && /gemini-3\.8-/i.test(prevLiveRaw)) localStorage.removeItem(GEMINI_TTS_LIVE_CACHE_KEY);
  } catch (_) {}
  setTimeout(() => {
    requestPermanentAudioStorage();
    dedupeAndPurgeLowerModelClips().catch(() => {});
    if (getSavedGeminiApiKey()) syncRealtimeTtsModels().catch(() => {});
  }, 600);
}

// Proactive background prefetch so clicking a word/sentence plays AI Male voice at 0ms!
export function prefetchEnglishSpeech(rawText = '') {
  const prepared = verifyAndPrepareEnglishSpeech(rawText);
  if (!prepared || prepared.length > 260) return;
  if (!getSavedGeminiApiKey()) return;
  // v212: Skip background prefetch if any TTS model is currently rate-limited / cooling down
  if (hasAnyTtsCooldownActive()) return;
  const key = makeAiClipKey(prepared);
  if (ramAudioBufferCache.has(key) || ramWavBufferCache.has(key) || inflightAiFetches.has(key)) return;
  resolveAiAudioPayload(prepared, { isPrefetch: true }).catch(() => {});
}

// ============================================================================
// TEXT CLEANING & VERBATIM SPEECH PREP
// ============================================================================
function cleanTextForEnglishSpeech(text) {
  return String(text || '')
    .replace(/[“”„‟]/g, '"')
    .replace(/[‘’‚‛]/g, "'")
    .replace(/\b([A-Za-z]+)\s+'\s*(t|s|re|ve|ll|d|m)\b/gi, "$1'$2")
    .replace(/\s*[—–]+\s*/g, ', ')
    .replace(/\s+-\s+/g, ', ')
    .replace(/\/[^/\s]{2,40}\//g, ' ')
    .replace(/\b(sb)\b/gi, 'somebody')
    .replace(/\b(sth)\b/gi, 'something')
    .replace(/\be\.g\./gi, 'for example')
    .replace(/\bi\.e\./gi, 'that is')
    .replace(/\betc\./gi, 'et cetera')
    .replace(/\bvs\./gi, 'versus')
    .replace(/\bapprox\./gi, 'approximately')
    .replace(/\bdept\./gi, 'department')
    .replace(/\s+w\/\s+/gi, ' with ')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/\s*=\s*/g, ', or ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\(\s*(?:AmE|BrE|US|UK|formal|informal|v|n|adj|adv|phr|phr v|idiom|prep|conj|pron)\s*\)/gi, ' ')
    .replace(/[()]/g, '')
    .replace(/\[.*?\]/g, 'something')
    .replace(/[•▸✓✗✨🔥⚡🍊🎙️🔊🔁💡🎯📊✅⚠️🤖📝]/g, ' ')
    .replace(/([.!?,;:])([A-Za-z])/g, '$1 $2')
    .replace(/\s+([.!?,;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function verifyAndPrepareEnglishSpeech(rawText) {
  const clean = cleanTextForEnglishSpeech(rawText);
  if (!clean) return '';
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 3) return clean.replace(/\.+$/, '');
  if (!/[.!?]$/.test(clean)) return `${clean}.`;
  return clean;
}

export const ENGLISH_SPEECH_RATE = 0.98;

let speechSeq = 0;
let shadowTimer = null;
let activeAudioSource = null;
let activeHtmlAudio = null;
let activeHtmlAudioUrl = '';
let activeUtterance = null;
let speakStartTimer = null;
let speakPollTimer = null;
let speakKeepAliveTimer = null;
let speakMaxTimer = null;

function clearSpeakGuards() {
  if (speakStartTimer) { clearTimeout(speakStartTimer); speakStartTimer = null; }
  if (speakPollTimer) { clearInterval(speakPollTimer); speakPollTimer = null; }
  if (speakKeepAliveTimer) { clearInterval(speakKeepAliveTimer); speakKeepAliveTimer = null; }
  if (speakMaxTimer) { clearTimeout(speakMaxTimer); speakMaxTimer = null; }
  if (activeUtterance) {
    try { activeUtterance.onstart = null; activeUtterance.onend = null; activeUtterance.onerror = null; } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
    activeUtterance = null;
  }
  if (activeAudioSource) {
    try { activeAudioSource.onended = null; activeAudioSource.stop(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
    activeAudioSource = null;
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.onended = null;
      activeHtmlAudio.onerror = null;
      activeHtmlAudio.pause();
      activeHtmlAudio.src = '';
    } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
    activeHtmlAudio = null;
  }
  if (activeHtmlAudioUrl) {
    try { URL.revokeObjectURL(activeHtmlAudioUrl); } catch (_) {}
    activeHtmlAudioUrl = '';
  }
}

function stopOwnAudioOnly() {
  speechSeq++;
  if (shadowTimer) { clearTimeout(shadowTimer); shadowTimer = null; }
  clearSpeakGuards();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  }
  if (!activeAudioSource && activeSfxCount === 0 && audioCtx) {
    scheduleAudioCtxIdleSuspend(600, 2200);
  }
}

if (typeof window !== 'undefined') {
  window.__hinoSpeechStoppers = window.__hinoSpeechStoppers || new Set();
  window.__hinoSpeechStoppers.add(stopOwnAudioOnly);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.__hinoSpeechStoppers) {
    for (const fn of window.__hinoSpeechStoppers) { try { fn(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); } }
    return;
  }
  stopOwnAudioOnly();
}

function computeSpeechUtteranceVolume() {
  if (voiceVolume <= 0.005) return 0;
  return Math.max(0.15, Math.min(1.0, voiceVolume * 2.5));
}

function playWavViaHtmlAudio(wavBuf, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq || !wavBuf || typeof Audio === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
    return false;
  }
  try {
    const blob = new Blob([wavBuf], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const el = new Audio(url);
    el.playbackRate = Math.max(0.65, Math.min(1.25, Number(rate) || ENGLISH_SPEECH_RATE));
    el.volume = Math.max(0, Math.min(1.0, voiceVolume));
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (activeHtmlAudio === el) activeHtmlAudio = null;
      if (activeHtmlAudioUrl === url) activeHtmlAudioUrl = '';
      try { URL.revokeObjectURL(url); } catch (_) {}
      if (mySeq !== speechSeq) return;
      onEnded?.();
    };
    el.onended = finish;
    el.onerror = finish;
    activeHtmlAudio = el;
    activeHtmlAudioUrl = url;
    const playRes = el.play();
    if (playRes && typeof playRes.catch === 'function') {
      playRes.catch(() => finish());
    }
    return true;
  } catch (_) {
    return false;
  }
}

function playDecodedAiBuffer(audioBuffer, rate, mySeq, onEnded, wavBufFallback = null) {
  if (mySeq !== speechSeq) {
    onEnded?.();
    return false;
  }
  if (!audioBuffer) {
    return wavBufFallback ? playWavViaHtmlAudio(wavBufFallback, rate, mySeq, onEnded) : false;
  }
  const ctx = getCtx();
  if (!ctx) {
    return wavBufFallback ? playWavViaHtmlAudio(wavBufFallback, rate, mySeq, onEnded) : false;
  }
  try {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const src = ctx.createBufferSource();
    src.buffer = audioBuffer;
    const safeRate = Math.max(0.65, Math.min(1.25, Number(rate) || ENGLISH_SPEECH_RATE));
    src.playbackRate.value = safeRate;

    const gainNode = ctx.createGain();
    // Slight clean boost for Gemini 24kHz TTS loudness
    gainNode.gain.value = Math.max(0, Math.min(1.35, voiceVolume * 1.25));
    src.connect(gainNode);
    gainNode.connect(ctx.destination);

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (activeAudioSource === src) activeAudioSource = null;
      try { src.disconnect(); gainNode.disconnect(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
      scheduleAudioCtxIdleSuspend(700, 2600);
      if (mySeq !== speechSeq) return;
      onEnded?.();
    };
    src.onended = finish;
    activeAudioSource = src;
    src.start(0); // 0ms instant trigger!
    return true;
  } catch (_) {
    return wavBufFallback ? playWavViaHtmlAudio(wavBufFallback, rate, mySeq, onEnded) : false;
  }
}

function runBrowserFallbackUtterance(preparedText, rate, mySeq, useLocalSystemOnly, onEnded) {
  if (mySeq !== speechSeq) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }

  const synth = window.speechSynthesis;
  warmVoices();
  const onlineVoice = useLocalSystemOnly ? null : lockedOnlineNeuralVoice;
  const voice = onlineVoice || lockedLocalSystemVoice;
  const isUsingOnline = !!onlineVoice;

  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    clearSpeakGuards();
    if (mySeq !== speechSeq) return;
    onEnded?.();
  };

  const utt = new SpeechSynthesisUtterance(preparedText);
  if (voice) {
    utt.voice = voice;
    utt.lang = voice.lang || 'en-US';
  } else {
    utt.lang = 'en-US';
  }
  const safeRate = Math.max(0.65, Math.min(1.2, Number(rate) || ENGLISH_SPEECH_RATE));
  utt.rate = safeRate;
  utt.pitch = (voice && isFemaleVoice(voice)) ? 0.86 : 1.0;
  utt.volume = computeSpeechUtteranceVolume();

  activeUtterance = utt;
  let startedAt = Date.now();
  let sawSpeaking = false;

  utt.onstart = () => {
    sawSpeaking = true;
    startedAt = Date.now();
  };
  utt.onend = done;
  utt.onerror = (ev) => {
    if (mySeq !== speechSeq) return;
    if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
    if (isUsingOnline && !settled) {
      settled = true;
      clearSpeakGuards();
      try { synth.cancel(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
      speakStartTimer = setTimeout(() => {
        speakStartTimer = null;
        runBrowserFallbackUtterance(preparedText, rate, mySeq, true, onEnded);
      }, 20);
      return;
    }
    done();
  };

  try {
    if (synth.paused) synth.resume();
    synth.speak(utt);
  } catch (_) {
    if (isUsingOnline) {
      runBrowserFallbackUtterance(preparedText, rate, mySeq, true, onEnded);
    } else {
      done();
    }
    return;
  }

  speakKeepAliveTimer = setInterval(() => {
    if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
    try {
      if (synth.speaking && !synth.paused) synth.resume();
    } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  }, 10000);

  const estMs = Math.max(5500, Math.round((preparedText.length / 6.5) * (1000 / safeRate)) + 5000);
  let silentTicks = 0;
  speakPollTimer = setInterval(() => {
    if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
    if (synth.speaking) {
      sawSpeaking = true;
      silentTicks = 0;
    } else if (sawSpeaking && Date.now() - startedAt > 450 && !synth.pending) {
      silentTicks++;
      if (silentTicks >= 2) done();
    } else if (!sawSpeaking && Date.now() - startedAt > 5500 && !synth.pending) {
      done();
    }
  }, 220);
  speakMaxTimer = setTimeout(done, estMs);
}

function speakBrowserFallback(preparedText, rate, mySeq, onEnded) {
  if (!activeAudioSource && activeSfxCount === 0 && audioCtx) {
    scheduleAudioCtxIdleSuspend(300, 1200);
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }
  const launch = () => {
    if (mySeq !== speechSeq) return;
    const synth = window.speechSynthesis;
    const wasBusy = !!(synth.speaking || synth.pending);
    clearSpeakGuards();
    if (wasBusy) {
      try { synth.cancel(); } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
      speakStartTimer = setTimeout(() => {
        speakStartTimer = null;
        runBrowserFallbackUtterance(preparedText, rate, mySeq, false, onEnded);
      }, 20);
    } else {
      runBrowserFallbackUtterance(preparedText, rate, mySeq, false, onEnded);
    }
  };
  if (getAvailableVoices().length === 0) {
    waitForVoicesReady(350).then(launch);
  } else {
    launch();
  }
}

async function speakImmediate(preparedText, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }

  // FAST PATH (TRUE 0ms): Check L1 RAM AI cache synchronously first!
  const key = makeAiClipKey(preparedText);
  const ramBuf = ramAudioBufferCache.get(key);
  const ramWav = ramWavBufferCache.get(key);
  if (ramBuf || ramWav) {
    if (playDecodedAiBuffer(ramBuf, rate, mySeq, onEnded, ramWav)) return;
  }

  // PRIORITY 1: ALWAYS check permanent IndexedDB storage first (~3ms, 0 API call, NEVER falls back to system voice!), then highest suitable Gemini AI TTS
  activeAiSpeakPending++;
  let payload = null;
  try {
    payload = await resolveAiAudioPayload(preparedText, { isPrefetch: false });
  } finally {
    activeAiSpeakPending = Math.max(0, activeAiSpeakPending - 1);
  }
  if (mySeq !== speechSeq) return;
  if (payload && playDecodedAiBuffer(payload.audioBuffer, rate, mySeq, onEnded, payload.wavBuf)) return;

  // PRIORITY 2 (Online Neural Male) -> PRIORITY 3 LOWEST (Local System Male)
  if (mySeq !== speechSeq) return;
  if (typeof window !== 'undefined' && getSavedGeminiApiKey()) {
    const now = Date.now();
    if (now >= ttsFallbackMutedUntil) {
      // Throttle so the fallback pill never spams every single word (2 min normal, 10 min on 429 quota)
      ttsFallbackMutedUntil = now + (lastAiTtsError.isQuota ? 10 * 60 * 1000 : 2 * 60 * 1000);
      try {
        window.dispatchEvent(new CustomEvent('hino:tts-fallback', {
          detail: {
            text: preparedText,
            rate,
            status: lastAiTtsError.status || 0,
            isQuota: !!lastAiTtsError.isQuota,
            reason: lastAiTtsError.reason || ''
          }
        }));
      } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
    }
  }
  speakBrowserFallback(preparedText, rate, mySeq, onEnded);
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE, opts = {}) {
  if (!text) return Promise.resolve();
  const preparedText = verifyAndPrepareEnglishSpeech(text, opts);
  if (!preparedText || voiceVolume <= 0.005) return Promise.resolve();
  // v212: Only unlock WebAudio synchronously if API key is set (AI TTS will use WebAudio) and always schedule idle close so hardware never hisses
  try {
    const ctx = getCtx();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch (__e) { globalThis.__hinoDiag?.('sound-fx', __e); }
  stopSpeaking();
  const mySeq = speechSeq;
  return new Promise(resolve => {
    speakImmediate(preparedText, rate, mySeq, resolve);
  });
}

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null, opts = {}) {
  if (!text) return;
  const preparedText = verifyAndPrepareEnglishSpeech(text, opts);
  if (!preparedText || voiceVolume <= 0.005) return;
  stopSpeaking();
  const mySeq = speechSeq;

  const safeRate = Math.max(0.84, Math.min(1.15, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.86, safeRate - 0.06);

  onPhase?.('🎧 Lần 1: Nghe giọng Nam AI chuẩn Anh–Mỹ...');
  speakImmediate(preparedText, safeRate, mySeq, () => {
    if (mySeq !== speechSeq) return;
    onPhase?.('🗣️ Đến lượt bạn nhắc lại...');
    shadowTimer = setTimeout(() => {
      shadowTimer = null;
      if (mySeq !== speechSeq) return;
      onPhase?.('🔁 Lần 2: Nghe lại chậm hơn một chút và nhại theo.');
      speakImmediate(preparedText, secondRate, mySeq, null);
    }, 2000);
  });
}

export function spawnXpBubble(amount, anchorEl = null) {
  const el = document.createElement('div');
  el.className = 'xp-bubble';
  el.textContent = `+${amount} XP ⚡`;

  let x = window.innerWidth / 2;
  let y = 110;
  if (anchorEl && anchorEl.getBoundingClientRect) {
    const rect = anchorEl.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = Math.max(70, rect.top);
  }
  el.style.left = `${Math.min(window.innerWidth - 110, Math.max(20, x - 45))}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

export function launchConfetti() {
  const colors = ['#58CC02', '#FFC800', '#1CB0F6', '#CE82FF', '#FF4B4B', '#FF9600'];
  const container = document.createElement('div');
  container.className = 'confetti-layer';
  document.body.appendChild(container);

  for (let i = 0; i < 42; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.animationDuration = `${1.4 + Math.random() * 0.9}s`;
    piece.style.width = `${7 + Math.random() * 7}px`;
    piece.style.height = `${7 + Math.random() * 7}px`;
    piece.style.borderRadius = i % 3 === 0 ? '50%' : '3px';
    container.appendChild(piece);
  }

  setTimeout(() => container.remove(), 2600);
}

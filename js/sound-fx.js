// Destination B1 Quest — Clean Verbatim Zero-Latency Top-Tier Gemini AI TTS (IndexedDB + RAM AudioBuffer) & SFX

let audioCtx = null;
const VOICE_GAIN_SCALE = 5.4;
let voiceVolume = 0.5;
let sfxVolume = 0.9;

function computeVoiceGain(vol) {
  const v = Math.max(0, Math.min(1, Number(vol) || 0));
  if (v <= 0.005) return 0;
  return v * VOICE_GAIN_SCALE;
}

export function getVoiceVolume() { return voiceVolume; }
export function getSfxVolume() { return sfxVolume; }
export function getAppVolume() { return voiceVolume; }

export function setVoiceVolume(vol) {
  const num = Number(vol);
  if (!Number.isFinite(num)) return voiceVolume;
  voiceVolume = num > 1 ? 0.5 : Math.max(0, Math.min(1, num));
  if (activeGainNode && audioCtx) {
    try { activeGainNode.gain.setValueAtTime(computeVoiceGain(voiceVolume), audioCtx.currentTime); } catch (_) {}
  }
  if (activeAudio) {
    try { activeAudio.volume = Math.max(0, Math.min(1, voiceVolume * 1.4)); } catch (_) {}
  }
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

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSound(type, enabled = true) {
  if (!enabled) return;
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
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

// ============================================================================
// Natural Neural Voice Picker (Fallback ONLY when Gemini AI TTS is offline/no key)
// ============================================================================
let cachedVoices = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadV = () => { cachedVoices = window.speechSynthesis.getVoices() || []; };
  loadV();
  window.speechSynthesis.addEventListener('voiceschanged', loadV);
}

const NEURAL_US_VOICE_PRIORITY = [
  /ava.*online|ava.*natural/i,
  /aria.*online|aria.*natural/i,
  /jenny.*online|jenny.*natural/i,
  /emma.*online|emma.*natural|michelle.*online|michelle.*natural/i,
  /google\s+us\s+english/i,
  /samantha|allison|ava|zoe|nicky/i,
  /microsoft\s+zira/i,
  /google\s+uk\s+english/i
];

export function pickAmericanMaleVoice() {
  if (!('speechSynthesis' in window)) return { voice: null, isNatural: false };
  const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
  const enVoices = voices.filter(v => /^en/i.test(v.lang));
  const usVoices = enVoices.filter(v => /^en[-_]US$/i.test(v.lang));

  for (const re of NEURAL_US_VOICE_PRIORITY) {
    const usMatch = usVoices.find(v => re.test(v.name));
    if (usMatch) return { voice: usMatch, isNatural: /online|natural|neural|premium|enhanced|google/i.test(usMatch.name) };
    const enMatch = enVoices.find(v => re.test(v.name));
    if (enMatch) return { voice: enMatch, isNatural: /online|natural|neural|premium|enhanced|google/i.test(enMatch.name) };
  }

  const fallback = usVoices.find(v => v.default) || usVoices[0] || enVoices[0] || null;
  return { voice: fallback, isNatural: false };
}

function cleanTextForEnglishSpeech(text) {
  return String(text || '')
    .replace(/\b(sb)\b/gi, 'somebody')
    .replace(/\b(sth)\b/gi, 'something')
    .replace(/\be\.g\./gi, 'for example')
    .replace(/\s*=\s*/g, ', or ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\(\s*(?:AmE|BrE|US|UK|formal|informal|v|n|adj|adv|phr|phr v|idiom)\s*\)/gi, ' ')
    .replace(/[()]/g, '')
    .replace(/\[.*?\]/g, 'something')
    .replace(/[•▸✓✗✨🔥⚡🍊🎙️🔊🔁💡🎯📊✅⚠️🤖📝]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================================
// Persistent IndexedDB Cache for Gemini TTS Audio (Instant 0ms across reloads!)
// ============================================================================
const TTS_DB_NAME = 'hino_tts_cache_v2';
const TTS_STORE = 'clips';
let ttsDbPromise = null;

function openTtsDb() {
  if (ttsDbPromise) return ttsDbPromise;
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  ttsDbPromise = new Promise(resolve => {
    try {
      const req = indexedDB.open(TTS_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(TTS_STORE)) {
          db.createObjectStore(TTS_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
  return ttsDbPromise;
}

async function idbGetClip(key) {
  try {
    const db = await openTtsDb();
    if (!db) return null;
    return await new Promise(resolve => {
      const tx = db.transaction(TTS_STORE, 'readonly');
      const req = tx.objectStore(TTS_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function idbPutClip(key, wavBytes, blobMime) {
  try {
    const db = await openTtsDb();
    if (!db) return;
    const tx = db.transaction(TTS_STORE, 'readwrite');
    tx.objectStore(TTS_STORE).put({ key, wavBytes, blobMime, ts: Date.now() });
  } catch (_) {}
}

// ============================================================================
// Top-Tier Clean Verbatim Gemini Native AI TTS Engine
// - Sends ONLY the exact English word/phrase in `contents` so Gemini NEVER reads
//   out meta-instructions like "Pronounce ONLY the single word..."!
// - Uses `systemInstruction`? NO — Gemini TTS treats any extra prompt text as
//   spoken or style cue; sending strictly the clean target text guarantees 100%
//   exact verbatim pronunciation with ultra-low latency!
// - Two-layer cache: RAM AudioBuffer (0ms) + IndexedDB (~5ms across refreshes)
// - Auto-caches last working top-tier Flash TTS model in localStorage
// ============================================================================
const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_KEY_STORAGE_LEGACY = 'dest_b1_gemini_api_key_v1';
const GEMINI_TTS_MODEL_CACHE_KEY = 'dest_b1_gemini_tts_model_v2';
const LOCKED_GEMINI_TTS_MODEL = 'gemini-3.1-flash-tts-preview'; // v120: Single locked latest AI voice model
const GEMINI_TTS_VOICE = 'Kore'; // Crisp, studio-clear General American English voice

let ttsDisabledUntil = 0;
let activeAudio = null;
let activeSourceNode = null;
let activeGainNode = null;
let speechSeq = 0;
let shadowTimer = null;

const ttsCache = new Map(); // cacheKey -> { wavBytes, blobMime, audioBuffer, url }
const MAX_TTS_CACHE = 400;
const inFlightTts = new Map();

// v120: Background prefetch queue (non-blocking, low concurrency so user clicks ALWAYS have 100% priority & 0ms wait)
const prefetchQueue = [];
const prefetchQueuedKeys = new Set();
let prefetchActiveCount = 0;
let prefetchTimerId = null;

function getGeminiKeyForTts() {
  try {
    return (
      localStorage.getItem(GEMINI_KEY_STORAGE) ||
      localStorage.getItem(GEMINI_KEY_STORAGE_LEGACY) ||
      ''
    ).trim();
  } catch (_) {
    return '';
  }
}

export function getSavedTtsModel() {
  return LOCKED_GEMINI_TTS_MODEL;
}

export function saveTtsModel() {
  try {
    localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, LOCKED_GEMINI_TTS_MODEL);
  } catch (_) {}
}

// Keep localStorage pinned to the single latest model
saveTtsModel();

function cachePut(key, entry) {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsCache.keys().next().value;
    const oldEntry = ttsCache.get(oldestKey);
    if (oldEntry?.url) {
      try { URL.revokeObjectURL(oldEntry.url); } catch (_) {}
    }
    ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, entry);
}

// Pre-decode AudioBuffer eagerly whenever AudioContext is unlocked -> <2ms instant playback!
async function preDecodeEntry(entry) {
  if (!entry || entry.audioBuffer || !entry.wavBytes) return entry;
  try {
    if (audioCtx && audioCtx.state !== 'closed') {
      entry.audioBuffer = await audioCtx.decodeAudioData(entry.wavBytes.slice(0));
    }
  } catch (_) {}
  return entry;
}

// Warm RAM cache from IndexedDB on startup so previously heard words play in 0ms on first click!
let ramWarmStarted = false;
async function warmRamCacheFromIdb() {
  if (ramWarmStarted) return;
  ramWarmStarted = true;
  try {
    const db = await openTtsDb();
    if (!db) return;
    const clips = await new Promise(resolve => {
      try {
        const tx = db.transaction(TTS_STORE, 'readonly');
        const req = tx.objectStore(TTS_STORE).getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });
    clips
      .filter(c => c && c.key && c.wavBytes && String(c.key).startsWith(`v2|${GEMINI_TTS_VOICE}|`))
      .sort((a, b) => (b.ts || 0) - (a.ts || 0))
      .slice(0, 150)
      .forEach(c => {
        if (!ttsCache.has(c.key)) {
          cachePut(c.key, {
            wavBytes: c.wavBytes,
            blobMime: c.blobMime || 'audio/wav',
            audioBuffer: null,
            url: null
          });
        }
      });
  } catch (_) {}
}

// Unlock AudioContext on first user interaction + warm RAM cache immediately
if (typeof window !== 'undefined') {
  const unlockOnce = () => {
    try {
      const ctx = getCtx();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch (_) {}
    window.removeEventListener('pointerdown', unlockOnce, true);
    window.removeEventListener('keydown', unlockOnce, true);
  };
  window.addEventListener('pointerdown', unlockOnce, { capture: true, passive: true });
  window.addEventListener('keydown', unlockOnce, { capture: true, passive: true });
  setTimeout(() => { warmRamCacheFromIdb(); }, 120);
}

// Convert raw Gemini Linear16 PCM (24kHz mono) into a standard playable WAV ArrayBuffer
function pcm16ToWavArrayBuffer(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataLen = pcmBytes.byteLength;
  const buf = new ArrayBuffer(44 + dataLen);
  const view = new DataView(buf);
  const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, 'data');
  view.setUint32(40, dataLen, true);
  new Uint8Array(buf, 44).set(pcmBytes);
  return buf;
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function makeVerbatimText(cleanText) {
  const t = String(cleanText || '').trim();
  if (!t) return '';
  if (!/[.!?]$/.test(t) && t.split(/\s+/).length <= 3) return `${t}.`;
  return t;
}

function makeCacheKey(cleanText) {
  return `v2|${GEMINI_TTS_VOICE}|${cleanText.toLowerCase()}`;
}

async function fetchGeminiTtsEntry(cleanText, { isPriority = true } = {}) {
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return null;

  const cacheKey = makeCacheKey(cleanText);
  if (ttsCache.has(cacheKey)) {
    const hit = ttsCache.get(cacheKey);
    if (!hit.audioBuffer && audioCtx && audioCtx.state === 'running') preDecodeEntry(hit);
    return hit;
  }
  if (inFlightTts.has(cacheKey)) return inFlightTts.get(cacheKey);

  const task = (async () => {
    // 1. Check persistent IndexedDB cache first (~2–4ms)
    const stored = await idbGetClip(cacheKey);
    if (stored && stored.wavBytes) {
      const entry = {
        wavBytes: stored.wavBytes,
        blobMime: stored.blobMime || 'audio/wav',
        audioBuffer: null,
        url: null
      };
      await preDecodeEntry(entry);
      cachePut(cacheKey, entry);
      return entry;
    }

    // 2. Call ONLY the single locked latest Gemini Flash TTS model (gemini-3.1-flash-tts-preview)
    const verbatim = makeVerbatimText(cleanText);
    const maxAttempts = isPriority ? 2 : 1;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), isPriority ? 6500 : 5500);

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(LOCKED_GEMINI_TTS_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: ctrl.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: verbatim }] }],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: GEMINI_TTS_VOICE }
                  }
                }
              }
            })
          }
        );
        clearTimeout(timer);

        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            ttsDisabledUntil = Date.now() + 20_000;
            return null;
          }
          if (res.status === 429) {
            // Brief retry on direct click instead of switching voices!
            if (isPriority && attempt + 1 < maxAttempts) {
              await new Promise(r => setTimeout(r, 650));
              continue;
            }
            if (!isPriority) return null;
            ttsDisabledUntil = Date.now() + 8_000;
            return null;
          }
          continue;
        }

        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const audioPart = parts.find(p => p?.inlineData?.data);
        if (!audioPart) continue;

        const mime = String(audioPart.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000');
        const rawBytes = base64ToUint8Array(audioPart.inlineData.data);
        let wavBuffer;
        let blobMime = 'audio/wav';
        if (/pcm|L16/i.test(mime)) {
          const rateMatch = mime.match(/rate=(\d+)/i);
          const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
          wavBuffer = pcm16ToWavArrayBuffer(rawBytes, sampleRate, 1);
        } else {
          wavBuffer = rawBytes.buffer.slice(rawBytes.byteOffset, rawBytes.byteOffset + rawBytes.byteLength);
          blobMime = mime;
        }

        const entry = {
          wavBytes: wavBuffer,
          blobMime,
          audioBuffer: null,
          url: null
        };
        await preDecodeEntry(entry);
        cachePut(cacheKey, entry);
        idbPutClip(cacheKey, wavBuffer, blobMime);
        return entry;
      } catch (_) {
        if (isPriority && attempt + 1 < maxAttempts) {
          await new Promise(r => setTimeout(r, 250));
          continue;
        }
      }
    }
    return null;
  })();

  inFlightTts.set(cacheKey, task);
  try {
    return await task;
  } finally {
    inFlightTts.delete(cacheKey);
  }
}

function drainPrefetchQueue() {
  if (prefetchTimerId) return;
  const step = () => {
    prefetchTimerId = null;
    if (prefetchActiveCount >= 2 || !prefetchQueue.length) return;
    const apiKey = getGeminiKeyForTts();
    if (!apiKey || Date.now() < ttsDisabledUntil) {
      prefetchQueue.length = 0;
      prefetchQueuedKeys.clear();
      return;
    }
    const next = prefetchQueue.shift();
    if (!next) return;
    prefetchQueuedKeys.delete(next.cacheKey);
    if (ttsCache.has(next.cacheKey) || inFlightTts.has(next.cacheKey)) {
      if (prefetchQueue.length) prefetchTimerId = setTimeout(step, 10);
      return;
    }
    prefetchActiveCount++;
    fetchGeminiTtsEntry(next.cleanText, { isPriority: false })
      .catch(() => {})
      .finally(() => {
        prefetchActiveCount = Math.max(0, prefetchActiveCount - 1);
        if (prefetchQueue.length) {
          prefetchTimerId = setTimeout(step, 150);
        }
      });
    if (prefetchActiveCount < 2 && prefetchQueue.length) {
      prefetchTimerId = setTimeout(step, 150);
    }
  };
  prefetchTimerId = setTimeout(step, 20);
}

// Public silent prefetch API — call on card render, hover, or next-card preload for 0ms clicks!
export function prefetchEnglishSpeech(text, { urgent = false } = {}) {
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || cleanText.length > 240) return;
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return;
  const cacheKey = makeCacheKey(cleanText);
  if (ttsCache.has(cacheKey) || inFlightTts.has(cacheKey)) return;
  if (urgent) {
    // Hover / focus prefetch fires immediately without waiting in queue!
    fetchGeminiTtsEntry(cleanText, { isPriority: false }).catch(() => {});
    return;
  }
  if (prefetchQueuedKeys.has(cacheKey)) return;
  if (prefetchQueue.length >= 24) {
    const dropped = prefetchQueue.shift();
    if (dropped) prefetchQueuedKeys.delete(dropped.cacheKey);
  }
  prefetchQueuedKeys.add(cacheKey);
  prefetchQueue.push({ cleanText, cacheKey });
  drainPrefetchQueue();
}

async function playCachedEntry(entry, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq) return false;
  if (voiceVolume <= 0.01) {
    onEnded?.();
    return true;
  }
  const safeRate = Math.max(0.8, Math.min(1.25, Number(rate) || ENGLISH_SPEECH_RATE));

  const ctx = getCtx();
  if (ctx) {
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      let decoded = entry.audioBuffer;
      if (!decoded) {
        decoded = await ctx.decodeAudioData(entry.wavBytes.slice(0));
        entry.audioBuffer = decoded;
      }
      if (mySeq !== speechSeq) return false;

      return await new Promise(resolve => {
        const src = ctx.createBufferSource();
        src.buffer = decoded;
        src.playbackRate.value = safeRate;

        let preBoost = 1.6;
        try {
          const ch = decoded.getChannelData(0);
          let sumSq = 0;
          const step = Math.max(1, Math.floor(ch.length / 8000));
          let count = 0;
          for (let i = 0; i < ch.length; i += step) { sumSq += ch[i] * ch[i]; count++; }
          const rms = Math.sqrt(sumSq / Math.max(1, count));
          if (rms > 0.004) preBoost = Math.max(1.15, Math.min(2.8, 0.22 / rms));
        } catch (_) {}

        const preGain = ctx.createGain();
        preGain.gain.setValueAtTime(preBoost, ctx.currentTime);

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-15, ctx.currentTime);
        compressor.knee.setValueAtTime(12, ctx.currentTime);
        compressor.ratio.setValueAtTime(4, ctx.currentTime);
        compressor.attack.setValueAtTime(0.004, ctx.currentTime);
        compressor.release.setValueAtTime(0.12, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(computeVoiceGain(voiceVolume), ctx.currentTime);

        const limiter = ctx.createDynamicsCompressor();
        limiter.threshold.setValueAtTime(-0.8, ctx.currentTime);
        limiter.knee.setValueAtTime(0, ctx.currentTime);
        limiter.ratio.setValueAtTime(20, ctx.currentTime);
        limiter.attack.setValueAtTime(0.001, ctx.currentTime);
        limiter.release.setValueAtTime(0.05, ctx.currentTime);

        src.connect(preGain);
        preGain.connect(compressor);
        compressor.connect(gainNode);
        gainNode.connect(limiter);
        limiter.connect(ctx.destination);

        if (mySeq !== speechSeq) { resolve(false); return; }
        if (activeSourceNode && activeSourceNode !== src) {
          try { activeSourceNode.onended = null; activeSourceNode.stop(0); } catch (_) {}
        }
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          try { window.speechSynthesis.cancel(); } catch (_) {}
        }
        clearBrowserSpeakGuards();
        activeSourceNode = src;
        activeGainNode = gainNode;
        src.onended = () => {
          if (activeSourceNode === src) { activeSourceNode = null; activeGainNode = null; }
          if (mySeq === speechSeq) onEnded?.();
          resolve(true);
        };
        src.start(0);
      });
    } catch (_) {
      // Fall back to HTML5 Audio below
    }
  }

  return new Promise((resolve, reject) => {
    if (mySeq !== speechSeq) return resolve(false);
    if (!entry.url) {
      entry.url = URL.createObjectURL(new Blob([entry.wavBytes], { type: entry.blobMime || 'audio/wav' }));
    }
    const audio = new Audio(entry.url);
    audio.playbackRate = safeRate;
    audio.volume = Math.max(0, Math.min(1, voiceVolume));
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      if (mySeq === speechSeq) onEnded?.();
      resolve(true);
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      reject(new Error('Audio playback failed'));
    };
    audio.play().catch(err => {
      if (activeAudio === audio) activeAudio = null;
      reject(err);
    });
  });
}

let activeBrowserUtterance = null;
let browserSpeakStartTimer = null;
let browserSpeakPoll = null;
let browserSpeakMaxTimer = null;

function clearBrowserSpeakGuards() {
  if (browserSpeakStartTimer) { clearTimeout(browserSpeakStartTimer); browserSpeakStartTimer = null; }
  if (browserSpeakPoll) { clearInterval(browserSpeakPoll); browserSpeakPoll = null; }
  if (browserSpeakMaxTimer) { clearTimeout(browserSpeakMaxTimer); browserSpeakMaxTimer = null; }
  if (activeBrowserUtterance) {
    try { activeBrowserUtterance.onend = null; activeBrowserUtterance.onerror = null; } catch (_) {}
    activeBrowserUtterance = null;
  }
}

function stopOwnAudioOnly() {
  speechSeq++;
  if (shadowTimer) {
    clearTimeout(shadowTimer);
    shadowTimer = null;
  }
  clearBrowserSpeakGuards();
  if (activeSourceNode) {
    try { activeSourceNode.onended = null; activeSourceNode.stop(0); } catch (_) {}
    activeSourceNode = null;
    activeGainNode = null;
  }
  if (activeAudio) {
    try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (_) {}
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
}

// v119: Global singleton speech registry — guarantees ONLY ONE voice can ever play at a time across the entire page
if (typeof window !== 'undefined') {
  window.__hinoSpeechStoppers = window.__hinoSpeechStoppers || new Set();
  window.__hinoSpeechStoppers.add(stopOwnAudioOnly);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.__hinoSpeechStoppers) {
    for (const fn of window.__hinoSpeechStoppers) {
      try { fn(); } catch (_) {}
    }
    return;
  }
  stopOwnAudioOnly();
}

export const ENGLISH_SPEECH_RATE = 1.02;

function createEnglishUtterance(text, rate, { voice }) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = Math.max(0.84, Math.min(1.18, Number(rate) || ENGLISH_SPEECH_RATE));
  if (voice) utterance.voice = voice;
  utterance.pitch = 1.0;
  utterance.volume = Math.max(0, Math.min(1, voiceVolume));
  return utterance;
}

function speakBrowserFallback(cleanText, rate, onEnded = null) {
  if (!('speechSynthesis' in window) || voiceVolume <= 0) {
    if (onEnded) onEnded();
    return;
  }
  clearBrowserSpeakGuards();
  const mySeq = speechSeq;
  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    clearBrowserSpeakGuards();
    if (mySeq !== speechSeq) return;
    if (onEnded) onEnded();
  };
  const startSpeak = () => {
    if (settled || mySeq !== speechSeq) return;
    const utt = createEnglishUtterance(cleanText, rate, pickAmericanMaleVoice());
    activeBrowserUtterance = utt; // Prevent Chrome/Edge GC from killing onend
    let startedAt = Date.now();
    let sawSpeaking = false;
    utt.onstart = () => { sawSpeaking = true; startedAt = Date.now(); };
    utt.onend = done;
    utt.onerror = (ev) => {
      if (ev && ev.error === 'interrupted' && mySeq !== speechSeq) return;
      done();
    };
    try {
      window.speechSynthesis.resume();
      window.speechSynthesis.speak(utt);
    } catch (_) {
      done();
      return;
    }
    const safeRate = Math.max(0.84, Math.min(1.18, Number(rate) || ENGLISH_SPEECH_RATE));
    const estMs = Math.max(2400, Math.round((cleanText.length / 10.5) * (1000 / safeRate)) + 2200);
    browserSpeakPoll = setInterval(() => {
      if (settled || mySeq !== speechSeq) { clearBrowserSpeakGuards(); return; }
      const synth = window.speechSynthesis;
      if (synth.speaking) {
        sawSpeaking = true;
      } else if ((sawSpeaking && Date.now() - startedAt > 450) || Date.now() - startedAt > 1800) {
        if (!synth.pending) done();
      }
    }, 220);
    browserSpeakMaxTimer = setTimeout(done, estMs);
  };
  // Brief yield after speechSynthesis.cancel() so Chrome/Edge doesn't drop onend on the next utterance
  browserSpeakStartTimer = setTimeout(() => { browserSpeakStartTimer = null; startSpeak(); }, 55);
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE) {
  if (!text) return Promise.resolve();
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || voiceVolume <= 0) return Promise.resolve();
  stopSpeaking();
  const mySeq = speechSeq;

  // Unlock AudioContext synchronously on user gesture for 0ms playback
  getCtx();

  const hasKey = !!getGeminiKeyForTts() && Date.now() >= ttsDisabledUntil;
  if (!hasKey) {
    return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
  }

  // Fast-path: synchronous RAM hit -> literally 0ms delay!
  const cacheKey = makeCacheKey(cleanText);
  const ramHit = ttsCache.get(cacheKey);
  if (ramHit) {
    return playCachedEntry(ramHit, rate, mySeq).catch(() => {
      if (mySeq === speechSeq) {
        return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
      }
    });
  }

  return fetchGeminiTtsEntry(cleanText).then(entry => {
    if (mySeq !== speechSeq) return;
    if (entry) {
      return playCachedEntry(entry, rate, mySeq).catch(() => {
        if (mySeq === speechSeq) {
          return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
        }
      });
    }
    return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
  }).catch(() => {
    if (mySeq === speechSeq) {
      return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
    }
  });
}

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null) {
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText) return;
  stopSpeaking();
  const mySeq = speechSeq;
  getCtx();

  const safeRate = Math.max(0.84, Math.min(1.18, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.86, safeRate - 0.06);

  const runBrowserShadow = () => {
    if (mySeq !== speechSeq) return;
    onPhase?.('🎧 Lần 1: Nghe cả câu theo nhịp tự nhiên...');
    speakBrowserFallback(cleanText, safeRate, () => {
      if (mySeq !== speechSeq) return;
      onPhase?.('🗣️ Đến lượt bạn nhắc lại...');
      shadowTimer = setTimeout(() => {
        shadowTimer = null;
        if (mySeq !== speechSeq) return;
        onPhase?.('🔁 Lần 2: Nghe lại và nhại theo.');
        speakBrowserFallback(cleanText, secondRate);
      }, 2000);
    });
  };

  const hasKey = !!getGeminiKeyForTts() && Date.now() >= ttsDisabledUntil;
  if (!hasKey) {
    runBrowserShadow();
    return;
  }

  onPhase?.('✨ Đang phát giọng AI chuẩn bản xứ...');
  fetchGeminiTtsEntry(cleanText).then(entry => {
    if (mySeq !== speechSeq) return;
    if (!entry) {
      runBrowserShadow();
      return;
    }
    onPhase?.('🎧 Lần 1: Nghe giọng AI bản xứ...');
    return playCachedEntry(entry, safeRate, mySeq, () => {
      if (mySeq !== speechSeq) return;
      onPhase?.('🗣️ Đến lượt bạn nhắc lại...');
      shadowTimer = setTimeout(() => {
        shadowTimer = null;
        if (mySeq !== speechSeq) return;
        onPhase?.('🔁 Lần 2: Nghe lại chậm hơn một chút và nhại theo.');
        playCachedEntry(entry, secondRate, mySeq).catch(() => {});
      }, 2000);
    }).catch(() => {
      if (mySeq === speechSeq) runBrowserShadow();
    });
  }).catch(() => {
    if (mySeq === speechSeq) runBrowserShadow();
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

// v120: Predictive hover/focus prefetch — starts fetching ~250ms before click so audio plays with 0ms delay!
if (typeof document !== 'undefined' && !window.__hinoHoverPrefetchBound) {
  window.__hinoHoverPrefetchBound = true;
  const onHoverOrFocus = (ev) => {
    const el = ev.target?.closest?.('[data-speak], [data-shadow], [data-margin-speak]');
    if (!el) return;
    const txt = el.dataset.speak || el.dataset.shadow || el.dataset.marginSpeak || '';
    if (txt) prefetchEnglishSpeech(txt, { urgent: true });
  };
  document.addEventListener('pointerover', onHoverOrFocus, { passive: true });
  document.addEventListener('focusin', onHoverOrFocus, { passive: true });
}

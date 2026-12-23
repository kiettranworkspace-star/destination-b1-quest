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
// v124: HYBRID AI TTS + ZERO-WAIT SPEECHSYNTHESIS FALLBACK
// - Uses Gemini AI TTS (Kore) with RAM + IndexedDB 0ms cache when API Key is set
// - Automatically & seamlessly falls back to window.speechSynthesis (Natural US
//   Neural voice) when API Key is missing, rate-limited (429), or offline —
//   so audio NEVER blocks or fails while studying!
// ============================================================================
const NEURAL_FALLBACK_PRIORITY = [
  /ava.*online|ava.*natural/i,
  /aria.*online|aria.*natural/i,
  /jenny.*online|jenny.*natural/i,
  /emma.*online|emma.*natural/i,
  /michelle.*online|michelle.*natural/i,
  /andrew.*online|andrew.*natural/i,
  /google\s+us\s+english/i,
  /samantha/i,
  /microsoft\s+zira/i,
  /google\s+uk\s+english/i
];

let cachedVoices = [];
let lockedFallbackVoice = null;

function resolveFallbackVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length) cachedVoices = voices;
  const pool = cachedVoices.length ? cachedVoices : voices;
  if (!pool.length) return null;
  if (lockedFallbackVoice && pool.some(v => v.voiceURI === lockedFallbackVoice.voiceURI)) {
    return lockedFallbackVoice;
  }
  const enVoices = pool.filter(v => /^en/i.test(v.lang));
  const usVoices = enVoices.filter(v => /^en[-_]US$/i.test(v.lang));
  for (const re of NEURAL_FALLBACK_PRIORITY) {
    const usMatch = usVoices.find(v => re.test(v.name));
    if (usMatch) { lockedFallbackVoice = usMatch; return usMatch; }
    const enMatch = enVoices.find(v => re.test(v.name));
    if (enMatch) { lockedFallbackVoice = enMatch; return enMatch; }
  }
  const fb = usVoices.find(v => v.default) || usVoices[0] || enVoices[0] || null;
  if (fb) lockedFallbackVoice = fb;
  return fb;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  resolveFallbackVoice();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    const prevIsOnline = lockedFallbackVoice && /online|natural|neural|google/i.test(lockedFallbackVoice.name);
    if (!prevIsOnline) {
      lockedFallbackVoice = null;
      resolveFallbackVoice();
    }
  });
}

export function pickAmericanMaleVoice() {
  const v = resolveFallbackVoice();
  return { voice: v, isNatural: !!(v && /online|natural|neural|google/i.test(v.name)) };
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
        if (!db.objectStoreNames.contains(TTS_STORE)) db.createObjectStore(TTS_STORE, { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (_) { resolve(null); }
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
  } catch (_) { return null; }
}

async function idbPutClip(key, wavBytes, blobMime) {
  try {
    const db = await openTtsDb();
    if (!db) return;
    const tx = db.transaction(TTS_STORE, 'readwrite');
    tx.objectStore(TTS_STORE).put({ key, wavBytes, blobMime, ts: Date.now() });
  } catch (_) {}
}

const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_KEY_STORAGE_LEGACY = 'dest_b1_gemini_api_key_v1';
const GEMINI_TTS_MODEL_CACHE_KEY = 'dest_b1_gemini_tts_model_v2';
const PRIMARY_TTS_MODEL = 'gemini-3.1-flash-tts-preview';
const SECONDARY_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const GEMINI_TTS_VOICE = 'Kore';

let resolvedTtsModel = null;
let ttsCooldownUntil = 0;
let activeAudio = null;
let activeSourceNode = null;
let activeGainNode = null;
let speechSeq = 0;
let shadowTimer = null;
let activeUtterance = null;
let speakStartTimer = null;
let speakPollTimer = null;
let speakMaxTimer = null;

const ttsCache = new Map();
const MAX_TTS_CACHE = 400;
const inFlightTts = new Map();

function getGeminiKeyForTts() {
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) || localStorage.getItem(GEMINI_KEY_STORAGE_LEGACY) || '').trim();
  } catch (_) { return ''; }
}

export function getSavedTtsModel() {
  if (resolvedTtsModel) return resolvedTtsModel;
  try {
    const saved = (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '').trim();
    if (saved === PRIMARY_TTS_MODEL || saved === SECONDARY_TTS_MODEL) return saved;
  } catch (_) {}
  return PRIMARY_TTS_MODEL;
}

export function saveTtsModel(model) {
  const clean = String(model || '').trim();
  if (clean !== PRIMARY_TTS_MODEL && clean !== SECONDARY_TTS_MODEL) return;
  resolvedTtsModel = clean;
  try { localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, clean); } catch (_) {}
}

function cachePut(key, entry) {
  if (ttsCache.has(key)) ttsCache.delete(key);
  else if (ttsCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsCache.keys().next().value;
    const oldEntry = ttsCache.get(oldestKey);
    if (oldEntry?.url) { try { URL.revokeObjectURL(oldEntry.url); } catch (_) {} }
    ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, entry);
}

async function preDecodeEntry(entry) {
  if (!entry || entry.audioBuffer || !entry.wavBytes) return entry;
  try {
    if (audioCtx && audioCtx.state !== 'closed') {
      entry.audioBuffer = await audioCtx.decodeAudioData(entry.wavBytes.slice(0));
    }
  } catch (_) {}
  return entry;
}

function pcm16ToWavArrayBuffer(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataLen = pcmBytes.byteLength;
  const buf = new ArrayBuffer(44 + dataLen);
  const view = new DataView(buf);
  const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
  writeStr(0, 'RIFF'); view.setUint32(4, 36 + dataLen, true);
  writeStr(8, 'WAVE'); writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true); view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true); view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true); writeStr(36, 'data');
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

// Local-only RAM warm-up from IndexedDB (0 network calls, 0ms for previously cached clips)
if (typeof window !== 'undefined') {
  setTimeout(async () => {
    try {
      const db = await openTtsDb();
      if (!db) return;
      const clips = await new Promise(resolve => {
        try {
          const tx = db.transaction(TTS_STORE, 'readonly');
          const req = tx.objectStore(TTS_STORE).getAll();
          req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
          req.onerror = () => resolve([]);
        } catch (_) { resolve([]); }
      });
      clips
        .filter(c => c && c.key && c.wavBytes && String(c.key).startsWith(`v2|${GEMINI_TTS_VOICE}|`))
        .sort((a, b) => (b.ts || 0) - (a.ts || 0))
        .slice(0, 150)
        .forEach(c => {
          if (!ttsCache.has(c.key)) {
            cachePut(c.key, { wavBytes: c.wavBytes, blobMime: c.blobMime || 'audio/wav', audioBuffer: null, url: null });
          }
        });
    } catch (_) {}
  }, 120);
}

export function prefetchEnglishSpeech(text) {
  // Local-cache-only warm-up — never burns Gemini API RPM quota
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || cleanText.length > 240) return;
  const cacheKey = makeCacheKey(cleanText);
  if (ttsCache.has(cacheKey)) return;
  idbGetClip(cacheKey).then(stored => {
    if (!stored?.wavBytes || ttsCache.has(cacheKey)) return;
    const entry = { wavBytes: stored.wavBytes, blobMime: stored.blobMime || 'audio/wav', audioBuffer: null, url: null };
    cachePut(cacheKey, entry);
    preDecodeEntry(entry);
  }).catch(() => {});
}

async function fetchGeminiTtsEntry(cleanText) {
  const cacheKey = makeCacheKey(cleanText);
  if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);
  if (inFlightTts.has(cacheKey)) return inFlightTts.get(cacheKey);

  const task = (async () => {
    const stored = await idbGetClip(cacheKey);
    if (stored && stored.wavBytes) {
      const entry = { wavBytes: stored.wavBytes, blobMime: stored.blobMime || 'audio/wav', audioBuffer: null, url: null };
      await preDecodeEntry(entry);
      cachePut(cacheKey, entry);
      return entry;
    }

    const apiKey = getGeminiKeyForTts();
    if (!apiKey || Date.now() < ttsCooldownUntil) return null;

    const verbatim = makeVerbatimText(cleanText);
    const preferred = getSavedTtsModel();
    const models = preferred === SECONDARY_TTS_MODEL
      ? [SECONDARY_TTS_MODEL, PRIMARY_TTS_MODEL]
      : [PRIMARY_TTS_MODEL, SECONDARY_TTS_MODEL];

    for (const model of models) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 5000);
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: ctrl.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: verbatim }] }],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: GEMINI_TTS_VOICE } } }
              }
            })
          }
        );
        clearTimeout(timer);

        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            ttsCooldownUntil = Date.now() + 25_000;
            return null;
          }
          if (res.status === 429) {
            // Immediately fall back to window.speechSynthesis during 429 cooldown instead of blocking the user!
            ttsCooldownUntil = Date.now() + 25_000;
            return null;
          }
          continue;
        }

        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const audioPart = parts.find(p => p?.inlineData?.data);
        if (!audioPart) continue;

        if (resolvedTtsModel !== model) saveTtsModel(model);

        const mime = String(audioPart.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000');
        const rawBytes = base64ToUint8Array(audioPart.inlineData.data);
        let wavBuffer;
        let blobMime = 'audio/wav';
        if (/pcm|L16/i.test(mime)) {
          const rateMatch = mime.match(/rate=(\d+)/i);
          wavBuffer = pcm16ToWavArrayBuffer(rawBytes, rateMatch ? Number(rateMatch[1]) : 24000, 1);
        } else {
          wavBuffer = rawBytes.buffer.slice(rawBytes.byteOffset, rawBytes.byteOffset + rawBytes.byteLength);
          blobMime = mime;
        }

        const entry = { wavBytes: wavBuffer, blobMime, audioBuffer: null, url: null };
        await preDecodeEntry(entry);
        cachePut(cacheKey, entry);
        idbPutClip(cacheKey, wavBuffer, blobMime);
        return entry;
      } catch (_) {}
    }
    return null;
  })();

  inFlightTts.set(cacheKey, task);
  try { return await task; } finally { inFlightTts.delete(cacheKey); }
}

async function playCachedEntry(entry, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq) return false;
  if (voiceVolume <= 0.01) { onEnded?.(); return true; }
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
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(computeVoiceGain(voiceVolume), ctx.currentTime);
        src.connect(gainNode);
        gainNode.connect(ctx.destination);
        if (activeSourceNode && activeSourceNode !== src) {
          try { activeSourceNode.onended = null; activeSourceNode.stop(0); } catch (_) {}
        }
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          try { window.speechSynthesis.cancel(); } catch (_) {}
        }
        clearSpeakGuards();
        activeSourceNode = src;
        activeGainNode = gainNode;
        src.onended = () => {
          if (activeSourceNode === src) { activeSourceNode = null; activeGainNode = null; }
          if (mySeq === speechSeq) onEnded?.();
          resolve(true);
        };
        src.start(0);
      });
    } catch (_) {}
  }
  return new Promise((resolve, reject) => {
    if (mySeq !== speechSeq) return resolve(false);
    if (!entry.url) entry.url = URL.createObjectURL(new Blob([entry.wavBytes], { type: entry.blobMime || 'audio/wav' }));
    const audio = new Audio(entry.url);
    audio.playbackRate = safeRate;
    audio.volume = Math.max(0, Math.min(1, voiceVolume));
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      if (mySeq === speechSeq) onEnded?.();
      resolve(true);
    };
    audio.onerror = () => { if (activeAudio === audio) activeAudio = null; reject(new Error('Audio failed')); };
    audio.play().catch(err => { if (activeAudio === audio) activeAudio = null; reject(err); });
  });
}

function clearSpeakGuards() {
  if (speakStartTimer) { clearTimeout(speakStartTimer); speakStartTimer = null; }
  if (speakPollTimer) { clearInterval(speakPollTimer); speakPollTimer = null; }
  if (speakMaxTimer) { clearTimeout(speakMaxTimer); speakMaxTimer = null; }
  if (activeUtterance) {
    try { activeUtterance.onstart = null; activeUtterance.onend = null; activeUtterance.onerror = null; } catch (_) {}
    activeUtterance = null;
  }
}

function stopOwnAudioOnly() {
  speechSeq++;
  if (shadowTimer) { clearTimeout(shadowTimer); shadowTimer = null; }
  clearSpeakGuards();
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

if (typeof window !== 'undefined') {
  window.__hinoSpeechStoppers = window.__hinoSpeechStoppers || new Set();
  window.__hinoSpeechStoppers.add(stopOwnAudioOnly);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.__hinoSpeechStoppers) {
    for (const fn of window.__hinoSpeechStoppers) { try { fn(); } catch (_) {} }
    return;
  }
  stopOwnAudioOnly();
}

export const ENGLISH_SPEECH_RATE = 1.02;

function speakBrowserFallback(cleanText, rate, onEnded = null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0) {
    onEnded?.();
    return;
  }
  const synth = window.speechSynthesis;
  const wasBusy = !!(synth.speaking || synth.pending);
  clearSpeakGuards();
  if (wasBusy) { try { synth.cancel(); } catch (_) {} }

  const mySeq = speechSeq;
  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    clearSpeakGuards();
    if (mySeq !== speechSeq) return;
    onEnded?.();
  };

  const fire = () => {
    if (settled || mySeq !== speechSeq) return;
    const utt = new SpeechSynthesisUtterance(cleanText);
    const voice = resolveFallbackVoice();
    utt.lang = voice?.lang || 'en-US';
    if (voice) utt.voice = voice;
    const safeRate = Math.max(0.84, Math.min(1.18, Number(rate) || ENGLISH_SPEECH_RATE));
    utt.rate = safeRate;
    utt.pitch = 1.0;
    utt.volume = Math.max(0, Math.min(1, voiceVolume * 1.4));

    activeUtterance = utt;
    let startedAt = Date.now();
    let sawSpeaking = false;
    utt.onstart = () => { sawSpeaking = true; startedAt = Date.now(); };
    utt.onend = done;
    utt.onerror = (ev) => {
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled') && mySeq !== speechSeq) return;
      done();
    };
    try {
      if (synth.paused) synth.resume();
      synth.speak(utt);
    } catch (_) { done(); return; }

    const estMs = Math.max(2200, Math.round((cleanText.length / 10.5) * (1000 / safeRate)) + 2400);
    speakPollTimer = setInterval(() => {
      if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
      if (synth.speaking) sawSpeaking = true;
      else if ((sawSpeaking && Date.now() - startedAt > 350) || Date.now() - startedAt > 1800) {
        if (!synth.pending) done();
      }
    }, 180);
    speakMaxTimer = setTimeout(done, estMs);
  };

  if (!wasBusy) fire();
  else speakStartTimer = setTimeout(() => { speakStartTimer = null; fire(); }, 25);
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE) {
  if (!text) return Promise.resolve();
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || voiceVolume <= 0) return Promise.resolve();
  stopSpeaking();
  const mySeq = speechSeq;
  getCtx();

  const cacheKey = makeCacheKey(cleanText);
  const ramHit = ttsCache.get(cacheKey);
  if (ramHit) {
    return playCachedEntry(ramHit, rate, mySeq).catch(() => {
      if (mySeq === speechSeq) return new Promise(r => speakBrowserFallback(cleanText, rate, r));
    });
  }

  const hasKey = !!getGeminiKeyForTts() && Date.now() >= ttsCooldownUntil;
  if (!hasKey) {
    return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
  }

  return fetchGeminiTtsEntry(cleanText).then(entry => {
    if (mySeq !== speechSeq) return;
    if (entry) {
      return playCachedEntry(entry, rate, mySeq).catch(() => {
        if (mySeq === speechSeq) return new Promise(r => speakBrowserFallback(cleanText, rate, r));
      });
    }
    return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
  }).catch(() => {
    if (mySeq === speechSeq) return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
  });
}

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null) {
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || voiceVolume <= 0) return;
  stopSpeaking();
  const mySeq = speechSeq;
  getCtx();

  const safeRate = Math.max(0.84, Math.min(1.18, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.86, safeRate - 0.06);

  const runFallbackShadow = () => {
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

  const cacheKey = makeCacheKey(cleanText);
  const ramHit = ttsCache.get(cacheKey);
  const playAiShadow = (entry) => {
    if (mySeq !== speechSeq) return;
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
    }).catch(() => { if (mySeq === speechSeq) runFallbackShadow(); });
  };

  if (ramHit) { playAiShadow(ramHit); return; }

  const hasKey = !!getGeminiKeyForTts() && Date.now() >= ttsCooldownUntil;
  if (!hasKey) { runFallbackShadow(); return; }

  fetchGeminiTtsEntry(cleanText).then(entry => {
    if (mySeq !== speechSeq) return;
    if (!entry) { runFallbackShadow(); return; }
    playAiShadow(entry);
  }).catch(() => { if (mySeq === speechSeq) runFallbackShadow(); });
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

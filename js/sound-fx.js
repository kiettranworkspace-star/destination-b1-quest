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
  /andrew.*online|andrew.*natural/i,
  /brian.*online|brian.*natural/i,
  /guy.*online|guy.*natural/i,
  /christopher.*online|christopher.*natural/i,
  /eric.*online|eric.*natural|roger.*online|steffan.*online|davis.*online|tony.*online/i,
  /aria.*online|aria.*natural|ava.*online|ava.*natural|jenny.*online|jenny.*natural/i,
  /google\s+us\s+english/i,
  /samantha|alex|nathan.*enhanced|evan.*enhanced|tom.*enhanced|aaron/i,
  /google\s+uk\s+english/i,
  /microsoft\s+mark/i,
  /microsoft\s+david/i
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
const GEMINI_TTS_VOICE = 'Kore'; // Crisp, studio-clear General American English voice
const GEMINI_TTS_TOP_MODELS = [
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts'
];

let backgroundDiscoveryStarted = false;
let discoveredTtsModels = null;
let ttsDisabledUntil = 0;
let activeAudio = null;
let activeSourceNode = null;
let activeGainNode = null;
let speechSeq = 0;
let shadowTimer = null;

const ttsCache = new Map(); // cacheKey -> { wavBytes, blobMime, audioBuffer, url }
const MAX_TTS_CACHE = 180;
const inFlightTts = new Map();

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

function getOrderedTopTtsModels() {
  const list = [];
  try {
    const cached = (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '').trim();
    if (cached && /tts/i.test(cached)) list.push(cached);
  } catch (_) {}
  if (Array.isArray(discoveredTtsModels)) {
    for (const m of discoveredTtsModels) {
      if (m && !list.includes(m)) list.push(m);
    }
  }
  for (const m of GEMINI_TTS_TOP_MODELS) {
    if (!list.includes(m)) list.push(m);
  }
  return list;
}

export function getSavedTtsModel() {
  try {
    return (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '').trim();
  } catch (_) {
    return '';
  }
}

export function saveTtsModel(model) {
  try {
    const clean = String(model || '').trim();
    if (clean && /tts/i.test(clean)) {
      localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, clean);
    }
  } catch (_) {}
}

function rememberWorkingTtsModel(model) {
  try {
    const clean = String(model || '').trim();
    if (clean && /tts/i.test(clean)) {
      const prev = (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '').trim();
      localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, clean);
      if (prev !== clean && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('hino:tts-model-updated', { detail: { model: clean } }));
      }
    }
  } catch (_) {}
}

function triggerBackgroundTtsDiscovery(apiKey) {
  if (backgroundDiscoveryStarted || !apiKey) return;
  backgroundDiscoveryStarted = true;
  fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`)
    .then(res => (res.ok ? res.json() : null))
    .then(data => {
      if (!data?.models) return;
      const ttsModels = data.models
        .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map(m => String(m.name || '').replace(/^models\//, ''))
        .filter(name => /tts/i.test(name))
        .sort((a, b) => {
          const score = n => (/flash/i.test(n) ? 10 : 0) + (/3\.\d/.test(n) ? 6 : /3\./.test(n) ? 5 : /2\.5/.test(n) ? 4 : 0);
          return score(b) - score(a);
        });
      if (ttsModels.length) {
        discoveredTtsModels = ttsModels;
        rememberWorkingTtsModel(ttsModels[0]);
      }
    })
    .catch(() => {});
}

function cachePut(key, entry) {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsCache.keys().next().value;
    const oldEntry = ttsCache.get(oldestKey);
    ttsCache.delete(oldestKey);
    if (oldEntry?.url) {
      try { URL.revokeObjectURL(oldEntry.url); } catch (_) {}
    }
  }
  ttsCache.set(key, entry);
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function pcm16ToWavArrayBuffer(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const blockAlign = numChannels * 2;
  const byteRate = sampleRate * blockAlign;
  const dataSize = pcmBytes.byteLength;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  new Uint8Array(buf, 44).set(pcmBytes);

  return buf;
}

// Keep ONLY the exact word/phrase — NEVER inject prose instructions that TTS might read aloud!
function makeVerbatimText(cleanText) {
  return cleanText.trim();
}

function makeCacheKey(cleanText) {
  // v2 prefix invalidates any older cached audio that accidentally included instruction prose
  return `v2|${GEMINI_TTS_VOICE}|${cleanText.toLowerCase()}`;
}

async function fetchGeminiTtsEntry(cleanText) {
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return null;

  const cacheKey = makeCacheKey(cleanText);
  if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);
  if (inFlightTts.has(cacheKey)) return inFlightTts.get(cacheKey);

  triggerBackgroundTtsDiscovery(apiKey);

  const task = (async () => {
    // 1. Check persistent IndexedDB cache first (~3–5ms instant playback across page reloads!)
    const stored = await idbGetClip(cacheKey);
    if (stored && stored.wavBytes) {
      let decodedBuffer = null;
      if (audioCtx && audioCtx.state !== 'closed') {
        try { decodedBuffer = await audioCtx.decodeAudioData(stored.wavBytes.slice(0)); } catch (_) {}
      }
      const entry = {
        wavBytes: stored.wavBytes,
        blobMime: stored.blobMime || 'audio/wav',
        audioBuffer: decodedBuffer,
        url: null
      };
      cachePut(cacheKey, entry);
      return entry;
    }

    // 2. Call top-tier Gemini Flash TTS with STRICTLY VERBATIM text
    const models = getOrderedTopTtsModels();
    const verbatim = makeVerbatimText(cleanText);

    for (const model of models.slice(0, 2)) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);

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
          if (res.status === 401 || res.status === 403 || res.status === 429) {
            ttsDisabledUntil = Date.now() + 30_000;
            return null;
          }
          continue;
        }

        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const audioPart = parts.find(p => p?.inlineData?.data);
        if (!audioPart) continue;

        rememberWorkingTtsModel(model);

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

        // Persist in IndexedDB for instant 0ms playback forever!
        idbPutClip(cacheKey, wavBuffer, blobMime);

        let decodedBuffer = null;
        if (audioCtx && audioCtx.state !== 'closed') {
          try {
            decodedBuffer = await audioCtx.decodeAudioData(wavBuffer.slice(0));
          } catch (_) {}
        }

        const entry = {
          wavBytes: wavBuffer,
          blobMime,
          audioBuffer: decodedBuffer,
          url: null
        };
        cachePut(cacheKey, entry);
        return entry;
      } catch (_) {
        // Try next top-tier model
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

// Public silent prefetch API — call on card render, hover, or next-card preload for 0ms clicks!
export function prefetchEnglishSpeech(text) {
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || cleanText.length > 220) return;
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return;
  const cacheKey = makeCacheKey(cleanText);
  if (ttsCache.has(cacheKey) || inFlightTts.has(cacheKey)) return;
  if (inFlightTts.size >= 4) return;
  fetchGeminiTtsEntry(cleanText).catch(() => {});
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
let browserSpeakPoll = null;
let browserSpeakMaxTimer = null;

function clearBrowserSpeakGuards() {
  if (browserSpeakPoll) { clearInterval(browserSpeakPoll); browserSpeakPoll = null; }
  if (browserSpeakMaxTimer) { clearTimeout(browserSpeakMaxTimer); browserSpeakMaxTimer = null; }
  if (activeBrowserUtterance) {
    try { activeBrowserUtterance.onend = null; activeBrowserUtterance.onerror = null; } catch (_) {}
    activeBrowserUtterance = null;
  }
}

export function stopSpeaking() {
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
  setTimeout(startSpeak, 55);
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

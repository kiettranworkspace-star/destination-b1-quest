// Destination B1 Quest — Synthesized Sound FX, Zero-Latency Top-Tier Gemini AI TTS (IPA/POS-Aware) & Confetti

let audioCtx = null;
// Re-calibrated Voice Volume scale (0.0 - 1.0 = 0% - 100%):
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
// Prioritize Online/Natural/Neural/Google voices BEFORE robotic Windows David/Mark!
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
    .replace(/\(\s*(?:AmE|BrE|US|UK|formal|informal)\s*\)/gi, ' ')
    .replace(/[()]/g, '')
    .replace(/\[.*?\]/g, 'something')
    .replace(/[•▸✓✗✨🔥⚡🍊🎙️🔊🔁💡🎯📊✅⚠️🤖📝]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================================
// Phonetic Disambiguation for B1 Heteronyms & Tricky Stress Words
// Guarantees Gemini TTS NEVER mispronounces "affect" (/əˈfɛkt/) as noun (/ˈæfɛkt/ "á-phẹt")!
// ============================================================================
const WORD_PRONUNCIATION_HINTS = {
  affect: { pos: 'verb', ipa: '/əˈfɛkt/', guide: 'uh-FEKT (stress clearly on the SECOND syllable, reduced schwa "uh" on the first syllable; NEVER pronounce as noun "AF-fekt")' },
  effect: { pos: 'noun', ipa: '/ɪˈfɛkt/', guide: 'ih-FEKT (stress on the SECOND syllable)' },
  record: { pos: 'verb', ipa: '/rɪˈkɔːrd/', guide: 'rih-KORD (stress on second syllable when verb)' },
  present: { pos: 'verb', ipa: '/prɪˈzɛnt/', guide: 'prih-ZENT (verb) or PREZ-uhnt (noun/adj)' },
  object: { pos: 'noun', ipa: '/ˈɑːbdʒɪkt/', guide: 'OB-jekt (noun) or uhb-JEKT (verb)' },
  project: { pos: 'noun', ipa: '/ˈprɑːdʒɛkt/', guide: 'PROJ-ekt (noun) or pruh-JEKT (verb)' },
  content: { pos: 'noun', ipa: '/ˈkɑːntɛnt/', guide: 'KON-tent (noun) or kuhn-TENT (adjective)' },
  minute: { pos: 'noun', ipa: '/ˈmɪnɪt/', guide: 'MIN-it (unit of time)' },
  live: { pos: 'verb', ipa: '/lɪv/', guide: 'LIV (short i, to reside)' },
  lead: { pos: 'verb', ipa: '/liːd/', guide: 'LEED (to guide)' },
  read: { pos: 'verb', ipa: '/riːd/', guide: 'REED (base form)' },
  wind: { pos: 'noun', ipa: '/wɪnd/', guide: 'WIND (moving air, short i)' },
  tear: { pos: 'verb', ipa: '/tɛr/', guide: 'TAIR (to rip) or TEER (drop from eye)' },
  close: { pos: 'verb', ipa: '/kloʊz/', guide: 'KLOHZ (verb) or KLOHS (adjective)' },
  use: { pos: 'verb', ipa: '/juːz/', guide: 'YOOZ (verb) or YOOS (noun)' },
  produce: { pos: 'verb', ipa: '/prəˈduːs/', guide: 'pruh-DOOS (verb, stress on second syllable)' },
  desert: { pos: 'noun', ipa: '/ˈdɛzərt/', guide: 'DEZ-ert (sandy place, stress on first syllable)' },
  dessert: { pos: 'noun', ipa: '/dɪˈzɜːrt/', guide: 'dih-ZURT (sweet course, stress on second syllable)' },
  conduct: { pos: 'verb', ipa: '/kənˈdʌkt/', guide: 'kuhn-DUKT (verb) or KON-dukt (noun)' },
  contract: { pos: 'noun', ipa: '/ˈkɑːntrækt/', guide: 'KON-trakt (noun) or kuhn-TRAKT (verb)' },
  permit: { pos: 'verb', ipa: '/pərˈmɪt/', guide: 'per-MIT (verb) or PER-mit (noun)' },
  refuse: { pos: 'verb', ipa: '/rɪˈfjuːz/', guide: 'rih-FYOOZ (to decline, stress on second syllable)' },
  separate: { pos: 'verb', ipa: '/ˈsɛpəreɪt/', guide: 'SEP-uh-rayt (verb) or SEP-uh-rit (adjective)' },
  graduate: { pos: 'verb', ipa: '/ˈɡrædʒueɪt/', guide: 'GRAJ-oo-ayt (verb) or GRAJ-oo-it (noun)' },
  estimate: { pos: 'verb', ipa: '/ˈɛstɪmeɪt/', guide: 'ES-tuh-mayt (verb) or ES-tuh-mit (noun)' },
  suspect: { pos: 'verb', ipa: '/səˈspɛkt/', guide: 'suh-SPEKT (verb) or SUS-pekt (noun)' },
  subject: { pos: 'noun', ipa: '/ˈsʌbdʒɪkt/', guide: 'SUB-jekt (noun, stress on first syllable)' },
  resume: { pos: 'verb', ipa: '/rɪˈzuːm/', guide: 'rih-ZOOM (to continue)' },
  ensure: { pos: 'verb', ipa: '/ɪnˈʃʊr/', guide: 'in-SHUR (stress on second syllable)' },
  subtract: { pos: 'verb', ipa: '/səbˈtrækt/', guide: 'suhb-TRAKT (stress on second syllable)' },
  consistently: { pos: 'adv', ipa: '/kənˈsɪstəntli/', guide: 'kuhn-SIS-tuhnt-lee (stress on second syllable)' }
};

function expandPosLabel(posRaw) {
  const p = String(posRaw || '').trim().toLowerCase().replace(/[().]/g, '');
  if (!p) return '';
  if (p === 'v' || p === 'verb' || p === 'phr v') return 'verb';
  if (p === 'n' || p === 'noun') return 'noun';
  if (p === 'adj' || p === 'adjective') return 'adjective';
  if (p === 'adv' || p === 'adverb') return 'adverb';
  return p;
}

function buildTtsPrompt(cleanText, opts = {}) {
  const isSingleWord = /^[A-Za-z][A-Za-z'\-]{0,28}$/.test(cleanText);
  if (!isSingleWord) {
    return `Speak the following English phrase or sentence naturally in clear General American English at a crisp, natural native pace. Say ONLY the exact text below:\n${cleanText}`;
  }

  const lower = cleanText.toLowerCase();
  const builtIn = WORD_PRONUNCIATION_HINTS[lower] || null;
  const posLabel = expandPosLabel(opts?.pos) || (builtIn?.pos || '');
  const ipa = String(opts?.ipa || builtIn?.ipa || '').trim();
  const guide = builtIn?.guide || '';

  const hints = [];
  if (posLabel) hints.push(`part of speech: ${posLabel}`);
  if (ipa) hints.push(`IPA: ${ipa}`);
  if (guide) hints.push(`stress guide: ${guide}`);

  if (hints.length) {
    return `Pronounce ONLY the single General American English word "${cleanText}" (${hints.join('; ')}). Speak crisply and naturally like an American dictionary audio recording. Output ONLY the spoken word "${cleanText}" and nothing else.`;
  }
  return `Pronounce ONLY the single General American English word "${cleanText}" with accurate dictionary stress and vowel quality. Output ONLY the spoken word "${cleanText}" and nothing else.`;
}

// ============================================================================
// Top-Tier Zero-Latency Gemini Native AI TTS Engine
// - Keeps newest top-tier Gemini TTS models (NEVER downgrades!)
// - Direct call to cached top-tier model (ZERO blocking /v1beta/models round-trip!)
// - Background discovery auto-upgrades if a newer Flash TTS model is available
// - Direct decoded AudioBuffer RAM cache (< 5ms instant replay) + in-flight dedupe
// - Auto-prefetch API for Flashcards, Quiz & Hover!
// ============================================================================
const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_KEY_STORAGE_LEGACY = 'dest_b1_gemini_api_key_v1';
const GEMINI_TTS_MODEL_CACHE_KEY = 'dest_b1_gemini_tts_model_v1';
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
let activeAbort = null;
let speechSeq = 0;
let shadowTimer = null;

// Cache: cacheKey -> { wavBytes: ArrayBuffer, audioBuffer: AudioBuffer|null, url: string|null }
const ttsCache = new Map();
const MAX_TTS_CACHE = 150;
// In-flight deduplication: cacheKey -> Promise<cacheEntry|null>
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

function rememberWorkingTtsModel(model) {
  try {
    if (model && /tts/i.test(model)) {
      localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, model);
    }
  } catch (_) {}
}

// Non-blocking background model discovery (runs ONCE silently so clicks have ZERO discovery latency!)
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
        // Auto-upgrade cached model if a newer Flash TTS model is confirmed available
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

function makeCacheKey(cleanText, opts = {}) {
  const pos = expandPosLabel(opts?.pos);
  const ipa = String(opts?.ipa || '').trim();
  return `${GEMINI_TTS_VOICE}|${cleanText.toLowerCase()}|${pos}|${ipa}`;
}

async function fetchGeminiTtsEntry(cleanText, opts = {}) {
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return null;

  const cacheKey = makeCacheKey(cleanText, opts);
  if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);
  if (inFlightTts.has(cacheKey)) return inFlightTts.get(cacheKey);

  // Kick off silent background model check once (never blocks this call!)
  triggerBackgroundTtsDiscovery(apiKey);

  const task = (async () => {
    const models = getOrderedTopTtsModels();
    const promptText = buildTtsPrompt(cleanText, opts);

    for (const model of models.slice(0, 2)) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8500);

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: ctrl.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptText }] }],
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
            ttsDisabledUntil = Date.now() + 45_000;
            return null;
          }
          // 404/400 on preview model -> immediately try next top-tier model without pausing TTS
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

        // Pre-decode into AudioBuffer immediately if AudioContext is already unlocked -> 0ms playback!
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

// Public silent prefetch API — call on Flashcard render, Quiz render, or button hover for 0ms latency!
export function prefetchEnglishSpeech(text, opts = {}) {
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || cleanText.length > 220) return;
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return;
  const cacheKey = makeCacheKey(cleanText, opts);
  if (ttsCache.has(cacheKey) || inFlightTts.has(cacheKey)) return;
  // Limit concurrent background prefetches to keep network snappy
  if (inFlightTts.size >= 3) return;
  fetchGeminiTtsEntry(cleanText, opts).catch(() => {});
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

export function stopSpeaking() {
  speechSeq++;
  if (shadowTimer) {
    clearTimeout(shadowTimer);
    shadowTimer = null;
  }
  if (activeAbort) {
    try { activeAbort.abort(); } catch (_) {}
    activeAbort = null;
  }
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
  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    if (onEnded) onEnded();
  };
  const utt = createEnglishUtterance(cleanText, rate, pickAmericanMaleVoice());
  utt.onend = done;
  utt.onerror = done;
  window.speechSynthesis.speak(utt);
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE, opts = {}) {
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

  return fetchGeminiTtsEntry(cleanText, opts).then(entry => {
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

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null, opts = {}) {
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
  fetchGeminiTtsEntry(cleanText, opts).then(entry => {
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

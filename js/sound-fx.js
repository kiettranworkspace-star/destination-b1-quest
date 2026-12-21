// Destination B1 Quest — Synthesized Sound FX, AI Natural Speech (Gemini TTS + Neural Fallback) & Confetti

let audioCtx = null;
// Re-calibrated Voice Volume scale (0.0 - 1.0 = 0% - 100%):
// 50% matches/exceeds the old 250% loudness, and 100% delivers full broadcast-level volume with brickwall anti-clipping.
const VOICE_GAIN_SCALE = 5.4; // 50% -> 2.7x post-compressor gain, 100% -> 5.4x
let voiceVolume = 0.5; // Default 50% (re-calibrated baseline)
let sfxVolume = 0.9;   // Default 90% UI click/correct/wrong chimes (range 0.0 - 2.0)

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
  // Auto-migrate legacy >1.0 values (old 180%/250% scale) to 50% on new 0-100% scale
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
// Natural Neural Voice Picker (Fallback when Gemini AI TTS is unavailable)
// ============================================================================
let cachedVoices = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadV = () => { cachedVoices = window.speechSynthesis.getVoices() || []; };
  loadV();
  window.speechSynthesis.addEventListener('voiceschanged', loadV);
}

// Strictly prioritize natural American/English MALE voices (avoiding female defaults like Google US English / Aria / Zira)
const NATURAL_US_MALE_VOICE_PRIORITY = [
  /andrew.*online|andrew.*natural/i,
  /brian.*online|brian.*natural/i,
  /guy.*online|guy.*natural/i,
  /christopher.*online|christopher.*natural/i,
  /eric.*online|eric.*natural|roger.*online|steffan.*online|davis.*online|tony.*online|jason.*online|brandon.*online/i,
  /alex|nathan.*enhanced|evan.*enhanced|tom.*enhanced|aaron/i,
  /microsoft\s+mark/i,
  /microsoft\s+david/i,
  /google\s+uk\s+english\s+male/i,
  /\bmale\b/i
];

const FEMALE_VOICE_RE = /\b(female|aria|ava|jenny|emma|zira|samantha|susan|hazel|catherine|victoria|karen|moira|tessa|fiona|allison|zoe|sonia|libby|maisie|michelle|ana|sarah|joanna|salli|kimberly|kendra|ivy)\b|google\s+us\s+english/i;

export function pickAmericanMaleVoice() {
  if (!('speechSynthesis' in window)) return { voice: null, isNatural: false };
  const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
  const enVoices = voices.filter(v => /^en/i.test(v.lang));
  const usVoices = enVoices.filter(v => /^en[-_]US$/i.test(v.lang));

  // Search US voices first, then all English voices, for explicit male voices
  for (const re of NATURAL_US_MALE_VOICE_PRIORITY) {
    const usMatch = usVoices.find(v => re.test(v.name) && !FEMALE_VOICE_RE.test(v.name));
    if (usMatch) return { voice: usMatch, isNatural: /online|natural|neural|premium|enhanced|google/i.test(usMatch.name) };
    const enMatch = enVoices.find(v => re.test(v.name) && !FEMALE_VOICE_RE.test(v.name));
    if (enMatch) return { voice: enMatch, isNatural: /online|natural|neural|premium|enhanced|google/i.test(enMatch.name) };
  }

  // Fallback: any non-female US/English voice
  const nonFemale = usVoices.find(v => !FEMALE_VOICE_RE.test(v.name)) || enVoices.find(v => !FEMALE_VOICE_RE.test(v.name));
  if (nonFemale) return { voice: nonFemale, isNatural: false };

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
// Gemini Native AI TTS Engine (Natural Human-like Voice across the entire app)
// ============================================================================
const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_KEY_STORAGE_LEGACY = 'dest_b1_gemini_api_key_v1';
const GEMINI_TTS_VOICE = 'Kore'; // Crisp, warm, natural American English voice with clear word stress
const GEMINI_TTS_FALLBACK_MODELS = [
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts'
];

let discoveredTtsModels = null;
let ttsDisabledUntil = 0;
let activeAudio = null;
let activeSourceNode = null;
let activeGainNode = null;
let activeAbort = null;
let speechSeq = 0;
let shadowTimer = null;
const ttsAudioCache = new Map(); // cacheKey -> objectURL (max 80 items)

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

function cachePut(key, url) {
  if (ttsAudioCache.has(key)) {
    ttsAudioCache.delete(key);
  } else if (ttsAudioCache.size >= 80) {
    const oldestKey = ttsAudioCache.keys().next().value;
    const oldUrl = ttsAudioCache.get(oldestKey);
    ttsAudioCache.delete(oldestKey);
    try { URL.revokeObjectURL(oldUrl); } catch (_) {}
  }
  ttsAudioCache.set(key, url);
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function pcm16ToWavBlob(pcmBytes, sampleRate = 24000, numChannels = 1) {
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
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // 16-bit
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  new Uint8Array(buf, 44).set(pcmBytes);

  return new Blob([buf], { type: 'audio/wav' });
}

async function resolveTtsModels(apiKey, signal) {
  if (Array.isArray(discoveredTtsModels) && discoveredTtsModels.length) return discoveredTtsModels;
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      { signal }
    );
    if (res.ok) {
      const data = await res.json();
      const ttsModels = (data?.models || [])
        .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map(m => String(m.name || '').replace(/^models\//, ''))
        .filter(name => /tts/i.test(name))
        .sort((a, b) => {
          const score = n => (/flash/i.test(n) ? 10 : 0) + (/3\./.test(n) ? 5 : /2\.5/.test(n) ? 4 : 0);
          return score(b) - score(a);
        });
      if (ttsModels.length) {
        discoveredTtsModels = ttsModels;
        return discoveredTtsModels;
      }
    }
  } catch (_) {}
  return GEMINI_TTS_FALLBACK_MODELS;
}

async function synthesizeGeminiAudioUrl(cleanText, signal) {
  const apiKey = getGeminiKeyForTts();
  if (!apiKey || Date.now() < ttsDisabledUntil) return null;

  const cacheKey = `${GEMINI_TTS_VOICE}|${cleanText}`;
  if (ttsAudioCache.has(cacheKey)) return ttsAudioCache.get(cacheKey);

  const models = await resolveTtsModels(apiKey, signal);
  const isSingleWord = /^[A-Za-z][A-Za-z'\-]{0,28}$/.test(cleanText);
  const promptText = isSingleWord
    ? `Pronounce this single English word clearly with accurate General American English stress and vowel quality (dictionary standard). Say ONLY the word:\n${cleanText}`
    : `Read the following English text naturally like a warm, clear native American English speaker in everyday conversation. Read ONLY the exact text below with natural rhythm and intonation:\n${cleanText}`;

  for (const model of models.slice(0, 2)) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9000);
      const onParentAbort = () => ctrl.abort();
      signal?.addEventListener('abort', onParentAbort, { once: true });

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
      signal?.removeEventListener('abort', onParentAbort);

      if (!res.ok) {
        if (res.status === 401 || res.status === 403 || res.status === 429) {
          // Temporarily pause AI TTS on quota/auth errors so playback stays snappy
          ttsDisabledUntil = Date.now() + 60_000;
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
      let blob;
      if (/pcm|L16/i.test(mime)) {
        const rateMatch = mime.match(/rate=(\d+)/i);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        blob = pcm16ToWavBlob(rawBytes, sampleRate, 1);
      } else {
        blob = new Blob([rawBytes], { type: mime });
      }
      const url = URL.createObjectURL(blob);
      cachePut(cacheKey, url);
      return url;
    } catch (err) {
      if (signal?.aborted) return null;
    }
  }
  return null;
}

async function playAudioUrl(url, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq) return false;
  if (voiceVolume <= 0.01) {
    onEnded?.();
    return true;
  }
  const safeRate = Math.max(0.8, Math.min(1.2, Number(rate) || ENGLISH_SPEECH_RATE));

  // Use Web Audio API GainNode + DynamicsCompressor so volume can cleanly boost up to 250%
  const ctx = getCtx();
  if (ctx) {
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      const resp = await fetch(url);
      const arrBuf = await resp.arrayBuffer();
      if (mySeq !== speechSeq) return false;
      const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
      if (mySeq !== speechSeq) return false;

      return await new Promise(resolve => {
        const src = ctx.createBufferSource();
        src.buffer = decoded;
        src.playbackRate.value = safeRate;

        // 1. Auto-normalize quiet Gemini TTS clips to a strong, consistent broadcast RMS floor
        let preBoost = 1.6;
        try {
          const ch = decoded.getChannelData(0);
          let sumSq = 0;
          const step = Math.max(1, Math.floor(ch.length / 8000));
          let count = 0;
          for (let i = 0; i < ch.length; i += step) { sumSq += ch[i] * ch[i]; count++; }
          const rms = Math.sqrt(sumSq / Math.max(1, count));
          if (rms > 0.004) {
            preBoost = Math.max(1.15, Math.min(2.8, 0.22 / rms));
          }
        } catch (_) {}

        const preGain = ctx.createGain();
        preGain.gain.setValueAtTime(preBoost, ctx.currentTime);

        // 2. Gentle vocal leveler to lift quiet syllables
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-15, ctx.currentTime);
        compressor.knee.setValueAtTime(12, ctx.currentTime);
        compressor.ratio.setValueAtTime(4, ctx.currentTime);
        compressor.attack.setValueAtTime(0.004, ctx.currentTime);
        compressor.release.setValueAtTime(0.12, ctx.currentTime);

        // 3. User-controlled makeup gain (50% = old 250%+, 100% = full loud)
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(computeVoiceGain(voiceVolume), ctx.currentTime);

        // 4. Brickwall safety limiter at -0.8 dBFS so 100% stays loud & crystal-clear with zero clipping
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
      // Fall back to standard HTML5 Audio if decodeAudioData fails
    }
  }

  return new Promise((resolve, reject) => {
    if (mySeq !== speechSeq) return resolve(false);
    const audio = new Audio(url);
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

export const ENGLISH_SPEECH_RATE = 0.97;

function createEnglishUtterance(text, rate, { voice }) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = Math.max(0.82, Math.min(1.12, Number(rate) || ENGLISH_SPEECH_RATE));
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

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE) {
  if (!text) return Promise.resolve();
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || voiceVolume <= 0) return Promise.resolve();
  stopSpeaking();
  const mySeq = speechSeq;

  const hasKey = !!getGeminiKeyForTts() && Date.now() >= ttsDisabledUntil;
  if (!hasKey) {
    return new Promise(resolve => speakBrowserFallback(cleanText, rate, resolve));
  }

  const ctrl = new AbortController();
  activeAbort = ctrl;
  return synthesizeGeminiAudioUrl(cleanText, ctrl.signal).then(url => {
    if (mySeq !== speechSeq) return;
    if (url) {
      return playAudioUrl(url, rate, mySeq).catch(() => {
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
  const safeRate = Math.max(0.82, Math.min(1.12, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.84, safeRate - 0.06);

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
      }, 2200);
    });
  };

  const hasKey = !!getGeminiKeyForTts() && Date.now() >= ttsDisabledUntil;
  if (!hasKey) {
    runBrowserShadow();
    return;
  }

  onPhase?.('✨ Đang tạo giọng AI tự nhiên...');
  const ctrl = new AbortController();
  activeAbort = ctrl;
  synthesizeGeminiAudioUrl(cleanText, ctrl.signal).then(url => {
    if (mySeq !== speechSeq) return;
    if (!url) {
      runBrowserShadow();
      return;
    }
    onPhase?.('🎧 Lần 1: Nghe giọng AI tự nhiên...');
    return playAudioUrl(url, safeRate, mySeq, () => {
      if (mySeq !== speechSeq) return;
      onPhase?.('🗣️ Đến lượt bạn nhắc lại...');
      shadowTimer = setTimeout(() => {
        shadowTimer = null;
        if (mySeq !== speechSeq) return;
        onPhase?.('🔁 Lần 2: Nghe lại chậm hơn một chút và nhại theo.');
        playAudioUrl(url, secondRate, mySeq).catch(() => {});
      }, 2200);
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

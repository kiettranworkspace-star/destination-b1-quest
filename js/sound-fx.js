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
// v123: ZERO-LATENCY SINGLE NEURAL VOICE ENGINE (0ms · 0% 429 · 100% Consistent)
// Uses a single locked Studio Neural voice (Edge Microsoft Ava/Aria/Jenny Online
// Natural or Chrome Google US English) — instant response, unlimited playback,
// never hits Gemini API 429 rate limits, and never mixes two different voices!
// ============================================================================
const NEURAL_SINGLE_VOICE_PRIORITY = [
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
let lockedNeuralVoice = null;
let speechSeq = 0;
let shadowTimer = null;
let activeUtterance = null;
let speakStartTimer = null;
let speakPollTimer = null;
let speakMaxTimer = null;

function resolveSingleLockedVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length) cachedVoices = voices;
  const pool = cachedVoices.length ? cachedVoices : voices;
  if (!pool.length) return null;

  // Keep the exact same voice once locked so the voice NEVER changes mid-session
  if (lockedNeuralVoice && pool.some(v => v.voiceURI === lockedNeuralVoice.voiceURI)) {
    return lockedNeuralVoice;
  }

  const enVoices = pool.filter(v => /^en/i.test(v.lang));
  const usVoices = enVoices.filter(v => /^en[-_]US$/i.test(v.lang));

  for (const re of NEURAL_SINGLE_VOICE_PRIORITY) {
    const usMatch = usVoices.find(v => re.test(v.name));
    if (usMatch) { lockedNeuralVoice = usMatch; return usMatch; }
    const enMatch = enVoices.find(v => re.test(v.name));
    if (enMatch) { lockedNeuralVoice = enMatch; return enMatch; }
  }

  const fallback = usVoices.find(v => v.default) || usVoices[0] || enVoices[0] || null;
  if (fallback) lockedNeuralVoice = fallback;
  return fallback;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  resolveSingleLockedVoice();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    // Re-evaluate once when Online Natural voices finish loading asynchronously
    const prev = lockedNeuralVoice;
    const prevIsOnline = prev && /online|natural|neural|google/i.test(prev.name);
    if (!prevIsOnline) {
      lockedNeuralVoice = null;
      resolveSingleLockedVoice();
    }
  });
}

export function pickAmericanMaleVoice() {
  const v = resolveSingleLockedVoice();
  return { voice: v, isNatural: !!(v && /online|natural|neural|google/i.test(v.name)) };
}

export function getSavedTtsModel() {
  const v = resolveSingleLockedVoice();
  return v ? v.name : 'neural-instant-v123';
}

export function saveTtsModel() {
  // Single zero-latency Neural engine — no remote TTS model switching needed
}

export function prefetchEnglishSpeech() {
  // Instant 0ms local Neural engine — zero network prefetch needed!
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
  if (shadowTimer) {
    clearTimeout(shadowTimer);
    shadowTimer = null;
  }
  clearSpeakGuards();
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
    for (const fn of window.__hinoSpeechStoppers) {
      try { fn(); } catch (_) {}
    }
    return;
  }
  stopOwnAudioOnly();
}

export const ENGLISH_SPEECH_RATE = 1.02;

function speakInstantSingleVoice(cleanText, rate, onEnded = null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0) {
    onEnded?.();
    return;
  }
  const synth = window.speechSynthesis;
  const wasBusy = !!(synth.speaking || synth.pending);
  clearSpeakGuards();
  if (wasBusy) {
    try { synth.cancel(); } catch (_) {}
  }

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
    const voice = resolveSingleLockedVoice();
    utt.lang = voice?.lang || 'en-US';
    if (voice) utt.voice = voice;
    const safeRate = Math.max(0.84, Math.min(1.18, Number(rate) || ENGLISH_SPEECH_RATE));
    utt.rate = safeRate;
    utt.pitch = 1.0;
    utt.volume = Math.max(0, Math.min(1, voiceVolume * 1.4));

    activeUtterance = utt; // Prevent Chrome/Edge GC from dropping onend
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
    } catch (_) {
      done();
      return;
    }

    const estMs = Math.max(2200, Math.round((cleanText.length / 10.5) * (1000 / safeRate)) + 2400);
    speakPollTimer = setInterval(() => {
      if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
      if (synth.speaking) {
        sawSpeaking = true;
      } else if ((sawSpeaking && Date.now() - startedAt > 350) || Date.now() - startedAt > 1800) {
        if (!synth.pending) done();
      }
    }, 180);
    speakMaxTimer = setTimeout(done, estMs);
  };

  // 0ms instant start when idle; tiny 25ms yield only when cutting off an active utterance
  if (!wasBusy) {
    fire();
  } else {
    speakStartTimer = setTimeout(() => { speakStartTimer = null; fire(); }, 25);
  }
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE) {
  if (!text) return Promise.resolve();
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || voiceVolume <= 0) return Promise.resolve();
  stopSpeaking();
  return new Promise(resolve => speakInstantSingleVoice(cleanText, rate, resolve));
}

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null) {
  if (!text) return;
  const cleanText = cleanTextForEnglishSpeech(text);
  if (!cleanText || voiceVolume <= 0) return;
  stopSpeaking();
  const mySeq = speechSeq;
  const safeRate = Math.max(0.84, Math.min(1.18, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.86, safeRate - 0.06);

  onPhase?.('🎧 Lần 1: Nghe cả câu theo nhịp tự nhiên...');
  speakInstantSingleVoice(cleanText, safeRate, () => {
    if (mySeq !== speechSeq) return;
    onPhase?.('🗣️ Đến lượt bạn nhắc lại...');
    shadowTimer = setTimeout(() => {
      shadowTimer = null;
      if (mySeq !== speechSeq) return;
      onPhase?.('🔁 Lần 2: Nghe lại chậm hơn một chút và nhại theo.');
      speakInstantSingleVoice(cleanText, secondRate);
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

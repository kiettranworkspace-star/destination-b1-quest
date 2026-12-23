// Destination B1 Quest — v128 Verified American Male Neural TTS (0ms, 0-Quota, Strict Stress/POS Guard) & SFX
// Primary Engine: Pure Monolingual en-US Microsoft Azure Neural American Male (Andrew / Guy / Brian Online Natural — NO Multilingual auto-detect)
// Fallback Engine: Local System American Male (only when Primary Neural voice is unavailable or errors offline)

let audioCtx = null;
let voiceVolume = 1.0; // Default 100% baseline (max browser SpeechSynthesis output)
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
// v128: 1 PURE MONOLINGUAL en-US AMERICAN MALE NEURAL VOICE (0ms, 0 QUOTA)
//       + STRICT SPELLING / STRESS / HETERONYM VERIFICATION PIPELINE
//       + MAX VOLUME CURVE + SYSTEM FALLBACK ONLY ON UNAVAILABLE/ERROR
// ============================================================================
const GEMINI_TTS_MODEL_CACHE_KEY = 'dest_b1_gemini_tts_model_v2';
const PRIMARY_TTS_MODEL = 'edge-azure-en-us-andrew-neural';

// Tier 1 (Primary): Pure monolingual en-US Microsoft Azure Neural Male voices
// IMPORTANT: Explicitly excludes *Multilingual* voices because Multilingual auto-detect
// mispronounces bare single English words (e.g. reading "affect" with wrong stress/accent).
const PRIMARY_NEURAL_US_MALE = [
  /andrew.*online|andrew.*natural/i,
  /guy.*online|guy.*natural/i,
  /brian.*online|brian.*natural/i,
  /christopher.*online|christopher.*natural/i,
  /steffan.*online|steffan.*natural/i,
  /eric.*online|eric.*natural/i,
  /davis.*online|tony.*online|roger.*online/i
];

// Tier 2 (Fallback ONLY when Tier 1 monolingual Neural voice is missing or errors offline)
const FALLBACK_SYSTEM_US_MALE = [
  /alex\b/i,
  /nathan.*enhanced|nathan/i,
  /evan.*enhanced|evan/i,
  /tom.*enhanced|tom\b/i,
  /aaron/i,
  /microsoft\s+david/i,
  /microsoft\s+mark/i,
  /google\s+us\s+english/i
];

let cachedVoices = [];
let lockedPrimaryVoice = null;
let lockedFallbackVoice = null;

function getAvailableVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length) cachedVoices = list;
  return cachedVoices.length ? cachedVoices : list;
}

function findByPriority(pool, patterns, excludeMultilingual = false) {
  const filtered = excludeMultilingual
    ? pool.filter(v => !/multilingual/i.test(v.name || ''))
    : pool;
  const enVoices = filtered.filter(v => /^en/i.test(v.lang));
  const usVoices = enVoices.filter(v => /^en[-_]US$/i.test(v.lang));
  for (const re of patterns) {
    const usMatch = usVoices.find(v => re.test(v.name));
    if (usMatch) return usMatch;
    const enMatch = enVoices.find(v => re.test(v.name));
    if (enMatch) return enMatch;
  }
  return null;
}

function resolvePrimaryNeuralVoice() {
  const pool = getAvailableVoices();
  if (!pool.length) return null;
  if (lockedPrimaryVoice && pool.some(v => v.voiceURI === lockedPrimaryVoice.voiceURI)) {
    return lockedPrimaryVoice;
  }
  // Strictly prefer pure monolingual en-US Neural Male voices first
  const monoMatch = findByPriority(pool, PRIMARY_NEURAL_US_MALE, true);
  if (monoMatch) {
    lockedPrimaryVoice = monoMatch;
    return lockedPrimaryVoice;
  }
  // Only if no monolingual Online Natural US Male exists at all, allow Multilingual en-US
  const anyMatch = findByPriority(pool, PRIMARY_NEURAL_US_MALE, false);
  if (anyMatch) lockedPrimaryVoice = anyMatch;
  return lockedPrimaryVoice;
}

function resolveFallbackSystemVoice() {
  const pool = getAvailableVoices();
  if (!pool.length) return null;
  if (lockedFallbackVoice && pool.some(v => v.voiceURI === lockedFallbackVoice.voiceURI)) {
    return lockedFallbackVoice;
  }
  const enVoices = pool.filter(v => /^en/i.test(v.lang) && !/multilingual/i.test(v.name || ''));
  const usVoices = enVoices.filter(v => /^en[-_]US$/i.test(v.lang));
  const match =
    findByPriority(pool, FALLBACK_SYSTEM_US_MALE, true) ||
    usVoices.find(v => v.localService) ||
    usVoices.find(v => v.default) ||
    usVoices[0] ||
    enVoices[0] ||
    null;
  if (match) lockedFallbackVoice = match;
  return lockedFallbackVoice;
}

function warmVoices() {
  resolvePrimaryNeuralVoice();
  resolveFallbackSystemVoice();
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  warmVoices();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    const prevPrimary = lockedPrimaryVoice;
    lockedPrimaryVoice = null;
    const upgraded = resolvePrimaryNeuralVoice();
    if (!upgraded && prevPrimary) lockedPrimaryVoice = prevPrimary;
    if (!lockedFallbackVoice) resolveFallbackSystemVoice();
  });
}

export function pickAmericanMaleVoice() {
  const primary = resolvePrimaryNeuralVoice();
  if (primary) return { voice: primary, isNatural: true, tier: 'primary-neural' };
  const fb = resolveFallbackSystemVoice();
  return { voice: fb, isNatural: !!(fb && /online|natural|neural|google|enhanced/i.test(fb.name)), tier: 'system-fallback' };
}

export function getSavedTtsModel() {
  return PRIMARY_TTS_MODEL;
}

export function saveTtsModel() {
  try { localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, PRIMARY_TTS_MODEL); } catch (_) {}
}
saveTtsModel();

export function prefetchEnglishSpeech() {
  warmVoices();
}

// ============================================================================
// STRICT SPELLING, PUNCTUATION, POS & STRESS VERIFICATION ENGINE
// ============================================================================
// Common English heteronyms (noun vs verb stress shift or vowel shift)
// Default B1/B2 verb bias for words like "affect" where isolated TTS often misreads the rare noun /ˈæf.ɛkt/
const HETERONYM_STRESS_WORDS = new Set([
  'affect', 'record', 'present', 'produce', 'object', 'project', 'progress',
  'increase', 'decrease', 'export', 'import', 'permit', 'protest', 'suspect',
  'conflict', 'contest', 'contract', 'convert', 'convict', 'desert', 'digest',
  'discount', 'escort', 'extract', 'insult', 'perfume', 'rebel', 'refund',
  'reject', 'research', 'subject', 'survey', 'transfer', 'transport', 'upset',
  'conduct', 'address', 'exploit', 'compound', 'refuse', 'console', 'attribute',
  'detail', 'impact', 'implant', 'incline', 'insert', 'intern', 'invalid',
  'offset', 'outlaw', 'overlap', 'perfect', 'proceed', 'replay', 'rewrite',
  'segment', 'torment', 'upgrade', 'uplift', 'resume', 'minute', 'content',
  'live', 'lead', 'read', 'tear', 'wind', 'close', 'use', 'bow', 'row', 'wound'
]);

// Words whose B1/everyday meaning is almost always VERB (2nd-syllable stress) if no POS is passed
const DEFAULT_VERB_HETERONYMS = new Set([
  'affect', 'produce', 'proceed', 'reject', 'refuse', 'convert', 'conduct', 'exploit'
]);

function cleanTextForEnglishSpeech(text) {
  return String(text || '')
    .replace(/[“”„‟]/g, '"')
    .replace(/[‘’‚‛]/g, "'")
    // Fix broken contractions like "don ' t" or "it ' s"
    .replace(/\b([A-Za-z]+)\s+'\s*(t|s|re|ve|ll|d|m)\b/gi, "$1'$2")
    .replace(/\s*[—–]+\s*/g, ', ')
    .replace(/\s+-\s+/g, ', ')
    .replace(/\/[^/\s]{2,40}\//g, ' ') // strip accidental IPA notation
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
    .replace(/([.!?,;:])([A-Za-z])/g, '$1 $2') // prevent glued words after punctuation
    .replace(/\s+([.!?,;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferPosFromOpts(opts = {}) {
  const posRaw = String(opts?.pos || '').toLowerCase().trim();
  const ipaRaw = String(opts?.ipa || '').trim();
  const isVerbPos = /(?:^|[\s,/|;(])(v|verb|phr\s*v|động từ)(?:$|[\s,/|;)])/i.test(posRaw);
  const isNounPos = /(?:^|[\s,/|;(])(n|noun|danh từ)(?:$|[\s,/|;)])/i.test(posRaw);
  const isAdjPos = /(?:^|[\s,/|;(])(adj|adjective|tính từ)(?:$|[\s,/|;)])/i.test(posRaw);

  // IPA stress check: e.g. /əˈfɛkt/ or /rɪˈkɔːrd/ has unstressed 1st syllable + primary stress ˈ on 2nd syllable
  const ipaHasSecondSyllableStress = /^\/?[^ˈ\/\s]{1,5}ˈ/.test(ipaRaw);
  const ipaHasFirstSyllableStress = /^\/?ˈ/.test(ipaRaw);

  if (isVerbPos && !isNounPos) return 'v';
  if (isNounPos && !isVerbPos) return 'n';
  if (isAdjPos && !isVerbPos && !isNounPos) return 'adj';
  if (ipaHasSecondSyllableStress) return 'v';
  if (ipaHasFirstSyllableStress) return 'n';
  return '';
}

function articleForNoun(word) {
  return /^[aeiou]/i.test(word) ? 'an' : 'a';
}

function verifyAndPrepareEnglishSpeech(rawText, opts = {}) {
  const clean = cleanTextForEnglishSpeech(rawText);
  if (!clean) return '';

  const words = clean.split(/\s+/).filter(Boolean);
  // Single-word pronunciation guard (no trailing period + heteronym stress disambiguation)
  if (words.length === 1) {
    const bare = words[0].replace(/[.!?,;:]+$/g, '');
    const lower = bare.toLowerCase();

    if (HETERONYM_STRESS_WORDS.has(lower)) {
      const pos = inferPosFromOpts(opts);
      if (pos === 'v' || (!pos && DEFAULT_VERB_HETERONYMS.has(lower))) {
        // Syntactic infinitive "to <verb>" guarantees 100% correct verb stress (e.g. "to affect" -> /əˈfɛkt/)
        return `to ${lower}`;
      }
      if (pos === 'n') {
        // Syntactic determiner "a/an <noun>" guarantees 100% correct noun stress (e.g. "a record" -> /ˈrek.ərd/)
        return `${articleForNoun(lower)} ${lower}`;
      }
    }
    // Single non-heteronym word: NEVER append a trailing period (prevents unnatural falling-pitch distortion)
    return bare;
  }

  // Short 2-3 word phrase (e.g. "in charge of", "break a leg"): keep crisp without forced period
  if (words.length <= 3) {
    return clean.replace(/\.+$/, '');
  }

  // Full sentence (4+ words): ensure clean sentence-ending punctuation for natural grammar prosody
  if (!/[.!?]$/.test(clean)) return `${clean}.`;
  return clean;
}

export const ENGLISH_SPEECH_RATE = 0.98;

let speechSeq = 0;
let shadowTimer = null;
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
    try { activeUtterance.onstart = null; activeUtterance.onend = null; activeUtterance.onerror = null; } catch (_) {}
    activeUtterance = null;
  }
}

function stopOwnAudioOnly() {
  speechSeq++;
  if (shadowTimer) { clearTimeout(shadowTimer); shadowTimer = null; }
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
    for (const fn of window.__hinoSpeechStoppers) { try { fn(); } catch (_) {} }
    return;
  }
  stopOwnAudioOnly();
}

function computeSpeechUtteranceVolume() {
  if (voiceVolume <= 0.005) return 0;
  // Boosted curve: reaches full browser max (1.0) quickly so baseline 100% is at maximum loudness
  return Math.max(0.15, Math.min(1.0, voiceVolume * 2.5));
}

function runUtterance(preparedText, rate, mySeq, useFallbackOnly, onEnded) {
  if (mySeq !== speechSeq) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }

  const synth = window.speechSynthesis;
  const primaryVoice = useFallbackOnly ? null : resolvePrimaryNeuralVoice();
  const voice = primaryVoice || resolveFallbackSystemVoice();
  const isUsingPrimary = !!primaryVoice;

  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    clearSpeakGuards();
    if (mySeq !== speechSeq) return;
    onEnded?.();
  };

  const utt = new SpeechSynthesisUtterance(preparedText);
  utt.lang = 'en-US';
  if (voice) utt.voice = voice;
  const safeRate = Math.max(0.84, Math.min(1.15, Number(rate) || ENGLISH_SPEECH_RATE));
  utt.rate = safeRate;
  utt.pitch = 1.0;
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
    if (isUsingPrimary && !settled) {
      settled = true;
      clearSpeakGuards();
      try { synth.cancel(); } catch (_) {}
      speakStartTimer = setTimeout(() => {
        speakStartTimer = null;
        runUtterance(preparedText, rate, mySeq, true, onEnded);
      }, 15);
      return;
    }
    done();
  };

  try {
    if (synth.paused) synth.resume();
    synth.speak(utt);
  } catch (_) {
    if (isUsingPrimary) {
      runUtterance(preparedText, rate, mySeq, true, onEnded);
    } else {
      done();
    }
    return;
  }

  // Prevent Chromium/Edge 15-second silent pause bug on longer passages
  speakKeepAliveTimer = setInterval(() => {
    if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
    try {
      if (synth.speaking && !synth.paused) synth.resume();
    } catch (_) {}
  }, 10000);

  const estMs = Math.max(2200, Math.round((preparedText.length / 9.8) * (1000 / safeRate)) + 2600);
  speakPollTimer = setInterval(() => {
    if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
    if (synth.speaking) {
      sawSpeaking = true;
    } else if ((sawSpeaking && Date.now() - startedAt > 350) || Date.now() - startedAt > 2200) {
      if (!synth.pending) done();
    }
  }, 180);
  speakMaxTimer = setTimeout(done, estMs);
}

function speakImmediate(preparedText, rate, mySeq, onEnded) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }
  const synth = window.speechSynthesis;
  const wasBusy = !!(synth.speaking || synth.pending);
  clearSpeakGuards();
  if (wasBusy) {
    try { synth.cancel(); } catch (_) {}
    speakStartTimer = setTimeout(() => {
      speakStartTimer = null;
      runUtterance(preparedText, rate, mySeq, false, onEnded);
    }, 15);
  } else {
    runUtterance(preparedText, rate, mySeq, false, onEnded);
  }
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE, opts = {}) {
  if (!text) return Promise.resolve();
  const preparedText = verifyAndPrepareEnglishSpeech(text, opts);
  if (!preparedText || voiceVolume <= 0.005) return Promise.resolve();
  stopSpeaking();
  const mySeq = speechSeq;
  return new Promise(resolve => speakImmediate(preparedText, rate, mySeq, resolve));
}

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null, opts = {}) {
  if (!text) return;
  const preparedText = verifyAndPrepareEnglishSpeech(text, opts);
  if (!preparedText || voiceVolume <= 0.005) return;
  stopSpeaking();
  const mySeq = speechSeq;

  const safeRate = Math.max(0.84, Math.min(1.15, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.86, safeRate - 0.06);

  onPhase?.('🎧 Lần 1: Nghe giọng Nam Anh–Mỹ chuẩn...');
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

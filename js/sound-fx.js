// Destination B1 Quest — Synthesized Sound FX, Speech Pronunciation & Confetti

let audioCtx = null;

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
    // Bright Duolingo-like two-note rising chime (C5 -> E5)
    playTone(ctx, 523.25, now, 0.11, 'triangle', 0.14);
    playTone(ctx, 659.25, now + 0.08, 0.22, 'triangle', 0.16);
  } else if (type === 'wrong') {
    // Gentle soft low double buzz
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
    // Joyful ascending arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      playTone(ctx, freq, now + i * 0.085, 0.24, 'triangle', 0.15);
    });
  }
}

function playTone(ctx, freq, startTime, duration, wave, gainVal) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

// Pre-load available voices (especially needed on Chrome/Edge)
let cachedVoices = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadV = () => { cachedVoices = window.speechSynthesis.getVoices() || []; };
  loadV();
  window.speechSynthesis.onvoiceschanged = loadV;
}

const US_MALE_PRIORITY = [
  /brian.*online|brian.*natural/i,
  /christopher.*online|christopher.*natural/i,
  /andrew.*online|andrew.*natural/i,
  /guy.*online|guy.*natural/i,
  /steffan.*online|eric.*online|davis.*online|roger.*online|tony.*online/i,
  /\b(brian|christopher|andrew|guy|steffan|eric|davis|roger|tony|brandon|jason|jacob)\b/i,
  /microsoft\s+david/i,
  /microsoft\s+mark/i,
  /\b(alex|aaron|evan|nathan|tom|reed|fred)\b/i,
  /\bmale\b/i
];

const FEMALE_NAME_RE = /\b(zira|jenny|aria|michelle|ana|ava|emma|samantha|victoria|sara|amber|ashley|cora|elizabeth|jane|monica|nancy|kate|linda|susan|heather|allison|nicky|kathy|vicki|female)\b/i;

export function pickAmericanMaleVoice() {
  if (!('speechSynthesis' in window)) return { voice: null, isConfirmedMale: false };
  const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
  const usVoices = voices.filter(v => /^en[-_]US$/i.test(v.lang));
  const pool = usVoices.length ? usVoices : voices.filter(v => /^en/i.test(v.lang) && !/GB|UK|AU|IN|IE|ZA/i.test(v.lang));

  // 1. Try explicit deep natural American Male voice names in priority order
  for (const re of US_MALE_PRIORITY) {
    const match = pool.find(v => re.test(v.name) && !FEMALE_NAME_RE.test(v.name));
    if (match) return { voice: match, isConfirmedMale: true };
  }
  // 2. Any non-female en-US voice
  const nonFemale = pool.find(v => !FEMALE_NAME_RE.test(v.name));
  if (nonFemale) return { voice: nonFemale, isConfirmedMale: false };
  // 3. Fallback to first en-US voice
  return { voice: pool[0] || null, isConfirmedMale: false };
}

function cleanTextForEnglishSpeech(text) {
  return String(text || '')
    .replace(/\b(sb)\b/gi, 'somebody')
    .replace(/\b(sth)\b/gi, 'something')
    .replace(/\be\.g\./gi, 'for example')
    .replace(/\s*=\s*/g, ', or ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\[.*?\]/g, 'something')
    .replace(/[•▸✓✗✨🔥⚡🍊🎙️🔊🔁]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

let shadowTimer = null;

export function stopSpeaking() {
  if (shadowTimer) {
    clearTimeout(shadowTimer);
    shadowTimer = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
}

export function speakEnglish(text, rate = 0.92) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    stopSpeaking();
    const cleanText = cleanTextForEnglishSpeech(text);
    if (!cleanText) return;

    const { voice, isConfirmedMale } = pickAmericanMaleVoice();
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'en-US';
    utter.rate = Number(rate) || 0.92;
    // Deeper, warmer resonant American male baritone tone
    utter.pitch = isConfirmedMale ? 0.84 : 0.72;
    utter.volume = 1.0;
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  } catch (_) {
    // Speech synthesis unavailable
  }
}

export function speakShadowing(text, baseRate = 0.92, onPhase = null) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    stopSpeaking();
    const cleanText = cleanTextForEnglishSpeech(text);
    if (!cleanText) return;

    const { voice, isConfirmedMale } = pickAmericanMaleVoice();
    const makeUtter = r => {
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = 'en-US';
      u.rate = r;
      u.pitch = isConfirmedMale ? 0.84 : 0.72;
      u.volume = 1.0;
      if (voice) u.voice = voice;
      return u;
    };

    const u1 = makeUtter(Number(baseRate) || 0.92);
    onPhase?.('🎧 Lần 1: Nghe giọng Nam Anh-Mỹ chuẩn...');
    u1.onend = () => {
      onPhase?.('🗣️ Đến lượt bạn Shadowing nhắc lại to rõ...');
      shadowTimer = setTimeout(() => {
        const u2 = makeUtter(Math.max(0.72, (Number(baseRate) || 0.92) - 0.14));
        onPhase?.('🔁 Lần 2 (chậm hơn): Nhại theo cùng nhịp!');
        window.speechSynthesis.speak(u2);
      }, 2200);
    };
    window.speechSynthesis.speak(u1);
  } catch (_) {}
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
    piece.style.height = `${7 + Math.random() * 10}px`;
    piece.style.borderRadius = i % 3 === 0 ? '50%' : '3px';
    container.appendChild(piece);
  }

  setTimeout(() => container.remove(), 2600);
}

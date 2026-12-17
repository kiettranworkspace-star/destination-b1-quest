// Destination B1 Quest — Living World Companion (Peeking Bino Owl) + Ambient Decor + Daily Quests & Collectible Stickers

import { playSound, speakEnglish, launchConfetti } from './sound-fx.js?v=20261216b';

export const COLLECTIBLE_STICKERS = [
  { id: 'st-owl', icon: '🍊', name: 'Capybara Chăm Chỉ', desc: 'Mở rương ngày đầu tiên' },
  { id: 'st-flame', icon: '🔥', name: 'Ngọn Lửa Bất Diệt', desc: 'Giữ nhịp học đều đặn' },
  { id: 'st-rocket', icon: '🚀', name: 'Phi Hành Gia B1', desc: 'Vừa học vừa chơi cực sung' },
  { id: 'st-mic', icon: '🎙️', name: 'Giọng Mỹ Tự Tin', desc: 'Chinh phục phản xạ nói' },
  { id: 'st-gem', icon: '💎', name: 'Thợ Săn Từ Vựng', desc: 'Tích lũy kho từ cá nhân' },
  { id: 'st-crown', icon: '👑', name: 'Vua Thành Ngữ', desc: 'Hiểu tiếng Anh như người bản xứ' },
  { id: 'st-bolt', icon: '⚡', name: 'Tia Chớp Ngữ Pháp', desc: 'Bứt tốc mục tiêu XP ngày' },
  { id: 'st-rainbow', icon: '🌈', name: 'Huyền Thoại Kiên Trì', desc: 'Không bỏ cuộc dù chỉ 1 ngày' }
];

const BINO_CHATS = [
  'Chill như Capybara thôi — mỗi ngày 15 phút là giỏi tiếng Anh lúc nào không hay! 🍊✨',
  'Mẹo nhỏ: Mở 1 ván Bắn Thiên Thạch để ôn từ mới cực nhanh 🚀',
  'Chạm vào Capy bất cứ lúc nào cần tiếp lửa nha! 🤎🍊',
  'Mỗi ngày 1 chút, 3 tháng sau bạn sẽ bất ngờ với chính mình! 💪',
  'Thử bắt 1 từ mới bất kỳ — AI tự điền đủ 5 mục trong 2 giây luôn!',
  'Đừng quên hoàn thành 3 Nhiệm vụ ngày để mở Rương Kho Báu nhé! 🎁',
  'Đọc to theo giọng Nam Anh-Mỹ 3 lần, miệng sẽ quen phản xạ tự nhiên! 🎙️',
  'Bí quyết nhớ lâu: Lật thẻ + chơi 1 ván Rắn Săn Từ trước khi ngủ! 🐍'
];

const BINO_CHEERS = [
  'Đỉnh quá bạn ơi! 🍊⚡',
  'Chuẩn không cần chỉnh! 🎉',
  'Cháy quá! Chill mà chất 🔥',
  'Capybara HiNo tự hào về bạn! 🤎🍊',
  'Lên trình thấy rõ luôn! 🚀'
];

let hideBubbleTimer = null;
let wanderTimer = null;
let isBinoHovered = false;
let isBinoTucked = false;
let currentCornerIdx = 0;

const CORNERS = ['pos-br', 'pos-bl', 'pos-rm', 'pos-lm'];

function buildCornerCapySvg(poseIdx = 0) {
  // Exact 1:1 art style from the user's Capybara set:
  // Chunky #111 black marker outline, #C5A482 warm tan fur, #9F7F60 snout patch,
  // horizontal dash eyes (- -), vertical I-shaped nose, cheek dots, and yellow tangerine on head!
  const propByPose = [
    // Pose 0: Classic Chill Tangerine Capy
    `
      <circle cx="62" cy="22" r="9.5" fill="#FFCC4D" stroke="#111111" stroke-width="4.5"/>
      <path d="M62 12c2.5-5 8-5 9.5-1.5-2.8 2.5-6.5 3-9.5 1.5z" fill="#4ADE80" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
    `,
    // Pose 1: Studying Hard with Pencil & Focus Mark
    `
      <circle cx="62" cy="22" r="9.5" fill="#FFCC4D" stroke="#111111" stroke-width="4.5"/>
      <path d="M62 12c2.5-5 8-5 9.5-1.5-2.8 2.5-6.5 3-9.5 1.5z" fill="#4ADE80" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
      <!-- Focus anger/effort mark -->
      <path d="M98 18c2 4 6 4 8 0M98 30c2-4 6-4 8 0M94 22c4 2 4 6 0 8M110 22c-4 2-4 6 0 8" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <!-- Little yellow pencil -->
      <g transform="rotate(-18 24 88)">
        <rect x="18" y="68" width="9" height="32" rx="2" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
        <rect x="18" y="64" width="9" height="6" rx="1.5" fill="#FB7185" stroke="#111111" stroke-width="3"/>
        <polygon points="18,100 27,100 22.5,108" fill="#FEF3C7" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
      </g>
    `,
    // Pose 2: Cool Boss Sunglasses Capy
    `
      <circle cx="62" cy="22" r="9.5" fill="#FFCC4D" stroke="#111111" stroke-width="4.5"/>
      <path d="M62 12c2.5-5 8-5 9.5-1.5-2.8 2.5-6.5 3-9.5 1.5z" fill="#4ADE80" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
      <rect x="33" y="51" width="21" height="12" rx="4" fill="#111111"/>
      <rect x="70" y="51" width="21" height="12" rx="4" fill="#111111"/>
      <line x1="54" y1="56" x2="70" y2="56" stroke="#111111" stroke-width="4"/>
      <line x1="37" y1="55" x2="43" y2="55" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <line x1="74" y1="55" x2="80" y2="55" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
    `,
    // Pose 3: Camera Capy snapping a pic of you studying!
    `
      <circle cx="62" cy="22" r="9.5" fill="#FFCC4D" stroke="#111111" stroke-width="4.5"/>
      <path d="M62 12c2.5-5 8-5 9.5-1.5-2.8 2.5-6.5 3-9.5 1.5z" fill="#4ADE80" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
      <g>
        <rect x="14" y="76" width="44" height="30" rx="7" fill="#52525B" stroke="#111111" stroke-width="4"/>
        <rect x="18" y="78" width="36" height="5" fill="#F8FAFC"/>
        <circle cx="36" cy="92" r="9.5" fill="#3F3F46" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="22" cy="92" r="2.2" fill="#FFFFFF"/>
        <path class="char-sparkle" d="M12 64l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#FACC15"/>
      </g>
    `
  ];

  return `
    <svg class="peeking-bino-svg" viewBox="0 0 124 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Tiny Round Ears (chunky black outline) -->
      <circle cx="33" cy="40" r="8" fill="#C5A482" stroke="#111111" stroke-width="5"/>
      <circle cx="34" cy="41" r="2.8" fill="#111111"/>
      <circle cx="91" cy="40" r="8" fill="#C5A482" stroke="#111111" stroke-width="5"/>
      <circle cx="90" cy="41" r="2.8" fill="#111111"/>
      <!-- Chubby Head & Peeking Body -->
      <path d="M22 116c0-25 3-44 10-57 6-12 16-24 30-24s24 12 30 24c7 13 10 32 10 57H22z" fill="#C5A482" stroke="#111111" stroke-width="5.2" stroke-linejoin="round"/>
      <!-- Snout Patch -->
      <rect x="47" y="51" width="30" height="34" rx="11" fill="#9F7F60"/>
      <!-- Horizontal Dash Eyes (- -) -->
      <g class="char-eyes">
        <line x1="39" y1="57" x2="46" y2="57" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="78" y1="57" x2="85" y2="57" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <!-- Iconic Vertical 'I' Nose & Tiny Mouth -->
      <path d="M56 57h12M62 57v20M57 79c2-2 3.5-2 5-2s3 0 5 2" stroke="#111111" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Two Tiny Cheek Whiskers -->
      <line x1="16" y1="67" x2="21" y2="66" stroke="#111111" stroke-width="4" stroke-linecap="round"/>
      <line x1="17" y1="74" x2="22" y2="73" stroke="#111111" stroke-width="4" stroke-linecap="round"/>
      <!-- Little Paw -->
      <ellipse cx="78" cy="100" rx="11" ry="7.5" fill="#B59270" stroke="#111111" stroke-width="4.2"/>
      ${propByPose[poseIdx % propByPose.length]}
    </svg>
  `;
}

function scheduleNextCornerHop(dock, stayMs = 6800) {
  if (wanderTimer) clearTimeout(wanderTimer);
  wanderTimer = setTimeout(() => {
    if (!dock || isBinoTucked) return;
    const bubble = dock.querySelector('#peeking-bino-bubble');
    const bubbleVisible = bubble && !bubble.classList.contains('hidden');
    if (isBinoHovered || bubbleVisible) {
      // Wait gently until user finishes hovering/reading bubble
      scheduleNextCornerHop(dock, 3200);
      return;
    }

    // 1. Duck back into the current edge
    dock.classList.add('is-hiding');

    // 2. While hidden, switch to the next corner & pop head back out!
    wanderTimer = setTimeout(() => {
      if (!dock || isBinoTucked) return;
      dock.classList.remove(...CORNERS);
      currentCornerIdx = (currentCornerIdx + 1) % CORNERS.length;
      dock.classList.add(CORNERS[currentCornerIdx]);
      const btn = dock.querySelector('#peeking-bino-btn');
      if (btn) btn.innerHTML = buildCornerCapySvg(currentCornerIdx);

      // Brief pause behind the new edge before peeking out
      wanderTimer = setTimeout(() => {
        if (!dock || isBinoTucked) return;
        dock.classList.remove('is-hiding');
        scheduleNextCornerHop(dock, 6500 + Math.floor(Math.random() * 2500));
      }, 900);
    }, 620);
  }, stayMs);
}

export function mountLivingWorld({ isSoundEnabled }) {
  // 1. Liquid Glass ultra-frosted ambient background (strictly non-interactive, z-index 0)
  if (!document.getElementById('ambient-living-bg')) {
    const bg = document.createElement('div');
    bg.id = 'ambient-living-bg';
    bg.className = 'ambient-living-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = `
      <span class="liquid-blob blob-1"></span>
      <span class="liquid-blob blob-2"></span>
      <span class="liquid-blob blob-3"></span>
      <span class="liquid-blob blob-4"></span>
      <div class="liquid-glass-veil"></div>
    `;
    document.body.prepend(bg);
  }

  // 2. Bigger Peeking Bino Companion hopping smoothly across corners
  if (!document.getElementById('peeking-bino-dock')) {
    const dock = document.createElement('div');
    dock.id = 'peeking-bino-dock';
    dock.className = `peeking-bino-dock ${CORNERS[0]} is-hiding`;
    dock.innerHTML = `
      <div id="peeking-bino-bubble" class="peeking-bino-bubble hidden"></div>
      <div class="peeking-bino-wrap">
        <button type="button" id="peeking-bino-toggle" class="peeking-bino-mini-btn" title="Thu gọn / Hiện Bino">🙈</button>
        <button type="button" id="peeking-bino-btn" class="peeking-bino-btn" title="Chạm vào Capybara để nhận động lực!">
          ${buildCornerCapySvg(0)}
        </button>
      </div>
    `;
    document.body.appendChild(dock);

    let chatIdx = Math.floor(Math.random() * BINO_CHATS.length);
    const binoBtn = dock.querySelector('#peeking-bino-btn');
    const toggleBtn = dock.querySelector('#peeking-bino-toggle');

    dock.addEventListener('mouseenter', () => { isBinoHovered = true; });
    dock.addEventListener('mouseleave', () => { isBinoHovered = false; });

    binoBtn?.addEventListener('click', () => {
      isBinoTucked = false;
      dock.classList.remove('is-tucked', 'is-hiding');
      if (toggleBtn) toggleBtn.textContent = '🙈';
      binoBtn.classList.remove('bino-hop');
      void binoBtn.offsetWidth;
      binoBtn.classList.add('bino-hop');
      playSound('click', isSoundEnabled());
      showBinoSpeech(BINO_CHATS[chatIdx % BINO_CHATS.length], 4500);
      chatIdx++;
      scheduleNextCornerHop(dock, 7500);
    });

    toggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      isBinoTucked = dock.classList.toggle('is-tucked');
      toggleBtn.textContent = isBinoTucked ? '🍊' : '🙈';
      if (isBinoTucked) {
        hideBinoSpeech();
        if (wanderTimer) clearTimeout(wanderTimer);
      } else {
        dock.classList.remove('is-hiding');
        scheduleNextCornerHop(dock, 6500);
      }
    });

    // Peek out smoothly 1.2s after load with a friendly greeting, then begin corner-hopping
    setTimeout(() => {
      if (isBinoTucked) return;
      dock.classList.remove('is-hiding');
      const hour = new Date().getHours();
      const greet = hour < 11
        ? 'Chào buổi sáng! ☀️ Chill cùng Capybara 5 phút lấy đà nhé 🍊'
        : hour < 14
          ? 'Nghỉ trưa nhẹ nhàng lật vài thẻ từ cùng Capy nhé! 🌤️🍊'
          : hour < 18
            ? 'Buổi chiều năng lượng! Chạm vào Capy nếu cần tiếp lửa nhé 🔥'
            : 'Buổi tối thật chill! Giữ chuỗi Streak cùng Capybara nha 🌙✨';
      showBinoSpeech(greet, 4600);
      scheduleNextCornerHop(dock, 7200);
    }, 1200);
  }
}

export function showBinoSpeech(text, durationMs = 4200) {
  const dock = document.getElementById('peeking-bino-dock');
  const bubble = document.getElementById('peeking-bino-bubble');
  if (!dock || !bubble || dock.classList.contains('is-tucked')) return;

  bubble.textContent = text;
  bubble.classList.remove('hidden', 'bubble-pop');
  void bubble.offsetWidth;
  bubble.classList.add('bubble-pop');

  if (hideBubbleTimer) clearTimeout(hideBubbleTimer);
  hideBubbleTimer = setTimeout(() => {
    bubble.classList.add('hidden');
  }, durationMs);
}

export function hideBinoSpeech() {
  const bubble = document.getElementById('peeking-bino-bubble');
  if (bubble) bubble.classList.add('hidden');
}

export function cheerBino(customText = '') {
  const dock = document.getElementById('peeking-bino-dock');
  const binoBtn = document.getElementById('peeking-bino-btn');
  if (!dock || dock.classList.contains('is-tucked')) return;
  dock.classList.remove('is-hiding');
  if (binoBtn) {
    binoBtn.classList.remove('bino-hop');
    void binoBtn.offsetWidth;
    binoBtn.classList.add('bino-hop');
  }
  const msg = customText || BINO_CHEERS[Math.floor(Math.random() * BINO_CHEERS.length)];
  showBinoSpeech(msg, 3200);
  scheduleNextCornerHop(dock, 6500);
}

export function celebrateChestUnlock(sticker, isSoundEnabled) {
  playSound('levelup', isSoundEnabled);
  launchConfetti();
  cheerBino(`🎁 Mở rương thành công! Nhận huy hiệu ${sticker.icon} ${sticker.name} (+50 XP)!`);
}


/* ============================================================================
   Passive Margin 5-Vocab Cards (Fair 10-Shuffle Coverage in Empty Side Margins)
   Shown ONLY on wide screens (>= 1380px) so it NEVER covers main study content!
   ============================================================================ */
let marginFairState = { seenIds: [], cycleShuffles: 0 };
let marginHidden = false;
let marginGetters = null;

function shuffleLocal(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function pick5FairMarginWords(pool) {
  if (!pool || !pool.length) return [];
  const validIds = new Set(pool.map(v => v.id));
  let seenSet = new Set((marginFairState.seenIds || []).filter(id => validIds.has(id)));
  let cycleShuffles = marginFairState.cycleShuffles || 0;

  let unseen = pool.filter(v => !seenSet.has(v.id));
  if (unseen.length === 0 || cycleShuffles >= 10) {
    seenSet = new Set();
    cycleShuffles = 0;
    unseen = [...pool];
  }

  // Same fair-coverage rule as Mini-Game: unseen-first, 100% coverage within <= 10 shuffles (5 cards visible at once)
  const shufflesLeft = Math.max(1, 10 - cycleShuffles);
  const count = Math.min(5, pool.length);
  const pickedUnseen = shuffleLocal(unseen).slice(0, Math.min(unseen.length, count));
  const pickedIds = new Set(pickedUnseen.map(v => v.id));
  const rem = count - pickedUnseen.length;
  const filler = rem > 0 ? shuffleLocal(pool.filter(v => !pickedIds.has(v.id))).slice(0, rem) : [];
  const final5 = shuffleLocal([...pickedUnseen, ...filler]);

  // Also ensure if pool > 50, extra unseen advance proportionally so coverage stays fast
  final5.forEach(v => seenSet.add(v.id));
  cycleShuffles += 1;
  marginFairState = { seenIds: [...seenSet], cycleShuffles };
  return final5;
}

function escapeMarginHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function initMarginVocabRail(getters) {
  marginGetters = getters;
  if (!document.getElementById('margin-vocab-left')) {
    const leftRail = document.createElement('aside');
    leftRail.id = 'margin-vocab-left';
    leftRail.className = 'margin-vocab-rail rail-left';
    leftRail.setAttribute('aria-label', 'Từ vựng lướt nhớ bên trái');
    document.body.appendChild(leftRail);

    const rightRail = document.createElement('aside');
    rightRail.id = 'margin-vocab-right';
    rightRail.className = 'margin-vocab-rail rail-right';
    rightRail.setAttribute('aria-label', 'Từ vựng lướt nhớ bên phải');
    document.body.appendChild(rightRail);

    document.addEventListener('click', e => {
      const card = e.target.closest('[data-margin-speak]');
      if (card && marginGetters) {
        speakEnglish(card.dataset.marginSpeak, marginGetters.getSpeechRate());
        card.classList.remove('margin-pop');
        void card.offsetWidth;
        card.classList.add('margin-pop');
        return;
      }
      if (e.target.closest('#margin-shuffle-btn')) {
        playSound('click', marginGetters?.isSoundEnabled?.());
        refreshMarginVocabCards(true);
        return;
      }
      if (e.target.closest('#margin-toggle-btn')) {
        marginHidden = !marginHidden;
        refreshMarginVocabCards(false);
      }
    });
  }
  refreshMarginVocabCards(true);
}

function syncMarginRailTop() {
  const leftRail = document.getElementById('margin-vocab-left');
  const rightRail = document.getElementById('margin-vocab-right');
  const header = document.getElementById('hino-unified-header');
  if (!leftRail || !rightRail || !header) return;
  const headerBottom = header.getBoundingClientRect().bottom;
  const safeTop = Math.max(Math.round(headerBottom) + 14, 18);
  leftRail.style.top = `${safeTop}px`;
  rightRail.style.top = `${safeTop + 14}px`;
}

let marginPosBound = false;

export function refreshMarginVocabCards(pickNew = true) {
  const leftRail = document.getElementById('margin-vocab-left');
  const rightRail = document.getElementById('margin-vocab-right');
  if (!leftRail || !rightRail || !marginGetters) return;

  if (!marginPosBound) {
    marginPosBound = true;
    window.addEventListener('scroll', syncMarginRailTop, { passive: true });
    window.addEventListener('resize', syncMarginRailTop, { passive: true });
  }
  syncMarginRailTop();

  const activeTab = marginGetters.getActiveTab();
  // Show during study/exercise/comm/path/idioms/errors; hide on flashcards & practice to avoid spoiling quizzes
  const shouldShow = !['flashcards', 'practice'].includes(activeTab);
  leftRail.classList.toggle('rail-inactive', !shouldShow);
  rightRail.classList.toggle('rail-inactive', !shouldShow);
  if (!shouldShow) return;

  if (marginHidden) {
    leftRail.innerHTML = `
      <button type="button" id="margin-toggle-btn" class="margin-ctrl-pill" title="Hiện 5 từ lướt nhớ">👁️ Hiện 5 từ</button>
    `;
    rightRail.innerHTML = '';
    return;
  }

  const pool = marginGetters.getVocabPool();
  if (!pool.length) return;
  if (pickNew || !leftRail.dataset.rendered) {
    const words = pick5FairMarginWords(pool);
    const leftWords = words.slice(0, 3);
    const rightWords = words.slice(3, 5);
    const seenCnt = Math.min(marginFairState.seenIds.length, pool.length);

    const cardHtml = (v, idx) => `
      <button type="button" class="margin-vocab-card" style="animation-delay:${idx * 0.08}s;" data-margin-speak="${escapeMarginHtml(v.word)}" title="Chạm để nghe giọng Nam Anh-Mỹ">
        <div class="margin-vocab-top">
          <span class="margin-vocab-word en-text">${escapeMarginHtml(v.word)}</span>
          <span class="margin-vocab-pos">${escapeMarginHtml(v.pos)}</span>
        </div>
        <div class="margin-vocab-vi">${escapeMarginHtml(v.meaning)}</div>
      </button>
    `;

    leftRail.innerHTML = `
      <div class="margin-ctrl-row">
        <button type="button" id="margin-shuffle-btn" class="margin-ctrl-pill" title="Xáo 5 từ mới (đã phủ ${seenCnt}/${pool.length} từ)">🔀 5 từ (${seenCnt}/${pool.length})</button>
        <button type="button" id="margin-toggle-btn" class="margin-ctrl-pill" title="Ẩn tạm">🙈</button>
      </div>
      ${leftWords.map((v, i) => cardHtml(v, i)).join('')}
    `;
    rightRail.innerHTML = rightWords.map((v, i) => cardHtml(v, i + 3)).join('');
    leftRail.dataset.rendered = '1';
  }
}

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
let currentPoseIdx = 2;

const CORNERS = ['pos-br', 'pos-bl'];

const CORNER_CAPY_ASSETS = [
  'assets/capy-laptop-nobg.png',
  'assets/capy-study-nobg.png',
  'assets/capy-camera-nobg.png',
  'assets/capy-chef-nobg.png'
];

export function getCornerCapySrc() {
  return CORNER_CAPY_ASSETS[currentPoseIdx % CORNER_CAPY_ASSETS.length];
}

function pickNextDistinctCornerPose() {
  const heroSrc = document.querySelector('#owl-mascot-btn img')?.getAttribute('src') || '';
  for (let step = 1; step <= CORNER_CAPY_ASSETS.length; step++) {
    const candidateIdx = (currentPoseIdx + step) % CORNER_CAPY_ASSETS.length;
    if (CORNER_CAPY_ASSETS[candidateIdx] !== heroSrc) {
      return candidateIdx;
    }
  }
  return (currentPoseIdx + 1) % CORNER_CAPY_ASSETS.length;
}

function buildCornerCapyImg(poseIdx = 0) {
  const src = CORNER_CAPY_ASSETS[poseIdx % CORNER_CAPY_ASSETS.length];
  return `<img class="peeking-bino-img" src="${src}" alt="HiNo Capybara" draggable="false" />`;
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
      currentPoseIdx = pickNextDistinctCornerPose();
      dock.classList.add(CORNERS[currentCornerIdx]);
      const btn = dock.querySelector('#peeking-bino-btn');
      if (btn) btn.innerHTML = buildCornerCapyImg(currentPoseIdx);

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
          ${buildCornerCapyImg(currentPoseIdx)}
        </button>
      </div>
    `;
    document.body.appendChild(dock);

    let chatIdx = Math.floor(Math.random() * BINO_CHATS.length);
    const binoBtn = dock.querySelector('#peeking-bino-btn');
    const toggleBtn = dock.querySelector('#peeking-bino-toggle');

    dock.addEventListener('mouseenter', () => { isBinoHovered = true; });
    dock.addEventListener('mouseleave', () => { isBinoHovered = false; });

    binoBtn?.addEventListener('animationend', () => {
      binoBtn.classList.remove('bino-hop');
    });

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
  // Remove any legacy right rail so all 5 vocab cards live cleanly on the left margin
  document.getElementById('margin-vocab-right')?.remove();

  if (!document.getElementById('margin-vocab-left')) {
    const leftRail = document.createElement('aside');
    leftRail.id = 'margin-vocab-left';
    leftRail.className = 'margin-vocab-rail rail-left';
    leftRail.setAttribute('aria-label', 'Từ vựng lướt nhớ bên trái');
    document.body.appendChild(leftRail);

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
  const header = document.getElementById('hino-unified-header');
  if (!leftRail || !header) return;
  const headerBottom = header.getBoundingClientRect().bottom;
  const safeTop = Math.max(Math.round(headerBottom) + 10, 14);
  leftRail.style.top = `${safeTop}px`;
  leftRail.style.maxHeight = `calc(100vh - ${safeTop + 14}px)`;
}

let marginPosBound = false;

export function refreshMarginVocabCards(pickNew = true) {
  const leftRail = document.getElementById('margin-vocab-left');
  if (!leftRail || !marginGetters) return;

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
  leftRail.classList.toggle('rail-collapsed', shouldShow && marginHidden);
  document.body.classList.toggle('has-left-vocab-rail', shouldShow && !marginHidden);
  if (!shouldShow) return;

  if (marginHidden) {
    leftRail.innerHTML = `
      <div class="margin-ctrl-row">
        <button type="button" id="margin-toggle-btn" class="margin-ctrl-pill" title="Hiện 5 từ lướt nhớ">👁️ Hiện 5 từ</button>
      </div>
    `;
    leftRail.dataset.rendered = '';
    return;
  }

  const pool = marginGetters.getVocabPool();
  if (!pool.length) return;
  if (pickNew || !leftRail.dataset.rendered) {
    const words = pick5FairMarginWords(pool);
    const seenCnt = Math.min(marginFairState.seenIds.length, pool.length);

    const cardHtml = (v, idx) => `
      <button type="button" class="margin-vocab-card" style="animation-delay:${idx * 0.06}s;" data-margin-speak="${escapeMarginHtml(v.word)}" title="Chạm để nghe giọng Nam Anh-Mỹ">
        <div class="margin-vocab-top">
          <span class="margin-vocab-word en-text">${escapeMarginHtml(v.word)}</span>
          <span class="margin-vocab-pos">${escapeMarginHtml(v.pos)}</span>
        </div>
        <div class="margin-vocab-vi">${escapeMarginHtml(v.meaning)}</div>
      </button>
    `;

    // Place ALL 5 vocab cards cleanly on the left rail so the right side stays completely open
    leftRail.innerHTML = `
      <div class="margin-ctrl-row">
        <button type="button" id="margin-shuffle-btn" class="margin-ctrl-pill" title="Xáo 5 từ mới (đã phủ ${seenCnt}/${pool.length} từ)">🔀 5 từ (${seenCnt}/${pool.length})</button>
        <button type="button" id="margin-toggle-btn" class="margin-ctrl-pill" title="Ẩn tạm">🙈</button>
      </div>
      ${words.map((v, i) => cardHtml(v, i)).join('')}
    `;
    leftRail.dataset.rendered = '1';
  }
}

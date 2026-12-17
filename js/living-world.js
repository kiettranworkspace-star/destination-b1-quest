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
let hideSignTimer = null;
let signClockTimer = null;
let backupRemindTimer = null;
let wanderTimer = null;
let isBinoHovered = false;
let isBinoTucked = false;
let isSignSaving = false;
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
    const sign = dock.querySelector('#peeking-bino-sign');
    const bubbleVisible = bubble && !bubble.classList.contains('hidden');
    const signVisible = sign && !sign.classList.contains('hidden');
    if (isBinoHovered || bubbleVisible || signVisible) {
      // Wait gently until user finishes hovering/reading bubble or backup signboard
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

function formatClockHMS(dateObj = new Date()) {
  try {
    return dateObj.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch (_) {
    return '';
  }
}

function formatSavedShort(isoStr) {
  if (!isoStr) return 'chưa lưu';
  try {
    return new Date(isoStr).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch (_) {
    return 'vừa xong';
  }
}

export function mountLivingWorld({ isSoundEnabled, getBackupSnapshot, onQuickBackup }) {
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
      <button type="button" id="peeking-bino-sign" class="peeking-bino-sign hidden" title="Bấm vào bảng hoặc Capy để sao lưu ngay vào tài khoản"></button>
      <div class="peeking-bino-wrap">
        <button type="button" id="peeking-bino-toggle" class="peeking-bino-mini-btn" title="Thu gọn / Hiện Capybara">🙈</button>
        <button type="button" id="peeking-bino-btn" class="peeking-bino-btn" title="Chạm vào Capybara để sao lưu tiến độ ngay vào tài khoản!">
          ${buildCornerCapyImg(currentPoseIdx)}
        </button>
      </div>
    `;
    document.body.appendChild(dock);

    const binoBtn = dock.querySelector('#peeking-bino-btn');
    const signBtn = dock.querySelector('#peeking-bino-sign');
    const toggleBtn = dock.querySelector('#peeking-bino-toggle');

    let signState = {
      statusNote: '',
      statusTone: 'idle' // 'idle' | 'saving' | 'done' | 'warn'
    };

    const stopSignClock = () => {
      if (signClockTimer) {
        clearInterval(signClockTimer);
        signClockTimer = null;
      }
    };

    const hideBackupSign = (smooth = true) => {
      stopSignClock();
      if (hideSignTimer) {
        clearTimeout(hideSignTimer);
        hideSignTimer = null;
      }
      if (!signBtn) return;
      if (smooth && !signBtn.classList.contains('hidden')) {
        signBtn.classList.remove('sign-pop');
        signBtn.classList.add('is-fading-out');
        clearTimeout(signBtn._fadeTimer);
        signBtn._fadeTimer = setTimeout(() => {
          signBtn.classList.add('hidden');
          signBtn.classList.remove('is-fading-out');
        }, 420);
      } else {
        clearTimeout(signBtn._fadeTimer);
        signBtn.classList.add('hidden');
        signBtn.classList.remove('is-fading-out', 'sign-pop');
      }
    };

    const renderBackupSignContent = () => {
      if (!signBtn) return;
      const snap = getBackupSnapshot?.() || {};
      const nowStr = formatClockHMS(new Date());
      const savedStr = formatSavedShort(snap.lastSavedAt);
      const acctTitle = snap.signedIn
        ? `${snap.mode === 'cloud' ? '☁️' : '💾'} @${escapeMarginHtml(snap.username)}`
        : '💾 Bản lưu thiết bị';
      const footerLine = signState.statusTone === 'saving'
        ? '⏳ Đang sao lưu mới nhất vào tài khoản...'
        : signState.statusTone === 'done'
          ? `✅ ${escapeMarginHtml(signState.statusNote || 'Đã sao lưu mới nhất!')}`
          : signState.statusTone === 'warn'
            ? `⚠️ ${escapeMarginHtml(signState.statusNote || 'Lưu cục bộ an toàn')}`
            : '👆 Bấm Capy hoặc bảng để sao lưu ngay';

      signBtn.innerHTML = `
        <div class="capy-sign-top">
          <span class="capy-sign-acct"><span class="capy-sign-dot ${signState.statusTone === 'saving' ? 'is-saving' : ''}"></span>${acctTitle}</span>
          <span class="capy-sign-clock">${nowStr}</span>
        </div>
        <div class="capy-sign-meta">
          <span>📅 ${snap.daysDone || 0} ngày · ⚡ ${snap.xp || 0} XP</span>
          <span>🕒 Lưu: <strong>${savedStr}</strong></span>
        </div>
        <div class="capy-sign-cta ${signState.statusTone === 'done' ? 'is-done' : ''}">${footerLine}</div>
      `;
    };

    const showBackupSign = ({ statusNote = '', statusTone = 'idle', durationMs = 3000, bounce = true, chatText = '' } = {}) => {
      if (!dock || !signBtn) return;
      isBinoTucked = false;
      dock.classList.remove('is-tucked', 'is-hiding');
      if (toggleBtn) toggleBtn.textContent = '🙈';
      if (!chatText) hideBinoSpeech();

      signState = { statusNote, statusTone };
      renderBackupSignContent();

      clearTimeout(signBtn._fadeTimer);
      signBtn.classList.remove('hidden', 'sign-pop', 'is-fading-out');
      void signBtn.offsetWidth;
      signBtn.classList.add('sign-pop');

      if (chatText) {
        showBinoSpeech(chatText, durationMs);
      }

      if (bounce && binoBtn) {
        binoBtn.classList.remove('bino-hop');
        void binoBtn.offsetWidth;
        binoBtn.classList.add('bino-hop');
      }

      stopSignClock();
      signClockTimer = setInterval(() => {
        if (!signBtn || signBtn.classList.contains('hidden')) {
          stopSignClock();
          return;
        }
        renderBackupSignContent();
      }, 1000);

      if (hideSignTimer) clearTimeout(hideSignTimer);
      const scheduleHide = ms => {
        hideSignTimer = setTimeout(() => {
          if (isBinoHovered || isSignSaving) {
            scheduleHide(1200);
            return;
          }
          hideBackupSign(true);
        }, ms);
      };
      scheduleHide(durationMs);
      scheduleNextCornerHop(dock, durationMs + 3500);
    };

    const resetTwoMinuteBackupTimer = () => {
      if (backupRemindTimer) clearTimeout(backupRemindTimer);
      backupRemindTimer = setTimeout(() => {
        backupRemindTimer = null;
        if (isBinoTucked) {
          resetTwoMinuteBackupTimer();
          return;
        }
        triggerInstantAccountBackup({ fromAutoTimer: true });
      }, 120000);
    };

    const triggerInstantAccountBackup = async ({ fromAutoTimer = false } = {}) => {
      if (isSignSaving) return;
      isSignSaving = true;
      // Reset the 2-minute countdown fresh from this exact save moment!
      resetTwoMinuteBackupTimer();
      if (!fromAutoTimer) {
        playSound('click', isSoundEnabled());
        showBackupSign({ statusTone: 'saving', durationMs: 9000, bounce: true });
      }
      try {
        const res = await onQuickBackup?.();
        const savedClock = formatSavedShort(res?.savedAt || new Date().toISOString());
        if (!fromAutoTimer) playSound('correct', isSoundEnabled());
        const note = res?.signedIn
          ? `Đã sao lưu @${res.username} (${savedClock})`
          : `Đã lưu trên máy (${savedClock})`;
        const gentleChat = fromAutoTimer
          ? 'Capy vừa tự động cập nhật bản sao lưu mới nhất cho bạn rồi nha! 🍊✨'
          : (res?.signedIn
            ? 'Lưu tiến độ thành công rồi nha! 🍊✅'
            : 'Đã lưu tiến độ trên thiết bị thành công! 🍊✅');
        showBackupSign({
          statusNote: note,
          statusTone: res?.ok === false ? 'warn' : 'done',
          durationMs: 3000,
          bounce: true,
          chatText: gentleChat
        });
      } catch (_) {
        showBackupSign({
          statusNote: 'Đã lưu tạm trên máy!',
          statusTone: 'warn',
          durationMs: 3000,
          bounce: true,
          chatText: 'Đã giữ bản sao lưu tạm trên máy cho bạn nhé! 🍊'
        });
      } finally {
        isSignSaving = false;
        // Ensure next automatic reminder fires exactly 2 minutes after this backup finishes
        resetTwoMinuteBackupTimer();
      }
    };

    dock.addEventListener('mouseenter', () => { isBinoHovered = true; });
    dock.addEventListener('mouseleave', () => { isBinoHovered = false; });

    binoBtn?.addEventListener('animationend', () => {
      binoBtn.classList.remove('bino-hop');
    });

    // Clicking bottom-corner Capybara (whether or not holding signboard) OR the signboard immediately saves & resets 2-min timer!
    binoBtn?.addEventListener('click', () => {
      triggerInstantAccountBackup({ fromAutoTimer: false });
    });

    signBtn?.addEventListener('click', e => {
      e.stopPropagation();
      triggerInstantAccountBackup({ fromAutoTimer: false });
    });

    toggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      isBinoTucked = dock.classList.toggle('is-tucked');
      toggleBtn.textContent = isBinoTucked ? '🍊' : '🙈';
      if (isBinoTucked) {
        hideBinoSpeech();
        hideBackupSign();
        if (wanderTimer) clearTimeout(wanderTimer);
      } else {
        dock.classList.remove('is-hiding');
        scheduleNextCornerHop(dock, 6500);
      }
    });

    // Start initial 2-minute countdown for automatic Capybara backup signboard pop-up
    resetTwoMinuteBackupTimer();

    // Peek out smoothly 1.2s after load with a friendly greeting, then begin corner-hopping
    setTimeout(() => {
      if (isBinoTucked) return;
      dock.classList.remove('is-hiding');
      const hour = new Date().getHours();
      const greet = hour < 11
        ? 'Chào buổi sáng! ☀️ Chạm vào Capy bất cứ lúc nào để sao lưu tiến độ nhé 🍊'
        : hour < 14
          ? 'Nghỉ trưa nhẹ nhàng! Chạm Capy để sao lưu nhanh vào tài khoản nha 🌤️🍊'
          : hour < 18
            ? 'Buổi chiều năng lượng! Capy sẽ tự nhắc sao lưu mỗi 2 phút nhé 🔥'
            : 'Buổi tối thật chill! Chạm Capy để sao lưu tiến độ tức thì nha 🌙✨';
      showBinoSpeech(greet, 4600);
      scheduleNextCornerHop(dock, 7200);
    }, 1200);
  }
}

export function showBinoSpeech(text, durationMs = 3000) {
  const dock = document.getElementById('peeking-bino-dock');
  const bubble = document.getElementById('peeking-bino-bubble');
  if (!dock || !bubble || dock.classList.contains('is-tucked')) return;

  clearTimeout(bubble._fadeTimer);
  bubble.textContent = text;
  bubble.classList.remove('hidden', 'bubble-pop', 'is-fading-out');
  void bubble.offsetWidth;
  bubble.classList.add('bubble-pop');

  if (hideBubbleTimer) clearTimeout(hideBubbleTimer);
  hideBubbleTimer = setTimeout(() => {
    bubble.classList.remove('bubble-pop');
    bubble.classList.add('is-fading-out');
    bubble._fadeTimer = setTimeout(() => {
      bubble.classList.add('hidden');
      bubble.classList.remove('is-fading-out');
    }, 420);
  }, durationMs);
}

export function hideBinoSpeech() {
  const bubble = document.getElementById('peeking-bino-bubble');
  if (bubble) {
    clearTimeout(bubble._fadeTimer);
    bubble.classList.add('hidden');
    bubble.classList.remove('is-fading-out', 'bubble-pop');
  }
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

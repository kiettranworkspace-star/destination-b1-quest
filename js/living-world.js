// Destination B1 Quest — Living World Companion (Peeking Bino Owl) + Ambient Decor + Daily Quests & Collectible Stickers

import { playSound, launchConfetti } from './sound-fx.js';

export const COLLECTIBLE_STICKERS = [
  { id: 'st-owl', icon: '🦉', name: 'Cú Chăm Chỉ', desc: 'Mở rương ngày đầu tiên' },
  { id: 'st-flame', icon: '🔥', name: 'Ngọn Lửa Bất Diệt', desc: 'Giữ nhịp học đều đặn' },
  { id: 'st-rocket', icon: '🚀', name: 'Phi Hành Gia B1', desc: 'Vừa học vừa chơi cực sung' },
  { id: 'st-mic', icon: '🎙️', name: 'Giọng Mỹ Tự Tin', desc: 'Chinh phục phản xạ nói' },
  { id: 'st-gem', icon: '💎', name: 'Thợ Săn Từ Vựng', desc: 'Tích lũy kho từ cá nhân' },
  { id: 'st-crown', icon: '👑', name: 'Vua Thành Ngữ', desc: 'Hiểu tiếng Anh như người bản xứ' },
  { id: 'st-bolt', icon: '⚡', name: 'Tia Chớp Ngữ Pháp', desc: 'Bứt tốc mục tiêu XP ngày' },
  { id: 'st-rainbow', icon: '🌈', name: 'Huyền Thoại Kiên Trì', desc: 'Không bỏ cuộc dù chỉ 1 ngày' }
];

const BINO_CHATS = [
  'Hôm nay làm 10 phút thôi là đã hơn 90% người bỏ cuộc rồi đó! 🔥',
  'Mẹo nhỏ: Mở 1 ván Bắn Thiên Thạch để ôn từ mới cực nhanh 🚀',
  'Chạm vào mình bất cứ lúc nào cần tiếp lửa nhé! 🦉✨',
  'Mỗi ngày 1 chút, 3 tháng sau bạn sẽ bất ngờ với chính mình! 💪',
  'Thử bắt 1 từ mới bất kỳ — AI tự điền đủ 5 mục trong 2 giây luôn!',
  'Đừng quên hoàn thành 3 Nhiệm vụ ngày để mở Rương Kho Báu nhé! 🎁',
  'Đọc to theo giọng Nam Anh-Mỹ 3 lần, miệng sẽ quen phản xạ tự nhiên! 🎙️',
  'Bí quyết nhớ lâu: Lật thẻ + chơi 1 ván Rắn Săn Từ trước khi ngủ! 🐍'
];

const BINO_CHEERS = [
  'Đỉnh quá bạn ơi! ⚡',
  'Chuẩn không cần chỉnh! 🎉',
  'Cháy quá! Tiếp tục nào 🔥',
  'Bino tự hào về bạn! 🦉💚',
  'Lên trình thấy rõ luôn! 🚀'
];

let hideBubbleTimer = null;
let wanderTimer = null;
let isBinoHovered = false;
let isBinoTucked = false;
let currentCornerIdx = 0;

const CORNERS = ['pos-br', 'pos-bl', 'pos-rm', 'pos-lm'];

function buildCornerBinoSvg() {
  return `
    <svg class="peeking-bino-svg" viewBox="0 0 120 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Ears -->
      <path d="M26 36L36 14L49 32Z" fill="#46A302"/>
      <path d="M94 36L84 14L71 32Z" fill="#46A302"/>
      <!-- Head & Torso peeking up -->
      <rect x="20" y="26" width="80" height="86" rx="40" fill="#58CC02"/>
      <ellipse cx="60" cy="88" rx="24" ry="18" fill="#BEF264"/>
      <!-- Little Paws resting on edge -->
      <ellipse cx="32" cy="96" rx="11" ry="7" fill="#46A302"/>
      <ellipse cx="88" cy="96" rx="11" ry="7" fill="#46A302"/>
      <!-- Waving wing -->
      <path class="char-wing" d="M12 68c-7-9-3-22 10-18l5 22c-5 5-11 2-15-4z" fill="#46A302"/>
      <!-- Big Expressive Eyes -->
      <circle cx="44" cy="56" r="14.5" fill="#FFFFFF"/>
      <circle cx="76" cy="56" r="14.5" fill="#FFFFFF"/>
      <g class="char-eyes">
        <circle cx="47" cy="56" r="7.2" fill="#1E293B"/>
        <circle cx="79" cy="56" r="7.2" fill="#1E293B"/>
        <circle cx="49.5" cy="53" r="2.6" fill="#FFFFFF"/>
        <circle cx="81.5" cy="53" r="2.6" fill="#FFFFFF"/>
      </g>
      <!-- Blush & Beak -->
      <ellipse cx="31" cy="68" rx="5.2" ry="3" fill="#FDA4AF" opacity="0.8"/>
      <ellipse cx="89" cy="68" rx="5.2" ry="3" fill="#FDA4AF" opacity="0.8"/>
      <path d="M54 64h12l-6 9z" fill="#FF9600"/>
      <!-- Crown Sparkle -->
      <path class="char-sparkle" d="M100 18l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#FFC800"/>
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
        <button type="button" id="peeking-bino-btn" class="peeking-bino-btn" title="Chạm vào Bino để nhận động lực!">
          ${buildCornerBinoSvg()}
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
      toggleBtn.textContent = isBinoTucked ? '🦉' : '🙈';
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
        ? 'Chào buổi sáng! ☀️ Làm nóng 5 phút cùng Bino nhé!'
        : hour < 14
          ? 'Nghỉ trưa nhẹ nhàng làm vài thẻ từ vựng nào! 🌤️'
          : hour < 18
            ? 'Buổi chiều năng lượng! Bấm vào mình nếu cần tiếp lửa nhé 🔥'
            : 'Buổi tối vui vẻ! Giữ vững chuỗi Streak hôm nay nha 🌙✨';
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

// Destination B1 Quest — Living World Companion (Peeking Bino Owl) + Ambient Decor + Daily Quests & Collectible Stickers

import { playSound, launchConfetti } from './sound-fx.js';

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

function buildCornerBinoSvg() {
  return `
    <svg class="peeking-bino-svg" viewBox="0 0 120 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Little Round Ears -->
      <ellipse cx="29" cy="42" rx="10" ry="8.5" transform="rotate(-24 29 42)" fill="#B97A49" stroke="#4A2C18" stroke-width="3"/>
      <ellipse cx="30" cy="42.5" rx="4.5" ry="4" transform="rotate(-24 30 42.5)" fill="#F3C6A5"/>
      <ellipse cx="91" cy="42" rx="10" ry="8.5" transform="rotate(24 91 42)" fill="#B97A49" stroke="#4A2C18" stroke-width="3"/>
      <ellipse cx="90" cy="42.5" rx="4.5" ry="4" transform="rotate(24 90 42.5)" fill="#F3C6A5"/>
      <!-- Chubby Zalo Capybara Head & Peeking Body -->
      <path d="M18 112c0-26 5-46 13-59 6-11 16-16 29-16s23 5 29 16c8 13 13 33 13 59H18z" fill="#D59A6A" stroke="#4A2C18" stroke-width="3.2" stroke-linejoin="round"/>
      <ellipse cx="60" cy="100" rx="26" ry="14" fill="#F3D1B0" opacity="0.65"/>
      <!-- Tangerine (Quả Quýt Zalo) balanced on top of head -->
      <g class="char-wing" style="transform-origin:60px 36px;">
        <circle cx="60" cy="24" r="12.5" fill="#FF8C00" stroke="#4A2C18" stroke-width="2.8"/>
        <ellipse cx="56" cy="20" rx="3.5" ry="2" transform="rotate(-25 56 20)" fill="#FEF08A" opacity="0.8"/>
        <path d="M60 12c3.8-6.5 11.5-6.5 13.5-2.2-3.5 4-9.2 4.6-13.5 2.2z" fill="#58CC02" stroke="#2D5A00" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <!-- Chill Cute Eyes -->
      <g class="char-eyes">
        <path d="M35 58c2.8-2.6 8.2-2.6 11 0" stroke="#3B2314" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M74 58c2.8-2.6 8.2-2.6 11 0" stroke="#3B2314" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="40.5" cy="61.5" r="3.4" fill="#3B2314"/>
        <circle cx="79.5" cy="61.5" r="3.4" fill="#3B2314"/>
        <circle cx="39.4" cy="60.3" r="1.2" fill="#FFFFFF"/>
        <circle cx="78.4" cy="60.3" r="1.2" fill="#FFFFFF"/>
      </g>
      <!-- Rosy Blush -->
      <ellipse cx="30" cy="70" rx="6.5" ry="3.8" fill="#FB7185" opacity="0.65"/>
      <ellipse cx="90" cy="70" rx="6.5" ry="3.8" fill="#FB7185" opacity="0.65"/>
      <!-- Plump Snout & Iconic Chill Mouth -->
      <ellipse cx="60" cy="74" rx="18" ry="12.5" fill="#AE6F3F" stroke="#4A2C18" stroke-width="2.6"/>
      <path d="M53.5 70c1.8 1.6 4.2 1.6 6 0M60.5 70c1.8 1.6 4.2 1.6 6 0" stroke="#3B2314" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M60 72v5.5M55.5 78.5c1.8 2 3.3 2 4.5 0 1.2 2 2.7 2 4.5 0" stroke="#3B2314" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Cute Little Paws resting on edge -->
      <ellipse cx="35" cy="100" rx="11" ry="7.5" fill="#C68B59" stroke="#4A2C18" stroke-width="2.6"/>
      <ellipse cx="85" cy="100" rx="11" ry="7.5" fill="#C68B59" stroke="#4A2C18" stroke-width="2.6"/>
      <!-- Sparkle -->
      <path class="char-sparkle" d="M104 20l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#FFC800"/>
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

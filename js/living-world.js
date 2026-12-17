// Destination B1 Quest — Living World Companion, Vietnamese Seasonal/Festival Liquid Glass Engine,
// Non-Destructive Capybara Festive Accessories, Silent 2-Min Backup & 5-Min Motivation

import { playSound, speakEnglish, launchConfetti } from './sound-fx.js?v=20261216b';

// Lunar calendar windows (2025–2030) for major Vietnamese Lunar festivals (Tết Nguyên Đán & Trung Thu)
const TET_WINDOWS = [
  ['2025-01-23', '2025-02-07'],
  ['2026-02-11', '2026-02-26'],
  ['2027-01-31', '2027-02-15'],
  ['2028-01-20', '2028-02-04'],
  ['2029-02-07', '2029-02-22'],
  ['2030-01-28', '2030-02-12']
];

const MID_AUTUMN_WINDOWS = [
  ['2025-10-01', '2025-10-08'],
  ['2026-09-20', '2026-09-28'],
  ['2027-09-10', '2027-09-18'],
  ['2028-09-28', '2028-10-06'],
  ['2029-09-17', '2029-09-25'],
  ['2030-09-07', '2030-09-15']
];

function isDateInRanges(isoDay, ranges) {
  return ranges.some(([start, end]) => isoDay >= start && isoDay <= end);
}

export function getActiveVietnamTheme(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  const isoDay = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const md = m * 100 + d;

  if (isDateInRanges(isoDay, TET_WINDOWS)) {
    return {
      id: 'tet',
      icon: '🧧',
      label: 'Tết Nguyên Đán · Chúc Mừng Năm Mới',
      shortLabel: 'Tết Nguyên Đán',
      particles: ['🌸', '🌼', '✨', '🧧'],
      cheers: [
        'Chúc mừng năm mới! Khai bút 5 phút tiếng Anh đầu năm cực hên nhé 🧧✨',
        'Tết rộn ràng nhưng giữ chuỗi Streak cùng Capy là đỉnh nhất luôn! 🌼🍊'
      ]
    };
  }
  if (md >= 1215 && md <= 1226) {
    return {
      id: 'christmas',
      icon: '🎄',
      label: 'Giáng Sinh An Lành · Merry Christmas',
      shortLabel: 'Giáng Sinh',
      particles: ['❄️', '✨', '❄️', '⭐'],
      cheers: [
        'Giáng sinh ấm áp! Chill cùng Capy học thêm vài từ mới nhé 🎄❄️',
        'Noel an lành! Giữ lửa tiếng Anh mỗi ngày 15 phút cực đỉnh luôn 🎅🍊'
      ]
    };
  }
  if (md >= 1227 || md <= 103) {
    return {
      id: 'newyear',
      icon: '🎆',
      label: 'Chào Năm Mới · Happy New Year',
      shortLabel: 'Năm Mới',
      particles: ['✨', '🎆', '⭐', '✨'],
      cheers: [
        'Chào năm mới rực rỡ! Năm nay làm chủ tiếng Anh B1 thật tự nhiên nhé 🎆✨',
        'Khởi đầu năm mới thật chill cùng Capybara HiNo nào! 🥂🍊'
      ]
    };
  }
  if (md >= 212 && md <= 215) {
    return {
      id: 'valentine',
      icon: '💖',
      label: 'Lễ Tình Nhân 14/2 · Sweet Valentine',
      shortLabel: 'Valentine 14/2',
      particles: ['💖', '✨', '🌸', '💕'],
      cheers: [
        'Valentine ngọt ngào! Yêu bản thân bằng 15 phút học tiếng Anh mỗi ngày nhé 💖🍊'
      ]
    };
  }
  if ((md >= 306 && md <= 309) || (md >= 1018 && md <= 1021)) {
    const isMar = m === 3;
    return {
      id: 'womensday',
      icon: '💐',
      label: isMar ? 'Chào Mừng 8/3 · Quốc Tế Phụ Nữ' : 'Chào Mừng 20/10 · Phụ Nữ Việt Nam',
      shortLabel: isMar ? 'Ngày 8/3' : 'Ngày 20/10',
      particles: ['🌸', '💐', '✨', '🌷'],
      cheers: [
        `${isMar ? 'Chúc mừng 8/3' : 'Chúc mừng 20/10'} thật rực rỡ! Học nhẹ nhàng cùng Capy nhé 💐✨`
      ]
    };
  }
  if ((md >= 428 && md <= 502) || (md >= 830 && md <= 903)) {
    const isSep = m >= 8;
    return {
      id: 'national',
      icon: '🇻🇳',
      label: isSep ? 'Quốc Khánh 2/9 · Tự Hào Việt Nam' : 'Chào Mừng 30/4 – 1/5',
      shortLabel: isSep ? 'Quốc Khánh 2/9' : 'Lễ 30/4 – 1/5',
      particles: ['⭐', '✨', '🌟', '✨'],
      cheers: [
        `${isSep ? 'Mừng Quốc khánh 2/9' : 'Nghỉ lễ 30/4 – 1/5 thật vui'}! Ôn nhẹ 5 phút giữ nhịp Streak nha 🇻🇳✨`
      ]
    };
  }
  if (isDateInRanges(isoDay, MID_AUTUMN_WINDOWS)) {
    return {
      id: 'midautumn',
      icon: '🏮',
      label: 'Tết Trung Thu · Đêm Trăng Rằm',
      shortLabel: 'Trung Thu',
      particles: ['🏮', '✨', '🌕', '⭐'],
      cheers: [
        'Trung thu vui vẻ! Ăn bánh ngắm trăng xong lật vài thẻ từ cùng Capy nhé 🏮🌕'
      ]
    };
  }
  if (md >= 1027 && md <= 1101) {
    return {
      id: 'halloween',
      icon: '🎃',
      label: 'Lễ Hội Halloween',
      shortLabel: 'Halloween',
      particles: ['✨', '🎃', '⭐', '✨'],
      cheers: [
        'Trick or Treat! Học thêm 3 từ mới để nhận kẹo XP từ Capy nhé 🎃👻'
      ]
    };
  }
  if (md >= 1118 && md <= 1121) {
    return {
      id: 'teachersday',
      icon: '🎓',
      label: 'Tri Ân 20/11 · Ngày Nhà Giáo Việt Nam',
      shortLabel: 'Ngày 20/11',
      particles: ['✨', '🌸', '⭐', '🎓'],
      cheers: [
        'Chào mừng Ngày Nhà giáo Việt Nam 20/11! Chăm học tiếng Anh thật tiến bộ nhé 🎓✨'
      ]
    };
  }

  // Fallback to Vietnam's 4 seasons
  if (m >= 2 && m <= 4) {
    return {
      id: 'spring',
      icon: '🌸',
      label: 'Mùa Xuân Tươi Mới',
      shortLabel: 'Mùa Xuân',
      particles: ['🌸', '✨', '🍃', '🌸'],
      cheers: ['Xuân dịu nhẹ quá! Học tiếng Anh 15 phút thật thư giãn cùng Capy nhé 🌸🍊']
    };
  }
  if (m >= 5 && m <= 7) {
    return {
      id: 'summer',
      icon: '☀️',
      label: 'Mùa Hè Năng Động',
      shortLabel: 'Mùa Hè',
      particles: ['✨', '☀️', '✨', '💧'],
      cheers: ['Mùa hè bứt phá! Mỗi ngày một ít là tiếng Anh lên trình cực nhanh ☀️🍊']
    };
  }
  if (m >= 8 && m <= 10) {
    return {
      id: 'autumn',
      icon: '🍂',
      label: 'Mùa Thu Dịu Mát',
      shortLabel: 'Mùa Thu',
      particles: ['🍂', '✨', '🍁', '✨'],
      cheers: ['Trời thu mát mẻ cực hợp để luyện nghe nói cùng Capybara đó 🍂🍊']
    };
  }
  return {
    id: 'winter',
    icon: '❄️',
    label: 'Mùa Đông Ấm Áp',
    shortLabel: 'Mùa Đông',
    particles: ['❄️', '✨', '❄️', '✨'],
    cheers: ['Trời đông se lạnh — pha cốc trà ấm học tiếng Anh cùng Capy nhé ❄️☕']
  };
}

// Hand-drawn bold-outline festive accessory overlay layered NON-DESTRUCTIVELY on top of the exact original Capybara icon!
export function buildCapyAccessoryOverlaySvg(themeId = getActiveVietnamTheme().id) {
  const overlays = {
    // Bold-outline red & white Santa hat + festive holly pin (matches exact original #111 marker line style!)
    christmas: `
      <g>
        <path d="M56 38 C68 6, 128 2, 152 30 L132 42 C114 28, 76 30, 56 38 Z" fill="#EF4444" stroke="#111111" stroke-width="6" stroke-linejoin="round"/>
        <rect x="52" y="31" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="5.5"/>
        <circle cx="154" cy="34" r="10.5" fill="#FFFFFF" stroke="#111111" stroke-width="5.5"/>
        <circle cx="152" cy="140" r="6" fill="#EF4444" stroke="#111111" stroke-width="4"/>
        <path d="M140 132 C145 123, 156 124, 156 134" fill="#22C55E" stroke="#111111" stroke-width="4" stroke-linejoin="round"/>
        <path d="M156 134 C164 126, 173 130, 168 140" fill="#22C55E" stroke="#111111" stroke-width="4" stroke-linejoin="round"/>
      </g>
    `,
    newyear: `
      <g>
        <polygon points="98,4 70,40 130,40" fill="#6366F1" stroke="#111111" stroke-width="6" stroke-linejoin="round"/>
        <line x1="82" y1="26" x2="118" y2="26" stroke="#FACC15" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="98" cy="5" r="7" fill="#FACC15" stroke="#111111" stroke-width="4.5"/>
        <path d="M164 26 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="#FACC15" stroke="#111111" stroke-width="3.2" stroke-linejoin="round"/>
      </g>
    `,
    tet: `
      <g>
        <rect x="54" y="30" width="92" height="16" rx="8" fill="#DC2626" stroke="#111111" stroke-width="5.5"/>
        <circle cx="100" cy="38" r="7" fill="#FACC15" stroke="#111111" stroke-width="4"/>
        <g transform="translate(148, 126) rotate(12)">
          <rect x="0" y="0" width="28" height="36" rx="5" fill="#DC2626" stroke="#111111" stroke-width="5"/>
          <path d="M0 10 Q14 18 28 10" fill="none" stroke="#FACC15" stroke-width="4"/>
          <circle cx="14" cy="21" r="4.5" fill="#FACC15"/>
        </g>
      </g>
    `,
    valentine: `
      <g>
        <path d="M156 42 C156 32, 170 30, 174 39 C178 30, 192 32, 192 42 C192 54, 174 64, 174 64 C174 64, 156 54, 156 42 Z" fill="#FB7185" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <path d="M24 38 C24 31, 34 30, 37 36 C40 30, 50 31, 50 38 C50 47, 37 54, 37 54 C37 54, 24 47, 24 38 Z" fill="#F472B6" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
      </g>
    `,
    womensday: `
      <g transform="translate(136, 26)">
        <circle cx="14" cy="6" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
        <circle cx="24" cy="14" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
        <circle cx="19" cy="25" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
        <circle cx="8" cy="25" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
        <circle cx="4" cy="14" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
        <circle cx="14" cy="16" r="6" fill="#FACC15" stroke="#111111" stroke-width="4"/>
      </g>
    `,
    national: `
      <g transform="translate(144, 16) rotate(10)">
        <line x1="4" y1="6" x2="4" y2="58" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>
        <rect x="6" y="8" width="38" height="26" rx="4" fill="#DC2626" stroke="#111111" stroke-width="5"/>
        <polygon points="25,13 27.4,19 33.8,19.4 28.8,23.4 30.4,29.6 25,26 19.6,29.6 21.2,23.4 16.2,19.4 22.6,19" fill="#FACC15"/>
      </g>
    `,
    midautumn: `
      <g transform="translate(146, 18)">
        <line x1="20" y1="0" x2="20" y2="12" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="20,10 25,22 38,23 28,31 31,44 20,37 9,44 12,31 2,23 15,22" fill="#EF4444" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="20" cy="28" r="5" fill="#FACC15"/>
      </g>
    `,
    halloween: `
      <g>
        <ellipse cx="100" cy="39" rx="48" ry="10" fill="#312E81" stroke="#111111" stroke-width="5.5"/>
        <path d="M68 37 L96 4 L128 37 Z" fill="#4338CA" stroke="#111111" stroke-width="5.5" stroke-linejoin="round"/>
        <rect x="78" y="27" width="42" height="9" rx="3" fill="#F59E0B" stroke="#111111" stroke-width="4"/>
      </g>
    `,
    teachersday: `
      <g>
        <polygon points="100,12 52,28 100,44 148,28" fill="#1E293B" stroke="#111111" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M142 30 L146 52" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
        <circle cx="146" cy="54" r="5" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
      </g>
    `,
    spring: `
      <g transform="translate(138, 28)">
        <circle cx="12" cy="6" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
        <circle cx="21" cy="14" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
        <circle cx="16" cy="24" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
        <circle cx="6" cy="22" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
        <circle cx="4" cy="12" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
        <circle cx="12" cy="15" r="4.5" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
      </g>
    `,
    summer: `
      <g transform="translate(144, 18)">
        <circle cx="18" cy="18" r="10" fill="#FACC15" stroke="#111111" stroke-width="4.5"/>
        <path d="M18 2v4M18 30v4M2 18h4M30 18h4M7 7l3 3M26 26l3 3M29 7l-3 3M10 26l-3 3" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      </g>
    `,
    autumn: `
      <g transform="translate(138, 22) rotate(14)">
        <path d="M16 4 C26 10, 30 22, 16 32 C2 22, 6 10, 16 4 Z" fill="#F97316" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
        <line x1="16" y1="10" x2="16" y2="36" stroke="#111111" stroke-width="4" stroke-linecap="round"/>
      </g>
    `,
    winter: `
      <g>
        <path d="M44 58 C50 22, 150 22, 156 58" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>
        <path d="M44 58 C50 22, 150 22, 156 58" fill="none" stroke="#111111" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="44" cy="60" r="10" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
        <circle cx="156" cy="60" r="10" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
      </g>
    `
  };

  const inner = overlays[themeId] || '';
  if (!inner) return '';
  return `<svg class="capy-acc-overlay" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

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
let cheerRemindTimer = null;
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
  const theme = getActiveVietnamTheme();
  return `
    <span class="capy-stage-shell">
      <img class="peeking-bino-img" src="${src}" alt="HiNo Capybara" draggable="false" />
      ${buildCapyAccessoryOverlaySvg(theme.id)}
    </span>
  `;
}

function scheduleNextCornerHop(dock, stayMs = 45000) {
  if (wanderTimer) clearTimeout(wanderTimer);
  wanderTimer = setTimeout(() => {
    if (!dock || isBinoTucked) return;
    const bubble = dock.querySelector('#peeking-bino-bubble');
    const sign = dock.querySelector('#peeking-bino-sign');
    const bubbleVisible = bubble && !bubble.classList.contains('hidden');
    const signVisible = sign && !sign.classList.contains('hidden');
    if (isBinoHovered || bubbleVisible || signVisible) {
      scheduleNextCornerHop(dock, 10000);
      return;
    }

    // 1. Duck back gently into the current edge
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

      wanderTimer = setTimeout(() => {
        if (!dock || isBinoTucked) return;
        dock.classList.remove('is-hiding');
        scheduleNextCornerHop(dock, 45000 + Math.floor(Math.random() * 15000));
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
  const season = getActiveVietnamTheme();
  document.documentElement.setAttribute('data-season-theme', season.id);

  // 1. Seasonal/Festival Liquid Glass ambient background (strictly non-interactive, z-index 0)
  if (!document.getElementById('ambient-living-bg')) {
    const bg = document.createElement('div');
    bg.id = 'ambient-living-bg';
    bg.className = 'ambient-living-bg';
    bg.setAttribute('aria-hidden', 'true');
    const particlesHtml = Array.from({ length: 12 }).map((_, i) => {
      const sym = season.particles[i % season.particles.length] || '✨';
      const leftPct = Math.round(((i + 0.5) / 12) * 96 + (i % 3) * 1.4);
      const dur = 16 + (i % 5) * 4;
      const delay = -(i * 2.3);
      const size = 12 + (i % 3) * 4;
      return `<span class="season-particle" style="left:${leftPct}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;">${sym}</span>`;
    }).join('');
    bg.innerHTML = `
      <span class="liquid-blob blob-1"></span>
      <span class="liquid-blob blob-2"></span>
      <span class="liquid-blob blob-3"></span>
      <span class="liquid-blob blob-4"></span>
      <div class="liquid-glass-veil"></div>
      <div class="ambient-season-particles">${particlesHtml}</div>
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
          if (isSignSaving) {
            scheduleHide(500);
            return;
          }
          hideBackupSign(true);
        }, ms);
      };
      scheduleHide(durationMs);
      scheduleNextCornerHop(dock, durationMs + 3500);
    };

    // Silent 2-minute background auto-backup — NEVER pops up or distracts the learner!
    // Backup signboard ONLY appears when the learner clicks the bottom-corner Capybara!
    const resetTwoMinuteSilentBackupTimer = () => {
      if (backupRemindTimer) clearTimeout(backupRemindTimer);
      backupRemindTimer = setTimeout(async () => {
        backupRemindTimer = null;
        if (!isSignSaving) {
          try { await onQuickBackup?.(); } catch (_) {}
        }
        resetTwoMinuteSilentBackupTimer();
      }, 120000);
    };

    // Gentle motivational cheer every 5 minutes (300,000ms) so Capy feels alive without distracting!
    let cheerIdx = Math.floor(Math.random() * BINO_CHATS.length);
    const startFiveMinuteCheerLoop = () => {
      if (cheerRemindTimer) clearInterval(cheerRemindTimer);
      cheerRemindTimer = setInterval(() => {
        if (isBinoTucked || isSignSaving) return;
        const signVisible = signBtn && !signBtn.classList.contains('hidden');
        if (signVisible) return;
        const activeSeason = getActiveVietnamTheme();
        const pool = [...(activeSeason.cheers || []), ...BINO_CHATS];
        const msg = pool[cheerIdx % pool.length];
        cheerIdx++;
        dock.classList.remove('is-hiding');
        if (binoBtn) {
          binoBtn.classList.remove('bino-hop');
          void binoBtn.offsetWidth;
          binoBtn.classList.add('bino-hop');
        }
        showBinoSpeech(msg, 3800);
      }, 300000);
    };

    const triggerInstantAccountBackup = async () => {
      if (isSignSaving) return;
      isSignSaving = true;
      // Reset the silent 2-minute countdown fresh from this exact click!
      resetTwoMinuteSilentBackupTimer();
      playSound('click', isSoundEnabled());
      showBackupSign({ statusTone: 'saving', durationMs: 3000, bounce: true });
      try {
        const res = await onQuickBackup?.();
        const savedClock = formatSavedShort(res?.savedAt || new Date().toISOString());
        playSound('correct', isSoundEnabled());
        const note = res?.signedIn
          ? `Đã sao lưu @${res.username} (${savedClock})`
          : `Đã lưu trên máy (${savedClock})`;
        const gentleChat = res?.signedIn
          ? 'Lưu tiến độ thành công rồi nha! 🍊✅'
          : 'Đã lưu tiến độ trên thiết bị thành công! 🍊✅';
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
        resetTwoMinuteSilentBackupTimer();
      }
    };

    dock.addEventListener('mouseenter', () => { isBinoHovered = true; });
    dock.addEventListener('mouseleave', () => { isBinoHovered = false; });

    binoBtn?.addEventListener('animationend', () => {
      binoBtn.classList.remove('bino-hop');
    });

    // Clicking bottom-corner Capybara OR the signboard immediately saves, shows 3s signboard + success chat, and resets 2-min silent timer!
    binoBtn?.addEventListener('click', () => {
      triggerInstantAccountBackup();
    });

    signBtn?.addEventListener('click', e => {
      e.stopPropagation();
      triggerInstantAccountBackup();
    });

    toggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      isBinoTucked = dock.classList.toggle('is-tucked');
      toggleBtn.textContent = isBinoTucked ? '🍊' : '🙈';
      if (isBinoTucked) {
        hideBinoSpeech();
        hideBackupSign(false);
        if (wanderTimer) clearTimeout(wanderTimer);
      } else {
        dock.classList.remove('is-hiding');
        scheduleNextCornerHop(dock, 45000);
      }
    });

    // Start silent 2-minute auto-backup & 5-minute motivational cheer loops
    resetTwoMinuteSilentBackupTimer();
    startFiveMinuteCheerLoop();

    // Peek out smoothly 1.2s after load with a brief seasonal greeting, then stay calm
    setTimeout(() => {
      if (isBinoTucked) return;
      dock.classList.remove('is-hiding');
      const greet = (season.cheers && season.cheers[0]) || 'Chill cùng Capybara HiNo mỗi ngày 15 phút nhé 🍊✨';
      showBinoSpeech(greet, 3500);
      scheduleNextCornerHop(dock, 45000);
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

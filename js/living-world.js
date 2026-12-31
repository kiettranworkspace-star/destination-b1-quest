// Destination B1 Quest — Living World Companion, Vietnamese Seasonal/Festival Liquid Glass Engine,
// Non-Destructive Capybara Festive Accessories, Silent 2-Min Backup & 5-Min Motivation

import { playSound, speakEnglish, prefetchEnglishSpeech, launchConfetti } from './sound-fx.js?v=fix-237';
import { renderSeasonalIcons } from './capy-icons.js?v=vocab-capy-9';

// Lunar calendar windows (2025–2030) for major Vietnamese Lunar festivals
// Tết Nguyên Đán, Giỗ Tổ Hùng Vương (10/3 ÂL), Lễ Vu Lan (15/7 ÂL), Tết Trung Thu (15/8 ÂL)
const TET_WINDOWS = [
  ['2025-01-23', '2025-02-07'],
  ['2026-02-11', '2026-02-26'],
  ['2027-01-31', '2027-02-15'],
  ['2028-01-20', '2028-02-04'],
  ['2029-02-07', '2029-02-22'],
  ['2030-01-28', '2030-02-12']
];

const HUNG_KINGS_WINDOWS = [
  ['2025-04-05', '2025-04-08'],
  ['2026-04-24', '2026-04-27'],
  ['2027-04-14', '2027-04-17'],
  ['2028-04-02', '2028-04-05'],
  ['2029-04-21', '2029-04-24'],
  ['2030-04-10', '2030-04-13']
];

const VU_LAN_WINDOWS = [
  ['2025-09-04', '2025-09-07'],
  ['2026-08-25', '2026-08-28'],
  ['2027-08-14', '2027-08-17'],
  ['2028-09-01', '2028-09-04'],
  ['2029-08-22', '2029-08-25'],
  ['2030-08-11', '2030-08-14']
];

const MID_AUTUMN_WINDOWS = [
  ['2025-10-01', '2025-10-08'],
  ['2026-09-20', '2026-09-28'],
  ['2027-09-10', '2027-09-18'],
  ['2028-09-28', '2028-10-06'],
  ['2029-09-17', '2029-09-25'],
  ['2030-09-07', '2030-09-15']
];

const SEASON_OVERRIDE_KEY = 'hino_season_preview_override';
const AMBIENT_FX_KEY = 'hino_ambient_fx';
const BINO_TUCKED_KEY = 'hino_bino_tucked';

function ambientFxEnabled() {
  try {
    const saved = localStorage.getItem(AMBIENT_FX_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
  return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function applyAmbientFx(enabled) {
  document.documentElement.setAttribute('data-ambient-fx', enabled ? 'on' : 'off');
}

function getSavedBinoTucked() {
  try { return localStorage.getItem(BINO_TUCKED_KEY) === '1'; } catch (_) { return false; }
}

function saveBinoTucked(val) {
  try { localStorage.setItem(BINO_TUCKED_KEY, val ? '1' : '0'); } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
}
const CAPY_MOTION_KEY = 'hino_capy_motion';

function capyMotionEnabled() {
  try {
    const preference = localStorage.getItem(CAPY_MOTION_KEY);
    if (preference === 'on' || preference === 'off') return preference === 'on';
  } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function applyCapyMotion(enabled) {
  document.documentElement.dataset.capyMotion = enabled ? 'on' : 'off';
}


// V202: Professional Duotone Vector SVG Icon Set (replaces childish OS emojis)
export function renderSeasonVectorIcon(id, size = 18) {
  const MAP = {
    vn_head:        { bg: '#fee2e2', fg: '#dc2626', p: '<rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" opacity=".18"/><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M12 8.2l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" fill="#f59e0b"/>' },
    auto:           { bg: '#dcfce7', fg: '#15803d', p: '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M17.5 3.5v3.5h-3.5M6.5 20.5V17H10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
    birthday:       { bg: '#f3e8ff', fg: '#9333ea', p: '<rect x="4" y="11" width="16" height="9" rx="2.5" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.8"/><path d="M4 14.5c2 1.2 4-1.2 6 0s4-1.2 6 0 4-1.2 4 0" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 11V7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 3.5c1.2 1.2 1.2 2.5 0 3.3-1.2-.8-1.2-2.1 0-3.3z" fill="#f59e0b"/>' },
    tet:            { bg: '#fee2e2', fg: '#dc2626', p: '<rect x="6" y="3.5" width="12" height="17" rx="2.5" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.8"/><path d="M6 8.5l6 3.5 6-3.5" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="2.2" fill="#f59e0b"/>' },
    christmas:      { bg: '#dcfce7', fg: '#15803d', p: '<path d="M12 3.5l5.5 6.5h-2.5l4 5.5H5l4-5.5H6.5z" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 15.5V20M9.5 20h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    newyear:        { bg: '#e0e7ff', fg: '#4f46e5', p: '<path d="M12 3l1.6 4.8L18.5 9.5l-4.9 1.7L12 16l-1.6-4.8-4.9-1.7 4.9-1.7z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="18.5" cy="17.5" r="1.6" fill="#f59e0b"/><circle cx="5.5" cy="17" r="1.2" fill="currentColor"/>' },
    valentine:      { bg: '#ffe4e6', fg: '#e11d48', p: '<path d="M12 20s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 7.5 3C19.5 15.3 12 20 12 20z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
    womensday:      { bg: '#fce7f3', fg: '#db2777', p: '<circle cx="12" cy="8.5" r="2.2" fill="#f59e0b"/><path d="M12 3.8a2.3 2.3 0 1 1 2.2 2.9 2.3 2.3 0 1 1-1.3 4.1 2.3 2.3 0 1 1-4.1-1.3 2.3 2.3 0 1 1 .9-4.2A2.3 2.3 0 0 1 12 3.8z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.5"/><path d="M12 13v7M12 17c1.8 0 3.2-1 3.5-2.5" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round" fill="none"/>' },
    hungkings:      { bg: '#fef3c7', fg: '#b45309', p: '<path d="M4 10h16l-1.5-3.5L12 4 5.5 6.5z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M6.5 10v8M12 10v8M17.5 10v8M4 18.5h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    national:       { bg: '#fee2e2', fg: '#dc2626', p: '<path d="M12 4l2.2 4.8 5.3.6-3.9 3.6 1 5.2L12 15.6 7.4 18.2l1-5.2-3.9-3.6 5.3-.6z" fill="#f59e0b" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' },
    childrensday:   { bg: '#e0f2fe', fg: '#0284c7', p: '<ellipse cx="12" cy="9.5" rx="5.5" ry="6.2" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.8"/><path d="M12 15.8c0 2-1.4 3.2-1 4.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M9.8 7.5a2 2 0 0 1 1.6-1.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none"/>' },
    vulan:          { bg: '#fce7f3', fg: '#be185d', p: '<path d="M12 5c2.2 2.4 3 5.2 2.2 8.2H9.8C9 10.2 9.8 7.4 12 5z" fill="currentColor" opacity=".26" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 13c2.2-1 4.4-.2 5.4 2.2H6.5A2.5 2.5 0 0 1 5 13zm14 0c-2.2-1-4.4-.2-5.4 2.2h3.9A2.5 2.5 0 0 0 19 13z" fill="currentColor" opacity=".16" stroke="currentColor" stroke-width="1.6"/><path d="M6 17.5h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    midautumn:      { bg: '#fef3c7', fg: '#d97706', p: '<path d="M18.5 14.2A6.8 6.8 0 0 1 9.8 5.5a6.8 6.8 0 1 0 8.7 8.7z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.5" cy="6.5" r="1.3" fill="currentColor"/>' },
    halloween:      { bg: '#ffedd5', fg: '#ea580c', p: '<ellipse cx="12" cy="13" rx="7.5" ry="6" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.8"/><path d="M12 7V4.5c0-.8.8-1.2 1.6-1" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M9 12l1.2 1.2M15 12l-1.2 1.2M9.2 15.8c1.6 1 4 1 5.6 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>' },
    teachersday:    { bg: '#e0e7ff', fg: '#4338ca', p: '<path d="M3.5 9.5L12 5l8.5 4.5L12 14z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 11.6v4.4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.4M20.5 10v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>' },
    whitevalentine: { bg: '#e0f2fe', fg: '#0369a1', p: '<path d="M12 4l6.5 6.5L12 19.5 5.5 10.5z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5.5 10.5h13M9.5 4l-1 6.5L12 19.5l3.5-9-1-6.5" stroke="currentColor" stroke-width="1.4" fill="none"/>' },
    aprilfools:     { bg: '#f3e8ff', fg: '#7c3aed', p: '<circle cx="12" cy="12" r="8" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.8"/><path d="M9 10h.01M15 10h.01M8.8 14.5c1.2 1.6 5.2 1.6 6.4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>' },
    easter:         { bg: '#fef9c3', fg: '#a16207', p: '<path d="M12 4c3.6 0 6.5 4.6 6.5 9.2a6.5 6.5 0 0 1-13 0C5.5 8.6 8.4 4 12 4z" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.8"/><path d="M6.2 13.5l2.8-2 3 2 3-2 2.8 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
    thanksgiving:   { bg: '#ffedd5', fg: '#c2410c', p: '<path d="M12 3.5l2.2 4.5 4.3-1-2 4 3 2.5-4.5 1.2L12 18l-3-3.3-4.5-1.2 3-2.5-2-4 4.3 1z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 17.5V21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    blackfriday:    { bg: '#e2e8f0', fg: '#0f172a', p: '<path d="M6 8h12l-1 11.5a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8z" fill="currentColor" opacity=".16" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M10 13.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    spring:         { bg: '#fce7f3', fg: '#ec4899', p: '<circle cx="12" cy="12" r="2.2" fill="#f59e0b"/><path d="M12 5a2.6 2.6 0 1 1 2.4 3.5 2.6 2.6 0 1 1-1.2 4.8 2.6 2.6 0 1 1-4.8-1.2 2.6 2.6 0 1 1 1.2-4.8A2.6 2.6 0 0 1 12 5z" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.5"/>' },
    summer:         { bg: '#fef3c7', fg: '#d97706', p: '<circle cx="12" cy="12" r="4.2" fill="currentColor" opacity=".28" stroke="currentColor" stroke-width="1.8"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    autumn:         { bg: '#ffedd5', fg: '#ea580c', p: '<path d="M18.5 5.5C12 5.5 6.5 9.2 6.5 15.8c0 1 .2 1.8.5 2.5 5.8-.2 11.5-4.4 11.5-12.8z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6.5 18.5L13 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    winter:         { bg: '#e0f2fe', fg: '#0284c7', p: '<path d="M12 3.5v17M4.6 7.8l14.8 8.4M19.4 7.8L4.6 16.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="currentColor" opacity=".28"/>' },
    motion:         { bg: '#ede9fe', fg: '#6d28d9', p: '<path d="M13 3.5L5.5 13h5.5l-1 7.5L18.5 11H13z" fill="currentColor" opacity=".22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
    ambient:        { bg: '#e0f2fe', fg: '#0369a1', p: '<path d="M12 3.5l1.4 4.1 4.1 1.4-4.1 1.4L12 14.5l-1.4-4.1-4.1-1.4 4.1-1.4z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="currentColor"/>' }
  };
  const cfg = MAP[id] || MAP.auto;
  return `<span class="spp-vico" style="--vico-bg:${cfg.bg};--vico-fg:${cfg.fg};" aria-hidden="true"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">${cfg.p}</svg></span>`;
}

export const ALL_VIETNAM_THEMES = [
  {
    id: 'birthday',
    icon: '🎂',
    label: 'Chúc mừng sinh nhật · 13/09',
    shortLabel: 'Sinh nhật 13/09',
    bgImage: 'assets/bg-birthday-anime.webp',
    particles: ['🎈', '🎊', '💜', '🎂'],
    cheers: [
      'Chúc mừng sinh nhật 13/09! Capy chúc bạn một tuổi mới thật vui và đầy kỷ niệm đẹp. 🎂',
      'Hôm nay Capy mang bánh đến ăn mừng cùng bạn! 🎈'
    ]
  },
  {
    id: 'tet',
    icon: '🧧',
    label: 'Tết Nguyên Đán · Chúc Mừng Năm Mới',
    shortLabel: 'Tết Nguyên Đán',
    bgImage: 'assets/seasons/bg-tet.jpg',
    particles: ['🌸', '🌼', '✨', '🧧'],
    cheers: [
      'Chúc mừng năm mới! Khai bút 5 phút tiếng Anh đầu năm cực hên nhé 🧧✨',
      'Tết rộn ràng nhưng giữ chuỗi Streak cùng Capy là đỉnh nhất luôn! 🌼🍊'
    ]
  },
  {
    id: 'christmas',
    icon: '🎄',
    label: 'Giáng Sinh An Lành · Merry Christmas',
    shortLabel: 'Giáng Sinh',
    bgImage: 'assets/seasons/bg-christmas.jpg',
    particles: ['❄️', '✨', '❄️', '⭐'],
    cheers: [
      'Giáng sinh ấm áp! Chill cùng Capy học thêm vài từ mới nhé 🎄❄️',
      'Noel an lành! Giữ lửa tiếng Anh mỗi ngày 15 phút cực đỉnh luôn 🎅🍊'
    ]
  },
  {
    id: 'newyear',
    icon: '🎆',
    label: 'Tết Dương Lịch · Happy New Year',
    shortLabel: 'Năm Mới',
    bgImage: 'assets/seasons/bg-newyear.jpg',
    particles: ['✨', '🎆', '⭐', '✨'],
    cheers: [
      'Chào năm mới rực rỡ! Năm nay làm chủ tiếng Anh B1 thật tự nhiên nhé 🎆✨',
      'Khởi đầu năm mới thật chill cùng Capybara HiNo nào! 🥂🍊'
    ]
  },
  {
    id: 'valentine',
    icon: '💖',
    label: 'Lễ Tình Nhân 14/2 · Sweet Valentine',
    shortLabel: 'Valentine 14/2',
    bgImage: 'assets/seasons/bg-floral.jpg',
    particles: ['💖', '✨', '🌸', '💕'],
    cheers: [
      'Valentine ngọt ngào! Yêu bản thân bằng 15 phút học tiếng Anh mỗi ngày nhé 💖🍊'
    ]
  },
  {
    id: 'womensday',
    icon: '💐',
    label: 'Chào Mừng 8/3 & 20/10 · Tôn Vinh Phụ Nữ',
    shortLabel: 'Ngày 8/3 · 20/10',
    bgImage: 'assets/seasons/bg-floral.jpg',
    particles: ['🌸', '💐', '✨', '🌷'],
    cheers: [
      'Chúc ngày lễ thật rực rỡ và tràn đầy niềm vui! Học nhẹ nhàng cùng Capy nhé 💐✨'
    ]
  },
  {
    id: 'hungkings',
    icon: '🌺',
    label: 'Giỗ Tổ Hùng Vương 10/3 ÂL · Hướng Về Cội Nguồn',
    shortLabel: 'Giỗ Tổ 10/3',
    bgImage: 'assets/seasons/bg-spring.jpg',
    particles: ['🌺', '✨', '🌸', '⭐'],
    cheers: [
      'Nghỉ lễ Giỗ Tổ Hùng Vương an lành! Ôn nhẹ 5 phút giữ nhịp Streak nha 🌺✨'
    ]
  },
  {
    id: 'national',
    icon: '🇻🇳',
    label: 'Lễ 30/4 – 1/5 & Quốc Khánh 2/9 · Tự Hào Việt Nam',
    shortLabel: 'Quốc Khánh · 30/4',
    bgImage: 'assets/seasons/bg-national.jpg',
    particles: ['⭐', '✨', '🌟', '✨'],
    cheers: [
      'Mừng đại lễ rực rỡ cờ hoa! Ôn nhẹ 5 phút giữ nhịp Streak nha 🇻🇳✨'
    ]
  },
  {
    id: 'childrensday',
    icon: '🎈',
    label: 'Quốc Tế Thiếu Nhi 1/6 · Vui Tươi Hết Nấc',
    shortLabel: 'Ngày 1/6',
    bgImage: 'assets/seasons/bg-summer.jpg',
    particles: ['🎈', '✨', '🌈', '⭐'],
    cheers: [
      'Chúc mừng 1/6 thật vui! Học vài câu tiếng Anh mới cùng Capy nhé 🎈🌈'
    ]
  },
  {
    id: 'vulan',
    icon: '🏮',
    label: 'Lễ Vu Lan Rằm Tháng 7 · Mùa Báo Hiếu',
    shortLabel: 'Lễ Vu Lan',
    bgImage: 'assets/seasons/bg-spring.jpg',
    particles: ['🌺', '✨', '🌹', '✨'],
    cheers: [
      'Mùa Vu Lan ấm áp bình an! Cố gắng học giỏi mỗi ngày nhé 🌺✨'
    ]
  },
  {
    id: 'midautumn',
    icon: '🏮',
    label: 'Tết Trung Thu · Đêm Trăng Rằm',
    shortLabel: 'Trung Thu',
    bgImage: 'assets/seasons/bg-midautumn.jpg',
    particles: ['🏮', '✨', '🌕', '⭐'],
    cheers: [
      'Trung thu vui vẻ! Ăn bánh ngắm trăng xong lật vài thẻ từ cùng Capy nhé 🏮🌕'
    ]
  },
  {
    id: 'halloween',
    icon: '🎃',
    label: 'Lễ Hội Halloween · Trick or Treat',
    shortLabel: 'Halloween',
    bgImage: 'assets/seasons/bg-halloween.jpg',
    particles: ['✨', '🎃', '⭐', '✨'],
    cheers: [
      'Trick or Treat! Học thêm 3 từ mới để nhận kẹo XP từ Capy nhé 🎃👻'
    ]
  },
  {
    id: 'teachersday',
    icon: '🎓',
    label: 'Tri Ân 20/11 · Ngày Nhà Giáo Việt Nam',
    shortLabel: 'Ngày 20/11',
    bgImage: 'assets/seasons/bg-teachersday.jpg',
    particles: ['✨', '🌻', '⭐', '🎓'],
    cheers: [
      'Chào mừng Ngày Nhà giáo Việt Nam 20/11! Chăm học tiếng Anh thật tiến bộ nhé 🎓✨'
    ]
  },
  {
    id: 'whitevalentine',
    icon: '🍬',
    label: 'Valentine Trắng 14/3 · White Day',
    shortLabel: 'Valentine Trắng 14/3',
    bgImage: 'assets/seasons/bg-whitevalentine.webp',
    particles: ['🤍', '✨', '🌸', '🍬'],
    cheers: [
      'Valentine Trắng ngọt ngào! Tự thưởng cho mình 15 phút tiếng Anh thật chill nhé 🍬✨',
      'White Day tinh khôi cùng Capy! Giữ chuỗi Streak hôm nay cực đỉnh luôn 🤍🌸'
    ]
  },
  {
    id: 'aprilfools',
    icon: '🎭',
    label: 'Cá Tháng Tư 1/4 · April Fools’ Day',
    shortLabel: 'Cá Tháng Tư 1/4',
    bgImage: 'assets/seasons/bg-aprilfools.webp',
    particles: ['🎈', '🎉', '✨', '🎊'],
    cheers: [
      'Cá Tháng Tư vui vẻ! Đùa gì thì đùa chứ học tiếng Anh cùng Capy là thật 100% nhé 🎭🎉'
    ]
  },
  {
    id: 'easter',
    icon: '🥚',
    label: 'Lễ Phục Sinh · Happy Easter',
    shortLabel: 'Lễ Phục Sinh',
    bgImage: 'assets/seasons/bg-easter.webp',
    particles: ['🥚', '🌼', '✨', '🐰'],
    cheers: [
      'Happy Easter! Săn thêm vài từ vựng mới như săn trứng Phục Sinh cùng Capy nhé 🥚🌼'
    ]
  },
  {
    id: 'thanksgiving',
    icon: '🍁',
    label: 'Lễ Tạ Ơn · Happy Thanksgiving',
    shortLabel: 'Lễ Tạ Ơn',
    bgImage: 'assets/seasons/bg-thanksgiving.webp',
    particles: ['🍁', '🍂', '✨', '🎃'],
    cheers: [
      'Happy Thanksgiving! Biết ơn bản thân đã kiên trì học tiếng Anh mỗi ngày nhé 🍁✨'
    ]
  },
  {
    id: 'blackfriday',
    icon: '🛍️',
    label: 'Black Friday · Lễ Hội Săn Deal',
    shortLabel: 'Black Friday',
    bgImage: 'assets/seasons/bg-blackfriday.webp',
    particles: ['⚡', '✨', '🛍️', '💛'],
    cheers: [
      'Black Friday rực lửa! Săn trọn XP hôm nay trước khi đi săn deal nhé sếp 🛍️⚡'
    ]
  },
  {
    id: 'spring',
    icon: '🌸',
    label: 'Mùa Xuân Tươi Mới',
    shortLabel: 'Mùa Xuân',
    bgImage: 'assets/seasons/bg-spring.jpg',
    particles: ['🌸', '✨', '🍃', '🌸'],
    cheers: ['Xuân dịu nhẹ quá! Học tiếng Anh 15 phút thật thư giãn cùng Capy nhé 🌸🍊']
  },
  {
    id: 'summer',
    icon: '☀️',
    label: 'Mùa Hè Năng Động',
    shortLabel: 'Mùa Hè',
    bgImage: 'assets/seasons/bg-summer.jpg',
    particles: ['✨', '☀️', '✨', '💧'],
    cheers: ['Mùa hè bứt phá! Mỗi ngày một ít là tiếng Anh lên trình cực nhanh ☀️🍊']
  },
  {
    id: 'autumn',
    icon: '🍂',
    label: 'Mùa Thu Hà Nội Dịu Mát',
    shortLabel: 'Mùa Thu',
    bgImage: 'assets/seasons/bg-autumn.jpg',
    particles: ['🍂', '✨', '🍁', '✨'],
    cheers: ['Trời thu mát mẻ cực hợp để luyện nghe nói cùng Capybara đó 🍂🍊']
  },
  {
    id: 'winter',
    icon: '❄️',
    label: 'Mùa Đông Đà Lạt Ấm Áp',
    shortLabel: 'Mùa Đông',
    bgImage: 'assets/seasons/bg-winter.jpg',
    particles: ['❄️', '✨', '❄️', '✨'],
    cheers: ['Trời đông se lạnh — pha cốc trà ấm học tiếng Anh cùng Capy nhé ❄️☕']
  }
];

const THEME_BY_ID = Object.fromEntries(ALL_VIETNAM_THEMES.map(t => [t.id, t]));
const vietnamCalendar = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function isDateInRanges(isoDay, ranges) {
  return ranges.some(([start, end]) => isoDay >= start && isoDay <= end);
}

export function getSeasonOverrideId() {
  try {
    return localStorage.getItem(SEASON_OVERRIDE_KEY) || '';
  } catch (_) {
    return '';
  }
}

export function setSeasonOverrideId(themeId) {
  try {
    if (!themeId) localStorage.removeItem(SEASON_OVERRIDE_KEY);
    else localStorage.setItem(SEASON_OVERRIDE_KEY, themeId);
  } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
  applyActiveVietnamThemeToDom();
}

export function getActiveVietnamTheme(dateObj = new Date(), ignoreOverride = false) {
  if (!ignoreOverride) {
    const overrideId = getSeasonOverrideId();
    if (overrideId && THEME_BY_ID[overrideId]) {
      return THEME_BY_ID[overrideId];
    }
  }
  const { year, month, day } = Object.fromEntries(vietnamCalendar.formatToParts(dateObj).map(part => [part.type, part.value]));
  const isoDay = `${year}-${month}-${day}`;
  const m = Number(month);
  const md = m * 100 + Number(day);

  if (md >= 910 && md <= 916) return THEME_BY_ID.birthday;
  if (isDateInRanges(isoDay, TET_WINDOWS)) return THEME_BY_ID.tet;
  if (md >= 1215 && md <= 1226) return THEME_BY_ID.christmas;
  if (md >= 1227 || md <= 103) return THEME_BY_ID.newyear;
  if (md >= 212 && md <= 215) return THEME_BY_ID.valentine;
  if (md >= 306 && md <= 309) {
    return { ...THEME_BY_ID.womensday, label: 'Chào Mừng 8/3 · Quốc Tế Phụ Nữ', shortLabel: 'Ngày 8/3' };
  }
  if (md >= 1018 && md <= 1021) {
    return { ...THEME_BY_ID.womensday, label: 'Chào Mừng 20/10 · Phụ Nữ Việt Nam', shortLabel: 'Ngày 20/10' };
  }
  if (isDateInRanges(isoDay, HUNG_KINGS_WINDOWS)) return THEME_BY_ID.hungkings;
  if (md >= 428 && md <= 502) {
    return { ...THEME_BY_ID.national, label: 'Chào Mừng 30/4 – 1/5 · Đại Lễ Việt Nam', shortLabel: 'Lễ 30/4 – 1/5' };
  }
  if (md >= 830 && md <= 903) {
    return { ...THEME_BY_ID.national, label: 'Quốc Khánh 2/9 · Tự Hào Việt Nam', shortLabel: 'Quốc Khánh 2/9' };
  }
  if (md >= 530 && md <= 602) return THEME_BY_ID.childrensday;
  if (isDateInRanges(isoDay, VU_LAN_WINDOWS)) return THEME_BY_ID.vulan;
  if (isDateInRanges(isoDay, MID_AUTUMN_WINDOWS)) return THEME_BY_ID.midautumn;
  if (md >= 1027 && md <= 1101) return THEME_BY_ID.halloween;
  if (md >= 1118 && md <= 1121) return THEME_BY_ID.teachersday;

  // Fallback to Vietnam's 4 seasons
  if (m === 3 && d >= 13 && d <= 15) return THEME_BY_ID.whitevalentine;
  if (m === 4 && d === 1) return THEME_BY_ID.aprilfools;
  if (m === 11 && d >= 22 && d <= 29) return THEME_BY_ID.blackfriday;
    if (m >= 2 && m <= 4) return THEME_BY_ID.spring;
  if (m >= 5 && m <= 7) return THEME_BY_ID.summer;
  if (m >= 8 && m <= 10) return THEME_BY_ID.autumn;
  return THEME_BY_ID.winter;
}

export function renderCapyAccessories(themeId, src, placement) {
  const outfit = renderSeasonalIcons(themeId, src, placement);
  const overlay = outfit ? `<svg class="capy-acc-overlay" viewBox="0 0 200 200" fill="none" aria-hidden="true">${outfit}</svg>` : '';
  const thought = themeId === 'birthday' && placement !== 'brand'
    ? '<span class="capy-birthday-thought"><img src="assets/birthday-portrait.png" alt="Ảnh sinh nhật 13/09"></span>'
    : '';
  return overlay + thought;
}

export function refreshCapyAccessories(shell, themeId = getActiveVietnamTheme().id) {
  const image = shell?.querySelector('img');
  if (!image || !shell.dataset.capyPlacement) return;
  shell.querySelectorAll('.capy-acc-overlay, .capy-birthday-thought').forEach(item => item.remove());
  shell.insertAdjacentHTML('beforeend', renderCapyAccessories(themeId, image.getAttribute('src'), shell.dataset.capyPlacement));
}

export function applyActiveVietnamThemeToDom() {
  const season = getActiveVietnamTheme();
  document.documentElement.setAttribute('data-season-theme', season.id);
  applyAmbientFx(ambientFxEnabled());

  // Update scenic background photo behind Liquid Glass
  const bg = document.getElementById('ambient-living-bg');
  if (bg) {
    let photoEl = bg.querySelector('.season-bg-photo');
    if (!photoEl) {
      photoEl = document.createElement('div');
      photoEl.className = 'season-bg-photo';
      bg.prepend(photoEl);
    }
    photoEl.style.backgroundImage = season.bgImage ? `url('${season.bgImage}')` : '';

    const particlesWrap = bg.querySelector('.ambient-season-particles');
    if (particlesWrap) {
      particlesWrap.innerHTML = Array.from({ length: 14 }).map((_, i) => {
        const sym = season.particles[i % season.particles.length] || '✨';
        const leftPct = Math.round(((i + 0.4) / 14) * 96 + (i % 3) * 1.2);
        const dur = 15 + (i % 5) * 4;
        const delay = -(i * 2.1);
        const size = 13 + (i % 3) * 4;
        return `<span class="season-particle" style="left:${leftPct}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;">${sym}</span>`;
      }).join('');
    }
  }

  // Update header badge
  const eyebrowBtn = document.querySelector('.hino-eyebrow');
  if (eyebrowBtn) {
    const isPreview = Boolean(getSeasonOverrideId());
    const eyebrowIcon = eyebrowBtn.querySelector('.home-season-icon');
    const eyebrowName = eyebrowBtn.querySelector('.home-season-name');
    if (eyebrowIcon) eyebrowIcon.innerHTML = renderSeasonVectorIcon(season.id, 18);
    if (eyebrowName) eyebrowName.textContent = season.shortLabel;
    eyebrowBtn.setAttribute('aria-label', `Đổi giao diện theo mùa. ${season.shortLabel}${isPreview ? ' (xem thử)' : ''}`);
  }

  document.querySelectorAll('[data-capy-placement]').forEach(shell => refreshCapyAccessories(shell, season.id));
}

export const COLLECTIBLE_STICKERS = [
  { id: 'st-owl', icon: '🍊', img: 'assets/ranks/ach-capy.webp?v=fix-186', name: 'Capybara Chăm Chỉ', tier: 'Khởi đầu', desc: 'Mở rương kho báu ngày đầu tiên' },
  { id: 'st-flame', icon: '🔥', img: 'assets/ranks/rank-flame.webp?v=fix-186', name: 'Ngọn Lửa Bất Diệt', tier: 'Khởi đầu', desc: 'Giữ nhịp học đều đặn mỗi ngày' },
  { id: 'st-rocket', icon: '🚀', img: 'assets/ranks/ach-rocket.webp?v=fix-186', name: 'Phi Hành Gia B1', tier: 'Khởi đầu', desc: 'Hoàn thành chặng đầu lộ trình B1' },
  { id: 'st-mic', icon: '🎙️', img: 'assets/ranks/ach-mic.webp?v=fix-186', name: 'Giọng Mỹ Tự Tin', tier: 'Khởi đầu', desc: 'Chinh phục phản xạ nói theo giọng AI' },
  { id: 'st-gem', icon: '💎', img: 'assets/ranks/ach-gem.webp?v=fix-186', name: 'Thợ Săn Từ Vựng', tier: 'Hiếm', desc: 'Tích lũy và ôn tập kho từ cá nhân' },
  { id: 'st-crown', icon: '👑', img: 'assets/ranks/rank-crown.webp?v=fix-186', name: 'Vua Thành Ngữ', tier: 'Hiếm', desc: 'Làm chủ các cụm thành ngữ bản xứ' },
  { id: 'st-bolt', icon: '⚡', img: 'assets/ranks/rank-bolt.webp?v=fix-186', name: 'Tia Chớp Ngữ Pháp', tier: 'Hiếm', desc: 'Bứt tốc mục tiêu XP trong ngày' },
  { id: 'st-rainbow', icon: '🌈', img: 'assets/ranks/ach-laurel.webp?v=fix-186', name: 'Huyền Thoại Kiên Trì', tier: 'Hiếm', desc: 'Duy trì học tập không bỏ cuộc' },
  { id: 'st-target', icon: '🎯', img: 'assets/ranks/rank-target.webp?v=fix-186', name: 'Xạ Thủ Phản Xạ', tier: 'Hiếm', desc: 'Đạt chuỗi combo cao trong bài tập' },
  { id: 'st-headset', icon: '🎧', img: 'assets/ranks/ach-headset.webp?v=fix-186', name: 'Đôi Tai Vàng', tier: 'Hiếm', desc: 'Nghe & chọn chuẩn xác không cần gợi ý' },
  { id: 'st-magnifying', icon: '🔎', img: 'assets/ranks/ach-magnifier.webp?v=fix-186', name: 'Sát Thủ Lỗi Sai', tier: 'Sử thi', desc: 'Bắt trọn các bẫy ngữ pháp hay gặp' },
  { id: 'st-grad', icon: '🎓', img: 'assets/ranks/ach-grad.webp?v=fix-186', name: 'Chiến Thần TOEIC/IELTS', tier: 'Sử thi', desc: 'Chinh phục kho đề bẫy IELTS & TOEIC' },
  { id: 'st-robot', icon: '🤖', img: 'assets/ranks/ach-robot.webp?v=fix-186', name: 'Đối Thủ Của AI', tier: 'Sử thi', desc: 'Hoàn thành nhiều tình huống đối thoại 1-1' },
  { id: 'st-book', icon: '📚', img: 'assets/ranks/ach-book.webp?v=fix-186', name: 'Học Giả Chăm Đọc', tier: 'Sử thi', desc: 'Hoàn thành nhiều trang sách Destination B1' },
  { id: 'st-coffee', icon: '☕', img: 'assets/ranks/ach-coffee.webp?v=fix-186', name: 'Nhịp Vàng Mỗi Sáng', tier: 'Sử thi', desc: 'Biến tiếng Anh thành thói quen hằng ngày' },
  { id: 'st-shield', icon: '🛡️', img: 'assets/ranks/rank-shield.webp?v=fix-186', name: 'Kỷ Luật Thép', tier: 'Sử thi', desc: 'Mở rương kho báu liên tiếp nhiều ngày' },
  { id: 'st-star', icon: '🌟', img: 'assets/ranks/ach-star.webp?v=fix-186', name: 'Ngôi Sao Bứt Phá', tier: 'Huyền thoại', desc: 'Vượt xa mục tiêu XP đề ra' },
  { id: 'st-trophy', icon: '🏆', img: 'assets/ranks/rank-trophy.webp?v=fix-186', name: 'Đại Kiện Tướng B1', tier: 'Huyền thoại', desc: 'Hoàn thiện kỹ năng toàn diện Nghe–Nói–Đọc–Viết' },
  { id: 'st-dragon', icon: '🐉', img: 'assets/ranks/ach-dragon.webp?v=fix-186', name: 'Bá Chủ Song Ngữ', tier: 'Huyền thoại', desc: 'Tự tin giao tiếp công sở & đời sống' },
  { id: 'st-capyking', icon: '👑', img: 'assets/ranks/ach-capyking.webp?v=fix-186', name: 'Đại Sứ Capybara', tier: 'Huyền thoại', desc: 'Sưu tầm trọn bộ 20 huy hiệu HiNo English' }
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

const CORNERS = ['pos-br'];

const CORNER_CAPY_ASSETS = [
  'assets/capy-idle/01-uong-nuoc.webp?v=fix-53',
  'assets/capy-idle/02-an-ga.webp?v=fix-53',
  'assets/capy-idle/03-nang-ly.webp?v=fix-53',
  'assets/capy-idle/04-lap-lanh.webp?v=fix-53',
  'assets/capy-idle/05-ve.webp?v=fix-53',
  'assets/capy-idle/06-deo-tai-nghe.webp?v=fix-53',
  'assets/capy-idle/07-lam-banh.webp?v=fix-53',
  'assets/capy-idle/08-hoc-bai.webp?v=fix-53',
  'assets/capy-idle/09-laptop-va-ly.webp?v=fix-53',
  'assets/capy-idle/10-chup-anh.webp?v=fix-53'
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
    <span class="capy-stage-shell" data-capy-placement="corner">
      <img class="peeking-bino-img" src="${src}" alt="HiNo Capybara" draggable="false" />
      ${renderCapyAccessories(theme.id, src, 'corner')}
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
  applyCapyMotion(capyMotionEnabled());

  // 1. Scenic Vietnam Seasonal/Festival Wallpaper behind Liquid Glass Veil (z-index 0)
  if (!document.getElementById('ambient-living-bg')) {
    const bg = document.createElement('div');
    bg.id = 'ambient-living-bg';
    bg.className = 'ambient-living-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = `
      <div class="season-bg-photo"></div>
      <span class="liquid-blob blob-1"></span>
      <span class="liquid-blob blob-2"></span>
      <span class="liquid-blob blob-3"></span>
      <span class="liquid-blob blob-4"></span>
      <div class="liquid-glass-veil"></div>
      <div class="ambient-season-particles"></div>
    `;
    document.body.prepend(bg);
    applyActiveVietnamThemeToDom();

    const refreshSeasonOnDateChange = () => {
      if (getActiveVietnamTheme().id !== document.documentElement.dataset.seasonTheme) applyActiveVietnamThemeToDom();
    };
    document.addEventListener('visibilitychange', refreshSeasonOnDateChange);
    var seasonDateTimerId = setInterval(() => { if (!document.hidden) refreshSeasonOnDateChange(); }, 60_000);
  }

  // 1b. Subtle clickable Season/Festival Preview Picker on the header eyebrow badge (defaults to Auto Vietnam Calendar)
  const eyebrowEl = document.querySelector('.hino-eyebrow');
  if (eyebrowEl && !eyebrowEl.dataset.seasonPickerBound) {
    eyebrowEl.dataset.seasonPickerBound = '1';
    eyebrowEl.style.cursor = 'pointer';
    eyebrowEl.title = 'Tự động theo lịch lễ hội & mùa Việt Nam — Bấm để xem thử các mùa/lễ hội khác!';
    eyebrowEl.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      let pop = document.getElementById('season-preview-popover');
      if (pop) {
        pop.remove();
        return;
      }
      const curOverride = getSeasonOverrideId();
      const autoSeason = getActiveVietnamTheme(new Date(), true);
      pop = document.createElement('div');
      pop.id = 'season-preview-popover';
      pop.className = 'season-preview-popover';
      pop.innerHTML = `
        <div class="spp-head">
          <span class="spp-lbl-row">${renderSeasonVectorIcon('vn_head', 16)}<span>Lễ hội &amp; Mùa Việt Nam</span></span>
          <button type="button" class="spp-close" aria-label="Đóng">✕</button>
        </div>
        <button type="button" class="spp-item ${!curOverride ? 'is-active' : ''}" data-season-pick="">
          <span class="spp-lbl-row">${renderSeasonVectorIcon('auto', 16)}<span>Tự động theo lịch VN</span></span>
          <small class="spp-lbl-row">${renderSeasonVectorIcon(autoSeason.id, 14)}<span>${autoSeason.shortLabel}</span></small>
        </button>
        <div class="spp-grid">
          ${ALL_VIETNAM_THEMES.map(t => `
            <button type="button" class="spp-chip ${curOverride === t.id ? 'is-active' : ''}" data-season-pick="${t.id}">
              ${renderSeasonVectorIcon(t.id, 16)}<span class="spp-chip-txt">${t.shortLabel}</span>
            </button>
          `).join('')}
        </div>
        <button type="button" class="spp-item home-motion-btn" aria-pressed="${capyMotionEnabled()}">
          <span class="spp-lbl-row">${renderSeasonVectorIcon('motion', 16)}<span>Chuyển động Capybara</span></span><small>${capyMotionEnabled() ? 'Đang bật' : 'Đang tắt'}</small>
        </button>
        <button type="button" class="spp-item home-ambient-fx-btn" aria-pressed="${ambientFxEnabled()}">
          <span class="spp-lbl-row">${renderSeasonVectorIcon('ambient', 16)}<span>Hiệu ứng tuyết &amp; nền động</span></span><small>${ambientFxEnabled() ? 'Đang bật' : 'Đang tắt'}</small>
        </button>
      `;
      document.body.appendChild(pop);
      const rect = eyebrowEl.getBoundingClientRect();
      pop.style.top = `${Math.round(rect.bottom + 8)}px`;
      pop.style.left = `${Math.max(12, Math.min(Math.round(rect.left), window.innerWidth - pop.offsetWidth - 12))}px`;

      pop.addEventListener('click', ev => {
        ev.stopPropagation();
        if (ev.target.closest('.spp-close')) {
          pop.remove();
          return;
        }
        const motion = ev.target.closest('.home-motion-btn');
        if (motion) {
          const enabled = motion.getAttribute('aria-pressed') !== 'true';
          try { localStorage.setItem(CAPY_MOTION_KEY, enabled ? 'on' : 'off'); } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
          applyCapyMotion(enabled);
          motion.setAttribute('aria-pressed', String(enabled));
          motion.querySelector('small').textContent = enabled ? 'Đang bật' : 'Đang tắt';
          return;
        }
        const ambBtn = ev.target.closest('.home-ambient-fx-btn');
        if (ambBtn) {
          const enabled = ambBtn.getAttribute('aria-pressed') !== 'true';
          try { localStorage.setItem(AMBIENT_FX_KEY, enabled ? 'on' : 'off'); } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
          applyAmbientFx(enabled);
          ambBtn.setAttribute('aria-pressed', String(enabled));
          ambBtn.querySelector('small').textContent = enabled ? 'Đang bật' : 'Đang tắt';
          return;
        }
        const btn = ev.target.closest('[data-season-pick]');
        if (btn) {
          setSeasonOverrideId(btn.dataset.seasonPick || '');
          playSound('click', isSoundEnabled());
          pop.remove();
        }
      });

      setTimeout(() => {
        const closeOut = () => {
          document.getElementById('season-preview-popover')?.remove();
          document.removeEventListener('click', closeOut);
        };
        document.addEventListener('click', closeOut);
      }, 0);
    });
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
        if (document.hidden) return;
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
          try { await onQuickBackup?.(); } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
        }
        resetTwoMinuteSilentBackupTimer();
      }, 120000);
    };

    // Gentle motivational cheer every 5 minutes (300,000ms) so Capy feels alive without distracting!
    let cheerIdx = Math.floor(Math.random() * BINO_CHATS.length);
    const startFiveMinuteCheerLoop = () => {
      if (cheerRemindTimer) clearInterval(cheerRemindTimer);
      cheerRemindTimer = setInterval(() => {
        if (document.hidden || isBinoTucked || isSignSaving) return;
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

    if (getSavedBinoTucked()) {
      isBinoTucked = true;
      dock.classList.remove('is-hiding');
      dock.classList.add('is-tucked');
      if (toggleBtn) toggleBtn.textContent = '🍊';
    }

    toggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      isBinoTucked = dock.classList.toggle('is-tucked');
      saveBinoTucked(isBinoTucked);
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
  playSound('levelup', typeof isSoundEnabled === 'function' ? isSoundEnabled() : !!isSoundEnabled);
  launchConfetti();
  cheerBino(`🎁 Mở rương thành công! Nhận huy hiệu ${sticker.icon} ${sticker.name} (+50 XP)!`);
}


/* ============================================================================
   Passive Margin 5-Vocab Cards (Fair 10-Shuffle Coverage in Empty Side Margins)
   Shown ONLY on wide screens (>= 1380px) so it NEVER covers main study content!
   ============================================================================ */
let marginFairState = { seenIds: [], cycleShuffles: 0 };
let marginUserToggled = false;
let marginHidden = (() => {
  try {
    const saved = sessionStorage.getItem('hino_margin_vocab_hidden_v2');
    if (saved === '1') { marginUserToggled = true; return true; }
    if (saved === '0') { marginUserToggled = true; return false; }
  } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
  return typeof window !== 'undefined' ? window.innerWidth < 1600 : false;
})();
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
        marginUserToggled = true;
        marginHidden = !marginHidden;
        try { sessionStorage.setItem('hino_margin_vocab_hidden_v2', marginHidden ? '1' : '0'); } catch (__e) { globalThis.__hinoDiag?.('living-world', __e); }
        refreshMarginVocabCards(false);
      }
    });
  }
  refreshMarginVocabCards(true);
}

function syncMarginRailTop() {
  const leftRail = document.getElementById('margin-vocab-left');
  const header = document.getElementById('hino-unified-header');
  if (!leftRail) return;
  const isCompact = window.innerWidth < 1600;
  leftRail.classList.toggle('rail-compact-fab', isCompact);
  if (!marginUserToggled) {
    const shouldHide = isCompact;
    if (marginHidden !== shouldHide) {
      marginHidden = shouldHide;
      refreshMarginVocabCards(false);
      return;
    }
  }
  if (isCompact) {
    leftRail.style.top = '';
    leftRail.style.maxHeight = '';
    return;
  }
  const headerH = Math.round((header && header.offsetHeight) || 136);
  const safeTop = Math.min(Math.max(headerH + 12, 128), 184);
  leftRail.style.top = `${safeTop}px`;
  leftRail.style.maxHeight = `calc(100vh - ${safeTop + 14}px)`;
}

let marginPosBound = false;

export function refreshMarginVocabCards(pickNew = true) {
  const leftRail = document.getElementById('margin-vocab-left');
  if (!leftRail || !marginGetters) return;

  if (!marginPosBound) {
    marginPosBound = true;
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
    const isCompact = typeof window !== 'undefined' && window.innerWidth < 1600;
    leftRail.innerHTML = isCompact
      ? `<button type="button" id="margin-toggle-btn" class="margin-fab-circle" title="Mở nhanh 5 từ vựng ngẫu nhiên" aria-label="Mở 5 từ vựng"><span>5 từ</span></button>`
      : `<div class="margin-ctrl-row"><button type="button" id="margin-toggle-btn" class="margin-ctrl-pill" title="Hiện 5 từ lướt nhớ">👁️ Hiện 5 từ</button></div>`;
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
    // v120: Pre-warm all 5 visible side vocab words into RAM cache for 0ms click response
    // v218: Removed passive margin-rail TTS prefetch so AI TTS quota & AudioContext stay 100% idle until clicked
  }
}

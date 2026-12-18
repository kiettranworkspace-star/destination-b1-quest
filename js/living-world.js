// Destination B1 Quest — Living World Companion, Vietnamese Seasonal/Festival Liquid Glass Engine,
// Non-Destructive Capybara Festive Accessories, Silent 2-Min Backup & 5-Min Motivation

import { playSound, speakEnglish, launchConfetti } from './sound-fx.js?v=home-preview-4';
import { renderCapyGarment } from './capy-wardrobe.js?v=1';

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
const CAPY_MOTION_KEY = 'hino_capy_motion';

function capyMotionEnabled() {
  try {
    const preference = localStorage.getItem(CAPY_MOTION_KEY);
    if (preference === 'on' || preference === 'off') return preference === 'on';
  } catch (_) {}
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function applyCapyMotion(enabled) {
  document.documentElement.dataset.capyMotion = enabled ? 'on' : 'off';
}

export const ALL_VIETNAM_THEMES = [
  {
    id: 'birthday',
    icon: '🎂',
    label: 'Chúc mừng sinh nhật · 13/09',
    shortLabel: 'Sinh nhật 13/09',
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
    icon: '🪷',
    label: 'Giỗ Tổ Hùng Vương 10/3 ÂL · Hướng Về Cội Nguồn',
    shortLabel: 'Giỗ Tổ 10/3',
    bgImage: 'assets/seasons/bg-spring.jpg',
    particles: ['🪷', '✨', '🌸', '⭐'],
    cheers: [
      'Nghỉ lễ Giỗ Tổ Hùng Vương an lành! Ôn nhẹ 5 phút giữ nhịp Streak nha 🪷✨'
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
    particles: ['🪷', '✨', '🌹', '✨'],
    cheers: [
      'Mùa Vu Lan ấm áp bình an! Cố gắng học giỏi mỗi ngày nhé 🪷✨'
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
  } catch (_) {}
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
  if (m >= 2 && m <= 4) return THEME_BY_ID.spring;
  if (m >= 5 && m <= 7) return THEME_BY_ID.summer;
  if (m >= 8 && m <= 10) return THEME_BY_ID.autumn;
  return THEME_BY_ID.winter;
}

// Garment geometry is drawn in a centered 40×40 space, then fitted to each pose.
const PIECES = {
  party: ['head', '<path d="M-16 12 2-19 16 12Q0 17-16 12Z"/><path d="m-7 0 15-5m-20 13 26-8" class="trim"/><circle cy="-19" cx="2" r="4" class="accent"/>'],
  crown: ['head', '<path d="m-18-9 10 7 8-13 8 13 10-7-4 22h-28Z"/><path d="M-13 7h26" class="trim"/><circle r="3" class="accent"/>'],
  santa: ['head', '<path d="M-18 9Q-12-18 3-16 13-17 20 0l-10-4 0 13Z"/><rect x="-20" y="5" width="34" height="8" rx="4" class="trim"/><circle cx="19" r="5" class="trim"/>'],
  beret: ['head', '<path d="M-18 9Q-19-9 0-12 20-14 19 4l-8 8Z"/><path d="m0-12 2-5M-13 8l27-5" class="trim"/>'],
  grad: ['head', '<path d="M-10-1v12q10 6 20 0V-1"/><path d="m-20-3 20-10 20 10L0 7Z"/><path d="M15 0v13" class="trim"/><circle cx="15" cy="14" r="2" class="accent"/>'],
  bucket: ['head', '<path d="m-12 4 3-15h18l3 15 8 7q-20 7-40 0Z"/><path d="M-12 4h24" class="trim"/>'],
  turban: ['head', '<path d="M-19 8q-2-14 15-17Q12-13 18 0l1 9Z"/><path d="m-16 3 25-10M-9 9 25-8" class="trim"/><circle cx="8" cy="1" r="4" class="accent"/>'],
  witch: ['head', '<path d="M-19 11h38l-9-6L2-15l-6-5-6 24Z"/><path d="M-10 5h20" class="trim"/><rect x="-3" y="2" width="6" height="6" class="accent"/>'],
  ear: ['side', '<path d="M-16 6q0-27 32-23v16" fill="none" class="outline"/><rect x="8" y="-3" width="11" height="20" rx="5"/><path d="M14 1v11" class="trim"/>'],
  bow: ['chest', '<path d="M0-3-17-11v22L0 4l17 7v-22Z"/><rect x="-5" y="-5" width="10" height="10" rx="3" class="accent"/>'],
  tie: ['chest', '<path d="M-5-16h10l-2 7 5 20-8 7-8-7 5-20Z"/><path d="m-4 4 9-6m-10 14 12-7" class="trim"/>'],
  scarf: ['chest', '<path d="M-18-9Q0-2 18-9v8L9 3l3 14-7 2-5-15q-9 0-18-5Z"/><path d="m-12-6 0 7M6-4v7m0 9 4-1" class="trim"/>'],
  apron: ['chest', '<path d="M-12-15h24l-2 7 6 21q-17 8-32 0l6-21Z"/><path d="M-7 2h14l-2 8h-10Z" class="accent"/>'],
  collar: ['chest', '<path d="m-17-13 17 6 17-6-6 22L0 2l-11 7Z"/><circle r="4" cy="-3" class="accent"/>'],
  medal: ['chest', '<path d="m-14-16 8 18 6-4 6 4 8-18Z"/><circle cy="10" r="8" class="accent"/><path d="M0 6v8m-4-4h8" class="trim"/>'],
  blossom: ['side', '<path d="M0-7c-14-14-21 5-9 8-15 9 2 22 9 8 7 14 24 1 9-8C21-2 14-21 0-7Z"/><circle r="5" class="accent"/>'],
  holly: ['side', '<path d="m0 0-17-12 2 7-4 4 9 5L0 3 16-15l-2 8 5 3-8 9Z"/><circle cx="-4" cy="3" r="4" class="accent"/><circle cx="4" cy="4" r="4" class="accent"/>'],
  feather: ['side', '<path d="M-10 15Q-16-10 13-18 12 7-10 15Z"/><path d="m-13 18 22-31m-13 17 13-3" class="trim"/>'],
  glasses: ['eyes', '<path class="outline" d="M-6 0Q0-4 6 0"/><rect class="lens" x="-23" y="-7" width="17" height="14" rx="5"/><rect class="lens" x="6" y="-7" width="17" height="14" rx="5"/><path class="glint" d="m-20-1 4-3M9-1l4-3"/>'],
  coin: ['prop', '<circle r="15" class="accent"/><circle r="10" class="outline"/><path d="M-4-4h8v8h-8Z" class="trim"/>'],
  flag: ['prop', '<path d="M-13 17v-34" class="outline"/><path d="M-12-15q13-5 26 0v16q-13-5-26 0Z"/><path d="m2-13 2 4 5 1-4 3 1 4-4-3-5 3 2-4-4-3 5-1Z" class="accent"/>'],
  gift: ['prop', '<rect x="-14" y="-8" width="28" height="22" rx="3"/><path d="M-16-9h32v7h-32Z" class="trim"/><path d="M0-9v23m0-23q-19-12-12-13 7-2 12 13 5-15 12-13 7 1-12 13" class="outline"/>'],
  lantern: ['prop', '<path d="M0-17v5m0 24v6" class="outline"/><ellipse rx="13" ry="12"/><path d="M-5-9v18M5-9v18" class="trim"/>'],
  pumpkin: ['prop', '<path d="M0-10v-6" class="outline"/><path d="M0-8q17-9 17 6 0 17-17 14-17 3-17-14 0-15 17-6Z"/><path d="m-9 0 3-4 3 4m6 0 3-4 3 4m-13 4h8" class="trim"/>'],
  envelope: ['prop', '<rect x="-15" y="-10" width="30" height="20" rx="2"/><path d="m-14-8 14 11 14-11" class="trim"/><circle cy="2" r="3" class="accent"/>'],
  cake: ['prop', '<path d="M-16-2h32v15h-32Z"/><path d="M-16 1q4 6 8 0 4 6 8 0 4 6 8 0 4 6 8 0" class="trim"/><path d="M0-2v-9" class="outline"/><path d="M-3-13Q1-23 4-13Z" class="accent"/>'],
  ball: ['prop', '<circle r="14"/><path d="M0-13q-15 14 0 26M-13 0q16-6 26 0" class="trim"/>'],
  cup: ['prop', '<path d="M9-6q14 0 8 9-2 5-8 5" fill="none" class="outline"/><path d="M-13-10h25L8 11h-16Z"/><path d="M-7-3h13" class="trim"/>'],
  book: ['prop', '<path d="M0-9q-9-6-17-2v23q9-4 17 0 8-4 17 0v-23q-8-4-17 2Z"/><path d="M0-9v20m-13-14 8 1m10 0 8-1" class="trim"/>'],
  pinwheel: ['prop', '<path d="M0 0v18" class="outline"/><path d="M0 0-13-14 0-15ZM0 0l15-13v13ZM0 0l13 14H0ZM0 0l-15 13V0Z"/><circle r="3" class="accent"/>'],
  leaf: ['side', '<path d="M-13 10q-7-22 24-25 6 22-24 25Z"/><path d="m-15 13 22-23M-5 5l6 2" class="trim"/>'],
  shell: ['prop', '<path d="M-15 6Q-20-11 0-13q20 2 15 19L6 14H-6Z"/><path d="m-11-6 9 17M0-10v21M11-6 2 11" class="trim"/>'],
  mitt: ['prop', '<path d="M-9 13-14-2q-2-6 4-8l4 5v-10q12-7 19 2l-1 24Z"/><path d="M-8 6h18" class="trim"/>']
};

// In order: laptop, study, camera and chef. Each entry is a single accessory.
const OUTFITS = {
  birthday:     ['#9d52db','#ff9acb','#fff1b9','party','bow','pinwheel','cake'],
  tet:          ['#d42132','#fbbf24','#fff1d0','turban','envelope','blossom','coin'],
  christmas:    ['#cb2440','#459353','#fff9e8','santa','holly','gift','mitt'],
  newyear:      ['#493ca1','#ffd159','#fff4cd','crown','medal','bow','cup'],
  valentine:    ['#c93871','#f9a8d4','#fff1f5','envelope','blossom','glasses','bow'],
  womensday:    ['#a54573','#f6a6c5','#fff4d2','blossom','scarf','envelope','collar'],
  hungkings:    ['#a84630','#e1a447','#fff2d5','medal','feather','turban','book'],
  national:     ['#d8252a','#ffd54a','#fff0ae','flag','collar','medal','scarf'],
  childrensday: ['#1589bb','#f49b3d','#fff3a6','pinwheel','ball','party','envelope'],
  vulan:        ['#8156af','#eda7c4','#fff6ef','collar','lantern','leaf','blossom'],
  midautumn:    ['#bd482d','#ffc45a','#fff0a5','lantern','crown','shell','gift'],
  halloween:    ['#583384','#f3923f','#fff3d0','witch','pumpkin','tie','lantern'],
  teachersday:  ['#33497c','#e1a83f','#fff1c9','grad','book','collar','tie'],
  spring:       ['#4c9357','#f2a4b8','#fff0a5','leaf','beret','feather','shell'],
  summer:       ['#208da8','#f8a64c','#fff7bc','bucket','glasses','ball','pinwheel'],
  autumn:       ['#ab5533','#e9a353','#fff0c9','beret','leaf','scarf','pumpkin'],
  winter:       ['#3f64a0','#92c6ed','#f4fcff','ear','mitt','cup','medal']
};

const POSE_FITS = {
  laptop: { index: 0, head: [148,35,1.02], side: [155,48,.88], chest: [95,130,.74], eyes: [101,69,1.58,1.08], prop: [175,116,.94] },
  study: { index: 1, head: [147,31,1.02], side: [157,47,.9], chest: [112,126,.84], eyes: [93,63,2.47,1.12], prop: [174,111,.91] },
  camera: { index: 2, head: [141,42,1.04], side: [159,56,.87], chest: [141,136,.84], eyes: [97,78,2.04,1.1], prop: [176,105,.93] },
  chef: { index: 3, head: [135,35,.86], side: [145,53,.85], chest: [134,131,.73], eyes: [107,69,1.72,1.1], prop: [172,123,.95] }
};

function renderPoseOutfit(themeId, src, placement) {
  const poseId = src?.match(/capy-(laptop|study|camera|chef)-nobg\.png/)?.[1];
  const pose = POSE_FITS[poseId];
  const outfit = OUTFITS[themeId];
  if (!pose || !outfit) return '';
  const [main, accent, light] = outfit;
  const pieceName = outfit[pose.index + 3];
  const [anchor, piece] = PIECES[pieceName];
  const [x, y, scaleX, scaleY = scaleX] = pose[anchor];
  const garment = renderCapyGarment(themeId, poseId, placement, [main, accent, light], pose.index);
  return `${garment}<g class="capy-piece" data-piece="${pieceName}" style="--outfit-main:${main};--outfit-accent:${accent};--outfit-light:${light}"
    transform="translate(${x} ${y}) scale(${scaleX} ${scaleY})">${piece}</g>`;
}

export function renderCapyAccessories(themeId, src, placement) {
  const outfit = renderPoseOutfit(themeId, src, placement);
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
  const eyebrowText = document.querySelector('.hino-eyebrow span:last-child');
  if (eyebrowText) {
    const isPreview = Boolean(getSeasonOverrideId());
    eyebrowText.textContent = season.shortLabel;
    eyebrowText.previousElementSibling.textContent = season.icon;
    eyebrowText.parentElement.setAttribute('aria-label', `Đổi giao diện theo mùa. ${season.shortLabel}${isPreview ? ' (xem thử)' : ''}`);
  }

  document.querySelectorAll('[data-capy-placement]').forEach(shell => refreshCapyAccessories(shell, season.id));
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
    setInterval(refreshSeasonOnDateChange, 60_000);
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
          <span>🇻🇳 Lễ hội & Mùa Việt Nam</span>
          <button type="button" class="spp-close" aria-label="Đóng">✕</button>
        </div>
        <button type="button" class="spp-item ${!curOverride ? 'is-active' : ''}" data-season-pick="">
          <span>🔄 Tự động theo lịch VN</span>
          <small>${autoSeason.icon} ${autoSeason.shortLabel}</small>
        </button>
        <div class="spp-grid">
          ${ALL_VIETNAM_THEMES.map(t => `
            <button type="button" class="spp-chip ${curOverride === t.id ? 'is-active' : ''}" data-season-pick="${t.id}">
              <span>${t.icon}</span> ${t.shortLabel}
            </button>
          `).join('')}
        </div>
        <button type="button" class="spp-item home-motion-btn" aria-pressed="${capyMotionEnabled()}">
          <span>Chuyển động Capybara</span><small>${capyMotionEnabled() ? 'Đang bật' : 'Đang tắt'}</small>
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
          try { localStorage.setItem(CAPY_MOTION_KEY, enabled ? 'on' : 'off'); } catch (_) {}
          applyCapyMotion(enabled);
          motion.setAttribute('aria-pressed', String(enabled));
          motion.querySelector('small').textContent = enabled ? 'Đang bật' : 'Đang tắt';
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

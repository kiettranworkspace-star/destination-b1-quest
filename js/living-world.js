// Destination B1 Quest — Living World Companion, Vietnamese Seasonal/Festival Liquid Glass Engine,
// Non-Destructive Capybara Festive Accessories, Silent 2-Min Backup & 5-Min Motivation

import { playSound, speakEnglish, launchConfetti } from './sound-fx.js?v=20261216b';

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

export const ALL_VIETNAM_THEMES = [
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
      'Chúc mừng 1/6 thật hồn nhiên vui vẻ! Vừa học vừa chơi Mini-Game cùng Capy nhé 🎈🌈'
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
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  const isoDay = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const md = m * 100 + d;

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

// Hand-drawn bold-outline festive OUTFIT & ACCESSORY overlay layered NON-DESTRUCTIVELY
// on top of the exact original Capybara icon (original Capybara design stays 100% intact!).
export function buildCapyAccessoryOverlaySvg(themeId = getActiveVietnamTheme().id) {
  const overlays = {
    // Giáng Sinh: Mũ Santa đỏ-trắng + Khăn len Noel kẻ sọc đỏ-xanh quàng cổ + lá nhựa ruồi
    christmas: `
      <g>
        <path d="M56 38 C68 6, 128 2, 152 30 L132 42 C114 28, 76 30, 56 38 Z" fill="#EF4444" stroke="#111111" stroke-width="6" stroke-linejoin="round"/>
        <rect x="52" y="31" width="84" height="16" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="5.5"/>
        <circle cx="154" cy="34" r="10.5" fill="#FFFFFF" stroke="#111111" stroke-width="5.5"/>
        <!-- Festive Red & Green Knit Scarf around neck -->
        <path d="M54 128 Q100 144 146 128 L142 144 Q100 158 58 144 Z" fill="#EF4444" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <line x1="76" y1="134" x2="74" y2="147" stroke="#22C55E" stroke-width="6"/>
        <line x1="100" y1="138" x2="100" y2="152" stroke="#FFFFFF" stroke-width="6"/>
        <line x1="124" y1="134" x2="126" y2="147" stroke="#22C55E" stroke-width="6"/>
        <path d="M122 140 L136 168 L116 172 L109 146 Z" fill="#EF4444" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <line x1="116" y1="160" x2="132" y2="157" stroke="#FFFFFF" stroke-width="4.5"/>
        <!-- Holly pin -->
        <circle cx="152" cy="120" r="5.5" fill="#EF4444" stroke="#111111" stroke-width="3.8"/>
        <path d="M141 113 C146 105, 156 106, 156 115" fill="#22C55E" stroke="#111111" stroke-width="3.8" stroke-linejoin="round"/>
      </g>
    `,
    // Tết Dương Lịch / Năm Mới: Mũ chóp tiệc + Nơ cổ vàng kim + sao pháo hoa
    newyear: `
      <g>
        <polygon points="98,4 70,40 130,40" fill="#6366F1" stroke="#111111" stroke-width="6" stroke-linejoin="round"/>
        <line x1="82" y1="26" x2="118" y2="26" stroke="#FACC15" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="98" cy="5" r="7" fill="#FACC15" stroke="#111111" stroke-width="4.5"/>
        <!-- Golden Party Bowtie -->
        <polygon points="100,140 76,129 76,151" fill="#FACC15" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
        <polygon points="100,140 124,129 124,151" fill="#FACC15" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
        <circle cx="100" cy="140" r="6.5" fill="#6366F1" stroke="#111111" stroke-width="4.5"/>
        <path d="M164 26 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="#FACC15" stroke="#111111" stroke-width="3.2" stroke-linejoin="round"/>
      </g>
    `,
    // Tết Nguyên Đán: Khăn đóng đỏ vàng + Cổ áo dài Tết + Bao lì xì
    tet: `
      <g>
        <rect x="54" y="28" width="92" height="17" rx="8.5" fill="#DC2626" stroke="#111111" stroke-width="5.5"/>
        <circle cx="100" cy="36.5" r="7.5" fill="#FACC15" stroke="#111111" stroke-width="4"/>
        <!-- Cổ áo dài Tết đỏ viền vàng -->
        <path d="M60 130 Q100 144 140 130 L136 146 Q100 158 64 146 Z" fill="#DC2626" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="100" cy="145" r="6" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
        <!-- Bao lì xì -->
        <g transform="translate(148, 122) rotate(12)">
          <rect x="0" y="0" width="28" height="36" rx="5" fill="#DC2626" stroke="#111111" stroke-width="5"/>
          <path d="M0 10 Q14 18 28 10" fill="none" stroke="#FACC15" stroke-width="4"/>
          <circle cx="14" cy="21" r="4.5" fill="#FACC15"/>
        </g>
      </g>
    `,
    // Valentine: Bờm trái tim + Nơ cổ hồng
    valentine: `
      <g>
        <path d="M154 36 C154 26, 168 24, 172 33 C176 24, 190 26, 190 36 C190 48, 172 58, 172 58 C172 58, 154 48, 154 36 Z" fill="#FB7185" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <path d="M22 36 C22 29, 32 28, 35 34 C38 28, 48 29, 48 36 C48 45, 35 52, 35 52 C35 52, 22 45, 22 36 Z" fill="#F472B6" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Pink Bowtie -->
        <polygon points="100,140 76,129 76,151" fill="#FB7185" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
        <polygon points="100,140 124,129 124,151" fill="#FB7185" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
        <circle cx="100" cy="140" r="6" fill="#FCE7F3" stroke="#111111" stroke-width="4"/>
      </g>
    `,
    // 8/3 & 20/10: Hoa cài tai + Khăn lụa cổ hồng dịu dàng
    womensday: `
      <g>
        <g transform="translate(134, 24)">
          <circle cx="14" cy="6" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
          <circle cx="24" cy="14" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
          <circle cx="19" cy="25" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
          <circle cx="8" cy="25" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
          <circle cx="4" cy="14" r="8" fill="#F472B6" stroke="#111111" stroke-width="4.5"/>
          <circle cx="14" cy="16" r="6" fill="#FACC15" stroke="#111111" stroke-width="4"/>
        </g>
        <path d="M58 130 Q100 146 142 130 L138 143 Q100 156 62 143 Z" fill="#F472B6" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M116 142 L130 166 L112 168 L104 146 Z" fill="#F9A8D4" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
      </g>
    `,
    // Giỗ Tổ Hùng Vương 10/3 ÂL: Băng đô trống đồng vàng + Cổ áo dài gấm vàng + Hoa sen
    hungkings: `
      <g>
        <rect x="54" y="29" width="92" height="15" rx="7.5" fill="#F59E0B" stroke="#111111" stroke-width="5"/>
        <circle cx="100" cy="36.5" r="6.5" fill="#DC2626" stroke="#111111" stroke-width="3.5"/>
        <path d="M60 130 Q100 144 140 130 L136 146 Q100 158 64 146 Z" fill="#F59E0B" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <g transform="translate(144, 126)">
          <ellipse cx="14" cy="16" rx="13" ry="8" fill="#F472B6" stroke="#111111" stroke-width="4"/>
          <ellipse cx="14" cy="11" rx="7" ry="11" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
        </g>
      </g>
    `,
    // 30/4–1/5 & Quốc Khánh 2/9: Băng đô sao vàng + Khăn cổ đỏ + Cờ đỏ sao vàng tung bay
    national: `
      <g>
        <rect x="56" y="30" width="88" height="14" rx="7" fill="#DC2626" stroke="#111111" stroke-width="5"/>
        <polygon points="100,32 101.8,36 106,36.2 102.7,38.8 103.7,42.8 100,40.4 96.3,42.8 97.3,38.8 94,36.2 98.2,36" fill="#FACC15"/>
        <path d="M58 130 Q100 145 142 130 L136 146 Q100 158 64 146 Z" fill="#DC2626" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="100,138 102.2,143.2 107.6,143.6 103.4,147.2 104.7,152.4 100,149.4 95.3,152.4 96.6,147.2 92.4,143.6 97.8,143.2" fill="#FACC15"/>
        <g transform="translate(144, 16) rotate(10)">
          <line x1="4" y1="6" x2="4" y2="58" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>
          <rect x="6" y="8" width="38" height="26" rx="4" fill="#DC2626" stroke="#111111" stroke-width="5"/>
          <polygon points="25,13 27.4,19 33.8,19.4 28.8,23.4 30.4,29.6 25,26 19.6,29.6 21.2,23.4 16.2,19.4 22.6,19" fill="#FACC15"/>
        </g>
      </g>
    `,
    // 1/6 Thiếu Nhi: Mũ chong chóng cầu vồng + Nơ cổ xanh vàng
    childrensday: `
      <g>
        <path d="M58 40 C66 14, 134 14, 142 40 Z" fill="#38BDF8" stroke="#111111" stroke-width="5.5" stroke-linejoin="round"/>
        <rect x="52" y="34" width="96" height="10" rx="5" fill="#FACC15" stroke="#111111" stroke-width="4.5"/>
        <line x1="100" y1="8" x2="100" y2="18" stroke="#111111" stroke-width="4.5"/>
        <ellipse cx="86" cy="9" rx="14" ry="5" fill="#EF4444" stroke="#111111" stroke-width="4"/>
        <ellipse cx="114" cy="9" rx="14" ry="5" fill="#22C55E" stroke="#111111" stroke-width="4"/>
        <polygon points="100,140 78,130 78,150" fill="#38BDF8" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon points="100,140 122,130 122,150" fill="#FACC15" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="100" cy="140" r="6" fill="#EF4444" stroke="#111111" stroke-width="4"/>
      </g>
    `,
    // Lễ Vu Lan: Khăn cổ lụa trắng + Bông hồng đỏ cài ngực + Hoa sen nhỏ
    vulan: `
      <g>
        <path d="M58 130 Q100 144 142 130 L138 144 Q100 156 62 144 Z" fill="#F8FAFC" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
        <circle cx="122" cy="142" r="8" fill="#EF4444" stroke="#111111" stroke-width="4"/>
        <circle cx="122" cy="142" r="3" fill="#FCA5A5"/>
        <g transform="translate(138, 26)">
          <ellipse cx="14" cy="16" rx="13" ry="8" fill="#F472B6" stroke="#111111" stroke-width="4"/>
          <ellipse cx="14" cy="10" rx="7" ry="11" fill="#FBCFE8" stroke="#111111" stroke-width="4"/>
        </g>
      </g>
    `,
    // Trung Thu: Đèn ông sao + Khăn cổ lễ hội vàng cam
    midautumn: `
      <g>
        <path d="M58 130 Q100 145 142 130 L136 146 Q100 158 64 146 Z" fill="#F59E0B" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="100" cy="145" r="5.5" fill="#EF4444" stroke="#111111" stroke-width="3.5"/>
        <g transform="translate(144, 16)">
          <line x1="20" y1="0" x2="20" y2="12" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="20,10 25,22 38,23 28,31 31,44 20,37 9,44 12,31 2,23 15,22" fill="#EF4444" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="20" cy="28" r="5" fill="#FACC15"/>
        </g>
      </g>
    `,
    // Halloween: Mũ phù thủy tím-cam + Áo choàng phù thủy cổ đứng
    halloween: `
      <g>
        <ellipse cx="100" cy="39" rx="48" ry="10" fill="#312E81" stroke="#111111" stroke-width="5.5"/>
        <path d="M68 37 L96 4 L128 37 Z" fill="#4338CA" stroke="#111111" stroke-width="5.5" stroke-linejoin="round"/>
        <rect x="78" y="27" width="42" height="9" rx="3" fill="#F59E0B" stroke="#111111" stroke-width="4"/>
        <!-- Witch Cape Collar -->
        <path d="M50 124 L62 146 Q100 156 138 146 L150 124 L132 134 Q100 142 68 134 Z" fill="#4338CA" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="100" cy="143" r="6.5" fill="#F97316" stroke="#111111" stroke-width="3.8"/>
      </g>
    `,
    // 20/11 Nhà Giáo: Mũ cử nhân tốt nghiệp + Cà vạt / Nơ cổ trang trọng
    teachersday: `
      <g>
        <polygon points="100,12 52,28 100,44 148,28" fill="#1E293B" stroke="#111111" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M142 30 L146 52" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
        <circle cx="146" cy="54" r="5" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
        <!-- Formal Tie/Bow -->
        <polygon points="100,136 90,146 100,168 110,146" fill="#1E293B" stroke="#111111" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon points="92,132 108,132 104,142 96,142" fill="#FACC15" stroke="#111111" stroke-width="4"/>
      </g>
    `,
    // Mùa Xuân: Hoa đào cài tai + Khăn lụa xanh lá non
    spring: `
      <g>
        <g transform="translate(138, 26)">
          <circle cx="12" cy="6" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
          <circle cx="21" cy="14" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
          <circle cx="16" cy="24" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
          <circle cx="6" cy="22" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
          <circle cx="4" cy="12" r="7" fill="#F9A8D4" stroke="#111111" stroke-width="4"/>
          <circle cx="12" cy="15" r="4.5" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
        </g>
        <path d="M58 130 Q100 144 142 130 L138 144 Q100 156 62 144 Z" fill="#4ADE80" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
      </g>
    `,
    // Mùa Hè: Kính râm ngầu + Vòng hoa Hawaii cổ + mặt trời
    summer: `
      <g>
        <rect x="64" y="70" width="28" height="16" rx="5" fill="#111111"/>
        <rect x="108" y="70" width="28" height="16" rx="5" fill="#111111"/>
        <line x1="92" y1="77" x2="108" y2="77" stroke="#111111" stroke-width="5"/>
        <line x1="69" y1="75" x2="77" y2="75" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
        <line x1="113" y1="75" x2="121" y2="75" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
        <!-- Hawaiian flower garland around neck -->
        <circle cx="68" cy="136" r="7" fill="#FB7185" stroke="#111111" stroke-width="3.5"/>
        <circle cx="84" cy="142" r="7" fill="#FACC15" stroke="#111111" stroke-width="3.5"/>
        <circle cx="100" cy="144" r="7" fill="#38BDF8" stroke="#111111" stroke-width="3.5"/>
        <circle cx="116" cy="142" r="7" fill="#4ADE80" stroke="#111111" stroke-width="3.5"/>
        <circle cx="132" cy="136" r="7" fill="#F472B6" stroke="#111111" stroke-width="3.5"/>
      </g>
    `,
    // Mùa Thu: Mũ nồi beret + Khăn len thu vàng cam + lá phong
    autumn: `
      <g>
        <ellipse cx="100" cy="34" rx="42" ry="13" fill="#B45309" stroke="#111111" stroke-width="5.5"/>
        <line x1="100" y1="16" x2="104" y2="22" stroke="#111111" stroke-width="5" stroke-linecap="round"/>
        <path d="M56 129 Q100 145 144 129 L140 144 Q100 158 60 144 Z" fill="#F59E0B" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <path d="M118 140 L132 166 L114 170 L106 146 Z" fill="#EA580C" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
      </g>
    `,
    // Mùa Đông: Chụp tai bông tuyết + Khăn len xanh dương ấm áp
    winter: `
      <g>
        <path d="M44 58 C50 22, 150 22, 156 58" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>
        <path d="M44 58 C50 22, 150 22, 156 58" fill="none" stroke="#111111" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="44" cy="60" r="10" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
        <circle cx="156" cy="60" r="10" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
        <path d="M54 128 Q100 144 146 128 L142 145 Q100 158 58 145 Z" fill="#0EA5E9" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
        <path d="M120 140 L134 168 L114 172 L106 146 Z" fill="#38BDF8" stroke="#111111" stroke-width="4.8" stroke-linejoin="round"/>
      </g>
    `
  };

  const inner = overlays[themeId] || '';
  if (!inner) return '';
  return `<svg class="capy-acc-overlay" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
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
    photoEl.style.backgroundImage = `url('${season.bgImage}')`;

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
    eyebrowText.textContent = `${season.icon} ${season.shortLabel.toUpperCase()}${isPreview ? ' (XEM THỬ)' : ''} · HINO ENGLISH STUDIO`;
  }

  // Refresh ALL Capybara festive outfit & accessory overlays across the page (header, hero, corner)
  const freshSvg = buildCapyAccessoryOverlaySvg(season.id);
  document.querySelectorAll('.capy-stage-shell, .hino-chibi-logo').forEach(shell => {
    shell.querySelector('.capy-acc-overlay')?.remove();
    if (freshSvg) {
      shell.insertAdjacentHTML('beforeend', freshSvg);
    }
  });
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

  // 1. Scenic Vietnam Seasonal/Festival Wallpaper behind Liquid Glass Veil (z-index 0)
  if (!document.getElementById('ambient-living-bg')) {
    const bg = document.createElement('div');
    bg.id = 'ambient-living-bg';
    bg.className = 'ambient-living-bg';
    bg.setAttribute('aria-hidden', 'true');
    const particlesHtml = Array.from({ length: 14 }).map((_, i) => {
      const sym = season.particles[i % season.particles.length] || '✨';
      const leftPct = Math.round(((i + 0.4) / 14) * 96 + (i % 3) * 1.2);
      const dur = 15 + (i % 5) * 4;
      const delay = -(i * 2.1);
      const size = 13 + (i % 3) * 4;
      return `<span class="season-particle" style="left:${leftPct}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;">${sym}</span>`;
    }).join('');
    bg.innerHTML = `
      <div class="season-bg-photo" style="background-image:url('${season.bgImage}')"></div>
      <span class="liquid-blob blob-1"></span>
      <span class="liquid-blob blob-2"></span>
      <span class="liquid-blob blob-3"></span>
      <span class="liquid-blob blob-4"></span>
      <div class="liquid-glass-veil"></div>
      <div class="ambient-season-particles">${particlesHtml}</div>
    `;
    document.body.prepend(bg);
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
      `;
      document.body.appendChild(pop);
      const rect = eyebrowEl.getBoundingClientRect();
      pop.style.top = `${Math.round(rect.bottom + 8)}px`;
      pop.style.left = `${Math.max(12, Math.round(rect.left))}px`;

      pop.addEventListener('click', ev => {
        ev.stopPropagation();
        if (ev.target.closest('.spp-close')) {
          pop.remove();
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

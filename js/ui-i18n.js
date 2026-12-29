// HiNo English — Bilingual UI Chrome Switcher (VI <-> EN + subtle Vietnamese subtitle)
// Translates ONLY UI controls, nav tabs, modals, notices, hints & toasts.
// Learning content (flashcards, PDF book, exercises, idioms, dialogues) is strictly untouched.

const STORAGE_KEY = 'hino_ui_lang';

// Exact phrase dictionary (Vietnamese UI chrome -> English UI chrome)
// Preserves leading emoji/icon automatically when matching stripped text.
export const UI_DICT = new Map([
  // Brand & Header
  ['Học mỗi ngày, nói tự tin.', 'Learn daily, speak confidently.'],
  ['Giao diện theo mùa', 'Seasonal Theme'],
  ['Đăng nhập', 'Sign In'],
  ['Hồ sơ', 'Profile'],
  ['Đổi ảnh', 'Change Photo'],
  ['Xóa', 'Remove'],
  ['Lưu ngay', 'Save Now'],
  ['Hướng dẫn thiết lập', 'Setup Guide'],
  ['Đổi mật khẩu', 'Change Password'],
  ['LỘ TRÌNH', 'ROADMAP'],
  ['KINH NGHIỆM', 'EXPERIENCE'],
  ['ĐÃ THUỘC', 'MASTERED'],
  ['Đăng xuất', 'Sign Out'],
  ['Tài khoản', 'Account'],

  // Main Navigation (Desktop + Mobile)
  ['Lộ trình', 'Roadmap'],
  ['Trang sách', 'Book PDF'],
  ['Từ vựng', 'Vocabulary'],
  ['Bài tập', 'Exercises'],
  ['Giao tiếp', 'Speaking'],
  ['Tình huống', 'Scenarios'],
  ['Thành ngữ', 'Idioms'],
  ['Thêm', 'More'],

  // Home Overview & Honor Board
  ['TỔNG ĐIỂM XP', 'TOTAL XP'],
  ['LỘ TRÌNH B1', 'B1 ROADMAP'],
  ['DANH HIỆU', 'RANK TITLE'],
  ['BẢNG VÀNG DANH HIỆU', 'HONOR RANK BOARD'],
  ['ĐANG GIỮ', 'CURRENT'],
  ['MỤC TIÊU KẾ TIẾP', 'NEXT GOAL'],
  ['Mục tiêu hôm nay', "Today's Goal"],
  ['Thu gọn ▴', 'Collapse ▴'],
  ['14 mốc ▾', '14 Tiers ▾'],
  ['Học tiếp', 'Continue'],
  ['Bắt đầu học', 'Start Learning'],

  // Settings Modal (AI & Backup)
  ['Cài đặt AI & Sao lưu', 'AI & Backup Settings'],
  ['Gemini API Key (Capy Coach & Giải thích AI)', 'Gemini API Key (AI Coach & Explanations)'],
  ['Kiểm tra & Lưu Key', 'Verify & Save Key'],
  ['Xóa Key', 'Clear Key'],
  ['Model Gemini (Chọn theo 3 bước gọn gàng)', 'Gemini Model (3-Step Picker)'],
  ['Tải mới', 'Refresh'],
  ['1. Loại', '1. Tier'],
  ['2. Tên model', '2. Model Name'],
  ['3. Ghi chú nhanh', '3. Quick Note'],
  ['Lưu Model', 'Save Model'],
  ['Sao lưu & Khôi phục tiến độ (Nhắc mỗi 7 ngày)', 'Backup & Restore Progress (7-Day Reminder)'],
  ['Xuất file JSON', 'Export JSON'],
  ['Nhập file JSON', 'Import JSON'],
  ['Cài HiNo English ra màn hình chính', 'Install HiNo English App'],
  ['Đã bật chế độ PWA: hỗ trợ cài app và ôn Flashcard khi rớt mạng.', 'PWA enabled: installable app with offline Flashcard review.'],
  ['Đang có Gemini API Key (đồng bộ cùng tài khoản).', 'Gemini API Key active (synced with your account).'],

  // Exercises Modes & Quick Bar
  ['LUYỆN TẬP & PHẢN XẠ', 'PRACTICE & REFLEX'],
  ['NGHE & NÓI AI', 'AI LISTENING & SPEAKING'],
  ['KIỂM TRA & THI THỬ', 'TESTS & EXAMS'],
  ['TỪ VỰNG CHUYÊN SÂU', 'VOCABULARY FOCUS'],
  ['Từ hay sai', 'Weak Words'],
  ['Ôn nhanh 5p', 'Quick 5m'],
  ['Tự luận câu', 'Essay Writing'],
  ['Hỗn hợp phản xạ', 'Mixed Reflex'],
  ['Tự luận câu 100%', '100% Essay'],
  ['Đề thi AI (Live)', 'Live AI Exam'],
  ['Ôn nhanh 5p (10 câu)', 'Quick 5m (10 Qs)'],
  ['Thống kê kỹ năng', 'Skill Stats'],
  ['Nghe chép', 'Dictation'],
  ['Đọc nhại', 'Shadowing'],
  ['Thi thử B1', 'Mini B1 Test'],
  ['Link riêng', 'Direct Link'],
  ['Đóng', 'Close'],
  ['Quay lại Hỗn hợp phản xạ', 'Back to Mixed Reflex'],
  ['Xuất Từ hay sai (CSV)', 'Export Weak Words (CSV)'],
  ['Xuất sang Quizlet', 'Export to Quizlet'],

  // Big Update Mode Controls (Buttons & Notices ONLY)
  ['Nghe câu mẫu', 'Play Sample'],
  ['Nghe giọng mẫu', 'Play Model Voice'],
  ['Nghe chậm 0.75x', 'Slow 0.75x'],
  ['Chậm 0.75x', 'Slow 0.75x'],
  ['Gợi ý nghĩa', 'Meaning Hint'],
  ['Ẩn gợi ý', 'Hide Hint'],
  ['Kiểm tra', 'Check'],
  ['Câu tiếp →', 'Next →'],
  ['Câu trước', 'Previous'],
  ['← Câu trước', '← Previous'],
  ['Hoàn thành →', 'Finish →'],
  ['Bấm để đọc nhại', 'Tap to Speak'],
  ['Đang nghe... (bấm để dừng)', 'Listening... (tap to stop)'],
  ['Bắt đầu thi (15:00)', 'Start Exam (15:00)'],
  ['Nộp bài & Chấm điểm', 'Submit & Grade'],
  ['Nộp sớm', 'Submit Early'],
  ['Chọn chặng thi mới', 'Choose New Stage'],
  ['Luyện 8 câu mới', 'Practice 8 New'],
  ['Chọn chặng Review:', 'Select Review Stage:'],
  ['Hoàn thành phiên Nghe chép chính tả!', 'Dictation Session Complete!'],
  ['Hoàn thành phiên Đọc nhại (Shadowing)!', 'Shadowing Session Complete!'],

  // PDF Studio Controls
  ['Đổi PDF riêng', 'Custom PDF'],
  ['Trang trước', 'Prev Page'],
  ['Trang sau', 'Next Page'],
  ['Ghi chú', 'Notes'],
  ['Thêm từ nhanh', 'Quick Add Word'],
  ['Thêm từ mới', 'Add New Word'],
  ['Đã xong ngày này', 'Day Completed'],
  ['Đánh dấu xong', 'Mark Done'],

  // Common Buttons & Statuses
  ['Lưu', 'Save'],
  ['Hủy', 'Cancel'],
  ['Xác nhận', 'Confirm'],
  ['Thử lại', 'Retry'],
  ['Gợi ý nhẹ', 'Quick Hint'],
  ['AI đang chấm...', 'AI Grading...']
]);

// Regex rules for dynamic UI labels (with counts, dates, etc.)
const DYNAMIC_RULES = [
  { re: /^(\d+)\s*ngày$/i, toEn: (m) => `${m[1]} days` },
  { re: /^Từ đã thuộc\s*\((\d+)\)$/i, toEn: (m) => `Mastered (${m[1]})` },
  { re: /^Cấp\s*(\d+)\s*\/\s*(\d+)$/i, toEn: (m) => `Lv ${m[1]}/${m[2]}` },
  { re: /^Đã sao lưu gần nhất:\s*(.+)$/i, toEn: (m) => `Last backup: ${m[1]}` },
  { re: /^Cập nhật thời gian thực từ Google API:\s*tìm thấy\s*(\d+)\s*model khả dụng\s*\((.+)\)\.?$/i, toEn: (m) => `Live Google API: ${m[1]} models available (${m[2]}).` },
  { re: /^Dự kiến xong:\s*([0-9/]+)\s*·\s*(.+)$/i, toEn: (m) => `Est. finish: ${m[1]} · ${m[2].replace('Vượt nhịp', 'Ahead').replace('Đúng nhịp', 'On track').replace('Cần tăng tốc', 'Speed up')}` },
  { re: /^Đã sao chép(.+)$/i, toEn: () => 'Copied to clipboard!' },
  { re: /^Đã lưu(.+)$/i, toEn: () => 'Saved successfully!' },
  { re: /^Chưa thu được giọng nói(.+)$/i, toEn: () => 'No voice detected — check Mic permission.' }
];

// Selectors representing UI chrome ONLY (never learning content!)
const UI_CHROME_SELECTOR = [
  'header .hino-brand-tagline',
  'header .home-season-name',
  'header #header-streak-val',
  'header #header-account-label',
  '#desktop-nav-tabs button',
  '#mobile-nav-tabs button',
  '#settings-hub-modal h3',
  '#settings-hub-modal label',
  '#settings-hub-modal button',
  '#settings-hub-modal .settings-model-sub-lbl',
  '#settings-hub-modal .settings-hub-hint',
  '#settings-hub-modal .settings-backup-banner',
  '.bstat-tile span',
  '.bstat-forecast',
  '.honor-title',
  '.honor-level-pill',
  '.honor-roadmap-btn span',
  '.honor-rank-kicker',
  '.fc-ex-mode-btn',
  '.fc-ex-pill',
  '.fc-ex-hub-label',
  '.fc-ex-quick-pill',
  '.fc-ex-share-btn',
  '.bu-panel .bu-audio-row button',
  '.bu-panel .bu-actions button',
  '.bu-panel .bu-stage-row label',
  '.bu-panel .bu-stage-row button',
  '.bu-panel .bu-summary h3',
  '.bu-panel .bu-summary button',
  '.pdf-nav-row button',
  '.auth-pro-actions button',
  '.auth-avatar-actions button',
  '.auth-kpi-lbl',
  '.auth-pro-pass-box summary',
  '#toast',
  '.toast'
].join(', ');

// Containers whose interior learning content must NEVER be modified
const EXCLUDE_ANCESTOR_SELECTOR = [
  '.fc-stage',
  '.fc-card',
  '.pdf-canvas-box',
  '.bu-target-card',
  '.bu-diff-chips',
  '.bu-wrong-review',
  '.comm-chat-log',
  '.idiom-card',
  '.situation-card'
].join(', ');

let currentLang = 'vi';
let observer = null;
let rafPending = false;
let isApplying = false;

export function getUiLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch (__e) {
    globalThis.__hinoDiag?.('ui-i18n', __e);
  }
  return 'vi';
}

export function setUiLang(lang) {
  const next = lang === 'en' ? 'en' : 'vi';
  currentLang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch (__e) {
    globalThis.__hinoDiag?.('ui-i18n', __e);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.uiLang = next;
    updateLangButtonUi(next);
    applyUiLanguageNow(next);
  }
  return next;
}

export function toggleUiLang() {
  return setUiLang(currentLang === 'en' ? 'vi' : 'en');
}

/**
 * Pure translation lookup: returns { prefix, en, vi } or null if no UI match.
 */
export function translateUiPhrase(rawText) {
  const full = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!full) return null;

  // Separate leading emoji/symbol prefix if present (e.g. "⚡ Ôn nhanh 5p (10 câu)")
  const mPrefix = full.match(/^([\p{Emoji_Presentation}\p{Extended_Pictographic}✓✕←→⚠️⚙️🔑🤖💾📲⚡🔥🎲✍️🧠🎓📊🎧🎙️🏆🔗🔄👁️🗑️💡🙈🚀⏹️📜🌟📘]+\s*)(.+)$/u);
  const prefix = mPrefix ? mPrefix[1] : '';
  const core = mPrefix ? mPrefix[2].trim() : full;

  if (UI_DICT.has(full)) {
    return { prefix: '', en: UI_DICT.get(full), vi: full };
  }
  if (UI_DICT.has(core)) {
    return { prefix, en: UI_DICT.get(core), vi: core };
  }
  for (const rule of DYNAMIC_RULES) {
    const m = core.match(rule.re);
    if (m) {
      return { prefix, en: rule.toEn(m), vi: core };
    }
  }
  return null;
}

function escapeI18nHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateLangButtonUi(lang) {
  const btn = document.getElementById('header-lang-btn');
  if (!btn) return;
  const code = btn.querySelector('.hino-lang-code');
  if (code) code.textContent = lang === 'en' ? 'EN' : 'VI';
  btn.classList.toggle('is-en', lang === 'en');
  btn.title = lang === 'en'
    ? 'English UI (with Vietnamese subtitles) · Click for Vietnamese'
    : 'Đổi ngôn ngữ giao diện sang Tiếng Anh (có phụ đề nhỏ Tiếng Việt)';
}

function applyToElement(el, lang) {
  if (!el || el.id === 'header-lang-btn' || el.closest('#header-lang-btn')) return;
  if (el.closest(EXCLUDE_ANCESTOR_SELECTOR)) return;

  if (lang === 'vi') {
    if (el.dataset.i18nOrigHtml !== undefined) {
      el.innerHTML = el.dataset.i18nOrigHtml;
      delete el.dataset.i18nOrigHtml;
      delete el.dataset.i18nApplied;
      el.classList.remove('has-ui-vi-sub');
    }
    return;
  }

  // lang === 'en'
  if (el.dataset.i18nApplied === 'en' && el.querySelector('.ui-vi-sub')) return;

  // Preserve leading icon elements (<i>, <svg>, <img>) if present inside buttons/nav items
  const leadingIcons = [];
  let textParts = [];
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === 1) {
      const tag = node.tagName;
      if (tag === 'I' || tag === 'SVG' || tag === 'IMG') {
        leadingIcons.push(node.outerHTML);
      } else if (!node.classList.contains('ui-vi-sub')) {
        textParts.push(node.textContent || '');
      }
    } else if (node.nodeType === 3) {
      textParts.push(node.nodeValue || '');
    }
  }

  const rawText = textParts.join(' ').replace(/\s+/g, ' ').trim();
  const translated = translateUiPhrase(rawText);
  if (!translated) return;

  if (el.dataset.i18nOrigHtml === undefined) {
    el.dataset.i18nOrigHtml = el.innerHTML;
  }
  el.dataset.i18nApplied = 'en';
  el.classList.add('has-ui-vi-sub');

  const iconHtml = leadingIcons.length ? `<span class="ui-i18n-ico">${leadingIcons.join('')}</span>` : '';
  el.innerHTML = `${iconHtml}<span class="ui-i18n-stack"><span class="ui-en-main">${escapeI18nHtml(translated.prefix + translated.en)}</span><span class="ui-vi-sub">${escapeI18nHtml(translated.vi)}</span></span>`;
}

export function applyUiLanguageNow(lang = currentLang) {
  if (typeof document === 'undefined' || isApplying) return;
  isApplying = true;
  try {
    const nodes = document.querySelectorAll(UI_CHROME_SELECTOR);
    for (const el of nodes) {
      applyToElement(el, lang);
    }
  } catch (__e) {
    globalThis.__hinoDiag?.('ui-i18n-apply', __e);
  } finally {
    isApplying = false;
  }
}

function scheduleApply() {
  if (currentLang !== 'en' || rafPending || isApplying) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    applyUiLanguageNow(currentLang);
  });
}

export function initUiI18n() {
  if (typeof document === 'undefined') return;
  currentLang = getUiLang();
  document.documentElement.dataset.uiLang = currentLang;
  updateLangButtonUi(currentLang);

  const btn = document.getElementById('header-lang-btn');
  if (btn && !btn.dataset.i18nBound) {
    btn.dataset.i18nBound = '1';
    btn.addEventListener('click', () => toggleUiLang());
  }

  if (currentLang === 'en') {
    applyUiLanguageNow('en');
  }

  if (!observer && typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(() => {
      if (currentLang === 'en' && !isApplying) scheduleApply();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
}

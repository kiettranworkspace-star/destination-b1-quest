// Destination B1 Quest — Main Gamified SPA Engine (Zero-Login, Offline-Ready)

import { INITIAL_VOCAB, VOCAB_BATCHES, SEEDED_ERRORS, DAILY_QUESTS } from './data-vocab.js';
import { CURRICULUM, REFERENCE_APPENDIX, INTERACTIVE_LESSONS, WORKBOOK_EXERCISES, BOOK_KEYS } from './data-curriculum.js';
import { playSound, speakEnglish, spawnXpBubble, launchConfetti } from './sound-fx.js';
import { savePdfToIndexedDB, deletePdfFromIndexedDB, getPdfMeta, renderPdfPageToCanvas } from './pdf-store.js';

const STORAGE_KEY = 'destination_b1_quest_v2';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tổng quan', short: 'Tổng quan', icon: 'sparkles' },
  { id: 'flashcards', label: 'Kho Từ Vựng', short: 'Từ vựng', icon: 'layers' },
  { id: 'practice', label: 'Luyện tập', short: 'Luyện tập', icon: 'gamepad-2' },
  { id: 'curriculum', label: '42 Units', short: '42 Units', icon: 'map' },
  { id: 'pdfstudy', label: 'Sách & Bài tập', short: 'Sách PDF', icon: 'file-text' },
  { id: 'errors', label: 'Sổ lỗi sai', short: 'Sổ lỗi', icon: 'bookmark-check' }
];

const RANKS = [
  { min: 0, title: 'Tân binh B1', icon: '🚀' },
  { min: 150, title: 'Chiến binh B1', icon: '⚔️' },
  { min: 450, title: 'Thợ săn Từ Vựng', icon: '🎯' },
  { min: 900, title: 'Cao thủ Ngữ Pháp', icon: '🔥' },
  { min: 1600, title: 'Bậc thầy B1', icon: '🏆' },
  { min: 2500, title: 'Huyền thoại B1', icon: '👑' }
];

const OWL_QUOTES = [
  '"Chỉ cần 15 phút ôn từ + 40 phút bài mới mỗi ngày là 90 ngày chinh phục trọn quyển!"',
  '"Đừng sợ sai! Mỗi câu lưu vào Sổ lỗi là một bẫy đề thi bạn vừa gỡ thành công!"',
  '"Mẹo vàng: Luôn đọc to câu ví dụ khi lật thẻ để não ghi nhớ cả âm thanh lẫn ngữ cảnh!"',
  '"Duy trì chuỗi streak mỗi ngày — 10 phút đều đặn thắng xa 3 tiếng học dồn cuối tuần!"',
  '"Cẩn thận 3 bẫy kinh điển: slightly, opponent và arrive in / arrive at nhé!"'
];

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultCompletedUnitsFromUnit10() {
  return ['u1', 'u2', 'u3', 'r1', 'u4', 'u5', 'u6', 'r2', 'u7', 'u8', 'u9', 'r3'];
}

function createDefaultState() {
  return {
    userName: '',
    xp: 0,
    dailyXp: 0,
    dailyGoal: 60,
    streak: 1,
    lastActiveDate: todayKey(),
    soundEnabled: true,
    accent: 'en-GB',
    theme: 'light',
    vocabStatus: {}, // { [id]: 'new' | 'learning' | 'mastered' }
    customVocab: [],
    completedUnits: defaultCompletedUnitsFromUnit10(),
    currentUnitId: 'u10',
    dailyQuestsDone: {}, // { 'YYYY-MM-DD': { 'q-vocab': true } }
    errors: structuredClone(SEEDED_ERRORS),
    unitNotes: {}, // { [unitId]: string }
    workbookDrafts: {}, // { [unitId]: { [key]: value } }
    workbookScores: {}, // { [unitId]: { score, total, pct } }
    bookDrafts: {}, // { [unitId]: { 'A:1': value } }
    bookScores: {}, // { [unitId]: { score, total, pct } }
    workbookCustomRows: {}, // { [unitId]: [{ num, ans, ok }] }
    pdfOffset: 0,
    pdfZoom: 1.15
  };
}

let state = loadState();

// Ephemeral UI State
const ui = {
  tab: 'dashboard',
  owlQuoteIdx: 0,
  // Flashcards
  fcView: 'cards', // 'cards' | 'table'
  fcBatch: 'all',
  fcStatus: 'all',
  fcSearch: '',
  fcIndex: 0,
  fcFlipped: false,
  fcOrderIds: null,
  // Practice
  practiceMode: 'quiz', // 'quiz' | 'write' | 'match'
  practiceBatch: 'all',
  quizRound: null,
  writeRound: null,
  matchRound: null,
  // Curriculum
  activeLessonId: 'u10',
  lessonQuizAnswers: {},
  roadmapFilter: 'all',
  roadmapSearch: '',
  // PDF Study
  pdfItemId: state.currentUnitId || 'u10',
  pdfPageOffsetInUnit: 0,
  pdfRightTab: 'exercises', // 'exercises' | 'notes' | 'capture'
  pdfMeta: null,
  pdfTotalPages: 0,
  wbMode: 'book', // 'book' (100% exact book pages) | 'guided' (self-study prompts + VN explanations)
  wbFilterByPage: false,
  bookGraded: {}, // { [unitId]: { score, total, pct, details } }
  workbookGraded: {}, // { [unitId]: { score, total, pct, details } }
  wbHintsShown: {}, // { 'u10:A1': true }
  // Errors
  errorFilter: 'all'
};

function loadState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    const merged = { ...base, ...parsed };
    // Streak maintenance
    const today = todayKey();
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate + 'T00:00:00');
      const now = new Date(today + 'T00:00:00');
      const diffDays = Math.round((now - prev) / 86400000);
      if (diffDays === 1) {
        merged.streak = (merged.streak || 1) + 1;
      } else if (diffDays > 1) {
        merged.streak = 1;
      }
      merged.dailyXp = 0;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch (_) {
    return base;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    // ignore quota error
  }
}

function getAllVocab() {
  return [...INITIAL_VOCAB, ...(state.customVocab || [])];
}

function getVocabStatus(id) {
  return state.vocabStatus[id] || 'new';
}

function getRankInfo(xp) {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) idx = i;
  }
  const current = RANKS[idx];
  const next = RANKS[idx + 1] || null;
  const pct = next ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100)) : 100;
  return { current, next, pct };
}

function awardXp(amount, anchorEl = null) {
  const prevRank = getRankInfo(state.xp).current.title;
  state.xp += amount;
  state.dailyXp = (state.dailyXp || 0) + amount;
  state.lastActiveDate = todayKey();
  saveState();
  updateHeaderStats();
  spawnXpBubble(amount, anchorEl);

  const newRank = getRankInfo(state.xp).current.title;
  if (newRank !== prevRank) {
    playSound('levelup', state.soundEnabled);
    launchConfetti();
    showToast(`🎉 Thăng hạng: ${newRank}!`);
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  root.innerHTML = '';
  root.appendChild(el);
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 2600);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.innerHTML = state.theme === 'dark'
      ? '<i data-lucide="sun" width="18" height="18"></i>'
      : '<i data-lucide="moon" width="18" height="18"></i>';
  }
}

function updateSoundBtn() {
  const btn = document.getElementById('sound-toggle-btn');
  if (!btn) return;
  btn.innerHTML = state.soundEnabled
    ? '<i data-lucide="volume-2" width="18" height="18"></i>'
    : '<i data-lucide="volume-x" width="18" height="18"></i>';
  btn.style.opacity = state.soundEnabled ? '1' : '0.6';
}

function updateHeaderStats() {
  const streakEl = document.getElementById('header-streak-val');
  const xpEl = document.getElementById('header-xp-val');
  if (streakEl) streakEl.textContent = `${state.streak} ngày`;
  if (xpEl) xpEl.textContent = `${state.xp} XP`;
}

function renderNav() {
  const unresolvedErrors = state.errors.filter(e => !e.resolved).length;
  const desktop = document.getElementById('desktop-nav-tabs');
  const mobile = document.getElementById('mobile-nav-tabs');

  if (desktop) {
    desktop.innerHTML = NAV_ITEMS.map(item => `
      <button type="button" class="nav-tab ${ui.tab === item.id ? 'active' : ''}" data-tab="${item.id}">
        <i data-lucide="${item.icon}" width="17" height="17"></i>
        <span>${item.label}</span>
        ${item.id === 'errors' && unresolvedErrors > 0 ? `<span class="nav-badge">${unresolvedErrors}</span>` : ''}
      </button>
    `).join('');
  }

  if (mobile) {
    mobile.innerHTML = NAV_ITEMS.map(item => `
      <button type="button" class="mobile-tab ${ui.tab === item.id ? 'active' : ''}" data-tab="${item.id}">
        <i data-lucide="${item.icon}" width="19" height="19"></i>
        <span>${item.short}</span>
        ${item.id === 'errors' && unresolvedErrors > 0 ? `<span class="nav-badge" style="position:absolute;top:2px;right:8px;padding:0 5px;font-size:9px;">${unresolvedErrors}</span>` : ''}
      </button>
    `).join('');
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function owlSvgMarkup() {
  return `
    <svg viewBox="0 0 140 140" width="118" height="118" aria-label="Linh vật cú Destination B1">
      <!-- Headphones band -->
      <path d="M28 64 C28 24, 112 24, 112 64" fill="none" stroke="#1CB0F6" stroke-width="9" stroke-linecap="round"/>
      <!-- Ears / Tufts -->
      <polygon points="36,42 48,30 56,48" fill="#6366F1"/>
      <polygon points="104,42 92,30 84,48" fill="#6366F1"/>
      <!-- Owl Body -->
      <ellipse cx="70" cy="82" rx="38" ry="40" fill="#7C3AED"/>
      <ellipse cx="70" cy="92" rx="25" ry="26" fill="#EDE9FE"/>
      <!-- Belly feathers -->
      <path d="M58 88 Q62 93 66 88 M74 88 Q78 93 82 88 M64 98 Q70 104 76 98" fill="none" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Headphone cups -->
      <rect x="20" y="54" width="14" height="28" rx="7" fill="#58CC02" stroke="#3F9900" stroke-width="2.5"/>
      <rect x="106" y="54" width="14" height="28" rx="7" fill="#58CC02" stroke="#3F9900" stroke-width="2.5"/>
      <!-- Eyes -->
      <circle cx="55" cy="64" r="14" fill="#FFFFFF"/>
      <circle cx="85" cy="64" r="14" fill="#FFFFFF"/>
      <circle cx="57" cy="64" r="7" fill="#1E1B4B"/>
      <circle cx="83" cy="64" r="7" fill="#1E1B4B"/>
      <circle cx="59" cy="61" r="2.6" fill="#FFFFFF"/>
      <circle cx="85" cy="61" r="2.6" fill="#FFFFFF"/>
      <!-- Beak -->
      <polygon points="70,69 63,78 77,78" fill="#FFC800" stroke="#D99B00" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Cheeks -->
      <ellipse cx="42" cy="74" rx="5" ry="3" fill="#FDA4AF" opacity="0.7"/>
      <ellipse cx="98" cy="74" rx="5" ry="3" fill="#FDA4AF" opacity="0.7"/>
      <!-- Open B1 Book -->
      <path d="M44 108 L70 114 L96 108 L96 125 L70 131 L44 125 Z" fill="#FFFFFF" stroke="#4338CA" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="70" y1="114" x2="70" y2="131" stroke="#4338CA" stroke-width="2.5"/>
      <text x="57" y="122" font-family="Nunito,sans-serif" font-weight="900" font-size="9" fill="#4338CA" text-anchor="middle">B1</text>
      <line x1="76" y1="117" x2="90" y2="115" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
      <line x1="76" y1="122" x2="88" y2="120" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
}

function ringSvg(percent, color) {
  const r = 24;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(100, Math.max(0, percent)) / 100) * circ;
  return `
    <svg class="ring-svg" viewBox="0 0 60 60" aria-hidden="true">
      <circle class="ring-bg" cx="30" cy="30" r="${r}"></circle>
      <circle class="ring-fg" cx="30" cy="30" r="${r}" stroke="${color}"
        stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
    </svg>
  `;
}

/* ============================================================================
   TAB 1: DASHBOARD (TỔNG QUAN)
   ============================================================================ */
function renderDashboard() {
  const allVocab = getAllVocab();
  const masteredVocab = allVocab.filter(v => getVocabStatus(v.id) === 'mastered').length;
  const learningVocab = allVocab.filter(v => getVocabStatus(v.id) === 'learning').length;
  const vocabPct = Math.round((masteredVocab / Math.max(1, allVocab.length)) * 100);

  const unitsOnly = CURRICULUM.filter(c => c.id.startsWith('u'));
  const completedUnitsCount = unitsOnly.filter(u => state.completedUnits.includes(u.id)).length;
  const unitPct = Math.round((completedUnitsCount / unitsOnly.length) * 100);

  const todayDoneMap = state.dailyQuestsDone[todayKey()] || {};
  const questsDoneCount = DAILY_QUESTS.filter(q => todayDoneMap[q.id]).length;
  const questPct = Math.round((questsDoneCount / DAILY_QUESTS.length) * 100);

  const unresolvedErrors = state.errors.filter(e => !e.resolved).length;
  const currentUnit = CURRICULUM.find(c => c.id === state.currentUnitId) || CURRICULUM.find(c => c.id === 'u10');
  const rank = getRankInfo(state.xp);
  const greetingName = state.userName.trim() ? `Chào ${escapeHtml(state.userName.trim())}!` : 'Chào mừng bạn!';
  const dailyGoalPct = Math.min(100, Math.round(((state.dailyXp || 0) / state.dailyGoal) * 100));

  return `
    <div class="stack-lg fade-in">
      <!-- Gamified Hero Banner -->
      <section class="hero-banner">
        <div class="hero-grid">
          <div>
            <div class="hero-pills">
              <span class="hero-pill">${rank.current.icon} ${rank.current.title} · ${state.xp} XP</span>
              <span class="hero-pill hero-pill-green">✓ Công khai · Không cần đăng nhập</span>
            </div>
            <h1 class="hero-title">${greetingName} Chinh phục Destination B1 trong 90 ngày</h1>
            <p class="hero-desc">
              Điểm dừng hiện tại: <strong style="color:#FEF08A;">${escapeHtml(currentUnit.code)} — ${escapeHtml(currentUnit.title)}</strong>.
              Vừa ôn 65 từ trọng tâm mỗi ngày, vừa đi đều 3 units/tuần.
            </p>

            <div class="hero-xp-bar-wrap">
              <div class="hero-xp-meta">
                <span>${rank.next ? `Còn ${rank.next.min - state.xp} XP lên hạng ${rank.next.icon} ${rank.next.title}` : '👑 Bạn đã đạt hạng tối đa!'}</span>
                <span>Mục tiêu hôm nay: ${state.dailyXp || 0}/${state.dailyGoal} XP (${dailyGoalPct}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${rank.pct}%"></div>
              </div>
            </div>

            <div class="hero-actions">
              <button type="button" class="btn-3d btn-amber" data-goto-tab="flashcards">
                <i data-lucide="layers" width="17" height="17"></i> Lật thẻ từ vựng
              </button>
              <button type="button" class="btn-3d btn-green" data-goto-tab="curriculum" data-goto-lesson="${INTERACTIVE_LESSONS[currentUnit.id] ? currentUnit.id : 'u10'}">
                <i data-lucide="book-open" width="17" height="17"></i> Mở bài ${escapeHtml(currentUnit.code)}
              </button>
              <button type="button" class="btn-3d btn-ghost-light" data-goto-tab="practice">
                <i data-lucide="gamepad-2" width="17" height="17"></i> Chơi Mini-Game
              </button>
              <button type="button" class="btn-3d btn-sky" data-goto-tab="pdfstudy" data-goto-pdf="${currentUnit.id}">
                <i data-lucide="file-text" width="17" height="17"></i> Mở Sách PDF
              </button>
            </div>
          </div>

          <div class="mascot-stage">
            <div class="mascot-avatar" id="owl-mascot-btn" title="Nhấn vào cú để đổi câu động viên!">
              ${owlSvgMarkup()}
            </div>
            <div class="mascot-bubble" id="owl-bubble-text">
              ${OWL_QUOTES[ui.owlQuoteIdx]}
            </div>
          </div>
        </div>
      </section>

      <!-- Quick Personalization Bar -->
      <section class="card card-compact">
        <div class="quick-bar">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge badge-indigo" style="padding:8px 10px;"><i data-lucide="sliders-horizontal" width="16" height="16"></i></span>
            <div>
              <div style="font-weight:800;font-size:13.5px;">Tùy chỉnh nhanh cho mọi người học</div>
              <div style="font-size:12px;color:var(--text-muted);">Tự lưu trực tiếp trên trình duyệt — mở lại bất cứ lúc nào</div>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <input id="dash-name-input" class="input-field" style="width:185px;" placeholder="Tên của bạn (tùy chọn)" value="${escapeHtml(state.userName)}">
            <select id="dash-goal-select" class="select-field" title="Mục tiêu XP mỗi ngày">
              <option value="30" ${state.dailyGoal === 30 ? 'selected' : ''}>Nhẹ nhàng · 30 XP/ngày</option>
              <option value="60" ${state.dailyGoal === 60 ? 'selected' : ''}>Chuẩn · 60 XP/ngày</option>
              <option value="100" ${state.dailyGoal === 100 ? 'selected' : ''}>Tăng tốc · 100 XP/ngày</option>
            </select>
            <button type="button" id="preset-u1-btn" class="btn-3d btn-white btn-sm">Học từ Unit 1</button>
            <button type="button" id="preset-u10-btn" class="btn-3d btn-indigo btn-sm">Bắt đầu từ Unit 10</button>
          </div>
        </div>
      </section>

      <!-- 4 Gamified KPI Ring Cards -->
      <section class="kpi-grid">
        <div class="kpi-card">
          <div>
            <div class="kpi-label" style="color:var(--indigo-text);">Giáo trình B1</div>
            <div class="kpi-value">${completedUnitsCount} / ${unitsOnly.length}</div>
            <div class="kpi-sub">Hoàn thành ${unitPct}% sách</div>
          </div>
          ${ringSvg(unitPct, '#6366F1')}
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label" style="color:var(--green-text);">Kho từ vựng</div>
            <div class="kpi-value">${masteredVocab} / ${allVocab.length}</div>
            <div class="kpi-sub">${learningVocab} đang nhớ · ${allVocab.length - masteredVocab - learningVocab} mới</div>
          </div>
          ${ringSvg(vocabPct, '#58CC02')}
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label" style="color:var(--amber-text);">Nhiệm vụ hôm nay</div>
            <div class="kpi-value">${questsDoneCount} / ${DAILY_QUESTS.length}</div>
            <div class="kpi-sub">Nhịp 15p ôn + 40p bài mới</div>
          </div>
          ${ringSvg(questPct, '#FFC800')}
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label" style="color:var(--rose-text);">Sổ lỗi cần vá</div>
            <div class="kpi-value">${unresolvedErrors}</div>
            <div class="kpi-sub">${unresolvedErrors === 0 ? 'Tuyệt vời! Sạch lỗi sai' : 'Vá lỗi để nhận +10 XP'}</div>
          </div>
          <div style="width:54px;height:54px;border-radius:18px;background:var(--rose-soft);color:var(--rose-text);display:flex;align-items:center;justify-content:center;">
            <i data-lucide="shield-alert" width="26" height="26"></i>
          </div>
        </div>
      </section>

      <!-- Lower Dashboard Grid: Daily Quests + 3 Corrected Quizlet Traps -->
      <section class="two-col-grid">
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
            <div>
              <h2 style="margin:0;font-size:18px;font-weight:900;">🎯 Nhiệm vụ hôm nay (15 + 40)</h2>
              <div style="font-size:12.5px;color:var(--text-muted);">Tick hoàn thành mỗi bước để nhận +15 XP thưởng</div>
            </div>
            <span class="badge ${questsDoneCount === DAILY_QUESTS.length ? 'badge-green' : 'badge-indigo'}">${questsDoneCount}/${DAILY_QUESTS.length} xong</span>
          </div>

          <div class="stack-md">
            ${DAILY_QUESTS.map(q => {
              const done = !!todayDoneMap[q.id];
              return `
                <div class="quest-item ${done ? 'done' : ''}">
                  <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                    <button type="button" class="quest-check" data-toggle-quest="${q.id}" aria-label="Đánh dấu ${escapeHtml(q.title)}">
                      ${done ? '<i data-lucide="check" width="16" height="16"></i>' : ''}
                    </button>
                    <div style="min-width:0;">
                      <div style="font-weight:800;font-size:14px;${done ? 'text-decoration:line-through;opacity:0.75;' : ''}">${escapeHtml(q.title)}</div>
                      <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(q.desc)} · <strong style="color:var(--amber-text);">+${q.xp} XP</strong></div>
                    </div>
                  </div>
                  <button type="button" class="btn-3d ${done ? 'btn-white' : 'btn-green'} btn-sm" data-goto-tab="${q.tab}">
                    ${q.actionLabel}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <h2 style="margin:0;font-size:18px;font-weight:900;">⚠️ 3 bẫy đã sửa từ Quizlet gốc</h2>
              <span class="badge badge-rose">Rất hay sai</span>
            </div>
            <p style="font-size:12.5px;color:var(--text-muted);margin:0 0 12px;">
              3 thẻ từ vựng dễ nhầm nhất trong bộ 65 từ đã được chuẩn hóa lại nghĩa & chính tả:
            </p>
            <div class="stack-md">
              <div style="padding:12px 14px;border-radius:16px;background:var(--rose-soft);border:1.5px solid rgba(255,75,75,0.28);">
                <div style="font-weight:900;font-size:13.5px;color:var(--rose-text);">#8 slightly (adv)</div>
                <div style="font-size:12.5px;margin-top:2px;">Đúng là <strong>một chút, hơi, nhẹ</strong> — không phải "mảnh khảnh".</div>
              </div>
              <div style="padding:12px 14px;border-radius:16px;background:var(--amber-soft);border:1.5px solid rgba(255,200,0,0.4);">
                <div style="font-weight:900;font-size:13.5px;color:var(--amber-text);">#46 opponent (n)</div>
                <div style="font-size:12.5px;margin-top:2px;">Bắt đầu bằng chữ <strong>O</strong> (opponent = đối thủ), không phải "apponent".</div>
              </div>
              <div style="padding:12px 14px;border-radius:16px;background:var(--sky-soft);border:1.5px solid rgba(28,176,246,0.35);">
                <div style="font-weight:900;font-size:13.5px;color:var(--sky-text);">#63 arrive in / arrive at</div>
                <div style="font-size:12.5px;margin-top:2px;"><strong>IN</strong> + nơi lớn (TP/quốc gia) · <strong>AT</strong> + điểm cụ thể (sân bay, khách sạn).</div>
              </div>
            </div>
          </div>

          <button type="button" class="btn-3d btn-indigo" data-goto-tab="flashcards" data-goto-batch="fixed" style="width:100%;">
            <i data-lucide="zap" width="16" height="16"></i> Ôn ngay 3 thẻ đã sửa lỗi
          </button>
        </div>
      </section>
    </div>
  `;
}

/* ============================================================================
   TAB 2: VOCABULARY & 3D SRS FLASHCARDS (TỪ VỰNG)
   ============================================================================ */
function getFilteredVocab() {
  const all = getAllVocab();
  let list = all.filter(item => {
    if (ui.fcBatch === 'fixed' && !item.fixed) return false;
    else if (ui.fcBatch === 'custom' && !item.isCustom) return false;
    else if (['1', '2', '3', '4', '5'].includes(ui.fcBatch) && String(item.batch) !== ui.fcBatch) return false;

    const st = getVocabStatus(item.id);
    if (ui.fcStatus !== 'all' && st !== ui.fcStatus) return false;

    if (ui.fcSearch.trim()) {
      const q = ui.fcSearch.trim().toLowerCase();
      const hay = `${item.word} ${item.meaning} ${item.tip || ''} ${item.unit || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (ui.fcOrderIds && ui.fcOrderIds.length) {
    const orderMap = new Map(ui.fcOrderIds.map((id, idx) => [id, idx]));
    list.sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
  }
  return list;
}

function statusBadgeHtml(st) {
  if (st === 'mastered') return '<span class="badge badge-green">✓ Đã thuộc</span>';
  if (st === 'learning') return '<span class="badge badge-amber">◐ Đang nhớ</span>';
  return '<span class="badge badge-slate">○ Chưa thuộc</span>';
}

function renderFlashcards() {
  const allVocab = getAllVocab();
  const filtered = getFilteredVocab();
  if (ui.fcIndex >= filtered.length) ui.fcIndex = Math.max(0, filtered.length - 1);
  const current = filtered[ui.fcIndex] || null;
  const pct = filtered.length ? Math.round(((ui.fcIndex + 1) / filtered.length) * 100) : 0;

  return `
    <div class="stack-lg fade-in">
      <!-- Top Controls Card -->
      <section class="card card-compact">
        <div class="toolbar-row">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.fcView === 'cards' ? 'active' : ''}" data-fc-view="cards">🃏 Lật thẻ SRS</button>
              <button type="button" class="seg-btn ${ui.fcView === 'table' ? 'active' : ''}" data-fc-view="table">📋 Danh sách (${allVocab.length})</button>
            </div>

            <select id="fc-batch-select" class="select-field">
              ${VOCAB_BATCHES.map(b => `<option value="${b.id}" ${ui.fcBatch === b.id ? 'selected' : ''}>${b.label}</option>`).join('')}
            </select>

            <select id="fc-status-select" class="select-field">
              <option value="all" ${ui.fcStatus === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
              <option value="new" ${ui.fcStatus === 'new' ? 'selected' : ''}>Chưa thuộc</option>
              <option value="learning" ${ui.fcStatus === 'learning' ? 'selected' : ''}>Đang nhớ</option>
              <option value="mastered" ${ui.fcStatus === 'mastered' ? 'selected' : ''}>Đã thuộc</option>
            </select>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="accent-toggle-btn" class="btn-3d btn-white btn-sm" title="Đổi giọng phát âm Anh-Anh / Anh-Mỹ">
              ${state.accent === 'en-GB' ? '🇬🇧 Anh-Anh' : '🇺🇸 Anh-Mỹ'}
            </button>
            <button type="button" id="fc-shuffle-btn" class="btn-3d btn-amber btn-sm">
              <i data-lucide="shuffle" width="15" height="15"></i> Trộn thẻ
            </button>
            <button type="button" id="open-add-word-btn" class="btn-3d btn-green btn-sm">
              <i data-lucide="plus" width="15" height="15"></i> Thêm từ mới
            </button>
          </div>
        </div>
      </section>

      ${ui.fcView === 'cards' ? renderFlashcardStage(current, filtered.length, pct) : renderVocabTable(filtered)}
    </div>
  `;
}

function renderFlashcardStage(card, total, pct) {
  if (!card) {
    return `
      <div class="card" style="text-align:center;padding:48px 20px;">
        <div style="font-size:40px;margin-bottom:8px;">🎉</div>
        <h3 style="margin:0 0 6px;font-weight:900;">Không có thẻ nào khớp bộ lọc hiện tại!</h3>
        <p style="color:var(--text-muted);font-size:13.5px;margin:0 0 16px;">Hãy đổi bộ lọc sang "Tất cả" hoặc "Mọi trạng thái" để tiếp tục ôn luyện.</p>
        <button type="button" id="fc-reset-filter-btn" class="btn-3d btn-indigo btn-sm">Xem lại tất cả từ</button>
      </div>
    `;
  }

  const st = getVocabStatus(card.id);
  return `
    <div class="flashcard-stage stack-md">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:13px;font-weight:800;color:var(--text-secondary);">
        <span>Thẻ <strong>${ui.fcIndex + 1} / ${total}</strong> · ${escapeHtml(card.unit || 'Tự thêm')}</span>
        <span style="font-size:12px;color:var(--text-muted);">Phím tắt: <kbd style="padding:2px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface);">Space</kbd> lật · <kbd style="padding:2px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface);">1</kbd> <kbd style="padding:2px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface);">2</kbd> <kbd style="padding:2px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface);">3</kbd> đánh giá · <kbd style="padding:2px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface);">S</kbd> nghe</span>
      </div>

      <div class="progress-track" style="height:10px;background:var(--border);">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <!-- 3D Flip Card -->
      <div class="perspective-scene" id="flashcard-flip-zone">
        <div class="flashcard-inner ${ui.fcFlipped ? 'flipped' : ''}">
          <!-- Front -->
          <div class="flashcard-face">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span class="badge badge-indigo">#${card.id} · ${escapeHtml(card.pos)}</span>
                ${card.fixed ? '<span class="badge badge-rose">✓ Đã sửa lỗi Quizlet</span>' : ''}
              </div>
              ${statusBadgeHtml(st)}
            </div>

            <div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px 0;">
              <div class="fc-word">${escapeHtml(card.word)}</div>
              ${card.ipa ? `<div class="fc-ipa">${escapeHtml(card.ipa)}</div>` : ''}
              <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(card.word)}">
                <i data-lucide="volume-2" width="16" height="16"></i> Nghe phát âm chuẩn
              </button>
            </div>

            <div style="text-align:center;font-size:13px;font-weight:700;color:var(--text-muted);">
              👆 Chạm vào thẻ (hoặc nhấn Space) để lật xem nghĩa & mẹo nhớ
            </div>
          </div>

          <!-- Back -->
          <div class="flashcard-face flashcard-back">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="badge badge-indigo">${escapeHtml(card.word)} (${escapeHtml(card.pos)})</span>
              <button type="button" class="btn-3d btn-white btn-sm" data-speak="${escapeHtml(card.example || card.word)}">
                <i data-lucide="volume-2" width="15" height="15"></i> Nghe ví dụ
              </button>
            </div>

            <div style="text-align:center;margin:8px 0;">
              <div style="font-size:clamp(22px,3.2vw,28px);font-weight:900;color:var(--text-primary);line-height:1.3;">
                ${escapeHtml(card.meaning)}
              </div>
              ${card.example ? `
                <div style="margin-top:10px;padding:10px 14px;border-radius:14px;background:var(--surface);border:1.5px solid var(--border);font-size:13.5px;font-style:italic;color:var(--text-secondary);">
                  "${escapeHtml(card.example)}"
                </div>
              ` : ''}
            </div>

            <div class="stack-md" style="gap:8px;">
              ${card.tip ? `
                <div style="padding:10px 14px;border-radius:14px;background:var(--amber-soft);color:var(--amber-text);font-size:12.5px;font-weight:700;">
                  💡 <strong>Mẹo nhớ:</strong> ${escapeHtml(card.tip)}
                </div>
              ` : ''}
              ${card.fixNote ? `
                <div style="padding:10px 14px;border-radius:14px;background:var(--rose-soft);color:var(--rose-text);font-size:12px;font-weight:700;">
                  🛠️ <strong>Lưu ý sửa lỗi:</strong> ${escapeHtml(card.fixNote)}
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>

      <!-- SRS Rating Buttons -->
      <div class="srs-grid">
        <button type="button" class="btn-3d btn-rose" data-srs-rate="new" data-card-id="${card.id}">
          1 · Chưa thuộc
        </button>
        <button type="button" class="btn-3d btn-amber" data-srs-rate="learning" data-card-id="${card.id}">
          2 · Hơi nhớ (+5 XP)
        </button>
        <button type="button" class="btn-3d btn-green" data-srs-rate="mastered" data-card-id="${card.id}">
          3 · Thuộc rồi! (+10 XP)
        </button>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <button type="button" id="fc-prev-btn" class="btn-3d btn-white btn-sm">
          <i data-lucide="chevron-left" width="16" height="16"></i> Thẻ trước
        </button>
        <button type="button" id="fc-next-btn" class="btn-3d btn-white btn-sm">
          Thẻ sau <i data-lucide="chevron-right" width="16" height="16"></i>
        </button>
      </div>
    </div>
  `;
}

function renderVocabTable(list) {
  return `
    <div class="stack-md">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <input id="fc-search-input" class="input-field" style="flex:1;min-width:220px;" placeholder="🔎 Tìm từ tiếng Anh, nghĩa tiếng Việt, Unit..." value="${escapeHtml(ui.fcSearch)}">
        <span class="badge badge-indigo">Hiển thị ${list.length} từ</span>
      </div>

      <div class="table-wrap">
        <table class="vocab-table">
          <thead>
            <tr>
              <th style="width:52px;">#</th>
              <th style="min-width:190px;">Từ vựng & Phát âm</th>
              <th>Nghĩa, Ví dụ & Mẹo nhớ</th>
              <th style="width:140px;">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            ${list.length === 0 ? `
              <tr><td colspan="4" style="text-align:center;padding:30px;color:var(--text-muted);font-weight:700;">Không tìm thấy từ vựng phù hợp.</td></tr>
            ` : list.map(item => {
              const st = getVocabStatus(item.id);
              return `
                <tr>
                  <td style="font-weight:900;color:var(--text-muted);">${item.id}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <button type="button" class="icon-btn" style="width:30px;height:30px;border-radius:9px;" data-speak="${escapeHtml(item.word)}" title="Nghe phát âm">
                        <i data-lucide="volume-2" width="14" height="14"></i>
                      </button>
                      <div>
                        <div style="font-weight:900;font-size:15px;">${escapeHtml(item.word)} <span style="font-weight:700;font-size:12px;color:var(--indigo-text);">(${escapeHtml(item.pos)})</span></div>
                        <div style="font-size:11.5px;color:var(--text-muted);">${item.ipa ? escapeHtml(item.ipa) + ' · ' : ''}${escapeHtml(item.unit || 'Tự thêm')}${item.batch ? ` · Lô ${item.batch}` : ''}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="font-weight:800;font-size:14px;color:var(--text-primary);">${escapeHtml(item.meaning)}</div>
                    ${item.example ? `<div style="font-size:12.5px;font-style:italic;color:var(--text-secondary);margin-top:2px;">"${escapeHtml(item.example)}"</div>` : ''}
                    ${item.tip ? `<div style="font-size:12px;color:var(--text-muted);margin-top:3px;">💡 ${escapeHtml(item.tip)}</div>` : ''}
                    ${item.fixNote ? `<div style="font-size:11.5px;color:var(--rose-text);font-weight:700;margin-top:4px;">🛠️ ${escapeHtml(item.fixNote)}</div>` : ''}
                  </td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <button type="button" class="btn-3d btn-white btn-sm" style="padding:5px 10px;font-size:11.5px;" data-cycle-status="${item.id}" title="Nhấn để đổi trạng thái">
                        ${st === 'mastered' ? '✓ Đã thuộc' : st === 'learning' ? '◐ Đang nhớ' : '○ Chưa thuộc'}
                      </button>
                      ${item.isCustom ? `
                        <button type="button" class="icon-btn" style="width:30px;height:30px;color:var(--rose);" data-del-custom-word="${item.id}" title="Xóa từ tự thêm">
                          <i data-lucide="trash-2" width="14" height="14"></i>
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ============================================================================
   TAB 3: PRACTICE MINI-GAMES (LUYỆN TẬP)
   ============================================================================ */
function getPracticePool() {
  const all = getAllVocab();
  if (ui.practiceBatch === 'weak') {
    const weak = all.filter(v => getVocabStatus(v.id) !== 'mastered');
    return weak.length >= 6 ? weak : all;
  }
  if (['1', '2', '3', '4', '5'].includes(ui.practiceBatch)) {
    return all.filter(v => String(v.batch) === ui.practiceBatch);
  }
  return all;
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initQuizRound() {
  const pool = getPracticePool();
  const picked = shuffleArr(pool).slice(0, Math.min(8, pool.length));
  const all = getAllVocab();
  const questions = picked.map(item => {
    const distractors = shuffleArr(all.filter(v => v.id !== item.id)).slice(0, 3);
    const options = shuffleArr([item, ...distractors]).map(v => ({ id: v.id, meaning: v.meaning }));
    return { item, options };
  });
  ui.quizRound = { questions, index: 0, score: 0, combo: 0, bestCombo: 0, selectedId: null, finished: false };
}

function initWriteRound() {
  const pool = getPracticePool();
  const picked = shuffleArr(pool).slice(0, Math.min(8, pool.length));
  ui.writeRound = { items: picked, index: 0, score: 0, combo: 0, revealCount: 1, feedback: null, finished: false };
}

function initMatchRound() {
  const pool = getPracticePool();
  const picked = shuffleArr(pool).slice(0, Math.min(6, pool.length));
  ui.matchRound = {
    left: shuffleArr(picked.map(v => ({ id: v.id, text: v.word, pos: v.pos }))),
    right: shuffleArr(picked.map(v => ({ id: v.id, text: v.meaning }))),
    matchedIds: [],
    selectedLeft: null,
    selectedRight: null,
    wrongPair: null,
    mistakes: 0,
    startedAt: Date.now(),
    elapsedSec: 0,
    finished: false
  };
}

function ensurePracticeRound() {
  if (ui.practiceMode === 'quiz' && !ui.quizRound) initQuizRound();
  if (ui.practiceMode === 'write' && !ui.writeRound) initWriteRound();
  if (ui.practiceMode === 'match' && !ui.matchRound) initMatchRound();
}

function renderPractice() {
  ensurePracticeRound();

  return `
    <div class="stack-lg fade-in">
      <section class="card card-compact">
        <div class="toolbar-row">
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.practiceMode === 'quiz' ? 'active' : ''}" data-practice-mode="quiz">🎯 Trắc nghiệm</button>
            <button type="button" class="seg-btn ${ui.practiceMode === 'write' ? 'active' : ''}" data-practice-mode="write">⌨️ Gõ đáp án</button>
            <button type="button" class="seg-btn ${ui.practiceMode === 'match' ? 'active' : ''}" data-practice-mode="match">🧩 Nối cặp nhanh</button>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <select id="practice-batch-select" class="select-field">
              <option value="all" ${ui.practiceBatch === 'all' ? 'selected' : ''}>Tất cả từ vựng</option>
              <option value="weak" ${ui.practiceBatch === 'weak' ? 'selected' : ''}>Ưu tiên từ chưa thuộc</option>
              <option value="1" ${ui.practiceBatch === '1' ? 'selected' : ''}>Lô 1 (#1–12)</option>
              <option value="2" ${ui.practiceBatch === '2' ? 'selected' : ''}>Lô 2 (#13–25)</option>
              <option value="3" ${ui.practiceBatch === '3' ? 'selected' : ''}>Lô 3 (#26–38)</option>
              <option value="4" ${ui.practiceBatch === '4' ? 'selected' : ''}>Lô 4 (#39–51)</option>
              <option value="5" ${ui.practiceBatch === '5' ? 'selected' : ''}>Lô 5 (#52–65)</option>
            </select>
            <button type="button" id="practice-restart-btn" class="btn-3d btn-green btn-sm">
              <i data-lucide="refresh-cw" width="15" height="15"></i> Vòng mới
            </button>
          </div>
        </div>
      </section>

      <div class="game-arena">
        ${ui.practiceMode === 'quiz' ? renderQuizGame() : ui.practiceMode === 'write' ? renderWriteGame() : renderMatchGame()}
      </div>
    </div>
  `;
}

function renderQuizGame() {
  const r = ui.quizRound;
  if (r.finished) {
    const acc = Math.round((r.score / r.questions.length) * 100);
    return `
      <div class="card animate-pop" style="text-align:center;padding:36px 24px;">
        <div style="font-size:52px;margin-bottom:8px;">${acc >= 80 ? '🏆' : '💪'}</div>
        <h2 style="margin:0 0 6px;font-size:26px;font-weight:900;">Hoàn thành vòng Trắc nghiệm!</h2>
        <p style="color:var(--text-secondary);margin:0 0 20px;">Đúng <strong>${r.score}/${r.questions.length}</strong> câu (${acc}%) · Combo cao nhất: <strong>🔥 x${r.bestCombo}</strong></p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button type="button" id="practice-restart-btn-2" class="btn-3d btn-green btn-lg">Chơi vòng mới</button>
          <button type="button" class="btn-3d btn-indigo btn-lg" data-practice-mode="write">Thử Gõ đáp án →</button>
        </div>
      </div>
    `;
  }

  const cur = r.questions[r.index];
  const pct = Math.round(((r.index + 1) / r.questions.length) * 100);
  const answered = r.selectedId !== null;
  const isRight = answered && r.selectedId === cur.item.id;

  return `
    <div class="card stack-md">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span style="font-size:13px;font-weight:800;color:var(--text-muted);">Câu ${r.index + 1} / ${r.questions.length}</span>
        <div style="display:flex;gap:8px;align-items:center;">
          ${r.combo >= 2 ? `<span class="badge badge-amber animate-pop">🔥 Combo x${r.combo}</span>` : ''}
          <span class="badge badge-green">Đúng: ${r.score}</span>
        </div>
      </div>

      <div class="progress-track" style="height:10px;background:var(--border);">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div style="padding:8px 0;">
        <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:var(--indigo-text);margin-bottom:4px;">
          Chọn nghĩa đúng cho từ sau (${escapeHtml(cur.item.pos)})
        </div>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="font-family:'Nunito',sans-serif;font-size:34px;font-weight:900;">${escapeHtml(cur.item.word)}</div>
          <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(cur.item.word)}">
            <i data-lucide="volume-2" width="16" height="16"></i> Nghe
          </button>
        </div>
      </div>

      <div class="stack-md" style="gap:10px;">
        ${cur.options.map((opt, idx) => {
          let cls = 'quiz-option';
          if (answered) {
            if (opt.id === cur.item.id) cls += ' correct';
            else if (opt.id === r.selectedId) cls += ' wrong';
          }
          return `
            <button type="button" class="${cls}" data-quiz-choice="${opt.id}" ${answered ? 'disabled' : ''}>
              <span class="opt-key">${idx + 1}</span>
              <span>${escapeHtml(opt.meaning)}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${answered ? `
        <div class="animate-pop" style="padding:14px 16px;border-radius:18px;background:${isRight ? 'var(--green-soft)' : 'var(--rose-soft)'};border:2px solid ${isRight ? 'var(--green)' : 'var(--rose)'};display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div style="flex:1;min-width:200px;">
            <div style="font-weight:900;font-size:15px;color:${isRight ? 'var(--green-text)' : 'var(--rose-text)'};">
              ${isRight ? '🎉 Chính xác! +10 XP' : `❌ Chưa đúng — Đáp án: ${escapeHtml(cur.item.meaning)}`}
            </div>
            ${cur.item.tip ? `<div style="font-size:12.5px;margin-top:3px;color:var(--text-secondary);">💡 ${escapeHtml(cur.item.tip)}</div>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!isRight ? `
              <button type="button" class="btn-3d btn-white btn-sm" data-log-vocab-error="${cur.item.id}">
                + Lưu Sổ lỗi
              </button>
            ` : ''}
            <button type="button" id="quiz-next-btn" class="btn-3d ${isRight ? 'btn-green' : 'btn-rose'} btn-sm">
              ${r.index + 1 === r.questions.length ? 'Xem kết quả' : 'Câu tiếp theo →'}
            </button>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function buildWriteHint(word, revealCount) {
  const clean = word.split('=')[0].split('/')[0].trim();
  let shown = 0;
  return clean.split('').map(ch => {
    if (ch === ' ') return '  ';
    if (shown < revealCount) {
      shown++;
      return ch;
    }
    return '_';
  }).join('');
}

function renderWriteGame() {
  const r = ui.writeRound;
  if (r.finished) {
    const acc = Math.round((r.score / r.items.length) * 100);
    return `
      <div class="card animate-pop" style="text-align:center;padding:36px 24px;">
        <div style="font-size:52px;margin-bottom:8px;">⌨️</div>
        <h2 style="margin:0 0 6px;font-size:26px;font-weight:900;">Hoàn thành vòng Gõ đáp án!</h2>
        <p style="color:var(--text-secondary);margin:0 0 20px;">Đúng <strong>${r.score}/${r.items.length}</strong> từ (${acc}%)</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button type="button" id="practice-restart-btn-2" class="btn-3d btn-green btn-lg">Chơi vòng mới</button>
          <button type="button" class="btn-3d btn-indigo btn-lg" data-practice-mode="match">Thử Nối cặp nhanh →</button>
        </div>
      </div>
    `;
  }

  const item = r.items[r.index];
  const hint = buildWriteHint(item.word, r.revealCount);
  const pct = Math.round(((r.index + 1) / r.items.length) * 100);

  return `
    <div class="card stack-md">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:13px;font-weight:800;color:var(--text-muted);">Từ ${r.index + 1} / ${r.items.length} · (${escapeHtml(item.pos)})</span>
        <span class="badge badge-green">Đúng: ${r.score}</span>
      </div>

      <div class="progress-track" style="height:10px;background:var(--border);">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div>
        <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:var(--indigo-text);margin-bottom:4px;">Gõ từ tiếng Anh tương ứng</div>
        <div style="font-family:'Nunito',sans-serif;font-size:24px;font-weight:900;line-height:1.3;">${escapeHtml(item.meaning)}</div>
        <div style="margin-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--text-muted);font-weight:700;">Gợi ý:</span>
          <code style="font-size:15px;font-weight:900;letter-spacing:2px;color:var(--indigo-text);background:var(--indigo-soft);padding:4px 10px;border-radius:10px;">${escapeHtml(hint)}</code>
          ${!r.feedback ? `
            <button type="button" id="write-hint-btn" class="btn-3d btn-white btn-sm" style="padding:5px 10px;font-size:11.5px;">💡 Mở thêm 1 chữ</button>
          ` : ''}
        </div>
      </div>

      <form id="write-check-form" style="display:flex;gap:10px;flex-wrap:wrap;">
        <input id="write-answer-input" class="input-field" style="flex:1;min-width:200px;font-size:16px;" autocomplete="off" placeholder="Nhập từ tiếng Anh..." ${r.feedback ? 'disabled' : ''}>
        ${!r.feedback ? `<button type="submit" class="btn-3d btn-indigo">Kiểm tra</button>` : ''}
      </form>

      ${r.feedback ? `
        <div class="animate-pop" style="padding:14px 16px;border-radius:18px;background:${r.feedback.ok ? 'var(--green-soft)' : 'var(--rose-soft)'};border:2px solid ${r.feedback.ok ? 'var(--green)' : 'var(--rose)'};display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-weight:900;font-size:15px;color:${r.feedback.ok ? 'var(--green-text)' : 'var(--rose-text)'};">
              ${r.feedback.ok ? '🎉 Chuẩn xác! +15 XP' : `❌ Đáp án đúng: ${escapeHtml(item.word)}`}
            </div>
            ${item.tip ? `<div style="font-size:12.5px;margin-top:3px;color:var(--text-secondary);">💡 ${escapeHtml(item.tip)}</div>` : ''}
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(item.word)}">🔊 Nghe</button>
            <button type="button" id="write-next-btn" class="btn-3d ${r.feedback.ok ? 'btn-green' : 'btn-rose'} btn-sm">
              ${r.index + 1 === r.items.length ? 'Xem kết quả' : 'Từ tiếp theo →'}
            </button>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderMatchGame() {
  const r = ui.matchRound;
  if (r.finished) {
    return `
      <div class="card animate-pop" style="text-align:center;padding:36px 24px;">
        <div style="font-size:52px;margin-bottom:8px;">⚡</div>
        <h2 style="margin:0 0 6px;font-size:26px;font-weight:900;">Nối sạch ${r.left.length} cặp trong ${r.elapsedSec}s!</h2>
        <p style="color:var(--text-secondary);margin:0 0 20px;">Số lần chọn nhầm: <strong>${r.mistakes}</strong> · Thưởng <strong>+25 XP</strong></p>
        <button type="button" id="practice-restart-btn-2" class="btn-3d btn-green btn-lg">Chơi vòng mới ngay</button>
      </div>
    `;
  }

  return `
    <div class="card stack-md">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <div style="font-weight:800;font-size:14px;">🧩 Nối 1 từ tiếng Anh (trái) với nghĩa tiếng Việt đúng (phải)</div>
        <span class="badge badge-indigo">Đã nối: ${r.matchedIds.length} / ${r.left.length}</span>
      </div>

      <div class="match-grid">
        <div class="stack-md" style="gap:10px;">
          ${r.left.map(card => {
            const matched = r.matchedIds.includes(card.id);
            const selected = r.selectedLeft === card.id;
            const wrong = r.wrongPair && r.wrongPair.left === card.id;
            return `
              <button type="button" class="match-card ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${wrong ? 'wrong-flash' : ''}"
                data-match-left="${card.id}" ${matched ? 'disabled' : ''}>
                <span>${escapeHtml(card.text)} <small style="opacity:0.65;">(${escapeHtml(card.pos)})</small></span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="stack-md" style="gap:10px;">
          ${r.right.map(card => {
            const matched = r.matchedIds.includes(card.id);
            const selected = r.selectedRight === card.id;
            const wrong = r.wrongPair && r.wrongPair.right === card.id;
            return `
              <button type="button" class="match-card ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${wrong ? 'wrong-flash' : ''}"
                data-match-right="${card.id}" ${matched ? 'disabled' : ''}>
                <span style="font-weight:700;font-size:13px;">${escapeHtml(card.text)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   TAB 4: 42 UNITS ROADMAP & INTERACTIVE LESSONS
   ============================================================================ */
function countBookQuestions(id) {
  const bk = BOOK_KEYS[id];
  if (!bk) return 0;
  return bk.parts.reduce((sum, p) => sum + p.items.length, 0);
}

function countWorkbookQuestions(id) {
  const wb = WORKBOOK_EXERCISES[id];
  if (!wb) return 0;
  return wb.parts.reduce((sum, p) => sum + p.items.length, 0);
}

function renderCurriculum() {
  const lesson = INTERACTIVE_LESSONS[ui.activeLessonId] || INTERACTIVE_LESSONS.u10;
  const allUnitItems = CURRICULUM.filter(c => c.id.startsWith('u'));
  const curLessonIdx = allUnitItems.findIndex(u => u.id === lesson.id);
  const prevUnit = curLessonIdx > 0 ? allUnitItems[curLessonIdx - 1] : null;
  const nextUnit = curLessonIdx >= 0 && curLessonIdx + 1 < allUnitItems.length ? allUnitItems[curLessonIdx + 1] : null;
  const wbCount = countWorkbookQuestions(lesson.id);

  const filteredRoadmap = CURRICULUM.filter(item => {
    if (ui.roadmapFilter === 'm1' && item.month !== 1) return false;
    if (ui.roadmapFilter === 'm2' && item.month !== 2) return false;
    if (ui.roadmapFilter === 'm3' && item.month !== 3) return false;
    if (ui.roadmapFilter === 'todo' && state.completedUnits.includes(item.id)) return false;
    if (ui.roadmapSearch.trim()) {
      const q = ui.roadmapSearch.trim().toLowerCase();
      if (!`${item.code} ${item.title} ${item.type} ${item.week}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="stack-lg fade-in">
      <!-- Interactive Lesson Card (ALL 42 Units) -->
      <section class="card stack-md">
        <div class="toolbar-row">
          <div style="flex:1;min-width:240px;">
            <span class="badge badge-indigo" style="margin-bottom:6px;">⚡ BÀI HỌC TƯƠNG TÁC · ĐẦY ĐỦ 42/42 UNITS</span>
            <h2 style="margin:0;font-size:22px;font-weight:900;">${escapeHtml(lesson.heading)}</h2>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">${escapeHtml(lesson.subtitle)}</div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
            ${prevUnit ? `<button type="button" class="btn-3d btn-white btn-sm" data-lesson-id="${prevUnit.id}" title="${escapeHtml(prevUnit.code)}">← ${escapeHtml(prevUnit.code)}</button>` : ''}
            <select id="lesson-unit-select" class="select-field" style="max-width:250px;">
              ${allUnitItems.map(u => `<option value="${u.id}" ${u.id === lesson.id ? 'selected' : ''}>${escapeHtml(u.code)} — ${escapeHtml(u.title)}</option>`).join('')}
            </select>
            ${nextUnit ? `<button type="button" class="btn-3d btn-white btn-sm" data-lesson-id="${nextUnit.id}" title="${escapeHtml(nextUnit.code)}">${escapeHtml(nextUnit.code)} →</button>` : ''}
          </div>
        </div>

        <div class="lesson-cards-grid">
          ${lesson.cards.map(c => `
            <div class="lesson-box tone-${c.tone}">
              <div style="font-weight:900;font-size:14px;margin-bottom:4px;">${escapeHtml(c.title)}</div>
              <div style="font-size:13px;line-height:1.55;color:var(--text-primary);">${escapeHtml(c.body)}</div>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:16px;background:var(--green-soft);border:2px solid var(--green);">
          <div style="font-weight:800;font-size:13.5px;color:var(--green-text);">
            ✍️ Sẵn sàng thực hành? ${escapeHtml(lesson.tabLabel)} có <strong>${wbCount} câu bài tập tự chấm</strong> kèm giải thích chi tiết từng câu!
          </div>
          <button type="button" class="btn-3d btn-green btn-sm" data-goto-tab="pdfstudy" data-goto-pdf="${lesson.id}">
            Làm bài tập ${escapeHtml(lesson.tabLabel)} (${wbCount} câu) →
          </button>
        </div>

        <!-- 3-Question Instant Self-Check Quiz -->
        <div style="padding-top:10px;border-top:2px dashed var(--border);">
          <div style="font-weight:900;font-size:15px;margin-bottom:12px;">⚡ Kiểm tra nhanh tại chỗ (3 câu · +10 XP mỗi câu đúng)</div>
          <div class="stack-md">
            ${lesson.quiz.map((qObj, qi) => {
              const key = `${lesson.id}-${qi}`;
              const picked = ui.lessonQuizAnswers[key];
              const hasPicked = picked !== undefined;
              const isOk = picked === qObj.answer;
              return `
                <div style="padding:14px 16px;border-radius:16px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                  <div style="font-weight:800;font-size:14px;margin-bottom:10px;">${escapeHtml(qObj.q)}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${qObj.options.map((opt, oi) => {
                      let btnCls = 'btn-white';
                      if (hasPicked) {
                        if (oi === qObj.answer) btnCls = 'btn-green';
                        else if (oi === picked) btnCls = 'btn-rose';
                      }
                      return `
                        <button type="button" class="btn-3d ${btnCls} btn-sm" data-lesson-quiz="${lesson.id}" data-qi="${qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>
                          ${escapeHtml(opt)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${hasPicked ? `
                    <div style="margin-top:8px;font-size:12.5px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">
                      ${isOk ? '✓ Chuẩn xác! ' : '✗ Chưa đúng! '}${escapeHtml(qObj.explain)}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Full 90-Day Curriculum Map -->
      <section class="card stack-md">
        <div class="toolbar-row">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:900;">🗺️ Bản đồ trọn bộ Destination B1 (42 Units + 14 Reviews + 2 Tests)</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">100% các bài đều có bài tập điền đáp án & chấm tự động chi tiết (724 câu)</div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.roadmapFilter === 'all' ? 'active' : ''}" data-roadmap-filter="all">Tất cả</button>
              <button type="button" class="seg-btn ${ui.roadmapFilter === 'm1' ? 'active' : ''}" data-roadmap-filter="m1">Tháng 1</button>
              <button type="button" class="seg-btn ${ui.roadmapFilter === 'm2' ? 'active' : ''}" data-roadmap-filter="m2">Tháng 2</button>
              <button type="button" class="seg-btn ${ui.roadmapFilter === 'm3' ? 'active' : ''}" data-roadmap-filter="m3">Tháng 3</button>
              <button type="button" class="seg-btn ${ui.roadmapFilter === 'todo' ? 'active' : ''}" data-roadmap-filter="todo">Chưa học</button>
            </div>
            <input id="roadmap-search-input" class="input-field" style="width:200px;" placeholder="Tìm Unit / chủ đề..." value="${escapeHtml(ui.roadmapSearch)}">
          </div>
        </div>

        <div class="roadmap-list">
          ${filteredRoadmap.map(item => {
            const done = state.completedUnits.includes(item.id);
            const isCurrent = state.currentUnitId === item.id;
            const savedScore = (state.workbookScores || {})[item.id];
            const qCount = countWorkbookQuestions(item.id);
            const typeBadge = item.type === 'Grammar' ? 'badge-indigo'
              : item.type === 'Vocabulary' ? 'badge-green'
              : item.type === 'Progress Test' ? 'badge-rose' : 'badge-amber';
            return `
              <div class="roadmap-item ${done ? 'completed' : ''} ${isCurrent ? 'current-focus' : ''}">
                <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:220px;">
                  <button type="button" class="quest-check" style="${done ? 'background:var(--green);border-color:var(--green-dark);' : ''}" data-toggle-unit="${item.id}" aria-label="Hoàn thành ${escapeHtml(item.code)}">
                    ${done ? '<i data-lucide="check" width="16" height="16"></i>' : ''}
                  </button>
                  <div style="min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <strong style="font-size:15px;">${escapeHtml(item.code)}</strong>
                      <span class="badge ${typeBadge}">${escapeHtml(item.type)}</span>
                      <span class="badge badge-slate">${escapeHtml(item.week)}</span>
                      ${isCurrent ? '<span class="badge badge-sky">📍 Đang học</span>' : ''}
                      ${savedScore ? `<span class="badge ${savedScore.pct >= 80 ? 'badge-green' : 'badge-amber'}">🏆 ${savedScore.score}/${savedScore.total} (${savedScore.pct}%)</span>` : ''}
                    </div>
                    <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(item.title)}</div>
                  </div>
                </div>

                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${INTERACTIVE_LESSONS[item.id] ? `
                    <button type="button" class="btn-3d btn-indigo btn-sm" data-lesson-jump="${item.id}">Lý thuyết</button>
                  ` : ''}
                  <button type="button" class="btn-3d btn-green btn-sm" data-goto-tab="pdfstudy" data-goto-pdf="${item.id}">
                    ✍️ Làm bài (${qCount} câu) · Tr. ${item.page}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;
}

/* ============================================================================
   TAB 5: SÁCH PDF & BÀI TẬP TỰ CHẤM
   ============================================================================ */
function findStudyItem(id) {
  return CURRICULUM.find(c => c.id === id) || REFERENCE_APPENDIX.find(r => r.id === id) || CURRICULUM[0];
}

function renderPdfStudy() {
  const item = findStudyItem(ui.pdfItemId);
  const totalUnitPages = Math.min(item.pages || 3, 6);
  if (ui.pdfPageOffsetInUnit >= totalUnitPages) ui.pdfPageOffsetInUnit = 0;

  const bookPage = item.page + ui.pdfPageOffsetInUnit;
  const targetPdfPage = Math.max(1, bookPage + (state.pdfOffset || 0));
  const isDone = state.completedUnits.includes(item.id);
  const hasPdf = !!ui.pdfMeta;

  const unitVocab = getAllVocab().filter(v => v.unit && v.unit.toLowerCase() === item.code.toLowerCase());

  return `
    <div class="stack-lg fade-in">
      <!-- Top PDF & Unit Control Bar -->
      <section class="card card-compact stack-md">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;min-width:240px;">
            <label class="btn-3d ${hasPdf ? 'btn-green' : 'btn-indigo'} btn-sm" style="cursor:pointer;">
              <i data-lucide="upload" width="15" height="15"></i>
              ${hasPdf ? '✓ Đổi file PDF khác' : '📂 Nạp file Destination B1.pdf (Lưu 1 lần)'}
              <input id="pdf-upload-input" type="file" accept="application/pdf" class="sr-only">
            </label>

            <select id="pdf-unit-select" class="select-field" style="flex:1;min-width:240px;max-width:480px;">
              <optgroup label="Toàn bộ 42 Units, 14 Reviews & 2 Progress Tests (100% có bài tự chấm)">
                ${CURRICULUM.map(c => {
                  const sc = (state.workbookScores || {})[c.id];
                  const mark = sc ? ` [${sc.score}/${sc.total}]` : '';
                  return `<option value="${c.id}" ${c.id === item.id ? 'selected' : ''}>${escapeHtml(c.code)} (Tr. ${c.page})${mark} — ${escapeHtml(c.title)}</option>`;
                }).join('')}
              </optgroup>
              <optgroup label="Phụ lục & Đáp án cuối sách">
                ${REFERENCE_APPENDIX.map(r => `<option value="${r.id}" ${r.id === item.id ? 'selected' : ''}>${escapeHtml(r.code)} — ${escapeHtml(r.title)}</option>`).join('')}
              </optgroup>
            </select>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="display:inline-flex;align-items:center;gap:6px;background:var(--surface-subtle);border:2px solid var(--border);padding:4px 10px;border-radius:14px;font-size:12.5px;font-weight:800;">
              <span>Lệch trang:</span>
              <button type="button" id="pdf-offset-minus" class="icon-btn" style="width:26px;height:26px;border-radius:8px;">-</button>
              <span style="min-width:22px;text-align:center;">${state.pdfOffset || 0}</span>
              <button type="button" id="pdf-offset-plus" class="icon-btn" style="width:26px;height:26px;border-radius:8px;">+</button>
            </div>

            ${hasPdf ? `
              <button type="button" id="pdf-zoom-out" class="icon-btn" title="Thu nhỏ"><i data-lucide="zoom-out" width="16" height="16"></i></button>
              <button type="button" id="pdf-zoom-in" class="icon-btn" title="Phóng to"><i data-lucide="zoom-in" width="16" height="16"></i></button>
              <button type="button" id="pdf-clear-btn" class="icon-btn" style="color:var(--rose);" title="Xóa file PDF khỏi bộ nhớ trình duyệt"><i data-lucide="trash-2" width="16" height="16"></i></button>
            ` : ''}
          </div>
        </div>
      </section>

      <!-- Main Split Workspace: Left PDF / Reference Sheet, Right Exercises / Notes / Quick Capture -->
      <div class="pdf-split">
        <!-- Left Pane -->
        <section class="card stack-md">
          <div class="toolbar-row">
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${Array.from({ length: totalUnitPages }).map((_, idx) => {
                const isUnit = item.id.startsWith('u');
                const tabLbl = idx === 0 ? (isUnit ? 'Lý thuyết' : 'Trang 1') : `Trang ${idx + 1}`;
                return `
                  <button type="button" class="btn-3d ${ui.pdfPageOffsetInUnit === idx ? 'btn-indigo' : 'btn-white'} btn-sm" data-pdf-subpage="${idx}">
                    Tr. ${item.page + idx} · ${tabLbl}
                  </button>
                `;
              }).join('')}
            </div>

            <span class="badge ${hasPdf ? 'badge-green' : 'badge-sky'}">
              ${hasPdf ? `✓ Đã lưu offline · Trang PDF #${targetPdfPage}` : '📖 Chế độ Hướng dẫn + Nạp PDF offline'}
            </span>
          </div>

          ${hasPdf ? `
            <div class="pdf-canvas-box has-pdf">
              <canvas id="pdf-render-canvas"></canvas>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--text-muted);font-weight:700;">
              <span>File: ${escapeHtml(ui.pdfMeta.name)}</span>
              <span>Trang sách ${bookPage} → PDF #${targetPdfPage}${ui.pdfTotalPages ? ` / ${ui.pdfTotalPages}` : ''}</span>
            </div>
          ` : `
            <div class="pdf-canvas-box" style="align-items:stretch;justify-content:flex-start;">
              <div class="stack-md" style="width:100%;">
                ${INTERACTIVE_LESSONS[item.id] ? `
                  <div style="text-align:left;" class="stack-md">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                      <span class="badge badge-indigo">📘 TÓM TẮT LÝ THUYẾT ${escapeHtml(item.code.toUpperCase())}</span>
                      <span style="font-size:12px;color:var(--text-muted);font-weight:700;">Trang sách: Tr. ${item.page}–${item.page + (item.pages || 3) - 1}${item.answerPage ? ` · Đáp án Tr. ${item.answerPage}` : ''}</span>
                    </div>
                    <div class="stack-md" style="gap:10px;">
                      ${INTERACTIVE_LESSONS[item.id].cards.map(c => `
                        <div class="lesson-box tone-${c.tone}" style="padding:12px 14px;">
                          <div style="font-weight:900;font-size:13.5px;margin-bottom:3px;">${escapeHtml(c.title)}</div>
                          <div style="font-size:12.5px;line-height:1.55;">${escapeHtml(c.body)}</div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : `
                  <div style="text-align:center;padding:12px 6px;" class="stack-md">
                    <div style="font-size:44px;">📚</div>
                    <h3 style="margin:0;font-size:19px;font-weight:900;">${escapeHtml(item.code)}: ${escapeHtml(item.title)}</h3>
                    <p style="margin:0;font-size:13px;color:var(--text-secondary);">
                      Trang sách gốc: <strong>Tr. ${item.page}${item.pages > 1 ? `–${item.page + item.pages - 1}` : ''}</strong>
                      ${item.answerPage ? ` · Đáp án cuối sách: <strong>Tr. ${item.answerPage}</strong>` : ''}.
                    </p>
                  </div>
                `}

                <div style="padding:14px;border-radius:16px;background:var(--surface);border:2px solid var(--border);text-align:left;font-size:12.5px;" class="stack-md">
                  <div>
                    <div style="font-weight:900;margin-bottom:4px;color:var(--indigo-text);">📂 Muốn xem kèm trang sách scan PDF?</div>
                    Chọn file <code>Destination B1.pdf</code> trên máy bạn <strong>1 lần duy nhất</strong> (lưu cục bộ trong IndexedDB, 100% offline).
                  </div>
                  <label class="btn-3d btn-white btn-sm" style="cursor:pointer;width:fit-content;">
                    <i data-lucide="folder-open" width="16" height="16"></i> Chọn file Destination B1.pdf từ máy
                    <input id="pdf-upload-input-2" type="file" accept="application/pdf" class="sr-only">
                  </label>
                </div>

                ${unitVocab.length > 0 ? `
                  <div style="text-align:left;padding:12px 14px;border-radius:16px;background:var(--amber-soft);border:1.5px solid rgba(255,200,0,0.45);">
                    <div style="font-weight:900;font-size:12.5px;color:var(--amber-text);margin-bottom:6px;">✨ ${unitVocab.length} từ trọng tâm thuộc ${escapeHtml(item.code)}:</div>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;">
                      ${unitVocab.slice(0, 14).map(v => `<span class="badge badge-indigo" style="cursor:pointer;" data-speak="${escapeHtml(v.word)}" title="Nhấn để nghe">${escapeHtml(v.word)}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          `}
        </section>

        <!-- Right Pane: Workbook / Notes / Quick Capture -->
        <section class="card stack-md">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:11.5px;font-weight:900;text-transform:uppercase;color:var(--indigo-text);">
                ${escapeHtml(item.code)} · TRANG SÁCH ${item.page}${item.answerPage ? ` · ĐÁP ÁN TR. ${item.answerPage}` : ''}
              </div>
              <h3 style="margin:2px 0 0;font-size:18px;font-weight:900;">${escapeHtml(item.title)}</h3>
            </div>
            ${!item.id.startsWith('ref:') ? `
              <button type="button" class="btn-3d ${isDone ? 'btn-green' : 'btn-white'} btn-sm" data-toggle-unit="${item.id}">
                ${isDone ? '✓ Đã xong' : '☐ Đánh dấu xong'}
              </button>
            ` : ''}
          </div>

          <div class="segmented" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr);">
            <button type="button" class="seg-btn ${ui.pdfRightTab === 'exercises' ? 'active' : ''}" data-pdf-rtab="exercises">✍️ Bài tập sách</button>
            <button type="button" class="seg-btn ${ui.pdfRightTab === 'notes' ? 'active' : ''}" data-pdf-rtab="notes">📝 Ghi chú</button>
            <button type="button" class="seg-btn ${ui.pdfRightTab === 'capture' ? 'active' : ''}" data-pdf-rtab="capture">⚡ Bắt từ</button>
          </div>

          ${ui.pdfRightTab === 'exercises' ? renderWorkbookPanel(item) : ui.pdfRightTab === 'notes' ? renderNotesPanel(item) : renderQuickCapturePanel(item)}
        </section>
      </div>
    </div>
  `;
}

function buildWbHintText(ans) {
  const words = String(ans || '').trim().split(/\s+/);
  const masked = words.map(w => (w.length <= 1 ? w : w[0] + '_'.repeat(Math.max(1, w.length - 1)))).join(' ');
  return `${masked} (${words.length} từ)`;
}

function renderWorkbookPanel(item) {
  const bk = BOOK_KEYS[item.id];
  const wb = WORKBOOK_EXERCISES[item.id];
  const curIdx = CURRICULUM.findIndex(c => c.id === item.id);
  const nextItem = curIdx >= 0 && curIdx + 1 < CURRICULUM.length ? CURRICULUM[curIdx + 1] : null;

  if (!bk && !wb) {
    return `
      <div class="stack-md">
        <div style="padding:16px;border-radius:16px;background:var(--sky-soft);border:2px solid var(--sky);font-size:13px;line-height:1.6;">
          <div style="font-weight:900;color:var(--sky-text);margin-bottom:4px;">📖 ${escapeHtml(item.code)} — Tài liệu tra cứu cuối sách</div>
          Đây là trang phụ lục / đáp án gốc cuối sách (<strong>Tr. ${item.page}</strong>). Bạn có thể nạp file <code>Destination B1.pdf</code> ở khung bên trái để tra cứu nhanh, hoặc chuyển sang bất kỳ Unit / Review / Progress Test nào ở thanh chọn phía trên để làm bài tập tự chấm.
        </div>
        <button type="button" class="btn-3d btn-indigo btn-sm" data-goto-pdf-direct="${state.currentUnitId || 'u10'}">← Quay lại bài đang học</button>
      </div>
    `;
  }

  const bkTotal = bk ? bk.parts.reduce((s, p) => s + p.items.length, 0) : 0;
  const wbTotal = wb ? wb.parts.reduce((s, p) => s + p.items.length, 0) : 0;
  const activeMode = ui.wbMode === 'guided' && wb ? 'guided' : (bk ? 'book' : 'guided');

  const modeSwitcher = `
    <div class="segmented" style="width:100%;display:grid;grid-template-columns:1fr 1fr;">
      <button type="button" class="seg-btn ${activeMode === 'book' ? 'active' : ''}" data-wb-mode="book">📖 Theo trang sách (${bkTotal} câu)</button>
      <button type="button" class="seg-btn ${activeMode === 'guided' ? 'active' : ''}" data-wb-mode="guided">⚡ Tự luyện có đề (${wbTotal} câu)</button>
    </div>
  `;

  if (activeMode === 'book' && bk) {
    const bookPage = item.page + ui.pdfPageOffsetInUnit;
    const draft = (state.bookDrafts || {})[item.id] || {};
    const grade = ui.bookGraded[item.id] || null;
    const savedBest = (state.bookScores || {})[item.id] || null;

    const matchingPageParts = bk.parts.filter(p => p.page === bookPage);
    const visibleParts = (ui.wbFilterByPage && matchingPageParts.length > 0) ? matchingPageParts : bk.parts;
    const filledCount = bk.parts.reduce((s, p) => s + p.items.filter(it => (draft[`${p.letter}:${it.q}`] || '').trim()).length, 0);

    return `
      <div class="stack-md">
        ${modeSwitcher}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div style="font-size:12px;color:var(--text-secondary);font-weight:700;flex:1;min-width:190px;">
            Khớp 100% từng Bài (A–${bk.parts[bk.parts.length - 1]?.letter || 'F'}) trên <strong>Tr. ${bk.page}–${bk.page + bk.pages - 1}</strong> · Đáp án gốc <strong>Tr. ${bk.answerPage}</strong>.
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-indigo" id="bk-filled-badge">Đã điền ${filledCount}/${bkTotal}</span>
            ${savedBest ? `<span class="badge ${savedBest.pct >= 80 ? 'badge-green' : 'badge-amber'}">🏆 ${savedBest.score}/${savedBest.total} (${savedBest.pct}%)</span>` : ''}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:12px;background:var(--surface-subtle);border:1.5px solid var(--border);font-size:12px;font-weight:700;">
          <span>📍 Trang đang chọn: <strong>Tr. ${bookPage}</strong> (${matchingPageParts.length > 0 ? matchingPageParts.map(p => 'Bài ' + p.letter).join(', ') : 'Trang lý thuyết'})</span>
          ${matchingPageParts.length > 0 ? `
            <button type="button" class="btn-3d ${ui.wbFilterByPage ? 'btn-indigo' : 'btn-white'} btn-sm" style="padding:4px 10px;font-size:11.5px;" id="toggle-wb-page-filter">
              ${ui.wbFilterByPage ? '✓ Đang lọc Tr. ' + bookPage : 'Chỉ hiện bài Tr. ' + bookPage}
            </button>
          ` : ''}
        </div>

        ${grade ? `
          <div class="animate-pop" style="padding:13px 15px;border-radius:16px;background:${grade.pct >= 80 ? 'var(--green-soft)' : 'var(--amber-soft)'};border:2px solid ${grade.pct >= 80 ? 'var(--green)' : 'var(--amber)'};display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-weight:900;font-size:14px;">
              📊 Kết quả theo sách: ${grade.score} / ${grade.total} câu đúng (${grade.pct}%) ${grade.pct >= 80 ? '— Xuất sắc! (+30 XP) 🎉' : '— Xem đáp án chuẩn màu đỏ bên dưới nhé!'}
            </div>
            ${grade.score < grade.total ? `<span class="badge badge-rose">${grade.total - grade.score} câu chưa đúng</span>` : '<span class="badge badge-green">100% Hoàn hảo!</span>'}
          </div>
        ` : ''}

        <div class="stack-md" style="max-height:540px;overflow-y:auto;padding-right:6px;">
          ${visibleParts.map(part => {
            const onCurrentPage = part.page === bookPage;
            return `
              <div class="stack-md" style="gap:8px;">
                <div class="wb-part-header" style="${onCurrentPage ? 'border:2px solid var(--indigo);' : ''}">
                  <span>${escapeHtml(part.title)}</span>
                  <span style="display:inline-flex;align-items:center;gap:6px;flex-shrink:0;">
                    <span class="badge ${onCurrentPage ? 'badge-green' : 'badge-slate'}" style="font-size:11px;">Tr. ${part.page}</span>
                    <span style="font-size:11.5px;opacity:0.85;">${part.items.length} câu</span>
                  </span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;">
                  ${part.items.map(it => {
                    const key = `${part.letter}:${it.q}`;
                    const val = draft[key] || '';
                    const res = grade ? grade.details[key] : null;
                    const hintKey = `bk:${item.id}:${key}`;
                    const hintVisible = !!ui.wbHintsShown[hintKey];
                    return `
                      <div class="wb-input-row ${res ? (res.ok ? 'correct' : 'wrong') : ''}" style="padding:10px 12px;gap:6px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                          <label style="font-size:12.5px;font-weight:800;color:var(--text-primary);">
                            <span class="badge ${res ? (res.ok ? 'badge-green' : 'badge-rose') : 'badge-indigo'}">${escapeHtml(part.letter)}${escapeHtml(it.q)}</span>
                            <span style="margin-left:4px;font-size:12px;color:var(--text-muted);">Câu ${escapeHtml(it.q)}</span>
                          </label>
                          ${!res ? `
                            <button type="button" class="btn-3d btn-white btn-sm" style="padding:2px 7px;font-size:10.5px;" data-wb-hint="${hintKey}" title="Gợi ý">💡</button>
                          ` : ''}
                        </div>
                        ${hintVisible && !res ? `<div><span class="wb-hint-chip">${escapeHtml(buildWbHintText(it.answer))}</span></div>` : ''}
                        <input type="text" class="input-field wb-field bk-field" style="padding:8px 10px;font-size:13px;"
                          data-bk-unit="${item.id}" data-bk-key="${key}"
                          placeholder="Đáp án câu ${escapeHtml(it.q)}..." value="${escapeHtml(val)}" autocomplete="off">
                        ${res ? (res.ok ? `
                          <div style="font-size:12px;font-weight:900;color:var(--green-text);">✓ Chuẩn xác!</div>
                        ` : `
                          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;">
                            <div style="font-size:12px;font-weight:900;color:var(--rose-text);">✗ Đáp án: <span style="text-decoration:underline;">${escapeHtml(it.answer)}</span></div>
                            <button type="button" class="btn-3d btn-white btn-sm" style="padding:2px 7px;font-size:10.5px;"
                              data-log-bk-error="${item.id}" data-log-bk-part="${part.letter}" data-log-bk-q="${it.q}">📝 Lưu lỗi</button>
                          </div>
                        `) : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:2px solid var(--border);">
          <button type="button" class="btn-3d btn-green btn-sm" data-grade-bk="${item.id}">✓ Chấm đáp án toàn bài (${bkTotal} câu)</button>
          <button type="button" class="btn-3d btn-white btn-sm" data-reset-bk="${item.id}">🔄 Làm lại</button>
          ${nextItem ? `<button type="button" class="btn-3d btn-indigo btn-sm" style="margin-left:auto;" data-goto-pdf-direct="${nextItem.id}">Qua ${escapeHtml(nextItem.code)} →</button>` : ''}
        </div>
      </div>
    `;
  }

  if (wb) {
    const draft = state.workbookDrafts[item.id] || {};
    const grade = ui.workbookGraded[item.id] || null;
    const savedBest = (state.workbookScores || {})[item.id] || null;
    const totalCount = wb.parts.reduce((s, p) => s + p.items.length, 0);
    const filledCount = wb.parts.reduce((s, p) => s + p.items.filter(ex => (draft[ex.num] || '').trim()).length, 0);

    return `
      <div class="stack-md">
        ${modeSwitcher}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div style="font-size:12.5px;color:var(--text-secondary);font-weight:700;flex:1;min-width:200px;">
            ${escapeHtml(wb.intro)} · Nhấn <kbd style="padding:1px 5px;border:1px solid var(--border-strong);border-radius:5px;">Enter</kbd> sang câu tiếp · <kbd style="padding:1px 5px;border:1px solid var(--border-strong);border-radius:5px;">Ctrl+Enter</kbd> chấm bài.
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-indigo" id="wb-filled-badge">Đã điền ${filledCount}/${totalCount}</span>
            ${savedBest ? `<span class="badge ${savedBest.pct >= 80 ? 'badge-green' : 'badge-amber'}">🏆 Cao nhất: ${savedBest.score}/${savedBest.total} (${savedBest.pct}%)</span>` : ''}
          </div>
        </div>

        ${grade ? `
          <div class="animate-pop" style="padding:13px 15px;border-radius:16px;background:${grade.pct >= 80 ? 'var(--green-soft)' : 'var(--amber-soft)'};border:2px solid ${grade.pct >= 80 ? 'var(--green)' : 'var(--amber)'};display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-weight:900;font-size:14px;">
              📊 Kết quả: ${grade.score} / ${grade.total} câu đúng (${grade.pct}%) ${grade.pct >= 80 ? '— Xuất sắc! (+30 XP) 🎉' : '— Xem giải thích chi tiết bên dưới & sửa lại câu đỏ nhé!'}
            </div>
            ${grade.score < grade.total ? `<span class="badge badge-rose">${grade.total - grade.score} câu cần ôn lại</span>` : '<span class="badge badge-green">100% Hoàn hảo!</span>'}
          </div>
        ` : ''}

        <div class="stack-md" style="max-height:540px;overflow-y:auto;padding-right:6px;">
          ${wb.parts.map(part => `
            <div class="stack-md" style="gap:9px;">
              <div class="wb-part-header">
                <span>${escapeHtml(part.title)}</span>
                <span style="font-size:11.5px;opacity:0.85;">${part.items.length} câu</span>
              </div>
              ${part.items.map(ex => {
                const val = draft[ex.num] || '';
                const res = grade ? grade.details[ex.num] : null;
                const hintKey = `${item.id}:${ex.num}`;
                const hintVisible = !!ui.wbHintsShown[hintKey];
                const altAnswers = ex.answers.slice(1, 3).filter(a => normalizeAnswer(a) !== normalizeAnswer(ex.answers[0]));
                return `
                  <div class="wb-input-row ${res ? (res.ok ? 'correct' : 'wrong') : ''}">
                    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
                      <label style="font-size:13px;font-weight:700;color:var(--text-primary);line-height:1.45;">
                        <span class="badge ${res ? (res.ok ? 'badge-green' : 'badge-rose') : 'badge-indigo'}" style="margin-right:6px;">${ex.num}</span>
                        ${escapeHtml(ex.prompt)}
                      </label>
                      ${!res ? `
                        <button type="button" class="btn-3d btn-white btn-sm" style="padding:3px 8px;font-size:11px;flex-shrink:0;" data-wb-hint="${hintKey}" title="Xem gợi ý chữ cái đầu">
                          💡 Gợi ý
                        </button>
                      ` : ''}
                    </div>

                    ${hintVisible && !res ? `
                      <div><span class="wb-hint-chip">Gợi ý: ${escapeHtml(buildWbHintText(ex.answers[0]))}</span></div>
                    ` : ''}

                    <input type="text" class="input-field wb-field" data-wb-unit="${item.id}" data-wb-num="${ex.num}"
                      placeholder="Nhập đáp án..." value="${escapeHtml(val)}" autocomplete="off">

                    ${res ? `
                      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
                        ${res.ok ? `
                          <div style="font-size:12.5px;font-weight:900;color:var(--green-text);">✓ Chính xác!</div>
                        ` : `
                          <div style="font-size:12.5px;font-weight:900;color:var(--rose-text);">
                            ✗ Đáp án chuẩn: <span style="text-decoration:underline;">${escapeHtml(ex.answers[0])}</span>${altAnswers.length ? ` <span style="font-weight:700;opacity:0.85;">(hoặc: ${escapeHtml(altAnswers.join(' / '))})</span>` : ''}
                          </div>
                        `}
                        ${!res.ok ? `
                          <button type="button" class="btn-3d btn-white btn-sm" style="padding:3px 9px;font-size:11px;"
                            data-log-wb-error="${item.id}" data-log-wb-num="${ex.num}">
                            📝 Lưu Sổ lỗi
                          </button>
                        ` : ''}
                      </div>
                      ${ex.explain ? `
                        <div class="wb-explain">
                          💡 <strong>Giải thích:</strong> ${escapeHtml(ex.explain)}
                        </div>
                      ` : ''}
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:2px solid var(--border);">
          <button type="button" class="btn-3d btn-green btn-sm" data-grade-wb="${item.id}">✓ Chấm đáp án toàn bài (${totalCount} câu)</button>
          <button type="button" class="btn-3d btn-white btn-sm" data-reset-wb="${item.id}">🔄 Làm lại</button>
          ${nextItem ? `<button type="button" class="btn-3d btn-indigo btn-sm" style="margin-left:auto;" data-goto-pdf-direct="${nextItem.id}">Qua ${escapeHtml(nextItem.code)} →</button>` : ''}
        </div>
      </div>
    `;
  }

  // Universal Self-Check Answer Sheet for any Unit/Review without pre-coded keys
  const rows = state.workbookCustomRows[item.id] || [
    { num: 'A1', ans: '', ok: null },
    { num: 'A2', ans: '', ok: null },
    { num: 'A3', ans: '', ok: null },
    { num: 'A4', ans: '', ok: null },
    { num: 'A5', ans: '', ok: null }
  ];
  const checkedOk = rows.filter(r => r.ok === true).length;
  const checkedTotal = rows.filter(r => r.ok !== null).length;

  return `
    <div class="stack-md">
      <div style="font-size:12.5px;color:var(--text-secondary);">
        Phiếu làm bài nhanh cho <strong>${escapeHtml(item.code)}</strong> — Gõ đáp án của bạn rồi đối chiếu Đáp án cuối sách${item.answerPage ? ` (Tr. ${item.answerPage})` : ''} và bấm ✓/✗ tự chấm điểm.
      </div>

      ${checkedTotal > 0 ? `<span class="badge badge-green">Tự chấm: ${checkedOk}/${checkedTotal} câu đúng</span>` : ''}

      <div class="stack-md" style="gap:8px;max-height:360px;overflow-y:auto;padding-right:4px;">
        ${rows.map((r, idx) => `
          <div style="display:flex;align-items:center;gap:6px;">
            <input class="input-field" style="width:62px;padding:8px;text-align:center;font-weight:800;" data-cwb-unit="${item.id}" data-cwb-idx="${idx}" data-cwb-field="num" value="${escapeHtml(r.num)}">
            <input class="input-field" style="flex:1;padding:8px 10px;" placeholder="Đáp án của bạn..." data-cwb-unit="${item.id}" data-cwb-idx="${idx}" data-cwb-field="ans" value="${escapeHtml(r.ans)}">
            <button type="button" class="icon-btn" style="${r.ok === true ? 'background:var(--green);color:#fff;border-color:var(--green-dark);' : ''}" data-cwb-mark="${item.id}" data-cwb-idx="${idx}" data-val="true" title="Đúng">✓</button>
            <button type="button" class="icon-btn" style="${r.ok === false ? 'background:var(--rose);color:#fff;border-color:var(--rose-dark);' : ''}" data-cwb-mark="${item.id}" data-cwb-idx="${idx}" data-val="false" title="Sai">✗</button>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:6px;border-top:2px solid var(--border);">
        <button type="button" class="btn-3d btn-white btn-sm" data-cwb-add="${item.id}">+ Thêm câu</button>
        ${item.answerPage ? `<button type="button" class="btn-3d btn-sky btn-sm" data-goto-pdf-direct="ref:232">📖 Mở Đáp án cuối sách</button>` : ''}
        ${nextItem ? `<button type="button" class="btn-3d btn-indigo btn-sm" style="margin-left:auto;" data-goto-pdf-direct="${nextItem.id}">Qua ${escapeHtml(nextItem.code)} →</button>` : ''}
      </div>
    </div>
  `;
}

function renderNotesPanel(item) {
  const note = state.unitNotes[item.id] || '';
  return `
    <div class="stack-md">
      <div style="font-weight:800;font-size:13.5px;">Ghi chú công thức / cấu trúc cần nhớ cho ${escapeHtml(item.code)}:</div>
      <textarea id="unit-note-textarea" data-note-unit="${item.id}" class="textarea-field" placeholder="Ghi lại mẹo làm bài, cấu trúc hay quên, câu ví dụ tâm đắc của ${escapeHtml(item.code)}...">${escapeHtml(note)}</textarea>
      <div style="font-size:12px;color:var(--green-text);font-weight:700;" id="note-saved-hint">✓ Tự động lưu ngay khi bạn gõ (offline trên trình duyệt)</div>
    </div>
  `;
}

function renderQuickCapturePanel(item) {
  return `
    <form id="pdf-capture-form" class="stack-md">
      <div style="font-size:13px;color:var(--text-secondary);">
        Gặp từ mới trên trang sách <strong>${escapeHtml(item.code)}</strong>? Lưu ngay vào <strong>Kho Từ Vựng</strong> để lật thẻ SRS & chơi Mini-Game:
      </div>
      <input id="cap-word" class="input-field" required placeholder="Từ / cụm từ tiếng Anh *">
      <input id="cap-meaning" class="input-field" required placeholder="Nghĩa tiếng Việt *">
      <input id="cap-tip" class="input-field" placeholder="Ví dụ / giới từ đi kèm (tùy chọn)">
      <button type="submit" class="btn-3d btn-green" style="width:100%;">+ Lưu vào Kho Từ Vựng (+10 XP)</button>
    </form>
  `;
}

/* ============================================================================
   TAB 6: SỔ LỖI & SAO LƯU JSON
   ============================================================================ */
function renderErrors() {
  const unresolvedCount = state.errors.filter(e => !e.resolved).length;
  const list = state.errors.filter(e => {
    if (ui.errorFilter === 'open') return !e.resolved;
    if (ui.errorFilter === 'resolved') return e.resolved;
    return true;
  });

  return `
    <div class="errors-grid fade-in">
      <!-- Left Form & JSON Backup -->
      <section class="card stack-md">
        <div>
          <h2 style="margin:0;font-size:18px;font-weight:900;">📝 Ghi lỗi sai từ sách</h2>
          <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-muted);">Lưu mọi câu làm sai ở Review hoặc bài tập để cuối tuần vá sạch.</p>
        </div>

        <form id="add-error-form" class="stack-md" style="gap:10px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Unit / Nguồn *</label>
            <input id="err-unit" class="input-field" style="width:100%;" required placeholder="VD: Unit 10 - Bài B câu 4">
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Chỗ làm sai *</label>
            <input id="err-wrong" class="input-field" style="width:100%;" required placeholder="VD: are giving">
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Đáp án đúng *</label>
            <input id="err-correct" class="input-field" style="width:100%;" required placeholder="VD: are given (bị động)">
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Ghi chú ngắn</label>
            <input id="err-note" class="input-field" style="width:100%;" placeholder="Lý do sai để lần sau tránh...">
          </div>
          <button type="submit" class="btn-3d btn-indigo" style="width:100%;">+ Lưu vào Sổ lỗi</button>
        </form>

        <div style="padding-top:14px;border-top:2px dashed var(--border);" class="stack-md">
          <div style="font-size:13px;font-weight:900;">💾 Sao lưu & chuyển máy (không cần tài khoản)</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" id="export-json-btn" class="btn-3d btn-sky btn-sm">Xuất JSON</button>
            <label class="btn-3d btn-green btn-sm" style="cursor:pointer;">
              Nhập JSON
              <input id="import-json-input" type="file" accept="application/json" class="sr-only">
            </label>
          </div>
          <button type="button" id="reset-progress-btn" class="btn-3d btn-white btn-sm" style="width:100%;color:var(--rose-text);">
            Đặt lại toàn bộ tiến độ
          </button>
        </div>
      </section>

      <!-- Right Error List -->
      <section class="card stack-md">
        <div class="toolbar-row">
          <h2 style="margin:0;font-size:18px;font-weight:900;">Danh sách lỗi cần vá (${unresolvedCount} chưa xử lý)</h2>
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.errorFilter === 'all' ? 'active' : ''}" data-err-filter="all">Tất cả (${state.errors.length})</button>
            <button type="button" class="seg-btn ${ui.errorFilter === 'open' ? 'active' : ''}" data-err-filter="open">Chưa xử lý</button>
            <button type="button" class="seg-btn ${ui.errorFilter === 'resolved' ? 'active' : ''}" data-err-filter="resolved">Đã nhớ</button>
          </div>
        </div>

        <div class="stack-md">
          ${list.length === 0 ? `
            <div style="text-align:center;padding:36px 16px;color:var(--text-muted);font-weight:700;">
              🎉 Tuyệt vời! Không có lỗi nào trong mục này.
            </div>
          ` : list.map(err => `
            <div class="error-card ${err.resolved ? 'resolved' : ''}">
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:6px;margin-bottom:5px;flex-wrap:wrap;">
                  <span class="badge badge-indigo">${escapeHtml(err.unit)}</span>
                  ${err.resolved ? '<span class="badge badge-green">✓ Đã vá xong</span>' : ''}
                </div>
                <div style="font-size:14.5px;line-height:1.45;">
                  <span style="color:var(--rose-text);text-decoration:line-through;font-weight:700;">${escapeHtml(err.wrong)}</span>
                  <span style="margin:0 6px;">→</span>
                  <strong style="color:var(--green-text);">${escapeHtml(err.correct)}</strong>
                </div>
                ${err.note ? `<div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">${escapeHtml(err.note)}</div>` : ''}
              </div>

              <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                <button type="button" class="btn-3d ${err.resolved ? 'btn-white' : 'btn-green'} btn-sm" data-toggle-error="${err.id}">
                  ${err.resolved ? 'Mở lại' : '✓ Đã nhớ'}
                </button>
                <button type="button" class="icon-btn" style="color:var(--rose);" data-del-error="${err.id}" aria-label="Xóa lỗi">
                  <i data-lucide="trash-2" width="16" height="16"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

/* ============================================================================
   MAIN RENDER & EVENT WIRING
   ============================================================================ */
function render() {
  renderNav();
  updateHeaderStats();
  applyTheme();
  updateSoundBtn();

  const root = document.getElementById('app-root');
  if (!root) return;

  if (ui.tab === 'dashboard') root.innerHTML = renderDashboard();
  else if (ui.tab === 'flashcards') root.innerHTML = renderFlashcards();
  else if (ui.tab === 'practice') root.innerHTML = renderPractice();
  else if (ui.tab === 'curriculum') root.innerHTML = renderCurriculum();
  else if (ui.tab === 'pdfstudy') root.innerHTML = renderPdfStudy();
  else if (ui.tab === 'errors') root.innerHTML = renderErrors();

  refreshIcons();

  // If on PDF study tab and a PDF is saved, render current page
  if (ui.tab === 'pdfstudy' && ui.pdfMeta) {
    renderCurrentPdfCanvas();
  }

  // Auto-focus write input when playing write mini-game
  if (ui.tab === 'practice' && ui.practiceMode === 'write') {
    const inp = document.getElementById('write-answer-input');
    if (inp && !inp.disabled) inp.focus();
  }
}

async function renderCurrentPdfCanvas() {
  const canvas = document.getElementById('pdf-render-canvas');
  if (!canvas) return;
  const item = findStudyItem(ui.pdfItemId);
  const pageNum = Math.max(1, item.page + ui.pdfPageOffsetInUnit + (state.pdfOffset || 0));
  try {
    const res = await renderPdfPageToCanvas(canvas, pageNum, state.pdfZoom || 1.15);
    if (res.rendered && res.totalPages !== ui.pdfTotalPages) {
      ui.pdfTotalPages = res.totalPages;
    }
  } catch (err) {
    console.error(err);
    showToast('⚠️ Không thể hiển thị trang PDF này.');
  }
}

function handleRateFlashcard(cardId, rating, anchorEl) {
  const prev = getVocabStatus(cardId);
  state.vocabStatus[cardId] = rating;
  saveState();

  if (rating === 'mastered') {
    playSound('correct', state.soundEnabled);
    if (prev !== 'mastered') awardXp(10, anchorEl);
  } else if (rating === 'learning') {
    playSound('click', state.soundEnabled);
    if (prev === 'new') awardXp(5, anchorEl);
  } else {
    playSound('flip', state.soundEnabled);
  }

  const list = getFilteredVocab();
  ui.fcFlipped = false;
  if (list.length > 0) {
    ui.fcIndex = (ui.fcIndex + 1) % list.length;
  }
  render();
}

function normalizeAnswer(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ');
}

function expandContractions(norm) {
  const pairs = [
    [/\bcan't\b/g, 'cannot'],
    [/\bcan not\b/g, 'cannot'],
    [/\bwon't\b/g, 'will not'],
    [/\bshan't\b/g, 'shall not'],
    [/\bdon't\b/g, 'do not'],
    [/\bdoesn't\b/g, 'does not'],
    [/\bdidn't\b/g, 'did not'],
    [/\bisn't\b/g, 'is not'],
    [/\baren't\b/g, 'are not'],
    [/\bwasn't\b/g, 'was not'],
    [/\bweren't\b/g, 'were not'],
    [/\bhaven't\b/g, 'have not'],
    [/\bhasn't\b/g, 'has not'],
    [/\bhadn't\b/g, 'had not'],
    [/\bcouldn't\b/g, 'could not'],
    [/\bshouldn't\b/g, 'should not'],
    [/\bwouldn't\b/g, 'would not'],
    [/\bmustn't\b/g, 'must not'],
    [/\bmightn't\b/g, 'might not'],
    [/\bneedn't\b/g, 'need not'],
    [/\bi'm\b/g, 'i am'],
    [/\byou're\b/g, 'you are'],
    [/\bwe're\b/g, 'we are'],
    [/\bthey're\b/g, 'they are'],
    [/\bi've\b/g, 'i have'],
    [/\byou've\b/g, 'you have'],
    [/\bwe've\b/g, 'we have'],
    [/\bthey've\b/g, 'they have'],
    [/\bi'll\b/g, 'i will'],
    [/\byou'll\b/g, 'you will'],
    [/\bhe'll\b/g, 'he will'],
    [/\bshe'll\b/g, 'she will'],
    [/\bit'll\b/g, 'it will'],
    [/\bwe'll\b/g, 'we will'],
    [/\bthey'll\b/g, 'they will'],
    [/\bthere's\b/g, 'there is']
  ];
  let out = norm;
  for (const [re, rep] of pairs) out = out.replace(re, rep);
  return out;
}

function isWorkbookAnswerCorrect(rawUserVal, answers) {
  const normUser = normalizeAnswer(rawUserVal);
  if (!normUser) return false;
  const expUser = expandContractions(normUser);
  return answers.some(a => {
    const normAns = normalizeAnswer(a);
    return normAns === normUser || expandContractions(normAns) === expUser;
  });
}

function expandOptionalParens(str) {
  // e.g. "said (that) she wanted" -> ["said that she wanted", "said she wanted"]
  if (!str.includes('(')) return [str];
  const withParen = str.replace(/\(([^)]+)\)/g, '$1').replace(/\s+/g, ' ').trim();
  const withoutParen = str.replace(/\([^)]+\)/g, '').replace(/\s+/g, ' ').trim();
  return [withParen, withoutParen];
}

function matchBookAnswer(rawUserVal, canonicalKey) {
  const normUser = normalizeAnswer(rawUserVal);
  if (!normUser) return false;
  const expUser = expandContractions(normUser);
  const rawKey = String(canonicalKey || '').trim();

  // Special tick/cross/zero-article tokens
  if (rawKey === '✓') return ['✓', 'v', 'ok', 'tick', 'correct', 'right', 'đúng', 'dung'].includes(normUser);
  if (rawKey === '✗') return ['✗', 'x', 'cross', 'wrong', 'sai'].includes(normUser);
  if (rawKey === '-') return ['-', 'x', 'none', 'zero', 'no article', 'không'].includes(normUser);

  // Build all valid variants from "/" splits and optional "(...)" segments
  const candidates = new Set();
  const addVariants = s => {
    for (const v of expandOptionalParens(s)) {
      const n = normalizeAnswer(v);
      if (n) {
        candidates.add(n);
        candidates.add(expandContractions(n));
      }
    }
  };
  addVariants(rawKey);
  if (rawKey.includes('/')) {
    // Handle both full-phrase slash ("don't know anything/know nothing about") and word-level slash ("has/have", "at/in")
    rawKey.split('/').forEach(part => addVariants(part));
    const tokens = rawKey.split(/\s+/);
    if (tokens.some(t => t.includes('/'))) {
      let combos = [''];
      for (const tok of tokens) {
        const opts = tok.includes('/') ? tok.split('/') : [tok];
        const next = [];
        for (const c of combos) {
          for (const o of opts) next.push((c ? c + ' ' : '') + o);
        }
        combos = next.slice(0, 16);
      }
      combos.forEach(c => addVariants(c));
    }
  }
  return candidates.has(normUser) || candidates.has(expUser);
}

function checkWriteAnswer(val, item) {
  const norm = normalizeAnswer(val);
  if (!norm) return false;
  const candidates = item.word
    .split(/[=/]/)
    .map(s => normalizeAnswer(s.replace(/\(.*?\)/g, '')))
    .filter(Boolean);
  candidates.push(normalizeAnswer(item.word));
  return candidates.includes(norm);
}

// Global Click Delegation
document.addEventListener('click', async e => {
  const target = e.target;

  // Brand Home
  if (target.closest('#brand-home-btn')) {
    e.preventDefault();
    ui.tab = 'dashboard';
    playSound('click', state.soundEnabled);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Top / Mobile Nav Tabs
  const navBtn = target.closest('[data-tab]');
  if (navBtn) {
    ui.tab = navBtn.dataset.tab;
    playSound('click', state.soundEnabled);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Deep-link Goto Tab buttons
  const gotoBtn = target.closest('[data-goto-tab]');
  if (gotoBtn) {
    ui.tab = gotoBtn.dataset.gotoTab;
    if (gotoBtn.dataset.gotoBatch) {
      ui.fcBatch = gotoBtn.dataset.gotoBatch;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
    }
    if (gotoBtn.dataset.gotoLesson) {
      ui.activeLessonId = gotoBtn.dataset.gotoLesson;
    }
    if (gotoBtn.dataset.gotoPdf) {
      ui.pdfItemId = gotoBtn.dataset.gotoPdf;
      ui.pdfPageOffsetInUnit = 0;
    }
    playSound('click', state.soundEnabled);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Sound & Theme Toggle
  if (target.closest('#sound-toggle-btn')) {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    updateSoundBtn();
    refreshIcons();
    if (state.soundEnabled) playSound('correct', true);
    showToast(state.soundEnabled ? '🔊 Đã bật âm thanh' : '🔇 Đã tắt âm thanh');
    return;
  }

  if (target.closest('#theme-toggle-btn')) {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    refreshIcons();
    playSound('click', state.soundEnabled);
    return;
  }

  // Owl Mascot Click
  if (target.closest('#owl-mascot-btn')) {
    ui.owlQuoteIdx = (ui.owlQuoteIdx + 1) % OWL_QUOTES.length;
    playSound('correct', state.soundEnabled);
    const bubble = document.getElementById('owl-bubble-text');
    if (bubble) bubble.textContent = OWL_QUOTES[ui.owlQuoteIdx];
    return;
  }

  // Speech Pronunciation Button (stop propagation so it doesn't flip card)
  const speakBtn = target.closest('[data-speak]');
  if (speakBtn) {
    e.stopPropagation();
    speakEnglish(speakBtn.dataset.speak, state.accent);
    return;
  }

  // Presets on Dashboard
  if (target.closest('#preset-u1-btn')) {
    state.completedUnits = [];
    state.currentUnitId = 'u1';
    ui.activeLessonId = 'u1';
    ui.pdfItemId = 'u1';
    saveState();
    playSound('click', state.soundEnabled);
    showToast('🚀 Đã chuyển mốc bắt đầu về Unit 1!');
    render();
    return;
  }

  if (target.closest('#preset-u10-btn')) {
    state.completedUnits = defaultCompletedUnitsFromUnit10();
    state.currentUnitId = 'u10';
    ui.activeLessonId = 'u10';
    ui.pdfItemId = 'u10';
    saveState();
    playSound('click', state.soundEnabled);
    showToast('🎯 Đã đặt mốc bắt đầu tại Unit 10 (đã qua U1–9)!');
    render();
    return;
  }

  // Daily Quest Toggle
  const questBtn = target.closest('[data-toggle-quest]');
  if (questBtn) {
    const qId = questBtn.dataset.toggleQuest;
    const tk = todayKey();
    if (!state.dailyQuestsDone[tk]) state.dailyQuestsDone[tk] = {};
    const wasDone = !!state.dailyQuestsDone[tk][qId];
    state.dailyQuestsDone[tk][qId] = !wasDone;
    saveState();
    if (!wasDone) {
      playSound('correct', state.soundEnabled);
      awardXp(15, questBtn);
      const doneAll = DAILY_QUESTS.every(q => state.dailyQuestsDone[tk][q.id]);
      if (doneAll) {
        playSound('levelup', state.soundEnabled);
        launchConfetti();
        showToast('🏆 Xuất sắc! Bạn đã hoàn thành 4/4 nhiệm vụ hôm nay!');
      }
    }
    render();
    return;
  }

  // Flashcards View / Actions
  const fcViewBtn = target.closest('[data-fc-view]');
  if (fcViewBtn) {
    ui.fcView = fcViewBtn.dataset.fcView;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#accent-toggle-btn')) {
    state.accent = state.accent === 'en-GB' ? 'en-US' : 'en-GB';
    saveState();
    playSound('click', state.soundEnabled);
    showToast(state.accent === 'en-GB' ? '🇬🇧 Đã chuyển sang giọng Anh-Anh' : '🇺🇸 Đã chuyển sang giọng Anh-Mỹ');
    render();
    return;
  }

  if (target.closest('#fc-shuffle-btn')) {
    ui.fcOrderIds = shuffleArr(getAllVocab().map(v => v.id));
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    playSound('flip', state.soundEnabled);
    showToast('🔀 Đã trộn ngẫu nhiên bộ thẻ!');
    render();
    return;
  }

  if (target.closest('#fc-reset-filter-btn')) {
    ui.fcBatch = 'all';
    ui.fcStatus = 'all';
    ui.fcSearch = '';
    ui.fcIndex = 0;
    render();
    return;
  }

  if (target.closest('#flashcard-flip-zone')) {
    ui.fcFlipped = !ui.fcFlipped;
    playSound('flip', state.soundEnabled);
    render();
    return;
  }

  const srsBtn = target.closest('[data-srs-rate]');
  if (srsBtn) {
    handleRateFlashcard(Number(srsBtn.dataset.cardId), srsBtn.dataset.srsRate, srsBtn);
    return;
  }

  if (target.closest('#fc-prev-btn')) {
    const list = getFilteredVocab();
    if (list.length) {
      ui.fcIndex = (ui.fcIndex - 1 + list.length) % list.length;
      ui.fcFlipped = false;
      playSound('click', state.soundEnabled);
      render();
    }
    return;
  }

  if (target.closest('#fc-next-btn')) {
    const list = getFilteredVocab();
    if (list.length) {
      ui.fcIndex = (ui.fcIndex + 1) % list.length;
      ui.fcFlipped = false;
      playSound('click', state.soundEnabled);
      render();
    }
    return;
  }

  const cycleBtn = target.closest('[data-cycle-status]');
  if (cycleBtn) {
    const id = Number(cycleBtn.dataset.cycleStatus);
    const cur = getVocabStatus(id);
    const next = cur === 'new' ? 'learning' : cur === 'learning' ? 'mastered' : 'new';
    state.vocabStatus[id] = next;
    saveState();
    if (next === 'mastered') {
      playSound('correct', state.soundEnabled);
      awardXp(10, cycleBtn);
    } else {
      playSound('click', state.soundEnabled);
    }
    render();
    return;
  }

  const delWordBtn = target.closest('[data-del-custom-word]');
  if (delWordBtn) {
    const id = Number(delWordBtn.dataset.delCustomWord);
    state.customVocab = state.customVocab.filter(v => v.id !== id);
    saveState();
    showToast('🗑️ Đã xóa từ tự thêm');
    render();
    return;
  }

  // Add Word Modal
  if (target.closest('#open-add-word-btn')) {
    document.getElementById('add-word-modal')?.classList.remove('hidden');
    document.getElementById('nw-word')?.focus();
    return;
  }

  if (target.closest('#close-add-word-btn') || target.closest('#cancel-add-word-btn') || target.id === 'add-word-modal') {
    document.getElementById('add-word-modal')?.classList.add('hidden');
    return;
  }

  // Practice Mode Switch & Restart
  const pModeBtn = target.closest('[data-practice-mode]');
  if (pModeBtn) {
    ui.practiceMode = pModeBtn.dataset.practiceMode;
    playSound('click', state.soundEnabled);
    ensurePracticeRound();
    render();
    return;
  }

  if (target.closest('#practice-restart-btn') || target.closest('#practice-restart-btn-2')) {
    if (ui.practiceMode === 'quiz') initQuizRound();
    else if (ui.practiceMode === 'write') initWriteRound();
    else initMatchRound();
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  // Quiz Choice
  const qChoice = target.closest('[data-quiz-choice]');
  if (qChoice && ui.quizRound && ui.quizRound.selectedId === null) {
    const chosenId = Number(qChoice.dataset.quizChoice);
    const r = ui.quizRound;
    const cur = r.questions[r.index];
    r.selectedId = chosenId;
    if (chosenId === cur.item.id) {
      r.score++;
      r.combo++;
      r.bestCombo = Math.max(r.bestCombo, r.combo);
      playSound('correct', state.soundEnabled);
      awardXp(10, qChoice);
    } else {
      r.combo = 0;
      playSound('wrong', state.soundEnabled);
    }
    render();
    return;
  }

  if (target.closest('#quiz-next-btn') && ui.quizRound) {
    const r = ui.quizRound;
    if (r.index + 1 >= r.questions.length) {
      r.finished = true;
      if (r.score >= Math.ceil(r.questions.length * 0.75)) {
        playSound('levelup', state.soundEnabled);
        launchConfetti();
      }
    } else {
      r.index++;
      r.selectedId = null;
    }
    render();
    return;
  }

  // Quick Log Wrong Vocab to Error Notebook
  const logErrBtn = target.closest('[data-log-vocab-error]');
  if (logErrBtn) {
    const id = Number(logErrBtn.dataset.logVocabError);
    const item = getAllVocab().find(v => v.id === id);
    if (item) {
      state.errors.unshift({
        id: `err-${Date.now()}`,
        unit: `Từ vựng #${item.id}`,
        wrong: `Quên nghĩa của "${item.word}"`,
        correct: `${item.word} (${item.pos}) = ${item.meaning}`,
        note: item.tip || 'Ghi từ vòng luyện tập Trắc nghiệm',
        resolved: false
      });
      saveState();
      showToast('📝 Đã lưu vào Sổ lỗi!');
      renderNav();
      refreshIcons();
    }
    return;
  }

  // Write Hint & Next
  if (target.closest('#write-hint-btn') && ui.writeRound) {
    ui.writeRound.revealCount++;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#write-next-btn') && ui.writeRound) {
    const r = ui.writeRound;
    if (r.index + 1 >= r.items.length) {
      r.finished = true;
      if (r.score >= Math.ceil(r.items.length * 0.75)) {
        playSound('levelup', state.soundEnabled);
        launchConfetti();
      }
    } else {
      r.index++;
      r.revealCount = 1;
      r.feedback = null;
    }
    render();
    return;
  }

  // Match Game Clicks
  const mLeft = target.closest('[data-match-left]');
  const mRight = target.closest('[data-match-right]');
  if ((mLeft || mRight) && ui.matchRound && !ui.matchRound.finished) {
    const r = ui.matchRound;
    r.wrongPair = null;
    if (mLeft) r.selectedLeft = Number(mLeft.dataset.matchLeft);
    if (mRight) r.selectedRight = Number(mRight.dataset.matchRight);

    if (r.selectedLeft !== null && r.selectedRight !== null) {
      if (r.selectedLeft === r.selectedRight) {
        r.matchedIds.push(r.selectedLeft);
        r.selectedLeft = null;
        r.selectedRight = null;
        playSound('match', state.soundEnabled);
        if (r.matchedIds.length === r.left.length) {
          r.finished = true;
          r.elapsedSec = Math.max(1, Math.round((Date.now() - r.startedAt) / 1000));
          playSound('levelup', state.soundEnabled);
          launchConfetti();
          awardXp(25, mLeft || mRight);
        }
      } else {
        r.mistakes++;
        r.wrongPair = { left: r.selectedLeft, right: r.selectedRight };
        r.selectedLeft = null;
        r.selectedRight = null;
        playSound('wrong', state.soundEnabled);
      }
    } else {
      playSound('click', state.soundEnabled);
    }
    render();
    return;
  }

  // Curriculum Lesson Switch & Quick Quiz
  const lessonBtn = target.closest('[data-lesson-id], [data-lesson-jump]');
  if (lessonBtn) {
    ui.activeLessonId = lessonBtn.dataset.lessonId || lessonBtn.dataset.lessonJump;
    playSound('click', state.soundEnabled);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const lQuizBtn = target.closest('[data-lesson-quiz]');
  if (lQuizBtn) {
    const lid = lQuizBtn.dataset.lessonQuiz;
    const qi = Number(lQuizBtn.dataset.qi);
    const oi = Number(lQuizBtn.dataset.oi);
    const key = `${lid}-${qi}`;
    if (ui.lessonQuizAnswers[key] === undefined) {
      ui.lessonQuizAnswers[key] = oi;
      const isOk = INTERACTIVE_LESSONS[lid].quiz[qi].answer === oi;
      if (isOk) {
        playSound('correct', state.soundEnabled);
        awardXp(10, lQuizBtn);
      } else {
        playSound('wrong', state.soundEnabled);
      }
      render();
    }
    return;
  }

  // Roadmap Filter
  const rFilter = target.closest('[data-roadmap-filter]');
  if (rFilter) {
    ui.roadmapFilter = rFilter.dataset.roadmapFilter;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  // Unit Complete Checkbox Toggle
  const toggleUnitBtn = target.closest('[data-toggle-unit]');
  if (toggleUnitBtn) {
    const uid = toggleUnitBtn.dataset.toggleUnit;
    const exists = state.completedUnits.includes(uid);
    if (exists) {
      state.completedUnits = state.completedUnits.filter(id => id !== uid);
      playSound('click', state.soundEnabled);
    } else {
      state.completedUnits.push(uid);
      // Advance current checkpoint to next uncompleted unit
      const nextTodo = CURRICULUM.find(c => !state.completedUnits.includes(c.id));
      if (nextTodo) state.currentUnitId = nextTodo.id;
      playSound('correct', state.soundEnabled);
      awardXp(25, toggleUnitBtn);
    }
    saveState();
    render();
    return;
  }

  // PDF Study Controls
  const subpageBtn = target.closest('[data-pdf-subpage]');
  if (subpageBtn) {
    ui.pdfPageOffsetInUnit = Number(subpageBtn.dataset.pdfSubpage);
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const pdfRtab = target.closest('[data-pdf-rtab]');
  if (pdfRtab) {
    ui.pdfRightTab = pdfRtab.dataset.pdfRtab;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const directPdfBtn = target.closest('[data-goto-pdf-direct]');
  if (directPdfBtn) {
    ui.pdfItemId = directPdfBtn.dataset.gotoPdfDirect;
    ui.pdfPageOffsetInUnit = 0;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#pdf-offset-minus')) {
    state.pdfOffset = (state.pdfOffset || 0) - 1;
    saveState();
    render();
    return;
  }

  if (target.closest('#pdf-offset-plus')) {
    state.pdfOffset = (state.pdfOffset || 0) + 1;
    saveState();
    render();
    return;
  }

  if (target.closest('#pdf-zoom-in')) {
    state.pdfZoom = Math.min(2.0, Number(((state.pdfZoom || 1.15) + 0.15).toFixed(2)));
    saveState();
    renderCurrentPdfCanvas();
    return;
  }

  if (target.closest('#pdf-zoom-out')) {
    state.pdfZoom = Math.max(0.7, Number(((state.pdfZoom || 1.15) - 0.15).toFixed(2)));
    saveState();
    renderCurrentPdfCanvas();
    return;
  }

  if (target.closest('#pdf-clear-btn')) {
    if (confirm('Xóa file PDF đã lưu khỏi trình duyệt? (Bạn có thể nạp lại bất cứ lúc nào)')) {
      await deletePdfFromIndexedDB();
      ui.pdfMeta = null;
      ui.pdfTotalPages = 0;
      showToast('🗑️ Đã gỡ file PDF khỏi bộ nhớ trình duyệt');
      render();
    }
    return;
  }

  // Workbook Mode Switch & Page Filter Toggle
  const wbModeBtn = target.closest('[data-wb-mode]');
  if (wbModeBtn) {
    ui.wbMode = wbModeBtn.dataset.wbMode;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#toggle-wb-page-filter')) {
    ui.wbFilterByPage = !ui.wbFilterByPage;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  // Book-Key Grading, Reset & Log Error
  const gradeBkBtn = target.closest('[data-grade-bk]');
  if (gradeBkBtn) {
    gradeBookKeyUnit(gradeBkBtn.dataset.gradeBk, gradeBkBtn);
    return;
  }

  const resetBkBtn = target.closest('[data-reset-bk]');
  if (resetBkBtn) {
    const uid = resetBkBtn.dataset.resetBk;
    if (!state.bookDrafts) state.bookDrafts = {};
    state.bookDrafts[uid] = {};
    delete ui.bookGraded[uid];
    Object.keys(ui.wbHintsShown).forEach(k => {
      if (k.startsWith('bk:' + uid + ':')) delete ui.wbHintsShown[k];
    });
    saveState();
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const logBkErrBtn = target.closest('[data-log-bk-error]');
  if (logBkErrBtn) {
    const uid = logBkErrBtn.dataset.logBkError;
    const partLetter = logBkErrBtn.dataset.logBkPart;
    const qNum = logBkErrBtn.dataset.logBkQ;
    const studyItem = findStudyItem(uid);
    const bk = BOOK_KEYS[uid];
    const part = bk?.parts.find(p => p.letter === partLetter);
    const it = part?.items.find(x => x.q === qNum);
    if (it) {
      const key = `${partLetter}:${qNum}`;
      const userTyped = (((state.bookDrafts || {})[uid] || {})[key] || '').trim() || '(bỏ trống)';
      state.errors.unshift({
        id: `err-${Date.now()}`,
        unit: `${studyItem.code} · Bài ${partLetter} Câu ${qNum} (Tr. ${part.page})`,
        wrong: userTyped,
        correct: it.answer,
        note: `${part.title} · Đáp án gốc Tr. ${bk.answerPage}`,
        resolved: false
      });
      saveState();
      playSound('click', state.soundEnabled);
      showToast(`📝 Đã lưu Bài ${partLetter} Câu ${qNum} (${studyItem.code}) vào Sổ lỗi!`);
      renderNav();
      refreshIcons();
    }
    return;
  }

  // Workbook Hint Toggle & Log Wrong Workbook Item to Error Notebook
  const wbHintBtn = target.closest('[data-wb-hint]');
  if (wbHintBtn) {
    const hk = wbHintBtn.dataset.wbHint;
    ui.wbHintsShown[hk] = !ui.wbHintsShown[hk];
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const logWbErrBtn = target.closest('[data-log-wb-error]');
  if (logWbErrBtn) {
    const uid = logWbErrBtn.dataset.logWbError;
    const num = logWbErrBtn.dataset.logWbNum;
    const studyItem = findStudyItem(uid);
    const wb = WORKBOOK_EXERCISES[uid];
    let ex = null;
    if (wb) {
      for (const p of wb.parts) {
        const found = p.items.find(i => i.num === num);
        if (found) { ex = found; break; }
      }
    }
    if (ex) {
      const userTyped = ((state.workbookDrafts[uid] || {})[num] || '').trim() || '(bỏ trống)';
      state.errors.unshift({
        id: `err-${Date.now()}`,
        unit: `${studyItem.code} · Câu ${num}`,
        wrong: userTyped,
        correct: ex.answers[0],
        note: ex.explain || ex.prompt,
        resolved: false
      });
      saveState();
      playSound('click', state.soundEnabled);
      showToast(`📝 Đã lưu câu ${num} (${studyItem.code}) vào Sổ lỗi!`);
      renderNav();
      refreshIcons();
    }
    return;
  }

  // Workbook Grading
  const gradeBtn = target.closest('[data-grade-wb]');
  if (gradeBtn) {
    const uid = gradeBtn.dataset.gradeWb;
    gradeWorkbookUnit(uid, gradeBtn);
    return;
  }

  const resetWbBtn = target.closest('[data-reset-wb]');
  if (resetWbBtn) {
    const uid = resetWbBtn.dataset.resetWb;
    state.workbookDrafts[uid] = {};
    delete ui.workbookGraded[uid];
    Object.keys(ui.wbHintsShown).forEach(k => {
      if (k.startsWith(uid + ':')) delete ui.wbHintsShown[k];
    });
    saveState();
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  // Custom Workbook Sheet
  const cwbAdd = target.closest('[data-cwb-add]');
  if (cwbAdd) {
    const uid = cwbAdd.dataset.cwbAdd;
    if (!state.workbookCustomRows[uid]) {
      state.workbookCustomRows[uid] = [
        { num: 'A1', ans: '', ok: null },
        { num: 'A2', ans: '', ok: null },
        { num: 'A3', ans: '', ok: null },
        { num: 'A4', ans: '', ok: null },
        { num: 'A5', ans: '', ok: null }
      ];
    }
    const nextN = state.workbookCustomRows[uid].length + 1;
    state.workbookCustomRows[uid].push({ num: `A${nextN}`, ans: '', ok: null });
    saveState();
    render();
    return;
  }

  const cwbMark = target.closest('[data-cwb-mark]');
  if (cwbMark) {
    const uid = cwbMark.dataset.cwbMark;
    const idx = Number(cwbMark.dataset.cwbIdx);
    const val = cwbMark.dataset.val === 'true';
    if (!state.workbookCustomRows[uid]) {
      state.workbookCustomRows[uid] = [
        { num: 'A1', ans: '', ok: null },
        { num: 'A2', ans: '', ok: null },
        { num: 'A3', ans: '', ok: null },
        { num: 'A4', ans: '', ok: null },
        { num: 'A5', ans: '', ok: null }
      ];
    }
    state.workbookCustomRows[uid][idx].ok = val;
    saveState();
    playSound(val ? 'correct' : 'wrong', state.soundEnabled);
    render();
    return;
  }

  // Errors Filter / Toggle / Delete / Export / Reset
  const errFilterBtn = target.closest('[data-err-filter]');
  if (errFilterBtn) {
    ui.errorFilter = errFilterBtn.dataset.errFilter;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const toggleErrBtn = target.closest('[data-toggle-error]');
  if (toggleErrBtn) {
    const eid = toggleErrBtn.dataset.toggleError;
    const err = state.errors.find(x => x.id === eid);
    if (err) {
      const wasResolved = err.resolved;
      err.resolved = !wasResolved;
      saveState();
      if (!wasResolved) {
        playSound('correct', state.soundEnabled);
        awardXp(10, toggleErrBtn);
      } else {
        playSound('click', state.soundEnabled);
      }
      render();
    }
    return;
  }

  const delErrBtn = target.closest('[data-del-error]');
  if (delErrBtn) {
    const eid = delErrBtn.dataset.delError;
    state.errors = state.errors.filter(x => x.id !== eid);
    saveState();
    showToast('🗑️ Đã xóa mục khỏi Sổ lỗi');
    render();
    return;
  }

  if (target.closest('#export-json-btn')) {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'destination_b1_quest_backup.json';
    a.click();
    URL.revokeObjectURL(url);
    playSound('correct', state.soundEnabled);
    showToast('💾 Đã tải xuống file sao lưu JSON!');
    return;
  }

  if (target.closest('#reset-progress-btn')) {
    if (confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ XP, trạng thái từ vựng và Sổ lỗi về mặc định?')) {
      state = createDefaultState();
      saveState();
      showToast('🔄 Đã đặt lại toàn bộ tiến độ');
      render();
    }
  }
});

// Input / Change Delegation
document.addEventListener('change', async e => {
  const t = e.target;

  if (t.id === 'dash-goal-select') {
    state.dailyGoal = Number(t.value);
    saveState();
    render();
    return;
  }

  if (t.id === 'fc-batch-select') {
    ui.fcBatch = t.value;
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    render();
    return;
  }

  if (t.id === 'fc-status-select') {
    ui.fcStatus = t.value;
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    render();
    return;
  }

  if (t.id === 'practice-batch-select') {
    ui.practiceBatch = t.value;
    initQuizRound();
    initWriteRound();
    initMatchRound();
    render();
    return;
  }

  if (t.id === 'lesson-unit-select') {
    ui.activeLessonId = t.value;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (t.id === 'pdf-unit-select') {
    ui.pdfItemId = t.value;
    ui.pdfPageOffsetInUnit = 0;
    render();
    return;
  }

  if (t.id === 'pdf-upload-input' || t.id === 'pdf-upload-input-2') {
    const file = t.files?.[0];
    if (!file) return;
    showToast('⏳ Đang lưu file PDF vào trình duyệt...');
    try {
      ui.pdfMeta = await savePdfToIndexedDB(file);
      playSound('levelup', state.soundEnabled);
      showToast(`✅ Đã lưu "${file.name}" offline — mở là đọc ngay!`);
      render();
    } catch (err) {
      console.error(err);
      showToast('❌ Không thể lưu file PDF. Hãy thử file khác.');
    }
    return;
  }

  if (t.id === 'import-json-input') {
    const file = t.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = JSON.parse(text);
      if (typeof imported !== 'object' || imported === null) throw new Error('Invalid');
      state = { ...createDefaultState(), ...imported };
      saveState();
      playSound('levelup', state.soundEnabled);
      showToast('✅ Đã khôi phục tiến độ từ file JSON!');
      render();
    } catch (_) {
      showToast('❌ File JSON không hợp lệ!');
    }
  }
});

document.addEventListener('input', e => {
  const t = e.target;

  if (t.id === 'dash-name-input') {
    state.userName = t.value;
    saveState();
    const h1 = document.querySelector('.hero-title');
    if (h1) {
      const greeting = state.userName.trim() ? `Chào ${state.userName.trim()}!` : 'Chào mừng bạn!';
      h1.textContent = `${greeting} Chinh phục Destination B1 trong 90 ngày`;
    }
    return;
  }

  if (t.id === 'fc-search-input') {
    ui.fcSearch = t.value;
    const pos = t.selectionStart;
    render();
    const inp = document.getElementById('fc-search-input');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    return;
  }

  if (t.id === 'roadmap-search-input') {
    ui.roadmapSearch = t.value;
    const pos = t.selectionStart;
    render();
    const inp = document.getElementById('roadmap-search-input');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    return;
  }

  if (t.dataset.bkUnit) {
    const uid = t.dataset.bkUnit;
    if (!state.bookDrafts) state.bookDrafts = {};
    if (!state.bookDrafts[uid]) state.bookDrafts[uid] = {};
    state.bookDrafts[uid][t.dataset.bkKey] = t.value;
    saveState();
    const badge = document.getElementById('bk-filled-badge');
    const bk = BOOK_KEYS[uid];
    if (badge && bk) {
      const total = bk.parts.reduce((s, p) => s + p.items.length, 0);
      const filled = bk.parts.reduce((s, p) => s + p.items.filter(it => (state.bookDrafts[uid][`${p.letter}:${it.q}`] || '').trim()).length, 0);
      badge.textContent = `Đã điền ${filled}/${total}`;
    }
    return;
  }

  if (t.dataset.wbUnit) {
    const uid = t.dataset.wbUnit;
    if (!state.workbookDrafts[uid]) state.workbookDrafts[uid] = {};
    state.workbookDrafts[uid][t.dataset.wbNum] = t.value;
    saveState();
    const badge = document.getElementById('wb-filled-badge');
    const wb = WORKBOOK_EXERCISES[uid];
    if (badge && wb) {
      const total = wb.parts.reduce((s, p) => s + p.items.length, 0);
      const filled = wb.parts.reduce((s, p) => s + p.items.filter(ex => (state.workbookDrafts[uid][ex.num] || '').trim()).length, 0);
      badge.textContent = `Đã điền ${filled}/${total}`;
    }
    return;
  }

  if (t.dataset.cwbUnit) {
    const uid = t.dataset.cwbUnit;
    const idx = Number(t.dataset.cwbIdx);
    const field = t.dataset.cwbField;
    if (!state.workbookCustomRows[uid]) {
      state.workbookCustomRows[uid] = [
        { num: 'A1', ans: '', ok: null },
        { num: 'A2', ans: '', ok: null },
        { num: 'A3', ans: '', ok: null },
        { num: 'A4', ans: '', ok: null },
        { num: 'A5', ans: '', ok: null }
      ];
    }
    state.workbookCustomRows[uid][idx][field] = t.value;
    saveState();
    return;
  }

  if (t.id === 'unit-note-textarea') {
    state.unitNotes[t.dataset.noteUnit] = t.value;
    saveState();
  }
});

// Form Submissions
document.addEventListener('submit', e => {
  const form = e.target;

  if (form.id === 'write-check-form' && ui.writeRound && !ui.writeRound.feedback) {
    e.preventDefault();
    const inp = document.getElementById('write-answer-input');
    const r = ui.writeRound;
    const item = r.items[r.index];
    const ok = checkWriteAnswer(inp?.value || '', item);
    r.feedback = { ok };
    if (ok) {
      r.score++;
      r.combo++;
      playSound('correct', state.soundEnabled);
      awardXp(15, form);
    } else {
      r.combo = 0;
      playSound('wrong', state.soundEnabled);
    }
    render();
    return;
  }

  if (form.id === 'add-word-form') {
    e.preventDefault();
    const word = document.getElementById('nw-word').value.trim();
    const pos = document.getElementById('nw-pos').value;
    const meaning = document.getElementById('nw-meaning').value.trim();
    const example = document.getElementById('nw-example').value.trim();
    const tip = document.getElementById('nw-tip').value.trim();
    if (!word || !meaning) return;

    const all = getAllVocab();
    const nextId = all.reduce((m, v) => Math.max(m, v.id), 65) + 1;
    state.customVocab.push({
      id: nextId,
      batch: 0,
      unit: 'Tự thêm',
      word,
      pos,
      ipa: '',
      meaning,
      example,
      tip,
      isCustom: true
    });
    saveState();
    form.reset();
    document.getElementById('add-word-modal')?.classList.add('hidden');
    playSound('correct', state.soundEnabled);
    awardXp(10);
    showToast(`✨ Đã thêm "${word}" vào Kho Từ Vựng!`);
    render();
    return;
  }

  if (form.id === 'pdf-capture-form') {
    e.preventDefault();
    const word = document.getElementById('cap-word').value.trim();
    const meaning = document.getElementById('cap-meaning').value.trim();
    const tip = document.getElementById('cap-tip').value.trim();
    if (!word || !meaning) return;

    const item = findStudyItem(ui.pdfItemId);
    const all = getAllVocab();
    const nextId = all.reduce((m, v) => Math.max(m, v.id), 65) + 1;
    state.customVocab.push({
      id: nextId,
      batch: 0,
      unit: item.code,
      word,
      pos: 'phr',
      ipa: '',
      meaning,
      example: '',
      tip,
      isCustom: true
    });
    saveState();
    form.reset();
    playSound('correct', state.soundEnabled);
    awardXp(10, form);
    showToast(`⚡ Đã bắt từ "${word}" vào Kho Từ Vựng!`);
    return;
  }

  if (form.id === 'add-error-form') {
    e.preventDefault();
    const unit = document.getElementById('err-unit').value.trim();
    const wrong = document.getElementById('err-wrong').value.trim();
    const correct = document.getElementById('err-correct').value.trim();
    const note = document.getElementById('err-note').value.trim();
    if (!unit || !wrong || !correct) return;

    state.errors.unshift({
      id: `err-${Date.now()}`,
      unit,
      wrong,
      correct,
      note,
      resolved: false
    });
    saveState();
    form.reset();
    playSound('click', state.soundEnabled);
    showToast('📝 Đã lưu lỗi sai vào Sổ lỗi!');
    render();
  }
});

// Keyboard Shortcuts (Flashcards + Workbook Enter Navigation)
document.addEventListener('keydown', e => {
  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

  // Enter-to-next-field & Ctrl+Enter-to-grade inside workbook exercises
  if (e.key === 'Enter' && document.activeElement?.classList.contains('wb-field')) {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      if (document.activeElement.dataset.bkUnit) {
        gradeBookKeyUnit(document.activeElement.dataset.bkUnit, document.activeElement);
        return;
      }
      const uid = document.activeElement.dataset.wbUnit;
      if (uid) gradeWorkbookUnit(uid, document.activeElement);
      return;
    }
    const fields = Array.from(document.querySelectorAll('.wb-field'));
    const idx = fields.indexOf(document.activeElement);
    if (idx >= 0 && idx + 1 < fields.length) {
      fields[idx + 1].focus();
    }
    return;
  }

  if (isTyping) return;

  if (ui.tab === 'flashcards' && ui.fcView === 'cards') {
    const list = getFilteredVocab();
    const card = list[ui.fcIndex];
    if (!card) return;

    if (e.code === 'Space') {
      e.preventDefault();
      ui.fcFlipped = !ui.fcFlipped;
      playSound('flip', state.soundEnabled);
      render();
    } else if (e.key === '1') {
      handleRateFlashcard(card.id, 'new');
    } else if (e.key === '2') {
      handleRateFlashcard(card.id, 'learning');
    } else if (e.key === '3') {
      handleRateFlashcard(card.id, 'mastered');
    } else if (e.key === 'ArrowRight') {
      ui.fcIndex = (ui.fcIndex + 1) % list.length;
      ui.fcFlipped = false;
      render();
    } else if (e.key === 'ArrowLeft') {
      ui.fcIndex = (ui.fcIndex - 1 + list.length) % list.length;
      ui.fcFlipped = false;
      render();
    } else if (e.key.toLowerCase() === 's') {
      speakEnglish(card.word, state.accent);
    }
  }
});

function gradeBookKeyUnit(uid, anchorEl = null) {
  const bk = BOOK_KEYS[uid];
  if (!bk) return;
  const draft = (state.bookDrafts || {})[uid] || {};
  let score = 0;
  let total = 0;
  const details = {};
  bk.parts.forEach(p => {
    p.items.forEach(it => {
      total++;
      const key = `${p.letter}:${it.q}`;
      const ok = matchBookAnswer(draft[key] || '', it.answer);
      if (ok) score++;
      details[key] = { ok };
    });
  });
  const pct = Math.round((score / Math.max(1, total)) * 100);
  ui.bookGraded[uid] = { score, total, pct, details };

  if (!state.bookScores) state.bookScores = {};
  const prevBest = state.bookScores[uid];
  if (!prevBest || pct >= prevBest.pct) {
    state.bookScores[uid] = { score, total, pct };
    saveState();
  }

  if (pct >= 80) {
    playSound('levelup', state.soundEnabled);
    launchConfetti();
    awardXp(30, anchorEl);
  } else {
    playSound('correct', state.soundEnabled);
  }
  render();
}

function gradeWorkbookUnit(uid, anchorEl = null) {
  const wb = WORKBOOK_EXERCISES[uid];
  if (!wb) return;
  const draft = state.workbookDrafts[uid] || {};
  let score = 0;
  let total = 0;
  const details = {};
  wb.parts.forEach(p => {
    p.items.forEach(ex => {
      total++;
      const ok = isWorkbookAnswerCorrect(draft[ex.num] || '', ex.answers);
      if (ok) score++;
      details[ex.num] = { ok };
    });
  });
  const pct = Math.round((score / Math.max(1, total)) * 100);
  ui.workbookGraded[uid] = { score, total, pct, details };

  if (!state.workbookScores) state.workbookScores = {};
  const prevBest = state.workbookScores[uid];
  if (!prevBest || pct >= prevBest.pct) {
    state.workbookScores[uid] = { score, total, pct };
    saveState();
  }

  if (pct >= 80) {
    playSound('levelup', state.soundEnabled);
    launchConfetti();
    awardXp(30, anchorEl);
  } else {
    playSound('correct', state.soundEnabled);
  }
  render();
}

// Bootstrap App
async function init() {
  ui.pdfMeta = await getPdfMeta();
  render();
}

init();

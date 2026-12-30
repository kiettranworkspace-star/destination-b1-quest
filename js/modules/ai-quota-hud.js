// HiNo English — Compact Capybara Robot Icon HUD for Smart Study Progress (v226)
// Shows a cute Capybara-with-robot-helmet icon at bottom-left with a radial 100%->0% ring,
// a small speech bubble every 10s, and an expandable per-feature breakdown panel.

const QUOTA_STORAGE_KEY = 'hino_ai_quota_hud_v1';

const TOTAL_BUDGET = {
  req: 500,
  tokens: 250000
};

const FEATURE_BUDGETS = [
  { id: 'comm',  icon: '💬', label: 'Giao tiếp & Tình huống AI', req: 180, tokens: 90000 },
  { id: 'vocab', icon: '✨', label: 'Tra từ & Mẹo nhớ AI',       req: 120, tokens: 40000 },
  { id: 'essay', icon: '✍️', label: 'Chấm viết & Dịch câu AI',   req: 80,  tokens: 45000 },
  { id: 'exam',  icon: '⏱️', label: 'Đề thi AI 2 phút',          req: 60,  tokens: 45000 },
  { id: 'tts',   icon: '🔊', label: 'Giọng đọc AI (TTS)',        req: 60,  tokens: 30000 }
];

function localDateKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function emptyDayRecord(dateKey) {
  const features = {};
  for (const f of FEATURE_BUDGETS) {
    features[f.id] = { req: 0, tokens: 0, hits429: 0 };
  }
  return {
    date: dateKey,
    firstAt: 0,
    lastAt: 0,
    totalReq: 0,
    totalTokens: 0,
    hits429: 0,
    lastModel: '',
    features
  };
}

function loadQuotaRecord() {
  const today = localDateKey();
  try {
    const raw = localStorage.getItem(QUOTA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.date === today && parsed.features) {
        for (const f of FEATURE_BUDGETS) {
          if (!parsed.features[f.id]) parsed.features[f.id] = { req: 0, tokens: 0, hits429: 0 };
        }
        return parsed;
      }
    }
  } catch (_) {}
  return emptyDayRecord(today);
}

function saveQuotaRecord(rec) {
  try {
    localStorage.setItem(QUOTA_STORAGE_KEY, JSON.stringify(rec));
  } catch (_) {}
}

export function inferAiFeatureFromPrompt(promptText = '') {
  const s = String(promptText || '').toLowerCase();
  if (/ielts|toeic|listening|reading|trắc nghiệm|live.*exam|2 phút/.test(s)) return 'exam';
  if (/dịch|translate|viết lại|essay|grade|chấm điểm câu|user_en|reference_en/.test(s)) return 'essay';
  if (/hội thoại|dialogue|roleplay|situation|tình huống|partner|conversation|interlocutor/.test(s)) return 'comm';
  if (/mẹo nhớ|mnemonic|từ vựng|ipa|nghĩa tiếng việt|vocabulary|example_vi|pos/.test(s)) return 'vocab';
  return 'comm';
}

function calcRemainingPct(usedReq, maxReq, usedTok, maxTok, hits429 = 0) {
  const reqRatio = maxReq > 0 ? usedReq / maxReq : 0;
  const tokRatio = maxTok > 0 ? usedTok / maxTok : 0;
  const penalty = Math.min(0.25, (Number(hits429) || 0) * 0.04);
  const usedRatio = Math.min(1, Math.max(reqRatio, tokRatio) + penalty);
  return Math.max(0, Math.min(100, Math.round((1 - usedRatio) * 100)));
}

function formatDurationEstimate(rec, remPct) {
  if (remPct <= 0) return 'Hết mức hôm nay';
  if (rec.totalReq < 2) return 'Ổn định cả ngày';

  const now = Date.now();
  const elapsedMin = Math.max(4, (now - (rec.firstAt || now)) / 60000);
  const liveReqPerMin = rec.totalReq / elapsedMin;
  const liveTokPerMin = rec.totalTokens / elapsedMin;
  const smoothReqPerMin = (liveReqPerMin * 0.65) + (0.6 * 0.35);
  const smoothTokPerMin = (liveTokPerMin * 0.65) + (320 * 0.35);

  const remReq = Math.max(0, TOTAL_BUDGET.req - rec.totalReq);
  const remTok = Math.max(0, TOTAL_BUDGET.tokens - rec.totalTokens);

  const minByReq = smoothReqPerMin > 0 ? remReq / smoothReqPerMin : 600;
  const minByTok = smoothTokPerMin > 0 ? remTok / smoothTokPerMin : 600;
  const estMin = Math.max(1, Math.round(Math.min(minByReq, minByTok)));

  if (estMin >= 480) return 'Ổn định >8 giờ';
  if (estMin >= 60) {
    const h = Math.floor(estMin / 60);
    const m = estMin % 60;
    return m >= 10 ? `Ổn định ~${h}g ${m}p` : `Ổn định ~${h} giờ`;
  }
  return `Còn ~${estMin} phút`;
}

function pctToneClass(pct) {
  if (pct >= 50) return 'is-ok';
  if (pct >= 20) return 'is-warn';
  return 'is-low';
}

function capyRobotHeadSvg(tone) {
  const glowColor = tone === 'is-ok' ? '#34d399' : (tone === 'is-warn' ? '#fbbf24' : '#f87171');
  return `
    <svg class="hq-capy-svg" viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <!-- Robot antenna -->
      <line x1="32" y1="12" x2="32" y2="5" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="32" cy="4.5" r="3" fill="${glowColor}" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Capybara ears poking out of helmet -->
      <circle cx="15" cy="23" r="5" fill="#b77b4b" stroke="#3b2314" stroke-width="1.8"/>
      <circle cx="49" cy="23" r="5" fill="#b77b4b" stroke="#3b2314" stroke-width="1.8"/>
      <!-- Capybara head -->
      <ellipse cx="32" cy="40" rx="19" ry="16" fill="#d49a6a" stroke="#3b2314" stroke-width="2"/>
      <!-- Robot helmet dome -->
      <path d="M13 31 C13 17, 21 11, 32 11 C43 11, 51 17, 51 31 L48 33 C42 29, 22 29, 16 33 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
      <!-- Helmet visor stripe -->
      <path d="M18 24 C23 20.5, 41 20.5, 46 24 C45 27.5, 39 29, 32 29 C25 29, 19 27.5, 18 24 Z" fill="#0ea5e9" fill-opacity="0.88" stroke="#0369a1" stroke-width="1.3"/>
      <path d="M22 23.2 C26 21.8, 31 21.8, 35 22.6" fill="none" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Helmet side bolts -->
      <circle cx="15.5" cy="29.5" r="2.2" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
      <circle cx="48.5" cy="29.5" r="2.2" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
      <!-- Capybara cute eyes & cheeks -->
      <circle cx="24" cy="39" r="2.1" fill="#2d1a0f"/>
      <circle cx="40" cy="39" r="2.1" fill="#2d1a0f"/>
      <ellipse cx="19.5" cy="43" rx="2.6" ry="1.5" fill="#f472b6" fill-opacity="0.5"/>
      <ellipse cx="44.5" cy="43" rx="2.6" ry="1.5" fill="#f472b6" fill-opacity="0.5"/>
      <!-- Capybara snout & nose -->
      <ellipse cx="32" cy="45.5" rx="7.5" ry="5.2" fill="#b77b4b" stroke="#3b2314" stroke-width="1.4"/>
      <ellipse cx="32" cy="43.5" rx="2.6" ry="1.7" fill="#3b2314"/>
      <path d="M29.5 47.2 Q32 49.4 34.5 47.2" fill="none" stroke="#3b2314" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `;
}

export function initAiQuotaHud() {
  let expanded = false;
  let host = null;
  let bubbleVisible = false;
  let bubbleHideTimer = null;
  let bubbleLoopTimer = null;
  let bubbleCycleIdx = 0;

  function ensureHost() {
    if (typeof document === 'undefined') return null;
    if (host && document.body.contains(host)) return host;
    host = document.getElementById('hino-quota-hud');
    if (!host) {
      host = document.createElement('aside');
      host.id = 'hino-quota-hud';
      host.className = 'hino-quota-hud';
      host.setAttribute('aria-label', 'Tiến độ học thông minh hôm nay');
      document.body.appendChild(host);
    }
    return host;
  }

  function updateBubbleDom() {
    if (!host) return;
    const bubbleEl = host.querySelector('.hq-chat-bubble');
    if (!bubbleEl) return;
    const rec = loadQuotaRecord();
    const totalPct = calcRemainingPct(rec.totalReq, TOTAL_BUDGET.req, rec.totalTokens, TOTAL_BUDGET.tokens, rec.hits429);
    const estText = formatDurationEstimate(rec, totalPct);
    const msg = bubbleCycleIdx % 2 === 0
      ? `Tiến độ học thông minh · ${totalPct}%`
      : `${estText} · Bấm xem chi tiết`;
    bubbleEl.textContent = msg;
    bubbleEl.classList.toggle('is-show', bubbleVisible && !expanded);
  }

  function flashChatBubble() {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (expanded) return;
    bubbleCycleIdx++;
    bubbleVisible = true;
    updateBubbleDom();
    if (bubbleHideTimer) clearTimeout(bubbleHideTimer);
    bubbleHideTimer = setTimeout(() => {
      bubbleHideTimer = null;
      bubbleVisible = false;
      updateBubbleDom();
    }, 3400);
  }

  function startBubbleLoop() {
    if (typeof window === 'undefined' || bubbleLoopTimer) return;
    // Initial brief greet after 1.8s, then repeat every 10 seconds
    setTimeout(() => flashChatBubble(), 1800);
    bubbleLoopTimer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      if (!expanded) flashChatBubble();
    }, 10000);
  }

  function renderHud() {
    const el = ensureHost();
    if (!el) return;
    const rec = loadQuotaRecord();
    const totalPct = calcRemainingPct(rec.totalReq, TOTAL_BUDGET.req, rec.totalTokens, TOTAL_BUDGET.tokens, rec.hits429);
    const tone = pctToneClass(totalPct);
    const estText = formatDurationEstimate(rec, totalPct);
    const circ = 2 * Math.PI * 22;
    const dashOffset = circ * (1 - totalPct / 100);

    const panelHtml = expanded ? `
      <div class="hq-panel" role="region" aria-label="Chi tiết tiến độ học thông minh từng chức năng">
        <div class="hq-panel-head">
          <div>
            <div class="hq-panel-title">✨ Tiến độ học thông minh</div>
            <div class="hq-panel-sub">${estText} · Đếm ngược 100% → 0%</div>
          </div>
          <button type="button" class="hq-close-btn" data-hq-toggle="1" aria-label="Thu gọn Tiến độ học thông minh">✕</button>
        </div>

        <div class="hq-total-box">
          <div class="hq-total-row">
            <span>Mức ổn định còn lại hôm nay</span>
            <strong class="hq-pct ${tone}">${totalPct}%</strong>
          </div>
          <div class="hq-bar-track"><div class="hq-bar-fill ${tone}" style="width:${totalPct}%"></div></div>
          <div class="hq-total-meta">
            <span>Phiên học hôm nay: <strong>${rec.totalReq}</strong> lượt xử lý</span>
            <span>Độ ổn định: <strong>${estText}</strong></span>
          </div>
        </div>

        <div class="hq-feature-list">
          ${FEATURE_BUDGETS.map(f => {
            const st = rec.features[f.id] || { req: 0, tokens: 0, hits429: 0 };
            const fPct = calcRemainingPct(st.req, f.req, st.tokens, f.tokens, st.hits429);
            const fTone = pctToneClass(fPct);
            return `
              <div class="hq-feat-item">
                <div class="hq-feat-top">
                  <span class="hq-feat-name">${f.icon} ${f.label}</span>
                  <strong class="hq-feat-pct ${fTone}">${fPct}%</strong>
                </div>
                <div class="hq-bar-track is-thin"><div class="hq-bar-fill ${fTone}" style="width:${fPct}%"></div></div>
                <div class="hq-feat-meta">Còn ${fPct}% · Đã dùng ${st.req} lượt hôm nay</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="hq-panel-foot">
          <span>Tự làm mới 100% lúc 00:00 hằng ngày</span>
        </div>
      </div>
    ` : '';

    const bubbleMsg = bubbleCycleIdx % 2 === 0
      ? `Tiến độ học thông minh · ${totalPct}%`
      : `${estText} · Bấm xem chi tiết`;

    el.innerHTML = `
      ${panelHtml}
      <div class="hq-fab-wrap">
        <div class="hq-chat-bubble ${bubbleVisible && !expanded ? 'is-show' : ''}" role="status" aria-live="polite">${bubbleMsg}</div>
        <button type="button" class="hq-icon-fab ${tone} ${expanded ? 'is-open' : ''}" data-hq-toggle="1" aria-expanded="${expanded ? 'true' : 'false'}" title="Tiến độ học thông minh (${totalPct}% · ${estText})">
          <svg class="hq-ring-svg" viewBox="0 0 50 50" width="50" height="50" aria-hidden="true">
            <circle class="hq-ring-bg" cx="25" cy="25" r="22" fill="none" stroke-width="3.2" />
            <circle class="hq-ring-fg ${tone}" cx="25" cy="25" r="22" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" transform="rotate(-90 25 25)" />
          </svg>
          ${capyRobotHeadSvg(tone)}
          <span class="hq-fab-badge ${tone}">${totalPct}%</span>
        </button>
      </div>
    `;
  }

  function trackUsage(featureId, { tokens = 0, req = 1, rateLimited = false, model = '' } = {}) {
    const rec = loadQuotaRecord();
    const fid = FEATURE_BUDGETS.some(f => f.id === featureId) ? featureId : 'comm';
    const now = Date.now();
    if (!rec.firstAt) rec.firstAt = now;
    rec.lastAt = now;
    if (model) rec.lastModel = String(model);

    if (rateLimited) {
      rec.hits429 = (Number(rec.hits429) || 0) + 1;
      rec.features[fid].hits429 = (Number(rec.features[fid].hits429) || 0) + 1;
    } else {
      const addReq = Math.max(0, Number(req) || 0);
      const addTok = Math.max(0, Math.round(Number(tokens) || 0));
      rec.totalReq += addReq;
      rec.totalTokens += addTok;
      rec.features[fid].req += addReq;
      rec.features[fid].tokens += addTok;
    }

    saveQuotaRecord(rec);
    renderHud();
  }

  globalThis.__hinoTrackAiQuota = trackUsage;

  if (typeof document !== 'undefined') {
    ensureHost();
    renderHud();
    startBubbleLoop();
    if (host && !host.dataset.hqBound) {
      host.dataset.hqBound = '1';
      host.addEventListener('click', (e) => {
        if (e.target.closest('[data-hq-toggle]')) {
          expanded = !expanded;
          if (expanded) bubbleVisible = false;
          renderHud();
        }
      });
    }
  }

  return { renderHud, trackUsage, loadQuotaRecord };
}

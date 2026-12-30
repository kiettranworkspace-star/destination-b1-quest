// HiNo English — Floating Bottom-Left AI Quota & Token Progress HUD (v225)
// Tracks real Gemini API requests & tokens per feature, counts down from 100% to 0%,
// and estimates how long today's study session can run stably.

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
  // Blend live usage pace with a gentle baseline (0.6 req/min, 320 tok/min) so early bursts stay smooth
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

function formatTokensCompact(n) {
  const v = Math.max(0, Math.round(Number(n) || 0));
  if (v >= 1000) return `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k`;
  return String(v);
}

function pctToneClass(pct) {
  if (pct >= 50) return 'is-ok';
  if (pct >= 20) return 'is-warn';
  return 'is-low';
}

export function initAiQuotaHud() {
  let expanded = false;
  let host = null;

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

  function renderHud() {
    const el = ensureHost();
    if (!el) return;
    const rec = loadQuotaRecord();
    const totalPct = calcRemainingPct(rec.totalReq, TOTAL_BUDGET.req, rec.totalTokens, TOTAL_BUDGET.tokens, rec.hits429);
    const tone = pctToneClass(totalPct);
    const estText = formatDurationEstimate(rec, totalPct);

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

    el.innerHTML = `
      ${panelHtml}
      <button type="button" class="hq-pill ${tone} ${expanded ? 'is-open' : ''}" data-hq-toggle="1" aria-expanded="${expanded ? 'true' : 'false'}" title="Bấm để mở rộng chi tiết Tiến độ học thông minh từng chức năng">
        <span class="hq-dot ${tone}" aria-hidden="true"></span>
        <span class="hq-pill-pct">Tiến độ học thông minh · ${totalPct}%</span>
        <span class="hq-pill-sep" aria-hidden="true">·</span>
        <span class="hq-pill-est">${estText}</span>
        <span class="hq-pill-caret" aria-hidden="true">${expanded ? '▾' : '▴'}</span>
      </button>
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

  // Global hook for ai-coach.js and sound-fx.js without circular imports
  globalThis.__hinoTrackAiQuota = trackUsage;

  if (typeof document !== 'undefined') {
    ensureHost();
    renderHud();
    if (host && !host.dataset.hqBound) {
      host.dataset.hqBound = '1';
      host.addEventListener('click', (e) => {
        if (e.target.closest('[data-hq-toggle]')) {
          expanded = !expanded;
          renderHud();
        }
      });
    }
  }

  return { renderHud, trackUsage, loadQuotaRecord };
}

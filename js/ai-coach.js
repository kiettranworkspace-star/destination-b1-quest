import { inferAiFeatureFromPrompt } from './modules/ai-quota-hud.js?v=fix-226';
// Destination B1 Quest — Real Multi-Turn Google Gemini API Voice Conversation Coach
// API key is stored strictly in the user's local browser (never hardcoded in public repo)

const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'destination_b1_gemini_model';
export const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';
const DEFAULT_MODEL = DEFAULT_GEMINI_MODEL;

export const PRESET_GEMINI_MODELS = [
  { id: 'gemini-3.8-flash', tier: 'recommended', badge: '⭐ Đề xuất', desc: 'Thông minh nhất dòng Flash (09/2026) · Chấm sâu & hội thoại' },
  { id: 'gemini-3.6-flash', tier: 'balanced', badge: '⚡ Cân bằng', desc: 'Nhanh, ổn định · Hội thoại & phản xạ mượt' },
  { id: 'gemini-3.5-flash-lite', tier: 'fast', badge: '🚀 Siêu tiết kiệm', desc: '500 lượt/ngày Free Tier · Tối ưu tra từ & học 3 giờ+' },
  { id: 'gemini-4-carbon', tier: 'new', badge: '🧠 Gemini 4', desc: 'Thế hệ 4 mới nhất (11/2026) · Suy luận chuyên sâu' },
  { id: 'gemini-4-neon', tier: 'new', badge: '✨ Gemini 4', desc: 'Thế hệ 4 mới nhất (11/2026) · Đa nhiệm thông minh' }
];

export function isInvalidPresetGeminiModel(modelId) {
  const id = String(modelId || '').trim().toLowerCase();
  // Only block genuinely shut-down / deprecated endpoints as of Dec 2026
  return id === 'gemini-4-argon'
    || id === 'gemini-3.1-flash-lite-preview'
    || id === 'gemini-3-pro-preview'
    || id === 'gemini-3.0-flash';
}

export function getSavedGeminiKey() {
  try { return localStorage.getItem(GEMINI_KEY_STORAGE) || ''; } catch (_) { return ''; }
}

export function saveGeminiKey(key) {
  try {
    const clean = String(key || '').trim();
    if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    else localStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
}

export function getSavedGeminiModel() {
  try {
    if (!localStorage.getItem('hino_gemini_model_v220_migrated')) {
      localStorage.setItem('hino_gemini_model_v220_migrated', '1');
      localStorage.removeItem('dest_b1_gemini_fast_grader_v1');
      try { sessionStorage.removeItem('hino_ai_model_health_v1'); } catch (_) { globalThis.__hinoDiag?.('ai-coach', _); }
      const cur = (localStorage.getItem(GEMINI_MODEL_STORAGE) || '').trim();
      if (!cur || isInvalidPresetGeminiModel(cur) || /^gemini-2\./i.test(cur)) {
        localStorage.setItem(GEMINI_MODEL_STORAGE, DEFAULT_MODEL);
      }
    }
    const saved = (localStorage.getItem(GEMINI_MODEL_STORAGE) || '').trim();
    if (!saved || isInvalidPresetGeminiModel(saved)) {
      localStorage.setItem(GEMINI_MODEL_STORAGE, DEFAULT_MODEL);
      return DEFAULT_MODEL;
    }
    return saved;
  } catch (_) { return DEFAULT_MODEL; }
}

export function saveGeminiModel(model) {
  try {
    const clean = String(model || '').trim();
    const safe = (!clean || isInvalidPresetGeminiModel(clean)) ? DEFAULT_MODEL : clean;
    localStorage.setItem(GEMINI_MODEL_STORAGE, safe);
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
}

export function isSpeechRecSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

let activeVoiceSession = null;

export function stopVoiceCapture({ cancel = false } = {}) {
  const sess = activeVoiceSession;
  if (!sess) return;
  if (sess.restartTimer) {
    clearTimeout(sess.restartTimer);
    sess.restartTimer = null;
  }
  sess.cancelled = !!cancel;
  sess.userStopped = !cancel;

  const rec = sess.rec;
  if (rec) {
    try {
      if (cancel) rec.abort();
      else rec.stop();
    } catch (_) {
      sess.finish();
    }
  } else {
    // Between auto-restart ticks when user clicked Stop/Cancel
    sess.finish();
  }
}

export function startVoiceCapture({ lang = 'en-US', onInterim, onResult, onError, onEnd }) {
  stopVoiceCapture({ cancel: true });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    onError?.('Trình duyệt này chưa hỗ trợ Micro. Bạn hãy dùng Chrome/Edge hoặc gõ câu trả lời bên dưới!');
    return null;
  }

  // Continuous manual-stop session: NEVER auto-stops on silence/pauses.
  // Only commits captured speech when the learner explicitly clicks Stop!
  const session = {
    rec: null,
    restartTimer: null,
    userStopped: false,
    cancelled: false,
    fatalError: false,
    finished: false,
    accumulatedParts: [],
    currentFinal: '',
    currentInterim: '',
    confidenceSum: 0,
    confidenceCount: 0,
    getFullText() {
      return [...this.accumulatedParts, this.currentFinal, this.currentInterim]
        .map(s => String(s || '').trim())
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    },
    getConfidence() {
      return this.confidenceCount > 0 ? this.confidenceSum / this.confidenceCount : 0.85;
    },
    commitCurrentSegment() {
      const seg = [this.currentFinal, this.currentInterim]
        .map(s => String(s || '').trim())
        .filter(Boolean)
        .join(' ')
        .trim();
      if (seg) this.accumulatedParts.push(seg);
      this.currentFinal = '';
      this.currentInterim = '';
    },
    finish() {
      if (this.finished) return;
      this.finished = true;
      if (this.restartTimer) {
        clearTimeout(this.restartTimer);
        this.restartTimer = null;
      }
      this.rec = null;
      if (activeVoiceSession === this) activeVoiceSession = null;

      if (!this.cancelled && !this.fatalError && this.userStopped) {
        this.commitCurrentSegment();
        const captured = this.getFullText();
        if (captured) {
          onResult?.(captured, this.getConfidence());
        } else {
          onError?.('Chưa ghi nhận được câu nói nào. Hãy bấm Micro và nói to, rõ hơn nhé!');
        }
      }
      onEnd?.();
    }
  };

  function spawnRecognition() {
    if (session.userStopped || session.cancelled || session.fatalError || session.finished) {
      session.finish();
      return;
    }

    const rec = new SR();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = true;
    rec.maxAlternatives = 1;
    session.rec = rec;

    rec.onresult = event => {
      if (session.cancelled || session.finished) return;
      let segFinal = '';
      let segInterim = '';
      let confSum = 0;
      let confCnt = 0;
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const txt = String(res[0]?.transcript || '').trim();
        if (!txt) continue;
        if (res.isFinal) {
          segFinal += (segFinal ? ' ' : '') + txt;
          if (typeof res[0]?.confidence === 'number' && res[0].confidence > 0) {
            confSum += res[0].confidence;
            confCnt++;
          }
        } else {
          segInterim += (segInterim ? ' ' : '') + txt;
        }
      }
      session.currentFinal = segFinal;
      session.currentInterim = segInterim;
      if (confCnt > 0) {
        session._segConfSum = confSum;
        session._segConfCnt = confCnt;
      }
      const liveText = session.getFullText();
      if (liveText) onInterim?.(liveText);
    };

    rec.onerror = event => {
      if (session.cancelled || session.finished) return;
      const errCode = String(event?.error || '');
      // Ignore silence/no-speech and aborted while keeping mic open until user clicks Stop
      if (errCode === 'no-speech' || errCode === 'aborted') return;

      session.fatalError = true;
      const msg = errCode === 'not-allowed' || errCode === 'service-not-allowed'
        ? 'Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro hoặc gõ câu trả lời.'
        : errCode === 'audio-capture'
          ? 'Không tìm thấy Micro trên thiết bị. Hãy kiểm tra Micro hoặc gõ câu trả lời.'
          : `Lỗi Micro (${errCode}). Hãy thử lại hoặc gõ câu trả lời.`;
      onError?.(msg);
      session.finish();
    };

    rec.onend = () => {
      if (session.rec === rec) session.rec = null;
      if (session._segConfCnt) {
        session.confidenceSum += session._segConfSum;
        session.confidenceCount += session._segConfCnt;
        session._segConfSum = 0;
        session._segConfCnt = 0;
      }
      if (session.finished) return;
      if (session.cancelled || session.fatalError || session.userStopped) {
        session.finish();
        return;
      }
      // Browser auto-ended after a pause/silence — keep accumulated speech & silently reopen mic!
      session.commitCurrentSegment();
      session.restartTimer = setTimeout(() => {
        session.restartTimer = null;
        spawnRecognition();
      }, 120);
    };

    try {
      rec.start();
    } catch (_) {
      session.fatalError = true;
      onError?.('Không thể khởi động Micro.');
      session.finish();
    }
  }

  activeVoiceSession = session;
  spawnRecognition();
  return session;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error(`Hết thời gian chờ (${Math.round(timeoutMs / 1000)}s) khi gọi Gemini API.`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

const modelsRejectingThinkingBudget = new Set(); // v206: per-model cache so fast-lane grading uses thinkingBudget:0 (~0.8s) without 400 penalties

function extractJsonFromText(raw) {
  const cleaned = String(raw || '')
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch (_) {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('Gemini trả về nội dung không đúng định dạng JSON.');
  }
}

const AI_PROXY_URL_STORAGE = 'hino_ai_proxy_url';
export function getSavedAiProxyUrl() {
  try { return (localStorage.getItem(AI_PROXY_URL_STORAGE) || '').trim().replace(/\/+$/, ''); } catch (_) { return ''; }
}
export function saveAiProxyUrl(url) {
  try {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem(AI_PROXY_URL_STORAGE, clean);
    else localStorage.removeItem(AI_PROXY_URL_STORAGE);
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
}

async function callGeminiJson(promptText, apiKey, model, { timeoutMs = 14000, maxOutputTokens = 700, thinkingBudget = null, fastLane = false, temperature = 0.5 } = {}) {
  const proxyUrl = getSavedAiProxyUrl();
  const endpoint = proxyUrl
    ? `${proxyUrl}?model=${encodeURIComponent(model)}`
    : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const wantBudget0 = (fastLane || thinkingBudget === 0) && !modelsRejectingThinkingBudget.has(model);

  const buildBody = (useBudget0, useJsonMime = true) => {
    const generationConfig = {
      temperature: fastLane ? 0.1 : temperature,
      maxOutputTokens
    };
    if (useJsonMime) generationConfig.responseMimeType = 'application/json';
    if (useBudget0) generationConfig.thinkingConfig = { thinkingBudget: 0 };
    return JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: promptText }] }],
      generationConfig
    });
  };

  let res = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: buildBody(wantBudget0, true)
  }, timeoutMs);

  if (!res.ok && res.status === 400) {
    let firstErrMsg = '';
    try {
      const errJson = await res.clone().json();
      firstErrMsg = String(errJson?.error?.message || '');
    } catch (_) { globalThis.__hinoDiag?.('ai-coach', _); }
    if (!isInvalidKeyError(firstErrMsg)) {
      if (wantBudget0) modelsRejectingThinkingBudget.add(model);
      res = await fetchWithTimeout(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: buildBody(false, false)
      }, timeoutMs);
    }
  }

  if (!res.ok) {
    if (res.status === 429) {
      try { globalThis.__hinoTrackAiQuota?.(inferAiFeatureFromPrompt(promptText), { rateLimited: true, model }); } catch (_) {}
    }
    let errDetail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      const apiMsg = String(errJson?.error?.message || '').trim();
      if (apiMsg) errDetail = `HTTP ${res.status}: ${apiMsg}`;
    } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
    throw new Error(errDetail);
  }

  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const raw = parts.map(p => p.text || '').join('').trim();
  if (!raw) throw new Error('Gemini không trả về nội dung phản hồi.');
  try {
    const isPing = promptText.length < 40 && promptText.includes('{"ok":true}');
    if (!isPing) {
      const metaTok = Number(data?.usageMetadata?.totalTokenCount) || 0;
      const estTok = metaTok > 0 ? metaTok : Math.ceil((promptText.length + raw.length) / 3.8);
      globalThis.__hinoTrackAiQuota?.(inferAiFeatureFromPrompt(promptText), { tokens: estTok, req: 1, model });
    }
  } catch (_) {}
  return extractJsonFromText(raw);
}

async function pingGeminiModel(apiKey, model) {
  const res = await callGeminiJson(
    'Reply ONLY with {"ok":true}',
    apiKey,
    model,
    { timeoutMs: 6500, maxOutputTokens: 32 }
  );
  if (!res || res.ok !== true) throw new Error('Model trả về JSON không hợp lệ.');
  return model;
}

const EXCLUDED_MODEL_RE = /embedding|imagen|veo|aqa|tts|audio|image|robotics|computer-use|deep-research|learnlm|gemma|bison|gecko|banana|lyria|thinking|live|native/i;

function rankGeminiModels(modelNames) {
  const unique = [...new Set(modelNames.filter(n => /^gemini-/i.test(n) && !EXCLUDED_MODEL_RE.test(n) && !isInvalidPresetGeminiModel(n)))];
  const score = name => {
    const lower = name.toLowerCase();
    let s = 0;
    const isPreviewOrExp = lower.includes('preview') || lower.includes('exp');
    // v218: Always prefer stable GA models over preview/exp (preview models often have 0 free-tier quota)
    if (!isPreviewOrExp) s += 1200;
    const verMatch = lower.match(/^gemini-(\d+(?:\.\d+)?)/);
    if (verMatch) {
      s += Math.round(parseFloat(verMatch[1]) * 500);
    } else if (lower === 'gemini-helium') {
      s += 2050;
    } else if (lower.includes('-latest')) {
      s += 1300;
    }
    if (lower.includes('flash') && !lower.includes('flash-lite')) s += 180;
    else if (lower.includes('flash-lite')) s += 150;
    else if (lower.includes('pro')) s += 120;

    if (lower.includes('preview')) s -= 220;
    if (lower.includes('exp')) s -= 280;
    if (/-\d{2,4}(?:-\d{2,4})?$/.test(lower)) s -= 120;
    return s;
  };
  return unique.sort((a, b) => score(b) - score(a));
}

export function classifyGeminiModel(name) {
  const lower = String(name || '').toLowerCase();
  const preset = PRESET_GEMINI_MODELS.find(p => p.id === lower);
  if (preset) return preset;
  const verMatch = lower.match(/^gemini-(\d+(?:\.\d+)?)/);
  const ver = verMatch ? parseFloat(verMatch[1]) : 0;
  if (lower.includes('preview') || lower.includes('exp')) {
    return { id: name, tier: 'preview', badge: '🧪 Thử nghiệm', desc: 'Bản preview từ Google' };
  }
  if (ver >= 3.5) {
    return { id: name, tier: 'new', badge: '🆕 Mới nhất', desc: 'Thế hệ mới · Hỗ trợ Key mới' };
  }
  if (lower.endsWith('-latest')) {
    return { id: name, tier: 'stable', badge: '✅ Ổn định', desc: 'Tự động trỏ bản ổn định mới nhất của Google' };
  }
  if (ver >= 3.0) {
    return { id: name, tier: 'stable', badge: '✅ Ổn định', desc: 'Thế hệ 3.x ổn định' };
  }
  return { id: name, tier: 'legacy', badge: '🕰️ Cũ', desc: 'Thế hệ cũ (có thể giới hạn với Key mới)' };
}

export async function fetchRealtimeGeminiModels(apiKey) {
  const cleanKey = String(apiKey || getSavedGeminiKey() || '').trim();
  if (!cleanKey) {
    return { live: false, models: [...PRESET_GEMINI_MODELS], note: 'Chưa có API Key — đang hiển thị danh sách đề xuất 12/2026.' };
  }
  try {
    const res = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(cleanKey)}`,
      {},
      6500
    );
    if (!res.ok) {
      return { live: false, models: [...PRESET_GEMINI_MODELS], note: `Không tải được danh sách live (HTTP ${res.status}) — dùng danh sách đề xuất.` };
    }
    const data = await res.json();
    const usable = (data?.models || [])
      .filter(m => {
        const methods = Array.isArray(m?.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
        const desc = String(m?.description || '');
        const disp = String(m?.displayName || '');
        return methods.includes('generateContent')
          && !/deprecated|shut\s*down|discontinued|no longer available/i.test(`${desc} ${disp}`);
      })
      .map(m => String(m.name || '').replace(/^models\//, ''));
    const ranked = rankGeminiModels(usable);
    const seen = new Set();
    const merged = [];
    for (const id of ranked) {
      if (seen.has(id)) continue;
      seen.add(id);
      merged.push(classifyGeminiModel(id));
    }
    for (const p of PRESET_GEMINI_MODELS) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        merged.push(p);
      }
    }
    // v178/v181: Always auto-lock highest live model for Conversation + fastest current-gen model for Grading
    const highestModel = ranked[0] || DEFAULT_GEMINI_MODEL;
    try {
      if (ranked.length) {
        saveGeminiModel(highestModel);
        const rankedFast = rankFastestCurrentGenModels(ranked);
        if (rankedFast.length) {
          liveFastGraderModels = rankedFast;
          liveFastGraderSyncedAt = Date.now();
          localStorage.setItem(FAST_GRADER_CACHE_KEY, JSON.stringify({ ts: liveFastGraderSyncedAt, models: rankedFast }));
        }
        updateLiveTierMatrixFromModels(ranked);
      }
    } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
    return {
      live: true,
      liveCount: ranked.length,
      highestModel,
      models: merged,
      note: `✅ Cập nhật thời gian thực từ Google API: tìm thấy ${ranked.length} model khả dụng (đã khóa bản cao nhất: ${highestModel}).`
    };
  } catch (_) {
    return { live: false, models: [...PRESET_GEMINI_MODELS], note: '⚠️ Mạng chậm/offline — đang hiển thị danh sách đề xuất 12/2026.' };
  }
}

function extractSuggestedModel(errMsg) {
  const m = String(errMsg || '').match(/(?:use|try|switch to)\s+(?:models\/)?(gemini-[a-z0-9.\-]+)/i);
  return m ? m[1].replace(/[.,;:]+$/, '') : null;
}

function isInvalidKeyError(errMsg) {
  return /API[_\s-]*key.*invalid|API_KEY_INVALID|invalid api key|PERMISSION_DENIED.*key/i.test(String(errMsg || ''));
}

function isRetryableModelError(errMsg) {
  const s = String(errMsg || '');
  if (isInvalidKeyError(s)) return false;
  return /no longer available|not found|not supported|deprecated|is not enabled|404|400|INVALID_ARGUMENT|Hết thời gian chờ|timeout|overloaded|high demand|try again later|temporarily|capacity|busy|503|429|500|502|504|quota|RESOURCE_EXHAUSTED|exceeded|rate.?limit|unavailable|JSON|không trả về nội dung/i.test(s);
}

export async function resolveAndTestGeminiKey(apiKey, onStatus, excludeModels = []) {
  const cleanKey = String(apiKey || '').trim();
  if (!cleanKey) throw new Error('Vui lòng dán Gemini API Key trước.');

  onStatus?.('Đang chọn model nhanh nhất...');
  const listRes = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(cleanKey)}`,
    {},
    7000
  );
  if (!listRes.ok) {
    let errDetail = `HTTP ${listRes.status}`;
    try { errDetail = (await listRes.json())?.error?.message || errDetail; } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
    throw new Error(errDetail);
  }
  const listData = await listRes.json();
  const excluded = new Set(excludeModels);
  const usable = (listData?.models || [])
    .filter(m => {
      const methods = Array.isArray(m?.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
      const desc = String(m?.description || '');
      const disp = String(m?.displayName || '');
      return methods.includes('generateContent')
        && !/deprecated|shut\s*down|discontinued|no longer available/i.test(`${desc} ${disp}`);
    })
    .map(m => String(m.name || '').replace(/^models\//, ''))
    .filter(name => !excluded.has(name));

  const ranked = rankGeminiModels(usable);
  if (!ranked.length) ranked.push(DEFAULT_MODEL);

  // Race top 4 fastest candidates in parallel so the genuinely fastest model wins in ~1s
  const batch = ranked.slice(0, 4);
  onStatus?.(`Đang đo tốc độ ${batch.length} model...`);

  const errors = [];
  try {
    const winner = await Promise.any(
      batch.map(m => pingGeminiModel(cleanKey, m).catch(err => {
        errors.push({ model: m, err });
        throw err;
      }))
    );
    return winner;
  } catch (_) {
    const invalidErr = errors.find(e => isInvalidKeyError(e.err?.message));
    if (invalidErr) throw invalidErr.err;

    // Check if Google suggested a replacement model in any error message
    for (const item of errors) {
      const suggested = extractSuggestedModel(item.err?.message);
      if (suggested && !batch.includes(suggested) && !excluded.has(suggested)) {
        onStatus?.(`Đang thử ${suggested}...`);
        try {
          return await pingGeminiModel(cleanKey, suggested);
        } catch (err) {
          errors.push({ model: suggested, err });
        }
      }
    }

    // Fallback: try next 2 ranked models
    for (const fallback of ranked.slice(4, 6)) {
      onStatus?.(`Đang thử ${fallback}...`);
      try {
        return await pingGeminiModel(cleanKey, fallback);
      } catch (err) {
        errors.push({ model: fallback, err });
      }
    }

    throw errors[0]?.err || new Error('Không tìm thấy model Gemini phản hồi nhanh cho API Key này.');
  }
}

// v181: Dual-tier realtime routing — highest model for Conversation, fastest current-gen model for Grading
const FAST_GRADER_CACHE_KEY = 'dest_b1_gemini_fast_grader_v1';
const FAST_GRADER_TTL_MS = 6 * 60 * 60 * 1000;
let liveFastGraderModels = [];
let liveFastGraderSyncedAt = 0;

export function rankFastestCurrentGenModels(modelNames = []) {
  const usable = [...new Set(
    (modelNames || [])
      .map(n => String(n || '').replace(/^models\//, '').trim())
      .filter(n => /^gemini-/i.test(n) && !EXCLUDED_MODEL_RE.test(n) && !isInvalidPresetGeminiModel(n) && !/deprecated|legacy|tts|image|embedding|live/i.test(n))
  )];
  if (!usable.length) return [];

  const parsed = usable.map(id => {
    const lower = id.toLowerCase();
    const m = lower.match(/^gemini-(\d+(?:\.\d+)?)/);
    const ver = m ? parseFloat(m[1]) : 0;
    const isLite = /flash-lite/.test(lower);
    const isFlash = /flash/.test(lower) && !isLite;
    const isStable = !/preview|exp/.test(lower) && !/-\d{2,4}(?:-\d{2,4})?$/.test(lower);
    return { id, ver, isLite, isFlash, isStable };
  }).filter(x => x.ver >= 2.0);

  if (!parsed.length) return usable;
  // v218: Never let preview 3.x lock out stable 2.5-flash / 2.5-flash-lite
  parsed.sort((a, b) => {
    if (a.isStable !== b.isStable) return a.isStable ? -1 : 1;
    const speedA = a.isLite ? 3 : (a.isFlash ? 2 : 1);
    const speedB = b.isLite ? 3 : (b.isFlash ? 2 : 1);
    if (speedA !== speedB) return speedB - speedA;
    return b.ver - a.ver;
  });
  return parsed.map(x => x.id);
}

function loadCachedFastGraderModels() {
  try {
    const raw = localStorage.getItem(FAST_GRADER_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.models) && parsed.models.length && (Date.now() - (Number(parsed.ts) || 0) < FAST_GRADER_TTL_MS)) {
      liveFastGraderModels = parsed.models;
      liveFastGraderSyncedAt = Number(parsed.ts) || Date.now();
      return liveFastGraderModels;
    }
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
  return null;
}

export async function getFastestGraderModelCandidates(apiKey) {
  const key = String(apiKey || getSavedGeminiKey() || '').trim();
  if (!liveFastGraderModels.length) loadCachedFastGraderModels();
  if (key && (!liveFastGraderModels.length || Date.now() - liveFastGraderSyncedAt >= FAST_GRADER_TTL_MS)) {
    // v206: Refresh live model list in background so grading NEVER stalls waiting for /models!
    fetchRealtimeGeminiModels(key).then(res => {
      if (res?.live && Array.isArray(res.models) && res.models.length) {
        const rankedFast = rankFastestCurrentGenModels(res.models.map(m => m.id));
        if (rankedFast.length) {
          liveFastGraderModels = rankedFast;
          liveFastGraderSyncedAt = Date.now();
          try {
            localStorage.setItem(FAST_GRADER_CACHE_KEY, JSON.stringify({ ts: liveFastGraderSyncedAt, models: rankedFast }));
          } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
        }
      }
    }).catch(() => {});
  }
  const saved = getSavedGeminiModel() || DEFAULT_GEMINI_MODEL;
  return [...new Set([...liveFastGraderModels, 'gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash', saved])].filter(Boolean).slice(0, 5);
}


// ============================================================================
// v209: SMART QUOTA-AWARE AI ROUTER (1-2 HOUR STABLE STUDYING, ZERO QUOTA BURN)
// ============================================================================
const AI_HEALTH_STORAGE_KEY = 'hino_ai_model_health_v1';
const AI_VOCAB_CACHE_KEY = 'hino_ai_vocab_cache_v1';
const modelHealthMap = new Map(); // modelId -> { cooldownUntil, hits, reason }

function loadModelHealth() {
  try {
    const raw = sessionStorage.getItem(AI_HEALTH_STORAGE_KEY);
    if (!raw) return;
    const obj = JSON.parse(raw);
    const now = Date.now();
    for (const [m, info] of Object.entries(obj || {})) {
      if (info && Number(info.cooldownUntil) > now) {
        modelHealthMap.set(m, info);
      }
    }
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
}
function saveModelHealth() {
  try {
    const now = Date.now();
    const out = {};
    for (const [m, info] of modelHealthMap.entries()) {
      if (info && Number(info.cooldownUntil) > now) out[m] = info;
    }
    sessionStorage.setItem(AI_HEALTH_STORAGE_KEY, JSON.stringify(out));
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
}
loadModelHealth();

function isModelHealthy(modelId) {
  const info = modelHealthMap.get(modelId);
  if (!info) return true;
  if (Date.now() >= Number(info.cooldownUntil || 0)) {
    modelHealthMap.delete(modelId);
    return true;
  }
  return false;
}

function recordModelFailure(modelId, errMsg = '') {
  if (!modelId) return;
  const msg = String(errMsg || '');
  const prev = modelHealthMap.get(modelId) || { cooldownUntil: 0, hits: 0, reason: '' };
  const hits = (prev.hits || 0) + 1;
  let cooldownMs = 0;
  if (/404|not found|deprecated|no longer available|not supported/i.test(msg)) {
    cooldownMs = 24 * 60 * 60 * 1000; // Skip dead model for this session
  } else if (/429|quota|RESOURCE_EXHAUSTED|rate.?limit|exceeded/i.test(msg)) {
    // Progressive cooldown: 65s -> 5m -> 15m so RPM resets cleanly while healthy models take over
    cooldownMs = hits === 1 ? 65000 : hits === 2 ? 300000 : 900000;
  } else if (/503|overloaded|high demand|busy|unavailable|500|502|504|timeout|Hết thời gian/i.test(msg)) {
    cooldownMs = hits === 1 ? 30000 : 90000;
  }
  if (cooldownMs > 0) {
    modelHealthMap.set(modelId, { cooldownUntil: Date.now() + cooldownMs, hits, reason: msg.slice(0, 80) });
    saveModelHealth();
  }
}

function recordModelSuccess(modelId) {
  if (modelId && modelHealthMap.has(modelId)) {
    modelHealthMap.delete(modelId);
    saveModelHealth();
  }
}

export function resetAiModelHealth() {
  modelHealthMap.clear();
  try { sessionStorage.removeItem(AI_HEALTH_STORAGE_KEY); } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
}

// ============================================================================
// v219: 3-HOUR QUOTA-BUDGETED TIERED AI MODEL PRIORITY ROUTER
// - light    (Vocab EN->VI, VI->EN, Tips, Short Translation): flash-lite -> 2.0-flash -> 2.5-flash
// - balanced (Conversation Opening, Situation Turn):          flash-lite -> 2.5-flash -> 2.0-flash
// - deep     (Detailed Coach Feedback, Evaluation, Live Exam): 2.5-flash -> 2.5-pro -> 2.0-flash -> flash-lite
// Protects 2.5-flash / 2.5-pro quota for high-value tasks while rotating across 3 separate Free Tier buckets.
// ============================================================================
export const AI_TASK_PRIORITY_MATRIX = {
  light:    ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash'],
  balanced: ['gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.8-flash'],
  deep:     ['gemini-3.8-flash', 'gemini-4-carbon', 'gemini-4-neon', 'gemini-3.6-flash', 'gemini-3.5-flash-lite']
};

// v221: Self-updating live 3-tier matrix synced from Google /v1beta/models every 6 hours (or immediately on 404)
const LIVE_TIER_CACHE_KEY = 'hino_live_ai_tier_matrix_v1';
const LIVE_TIER_TTL_MS = 6 * 60 * 60 * 1000;
let liveTierMatrix = { light: [], balanced: [], deep: [] };
let liveTierSyncedAt = 0;
let liveTierSyncInflight = null;

function parseModelMeta(id) {
  const lower = String(id || '').trim().toLowerCase();
  const verMatch = lower.match(/^gemini-(\d+(?:\.\d+)?)/);
  let ver = verMatch ? parseFloat(verMatch[1]) : 0;
  if (!ver && lower === 'gemini-helium') ver = 4.1;
  const isPreview = /preview|exp/.test(lower);
  const isDated = /-\d{2,4}(?:-\d{2,4})?$/.test(lower);
  const isStable = !isPreview && !isDated;
  const isLite = /flash-lite/.test(lower);
  const isFlash = /flash/.test(lower) && !isLite;
  const isHeavy = /pro|carbon|neon|hydrogen|helium/.test(lower) && !isFlash && !isLite;
  return { id, lower, ver, isStable, isLite, isFlash, isHeavy };
}

export function classifyLiveModelsIntoTiers(modelIds = []) {
  const cleaned = [...new Set(
    (modelIds || [])
      .map(n => String(n || '').replace(/^models\//, '').trim())
      .filter(n => /^gemini-/i.test(n) && !EXCLUDED_MODEL_RE.test(n) && !isInvalidPresetGeminiModel(n))
  )];
  const parsed = cleaned.map(parseModelMeta).filter(x => x.ver >= 2.0);
  if (!parsed.length) return { light: [], balanced: [], deep: [] };

  // Tier 1 (light): Stable GA first -> flash-lite > flash -> highest version (exclude heavy pro/4-series from head)
  const lightPool = parsed.filter(x => !x.isHeavy).sort((a, b) => {
    if (a.isStable !== b.isStable) return a.isStable ? -1 : 1;
    const roleA = a.isLite ? 3 : (a.isFlash ? 2 : 1);
    const roleB = b.isLite ? 3 : (b.isFlash ? 2 : 1);
    if (roleA !== roleB) return roleB - roleA;
    return b.ver - a.ver;
  });

  // Tier 2 (balanced): Stable GA first -> flash > flash-lite > heavy -> highest version
  const balancedPool = [...parsed].sort((a, b) => {
    if (a.isStable !== b.isStable) return a.isStable ? -1 : 1;
    const roleA = a.isFlash ? 3 : (a.isLite ? 2 : 1);
    const roleB = b.isFlash ? 3 : (b.isLite ? 2 : 1);
    if (roleA !== roleB) return roleB - roleA;
    return b.ver - a.ver;
  });

  // Tier 3 (deep): Stable GA first -> highest version overall -> flagship flash/heavy > lite
  const deepPool = [...parsed].sort((a, b) => {
    if (a.isStable !== b.isStable) return a.isStable ? -1 : 1;
    if (Math.abs(b.ver - a.ver) >= 0.05) return b.ver - a.ver;
    const roleA = a.isFlash ? 3 : (a.isHeavy ? 2 : 1);
    const roleB = b.isFlash ? 3 : (b.isHeavy ? 2 : 1);
    return roleB - roleA;
  });

  return {
    light: lightPool.map(x => x.id).slice(0, 6),
    balanced: balancedPool.map(x => x.id).slice(0, 6),
    deep: deepPool.map(x => x.id).slice(0, 6)
  };
}

function updateLiveTierMatrixFromModels(modelIds = []) {
  const next = classifyLiveModelsIntoTiers(modelIds);
  if (next.light.length || next.balanced.length || next.deep.length) {
    liveTierMatrix = next;
    liveTierSyncedAt = Date.now();
    try {
      localStorage.setItem(LIVE_TIER_CACHE_KEY, JSON.stringify({ ts: liveTierSyncedAt, matrix: next }));
    } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
  }
}

function loadCachedLiveTierMatrix() {
  try {
    const raw = localStorage.getItem(LIVE_TIER_CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (parsed?.matrix && (Date.now() - (Number(parsed.ts) || 0) < LIVE_TIER_TTL_MS)) {
      liveTierMatrix = {
        light: Array.isArray(parsed.matrix.light) ? parsed.matrix.light : [],
        balanced: Array.isArray(parsed.matrix.balanced) ? parsed.matrix.balanced : [],
        deep: Array.isArray(parsed.matrix.deep) ? parsed.matrix.deep : []
      };
      liveTierSyncedAt = Number(parsed.ts) || Date.now();
      return true;
    }
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
  return false;
}

function evictDeadModelFromLiveMatrix(deadModelId) {
  if (!deadModelId) return;
  let changed = false;
  for (const k of ['light', 'balanced', 'deep']) {
    const before = liveTierMatrix[k]?.length || 0;
    liveTierMatrix[k] = (liveTierMatrix[k] || []).filter(m => m !== deadModelId);
    if (liveTierMatrix[k].length !== before) changed = true;
  }
  if (changed) {
    try {
      localStorage.setItem(LIVE_TIER_CACHE_KEY, JSON.stringify({ ts: liveTierSyncedAt || Date.now(), matrix: liveTierMatrix }));
    } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
  }
}

export function syncLiveAiTierMatrix(apiKey = null, { force = false } = {}) {
  const key = String(apiKey || getSavedGeminiKey() || '').trim();
  if (!key) return Promise.resolve(liveTierMatrix);
  if (!force && !liveTierSyncedAt) loadCachedLiveTierMatrix();
  const isFresh = liveTierSyncedAt > 0 && (Date.now() - liveTierSyncedAt < LIVE_TIER_TTL_MS);
  if (!force && isFresh && (liveTierMatrix.light.length || liveTierMatrix.deep.length)) {
    return Promise.resolve(liveTierMatrix);
  }
  if (liveTierSyncInflight && !force) return liveTierSyncInflight;
  liveTierSyncInflight = fetchRealtimeGeminiModels(key)
    .then(() => liveTierMatrix)
    .catch(err => { globalThis.__hinoDiag?.('ai-coach:tierSync', err); return liveTierMatrix; })
    .finally(() => { liveTierSyncInflight = null; });
  return liveTierSyncInflight;
}

const aiSessionStats = { startedAt: Date.now(), calls: 0, cacheHits: 0, byTier: { light: 0, balanced: 0, deep: 0 }, byModel: {} };
const inflightGeminiCalls = new Map();
let lastGeminiDispatchAt = 0;
const MIN_REQUEST_GAP_MS = 850; // Soft RPM pacer prevents burst 429s over 3h+ sessions

export function getAiSessionStats() {
  return {
    ...aiSessionStats,
    uptimeMin: Math.round((Date.now() - aiSessionStats.startedAt) / 60000),
    byTier: { ...aiSessionStats.byTier },
    byModel: { ...aiSessionStats.byModel },
    liveTierMatrix: { ...liveTierMatrix }
  };
}

async function paceGeminiRequest() {
  const now = Date.now();
  const wait = MIN_REQUEST_GAP_MS - (now - lastGeminiDispatchAt);
  if (wait > 0 && wait <= MIN_REQUEST_GAP_MS) {
    await new Promise(r => setTimeout(r, wait));
  }
  lastGeminiDispatchAt = Date.now();
}

function buildSmartModelPool(preferredModel, fallbackModels = [], { fastLane = false, taskTier = '', apiKey = '' } = {}) {
  if (!liveFastGraderModels.length) loadCachedFastGraderModels();
  if (!liveTierSyncedAt) loadCachedLiveTierMatrix();
  // Silently refresh live model tiers in background every 6h without blocking this request
  if (apiKey || getSavedGeminiKey()) {
    syncLiveAiTierMatrix(apiKey || getSavedGeminiKey(), { force: false }).catch(() => {});
  }
  const saved = getSavedGeminiModel() || DEFAULT_GEMINI_MODEL;
  const tier = taskTier || (fastLane ? 'light' : 'deep');
  // v221: LIVE auto-discovered GA models from Google API ALWAYS go FIRST, static presets are backup only!
  const liveOrder = (liveTierMatrix[tier] || []).filter(m => m && !isInvalidPresetGeminiModel(m));
  const staticOrder = AI_TASK_PRIORITY_MATRIX[tier] || AI_TASK_PRIORITY_MATRIX.balanced;

  let baseOrder;
  if (tier === 'light') {
    baseOrder = [preferredModel, ...liveOrder, ...staticOrder, ...fallbackModels];
  } else if (tier === 'balanced') {
    baseOrder = [preferredModel, ...liveOrder, ...staticOrder, saved, ...fallbackModels];
  } else {
    baseOrder = [preferredModel, ...liveOrder, saved, ...staticOrder, ...fallbackModels];
  }

  const unique = [...new Set(baseOrder.filter(m => m && !isInvalidPresetGeminiModel(m)))];
  const healthy = unique.filter(isModelHealthy);
  if (healthy.length) return healthy.slice(0, 6);
  unique.sort((a, b) => (modelHealthMap.get(a)?.cooldownUntil || 0) - (modelHealthMap.get(b)?.cooldownUntil || 0));
  return unique.slice(0, 3);
}

function getCachedVocabAi(key) {
  try {
    const raw = localStorage.getItem(AI_VOCAB_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw);
    if (map && map[key]) { aiSessionStats.cacheHits++; return map[key]; }
    return null;
  } catch (_) { return null; }
}
function setCachedVocabAi(key, payload) {
  try {
    const raw = localStorage.getItem(AI_VOCAB_CACHE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[key] = payload;
    const keys = Object.keys(map);
    if (keys.length > 500) {
      for (const oldK of keys.slice(0, keys.length - 500)) delete map[oldK];
    }
    localStorage.setItem(AI_VOCAB_CACHE_KEY, JSON.stringify(map));
  } catch (_) { globalThis.__hinoDiag?.('ai-coach', _); }
}

async function callGeminiWithAutoFallback(promptText, apiKey, opts = {}) {
  const isFastLane = Boolean(opts.fastLane);
  const taskTier = opts.taskTier || (isFastLane ? 'light' : 'deep');
  const dedupKey = `${taskTier}::${String(promptText || '').slice(0, 180)}::${String(promptText || '').length}`;
  if (inflightGeminiCalls.has(dedupKey)) {
    return inflightGeminiCalls.get(dedupKey);
  }

  const runPromise = (async () => {
    const pool = buildSmartModelPool(opts.preferredModel, opts.fallbackModels, { fastLane: isFastLane, taskTier, apiKey });
    const tried = [];
    let lastErr = null;
    aiSessionStats.calls++;
    aiSessionStats.byTier[taskTier] = (aiSessionStats.byTier[taskTier] || 0) + 1;

    await paceGeminiRequest();

    // Smart 1-request-at-a-time rotation across 3 separate Free Tier model buckets (3h+ stable studying)
    for (let i = 0; i < pool.length; i++) {
      const model = pool[i];
      tried.push(model);
      try {
        const res = await callGeminiJson(promptText, apiKey, model, {
          ...opts,
          timeoutMs: isFastLane ? (opts.timeoutMs || 7500) : Math.max(opts.timeoutMs || 12000, 12000)
        });
        recordModelSuccess(model);
        aiSessionStats.byModel[model] = (aiSessionStats.byModel[model] || 0) + 1;
        return res;
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || '');
      if (isInvalidKeyError(msg)) throw err;
      recordModelFailure(model, msg);
      if (/404|not found|deprecated|no longer available/i.test(msg)) {
        evictDeadModelFromLiveMatrix(model);
        syncLiveAiTierMatrix(apiKey, { force: true }).catch(() => {});
      }
      if (!isRetryableModelError(msg) && !/abort|timeout/i.test(msg)) break;
    }
  }

  // v218: Last-resort live model discovery if all pooled models failed with retryable errors
  if (lastErr && isRetryableModelError(lastErr?.message)) {
    try {
      const nextModel = await resolveAndTestGeminiKey(apiKey, null, tried);
      if (nextModel && !tried.includes(nextModel)) {
        saveGeminiModel(nextModel);
        const res = await callGeminiJson(promptText, apiKey, nextModel, {
          ...opts,
          timeoutMs: Math.max(opts.timeoutMs || 12000, isFastLane ? 9500 : 14000)
        });
        recordModelSuccess(nextModel);
        return res;
      }
    } catch (fallbackErr) {
      lastErr = fallbackErr;
    }
  }

    const finalMsg = String(lastErr?.message || '');
    if (/429|quota|RESOURCE_EXHAUSTED|rate.?limit/i.test(finalMsg)) {
      throw new Error(`API Key đã chạm giới hạn lượt gọi miễn phí (HTTP 429) trên các model (${tried.slice(0, 3).join(', ')}). Chờ 1 phút hoặc đổi API Key khác trong ⚙️ Cài đặt.`);
    }
    throw lastErr || new Error('Không thể kết nối Gemini AI lúc này.');
  })();

  inflightGeminiCalls.set(dedupKey, runPromise);
  try {
    return await runPromise;
  } finally {
    inflightGeminiCalls.delete(dedupKey);
  }
}

export async function startGeminiConversation(lesson) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) throw new Error('Chưa nhập Gemini API Key.');

  const roleDesc = lesson.aiScenario?.role || (lesson.category === 'office'
    ? 'Friendly American colleague at an international office'
    : 'Friendly American native speaker in everyday life');

  const vocabPreview = (lesson.vocab || []).slice(0, 8).map(v => v.word).join(', ');

  const prompt = `You are a real, warm, natural American English conversation partner and coach.
Role: ${roleDesc}
Topic: "${lesson.title}" (${lesson.subtitle})
Target B1 vocabulary for this lesson: ${vocabPreview}

Start a realistic, warm American English conversation (Turn 1) with a Vietnamese learner at **solid B1 level** (NOT robotic A1, and NOT dense essay-style B2).
SPOKEN B1 PACING RULES:
- Keep "aiEn" natural, punchy, and easy to follow by ear: **1–2 short spoken sentences (~14–24 words total)**.
- Use real everyday American contractions and natural B1 phrases (e.g., "I've been coming here...", "live nearby", "grab a coffee") — avoid textbook/formal clauses ("Since you are here to...", em-dashes, or double-barreled A-or-B questions).
- Ask **ONE** clear, natural open-ended question.

Return ONLY valid JSON:
{
  "aiEn": "Your natural everyday spoken American B1 opening (1-2 short sentences, ~14-24 words)",
  "aiVi": "Bản dịch tiếng Việt tự nhiên của câu mở đầu",
  "hint": "Gợi ý ngắn bằng tiếng Việt + 1 cụm từ tiếng Anh B1 tự nhiên để học viên dễ mở lời"
}`;

  return callGeminiWithAutoFallback(prompt, apiKey, { taskTier: 'balanced', timeoutMs: 9000, maxOutputTokens: 240, thinkingBudget: 0 });
}

export async function continueGeminiConversation({ lesson, history, userText, confidence, viaMic, turnNumber, maxTurns }) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) throw new Error('Chưa nhập Gemini API Key.');

  const roleDesc = lesson.aiScenario?.role || 'Friendly American English speaker & tutor';
  const vocabPreview = (lesson.vocab || []).map(v => `${v.word} (${v.meaning})`).join('; ');

  const lastAiMsg = [...history].reverse().find(m => m.role === 'ai')?.en || '';
  const transcriptLog = history
    .map(m => (m.role === 'ai' ? `AI: ${m.en}` : `Learner: ${m.text}`))
    .join('\n');

  const isFinalTurn = turnNumber >= maxTurns;

  const prompt = `You are a STRICT, HONEST, sharp American English (en-US) speaking coach and real conversation partner for a Vietnamese learner (A2–B1).
Role in conversation: ${roleDesc}
Topic: "${lesson.title}" — ${lesson.subtitle}
Lesson vocabulary bank: ${vocabPreview}

Conversation so far:
${transcriptLog}
EXACT last question/message YOU (AI) just asked the learner:
"${lastAiMsg}"

Learner's latest reply (Turn ${turnNumber}/${maxTurns}, ${viaMic ? `spoken via microphone, ASR clarity ${Math.round((confidence || 0.85) * 100)}%` : 'typed via keyboard — NOT spoken aloud'}):
"${userText}"

STRICT RULES (VIOLATION = FAILURE):
1. CHECK RELEVANCE FIRST! Compare the learner's reply directly against your EXACT last question ("${lastAiMsg}"):
   - If the learner answered OFF-TOPIC / LẠC ĐỀ (e.g., you asked if it's their first time and they replied with their age, or gave an unrelated/nonsense answer):
     * Call it out CLEARLY and DIRECTLY in Vietnamese! Do NOT flatter or pretend it's a good answer!
     * Give honest low scores (e.g. scoreVocab 2-4/10 if off-topic; do NOT give 7-9/10 for an irrelevant reply!).
     * In "good": ONLY mention what is genuinely true (e.g. if the sentence is grammatically valid, say "Câu ngắn đúng cấu trúc cơ bản, nhưng đang trả lời lạc đề so với câu hỏi vừa rồi.").
     * In "aiEn": React like a REAL human who noticed the off-topic reply (e.g., gently chuckle/acknowledge what they said, then naturally steer back to your actual question!).
2. ZERO PHONETICS HALLUCINATION & SMART "I" CHECK:
   - NEVER invent sounds or letters that do NOT exist in a word (e.g. NEVER say "twenty" has a "th" sound!).
   - ONLY mention capitalizing English pronoun "I" if the learner TYPED via keyboard AND actually wrote a standalone lowercase "i" (e.g. "i am", "i'm"). Do NOT bring up "I" capitalization if they spoke via mic or already capitalized "I".
   - Double-check every American English (en-US) IPA transcription and sound tip against real English spelling & pronunciation (e.g. twenty = /ˈtwɛn.ti/ or /ˈtwɛn.i/, years = /jɪrz/ ending in /z/).
   - ${viaMic
     ? `The learner SPOKE via mic (clarity ${Math.round((confidence || 0.85) * 100)}%). Coach them on 1-2 real American English sounds/stress/linking from words in their reply or the better version.`
     : 'The learner TYPED (did NOT use mic). Explicitly remind them they typed so you could not hear their real voice yet, give scorePron honestly as a baseline (or max 5-6 if typed), and give 1-2 ACCURATE en-US pronunciation tips for words they should practice aloud via Shadowing.'}
3. STRICT SPEAKER PERSPECTIVE FOR "betterVersion":
   - "betterVersion" MUST ONLY be what the LEARNER ("I / My...") should say to answer your last question ("${lastAiMsg}") naturally in everyday spoken American B1 English (1–2 crisp sentences, ~10–20 words, ready for Shadowing — natural B1, not overly formal or long).
   - NEVER include the AI's reaction (like "Oh, 20! That's a great age!") inside "betterVersion"!
4. HONEST SCORES (1–10):
   - Reflect real quality & relevance. Off-topic or very short/broken replies MUST score low (2–5). Only genuinely relevant, natural B1 answers score 8–10.
5. CONVERSATION REPLY ("aiEn") — REAL EVERYDAY SPOKEN B1 (NOT ROBOTIC A1, NOT DENSE B2):
   - Keep "aiEn" sounding like how real Americans actually speak out loud: **1–2 crisp sentences (~15–26 words total)**.
   - Use natural B1 grammar & everyday collocations (e.g., Present Perfect, phrasal verbs, contractions like "I've been...", "live nearby", "pretty good") — do NOT dumb it down to choppy A1, and do NOT pack long multi-clause/formal sentences ("Since you're here to..., do you X or did you Y?") into one turn!
   - ${isFinalTurn
     ? 'Wrap up warmly and naturally in spoken American B1 (1-2 short sentences, ~15-24 words) reacting directly to what the learner actually said, and write a specific Vietnamese "sessionSummary".'
     : 'React GENUINELY like a real American speaker to what the learner actually said (1 short sentence) and ask ONE clear, natural follow-up question (~15-26 words total).'}

Return ONLY a valid JSON object (no markdown fences, no extra text):
{
  "good": "Nhận xét thẳng thắn điểm làm được (nếu lạc đề phải nói rõ ngay, không khen sáo rỗng)",
  "pronunciation": "Nhận xét phát âm Anh-Mỹ chuẩn xác 100%, không bịa âm",
  "vocabulary": "Đánh giá từ vựng + độ sát câu hỏi, gợi ý từ/cụm Anh-Mỹ đúng ngữ cảnh",
  "grammar": "Phân tích ngữ pháp & độ tự nhiên của câu trả lời bằng tiếng Việt",
  "betterVersion": "Câu mẫu NGƯỜI HỌC nên nói để trả lời đúng câu hỏi của AI (chỉ góc nhìn người học, 1-2 câu Anh-Mỹ tự nhiên)",
  "scorePron": 5,
  "scoreVocab": 5,
  "scoreGrammar": 5,
  "aiEn": "Phản hồi thật bằng tiếng Anh-Mỹ của AI với tư cách người đối thoại",
  "aiVi": "Bản dịch tiếng Việt tự nhiên của câu aiEn",
  "hint": "${isFinalTurn ? '' : 'Gợi ý ngắn bằng tiếng Việt + 1 cụm tiếng Anh để trả lời lượt tiếp theo'}",
  "sessionSummary": "${isFinalTurn ? 'Tổng kết chân thực cả phiên hội thoại: điểm mạnh nhất + 2 lỗi cần sửa nhất bằng tiếng Việt' : ''}"
}`;

  return callGeminiWithAutoFallback(prompt, apiKey, { taskTier: 'deep', timeoutMs: 20000, maxOutputTokens: 760, thinkingBudget: 256 });
}

const COMMON_COLLOCATION_HINTS = [
  [/\bdepend\b/i, 'depend ON sb/sth (phụ thuộc vào) · Luôn đi với giới từ ON.'],
  [/\binterested\b/i, 'interested IN sth/doing sth (quan tâm tới) · Không dùng "of" hay "about".'],
  [/\bafraid\b|\bscared\b|\bfrightened\b/i, 'afraid / scared OF sth/doing sth (sợ cái gì) · Đi với OF.'],
  [/\bgood\b|\bbad\b|\bbrilliant\b|\bterrible\b/i, 'good / bad AT sth/doing sth (giỏi/dở về) · Nhớ giới từ AT.'],
  [/\bfond\b|\bkeen\b/i, 'fond OF sth · keen ON sth/doing sth (rất thích làm gì).'],
  [/\blook forward\b/i, 'look forward TO + V-ing / N (mong đợi) · Lưu ý sau TO là V-ing!'],
  [/\bapologize\b|\bapologise\b/i, 'apologize TO sb FOR sth/doing sth (xin lỗi ai vì việc gì).'],
  [/\bsucceed\b/i, 'succeed IN doing sth (thành công trong việc gì) · Dùng giới từ IN.'],
  [/\binsist\b/i, 'insist ON doing sth (khăng khăng làm gì) · Luôn đi với ON.'],
  [/\baccuse\b/i, 'accuse sb OF doing sth (buộc tội ai làm gì) · Nhớ cặp accuse + OF.'],
  [/\bprevent\b|\bstop\b/i, 'prevent/stop sb FROM doing sth (ngăn ai làm gì) · Đi với FROM + V-ing.'],
  [/\bconsist\b/i, 'consist OF sth (bao gồm) · Không chia bị động, luôn đi với OF.'],
  [/\bresponsible\b/i, 'responsible FOR sth/doing sth (chịu trách nhiệm về) · Đi với FOR.'],
  [/\bproud\b/i, 'proud OF sb/sth (tự hào về) · Luôn đi với OF.'],
  [/\bfamous\b/i, 'famous FOR sth (nổi tiếng về điều gì) · Đi với FOR.'],
  [/\bsimilar\b/i, 'similar TO sth (tương tự với) · Luôn dùng TO, không dùng with.'],
  [/\bdifferent\b/i, 'different FROM sth (khác với) · Chuẩn học thuật dùng FROM.'],
  [/\bapply\b/i, 'apply FOR a job (nộp đơn xin việc) · apply TO a company (nộp vào công ty).'],
  [/\bafford\b/i, 'can/could afford TO do sth (đủ khả năng chi trả để làm gì).'],
  [/\bmanage\b/i, 'manage TO do sth (xoay xở làm được) · Sau manage luôn là TO-V.'],
  [/\bavoid\b|\benjoy\b|\bsuggest\b|\bmind\b/i, 'Luôn cộng V-ing phía sau (avoid / enjoy / suggest / mind + V-ing).'],
  [/\bdecide\b|\bpromise\b|\brefuse\b|\bhope\b|\bexpect\b/i, 'Luôn cộng TO-V phía sau (decide / promise / refuse / hope + to V).']
];

function buildOfflineTipFallback(word) {
  const clean = String(word || '').trim();
  for (const [re, hint] of COMMON_COLLOCATION_HINTS) {
    if (re.test(clean)) return hint;
  }
  return '';
}

const VALID_POS_CODES = new Set(['n', 'v', 'adj', 'adv', 'phr v', 'phr', 'prep', 'conj', 'idiom']);

const REVIEWED_VOCAB = {
  endless: [{
    pos: 'adj', ipa: '/ˈɛndləs/', meaning: 'Vô tận, không có vẻ sẽ kết thúc',
    example: 'The meeting seemed endless.', exampleVi: 'Cuộc họp tưởng chừng kéo dài mãi.',
    tip: 'endless meetings = họp mãi. endless possibilities = vô số khả năng.'
  }],
  paper: [
    { pos: 'n', ipa: '/ˈpeɪpər/', meaning: 'Giấy. Tùy ngữ cảnh: báo, bài nghiên cứu.', example: 'Write your name on a piece of paper.', exampleVi: 'Viết tên bạn lên một tờ giấy.', tip: 'a piece of paper = một tờ giấy. the morning paper = báo buổi sáng. a research paper = bài nghiên cứu.' },
    { pos: 'v', ipa: '/ˈpeɪpər/', meaning: 'Dán giấy lên tường', example: 'We plan to paper the bedroom walls.', exampleVi: 'Chúng tôi định dán giấy lên tường phòng ngủ.', tip: 'paper the walls = dán giấy lên tường.' }
  ],
  bank: [
    { pos: 'n', ipa: '/bæŋk/', meaning: 'Ngân hàng', example: 'I need to go to the bank.', exampleVi: 'Tôi cần đến ngân hàng.', tip: 'open a bank account = mở tài khoản ngân hàng.' },
    { pos: 'n', ipa: '/bæŋk/', meaning: 'Bờ sông', example: 'We sat on the bank of the river.', exampleVi: 'Chúng tôi ngồi bên bờ sông.', tip: 'on the bank of a river = ở bên bờ sông.' }
  ]
};

const MULTI_POS_OFFLINE = {
  run: [{ pos: 'v', note: 'chạy, vận hành' }, { pos: 'n', note: 'lượt chạy bộ' }],
  book: [{ pos: 'n', note: 'quyển sách' }, { pos: 'v', note: 'đặt vé/phòng' }],
  work: [{ pos: 'v', note: 'làm việc' }, { pos: 'n', note: 'công việc, tác phẩm' }],
  play: [{ pos: 'v', note: 'chơi, đóng vai' }, { pos: 'n', note: 'vở kịch' }],
  watch: [{ pos: 'v', note: 'xem, theo dõi' }, { pos: 'n', note: 'đồng hồ đeo tay' }],
  fast: [{ pos: 'adj', note: 'nhanh' }, { pos: 'adv', note: 'một cách nhanh chóng' }, { pos: 'v', note: 'nhịn ăn' }],
  hard: [{ pos: 'adj', note: 'cứng, khó' }, { pos: 'adv', note: 'chăm chỉ, mạnh' }],
  light: [{ pos: 'n', note: 'ánh sáng, đèn' }, { pos: 'adj', note: 'nhẹ, nhạt' }, { pos: 'v', note: 'thắp sáng' }],
  plan: [{ pos: 'n', note: 'kế hoạch' }, { pos: 'v', note: 'lên kế hoạch' }],
  change: [{ pos: 'v', note: 'thay đổi' }, { pos: 'n', note: 'sự thay đổi, tiền lẻ' }],
  study: [{ pos: 'v', note: 'học, nghiên cứu' }, { pos: 'n', note: 'nghiên cứu, phòng học' }],
  help: [{ pos: 'v', note: 'giúp đỡ' }, { pos: 'n', note: 'sự giúp đỡ' }],
  call: [{ pos: 'v', note: 'gọi điện, gọi tên' }, { pos: 'n', note: 'cuộc gọi' }],
  check: [{ pos: 'v', note: 'kiểm tra' }, { pos: 'n', note: 'hóa đơn, séc' }],
  record: [{ pos: 'n', note: 'kỷ lục, bản ghi' }, { pos: 'v', note: 'ghi âm, ghi chép' }],
  present: [{ pos: 'n', note: 'món quà, hiện tại' }, { pos: 'v', note: 'trình bày' }, { pos: 'adj', note: 'có mặt' }],
  email: [{ pos: 'n', note: 'thư điện tử' }, { pos: 'v', note: 'gửi email' }],
  order: [{ pos: 'v', note: 'đặt hàng, ra lệnh' }, { pos: 'n', note: 'đơn hàng, thứ tự' }],
  answer: [{ pos: 'v', note: 'trả lời' }, { pos: 'n', note: 'câu trả lời' }],
  visit: [{ pos: 'v', note: 'ghé thăm' }, { pos: 'n', note: 'chuyến thăm' }],
  trip: [{ pos: 'n', note: 'chuyến đi' }, { pos: 'v', note: 'vấp ngã' }]
};

function normalizePosCode(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (VALID_POS_CODES.has(s)) return s;
  if (/phrasal|phr\s*v/.test(s)) return 'phr v';
  if (/noun|^n\b/.test(s)) return 'n';
  if (/verb|^v\b/.test(s)) return 'v';
  if (/adj/.test(s)) return 'adj';
  if (/adv/.test(s)) return 'adv';
  if (/prep/.test(s)) return 'prep';
  if (/conj/.test(s)) return 'conj';
  if (/idiom/.test(s)) return 'idiom';
  return 'phr';
}

function buildOfflinePosFallback(word) {
  const clean = String(word || '').trim().toLowerCase();
  if (MULTI_POS_OFFLINE[clean]) return MULTI_POS_OFFLINE[clean];
  if (/\s+(up|out|off|in|on|away|down|over|back|through|after|into|for|with)\b/i.test(clean)) {
    return [{ pos: 'phr v', note: 'cụm động từ' }];
  }
  if (clean.includes(' ')) return [{ pos: 'phr', note: 'cụm từ' }];
  if (/ly$/i.test(clean) && clean.length > 4) return [{ pos: 'adv', note: 'trạng từ' }];
  if (/tion$|sion$|ment$|ness$|ity$|ship$|ance$|ence$/i.test(clean)) return [{ pos: 'n', note: 'danh từ' }];
  if (/ous$|ful$|less$|able$|ible$|ive$|al$|ic$/i.test(clean)) return [{ pos: 'adj', note: 'tính từ' }];
  return [{ pos: 'v', note: 'động từ' }, { pos: 'n', note: 'danh từ' }];
}

function buildOfflineExampleFallback(word) {
  const clean = String(word || '').trim();
  return `I try to use "${clean}" naturally when I speak English every day.`;
}

function buildOfflineSensesFallback(word, fallbackPos) {
  const cleanWord = String(word || '').trim();
  return (fallbackPos || []).map(item => ({
    pos: item.pos,
    ipa: '',
    meaning: item.note || '',
    example: buildOfflineExampleFallback(cleanWord),
    exampleVi: `Tôi cố gắng dùng từ "${cleanWord}" (${item.pos}) một cách tự nhiên khi nói tiếng Anh.`,
    tip: buildOfflineTipFallback(cleanWord)
  }));
}

function buildVocabSuggestion(word, senses, source, targetPos) {
  const targetIndex = targetPos ? senses.findIndex(sense => sense.pos === targetPos) : -1;
  if (targetIndex > 0) {
    senses = [senses[targetIndex], ...senses.slice(0, targetIndex), ...senses.slice(targetIndex + 1)];
  }
  const [primary] = senses;
  const posList = [...new Set(senses.map(sense => sense.pos))].map(pos => ({
    pos,
    note: senses.filter(sense => sense.pos === pos).map(sense => sense.meaning).join(' / ')
  }));
  return { ...primary, example: primary.example || '', posList, senses, source };
}

export async function suggestVocabMemoryTip(word, meaning = '', targetPos = '') {
  const cleanWord = String(word || '').trim();
  const cleanTargetPos = String(targetPos || '').trim().toLowerCase();
  if (!cleanWord) return { meaning: '', tip: '', ipa: '', example: '', exampleVi: '', posList: [], senses: [], source: 'none' };

  const wordKey = cleanWord.toLowerCase();
  if (Object.hasOwn(REVIEWED_VOCAB, wordKey)) {
    return buildVocabSuggestion(cleanWord, REVIEWED_VOCAB[wordKey], 'reviewed', cleanTargetPos);
  }

  const vocabCacheKey = `${wordKey}::${cleanTargetPos}`;
  const cachedAi = getCachedVocabAi(vocabCacheKey);
  if (cachedAi && Array.isArray(cachedAi.senses) && cachedAi.senses.length) {
    return buildVocabSuggestion(cleanWord, cachedAi.senses, 'gemini', cleanTargetPos);
  }

  const apiKey = getSavedGeminiKey();
  if (!apiKey) {
    const dictSenses = await fetchFreeDictionarySenses(cleanWord);
    if (dictSenses.length) {
      const out = buildVocabSuggestion(cleanWord, dictSenses, 'dict', cleanTargetPos);
      out.error = 'Chưa nhập Gemini API Key';
      return out;
    }
    return { meaning: '', tip: '', ipa: '', example: '', exampleVi: '', posList: [], senses: [], source: 'error', error: 'Chưa nhập Gemini API Key trong ⚙️ Cài đặt.' };
  }

  const targetPosInstruction = cleanTargetPos
    ? `\nƯU TIÊN: Người học đang chọn/tập trung vào loại từ "${cleanTargetPos}". Hãy đặt nghĩa của loại từ "${cleanTargetPos}" lên ĐẦU TIÊN trong mảng "senses" (và vẫn liệt kê các loại từ/nghĩa phổ biến khác ngay sau nếu từ có nhiều loại từ/nghĩa).`
    : '';

  const prompt = `Chọn các nghĩa cốt lõi, thông dụng ở trình độ A2–B2 của từ/cụm tiếng Anh: "${cleanWord}"${meaning ? ` (tham khảo: ${meaning} — chỉ để hiểu ngữ cảnh, vẫn phải viết lại nghĩa thật ngắn)` : ''}.${targetPosInstruction}
Quy tắc QUAN TRỌNG:
- Mặc định mỗi từ loại có đúng một thẻ. Tối đa 3 thẻ, ưu tiên các từ loại thường gặp rồi mới đến nghĩa thứ hai cùng từ loại.
- Gộp các cách dùng có thể giải thích bằng cùng một ý gốc: biến thể theo ngữ cảnh, ẩn dụ, vật liệu và sản phẩm gọi theo vật liệu. Đưa cách dùng phụ vào "tip". Ví dụ paper chỉ có một thẻ n (giấy, báo, bài nghiên cứu) và một thẻ v (dán giấy). Endless chỉ có một thẻ adj (kéo dài mãi, vô số).
- Chỉ lặp lại cùng từ loại khi nghĩa mới hoàn toàn độc lập với tất cả nghĩa đã liệt kê của loại đó, như bank (n) = ngân hàng và bờ sông. Nếu còn phân vân, gộp chung.
- Mỗi phần tử trong "senses" PHẢI có đủ 7 trường:
  1. "pos": CHỈ dùng 1 mã trong: "n", "v", "adj", "adv", "phr v", "phr", "prep", "conj", "idiom"
  2. "ipa": Phiên âm chuẩn Anh-Mỹ (en-US) đặt trong /.../ đúng theo loại từ đó (VD: "/rɪˈɡrɛt/").
  3. "meaning": NGHĨA TỪ ĐIỂN. Chỉ ghi từ/cụm tiếng Việt tương đương, như một mục trong từ điển Anh–Việt bỏ túi. Thường 1–3 từ, tối đa 6. TUYỆT ĐỐI KHÔNG giải thích, KHÔNG mô tả, KHÔNG viết thành câu, KHÔNG dấu chấm cuối. Nếu từ có nhiều nghĩa cùng loại từ thì chỉ chọn nghĩa phổ biến nhất.
     Đúng: flower (n) → "bông hoa"; flower (v) → "nở hoa"; regret (v) → "hối tiếc"; keep in touch → "giữ liên lạc"; overwhelmed (adj) → "choáng ngợp"; get on with → "hòa thuận với".
     Sai: "Bộ phận của cây có màu sắc, thường có hương thơm", "Phát triển, nở rộ hoặc đạt đến giai đoạn tốt nhất".
  4. "example": 1 câu ví dụ tiếng Anh-Mỹ tự nhiên, trình độ B1 sử dụng đúng "${cleanWord}" theo đúng loại từ/nghĩa đó (luôn viết HOA đại từ "I").
  5. "exampleVi": Bản dịch tiếng Việt tự nhiên, sát nghĩa của chính câu "example" đó.
  6. "tip": ĐỂ TRỐNG "" nếu từ thông thường, dễ hiểu. CHỈ điền mẹo nhớ ngắn gọn (6–16 từ tiếng Việt) khi từ thực sự quan trọng/khó nhớ, có giới từ bắt buộc (vd: depend ON, apply FOR, + V-ing/+ to V) hoặc dễ nhầm nghĩa. TUYỆT ĐỐI KHÔNG viết câu chung chung kiểu "Ghi nhớ từ bằng cách ghép vào 1 câu".
  7. "unrelated": boolean, true chỉ cho nghĩa bổ sung cùng từ loại vượt qua quy tắc nghĩa hoàn toàn độc lập ở trên. Dùng false cho thẻ đầu tiên của mỗi từ loại.

Trả về ONLY valid JSON (không markdown):
{"senses":[{"pos":"v","ipa":"/.../","meaning":"bông hoa","example":"...","exampleVi":"...","tip":"...","unrelated":false}]}`;

  let aiError = '';
  try {
    const res = await callGeminiWithAutoFallback(prompt, apiKey, {
      taskTier: 'light',
      fastLane: true,
      timeoutMs: 9500,
      maxOutputTokens: 1200,
      thinkingBudget: 0
    });
    const rawSenses = Array.isArray(res?.senses) ? res.senses : [];
    const seenSig = new Set();
    const seenPos = new Set();
    const senses = rawSenses
      .map(s => ({
        pos: normalizePosCode(s?.pos),
        ipa: String(s?.ipa || '').trim(),
        meaning: String(s?.meaning || '').trim().replace(/[.。]+$/, ''),
        example: String(s?.example || '').trim(),
        exampleVi: String(s?.exampleVi || '').trim(),
        tip: (/ghép vào 1 câu|bằng cách đặt câu/i.test(String(s?.tip || '')) ? '' : String(s?.tip || '').trim()) || buildOfflineTipFallback(cleanWord),
        unrelated: s?.unrelated === true
      }))
      .filter(s => {
        if (!s.meaning) return false;
        const sig = `${s.pos}::${s.meaning.normalize('NFC').toLowerCase().replace(/[\p{P}\s]+/gu, ' ').trim()}`;
        if (seenSig.has(sig) || (seenPos.has(s.pos) && !s.unrelated)) return false;
        seenSig.add(sig);
        seenPos.add(s.pos);
        return true;
      })
      .slice(0, 3);

    if (senses.length) {
      setCachedVocabAi(vocabCacheKey, { senses, ts: Date.now() });
      return buildVocabSuggestion(cleanWord, senses, 'gemini', cleanTargetPos);
    }
    aiError = 'AI trả về rỗng';
  } catch (err) {
    aiError = String(err?.message || 'Lỗi kết nối Gemini').slice(0, 120);
  }

  // v139: Real free dictionary + translation fallback (NEVER fill fake "động từ / danh từ" placeholder!)
  const dictSenses = await fetchFreeDictionarySenses(cleanWord);
  if (dictSenses.length) {
    const out = buildVocabSuggestion(cleanWord, dictSenses, 'dict', cleanTargetPos);
    out.error = aiError;
    return out;
  }

  return {
    meaning: '',
    tip: '',
    ipa: '',
    example: '',
    exampleVi: '',
    posList: [],
    senses: [],
    source: 'error',
    error: aiError || 'Không thể kết nối AI hoặc từ điển.'
  };
}

async function translateViToEnFree(text) {
  const clean = String(text || '').trim();
  if (!clean) return '';
  try {
    const res = await fetchWithTimeout(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=en&dt=t&q=${encodeURIComponent(clean)}`,
      {},
      4500
    );
    if (!res.ok) return '';
    const data = await res.json();
    const translated = Array.isArray(data?.[0]) ? data[0].map(p => p?.[0] || '').join('').trim() : '';
    return translated.replace(/[.。]+$/, '').trim();
  } catch (_) {
    return '';
  }
}

export async function suggestEnglishFromVietnamese(viMeaning = '') {
  const cleanVi = String(viMeaning || '').trim();
  if (cleanVi.length < 2) {
    return { words: [], source: 'none' };
  }

  const normVi = cleanVi.normalize('NFC').toLowerCase().replace(/\s+/g, ' ');
  const cacheKey = `vi2en::${normVi}`;
  const cachedAi = getCachedVocabAi(cacheKey);
  if (cachedAi && Array.isArray(cachedAi.words) && cachedAi.words.length) {
    return { words: cachedAi.words, source: 'gemini' };
  }

  const apiKey = getSavedGeminiKey();
  if (!apiKey) {
    const enWord = await translateViToEnFree(cleanVi);
    if (enWord && enWord.toLowerCase() !== normVi) {
      const dictSenses = await fetchFreeDictionarySenses(enWord);
      const first = dictSenses[0] || {};
      return {
        words: [{
          word: enWord,
          pos: first.pos || (enWord.includes(' ') ? 'phr' : 'n'),
          ipa: first.ipa || '',
          meaning: cleanVi,
          example: first.example || '',
          exampleVi: first.exampleVi || '',
          tip: first.tip || ''
        }],
        source: 'dict',
        error: 'Chưa nhập Gemini API Key'
      };
    }
    return { words: [], source: 'error', error: 'Chưa nhập Gemini API Key trong ⚙️ Cài đặt.' };
  }

  const prompt = `Người học tiếng Anh (trình độ A2–B2) nhập nghĩa tiếng Việt: "${cleanVi}".
Hãy đề xuất từ/cụm từ tiếng Anh tương đương TỰ NHIÊN và THÔNG DỤNG NHẤT cho nghĩa tiếng Việt này.
Quy tắc QUAN TRỌNG:
- Nếu chỉ có 1 từ/cụm tiếng Anh phổ biến nhất, trả về 1 phần tử trong "words".
- Nếu nghĩa tiếng Việt này có 2 hoặc 3 từ/cụm tiếng Anh ĐỒNG NGHĨA phổ biến, hay dùng song song (ví dụ: "hàng chục" -> "dozens of" và "tens of"; "tuy nhiên" -> "however" và "nevertheless"; "bắt đầu" -> "start" và "begin"; "hủy bỏ" -> "cancel" và "call off"), hãy trả về 2–3 phần tử (tối đa 3) trong mảng "words", sắp xếp theo độ thông dụng giảm dần.
- Mỗi phần tử trong "words" PHẢI có đủ 7 trường:
  1. "word": Từ hoặc cụm từ tiếng Anh viết thường chuẩn (VD: "dozens of", "tens of", "regret", "call off").
  2. "pos": CHỈ dùng 1 mã trong: "n", "v", "adj", "adv", "phr v", "phr", "prep", "conj", "idiom".
  3. "ipa": Phiên âm chuẩn Anh-Mỹ (en-US) đặt trong /.../ (VD: "/ˈdʌz.ənz əv/").
  4. "meaning": Nghĩa tiếng Việt ngắn gọn khớp với "${cleanVi}" (1–6 từ, ghi sắc thái phân biệt ngắn nếu cần, không viết thành câu).
  5. "example": 1 câu ví dụ tiếng Anh-Mỹ tự nhiên, trình độ B1 sử dụng đúng "word" đó (luôn viết HOA đại từ "I").
  6. "exampleVi": Bản dịch tiếng Việt tự nhiên, sát nghĩa của chính câu "example" đó.
  7. "tip": Mẹo phân biệt sắc thái giữa các từ đồng nghĩa hoặc giới từ đi kèm (ngắn gọn 6–18 từ tiếng Việt; để trống "" nếu không cần).

Trả về ONLY valid JSON (không markdown):
{"words":[{"word":"dozens of","pos":"phr","ipa":"/ˈdʌz.ənz əv/","meaning":"hàng chục","example":"Dozens of people waited outside the theater.","exampleVi":"Hàng chục người đã đợi bên ngoài rạp hát.","tip":"Dùng trước danh từ đếm được số nhiều (dozens of + N số nhiều)."}]}`;

  let aiError = '';
  try {
    const res = await callGeminiWithAutoFallback(prompt, apiKey, {
      taskTier: 'light',
      fastLane: true,
      timeoutMs: 9500,
      maxOutputTokens: 1300,
      thinkingBudget: 0
    });
    const rawWords = Array.isArray(res?.words) ? res.words : [];
    const seenWord = new Set();
    const words = rawWords
      .map(w => ({
        word: String(w?.word || '').trim(),
        pos: normalizePosCode(w?.pos),
        ipa: String(w?.ipa || '').trim(),
        meaning: String(w?.meaning || cleanVi).trim().replace(/[.。]+$/, ''),
        example: String(w?.example || '').trim(),
        exampleVi: String(w?.exampleVi || '').trim(),
        tip: (/ghép vào 1 câu|bằng cách đặt câu/i.test(String(w?.tip || '')) ? '' : String(w?.tip || '').trim())
      }))
      .filter(w => {
        if (!w.word || w.word.length < 2) return false;
        const k = w.word.toLowerCase();
        if (seenWord.has(k)) return false;
        seenWord.add(k);
        return true;
      })
      .slice(0, 3);

    if (words.length) {
      setCachedVocabAi(cacheKey, { words, ts: Date.now() });
      return { words, source: 'gemini' };
    }
    aiError = 'AI trả về rỗng';
  } catch (err) {
    aiError = String(err?.message || 'Lỗi kết nối Gemini').slice(0, 120);
  }

  const enWord = await translateViToEnFree(cleanVi);
  if (enWord && enWord.toLowerCase() !== normVi) {
    const dictSenses = await fetchFreeDictionarySenses(enWord);
    const first = dictSenses[0] || {};
    return {
      words: [{
        word: enWord,
        pos: first.pos || (enWord.includes(' ') ? 'phr' : 'n'),
        ipa: first.ipa || '',
        meaning: cleanVi,
        example: first.example || '',
        exampleVi: first.exampleVi || '',
        tip: first.tip || ''
      }],
      source: 'dict',
      error: aiError
    };
  }

  return { words: [], source: 'error', error: aiError || 'Không thể kết nối AI hoặc từ điển.' };
}

async function translateEnToViFree(text) {
  const clean = String(text || '').trim();
  if (!clean) return '';
  try {
    const res = await fetchWithTimeout(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(clean)}`,
      {},
      4500
    );
    if (!res.ok) return '';
    const data = await res.json();
    const parts = Array.isArray(data?.[0]) ? data[0].map(p => p?.[0] || '').join('') : '';
    return String(parts || '').trim().replace(/[.。]+$/, '');
  } catch (_) {
    return '';
  }
}

async function fetchFreeDictionarySenses(word) {
  const clean = String(word || '').trim();
  if (!clean) return [];
  try {
    const [dictRes, directVi] = await Promise.all([
      fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean.toLowerCase())}`, {}, 4500).catch(() => null),
      translateEnToViFree(clean)
    ]);
    let ipa = '';
    const senses = [];
    if (dictRes && dictRes.ok) {
      const entries = await dictRes.json();
      const first = Array.isArray(entries) ? entries[0] : null;
      if (first) {
        const ph = (first.phonetics || []).find(p => p?.text)?.text || first.phonetic || '';
        ipa = String(ph || '').trim();
        const meanings = Array.isArray(first.meanings) ? first.meanings : [];
        const seenPos = new Set();
        for (const m of meanings) {
          const pos = normalizePosCode(m?.partOfSpeech);
          if (seenPos.has(pos)) continue;
          const defs = Array.isArray(m?.definitions) ? m.definitions : [];
          const bestDef = defs.find(d => d?.example) || defs[0];
          if (!bestDef) continue;
          seenPos.add(pos);
          const exEn = String(bestDef.example || '').trim();
          const meaningVi = senses.length === 0 && directVi
            ? directVi
            : (await translateEnToViFree(bestDef.definition || clean)) || directVi;
          if (!meaningVi) continue;
          const exVi = exEn ? await translateEnToViFree(exEn) : '';
          senses.push({
            pos,
            ipa,
            meaning: meaningVi,
            example: exEn,
            exampleVi: exVi,
            tip: buildOfflineTipFallback(clean)
          });
          if (senses.length >= 2) break;
        }
      }
    }
    if (!senses.length && directVi && directVi.toLowerCase() !== clean.toLowerCase()) {
      senses.push({
        pos: clean.includes(' ') ? 'phr' : 'n',
        ipa,
        meaning: directVi,
        example: '',
        exampleVi: '',
        tip: buildOfflineTipFallback(clean)
      });
    }
    return senses;
  } catch (_) {
    return [];
  }
}

export async function suggestAnotherVocabTip(word, meaning = '', previousTips = []) {
  const cleanWord = String(word || '').trim();
  if (!cleanWord) return { tip: '', source: 'none' };

  const prevList = (previousTips || []).map(t => String(t || '').trim()).filter(Boolean);
  const offlineAngles = [
    buildOfflineTipFallback(cleanWord),
    `Dùng "${cleanWord}" khi nói chuyện hằng ngày: thử đặt 1 câu về sinh hoạt hôm nay của bạn.`,
    `Hay gặp trong bài tập chia từ / điền chỗ trống B1 — chú ý loại từ & giới từ đi kèm "${cleanWord}".`,
    `Đọc to "${cleanWord}" 3 lần kèm nghĩa để tạo phản xạ nghe-nói tự nhiên.`
  ];
  const nextOffline = offlineAngles.find(t => !prevList.includes(t)) || offlineAngles[prevList.length % offlineAngles.length];

  const apiKey = getSavedGeminiKey();
  if (!apiKey) return { tip: nextOffline, source: 'offline' };

  const avoidBlock = prevList.length
    ? `\nKHÔNG lặp lại hoặc diễn đạt na ná các mẹo cũ này:\n${prevList.map((t, i) => `- ${i + 1}. ${t}`).join('\n')}`
    : '';

  const prompt = `Cho từ/cụm tiếng Anh: "${cleanWord}"${meaning ? ` (nghĩa: ${meaning})` : ''}.
Hãy đề xuất 1 MẸO NHỚ KHÁC MỚI HOÀN TOÀN (10–18 từ tiếng Việt, ngắn gọn, súc tích).
Chọn ĐÚNG 1 góc độ quan trọng nhất khác với trước:
- Cụm nói quen thuộc trong giao tiếp/sinh hoạt đời sống, HOẶC
- Bẫy bài tập / giới từ / phân biệt từ dễ nhầm hay ra thi nhất.${avoidBlock}

Trả về ONLY valid JSON (không markdown):
{"tip":"..."}`;

  try {
    const res = await callGeminiWithAutoFallback(prompt, apiKey, {
      taskTier: 'light',
      fastLane: true,
      timeoutMs: 6500,
      maxOutputTokens: 110,
      thinkingBudget: 0
    });
    const tip = String(res?.tip || '').trim();
    if (tip && !prevList.includes(tip)) return { tip, source: 'gemini' };
  } catch (__e) { globalThis.__hinoDiag?.('ai-coach', __e); }
  return { tip: nextOffline, source: 'offline' };
}

export async function continueSituationTurn({
  level = 'Dễ',
  openingCue = '',
  openingCueVi = '',
  history = [],
  userText = '',
  viaMic = false,
  turnNumber = 1,
  maxTurns = 6
}) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) throw new Error('Chưa nhập Gemini API Key.');

  const isFinalTurn = turnNumber >= maxTurns;
  const isEasy = level === 'Dễ';
  const transcriptLog = history
    .map(m => (m.role === 'partner' ? `Partner: ${m.en}` : `Learner: ${m.text}`))
    .join('\n');

  const prompt = `You are a real, natural American English conversation partner in a short everyday roleplay with a Vietnamese learner.
Scenario opening line: "${openingCue}" (${openingCueVi})
Difficulty: ${level} (${isEasy ? 'Keep your English very clear, friendly, simple everyday A2–B1, 1–2 short sentences (~10–18 words).' : 'Use natural everyday spoken B1 English, 1–2 crisp sentences (~12–22 words).'})

Conversation so far:
${transcriptLog}

Learner's latest reply on Turn ${turnNumber}/${maxTurns} (${viaMic ? 'spoken via mic' : 'typed'}):
"${userText}"

CRITICAL RULES:
1. REACT GENUINELY TO WHAT THE LEARNER ACTUALLY SAID!
   - Never ignore the learner's content or give a generic pre-scripted line that doesn't match their reply.
   - If the learner made a specific choice, preference, or suggestion (e.g., changing photo orientation, picking a drink, asking a question), respond directly to that exact detail!
   - If the learner said something very short, vague, or off-topic (e.g., just "hi" or unrelated text), react naturally like a real friendly person (briefly acknowledge it and gently steer the conversation back to the situation).
2. ${isFinalTurn
    ? `This is the FINAL turn (${turnNumber}/${maxTurns}). Give a warm, natural closing response reacting to the learner's last message to wrap up the conversation smoothly. Do NOT ask a new open question.`
    : `Keep the conversation moving naturally to Turn ${turnNumber + 1}/${maxTurns}: react briefly to what the learner said and give ONE clear, natural follow-up comment or question.`}
3. ${isFinalTurn
    ? 'Leave "nextHintEn" and "nextHintVi" as empty strings "".'
    : 'Provide "nextHintEn" (1 short, natural sample reply the LEARNER could say to answer your new "partnerEn", strictly from the learner perspective) and its natural Vietnamese translation "nextHintVi".'}

Return ONLY a valid JSON object (no markdown fences, no extra text):
{
  "partnerEn": "Your real, natural English reply reacting directly to the learner",
  "partnerVi": "Bản dịch tiếng Việt tự nhiên cho câu partnerEn",
  "nextHintEn": "${isFinalTurn ? '' : '1 câu tiếng Anh gợi ý ngắn gọn, tự nhiên để người học dễ trả lời lượt tiếp theo'}",
  "nextHintVi": "${isFinalTurn ? '' : 'Nghĩa tiếng Việt của câu gợi ý nextHintEn'}"
}`;

  return callGeminiWithAutoFallback(prompt, apiKey, {
    taskTier: 'balanced',
    timeoutMs: 16000,
    maxOutputTokens: 360,
    thinkingBudget: 0
  });
}

export async function evaluateSituationConversation({
  level = 'Dễ',
  openingCue = '',
  history = []
}) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) throw new Error('Chưa nhập Gemini API Key.');

  const transcriptLog = history
    .map(m => (m.role === 'partner'
      ? `Partner${m.turn ? ` (Turn ${m.turn})` : ' (Closing)'}: ${m.en}`
      : `Learner (Turn ${m.turn}, ${m.viaMic ? 'spoken' : 'typed'}): ${m.text}`))
    .join('\n');

  const prompt = `You are a sharp, honest, supportive American English (en-US) speaking coach evaluating a Vietnamese learner's full 6-turn situational conversation.
Difficulty: ${level}
Opening cue: "${openingCue}"

Full conversation transcript:
${transcriptLog}

EVALUATION RULES:
1. Be HONEST and SPECIFIC. Quote or refer directly to the learner's actual replies in the transcript.
2. If the learner gave very short, lazy, or off-topic replies (such as "hi", single words, or irrelevant answers), point them out directly in "weaknesses" and reflect that honestly in the scores (do NOT flatter with 8–9/10).
3. All feedback text ("summary", "strengths", "weaknesses", "reason", "nextTip") MUST be in clear, natural Vietnamese.
4. In "improvements", pick 2–4 concrete replies from the learner that can be improved (grammar, natural phrasing, relevance, or politeness). For each item:
   - "said": exact quote of what the learner said/typed,
   - "better": a natural, everyday American English sentence the learner could say instead (strictly learner's perspective),
   - "reason": concise Vietnamese explanation of why it's better.
5. Scores are integers from 1 to 10.

Return ONLY a valid JSON object (no markdown fences, no extra text):
{
  "overallScore": 7,
  "scoreRelevance": 7,
  "scoreVocab": 7,
  "scoreGrammar": 7,
  "summary": "Nhận xét tổng thể 2 câu súc tích, chân thực về toàn bộ cuộc hội thoại.",
  "strengths": ["Điểm mạnh cụ thể 1", "Điểm mạnh cụ thể 2"],
  "weaknesses": ["Điểm yếu / lỗi cụ thể 1", "Điểm yếu / lỗi cụ thể 2"],
  "improvements": [
    { "said": "Câu gốc người học", "better": "Câu tiếng Anh tự nhiên hơn", "reason": "Giải thích ngắn gọn bằng tiếng Việt" }
  ],
  "nextTip": "1 lời khuyên hành động cụ thể cho tình huống tiếp theo."
}`;

  return callGeminiWithAutoFallback(prompt, apiKey, {
    taskTier: 'deep',
    timeoutMs: 24000,
    maxOutputTokens: 1100,
    thinkingBudget: 256
  });
}

export async function generateLiveIeltsToeicExam({ vocabWords = [], count = 5 } = {}) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) {
    throw new Error('Chưa có Gemini API Key. Sếp hãy nhập Gemini API Key để AI tạo đề thi IELTS/TOEIC trực tiếp nhé!');
  }

  const now = new Date();
  const monthYear = `${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
  const sampleVocab = (vocabWords || [])
    .filter(Boolean)
    .sort(() => Math.random() - 0.5)
    .slice(0, 14)
    .join(', ');
  const seed = Math.floor(100000 + Math.random() * 900000);

  const prompt = `You are a senior IELTS & TOEIC exam writer creating a LIVE, brand-new ${count}-question mock test for a Vietnamese B1 learner aiming for IELTS 5.0 / TOEIC 550–650 as of ${monthYear}.
Randomization seed: #${seed} (every call MUST produce completely fresh scenarios, sentences, and questions — never repeat clichés).
Learner's active B1 vocabulary pool (weave 2–3 of these naturally if helpful): ${sampleVocab || 'affect, ensure, consistently, schedule, deadline, policy, budget, trend'}.

Generate EXACTLY ${count} questions covering these 5 high-yield ${now.getFullYear()} IELTS & TOEIC formats:
1. Question 1: "TOEIC Part 5 · Ngữ pháp & Từ loại" (realistic workplace/business incomplete sentence with 4 close distractors).
2. Question 2: "TOEIC Part 5 · Collocation & Giới từ" (high-frequency B1 collocation/phrasal verb in modern office/remote-work context).
3. Question 3: "TOEIC Part 2 · Phản xạ Nghe (Best Response)" — provide a short realistic spoken question/statement in "audioText" (1 sentence), put a brief listening instruction in "prompt", and provide 4 short natural spoken responses in "options" (only 1 fits naturally, no obvious word-repeat traps).
4. Question 4: "TOEIC Part 6 · Email / Thông báo ngắn" — provide a crisp 2–3 sentence modern workplace email/notice with a blank "_____" in "passage", and ask which word/phrase best completes it.
5. Question 5: "IELTS Reading · Mini Passage (MCQ)" — provide a concise 3-sentence academic/everyday trend passage (technology, environment, urban life, or study habits in ${now.getFullYear()}) in "passage", and 1 comprehension/paraphrase question in "prompt".

RULES:
- Return EXACTLY ${count} items inside "questions" — never fewer than ${count}!
- Every question MUST have a non-empty "prompt", exactly 4 concise "options", and 1 unambiguously correct "answer" index (0, 1, 2, or 3).
- Keep passages concise (2–3 sentences max) and natural.
- "explainVi" and "examTrapVi" MUST be sharp, concise Vietnamese (1–2 sentences) explaining why the answer is right and what common exam trap to avoid.

Return ONLY valid JSON (no markdown fences, no commentary):
{
  "examTitle": "Đề thi nhanh IELTS / TOEIC Live · ${monthYear}",
  "questions": [
    {
      "format": "TOEIC Part 5 · Ngữ pháp & Từ loại",
      "passage": "",
      "audioText": "",
      "prompt": "The regional manager asked the team to _____ the quarterly report before Friday afternoon.",
      "options": ["submit", "submission", "submitted", "submitting"],
      "answer": 0,
      "explainVi": "Cấu trúc 'ask somebody to + V-infinitive' nên cần động từ nguyên mẫu 'submit'.",
      "examTrapVi": "Hay nhầm với danh từ 'submission' nếu đọc lướt không nhìn chữ 'to'."
    }
  ]
}`;

  const raw = await callGeminiWithAutoFallback(prompt, apiKey, {
    taskTier: 'deep',
    timeoutMs: 26000,
    maxOutputTokens: 2800,
    thinkingBudget: 128
  });

  if (!raw || !Array.isArray(raw.questions) || !raw.questions.length) {
    throw new Error('AI chưa trả về đúng định dạng đề thi. Sếp bấm tạo lại đề giúp em nhé!');
  }

  const normalized = raw.questions.slice(0, count).map((q, idx) => ({
    id: `aiq_${seed}_${idx}`,
    format: String(q.format || `IELTS / TOEIC #${idx + 1}`).trim(),
    passage: String(q.passage || '').trim(),
    audioText: String(q.audioText || '').trim(),
    prompt: String(q.prompt || '').trim(),
    options: Array.isArray(q.options) ? q.options.slice(0, 4).map(o => String(o || '').trim()) : [],
    answer: Math.max(0, Math.min(3, Number(q.answer) || 0)),
    explainVi: String(q.explainVi || '').trim(),
    examTrapVi: String(q.examTrapVi || '').trim()
  })).filter(q => q.prompt && q.options.length === 4);

  if (!normalized.length) {
    throw new Error('Đề AI tạo ra chưa đủ câu hợp lệ. Sếp thử bấm tạo lại nhé!');
  }

  return {
    examTitle: String(raw.examTitle || `Đề thi Live IELTS / TOEIC · ${monthYear}`),
    generatedAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    questions: normalized
  };
}

export async function gradeEnglishSentenceTranslation({ targetVi = '', referenceEn = '', userEn = '', targetWord = '' } = {}) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) {
    return { skipped: true, reason: 'no_key' };
  }
  const prompt = `You are a fair, practical English teacher grading a Vietnamese B1 learner's full-sentence translation exercise.
Vietnamese prompt: "${String(targetVi).replace(/"/g, '\"')}"
Reference English sentence: "${String(referenceEn).replace(/"/g, '\"')}"
Target vocab word (optional bonus if used): "${String(targetWord).replace(/"/g, '\"')}"
Learner's English answer: "${String(userEn).replace(/"/g, '\"')}"

GRADING RULES (be fair and semantic, NOT rigid literal matching):
1. ACCEPT valid contractions and uncontracted forms equally (I'm = I am, don't = do not, won't = will not, can't = cannot, etc.).
2. ACCEPT valid synonyms, paraphrases, British/American spelling differences (colour/color, realise/realize), and slightly different but natural word orders as long as the MEANING accurately matches the Vietnamese prompt.
3. IGNORE minor missing trailing period or capitalization differences.
4. MARK INCORRECT only if the meaning is wrong/incomplete, missing key ideas from the Vietnamese prompt, or contains serious grammar errors that distort meaning.

Return ONLY valid JSON (no markdown fences, no commentary):
{
  "correct": true,
  "acceptedNoteVi": "Chấp nhận cách viết tắt / từ đồng nghĩa tự nhiên (nếu đúng nhưng khác câu mẫu; để trống nếu giống câu mẫu).",
  "reasonVi": "Giải thích ngắn gọn 1 câu bằng tiếng Việt vì sao đúng hoặc sai chỗ nào.",
  "betterVersion": "Câu tiếng Anh tự nhiên nhất (nếu câu học viên đã tự nhiên thì để trống)."
}`;

  try {
    // v209: Single-request smart failover across healthy Flash-Lite -> Flash -> Saved pool (saves 3x quota for 1-2h sessions!)
    const fastCandidates = await getFastestGraderModelCandidates(apiKey);
    const raw = await callGeminiWithAutoFallback(prompt, apiKey, {
      preferredModel: fastCandidates[0],
      fallbackModels: fastCandidates.slice(1),
      fastLane: true,
      timeoutMs: 6500,
      maxOutputTokens: 240,
      thinkingBudget: 0
    });
    if (!raw || typeof raw.correct !== 'boolean') {
      return { skipped: true, reason: 'AI trả về sai định dạng' };
    }
    return {
      skipped: false,
      correct: raw.correct,
      acceptedNoteVi: String(raw.acceptedNoteVi || '').trim(),
      reasonVi: String(raw.reasonVi || '').trim(),
      betterVersion: String(raw.betterVersion || '').trim()
    };
  } catch (err) {
    const rawMsg = String(err?.message || 'Lỗi kết nối AI');
    return { skipped: true, reason: rawMsg.slice(0, 120) };
  }
}

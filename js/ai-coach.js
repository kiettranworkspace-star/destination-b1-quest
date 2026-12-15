// Destination B1 Quest — Real Multi-Turn Google Gemini API Voice Conversation Coach
// API key is stored strictly in the user's local browser (never hardcoded in public repo)

const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'destination_b1_gemini_model';
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';

export function getSavedGeminiKey() {
  try { return localStorage.getItem(GEMINI_KEY_STORAGE) || ''; } catch (_) { return ''; }
}

export function saveGeminiKey(key) {
  try {
    const clean = String(key || '').trim();
    if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    else localStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch (_) {}
}

export function getSavedGeminiModel() {
  try { return localStorage.getItem(GEMINI_MODEL_STORAGE) || DEFAULT_MODEL; } catch (_) { return DEFAULT_MODEL; }
}

export function saveGeminiModel(model) {
  try { localStorage.setItem(GEMINI_MODEL_STORAGE, model || DEFAULT_MODEL); } catch (_) {}
}

export function isSpeechRecSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

let activeRecognition = null;

export function stopVoiceCapture() {
  if (activeRecognition) {
    try { activeRecognition.stop(); } catch (_) {}
    activeRecognition = null;
  }
}

export function startVoiceCapture({ lang = 'en-US', onInterim, onResult, onError, onEnd }) {
  stopVoiceCapture();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    onError?.('Trình duyệt này chưa hỗ trợ Micro. Bạn hãy dùng Chrome/Edge hoặc gõ câu trả lời bên dưới!');
    return null;
  }
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;

  let finalTranscript = '';
  let finalConfidence = 0.85;

  rec.onresult = event => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) {
        finalTranscript += res[0].transcript;
        if (typeof res[0].confidence === 'number' && res[0].confidence > 0) {
          finalConfidence = res[0].confidence;
        }
      } else {
        interim += res[0].transcript;
      }
    }
    if (interim) onInterim?.(finalTranscript + interim);
    if (finalTranscript.trim()) {
      onResult?.(finalTranscript.trim(), finalConfidence);
    }
  };

  rec.onerror = event => {
    const msg = event.error === 'not-allowed'
      ? 'Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro hoặc gõ câu trả lời.'
      : event.error === 'no-speech'
        ? 'Chưa nghe thấy giọng nói. Hãy bấm Micro và nói to, rõ hơn nhé!'
        : `Lỗi Micro (${event.error}). Hãy thử lại hoặc gõ câu trả lời.`;
    onError?.(msg);
  };

  rec.onend = () => {
    activeRecognition = null;
    onEnd?.();
  };

  activeRecognition = rec;
  try { rec.start(); } catch (_) { onError?.('Không thể khởi động Micro.'); }
  return rec;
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

let disableThinkingMode = 'budget0'; // 'budget0' | 'minimal' | 'none'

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

async function callGeminiJson(promptText, apiKey, model, { timeoutMs = 14000, maxOutputTokens = 700 } = {}) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const buildBody = mode => {
    const generationConfig = {
      temperature: 0.65,
      maxOutputTokens
    };
    if (mode === 'budget0') {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    } else if (mode === 'minimal') {
      generationConfig.thinkingConfig = { thinkingLevel: 'MINIMAL' };
    }
    return JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: promptText }] }],
      generationConfig
    });
  };

  let res = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: buildBody(disableThinkingMode)
  }, timeoutMs);

  if (!res.ok && res.status === 400 && disableThinkingMode !== 'none') {
    let errText = '';
    try { errText = (await res.clone().json())?.error?.message || ''; } catch (_) {}
    if (/thinking/i.test(errText)) {
      const nextMode = disableThinkingMode === 'budget0' ? 'minimal' : 'none';
      disableThinkingMode = nextMode;
      res = await fetchWithTimeout(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: buildBody(nextMode)
      }, timeoutMs);
      if (!res.ok && res.status === 400 && nextMode === 'minimal') {
        disableThinkingMode = 'none';
        res = await fetchWithTimeout(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: buildBody('none')
        }, timeoutMs);
      }
    }
  }

  if (!res.ok) {
    let errDetail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      errDetail = errJson?.error?.message || errDetail;
    } catch (_) {}
    throw new Error(errDetail);
  }

  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const raw = parts.map(p => p.text || '').join('').trim();
  if (!raw) throw new Error('Gemini không trả về nội dung phản hồi.');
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
  const unique = [...new Set(modelNames.filter(n => /^gemini-/i.test(n) && !EXCLUDED_MODEL_RE.test(n)))];
  const score = name => {
    const lower = name.toLowerCase();
    let s = 0;
    if (lower.includes('flash-lite')) s += 2000;
    else if (lower.includes('flash')) s += 1200;
    else if (lower.includes('pro')) s += 100;

    const verMatch = lower.match(/^gemini-(\d+(?:\.\d+)?)/);
    if (verMatch) {
      s += parseFloat(verMatch[1]) * 100;
    } else if (lower.includes('-latest')) {
      s += 360;
    }

    if (lower.includes('preview')) s -= 250;
    if (lower.includes('exp')) s -= 300;
    if (/-\d{2,4}(?:-\d{2,4})?$/.test(lower)) s -= 120;
    return s;
  };
  return unique.sort((a, b) => score(b) - score(a));
}

function extractSuggestedModel(errMsg) {
  const m = String(errMsg || '').match(/(?:use|try|switch to)\s+(?:models\/)?(gemini-[a-z0-9.\-]+)/i);
  return m ? m[1].replace(/[.,;:]+$/, '') : null;
}

function isInvalidKeyError(errMsg) {
  return /API[_\s-]*key.*invalid|API_KEY_INVALID|invalid api key|PERMISSION_DENIED.*key/i.test(String(errMsg || ''));
}

function isRetryableModelError(errMsg) {
  return /no longer available|not found|not supported|deprecated|is not enabled|404|Hết thời gian chờ|timeout|overloaded|503|429/i.test(String(errMsg || ''));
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
    try { errDetail = (await listRes.json())?.error?.message || errDetail; } catch (_) {}
    throw new Error(errDetail);
  }
  const listData = await listRes.json();
  const excluded = new Set(excludeModels);
  const usable = (listData?.models || [])
    .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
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

async function callGeminiWithAutoFallback(promptText, apiKey, opts = {}) {
  const model = getSavedGeminiModel();
  try {
    return await callGeminiJson(promptText, apiKey, model, opts);
  } catch (err) {
    if (isRetryableModelError(err?.message)) {
      const newModel = await resolveAndTestGeminiKey(apiKey, null, [model]);
      saveGeminiModel(newModel);
      return await callGeminiJson(promptText, apiKey, newModel, { ...opts, timeoutMs: Math.max(opts.timeoutMs || 12000, 14000) });
    }
    throw err;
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

Start a realistic, engaging American English conversation (Turn 1) with a Vietnamese learner at A2–B1 level.
Keep your opening natural (1–2 sentences, conversational American English) and ask a clear open-ended question so the learner can respond easily.

Return ONLY valid JSON:
{
  "aiEn": "Your natural American English opening (1-2 sentences)",
  "aiVi": "Bản dịch tiếng Việt tự nhiên của câu mở đầu",
  "hint": "Gợi ý ngắn bằng tiếng Việt + 1 cụm từ tiếng Anh để học viên dễ mở lời"
}`;

  return callGeminiWithAutoFallback(prompt, apiKey, { timeoutMs: 8500, maxOutputTokens: 240 });
}

export async function continueGeminiConversation({ lesson, history, userText, confidence, viaMic, turnNumber, maxTurns }) {
  const apiKey = getSavedGeminiKey();
  if (!apiKey) throw new Error('Chưa nhập Gemini API Key.');

  const roleDesc = lesson.aiScenario?.role || 'Friendly American English speaker & tutor';
  const vocabPreview = (lesson.vocab || []).map(v => `${v.word} (${v.meaning})`).join('; ');

  const transcriptLog = history
    .map(m => (m.role === 'ai' ? `AI: ${m.en}` : `Learner: ${m.text}`))
    .join('\n');

  const isFinalTurn = turnNumber >= maxTurns;

  const prompt = `You are a top-tier American English speaking coach AND real conversation partner for a Vietnamese learner (A2–B1).
Role in conversation: ${roleDesc}
Topic: "${lesson.title}" — ${lesson.subtitle}
Lesson vocabulary bank: ${vocabPreview}

Conversation so far:
${transcriptLog}
Learner's latest reply (Turn ${turnNumber}/${maxTurns}, ${viaMic ? `spoken via microphone, ASR clarity ${Math.round((confidence || 0.85) * 100)}%` : 'typed text'}):
"${userText}"

CRITICAL INSTRUCTIONS:
1. DO NOT write generic, robotic, or templated feedback! Analyze the EXACT words, phrasing, errors, and ideas in the learner's latest reply above.
2. Structure feedback from GOOD -> NEEDS IMPROVEMENT in natural, encouraging Vietnamese:
   - "good": Specific things the learner actually did well in THIS exact sentence (quote their good words/ideas).
   - "pronunciation": Specific American English (en-US) pronunciation coaching for 1-2 tricky words the learner actually used (or should use), including exact IPA, stress, linking, or ending sounds (-s, -ed, -t, /θ/, /r/). ${viaMic ? 'Also comment concretely on their voice clarity score.' : 'Note they typed and suggest practicing aloud with Shadowing on specific words from their reply.'}
   - "vocabulary": Concrete evaluation of the exact words they chose + 1-2 more natural American English words/collocations tailored to what they just tried to express.
   - "grammar": Identify EVERY real grammar/word-order/preposition/tense issue in their exact sentence with clear Vietnamese explanation (if their grammar is completely correct, explicitly confirm why it is solid and suggest a more natural American phrasing).
   - "betterVersion": Rewrite the learner's OWN exact meaning into crisp, natural spoken American English (ready for Shadowing).
3. Scores ("scorePron", "scoreVocab", "scoreGrammar"): Honest integers 1–10 reflecting their actual performance on this turn (do NOT always give 8/10!).
4. Conversation reply:
   - ${isFinalTurn
     ? 'Wrap up the conversation warmly and naturally in American English (1-2 sentences) reacting directly to what the learner just said, AND provide a rich Vietnamese "sessionSummary" summarizing their overall strengths & top 2 priorities to improve.'
     : 'Respond GENUINELY and naturally in American English (1-2 sentences) reacting directly to what the learner just said (mentioning their specific details!) and ask a natural follow-up question to keep the conversation flowing.'}

Return ONLY valid JSON:
{
  "good": "...",
  "pronunciation": "...",
  "vocabulary": "...",
  "grammar": "...",
  "betterVersion": "...",
  "scorePron": 7,
  "scoreVocab": 7,
  "scoreGrammar": 7,
  "aiEn": "Your genuine American English reply continuing (or wrapping up) the conversation",
  "aiVi": "Bản dịch tiếng Việt tự nhiên của câu AI vừa nói",
  "hint": "${isFinalTurn ? '' : 'Gợi ý ngắn bằng tiếng Việt cho lượt trả lời tiếp theo'}",
  "sessionSummary": "${isFinalTurn ? 'Nhận xét tổng kết chân thực cả phiên hội thoại: điểm mạnh nhất + 2 thói quen nên luyện thêm bằng tiếng Việt' : ''}"
}`;

  return callGeminiWithAutoFallback(prompt, apiKey, { timeoutMs: 20000, maxOutputTokens: 680 });
}

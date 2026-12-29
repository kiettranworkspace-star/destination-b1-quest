// HiNo English — Big Update v184: Dictation, Shadowing, Mini B1 Review Exam & 121-Day Pace Forecast
// Pure ES module (zero DOM side effects in core logic; safe for Node ESM unit testing)

import { expandEnglishContractions } from './essay-grader.js?v=fix-193';

export const REVIEW_STAGES = [
  { id: 'all', label: '🌟 Tổng hợp theo tiến độ', units: [] },
  { id: 'rev-1', label: '📘 Review 1 · Unit 1–3', units: [1, 2, 3] },
  { id: 'rev-2', label: '📘 Review 2 · Unit 4–6', units: [4, 5, 6] },
  { id: 'rev-3', label: '📘 Review 3 · Unit 7–9', units: [7, 8, 9] },
  { id: 'rev-4', label: '📘 Review 4 · Unit 10–12', units: [10, 11, 12] },
  { id: 'rev-5', label: '📘 Review 5 · Unit 13–15', units: [13, 14, 15] },
  { id: 'rev-6', label: '📘 Review 6 · Unit 16–18', units: [16, 17, 18] },
  { id: 'rev-7', label: '📘 Review 7 · Unit 19–21', units: [19, 20, 21] },
  { id: 'rev-8', label: '📘 Review 8 · Unit 22–24', units: [22, 23, 24] },
  { id: 'rev-9', label: '📘 Review 9 · Unit 25–27', units: [25, 26, 27] },
  { id: 'rev-10', label: '📘 Review 10 · Unit 28–30', units: [28, 29, 30] },
  { id: 'rev-11', label: '📘 Review 11 · Unit 31–33', units: [31, 32, 33] },
  { id: 'rev-12', label: '📘 Review 12 · Unit 34–36', units: [34, 35, 36] },
  { id: 'rev-13', label: '📘 Review 13 · Unit 37–39', units: [37, 38, 39] },
  { id: 'rev-14', label: '📘 Review 14 · Unit 40–42', units: [40, 41, 42] }
];

function normalizeSpeechText(str) {
  const expanded = typeof expandEnglishContractions === 'function'
    ? expandEnglishContractions(String(str || ''))
    : String(str || '');
  return expanded
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeNormalizedWords(str) {
  const norm = normalizeSpeechText(str);
  return norm ? norm.split(' ').filter(Boolean) : [];
}

/**
 * Word-level diff & accuracy scorer for Dictation (Nghe chép) and Shadowing (Đọc nhại).
 * Uses greedy LCS alignment so missing or extra words don't shift every subsequent word.
 */
export function compareSpeechOrDictation(userText, targetText) {
  const rawTargetWords = String(targetText || '').trim().split(/\s+/).filter(Boolean);
  const targetTokens = tokenizeNormalizedWords(targetText);
  const userTokens = tokenizeNormalizedWords(userText);

  if (!targetTokens.length) {
    return { scorePct: 0, passed: false, matchedCount: 0, totalCount: 0, tokens: [] };
  }

  const m = targetTokens.length;
  const n = userTokens.length;
  // LCS DP table
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (targetTokens[i] === userTokens[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const matchedIdx = new Set();
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (targetTokens[i] === userTokens[j]) {
      matchedIdx.add(i);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }

  const matchedCount = matchedIdx.size;
  const extraPenalty = Math.max(0, n - m) * 0.35;
  const effective = Math.max(0, matchedCount - extraPenalty);
  const scorePct = Math.max(0, Math.min(100, Math.round((effective / m) * 100)));

  // Map status back to display words (best-effort alignment when contractions expand)
  const tokens = targetTokens.map((tok, idx) => ({
    word: rawTargetWords[idx] || tok,
    normalized: tok,
    status: matchedIdx.has(idx) ? 'ok' : 'miss'
  }));

  return {
    scorePct,
    passed: scorePct >= 75,
    matchedCount,
    totalCount: m,
    tokens
  };
}

function shuffleCopy(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Build a balanced pool of 8 natural English sentences/phrases for Dictation or Shadowing.
 */
export function buildListeningSpeakingPool(deck = [], commLessons = [], limit = 8) {
  const candidates = [];
  const seen = new Set();

  const pushItem = (en, vi, hint, sourceLabel) => {
    const cleanEn = String(en || '').replace(/\s+/g, ' ').trim();
    if (!cleanEn || cleanEn.length < 8 || cleanEn.length > 130) return;
    const words = cleanEn.split(/\s+/);
    if (words.length < 3 || words.length > 18) return;
    const key = cleanEn.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    candidates.push({
      en: cleanEn,
      vi: String(vi || '').trim(),
      hint: String(hint || '').trim(),
      source: sourceLabel || 'Destination B1'
    });
  };

  for (const card of deck) {
    if (card?.example) {
      pushItem(card.example, card.exampleVi || card.vi || card.meaning || '', card.en || card.word || '', card.group || card.unit || 'Từ vựng B1');
    }
  }
  for (const lesson of commLessons || []) {
    const phrases = lesson?.phrases || lesson?.dialogue || [];
    for (const p of phrases) {
      if (p?.en) pushItem(p.en, p.vi || '', lesson.title || '', 'Giao tiếp thực chiến');
    }
  }

  // Fallback to vocab terms themselves if deck has few examples
  if (candidates.length < limit) {
    for (const card of deck) {
      if (card?.en || card?.word) pushItem(card.en || card.word, card.vi || card.meaning || '', card.ipa || '', card.group || card.unit || 'Từ vựng B1');
    }
  }

  return shuffleCopy(candidates).slice(0, Math.max(1, limit));
}

function extractUnitNumberFromCard(card) {
  const raw = String(card?.unit || card?.group || card?.unitCode || '');
  const m = raw.match(/(?:unit|u)\s*0*(\d+)/i);
  return m ? Number(m[1]) : 0;
}

/**
 * Build a 15-question timed Mini B1 Review Exam (5 MCQ + 5 Fill-in + 5 Sentence Translation).
 */
export function buildMiniB1Exam(stageId = 'all', deck = [], limit = 15) {
  const stage = REVIEW_STAGES.find(s => s.id === stageId) || REVIEW_STAGES[0];
  let pool = (deck || []).filter(c => c && (c.en || c.word) && (c.vi || c.meaning));

  if (stage.units.length) {
    const unitSet = new Set(stage.units);
    const filtered = pool.filter(c => unitSet.has(extractUnitNumberFromCard(c)));
    if (filtered.length >= 6) pool = filtered;
  }

  const shuffled = shuffleCopy(pool);
  const questions = [];
  const targetCount = Math.min(limit, shuffled.length);
  const mcqCount = Math.max(1, Math.round(targetCount * 0.4));
  const fillCount = Math.max(1, Math.round(targetCount * 0.35));

  for (let i = 0; i < targetCount; i++) {
    const card = shuffled[i];
    const en = String(card.en || card.word || '').trim();
    const vi = String(card.vi || card.meaning || '').trim();
    const example = String(card.example || '').trim();

    if (i < mcqCount) {
      const distractors = shuffleCopy(pool.filter(x => {
        const xv = String(x?.vi || x?.meaning || '').trim();
        return x !== card && xv && xv !== vi;
      }))
        .slice(0, 3)
        .map(x => String(x.vi || x.meaning || '').trim());
      const options = shuffleCopy([vi, ...distractors]);
      questions.push({
        id: `b1-q-${i + 1}`,
        kind: 'mcq',
        skill: 'Từ vựng & Nghĩa',
        prompt: `Chọn nghĩa đúng nhất của "${en}"`,
        sub: card.ipa || '',
        options,
        answer: vi,
        en,
        vi
      });
    } else if (i < mcqCount + fillCount) {
      const esc = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const hasBlank = example && new RegExp(`\\b${esc}\\b`, 'i').test(example);
      const masked = hasBlank ? example.replace(new RegExp(`\\b${esc}\\b`, 'i'), '_____') : `Điền từ tiếng Anh cho nghĩa: "${vi}"`;
      questions.push({
        id: `b1-q-${i + 1}`,
        kind: 'fill',
        skill: 'Ngữ cảnh & Collocation',
        prompt: masked,
        sub: hasBlank ? `Gợi ý nghĩa: ${vi}` : (card.ipa || ''),
        answer: en,
        en,
        vi
      });
    } else {
      const targetSentence = example && example.split(/\s+/).length >= 4 ? example : en;
      const viPrompt = (example && card.exampleVi) ? card.exampleVi : vi;
      questions.push({
        id: `b1-q-${i + 1}`,
        kind: 'translate',
        skill: 'Tự luận câu B1',
        prompt: viPrompt,
        sub: `Gợi ý từ khóa: ${en.slice(0, Math.max(2, Math.ceil(en.length * 0.45)))}...`,
        answer: targetSentence,
        en: targetSentence,
        vi: viPrompt
      });
    }
  }

  return {
    stageId: stage.id,
    stageLabel: stage.label,
    durationSec: 15 * 60,
    remainingSec: 15 * 60,
    startedAt: Date.now(),
    idx: 0,
    answers: {},
    finished: false,
    questions
  };
}

/**
 * Grade a completed Mini B1 Exam and return B1 band + per-skill breakdown.
 */
export function gradeMiniB1Exam(exam) {
  const qs = exam?.questions || [];
  let correct = 0;
  const bySkill = {};
  const wrongList = [];

  for (const q of qs) {
    const userAns = String(exam?.answers?.[q.id] || '').trim();
    let ok = false;
    if (q.kind === 'mcq') {
      ok = userAns === q.answer;
    } else if (q.kind === 'fill') {
      ok = normalizeSpeechText(userAns) === normalizeSpeechText(q.answer);
    } else {
      const cmp = compareSpeechOrDictation(userAns, q.answer);
      ok = cmp.scorePct >= 75;
    }

    if (!bySkill[q.skill]) bySkill[q.skill] = { skill: q.skill, correct: 0, total: 0 };
    bySkill[q.skill].total += 1;
    if (ok) {
      correct += 1;
      bySkill[q.skill].correct += 1;
    } else {
      wrongList.push({ prompt: q.prompt, userAns: userAns || '(bỏ trống)', answer: q.answer, skill: q.skill });
    }
  }

  const total = qs.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const band = pct >= 85
    ? { code: 'B1+ Vượt chuẩn', tone: 'good' }
    : pct >= 65
      ? { code: 'B1 Đạt chuẩn', tone: 'ok' }
      : { code: 'A2 · Cần củng cố', tone: 'warn' };

  return {
    correct,
    total,
    pct,
    band,
    skills: Object.values(bySkill),
    wrongList
  };
}

/**
 * Compute 121-day Destination B1 pace forecast from completed days & recent dailyHistory.
 */
export function computePaceForecast(completedCount = 0, totalDays = 121, dailyHistory = {}, nowDate = new Date()) {
  const done = Math.max(0, Math.min(totalDays, Number(completedCount) || 0));
  const remaining = Math.max(0, totalDays - done);

  if (remaining === 0) {
    return {
      done,
      totalDays,
      remaining: 0,
      daysPerWeek: 7,
      etaLabel: 'Đã cán đích 121/121 ngày!',
      statusLabel: '🏆 Hoàn thành',
      tone: 'good'
    };
  }

  // Estimate active learning days in the last 14 days from dailyHistory
  const now = new Date(nowDate);
  let activeLast14 = 0;
  const hist = dailyHistory && typeof dailyHistory === 'object' ? dailyHistory : {};
  for (let d = 0; d < 14; d++) {
    const dt = new Date(now.getTime() - d * 86400000);
    const key = dt.toISOString().slice(0, 10);
    if (Number(hist[key] || 0) > 0) activeLast14++;
  }

  // Fallback to 5 days/week if user just started and has < 2 tracked days
  const daysPerWeek = activeLast14 >= 2 ? Math.max(1, Math.min(7, Math.round((activeLast14 / 2) * 10) / 10)) : 5;
  const calDaysNeeded = Math.ceil((remaining / daysPerWeek) * 7);
  const eta = new Date(now.getTime() + calDaysNeeded * 86400000);
  const dd = String(eta.getDate()).padStart(2, '0');
  const mm = String(eta.getMonth() + 1).padStart(2, '0');
  const yyyy = eta.getFullYear();

  const statusLabel = daysPerWeek >= 6
    ? '🚀 Vượt nhịp'
    : daysPerWeek >= 4.5
      ? '✅ Đúng nhịp'
      : '⚡ Cần tăng tốc';
  const tone = daysPerWeek >= 6 ? 'good' : daysPerWeek >= 4.5 ? 'ok' : 'warn';

  return {
    done,
    totalDays,
    remaining,
    daysPerWeek,
    etaLabel: `Dự kiến xong: ${dd}/${mm}/${yyyy}`,
    statusLabel,
    tone
  };
}

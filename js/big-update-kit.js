// HiNo English — Big Update Kit (v170)
// Pure ES module for Smart 5-Min Session, Skill/Unit Analytics, CSV/Quizlet Export, Cloud Merge & Mobile Haptics

export const EXERCISE_SKILL_META = {
  listen:   { label: 'Nghe phát âm',     icon: '🎧' },
  en2vi:    { label: 'Anh → Việt',       icon: '🇬🇧' },
  vi2en:    { label: 'Việt → Anh',       icon: '🇻🇳' },
  fill:     { label: 'Điền từ ngữ cảnh', icon: '⚡' },
  scramble: { label: 'Ghép câu phản xạ', icon: '🧩' },
  essay:    { label: 'Tự luận viết câu', icon: '✍️' },
  exam:     { label: 'Đề IELTS/TOEIC',   icon: '🎓' },
  error:    { label: 'Tìm lỗi sai',      icon: '🔎' }
};

export function resolveCardUnitBucket(card, qType = '') {
  if (qType === 'exam') return 'IELTS / TOEIC';
  if (qType === 'error') return 'Tìm lỗi sai';
  if (!card) return 'Khác';
  if (card.isIdiomCard) return 'Thành ngữ (Idioms)';
  const raw = card.unit || card.unitName || card.topic || card.batch || card.category || '';
  if (String(raw).trim()) return String(raw).trim();
  const idStr = String(card.parentId ?? card.id ?? '');
  if (idStr.startsWith('custom_') || card.isCustom) return 'Từ tự thêm';
  const num = Number(card.displayNo || card.parentId || card.id);
  if (Number.isFinite(num) && num > 0) {
    const groupStart = Math.floor((num - 1) / 30) * 30 + 1;
    const groupEnd = groupStart + 29;
    return `Destination B1 (#${groupStart}–${groupEnd})`;
  }
  return 'Destination B1';
}

export function selectSmart5mPool(source, masteryStatsMap = {}, statusMap = {}, targetCount = 10) {
  if (!Array.isArray(source) || !source.length) return [];
  const limit = Math.max(1, Math.min(Number(targetCount) || 10, source.length));

  const seenWords = new Set();
  const seenParents = new Set();
  const scored = [];

  for (const item of source) {
    if (!item || !item.word) continue;
    const wKey = String(item.word).trim().toLowerCase();
    const pKey = String(item.parentId ?? item.id ?? '');
    if (seenWords.has(wKey) || (pKey && seenParents.has(pKey))) continue;
    seenWords.add(wKey);
    if (pKey) seenParents.add(pKey);

    const st = masteryStatsMap?.[pKey] || {};
    const status = statusMap?.[pKey] || 'new';
    const wrong = (Number(st.totalWrong) || 0) + (Number(st.masteredReviewWrongs) || 0);
    const streak = Number(st.correctStreak) || 0;
    const totalCorrect = Number(st.totalCorrect) || 0;

    // Higher score = higher priority in Smart 5-Min session
    let priority = 0;
    if (wrong > 0) priority += 100 + wrong * 18;
    if (status === 'learning') priority += 40;
    else if (status === 'new') priority += 28;
    else if (status === 'mastered') priority += (st.masteredReviewWrongs > 0 ? 55 : 5);
    priority -= Math.min(25, streak * 5);
    priority -= Math.min(10, totalCorrect);

    // Small deterministic-free jitter so repeated sessions feel fresh among equal-priority words
    const jitter = Math.random() * 6;
    scored.push({ item, score: priority + jitter });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(x => x.item);
}

export function buildSmart5mTypeSequence(count) {
  const n = Math.max(0, Number(count) || 0);
  if (!n) return [];
  const base = ['listen', 'en2vi', 'fill', 'vi2en', 'essay', 'scramble', 'listen', 'fill', 'vi2en', 'essay'];
  const seq = [];
  for (let i = 0; i < n; i++) {
    seq.push(base[i % base.length]);
  }
  return seq;
}

export function computeSkillAndUnitWeaknesses(skillStats = {}, unitStats = {}) {
  const skills = [];
  for (const [key, meta] of Object.entries(EXERCISE_SKILL_META)) {
    const raw = skillStats?.[key];
    const correct = Number(raw?.correct) || 0;
    const wrong = Number(raw?.wrong) || 0;
    const total = correct + wrong;
    if (total <= 0) continue;
    const accuracyPct = Math.round((correct / total) * 100);
    skills.push({
      key,
      label: meta.label,
      icon: meta.icon,
      correct,
      wrong,
      total,
      accuracyPct
    });
  }
  // Weakest accuracy first, then most wrong count
  skills.sort((a, b) => (a.accuracyPct - b.accuracyPct) || (b.wrong - a.wrong));

  const units = [];
  for (const [name, raw] of Object.entries(unitStats || {})) {
    const correct = Number(raw?.correct) || 0;
    const wrong = Number(raw?.wrong) || 0;
    const total = correct + wrong;
    if (total <= 0 || wrong <= 0) continue;
    units.push({
      name,
      correct,
      wrong,
      total,
      accuracyPct: Math.round((correct / total) * 100)
    });
  }
  units.sort((a, b) => (b.wrong - a.wrong) || (a.accuracyPct - b.accuracyPct));

  const totalAttempts = skills.reduce((acc, s) => acc + s.total, 0);
  const totalCorrect = skills.reduce((acc, s) => acc + s.correct, 0);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  return {
    skills,
    topWeakUnits: units.slice(0, 5),
    totalAttempts,
    totalCorrect,
    overallAccuracy
  };
}

function escapeCsvCell(value) {
  const s = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  if (/[",]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function getWeakVocabItems(vocabList = [], masteryStatsMap = {}) {
  const out = [];
  for (const v of vocabList) {
    if (!v || !v.word) continue;
    const key = String(v.parentId ?? v.id ?? '');
    const st = masteryStatsMap?.[key] || {};
    const wrong = (Number(st.totalWrong) || 0) + (Number(st.masteredReviewWrongs) || 0);
    if (wrong > 0) {
      out.push({ ...v, _wrongCount: wrong });
    }
  }
  out.sort((a, b) => b._wrongCount - a._wrongCount);
  return out;
}

export function buildWeakWordsCsv(vocabList = [], masteryStatsMap = {}) {
  const weak = getWeakVocabItems(vocabList, masteryStatsMap);
  const header = ['Word', 'POS', 'IPA', 'Meaning', 'Example', 'WrongCount', 'Group'];
  const rows = [header.join(',')];
  for (const item of weak) {
    rows.push([
      escapeCsvCell(item.word),
      escapeCsvCell(item.pos || ''),
      escapeCsvCell(item.ipa || ''),
      escapeCsvCell(item.meaning || ''),
      escapeCsvCell(item.example || ''),
      escapeCsvCell(item._wrongCount),
      escapeCsvCell(resolveCardUnitBucket(item))
    ].join(','));
  }
  return '\uFEFF' + rows.join('\n');
}

export function buildWeakWordsQuizletTsv(vocabList = [], masteryStatsMap = {}) {
  const weak = getWeakVocabItems(vocabList, masteryStatsMap);
  const lines = [];
  for (const item of weak) {
    const term = String(item.word || '').replace(/[\t\r\n]+/g, ' ').trim();
    const posPart = item.pos ? `(${item.pos}) ` : '';
    const meaningPart = String(item.meaning || '').replace(/[\t\r\n]+/g, ' ').trim();
    const exPart = item.example ? ` — VD: ${String(item.example).replace(/[\t\r\n]+/g, ' ').trim()}` : '';
    lines.push(`${term}\t${posPart}${meaningPart}${exPart}`);
  }
  return lines.join('\n');
}

export function mergeExerciseStatsSnapshots(olderStats = {}, newerStats = {}) {
  const merged = {};
  const keys = new Set([
    ...Object.keys(olderStats || {}),
    ...Object.keys(newerStats || {})
  ]);
  for (const k of keys) {
    const o = olderStats?.[k] || {};
    const n = newerStats?.[k] || {};
    merged[k] = {
      correct: Math.max(Number(o.correct) || 0, Number(n.correct) || 0),
      wrong: Math.max(Number(o.wrong) || 0, Number(n.wrong) || 0)
    };
  }
  return merged;
}

export function triggerExerciseHaptic(isCorrect) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(isCorrect ? 16 : [28, 36, 28]);
    }
  } catch (__e) { globalThis.__hinoDiag?.('big-update-kit', __e); }
}

export function shouldShowBackupReminderToast(lastBackupTs, lastRemindTs, hasStudyData, nowMs = Date.now()) {
  if (!hasStudyData) return false;
  const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
  const ONE_DAY = 24 * 60 * 60 * 1000;
  const overdue = !lastBackupTs || (nowMs - lastBackupTs >= SEVEN_DAYS);
  if (!overdue) return false;
  if (lastRemindTs && (nowMs - lastRemindTs < ONE_DAY)) return false;
  return true;
}

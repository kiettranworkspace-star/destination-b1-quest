// HiNo English — Modular Essay Translation Grader (v164)
// Handles contraction expansion, UK/US spelling, synonym canonicalization & offline similarity.

// v162: Full-Sentence Essay Translation Exercise (Vietnamese → English, contractions + synonyms + AI semantic check)
export function expandEnglishContractions(raw) {
  let s = String(raw || '').toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const rules = [
    [/\bwon't\b/g, 'will not'],
    [/\bcan't\b/g, 'cannot'],
    [/\bshan't\b/g, 'shall not'],
    [/\bain't\b/g, 'is not'],
    [/\blet's\b/g, 'let us'],
    [/\bi'm\b/g, 'i am'],
    [/\byou're\b/g, 'you are'],
    [/\bwe're\b/g, 'we are'],
    [/\bthey're\b/g, 'they are'],
    [/\bhe's\b/g, 'he is'],
    [/\bshe's\b/g, 'she is'],
    [/\bit's\b/g, 'it is'],
    [/\bthat's\b/g, 'that is'],
    [/\bthere's\b/g, 'there is'],
    [/\bhere's\b/g, 'here is'],
    [/\bwhat's\b/g, 'what is'],
    [/\bwho's\b/g, 'who is'],
    [/\bwhere's\b/g, 'where is'],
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
    [/\bwouldn't\b/g, 'would not'],
    [/\bshouldn't\b/g, 'should not'],
    [/\bcouldn't\b/g, 'could not'],
    [/\bmustn't\b/g, 'must not'],
    [/\bi've\b/g, 'i have'],
    [/\byou've\b/g, 'you have'],
    [/\bwe've\b/g, 'we have'],
    [/\bthey've\b/g, 'they have'],
    [/\bi'll\b/g, 'i will'],
    [/\byou'll\b/g, 'you will'],
    [/\bwe'll\b/g, 'we will'],
    [/\bthey'll\b/g, 'they will'],
    [/\bhe'll\b/g, 'he will'],
    [/\bshe'll\b/g, 'she will'],
    [/\bit'll\b/g, 'it will'],
    [/\bi'd\b/g, 'i would'],
    [/\byou'd\b/g, 'you would'],
    [/\bwe'd\b/g, 'we would'],
    [/\bthey'd\b/g, 'they would'],
    [/\bhe'd\b/g, 'he would'],
    [/\bshe'd\b/g, 'she would'],
    [/\bgonna\b/g, 'going to'],
    [/\bwanna\b/g, 'want to'],
    [/\bcannot\b/g, 'can not'],
    [/\ba lot of\b/g, 'lots of'],
    [/\bcolour\b/g, 'color'],
    [/\bfavour\b/g, 'favor'],
    [/\brealise\b/g, 'realize'],
    [/\borganise\b/g, 'organize'],
    [/\bmemorise\b/g, 'memorize'],
    [/\bprogramme\b/g, 'program'],
    [/\bcentre\b/g, 'center'],
    [/\btravelling\b/g, 'traveling'],
    [/\bcancelled\b/g, 'canceled'],
    [/\bapologise\b/g, 'apologize'],
    [/\bpractise\b/g, 'practice'],
    [/\bautumn\b/g, 'fall'],
    [/\bflat\b/g, 'apartment']
  ];
  for (const [re, rep] of rules) s = s.replace(re, rep);
  return s.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const ESSAY_SYNONYM_GROUPS = [
  ['big', 'large', 'huge'],
  ['small', 'little', 'tiny'],
  ['fast', 'quick', 'rapid'],
  ['buy', 'purchase'],
  ['help', 'assist', 'support'],
  ['ask', 'request'],
  ['good', 'great', 'nice'],
  ['bad', 'terrible', 'awful'],
  ['start', 'begin'],
  ['finish', 'complete'],
  ['very', 'really', 'extremely'],
  ['many', 'numerous'],
  ['recommend', 'suggest', 'advise'],
  ['fix', 'repair'],
  ['use', 'utilize'],
  ['show', 'display'],
  ['smart', 'clever', 'intelligent'],
  ['happy', 'glad', 'pleased'],
  ['angry', 'mad', 'upset'],
  ['afraid', 'scared'],
  ['important', 'essential', 'crucial'],
  ['difficult', 'hard', 'tough'],
  ['easy', 'simple'],
  ['job', 'work'],
  ['shop', 'store'],
  ['photo', 'picture', 'image'],
  ['house', 'home'],
  ['movie', 'film'],
  ['kids', 'children'],
  ['car', 'vehicle', 'automobile'],
  ['almost', 'nearly'],
  ['also', 'too'],
  ['maybe', 'perhaps'],
  ['often', 'frequently'],
  ['usually', 'normally'],
  ['need', 'require'],
  ['like', 'enjoy'],
  ['understand', 'comprehend'],
  ['talk', 'speak', 'chat'],
  ['give', 'provide', 'offer'],
  ['get', 'receive', 'obtain'],
  ['choose', 'select', 'pick'],
  ['keep', 'maintain'],
  ['change', 'modify', 'alter'],
  ['improve', 'enhance'],
  ['reduce', 'decrease', 'lower'],
  ['increase', 'raise', 'boost'],
  ['problem', 'issue'],
  ['idea', 'thought'],
  ['answer', 'reply', 'respond'],
  ['trip', 'journey'],
  ['holiday', 'vacation'],
  ['check', 'verify'],
  ['postpone', 'delay'],
  ['immediately', 'instantly'],
  ['speak', 'talk']
];
const ESSAY_SYNONYM_MAP = (() => {
  const m = new Map();
  ESSAY_SYNONYM_GROUPS.forEach((grp, idx) => {
    const canon = grp[0];
    grp.forEach(w => m.set(w, canon));
  });
  return m;
})();

export function canonicalizeEssayTokens(expandedStr) {
  return String(expandedStr || '')
    .split(/\s+/)
    .filter(Boolean)
    .map(w => ESSAY_SYNONYM_MAP.get(w) || w);
}

export function evaluateEssayLocally(userRaw, targetRaw) {
  const uNorm = expandEnglishContractions(userRaw);
  const tNorm = expandEnglishContractions(targetRaw);
  if (!uNorm) return { matched: false, correct: false, noteVi: '', similarity: 0 };

  if (uNorm === tNorm) {
    const rawExact = String(userRaw || '').trim().toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const tgtExact = String(targetRaw || '').trim().toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    return {
      matched: true,
      correct: true,
      noteVi: rawExact === tgtExact ? '' : 'Chấp nhận dạng viết tắt / chính tả Anh–Mỹ tương đương!',
      similarity: 1
    };
  }

  const uCanon = canonicalizeEssayTokens(uNorm);
  const tCanon = canonicalizeEssayTokens(tNorm);
  if (uCanon.join(' ') === tCanon.join(' ')) {
    return {
      matched: true,
      correct: true,
      noteVi: 'Chính xác! Chấp nhận từ đồng nghĩa / cách diễn đạt tương đương.',
      similarity: 0.98
    };
  }

  // Soft bag-of-words similarity for offline fallback when no Gemini API key is configured
  const tSet = new Set(tCanon);
  const uSet = new Set(uCanon);
  let overlap = 0;
  for (const w of uSet) if (tSet.has(w)) overlap++;
  const denom = Math.max(tSet.size, uSet.size, 1);
  const similarity = overlap / denom;
  return { matched: false, correct: false, noteVi: '', similarity };
}

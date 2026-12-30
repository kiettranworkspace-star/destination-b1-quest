// HiNo English — Pure Vocabulary Text & Auto-Translation Helpers (v219)

export async function translateEnSentenceToViFree(text, timeoutMs = 4500) {
  const clean = String(text || '').trim();
  if (!clean) return '';
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(clean)}`,
      ctrl ? { signal: ctrl.signal } : {}
    );
    if (timer) clearTimeout(timer);
    if (!res.ok) return '';
    const data = await res.json();
    const parts = Array.isArray(data?.[0]) ? data[0].map(p => p?.[0] || '').join('') : '';
    return String(parts || '').trim();
  } catch (err) {
    if (timer) clearTimeout(timer);
    globalThis.__hinoDiag?.('vocab-helpers:translate', err);
    return '';
  }
}

export function normalizeVocabLookupKey(word) {
  return String(word || '').normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');
}

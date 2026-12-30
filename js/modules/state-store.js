// HiNo English — State & Cloud AI Config Security Helpers (v219)
// Ensures Gemini API keys are NEVER stored in plaintext in Firestore cloud documents.

export const LAST_BACKUP_KEY = 'hino_last_backup_at_v1';

export function buildSafeCloudAiConfig(curConfig, { localModel = '', localTts = '', forceTouch = false } = {}) {
  const cur = curConfig && typeof curConfig === 'object'
    ? curConfig
    : { geminiApiKey: '', geminiModel: '', geminiTtsModel: '', updatedAt: '' };
  const nextModel = String(localModel || cur.geminiModel || '').trim();
  const nextTts = String(localTts || cur.geminiTtsModel || '').trim();
  // v219 SECURITY: Always scrub geminiApiKey from Cloud payload (keep strictly in local browser localStorage)
  const hadLeakedCloudKey = Boolean(cur.geminiApiKey);
  const changed =
    forceTouch ||
    hadLeakedCloudKey ||
    nextModel !== (cur.geminiModel || '') ||
    nextTts !== (cur.geminiTtsModel || '');

  return {
    changed,
    aiConfig: {
      geminiApiKey: '',
      geminiModel: nextModel,
      geminiTtsModel: nextTts,
      updatedAt: new Date().toISOString()
    }
  };
}

export function getLastBackupTimestamp() {
  try {
    return Number(localStorage.getItem(LAST_BACKUP_KEY) || 0) || 0;
  } catch (_) {
    return 0;
  }
}

export function markBackupCompletedNow() {
  try {
    localStorage.setItem(LAST_BACKUP_KEY, String(Date.now()));
  } catch (_) {}
}

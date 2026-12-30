// HiNo English — Lightweight Client-Side Error Monitor & Telemetry (v219)
// Captures runtime errors, unhandled rejections, and AI/TTS/SW diagnostics into a 50-entry ring buffer.

const TELEMETRY_STORAGE_KEY = 'hino_diag_logs_v1';
const MAX_DIAG_ENTRIES = 50;

function detectDeviceTag() {
  try {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
    if (/Android/i.test(ua)) return 'Android';
    if (/Mac/i.test(ua)) return 'macOS';
    if (/Win/i.test(ua)) return 'Windows';
    return 'Web';
  } catch (_) {
    return 'Web';
  }
}

export function getDiagLogs() {
  try {
    const raw = localStorage.getItem(TELEMETRY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

export function recordDiagError(scope, err, extra = '') {
  try {
    const msg = err instanceof Error
      ? `${err.name}: ${err.message}`
      : String(err || 'Unknown error');
    const entry = {
      ts: new Date().toISOString(),
      dev: detectDeviceTag(),
      scope: String(scope || 'app'),
      msg: msg.slice(0, 220),
      extra: extra ? String(extra).slice(0, 120) : ''
    };
    const logs = getDiagLogs();
    logs.push(entry);
    if (logs.length > MAX_DIAG_ENTRIES) {
      logs.splice(0, logs.length - MAX_DIAG_ENTRIES);
    }
    localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(logs));
  } catch (_) {
    // Ignore storage quota errors inside telemetry itself
  }
}

export function clearDiagLogs() {
  try { localStorage.removeItem(TELEMETRY_STORAGE_KEY); } catch (_) {}
}

export function initTelemetry() {
  if (globalThis.__hinoTelemetryReady) return;
  globalThis.__hinoTelemetryReady = true;

  globalThis.__hinoDiag = (scope, err, extra = '') => {
    recordDiagError(scope, err, extra);
  };
  globalThis.__hinoExportLogs = () => JSON.stringify(getDiagLogs(), null, 2);
  globalThis.__hinoClearLogs = clearDiagLogs;

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('error', (ev) => {
      recordDiagError('window.error', ev?.error || ev?.message || 'Script error', ev?.filename ? `${ev.filename}:${ev.lineno || 0}` : '');
    });
    window.addEventListener('unhandledrejection', (ev) => {
      recordDiagError('unhandledrejection', ev?.reason || 'Promise rejected');
    });
  }
}

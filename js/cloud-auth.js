// HiNo English — Web Account Auth (Username + Password), Auto-Save & Firebase Cloud Sync
// No Gmail required! Users create & sign in with a Web Username + Password.
// Supports BOTH:
// 1. Cross-device Cloud Sync via Firebase Email/Password Auth + Firestore (when enabled on Firebase project)
// 2. Instant Local Encrypted-Hash Account Vault (per-account isolated progress on this browser, seamless automatic fallback)

const AUTH_SESSION_KEY = 'hino_active_web_session_v1';
const ACCOUNTS_REGISTRY_KEY = 'hino_web_accounts_v1';
const ACCOUNT_DATA_PREFIX = 'hino_web_progress_v1_';
const FIREBASE_CFG_KEY = 'hino_firebase_web_config_v1';

// Legacy keys (for safe one-time migration so existing learners never lose progress)
const LEGACY_GMAIL_SESSION_KEY = 'hino_active_gmail_session_v1';
const LEGACY_GMAIL_PREFIX = 'hino_gmail_progress_v1_';

// Internal synthetic email domain for Firebase Email/Password auth (never shown to users)
const SYNTHETIC_AUTH_DOMAIN = 'account.hinoenglish.app';

// Public Firebase Web App config for zero-setup cross-device Firestore sync
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBSmxnIFRBdvqjkHau8TxopUTK6mePQrCA",
  authDomain: "eng-hino.firebaseapp.com",
  projectId: "eng-hino",
  storageBucket: "eng-hino.firebasestorage.app",
  messagingSenderId: "155800430405",
  appId: "1:155800430405:web:ada456aa7f2e19bee4c02c",
  measurementId: "G-44NLF39NHV"
};

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let fbModules = null;
let cloudPasswordAuthDisabled = false;
const lastKnownCloudSavedAtByUser = new Map();
let lastCloudLoadStatus = { ok: true, source: 'init', error: '' };
export function getLastCloudLoadStatus() { return { ...lastCloudLoadStatus }; }

export function hasBuiltInFirebaseConfig() {
  return !!(DEFAULT_FIREBASE_CONFIG && DEFAULT_FIREBASE_CONFIG.apiKey && DEFAULT_FIREBASE_CONFIG.projectId);
}

export function getFirebaseConfig() {
  if (DEFAULT_FIREBASE_CONFIG && DEFAULT_FIREBASE_CONFIG.apiKey) return DEFAULT_FIREBASE_CONFIG;
  try {
    const raw = localStorage.getItem(FIREBASE_CFG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.apiKey && parsed?.projectId ? parsed : null;
  } catch (_) {
    return null;
  }
}

export function isCloudSyncEnabled() {
  return !!getFirebaseConfig() && !cloudPasswordAuthDisabled;
}

export function isCloudPasswordAuthDisabled() {
  return cloudPasswordAuthDisabled;
}

async function ensureFirebase() {
  const cfg = getFirebaseConfig();
  if (!cfg) return null;
  if (fbAuth && fbDb) return { auth: fbAuth, db: fbDb, mods: fbModules };

  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js')
    ]);

    const existing = appMod.getApps();
    fbApp = existing.length ? existing[0] : appMod.initializeApp(cfg);
    fbAuth = authMod.getAuth(fbApp);
    if (typeof authMod.setPersistence === 'function' && authMod.browserLocalPersistence) {
      try { await authMod.setPersistence(fbAuth, authMod.browserLocalPersistence); } catch (_) {}
    }
    fbDb = fsMod.getFirestore(fbApp);
    fbModules = { appMod, authMod, fsMod };
    return { auth: fbAuth, db: fbDb, mods: fbModules };
  } catch (err) {
    console.warn('Firebase SDK unavailable, falling back to local account vault:', err?.message || err);
    return null;
  }
}

// --- Username & Password Helpers ---

export function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase();
}

export function validateUsername(raw) {
  const u = normalizeUsername(raw);
  if (!u) return { ok: false, error: 'Vui lòng nhập tên đăng nhập.' };
  if (u.length < 3 || u.length > 32) {
    return { ok: false, error: 'Tên đăng nhập cần từ 3 đến 32 ký tự.' };
  }
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(u)) {
    return {
      ok: false,
      error: 'Tên đăng nhập chỉ dùng chữ cái không dấu, số và ký tự . _ - (bắt đầu bằng chữ hoặc số).'
    };
  }
  return { ok: true, username: u };
}

export function validatePassword(raw) {
  const p = String(raw || '');
  if (p.length < 6) {
    return { ok: false, error: 'Mật khẩu cần ít nhất 6 ký tự.' };
  }
  if (p.length > 128) {
    return { ok: false, error: 'Mật khẩu quá dài (tối đa 128 ký tự).' };
  }
  return { ok: true, password: p };
}

function toSyntheticEmail(username) {
  return `${normalizeUsername(username)}@${SYNTHETIC_AUTH_DOMAIN}`;
}

function generateSalt() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  }
  return (Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2)).slice(0, 32);
}

// Pure-JS SHA-256 fallback for environments where crypto.subtle is unavailable (e.g., plain HTTP on LAN IP)
function sha256Fallback(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const maxWord = Math.pow(2, 32);
  const words = [];
  const utf8 = unescape(encodeURIComponent(ascii));
  const asciiBitLength = utf8.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  const padded = utf8 + '\x80';
  let padLen = padded.length;
  while (padLen % 64 - 56) padLen++;
  const full = padded + '\x00'.repeat(padLen - padded.length);
  for (let i = 0; i < full.length; i++) {
    const j = full.charCodeAt(i);
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length;) {
    const w = words.slice(j, j += 16);
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (
          w[i - 16]
          + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
          + w[i - 7]
          + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
        ) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
        + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash[7] = hash[6]; hash[6] = hash[5]; hash[5] = hash[4];
      hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2]; hash[2] = hash[1]; hash[1] = hash[0];
      hash[0] = (temp1 + temp2) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  let result = '';
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

async function hashPassword(username, password, salt) {
  const material = `hino-v1:${salt}:${normalizeUsername(username)}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    const data = new TextEncoder().encode(material);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  }
  return sha256Fallback(material);
}

// --- Local Registry & Storage Helpers ---

function readAccountsRegistry() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_REGISTRY_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    return {};
  }
}

function writeAccountsRegistry(reg) {
  try {
    localStorage.setItem(ACCOUNTS_REGISTRY_KEY, JSON.stringify(reg));
  } catch (_) {}
}

function accountStorageKey(username) {
  return ACCOUNT_DATA_PREFIX + normalizeUsername(username);
}

export function getSavedAccountSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.username) return null;
    return parsed;
  } catch (_) {
    return null;
  }
}

function setSavedAccountSession(sessionObj) {
  try {
    if (sessionObj) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionObj));
    else localStorage.removeItem(AUTH_SESSION_KEY);
  } catch (_) {}
}

// Synchronous read of cached progress for an account (used at startup to prevent flicker)
export function getCachedAccountProgressSync(sessionOrUsername) {
  const username = typeof sessionOrUsername === 'string'
    ? normalizeUsername(sessionOrUsername)
    : normalizeUsername(sessionOrUsername?.username);
  if (!username) return null;
  try {
    const raw = localStorage.getItem(accountStorageKey(username));
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

// Synchronous write of progress to an account's local vault (called immediately on every study action)
export function saveCachedAccountProgressSync(session, progressObj) {
  const username = normalizeUsername(session?.username);
  if (!username || !progressObj) return null;
  const savedAt = progressObj.savedAt || new Date().toISOString();
  const snapshot = {
    ...progressObj,
    accountUsername: username,
    savedAt
  };
  try {
    localStorage.setItem(accountStorageKey(username), JSON.stringify(snapshot));
  } catch (_) {}
  return savedAt;
}

// One-time safe migration if user had progress under the old Gmail session before this update
export function popLegacyGmailProgressIfAny() {
  try {
    const rawSession = localStorage.getItem(LEGACY_GMAIL_SESSION_KEY);
    if (!rawSession) return null;
    const oldSession = JSON.parse(rawSession);
    localStorage.removeItem(LEGACY_GMAIL_SESSION_KEY);
    if (!oldSession?.email) return null;
    const oldKey = LEGACY_GMAIL_PREFIX + String(oldSession.email).trim().toLowerCase();
    const rawProg = localStorage.getItem(oldKey);
    if (!rawProg) return null;
    return JSON.parse(rawProg);
  } catch (_) {
    try { localStorage.removeItem(LEGACY_GMAIL_SESSION_KEY); } catch (__) {}
    return null;
  }
}

function isCloudFallbackError(err) {
  const code = String(err?.code || '');
  const msg = String(err?.message || '');
  if (
    code === 'auth/operation-not-allowed' ||
    code === 'auth/admin-restricted-operation' ||
    code === 'auth/configuration-not-found' ||
    msg.includes('PASSWORD_LOGIN_DISABLED') ||
    msg.includes('OPERATION_NOT_ALLOWED')
  ) {
    cloudPasswordAuthDisabled = true;
    return true;
  }
  return (
    code === 'auth/network-request-failed' ||
    code === 'auth/internal-error' ||
    code === 'auth/unauthorized-domain' ||
    err?.name === 'TypeError' ||
    /failed to fetch|dynamically imported|network|load failed/i.test(msg)
  );
}

function mapFirebaseAuthError(err, fallbackMsg) {
  const code = String(err?.code || '');
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Tên đăng nhập này đã có người sử dụng. Hãy chọn tên khác hoặc chuyển sang Đăng nhập!';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Sai tên đăng nhập hoặc mật khẩu. Vui lòng kiểm tra lại!';
    case 'auth/weak-password':
      return 'Mật khẩu quá yếu — hãy nhập ít nhất 6 ký tự.';
    case 'auth/too-many-requests':
      return 'Bạn đã thử quá nhiều lần. Vui lòng chờ một lát rồi thử lại.';
    default:
      return fallbackMsg || err?.message || 'Đã xảy ra lỗi xác thực.';
  }
}

// --- Core Web Account Auth Operations ---

// Register a brand-new web account (username + password), optionally preserving existing guest progress!
export async function registerWebAccount({ username, password, displayName = '', initialProgress = null }) {
  const uCheck = validateUsername(username);
  if (!uCheck.ok) throw new Error(uCheck.error);
  const pCheck = validatePassword(password);
  if (!pCheck.ok) throw new Error(pCheck.error);

  const cleanUser = uCheck.username;
  const cleanName = String(displayName || '').trim() || cleanUser;
  const reg = readAccountsRegistry();

  let cloudUid = '';
  let mode = 'local';
  let pendingCloudMigration = false;

  // 1. Try Firebase Email/Password registration first for cross-device sync
  if (getFirebaseConfig() && !cloudPasswordAuthDisabled) {
    try {
      const fb = await ensureFirebase();
      if (fb) {
        const cred = await fb.mods.authMod.createUserWithEmailAndPassword(
          fb.auth,
          toSyntheticEmail(cleanUser),
          pCheck.password
        );
        cloudUid = cred.user.uid;
        mode = 'cloud';
        try {
          await fb.mods.authMod.updateProfile(cred.user, { displayName: cleanName });
        } catch (_) {}
      }
    } catch (err) {
      if (err?.code === 'auth/email-already-in-use') {
        throw new Error(mapFirebaseAuthError(err));
      }
      if (isCloudFallbackError(err)) {
        mode = 'local';
        pendingCloudMigration = true;
      } else {
        throw new Error(mapFirebaseAuthError(err, 'Không thể tạo tài khoản lúc này.'));
      }
    }
  } else {
    pendingCloudMigration = !!getFirebaseConfig();
  }

  // If falling back to local mode, make sure username is not already taken locally
  if (mode === 'local' && reg[cleanUser]) {
    throw new Error('Tên đăng nhập này đã tồn tại trên thiết bị! Hãy chọn tên khác hoặc chuyển sang Đăng nhập.');
  }

  // 2. Store salted password hash in local registry (enables instant offline login too)
  const salt = generateSalt();
  const passwordHash = await hashPassword(cleanUser, pCheck.password, salt);
  const nowIso = new Date().toISOString();

  reg[cleanUser] = {
    username: cleanUser,
    displayName: cleanName,
    salt,
    passwordHash,
    mode,
    uid: cloudUid || `local_${cleanUser}`,
    pendingCloudMigration,
    createdAt: nowIso,
    updatedAt: nowIso
  };
  writeAccountsRegistry(reg);

  const session = {
    uid: reg[cleanUser].uid,
    username: cleanUser,
    displayName: cleanName,
    mode,
    createdAt: nowIso
  };
  setSavedAccountSession(session);

  // 3. Immediately commit initial progress (preserves existing device progress if any!)
  if (initialProgress) {
    const toSave = {
      ...initialProgress,
      userName: initialProgress.userName || cleanName,
      accountUsername: cleanUser,
      savedAt: nowIso
    };
    await commitAccountProgress(session, toSave);
  }

  return session;
}

// Sign in to an existing web account (username + password) and return its session
export async function loginWebAccount({ username, password }) {
  const uCheck = validateUsername(username);
  if (!uCheck.ok) throw new Error(uCheck.error);
  const pCheck = validatePassword(password);
  if (!pCheck.ok) throw new Error(pCheck.error);

  const cleanUser = uCheck.username;
  const reg = readAccountsRegistry();
  const localRecord = reg[cleanUser] || null;

  // 1. Try Firebase Email/Password sign-in first for cross-device sync
  if (getFirebaseConfig() && !cloudPasswordAuthDisabled) {
    try {
      const fb = await ensureFirebase();
      if (fb) {
        const cred = await fb.mods.authMod.signInWithEmailAndPassword(
          fb.auth,
          toSyntheticEmail(cleanUser),
          pCheck.password
        );
        const u = cred.user;
        // v147: Warm up Firebase Auth ID token immediately so first Firestore read on a new device never races
        try { await u.getIdToken(false); } catch (_) {}
        const displayName = u.displayName || localRecord?.displayName || cleanUser;

        // Refresh local credential cache so offline login stays in sync
        const salt = localRecord?.salt || generateSalt();
        const passwordHash = await hashPassword(cleanUser, pCheck.password, salt);
        const nowIso = new Date().toISOString();
        reg[cleanUser] = {
          ...(localRecord || {}),
          username: cleanUser,
          displayName,
          salt,
          passwordHash,
          mode: 'cloud',
          uid: u.uid,
          pendingCloudMigration: false,
          createdAt: localRecord?.createdAt || nowIso,
          updatedAt: nowIso
        };
        writeAccountsRegistry(reg);

        const session = {
          uid: u.uid,
          username: cleanUser,
          displayName,
          mode: 'cloud'
        };
        setSavedAccountSession(session);
        return session;
      }
    } catch (err) {
      const code = String(err?.code || '');
      // Check if this was a local-only account waiting to migrate to cloud once Firebase Email/Password was turned on
      if (
        (code === 'auth/invalid-credential' || code === 'auth/user-not-found') &&
        localRecord &&
        localRecord.pendingCloudMigration
      ) {
        const candidateHash = await hashPassword(cleanUser, pCheck.password, localRecord.salt);
        if (candidateHash === localRecord.passwordHash) {
          try {
            const fb = await ensureFirebase();
            const cred = await fb.mods.authMod.createUserWithEmailAndPassword(
              fb.auth,
              toSyntheticEmail(cleanUser),
              pCheck.password
            );
            const u = cred.user;
            const displayName = localRecord.displayName || cleanUser;
            try { await fb.mods.authMod.updateProfile(u, { displayName }); } catch (_) {}
            reg[cleanUser] = {
              ...localRecord,
              mode: 'cloud',
              uid: u.uid,
              pendingCloudMigration: false,
              updatedAt: new Date().toISOString()
            };
            writeAccountsRegistry(reg);
            const session = { uid: u.uid, username: cleanUser, displayName, mode: 'cloud' };
            setSavedAccountSession(session);
            // Push existing local progress up to Firestore immediately!
            const localProg = getCachedAccountProgressSync(cleanUser);
            if (localProg) {
              try { await commitAccountProgress(session, localProg); } catch (_) {}
            }
            return session;
          } catch (_) {
            // Fall through to local login below
          }
        }
      }

      if (!isCloudFallbackError(err)) {
        throw new Error(mapFirebaseAuthError(err, 'Sai tên đăng nhập hoặc mật khẩu.'));
      }
    }
  }

  // 2. Local Account Vault Authentication (when offline or Firebase Email/Password not enabled yet)
  if (!localRecord) {
    throw new Error('Không tìm thấy tài khoản này. Kiểm tra lại tên đăng nhập hoặc bấm "Tạo tài khoản mới"!');
  }

  const candidateHash = await hashPassword(cleanUser, pCheck.password, localRecord.salt);
  if (candidateHash !== localRecord.passwordHash) {
    throw new Error('Mật khẩu không đúng. Vui lòng thử lại!');
  }

  const session = {
    uid: localRecord.uid || `local_${cleanUser}`,
    username: cleanUser,
    displayName: localRecord.displayName || cleanUser,
    mode: localRecord.mode === 'cloud' && !cloudPasswordAuthDisabled ? 'cloud' : 'local'
  };
  setSavedAccountSession(session);
  return session;
}

// Change password for currently signed-in account
export async function changeWebAccountPassword({ currentPassword, newPassword }) {
  const session = getSavedAccountSession();
  if (!session?.username) throw new Error('Bạn chưa đăng nhập.');
  const pCheck = validatePassword(newPassword);
  if (!pCheck.ok) throw new Error(pCheck.error);

  const cleanUser = normalizeUsername(session.username);
  const reg = readAccountsRegistry();
  const rec = reg[cleanUser];

  if (rec) {
    const oldHash = await hashPassword(cleanUser, String(currentPassword || ''), rec.salt);
    if (oldHash !== rec.passwordHash) {
      throw new Error('Mật khẩu hiện tại không đúng.');
    }
  }

  if (session.mode === 'cloud' && !cloudPasswordAuthDisabled) {
    try {
      const fb = await ensureFirebase();
      if (fb) {
        await fb.auth.authStateReady();
        if (fb.auth.currentUser) {
          const cred = fb.mods.authMod.EmailAuthProvider.credential(
            toSyntheticEmail(cleanUser),
            String(currentPassword || '')
          );
          await fb.mods.authMod.reauthenticateWithCredential(fb.auth.currentUser, cred);
          await fb.mods.authMod.updatePassword(fb.auth.currentUser, pCheck.password);
        }
      }
    } catch (err) {
      if (!isCloudFallbackError(err)) {
        throw new Error(mapFirebaseAuthError(err, 'Không thể đổi mật khẩu trên Cloud.'));
      }
    }
  }

  const newSalt = generateSalt();
  const newHash = await hashPassword(cleanUser, pCheck.password, newSalt);
  reg[cleanUser] = {
    ...(rec || { username: cleanUser, displayName: session.displayName || cleanUser, uid: session.uid, mode: session.mode }),
    salt: newSalt,
    passwordHash: newHash,
    updatedAt: new Date().toISOString()
  };
  writeAccountsRegistry(reg);
  return true;
}

export async function signOutAccount() {
  const cur = getSavedAccountSession();
  if (cur?.mode === 'cloud') {
    try {
      const fb = await ensureFirebase();
      if (fb) await fb.mods.authMod.signOut(fb.auth);
    } catch (_) {}
  }
  setSavedAccountSession(null);
}

const VOCAB_RANK = { new: 0, learning: 1, mastered: 2 };

// Conflict-safe cumulative merger when 2 different devices/tabs diverge on the same account.
// Never deletes completed days, XP, custom words, page scores, drafts, notes, or stickers from either device!
export function mergeProgressSnapshots(localProg, cloudProg) {
  if (!localProg) return cloudProg ? JSON.parse(JSON.stringify(cloudProg)) : null;
  if (!cloudProg) return JSON.parse(JSON.stringify(localProg));

  const localTs = Date.parse(localProg.savedAt || 0) || 0;
  const cloudTs = Date.parse(cloudProg.savedAt || 0) || 0;
  const localResetTs = Date.parse(localProg.resetAt || 0) || 0;
  const cloudResetTs = Date.parse(cloudProg.resetAt || 0) || 0;

  // Respect an intentional full progress reset if it is strictly newer than the other device's last save
  if (localResetTs > cloudTs && localResetTs >= cloudResetTs) {
    return JSON.parse(JSON.stringify(localProg));
  }
  if (cloudResetTs > localTs && cloudResetTs > localResetTs) {
    return JSON.parse(JSON.stringify(cloudProg));
  }

  const newer = localTs >= cloudTs ? localProg : cloudProg;
  const older = localTs >= cloudTs ? cloudProg : localProg;

  const unionArr = (a, b) => [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])];

  // Merge customVocab by normalized word (NOT just id!) so 2 devices adding words independently NEVER overwrite each other
  const customByWord = new Map();
  const usedIds = new Set();
  let maxCustomId = 65;
  const recordWord = (v, isNewer) => {
    if (!v) return;
    const rawWord = String(v.word || '').trim().toLowerCase();
    const key = rawWord || `id:${v.id}`;
    const numId = Number(v.id);
    if (Number.isFinite(numId) && numId > maxCustomId) maxCustomId = numId;
    if (!customByWord.has(key)) {
      customByWord.set(key, { ...v });
    } else if (isNewer) {
      const prev = customByWord.get(key);
      // Combine extraSenses cleanly if both devices added senses to the same word
      const prevExtras = Array.isArray(prev.extraSenses) ? prev.extraSenses : [];
      const nextExtras = Array.isArray(v.extraSenses) ? v.extraSenses : [];
      const seenMeanings = new Set([String(v.meaning || '').trim().toLowerCase()]);
      const combinedExtras = [];
      for (const s of [...nextExtras, ...prevExtras]) {
        const m = String(s?.meaning || '').trim().toLowerCase();
        if (m && !seenMeanings.has(m)) {
          seenMeanings.add(m);
          combinedExtras.push(s);
        }
      }
      customByWord.set(key, { ...prev, ...v, extraSenses: combinedExtras });
    }
  };
  for (const v of (Array.isArray(older.customVocab) ? older.customVocab : [])) recordWord(v, false);
  for (const v of (Array.isArray(newer.customVocab) ? newer.customVocab : [])) recordWord(v, true);
  // v144 Fix BUG A: Guarantee unique numeric IDs & NEVER collide with deletedVocabIds (so new words from another device never get hidden!)
  const mergedDeletedSet = new Set(unionArr(older.deletedVocabIds, newer.deletedVocabIds));
  const mergedCustomVocab = [];
  for (const item of customByWord.values()) {
    let cid = Number(item.id);
    if (!Number.isFinite(cid) || cid <= 65 || usedIds.has(cid) || mergedDeletedSet.has(cid)) {
      do { maxCustomId += 1; } while (usedIds.has(maxCustomId) || mergedDeletedSet.has(maxCustomId));
      cid = maxCustomId;
    }
    usedIds.add(cid);
    mergedCustomVocab.push({ ...item, id: cid });
  }

  // Merge vocabStatus keeping highest mastery rank ('new' < 'learning' < 'mastered')
  const mergedVocabStatus = { ...(older.vocabStatus || {}) };
  for (const [k, st] of Object.entries(newer.vocabStatus || {})) {
    const prevRank = VOCAB_RANK[mergedVocabStatus[k]] ?? -1;
    const nextRank = VOCAB_RANK[st] ?? 0;
    mergedVocabStatus[k] = nextRank >= prevRank ? st : mergedVocabStatus[k];
  }

  // Merge vocabOverrides (newer wins per word id)
  const mergedVocabOverrides = { ...(older.vocabOverrides || {}), ...(newer.vocabOverrides || {}) };

  // v155: Merge vocabMasteryStats (SRS correctStreak, auto-mastery & masteredReviewWrongs) across devices
  const mergedMasteryStats = {};
  const statIds = new Set([
    ...Object.keys(older.vocabMasteryStats || {}),
    ...Object.keys(newer.vocabMasteryStats || {})
  ]);
  for (const sid of statIds) {
    const oS = older.vocabMasteryStats?.[sid] || null;
    const nS = newer.vocabMasteryStats?.[sid] || null;
    if (!oS) { mergedMasteryStats[sid] = { ...nS }; continue; }
    if (!nS) { mergedMasteryStats[sid] = { ...oS }; continue; }
    const oTs = Date.parse(oS.updatedAt || oS.lastCorrectAt || 0) || 0;
    const nTs = Date.parse(nS.updatedAt || nS.lastCorrectAt || 0) || 0;
    const primary = nTs >= oTs ? nS : oS;
    const secondary = nTs >= oTs ? oS : nS;
    mergedMasteryStats[sid] = {
      ...secondary,
      ...primary,
      totalCorrect: Math.max(Number(oS.totalCorrect) || 0, Number(nS.totalCorrect) || 0)
    };
  }

  // v164: Merge dailyHistory (7-day+ XP & exercise chart) keeping the higher count per date key
  const mergedDailyHistory = {};
  const dKeys = new Set([
    ...Object.keys(older.dailyHistory || {}),
    ...Object.keys(newer.dailyHistory || {})
  ]);
  for (const dk of dKeys) {
    const oD = older.dailyHistory?.[dk] || {};
    const nD = newer.dailyHistory?.[dk] || {};
    mergedDailyHistory[dk] = {
      xp: Math.max(Number(oD.xp) || 0, Number(nD.xp) || 0),
      exercises: Math.max(Number(oD.exercises) || 0, Number(nD.exercises) || 0),
      words: Math.max(Number(oD.words) || 0, Number(nD.words) || 0)
    };
  }

  // Merge unitNotes (keep non-empty notes from both; newer wins if both non-empty)
  const mergedUnitNotes = { ...(older.unitNotes || {}) };
  for (const [k, note] of Object.entries(newer.unitNotes || {})) {
    if (String(note || '').trim() || !String(mergedUnitNotes[k] || '').trim()) {
      mergedUnitNotes[k] = note;
    }
  }

  // Deep-merge bookDrafts per unit & per exercise item key (never lose filled answers from another device)
  const mergedBookDrafts = {};
  const unitIds = new Set([...Object.keys(older.bookDrafts || {}), ...Object.keys(newer.bookDrafts || {})]);
  for (const uid of unitIds) {
    const oDraft = older.bookDrafts?.[uid] || {};
    const nDraft = newer.bookDrafts?.[uid] || {};
    const comb = { ...oDraft };
    for (const [key, val] of Object.entries(nDraft)) {
      if (String(val || '').trim() || !String(comb[key] || '').trim()) {
        comb[key] = val;
      }
    }
    mergedBookDrafts[uid] = comb;
  }

  // Merge pageScores keeping the higher score per page
  const mergedPageScores = { ...(older.pageScores || {}) };
  for (const [pg, sc] of Object.entries(newer.pageScores || {})) {
    const prev = mergedPageScores[pg];
    if (!prev || (sc?.score || 0) >= (prev?.score || 0)) {
      mergedPageScores[pg] = sc;
    }
  }

  // Merge errors by id (preserve custom errors from both devices, keep resolved=true if resolved on either)
  const errMap = new Map();
  for (const e of (Array.isArray(older.errors) ? older.errors : [])) {
    if (e && e.id) errMap.set(e.id, { ...e });
  }
  for (const e of (Array.isArray(newer.errors) ? newer.errors : [])) {
    if (e && e.id) {
      const prev = errMap.get(e.id);
      errMap.set(e.id, prev ? { ...prev, ...e, resolved: !!(prev.resolved || e.resolved) } : { ...e });
    }
  }

  const sameDay = older.lastActiveDate && newer.lastActiveDate && older.lastActiveDate === newer.lastActiveDate;
  // A background XP sync can be newer than the last actual study interaction.
  const latestSession = (Date.parse(newer.studySession?.updatedAt) || 0) >= (Date.parse(older.studySession?.updatedAt) || 0)
    ? newer.studySession || older.studySession
    : older.studySession;

  // Merge aiConfig (Gemini API Key, Chat Model & latest AI TTS Voice Model) across devices
  const oAi = older.aiConfig && typeof older.aiConfig === 'object' ? older.aiConfig : {};
  const nAi = newer.aiConfig && typeof newer.aiConfig === 'object' ? newer.aiConfig : {};
  const oAiTs = Date.parse(oAi.updatedAt || 0) || 0;
  const nAiTs = Date.parse(nAi.updatedAt || 0) || 0;
  const primaryAi = nAiTs >= oAiTs ? nAi : oAi;
  const fallbackAi = nAiTs >= oAiTs ? oAi : nAi;
  const sanitizeTtsId = (id) => {
    const s = String(id || '').trim();
    if (!s) return '';
    return /3\.1-flash-tts/i.test(s) ? 'gemini-3.8-flash-lite-tts' : s;
  };
  const mergedAiConfig = {
    geminiApiKey: String(primaryAi.geminiApiKey || fallbackAi.geminiApiKey || '').trim(),
    geminiModel: String(primaryAi.geminiModel || fallbackAi.geminiModel || '').trim(),
    geminiTtsModel: sanitizeTtsId(primaryAi.geminiTtsModel) || sanitizeTtsId(fallbackAi.geminiTtsModel) || '',
    updatedAt: primaryAi.updatedAt || fallbackAi.updatedAt || ''
  };

  return {
    ...older,
    ...newer,
    userName: newer.userName || older.userName || '',
    aiConfig: mergedAiConfig,
    xp: Math.max(Number(older.xp) || 0, Number(newer.xp) || 0),
    dailyXp: sameDay ? Math.max(Number(older.dailyXp) || 0, Number(newer.dailyXp) || 0) : (Number(newer.dailyXp) || 0),
    streak: sameDay ? Math.max(Number(older.streak) || 1, Number(newer.streak) || 1) : (Number(newer.streak) || 1),
    todayVocabActions: sameDay ? Math.max(Number(older.todayVocabActions) || 0, Number(newer.todayVocabActions) || 0) : (Number(newer.todayVocabActions) || 0),
    todayStudyActions: sameDay ? Math.max(Number(older.todayStudyActions) || 0, Number(newer.todayStudyActions) || 0) : (Number(newer.todayStudyActions) || 0),
    completedDays: unionArr(older.completedDays, newer.completedDays),
    completedComm: unionArr(older.completedComm, newer.completedComm),
    savedIdiomIds: unionArr(older.savedIdiomIds, newer.savedIdiomIds),
    rememberedIdiomIds: unionArr(older.rememberedIdiomIds, newer.rememberedIdiomIds),
    unlockedStickers: unionArr(older.unlockedStickers, newer.unlockedStickers),
    deletedVocabIds: unionArr(older.deletedVocabIds, newer.deletedVocabIds),
    customVocab: mergedCustomVocab,
    vocabStatus: mergedVocabStatus,
    vocabOverrides: mergedVocabOverrides,
    vocabMasteryStats: mergedMasteryStats,
    dailyHistory: mergedDailyHistory,
    unitNotes: mergedUnitNotes,
    bookDrafts: mergedBookDrafts,
    studySession: latestSession || null,
    pageScores: mergedPageScores,
    errors: [...errMap.values()],
    savedAt: new Date(Math.max(localTs, cloudTs, Date.now())).toISOString()
  };
}

// Lossless Firestore sanitizer: Firestore forbids nested arrays (Array directly inside Array) and undefined/NaN.
function encodeForFirestore(val) {
  if (val === undefined) return null;
  if (val === null || typeof val === 'boolean' || typeof val === 'string') return val;
  if (typeof val === 'number') return Number.isFinite(val) ? val : null;
  if (Array.isArray(val)) {
    return val.map(item => {
      if (Array.isArray(item)) {
        return { __hinoNestedArr: encodeForFirestore(item) };
      }
      return encodeForFirestore(item);
    });
  }
  if (typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      if (v === undefined) continue;
      out[k] = encodeForFirestore(v);
    }
    return out;
  }
  return null;
}

function decodeFromFirestore(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (Array.isArray(val)) {
    return val.map(item => decodeFromFirestore(item));
  }
  const keys = Object.keys(val);
  if (keys.length === 1 && keys[0] === '__hinoNestedArr' && Array.isArray(val.__hinoNestedArr)) {
    return decodeFromFirestore(val.__hinoNestedArr);
  }
  const out = {};
  for (const [k, v] of Object.entries(val)) {
    out[k] = decodeFromFirestore(v);
  }
  return out;
}

// Load saved progress for a signed-in account (Cloud Firestore + local vault, smart-merging if both diverged)
export async function loadAccountProgress(session) {
  const username = normalizeUsername(session?.username);
  if (!username) return null;

  if (session.mode === 'cloud' && !cloudPasswordAuthDisabled) {
    try {
      const fb = await ensureFirebase();
      if (fb && session.uid) {
        // Wait for Firebase Auth to finish hydrating its session token before reading Firestore
        if (typeof fb.auth.authStateReady === 'function') {
          await fb.auth.authStateReady();
        }
        if (fb.auth.currentUser && fb.auth.currentUser.uid === session.uid) {
          const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid);
          const readFreshDoc = async () => {
            if (typeof fb.mods.fsMod.getDocFromServer === 'function') {
              try { return await fb.mods.fsMod.getDocFromServer(ref); } catch (_) {}
            }
            return await fb.mods.fsMod.getDoc(ref);
          };
          const snap = await readFreshDoc();
          if (snap.exists()) {
            const rawCloudData = snap.data()?.progress || null;
            const cloudData = rawCloudData ? decodeFromFirestore(rawCloudData) : null;
            if (cloudData) {
              lastCloudLoadStatus = { ok: true, source: 'cloud', error: '' };
              const localData = getCachedAccountProgressSync(username);
              const cloudSavedAt = cloudData.savedAt || '';
              lastKnownCloudSavedAtByUser.set(username, cloudSavedAt);

              // If no local cache yet or exact same timestamp, use cloud directly
              if (!localData || localData.savedAt === cloudSavedAt) {
                saveCachedAccountProgressSync(session, cloudData);
                return cloudData;
              }

              // Both local and cloud exist -> smart cumulative merge so zero work is lost!
              const merged = mergeProgressSnapshots(localData, cloudData);
              saveCachedAccountProgressSync(session, merged);
              const localTs = Date.parse(localData.savedAt || 0) || 0;
              const cloudTs = Date.parse(cloudSavedAt || 0) || 0;
              const localAddedData =
                (merged.customVocab?.length || 0) > (cloudData.customVocab?.length || 0) ||
                (Number(merged.xp) || 0) > (Number(cloudData.xp) || 0) ||
                (merged.completedDays?.length || 0) > (cloudData.completedDays?.length || 0) ||
                (merged.completedComm?.length || 0) > (cloudData.completedComm?.length || 0) ||
                Object.keys(merged.vocabStatus || {}).length > Object.keys(cloudData.vocabStatus || {}).length ||
                (merged.aiConfig?.geminiApiKey && merged.aiConfig.geminiApiKey !== (cloudData.aiConfig?.geminiApiKey || '')) ||
                (merged.aiConfig?.geminiTtsModel && merged.aiConfig.geminiTtsModel !== (cloudData.aiConfig?.geminiTtsModel || ''));
              if (localTs > cloudTs || localAddedData) {
                commitAccountProgress(session, merged, { skipRemoteMerge: true }).catch(() => {});
              }
              return merged;
            }
          }
          lastCloudLoadStatus = { ok: true, source: 'empty', error: '' };
        } else {
          lastCloudLoadStatus = { ok: false, source: 'local', error: 'Phiên đăng nhập Firebase Cloud chưa xác thực hoặc đã hết hạn — hãy đăng xuất rồi đăng nhập lại.' };
        }
      } else {
        lastCloudLoadStatus = { ok: false, source: 'local', error: 'Không kết nối được Firebase SDK.' };
      }
    } catch (err) {
      const errMsg = (err?.code ? `[${err.code}] ` : '') + (err?.message || 'Lỗi đọc dữ liệu từ Firestore.');
      lastCloudLoadStatus = { ok: false, source: 'local', error: errMsg };
      console.warn('Firestore load fallback to local:', err);
    }
  } else {
    lastCloudLoadStatus = { ok: true, source: 'local', error: '' };
  }

  return getCachedAccountProgressSync(username);
}

// Commit progress snapshot to account's local vault and (when in cloud mode) Firestore.
// Checks if another device pushed newer data since our last sync; if so, auto-merges so nothing is overwritten!
export async function commitAccountProgress(session, progressObj, { skipRemoteMerge = false, forcePull = false } = {}) {
  const username = normalizeUsername(session?.username);
  if (!username || !progressObj) return null;

  let finalProgress = {
    ...progressObj,
    accountUsername: username,
    savedAt: new Date().toISOString()
  };
  // Write immediately to local account vault synchronously so instant reload/F5 never loses new words
  saveCachedAccountProgressSync(session, finalProgress);
  const cachedAtStart = finalProgress.savedAt;
  let mergedWithRemote = false;
  let cloudSynced = session.mode !== 'cloud';
  let cloudError = '';

  if (session.mode === 'cloud' && !cloudPasswordAuthDisabled) {
    try {
      const fb = await ensureFirebase();
      if (!fb || !session.uid) {
        cloudError = 'Không kết nối được máy chủ đồng bộ Cloud (mới lưu trên thiết bị này).';
      } else {
        if (typeof fb.auth.authStateReady === 'function') {
          await fb.auth.authStateReady();
        }
        if (!fb.auth.currentUser || fb.auth.currentUser.uid !== session.uid) {
          cloudError = 'Phiên đăng nhập Cloud đã hết hạn — hãy đăng xuất rồi đăng nhập lại để đồng bộ lên máy khác.';
        } else {
          const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid);

          // Conflict check: always fetch fresh server doc and cumulatively merge any vocab/XP/AI voice changes from other devices!
          // v147: Never swallow pre-write read errors — if we cannot verify Cloud state, abort write & auto-retry so Cloud is never overwritten unmerged.
          if (!skipRemoteMerge) {
            let remoteSnap = null;
            if (typeof fb.mods.fsMod.getDocFromServer === 'function') {
              try { remoteSnap = await fb.mods.fsMod.getDocFromServer(ref); } catch (_) {}
            }
            if (!remoteSnap) {
              remoteSnap = await fb.mods.fsMod.getDoc(ref);
            }
            if (remoteSnap.exists()) {
              const rawRemoteProg = remoteSnap.data()?.progress || null;
              const remoteProg = rawRemoteProg ? decodeFromFirestore(rawRemoteProg) : null;
              if (remoteProg) {
                // v143: Always cumulatively merge with fresh server snapshot so cross-device words/XP/progress are NEVER missed or overwritten
                finalProgress = mergeProgressSnapshots(finalProgress, remoteProg);
                finalProgress.accountUsername = username;
                finalProgress.savedAt = new Date().toISOString();
                mergedWithRemote = true;
              }
            }
          }

          const rawClone = JSON.parse(JSON.stringify(finalProgress));
          // v143: Guard against Firestore 1MB doc limit caused by oversized base64 userAvatar
          if (typeof rawClone.userAvatar === 'string' && rawClone.userAvatar.length > 180000) {
            const approxBytes = JSON.stringify(rawClone).length;
            if (approxBytes > 750000) rawClone.userAvatar = '';
          }
          const cleanSnapshot = encodeForFirestore(rawClone);
          // v144 Fix BUG B: Atomic write of already-merged snapshot (no deep-merge ghost keys)
          await fb.mods.fsMod.setDoc(ref, {
            username,
            displayName: session.displayName || finalProgress.userName || username,
            updatedAt: finalProgress.savedAt,
            progress: cleanSnapshot
          });
          lastKnownCloudSavedAtByUser.set(username, finalProgress.savedAt);
          cloudSynced = true;
        }
      }
    } catch (err) {
      cloudError = (err?.code ? `[${err.code}] ` : '') + (err?.message || 'Lỗi ghi dữ liệu lên Cloud (mới lưu trên thiết bị này).');
      console.warn('Firestore save warning (saved locally):', err);
    }
  }

  // Preserve edits made while the cloud write was in flight.
  if (getCachedAccountProgressSync(username)?.savedAt === cachedAtStart) {
    saveCachedAccountProgressSync(session, finalProgress);
  }

  // Also update account metadata timestamp
  try {
    const reg = readAccountsRegistry();
    if (reg[username]) {
      reg[username].displayName = finalProgress.userName || reg[username].displayName || username;
      reg[username].updatedAt = finalProgress.savedAt;
      writeAccountsRegistry(reg);
    }
  } catch (_) {}

  return { savedAt: finalProgress.savedAt, mergedProgress: mergedWithRemote ? finalProgress : null, cloudSynced, cloudError };
}

// List usernames that have previously signed in on this device (for quick username pre-fill ONLY; still requires password!)
export function listKnownDeviceAccounts() {
  const reg = readAccountsRegistry();
  const list = [];
  for (const key of Object.keys(reg)) {
    const rec = reg[key];
    if (!rec?.username) continue;
    const prog = getCachedAccountProgressSync(rec.username) || {};
    list.push({
      username: rec.username,
      displayName: rec.displayName || prog.userName || rec.username,
      mode: rec.mode || 'local',
      xp: prog.xp || 0,
      daysDone: Array.isArray(prog.completedDays) ? prog.completedDays.length : 0,
      savedAt: prog.savedAt || rec.updatedAt || null
    });
  }
  return list.sort((a, b) => (Date.parse(b.savedAt || 0) || 0) - (Date.parse(a.savedAt || 0) || 0));
}

// v118: Lightweight server pull when returning to a tab on another device so new words & AI voice model sync automatically.
export async function pullLatestCloudProgress(session, currentLocalProg) {
  const username = normalizeUsername(session?.username);
  if (!username || session?.mode !== 'cloud' || cloudPasswordAuthDisabled) {
    return { changed: false, mergedProgress: null };
  }
  try {
    const fb = await ensureFirebase();
    if (!fb || !session.uid) return { changed: false, mergedProgress: null };
    if (typeof fb.auth.authStateReady === 'function') {
      await fb.auth.authStateReady();
    }
    if (!fb.auth.currentUser || fb.auth.currentUser.uid !== session.uid) {
      return { changed: false, mergedProgress: null };
    }
    const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid);
    let snap = null;
    if (typeof fb.mods.fsMod.getDocFromServer === 'function') {
      try { snap = await fb.mods.fsMod.getDocFromServer(ref); } catch (_) {}
    }
    if (!snap) snap = await fb.mods.fsMod.getDoc(ref);
    if (!snap.exists()) return { changed: false, mergedProgress: null };
    const rawCloud = snap.data()?.progress || null;
    const cloudProg = rawCloud ? decodeFromFirestore(rawCloud) : null;
    if (!cloudProg) return { changed: false, mergedProgress: null };
    const remoteSavedAt = cloudProg.savedAt || '';
    const knownSavedAt = lastKnownCloudSavedAtByUser.get(username) || '';
    const localVocabLen = Array.isArray(currentLocalProg?.customVocab) ? currentLocalProg.customVocab.length : 0;
    const remoteVocabLen = Array.isArray(cloudProg.customVocab) ? cloudProg.customVocab.length : 0;
    const remoteAiChanged =
      (cloudProg.aiConfig?.geminiApiKey && cloudProg.aiConfig.geminiApiKey !== (currentLocalProg?.aiConfig?.geminiApiKey || '')) ||
      (cloudProg.aiConfig?.geminiTtsModel && cloudProg.aiConfig.geminiTtsModel !== (currentLocalProg?.aiConfig?.geminiTtsModel || '')) ||
      (cloudProg.aiConfig?.geminiModel && cloudProg.aiConfig.geminiModel !== (currentLocalProg?.aiConfig?.geminiModel || ''));
    const localXp = Number(currentLocalProg?.xp) || 0;
    const remoteXp = Number(cloudProg.xp) || 0;
    const localDays = Array.isArray(currentLocalProg?.completedDays) ? currentLocalProg.completedDays.length : 0;
    const remoteDays = Array.isArray(cloudProg.completedDays) ? cloudProg.completedDays.length : 0;
    const localComm = Array.isArray(currentLocalProg?.completedComm) ? currentLocalProg.completedComm.length : 0;
    const remoteComm = Array.isArray(cloudProg.completedComm) ? cloudProg.completedComm.length : 0;
    const localStatusLen = Object.keys(currentLocalProg?.vocabStatus || {}).length;
    const remoteStatusLen = Object.keys(cloudProg.vocabStatus || {}).length;
    const localWordKeys = (Array.isArray(currentLocalProg?.customVocab) ? currentLocalProg.customVocab : []).map(v => String(v?.word || '').toLowerCase()).sort().join('|');
    const remoteWordKeys = (Array.isArray(cloudProg.customVocab) ? cloudProg.customVocab : []).map(v => String(v?.word || '').toLowerCase()).sort().join('|');
    const sameContent =
      remoteSavedAt && remoteSavedAt === knownSavedAt &&
      remoteVocabLen === localVocabLen &&
      remoteWordKeys === localWordKeys &&
      remoteXp === localXp &&
      remoteDays === localDays &&
      remoteComm === localComm &&
      remoteStatusLen === localStatusLen &&
      !remoteAiChanged;
    if (sameContent) {
      return { changed: false, mergedProgress: null };
    }
    const merged = mergeProgressSnapshots(currentLocalProg || getCachedAccountProgressSync(username), cloudProg);
    lastKnownCloudSavedAtByUser.set(username, remoteSavedAt || merged.savedAt);
    saveCachedAccountProgressSync(session, merged);
    return { changed: true, mergedProgress: merged };
  } catch (_) {
    return { changed: false, mergedProgress: null };
  }
}


// ============================================================================
// v169: CROSS-DEVICE CLOUD TTS AUDIO CACHE (Firestore hino_users/{uid}/tts_clips)
// ============================================================================
let cloudTtsSubcollectionDenied = false;

function hashTtsClipKey(clipKey) {
  const s = String(clipKey || '');
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return 'c_' + (h1 >>> 0).toString(36) + '_' + (h2 >>> 0).toString(36);
}

function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToArrayBuffer(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

export async function cloudGetTtsClip(clipKey) {
  if (cloudTtsSubcollectionDenied || !isCloudSyncEnabled()) return null;
  const session = getSavedAccountSession();
  if (!session || session.mode !== 'cloud' || !session.uid) return null;
  try {
    const fb = await ensureFirebase();
    if (!fb || !fb.auth.currentUser || fb.auth.currentUser.uid !== session.uid) return null;
    const docId = hashTtsClipKey(clipKey);
    const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid, 'tts_clips', docId);
    const snap = await fb.mods.fsMod.getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    if (!data?.b64 || typeof data.b64 !== 'string') return null;
    return base64ToArrayBuffer(data.b64);
  } catch (err) {
    const code = String(err?.code || '');
    if (code.includes('permission-denied')) cloudTtsSubcollectionDenied = true;
    return null;
  }
}

export async function cloudSaveTtsClip(clipKey, wavArrayBuffer) {
  if (cloudTtsSubcollectionDenied || !isCloudSyncEnabled() || !wavArrayBuffer) return false;
  // Keep well under Firestore 1MB doc limit (~550KB raw WAV => ~733KB base64)
  if (wavArrayBuffer.byteLength <= 44 || wavArrayBuffer.byteLength > 550000) return false;
  const session = getSavedAccountSession();
  if (!session || session.mode !== 'cloud' || !session.uid) return false;
  try {
    const fb = await ensureFirebase();
    if (!fb || !fb.auth.currentUser || fb.auth.currentUser.uid !== session.uid) return false;
    const docId = hashTtsClipKey(clipKey);
    const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid, 'tts_clips', docId);
    await fb.mods.fsMod.setDoc(ref, {
      key: String(clipKey || '').slice(0, 240),
      b64: arrayBufferToBase64(wavArrayBuffer),
      updatedAt: new Date().toISOString()
    });
    return true;
  } catch (err) {
    const code = String(err?.code || '');
    if (code.includes('permission-denied')) cloudTtsSubcollectionDenied = true;
    return false;
  }
}

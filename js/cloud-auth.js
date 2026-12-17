// HiNo English — Gmail Account Auth, 1-Minute Auto-Save & Firebase Cloud Sync
// Supports BOTH:
// 1. Real Google Sign-In (OAuth) + Cloud Firestore sync across ALL devices (when Firebase Web Config is provided)
// 2. Instant Local Gmail Account Vault (per-Gmail isolated profiles on this browser if Firebase isn't configured yet)

const AUTH_SESSION_KEY = 'hino_active_gmail_session_v1';
const FIREBASE_CFG_KEY = 'hino_firebase_web_config_v1';
const ACCOUNT_DATA_PREFIX = 'hino_gmail_progress_v1_';

// Public Firebase Web App config for zero-setup Google Sign-In & cross-device Firestore sync
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBSmxnIFRBdvqjkHau8TxopUTK6mePQrCA",
  authDomain: "eng-hino.firebaseapp.com",
  projectId: "eng-hino",
  storageBucket: "eng-hino.firebasestorage.app",
  messagingSenderId: "155800430405",
  appId: "1:155800430405:web:ada456aa7f2e19bee4c02c",
  measurementId: "G-44NLF39NHV"
};

export function hasBuiltInFirebaseConfig() {
  return !!(DEFAULT_FIREBASE_CONFIG && DEFAULT_FIREBASE_CONFIG.apiKey && DEFAULT_FIREBASE_CONFIG.projectId);
}

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let fbModules = null;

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

export function saveFirebaseConfig(cfg) {
  try {
    if (cfg && cfg.apiKey && cfg.projectId) {
      localStorage.setItem(FIREBASE_CFG_KEY, JSON.stringify(cfg));
    } else {
      localStorage.removeItem(FIREBASE_CFG_KEY);
    }
    fbApp = null; fbAuth = null; fbDb = null;
  } catch (_) {}
}

export function isCloudSyncEnabled() {
  return !!getFirebaseConfig();
}

async function ensureFirebase() {
  const cfg = getFirebaseConfig();
  if (!cfg) return null;
  if (fbAuth && fbDb) return { auth: fbAuth, db: fbDb, mods: fbModules };

  const [appMod, authMod, fsMod] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js')
  ]);

  const existing = appMod.getApps();
  fbApp = existing.length ? existing[0] : appMod.initializeApp(cfg);
  fbAuth = authMod.getAuth(fbApp);
  fbDb = fsMod.getFirestore(fbApp);
  fbModules = { appMod, authMod, fsMod };
  return { auth: fbAuth, db: fbDb, mods: fbModules };
}

export function getSavedAccountSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function setSavedAccountSession(userObj) {
  try {
    if (userObj) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(userObj));
    else localStorage.removeItem(AUTH_SESSION_KEY);
  } catch (_) {}
}

function accountStorageKey(email) {
  return ACCOUNT_DATA_PREFIX + String(email || '').trim().toLowerCase();
}

export function isValidGmailAddress(email) {
  return /^[^\s@]+@gmail\.com$/i.test(String(email || '').trim());
}

// Sign in via real Google OAuth Popup (when Firebase is configured)
export async function signInWithGoogleCloud() {
  const fb = await ensureFirebase();
  if (!fb) throw new Error('Chưa cấu hình Firebase Cloud.');
  const provider = new fb.mods.authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await fb.mods.authMod.signInWithPopup(fb.auth, provider);
  const u = cred.user;
  const session = {
    uid: u.uid,
    email: String(u.email || '').toLowerCase(),
    name: u.displayName || String(u.email || '').split('@')[0],
    photo: u.photoURL || '',
    mode: 'cloud'
  };
  setSavedAccountSession(session);
  return session;
}

// Sign in via Local Gmail Profile (instant per-Gmail isolated vault on this browser)
export function signInWithLocalGmail(email, displayName = '') {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!isValidGmailAddress(cleanEmail)) {
    throw new Error('Vui lòng nhập đúng địa chỉ Gmail (VD: tenban@gmail.com).');
  }
  const session = {
    uid: `local_${cleanEmail}`,
    email: cleanEmail,
    name: String(displayName || '').trim() || cleanEmail.split('@')[0],
    photo: '',
    mode: 'local'
  };
  setSavedAccountSession(session);
  return session;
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

// Load committed progress for a signed-in Gmail account (Cloud Firestore first, fallback to local vault)
export async function loadAccountProgress(session) {
  if (!session?.email) return null;
  let localData = null;
  try {
    const raw = localStorage.getItem(accountStorageKey(session.email));
    if (raw) localData = JSON.parse(raw);
  } catch (_) {}

  if (session.mode === 'cloud') {
    try {
      const fb = await ensureFirebase();
      if (fb && session.uid) {
        const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid);
        const snap = await fb.mods.fsMod.getDoc(ref);
        if (snap.exists()) {
          const cloudData = snap.data()?.progress || null;
          if (cloudData) {
            // Pick the newer timestamp between cloud and local cache
            const cloudTs = Date.parse(cloudData.savedAt || 0) || 0;
            const localTs = Date.parse(localData?.savedAt || 0) || 0;
            const best = cloudTs >= localTs ? cloudData : localData;
            try { localStorage.setItem(accountStorageKey(session.email), JSON.stringify(best)); } catch (_) {}
            return best;
          }
        }
      }
    } catch (err) {
      console.warn('Firestore load fallback to local:', err);
    }
  }
  return localData;
}

// Commit progress snapshot (called every 1 minute, on manual save, or when user chooses "Có" on exit)
export async function commitAccountProgress(session, progressObj) {
  if (!session?.email || !progressObj) return false;
  const snapshot = {
    ...progressObj,
    accountEmail: session.email,
    savedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(accountStorageKey(session.email), JSON.stringify(snapshot));
  } catch (_) {}

  if (session.mode === 'cloud') {
    try {
      const fb = await ensureFirebase();
      if (fb && session.uid) {
        const ref = fb.mods.fsMod.doc(fb.db, 'hino_users', session.uid);
        // Strip any undefined values before writing to Firestore
        const cleanSnapshot = JSON.parse(JSON.stringify(snapshot));
        await fb.mods.fsMod.setDoc(ref, {
          email: session.email,
          name: session.name || '',
          updatedAt: cleanSnapshot.savedAt,
          progress: cleanSnapshot
        }, { merge: true });
      }
    } catch (err) {
      console.warn('Firestore save warning:', err);
      throw err;
    }
  }
  return snapshot.savedAt;
}

export function listLocalGmailAccounts() {
  const list = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(ACCOUNT_DATA_PREFIX)) {
        const email = k.slice(ACCOUNT_DATA_PREFIX.length);
        const data = JSON.parse(localStorage.getItem(k) || '{}');
        list.push({
          email,
          xp: data.xp || 0,
          daysDone: (data.completedDays || []).length,
          savedAt: data.savedAt || null
        });
      }
    }
  } catch (_) {}
  return list.sort((a, b) => (Date.parse(b.savedAt || 0) || 0) - (Date.parse(a.savedAt || 0) || 0));
}

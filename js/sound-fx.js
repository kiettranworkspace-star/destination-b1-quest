// Destination B1 Quest — v152 Latest Gemini AI Male TTS (0ms RAM+IDB Cache + Hover Prefetch) -> Online Neural Male -> Local System Male & SFX
// Priority 1: Latest Gemini AI TTS Male (gemini-3.1-flash-tts-preview -> gemini-2.5-flash-preview-tts -> gemini-2.5-pro-preview-tts, voice: Charon en-US)
//             with L1 RAM AudioBuffer cache (0ms), L2 IndexedDB persistent cache, and hover/lesson prefetch.
// Priority 2: Online Neural Male (Edge Microsoft Andrew/Guy/Brian Online -> Chrome Google UK English Male)
// Priority 3 (Lowest): Local System Male (Microsoft Mark -> Microsoft David -> macOS Alex/Daniel), strictly blocking female voices.

let audioCtx = null;
let voiceVolume = 1.0; // Default 100% baseline
let sfxVolume = 0.9;

export function getVoiceVolume() { return voiceVolume; }
export function getSfxVolume() { return sfxVolume; }
export function getAppVolume() { return voiceVolume; }

export function setVoiceVolume(vol) {
  const num = Number(vol);
  if (!Number.isFinite(num)) return voiceVolume;
  voiceVolume = num > 1 ? 1.0 : Math.max(0, Math.min(1, num));
  return voiceVolume;
}

export function setSfxVolume(vol) {
  const num = Number(vol);
  if (!Number.isFinite(num)) return sfxVolume;
  sfxVolume = Math.max(0, Math.min(2.0, num));
  return sfxVolume;
}

export function setAppVolume(vol) {
  return setVoiceVolume(vol);
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSound(type, enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (type === 'correct') {
    playTone(ctx, 523.25, now, 0.11, 'triangle', 0.14);
    playTone(ctx, 659.25, now + 0.08, 0.22, 'triangle', 0.16);
  } else if (type === 'wrong') {
    playTone(ctx, 210, now, 0.12, 'sawtooth', 0.08);
    playTone(ctx, 170, now + 0.11, 0.18, 'sawtooth', 0.08);
  } else if (type === 'flip') {
    playTone(ctx, 440, now, 0.06, 'sine', 0.07);
  } else if (type === 'click') {
    playTone(ctx, 560, now, 0.04, 'sine', 0.06);
  } else if (type === 'match') {
    playTone(ctx, 587.33, now, 0.08, 'triangle', 0.12);
    playTone(ctx, 880, now + 0.07, 0.16, 'triangle', 0.14);
  } else if (type === 'levelup') {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      playTone(ctx, freq, now + i * 0.085, 0.24, 'triangle', 0.15);
    });
  }
}

function playTone(ctx, freq, startTime, duration, wave, gainVal) {
  if (sfxVolume <= 0.01) return;
  const boostedGain = Math.max(0.002, Math.min(0.85, gainVal * Math.min(2.0, sfxVolume)));
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(boostedGain, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

// ============================================================================
// PRIORITY 1: LATEST GEMINI AI MALE TTS (0ms RAM + IndexedDB CACHE + PREFETCH)
// ============================================================================
const GEMINI_KEY_STORAGE = 'destination_b1_gemini_api_key';
const GEMINI_TTS_MODEL_CACHE_KEY = 'dest_b1_gemini_tts_model_v3';
export const PRESET_TTS_MODELS = [
  { id: 'gemini-3.8-flash-lite-tts', tier: 'recommended', badge: '⭐ Đề xuất', desc: 'Nhanh, đọc nguyên văn chuẩn, tiết kiệm token' },
  { id: 'gemini-3.8-flash-tts', tier: 'new', badge: '🆕 Mới nhất', desc: 'Giọng phòng thu tự nhiên, phát âm sắc nét nhất' },
  { id: 'gemini-2.5-flash-preview-tts', tier: 'legacy', badge: '🕰️ Cũ', desc: 'Dự phòng tương thích cho API Key cũ' }
];
export const GEMINI_TTS_MODELS = PRESET_TTS_MODELS.map(m => m.id);
const PRIMARY_TTS_MODEL = GEMINI_TTS_MODELS[0];
const AI_MALE_VOICE_NAME = 'Charon'; // Crisp, natural American Male academic/narrator voice

const AI_TTS_DB_NAME = 'HiNoAiTtsCacheV2';
try { if (typeof indexedDB !== 'undefined') indexedDB.deleteDatabase('HiNoAiTtsCacheV1'); } catch (_) {}
const AI_TTS_STORE = 'clips';
const MAX_RAM_CLIPS = 300;

const ramAudioBufferCache = new Map(); // cacheKey -> AudioBuffer (true 0ms playback)
const inflightAiFetches = new Map();   // cacheKey -> Promise<AudioBuffer|null>
const modelCooldownUntil = new Map();  // modelId -> timestamp ms
let activePrefetchCount = 0;
let aiTtsDbPromise = null;
let cloudTtsBridge = { getClip: null, saveClip: null };

export function registerCloudTtsBridge({ getClip = null, saveClip = null } = {}) {
  cloudTtsBridge = {
    getClip: typeof getClip === 'function' ? getClip : null,
    saveClip: typeof saveClip === 'function' ? saveClip : null
  };
}

function getSavedGeminiApiKey() {
  try { return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim(); } catch (_) { return ''; }
}

function makeAiClipKey(text) {
  return `v167:${AI_MALE_VOICE_NAME.toLowerCase()}:${String(text || '').trim().toLowerCase()}`;
}

function openAiTtsDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!aiTtsDbPromise) {
    aiTtsDbPromise = new Promise(resolve => {
      try {
        const req = indexedDB.open(AI_TTS_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(AI_TTS_STORE)) {
            db.createObjectStore(AI_TTS_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }
  return aiTtsDbPromise;
}

async function idbGetClip(key) {
  try {
    const db = await openAiTtsDb();
    if (!db) return null;
    return await new Promise(resolve => {
      const tx = db.transaction(AI_TTS_STORE, 'readonly');
      const req = tx.objectStore(AI_TTS_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function idbPutClip(key, arrayBuffer) {
  try {
    const db = await openAiTtsDb();
    if (!db || !arrayBuffer) return;
    await new Promise(resolve => {
      const tx = db.transaction(AI_TTS_STORE, 'readwrite');
      tx.objectStore(AI_TTS_STORE).put(arrayBuffer, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (_) {}
}

export async function getTtsCacheStats() {
  let idbCount = 0;
  try {
    const db = await openAiTtsDb();
    if (db) {
      idbCount = await new Promise(resolve => {
        const tx = db.transaction(AI_TTS_STORE, 'readonly');
        const req = tx.objectStore(AI_TTS_STORE).count();
        req.onsuccess = () => resolve(Number(req.result) || 0);
        req.onerror = () => resolve(0);
      });
    }
  } catch (_) {}
  return { ramCount: ramAudioBufferCache.size, idbCount };
}

export async function clearTtsAudioCache() {
  ramAudioBufferCache.clear();
  try {
    const db = await openAiTtsDb();
    if (db) {
      await new Promise(resolve => {
        const tx = db.transaction(AI_TTS_STORE, 'readwrite');
        tx.objectStore(AI_TTS_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }
  } catch (_) {}
  return true;
}

export async function fetchRealtimeTtsModels(apiKeyInput = '') {
  const apiKey = String(apiKeyInput || getSavedGeminiApiKey() || '').trim();
  if (!apiKey) {
    return {
      models: [...PRESET_TTS_MODELS],
      live: false,
      liveCount: 0,
      note: 'Chưa có API Key — đang hiển thị danh sách model giọng mặc định.'
    };
  }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const raw = Array.isArray(data?.models) ? data.models : [];
    const seen = new Set();
    const liveList = [];
    for (const m of raw) {
      const id = String(m?.name || '').replace(/^models\//, '').trim();
      if (!id || seen.has(id)) continue;
      if (!/tts/i.test(id)) continue;
      if (/3\.1-flash-tts/i.test(id)) continue; // retired Nov 2026
      seen.add(id);
      const preset = PRESET_TTS_MODELS.find(p => p.id === id);
      if (preset) {
        liveList.push({ ...preset });
      } else {
        const isPreview = /preview|exp/i.test(id);
        const isNew = /gemini-3\.[89]|gemini-4/i.test(id);
        const tier = isNew ? 'new' : (isPreview ? 'preview' : 'stable');
        const badge = tier === 'new' ? '🆕 Mới nhất' : (tier === 'preview' ? '🧪 Thử nghiệm' : '✅ Ổn định');
        liveList.push({ id, tier, badge, desc: String(m?.displayName || 'Model Gemini TTS từ Google API') });
      }
    }
    for (const p of PRESET_TTS_MODELS) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        liveList.push({ ...p });
      }
    }
    return {
      models: liveList,
      live: true,
      liveCount: liveList.length,
      note: `✅ Đã tải ${liveList.length} model giọng TTS từ Google API.`
    };
  } catch (_) {
    return {
      models: [...PRESET_TTS_MODELS],
      live: false,
      liveCount: 0,
      note: '⚠️ Không tải được danh sách live — đang dùng danh sách model giọng mặc định.'
    };
  }
}

function putRamCache(key, audioBuffer) {
  if (!audioBuffer) return;
  if (ramAudioBufferCache.size >= MAX_RAM_CLIPS) {
    const oldestKey = ramAudioBufferCache.keys().next().value;
    if (oldestKey) ramAudioBufferCache.delete(oldestKey);
  }
  ramAudioBufferCache.set(key, audioBuffer);
}

export function pcm16ToWavArrayBuffer(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const dataSize = pcmBytes.byteLength;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);
  const writeStr = (offset, s) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true);  // AudioFormat = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true); // ByteRate
  view.setUint16(32, numChannels * 2, true); // BlockAlign
  view.setUint16(34, 16, true); // BitsPerSample
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  new Uint8Array(buf, 44).set(pcmBytes);
  return buf;
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function parseSampleRateFromMime(mimeType) {
  const m = String(mimeType || '').match(/rate=(\d+)/i);
  const n = m ? Number(m[1]) : 24000;
  return Number.isFinite(n) && n >= 8000 && n <= 96000 ? n : 24000;
}

export function buildGeminiTtsPayload(modelId, preparedText) {
  const isV38 = /^gemini-3\.8/i.test(String(modelId || ''));
  if (isV38) {
    // Gemini 3.8 TTS: strictly verbatim TextPart, NO temperature/topP/topK/systemInstruction (those return 400)
    return {
      contents: [{
        parts: [{ text: preparedText }]
      }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          languageCode: 'en-US',
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: AI_MALE_VOICE_NAME
            }
          }
        }
      }
    };
  }
  // Legacy Gemini 2.5 TTS fallback: low temperature + explicit verbatim prompt to prevent phonetic misreads (e.g. "Is it" -> "I sit")
  return {
    contents: [{
      parts: [{ text: `Read the following English sentence aloud clearly and verbatim in standard American English, without changing any words:\n"${preparedText}"` }]
    }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      temperature: 0.2,
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: AI_MALE_VOICE_NAME
          }
        }
      }
    }
  };
}

async function fetchGeminiAiTtsWav(preparedText, { timeoutMs = 4500 } = {}) {
  const apiKey = getSavedGeminiApiKey();
  if (!apiKey) return null;

  const now = Date.now();
  const preferred = getSavedTtsModel();
  const ordered = [preferred, ...GEMINI_TTS_MODELS.filter(m => m !== preferred)].filter(Boolean);
  const candidates = ordered.filter(m => (modelCooldownUntil.get(m) || 0) <= now);
  if (!candidates.length) return null;

  for (const modelId of candidates) {
    const body = buildGeminiTtsPayload(modelId, preparedText);
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl?.signal
      });
      if (timer) clearTimeout(timer);

      if (!res.ok) {
        if (res.status === 404 || res.status === 400) {
          // Model unavailable on this key -> cool down for 10 min and try next Gemini TTS model immediately
          modelCooldownUntil.set(modelId, Date.now() + 600000);
        } else if (res.status === 429) {
          modelCooldownUntil.set(modelId, Date.now() + 45000);
        } else {
          modelCooldownUntil.set(modelId, Date.now() + 12000);
        }
        continue;
      }

      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find(p => p?.inlineData?.data);
      if (!audioPart?.inlineData?.data) {
        modelCooldownUntil.set(modelId, Date.now() + 8000);
        continue;
      }

      const mime = String(audioPart.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000');
      const rawBytes = base64ToUint8Array(audioPart.inlineData.data);
      if (!rawBytes || rawBytes.byteLength < 64) continue;

      let wavBuf;
      if (/wav/i.test(mime) && rawBytes[0] === 0x52 && rawBytes[1] === 0x49) {
        wavBuf = rawBytes.buffer.slice(rawBytes.byteOffset, rawBytes.byteOffset + rawBytes.byteLength);
      } else {
        const sr = parseSampleRateFromMime(mime);
        wavBuf = pcm16ToWavArrayBuffer(rawBytes, sr, 1);
      }

      try {
        if (!localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY)) {
          localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, modelId);
        }
      } catch (_) {}
      return wavBuf;
    } catch (_) {
      if (timer) clearTimeout(timer);
      modelCooldownUntil.set(modelId, Date.now() + 10000);
    }
  }
  return null;
}

async function resolveAiAudioBuffer(preparedText, { isPrefetch = false } = {}) {
  const key = makeAiClipKey(preparedText);
  if (ramAudioBufferCache.has(key)) return ramAudioBufferCache.get(key);
  if (inflightAiFetches.has(key)) return inflightAiFetches.get(key);

  const p = (async () => {
    const ctx = getCtx();
    if (!ctx) return null;

    // 1. Check persistent local IndexedDB L2 cache (~2-5ms, 0 token)
    const cachedWav = await idbGetClip(key);
    if (cachedWav && cachedWav.byteLength > 44) {
      try {
        const decoded = await ctx.decodeAudioData(cachedWav.slice(0));
        putRamCache(key, decoded);
        return decoded;
      } catch (_) {}
    }

    // 2. Check cross-device Firebase Cloud L3 cache (0 Gemini API token on other devices!)
    if (!isPrefetch && cloudTtsBridge.getClip) {
      try {
        const cloudWav = await cloudTtsBridge.getClip(key);
        if (cloudWav && cloudWav.byteLength > 44) {
          idbPutClip(key, cloudWav.slice(0)); // save locally so next replay is 0ms offline
          const decoded = await ctx.decodeAudioData(cloudWav.slice(0));
          putRamCache(key, decoded);
          return decoded;
        }
      } catch (_) {}
    }

    // 3. Fetch from user's selected Gemini AI Male TTS model (only once per clip across all devices)
    if (!getSavedGeminiApiKey()) return null;
    if (isPrefetch && activePrefetchCount >= 2) return null;
    if (isPrefetch) activePrefetchCount++;
    try {
      const wavBuf = await fetchGeminiAiTtsWav(preparedText, { timeoutMs: isPrefetch ? 5500 : 4500 });
      if (!wavBuf) return null;
      idbPutClip(key, wavBuf.slice(0)); // persistent local cache
      if (cloudTtsBridge.saveClip) {
        cloudTtsBridge.saveClip(key, wavBuf.slice(0)).catch(() => {}); // sync audio to other devices via Cloud
      }
      const decoded = await ctx.decodeAudioData(wavBuf.slice(0));
      putRamCache(key, decoded);
      return decoded;
    } catch (_) {
      return null;
    } finally {
      if (isPrefetch) activePrefetchCount = Math.max(0, activePrefetchCount - 1);
    }
  })();

  inflightAiFetches.set(key, p);
  try {
    return await p;
  } finally {
    inflightAiFetches.delete(key);
  }
}

// ============================================================================
// PRIORITY 2 (ONLINE NEURAL MALE) & PRIORITY 3 LOWEST (LOCAL SYSTEM MALE)
// ============================================================================
// Explicit Female voice blacklist — NEVER pick female voices (incl. Chrome's female "Google US English" & Windows "Microsoft Zira")
const FEMALE_VOICE_RE = /(?:\b(?:zira|samantha|victoria|karen|moira|tessa|fiona|veena|jenny|aria|ava|emma|michelle|ana|ashley|amber|cora|elizabeth|jane|monica|nancy|sara|sonia|libby|maisie|hazel|susan|eva|heera|kalpana|catherine|linda|kathy|vicki|princess|allison|female|woman|girl)\b|^google\s+us\s+english$)/i;

// Tier 2: Online Neural Male voices (Edge Azure Neural Male -> Chrome Google UK English Male)
const ONLINE_NEURAL_MALE_PATTERNS = [
  /andrew.*online|andrew.*natural/i,
  /guy.*online|guy.*natural/i,
  /brian.*online|brian.*natural/i,
  /christopher.*online|christopher.*natural/i,
  /steffan.*online|steffan.*natural/i,
  /eric.*online|eric.*natural/i,
  /davis.*online|tony.*online|roger.*online/i,
  /ryan.*online|ryan.*natural/i,
  /google\s+uk\s+english\s+male/i
];

// Tier 3 (LOWEST priority): Local OS System Male voices
const LOCAL_SYSTEM_MALE_PATTERNS = [
  /microsoft\s+mark/i,
  /microsoft\s+david/i,
  /alex\b/i,
  /nathan.*enhanced|nathan/i,
  /evan.*enhanced|evan/i,
  /tom.*enhanced|tom\b/i,
  /aaron/i,
  /daniel.*enhanced|daniel\b/i,
  /arthur\b|oliver\b|george\b|james\b|ryan\b|rishi\b/i,
  /\bmale\b/i
];

let cachedVoices = [];
let lockedOnlineNeuralVoice = null;
let lockedLocalSystemVoice = null;

function isFemaleVoice(v) {
  return FEMALE_VOICE_RE.test(String(v?.name || '').trim());
}

function getAvailableVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length) cachedVoices = list;
  return cachedVoices.length ? cachedVoices : list;
}

function findByPriority(pool, patterns, excludeMultilingual = false) {
  const filtered = pool.filter(v => {
    const name = String(v?.name || '');
    if (excludeMultilingual && /multilingual/i.test(name)) return false;
    if (isFemaleVoice(v)) return false;
    return /^en/i.test(String(v?.lang || ''));
  });
  const usVoices = filtered.filter(v => /^en[-_]US$/i.test(v.lang));
  for (const re of patterns) {
    const usMatch = usVoices.find(v => re.test(v.name));
    if (usMatch) return usMatch;
    const enMatch = filtered.find(v => re.test(v.name));
    if (enMatch) return enMatch;
  }
  return null;
}

export function selectBestMaleVoiceFromPool(pool) {
  if (!Array.isArray(pool) || !pool.length) return { onlineNeural: null, localSystem: null };
  // Tier 2: Online Neural Male (Edge Andrew/Guy/Brian Online -> Chrome Google UK English Male)
  const onlineNeural =
    findByPriority(pool, ONLINE_NEURAL_MALE_PATTERNS, true) ||
    findByPriority(pool, ONLINE_NEURAL_MALE_PATTERNS, false) ||
    null;

  // Tier 3 (Lowest): Local OS System Male (Microsoft Mark -> Microsoft David -> macOS Alex/Daniel)
  const nonFemaleEn = pool.filter(v => /^en/i.test(String(v?.lang || '')) && !/multilingual/i.test(v.name || '') && !isFemaleVoice(v));
  const nonFemaleUs = nonFemaleEn.filter(v => /^en[-_]US$/i.test(v.lang));
  const localSystem =
    findByPriority(pool, LOCAL_SYSTEM_MALE_PATTERNS, true) ||
    findByPriority(pool, LOCAL_SYSTEM_MALE_PATTERNS, false) ||
    nonFemaleUs.find(v => v.localService) ||
    nonFemaleUs[0] ||
    nonFemaleEn[0] ||
    pool.find(v => /^en[-_]US$/i.test(v.lang)) ||
    pool.find(v => /^en/i.test(v.lang)) ||
    null;

  return { onlineNeural, localSystem };
}

function warmVoices() {
  const pool = getAvailableVoices();
  if (!pool.length) return;
  const { onlineNeural, localSystem } = selectBestMaleVoiceFromPool(pool);
  lockedOnlineNeuralVoice = onlineNeural;
  lockedLocalSystemVoice = localSystem;
}

function waitForVoicesReady(maxMs = 350) {
  if (getAvailableVoices().length > 0) {
    warmVoices();
    return Promise.resolve();
  }
  return new Promise(resolve => {
    const start = Date.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      warmVoices();
      resolve();
    };
    const timer = setInterval(() => {
      if (getAvailableVoices().length > 0 || Date.now() - start >= maxMs) {
        clearInterval(timer);
        finish();
      }
    }, 35);
  });
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  warmVoices();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    lockedOnlineNeuralVoice = null;
    lockedLocalSystemVoice = null;
    warmVoices();
  });
}

export function pickAmericanMaleVoice() {
  if (getSavedGeminiApiKey()) {
    return { voice: { name: `${getSavedTtsModel()} (${AI_MALE_VOICE_NAME})` }, isNatural: true, tier: 'gemini-ai-tts' };
  }
  warmVoices();
  if (lockedOnlineNeuralVoice) return { voice: lockedOnlineNeuralVoice, isNatural: true, tier: 'online-neural' };
  return { voice: lockedLocalSystemVoice, isNatural: false, tier: 'local-system' };
}

export function getSavedTtsModel() {
  try {
    const saved = (localStorage.getItem(GEMINI_TTS_MODEL_CACHE_KEY) || '').trim();
    if (saved && !/3\.1-flash-tts/i.test(saved)) return saved;
  } catch (_) {}
  return PRIMARY_TTS_MODEL;
}

export function saveTtsModel(modelId = PRIMARY_TTS_MODEL) {
  const clean = String(modelId || '').trim();
  const finalId = (clean && !/3\.1-flash-tts/i.test(clean)) ? clean : PRIMARY_TTS_MODEL;
  try { localStorage.setItem(GEMINI_TTS_MODEL_CACHE_KEY, finalId); } catch (_) {}
  return finalId;
}
if (!getSavedTtsModel()) saveTtsModel();

// Zero-token cache pre-warmer: ONLY loads already-saved IndexedDB audio into RAM for 0ms replay, NEVER calls Gemini API on hover/render!
export function prefetchEnglishSpeech(rawText = '') {
  warmVoices();
  const prepared = verifyAndPrepareEnglishSpeech(rawText);
  if (!prepared || prepared.length > 260) return;
  const key = makeAiClipKey(prepared);
  if (ramAudioBufferCache.has(key) || inflightAiFetches.has(key)) return;
  idbGetClip(key).then(async cachedWav => {
    if (!cachedWav || cachedWav.byteLength <= 44 || ramAudioBufferCache.has(key)) return;
    const ctx = getCtx();
    if (!ctx) return;
    try {
      const decoded = await ctx.decodeAudioData(cachedWav.slice(0));
      putRamCache(key, decoded);
    } catch (_) {}
  }).catch(() => {});
}

// ============================================================================
// TEXT CLEANING & VERBATIM SPEECH PREP
// ============================================================================
function cleanTextForEnglishSpeech(text) {
  return String(text || '')
    .replace(/[“”„‟]/g, '"')
    .replace(/[‘’‚‛]/g, "'")
    .replace(/\b([A-Za-z]+)\s+'\s*(t|s|re|ve|ll|d|m)\b/gi, "$1'$2")
    .replace(/\s*[—–]+\s*/g, ', ')
    .replace(/\s+-\s+/g, ', ')
    .replace(/\/[^/\s]{2,40}\//g, ' ')
    .replace(/\b(sb)\b/gi, 'somebody')
    .replace(/\b(sth)\b/gi, 'something')
    .replace(/\be\.g\./gi, 'for example')
    .replace(/\bi\.e\./gi, 'that is')
    .replace(/\betc\./gi, 'et cetera')
    .replace(/\bvs\./gi, 'versus')
    .replace(/\bapprox\./gi, 'approximately')
    .replace(/\bdept\./gi, 'department')
    .replace(/\s+w\/\s+/gi, ' with ')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/\s*=\s*/g, ', or ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\(\s*(?:AmE|BrE|US|UK|formal|informal|v|n|adj|adv|phr|phr v|idiom|prep|conj|pron)\s*\)/gi, ' ')
    .replace(/[()]/g, '')
    .replace(/\[.*?\]/g, 'something')
    .replace(/[•▸✓✗✨🔥⚡🍊🎙️🔊🔁💡🎯📊✅⚠️🤖📝]/g, ' ')
    .replace(/([.!?,;:])([A-Za-z])/g, '$1 $2')
    .replace(/\s+([.!?,;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function verifyAndPrepareEnglishSpeech(rawText) {
  const clean = cleanTextForEnglishSpeech(rawText);
  if (!clean) return '';
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 3) return clean.replace(/\.+$/, '');
  if (!/[.!?]$/.test(clean)) return `${clean}.`;
  return clean;
}

export const ENGLISH_SPEECH_RATE = 0.98;

let speechSeq = 0;
let shadowTimer = null;
let activeAudioSource = null;
let activeUtterance = null;
let speakStartTimer = null;
let speakPollTimer = null;
let speakKeepAliveTimer = null;
let speakMaxTimer = null;

function clearSpeakGuards() {
  if (speakStartTimer) { clearTimeout(speakStartTimer); speakStartTimer = null; }
  if (speakPollTimer) { clearInterval(speakPollTimer); speakPollTimer = null; }
  if (speakKeepAliveTimer) { clearInterval(speakKeepAliveTimer); speakKeepAliveTimer = null; }
  if (speakMaxTimer) { clearTimeout(speakMaxTimer); speakMaxTimer = null; }
  if (activeUtterance) {
    try { activeUtterance.onstart = null; activeUtterance.onend = null; activeUtterance.onerror = null; } catch (_) {}
    activeUtterance = null;
  }
  if (activeAudioSource) {
    try { activeAudioSource.onended = null; activeAudioSource.stop(); } catch (_) {}
    activeAudioSource = null;
  }
}

function stopOwnAudioOnly() {
  speechSeq++;
  if (shadowTimer) { clearTimeout(shadowTimer); shadowTimer = null; }
  clearSpeakGuards();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
}

if (typeof window !== 'undefined') {
  window.__hinoSpeechStoppers = window.__hinoSpeechStoppers || new Set();
  window.__hinoSpeechStoppers.add(stopOwnAudioOnly);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.__hinoSpeechStoppers) {
    for (const fn of window.__hinoSpeechStoppers) { try { fn(); } catch (_) {} }
    return;
  }
  stopOwnAudioOnly();
}

function computeSpeechUtteranceVolume() {
  if (voiceVolume <= 0.005) return 0;
  return Math.max(0.15, Math.min(1.0, voiceVolume * 2.5));
}

function playDecodedAiBuffer(audioBuffer, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq || !audioBuffer) {
    onEnded?.();
    return false;
  }
  const ctx = getCtx();
  if (!ctx) return false;
  try {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const src = ctx.createBufferSource();
    src.buffer = audioBuffer;
    const safeRate = Math.max(0.84, Math.min(1.2, Number(rate) || ENGLISH_SPEECH_RATE));
    src.playbackRate.value = safeRate;

    const gainNode = ctx.createGain();
    // Slight clean boost for Gemini 24kHz TTS loudness
    gainNode.gain.value = Math.max(0, Math.min(1.35, voiceVolume * 1.25));
    src.connect(gainNode);
    gainNode.connect(ctx.destination);

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (activeAudioSource === src) activeAudioSource = null;
      if (mySeq !== speechSeq) return;
      onEnded?.();
    };
    src.onended = finish;
    activeAudioSource = src;
    src.start(0); // 0ms instant trigger!
    return true;
  } catch (_) {
    return false;
  }
}

function runBrowserFallbackUtterance(preparedText, rate, mySeq, useLocalSystemOnly, onEnded) {
  if (mySeq !== speechSeq) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }

  const synth = window.speechSynthesis;
  warmVoices();
  const onlineVoice = useLocalSystemOnly ? null : lockedOnlineNeuralVoice;
  const voice = onlineVoice || lockedLocalSystemVoice;
  const isUsingOnline = !!onlineVoice;

  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    clearSpeakGuards();
    if (mySeq !== speechSeq) return;
    onEnded?.();
  };

  const utt = new SpeechSynthesisUtterance(preparedText);
  if (voice) {
    utt.voice = voice;
    utt.lang = voice.lang || 'en-US';
  } else {
    utt.lang = 'en-US';
  }
  const safeRate = Math.max(0.84, Math.min(1.15, Number(rate) || ENGLISH_SPEECH_RATE));
  utt.rate = safeRate;
  utt.pitch = (voice && isFemaleVoice(voice)) ? 0.86 : 1.0;
  utt.volume = computeSpeechUtteranceVolume();

  activeUtterance = utt;
  let startedAt = Date.now();
  let sawSpeaking = false;

  utt.onstart = () => {
    sawSpeaking = true;
    startedAt = Date.now();
  };
  utt.onend = done;
  utt.onerror = (ev) => {
    if (mySeq !== speechSeq) return;
    if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
    if (isUsingOnline && !settled) {
      settled = true;
      clearSpeakGuards();
      try { synth.cancel(); } catch (_) {}
      speakStartTimer = setTimeout(() => {
        speakStartTimer = null;
        runBrowserFallbackUtterance(preparedText, rate, mySeq, true, onEnded);
      }, 20);
      return;
    }
    done();
  };

  try {
    if (synth.paused) synth.resume();
    synth.speak(utt);
  } catch (_) {
    if (isUsingOnline) {
      runBrowserFallbackUtterance(preparedText, rate, mySeq, true, onEnded);
    } else {
      done();
    }
    return;
  }

  speakKeepAliveTimer = setInterval(() => {
    if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
    try {
      if (synth.speaking && !synth.paused) synth.resume();
    } catch (_) {}
  }, 10000);

  const estMs = Math.max(2200, Math.round((preparedText.length / 9.8) * (1000 / safeRate)) + 2600);
  speakPollTimer = setInterval(() => {
    if (settled || mySeq !== speechSeq) { clearSpeakGuards(); return; }
    if (synth.speaking) {
      sawSpeaking = true;
    } else if ((sawSpeaking && Date.now() - startedAt > 350) || Date.now() - startedAt > 2200) {
      if (!synth.pending) done();
    }
  }, 180);
  speakMaxTimer = setTimeout(done, estMs);
}

function speakBrowserFallback(preparedText, rate, mySeq, onEnded) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }
  const launch = () => {
    if (mySeq !== speechSeq) return;
    const synth = window.speechSynthesis;
    const wasBusy = !!(synth.speaking || synth.pending);
    clearSpeakGuards();
    if (wasBusy) {
      try { synth.cancel(); } catch (_) {}
      speakStartTimer = setTimeout(() => {
        speakStartTimer = null;
        runBrowserFallbackUtterance(preparedText, rate, mySeq, false, onEnded);
      }, 20);
    } else {
      runBrowserFallbackUtterance(preparedText, rate, mySeq, false, onEnded);
    }
  };
  if (getAvailableVoices().length === 0) {
    waitForVoicesReady(350).then(launch);
  } else {
    launch();
  }
}

async function speakImmediate(preparedText, rate, mySeq, onEnded) {
  if (mySeq !== speechSeq || voiceVolume <= 0.005) {
    onEnded?.();
    return;
  }

  // FAST PATH (TRUE 0ms): Check L1 RAM AI AudioBuffer cache synchronously first!
  const key = makeAiClipKey(preparedText);
  const ramBuf = ramAudioBufferCache.get(key);
  if (ramBuf) {
    if (playDecodedAiBuffer(ramBuf, rate, mySeq, onEnded)) return;
  }

  // PRIORITY 1: Try IndexedDB L2 cache (~3ms) or latest Gemini AI Male TTS (gemini-3.1-flash-tts-preview -> 2.5-flash-tts -> 2.5-pro-tts)
  if (getSavedGeminiApiKey()) {
    const aiBuf = await resolveAiAudioBuffer(preparedText, { isPrefetch: false });
    if (mySeq !== speechSeq) return;
    if (aiBuf && playDecodedAiBuffer(aiBuf, rate, mySeq, onEnded)) return;
  }

  // PRIORITY 2 (Online Neural Male) -> PRIORITY 3 LOWEST (Local System Male)
  if (mySeq !== speechSeq) return;
  speakBrowserFallback(preparedText, rate, mySeq, onEnded);
}

export function speakEnglish(text, rate = ENGLISH_SPEECH_RATE, opts = {}) {
  if (!text) return Promise.resolve();
  const preparedText = verifyAndPrepareEnglishSpeech(text, opts);
  if (!preparedText || voiceVolume <= 0.005) return Promise.resolve();
  stopSpeaking();
  const mySeq = speechSeq;
  return new Promise(resolve => {
    speakImmediate(preparedText, rate, mySeq, resolve);
  });
}

export function speakShadowing(text, baseRate = ENGLISH_SPEECH_RATE, onPhase = null, opts = {}) {
  if (!text) return;
  const preparedText = verifyAndPrepareEnglishSpeech(text, opts);
  if (!preparedText || voiceVolume <= 0.005) return;
  stopSpeaking();
  const mySeq = speechSeq;

  const safeRate = Math.max(0.84, Math.min(1.15, Number(baseRate) || ENGLISH_SPEECH_RATE));
  const secondRate = Math.max(0.86, safeRate - 0.06);

  onPhase?.('🎧 Lần 1: Nghe giọng Nam AI chuẩn Anh–Mỹ...');
  speakImmediate(preparedText, safeRate, mySeq, () => {
    if (mySeq !== speechSeq) return;
    onPhase?.('🗣️ Đến lượt bạn nhắc lại...');
    shadowTimer = setTimeout(() => {
      shadowTimer = null;
      if (mySeq !== speechSeq) return;
      onPhase?.('🔁 Lần 2: Nghe lại chậm hơn một chút và nhại theo.');
      speakImmediate(preparedText, secondRate, mySeq, null);
    }, 2000);
  });
}

export function spawnXpBubble(amount, anchorEl = null) {
  const el = document.createElement('div');
  el.className = 'xp-bubble';
  el.textContent = `+${amount} XP ⚡`;

  let x = window.innerWidth / 2;
  let y = 110;
  if (anchorEl && anchorEl.getBoundingClientRect) {
    const rect = anchorEl.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = Math.max(70, rect.top);
  }
  el.style.left = `${Math.min(window.innerWidth - 110, Math.max(20, x - 45))}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

export function launchConfetti() {
  const colors = ['#58CC02', '#FFC800', '#1CB0F6', '#CE82FF', '#FF4B4B', '#FF9600'];
  const container = document.createElement('div');
  container.className = 'confetti-layer';
  document.body.appendChild(container);

  for (let i = 0; i < 42; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.animationDuration = `${1.4 + Math.random() * 0.9}s`;
    piece.style.width = `${7 + Math.random() * 7}px`;
    piece.style.height = `${7 + Math.random() * 7}px`;
    piece.style.borderRadius = i % 3 === 0 ? '50%' : '3px';
    container.appendChild(piece);
  }

  setTimeout(() => container.remove(), 2600);
}

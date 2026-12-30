// Destination B1 Quest — Duolingo 111-Day Path + 256-Page Smart Book Studio + 37 Communication Lessons

import { INITIAL_VOCAB, VOCAB_BATCHES, SEEDED_ERRORS } from './data-vocab.js?v=20261217c';
import { CURRICULUM, REFERENCE_APPENDIX, INTERACTIVE_LESSONS, BOOK_KEYS } from './data-curriculum.js';
import { THEORY_REAL_EXAMPLES, getBookPageMeta } from './book-pages.js';
import { ALL_COMM_LESSONS } from './data-comm-all.js?v=20261217a';
import { DAILY_PLAN, getDayById } from './daily-plan.js?v=20261215x';
import { IDIOMS_100, IDIOM_CATEGORIES } from './data-idioms.js?v=20261215h';
import { SITUATIONS } from './data-situations.js?v=2';
import { getHeroCharacterSvg, getSceneBadgeSvg } from './illustrations.js?v=20261215y';
import {
  isSpeechRecSupported, startVoiceCapture, stopVoiceCapture,
  getSavedGeminiKey, saveGeminiKey, getSavedGeminiModel, saveGeminiModel, DEFAULT_GEMINI_MODEL, PRESET_GEMINI_MODELS, fetchRealtimeGeminiModels, isInvalidPresetGeminiModel,
  resolveAndTestGeminiKey, startGeminiConversation, continueGeminiConversation,
  continueSituationTurn, evaluateSituationConversation,
  suggestVocabMemoryTip, suggestEnglishFromVietnamese, suggestAnotherVocabTip, generateLiveIeltsToeicExam, gradeEnglishSentenceTranslation, resetAiModelHealth
} from './ai-coach.js?v=fix-218';
import { ENGLISH_SPEECH_RATE, playSound, speakEnglish, stopSpeaking, prefetchEnglishSpeech, speakShadowing, spawnXpBubble, launchConfetti, setVoiceVolume, setSfxVolume, getSavedTtsModel, saveTtsModel, resetAiTtsCooldown, reactivateAiTts, muteAiTtsFallbackNotice } from './sound-fx.js?v=fix-218';
import { getActiveArcadeCheckpoint, mountMeteorBlaster, mountVocabSnake, mountMemoryFlip, stopActiveArcadeGame } from './arcade-games.js?v=home-preview-4';
import { mountLivingWorld, cheerBino, celebrateChestUnlock, COLLECTIBLE_STICKERS, initMarginVocabRail, refreshMarginVocabCards, getCornerCapySrc, getActiveVietnamTheme, renderCapyAccessories, refreshCapyAccessories, renderSeasonVectorIcon } from './living-world.js?v=fix-218';
import { BUILTIN_BOOK_META, savePdfToIndexedDB, deletePdfFromIndexedDB, getPdfMeta, renderPdfPageToCanvas } from './pdf-store.js?v=fix-218';
import {
  isCloudSyncEnabled, isCloudPasswordAuthDisabled,
  getSavedAccountSession, normalizeUsername, validateUsername, validatePassword,
  getCachedAccountProgressSync, saveCachedAccountProgressSync, popLegacyGmailProgressIfAny,
  registerWebAccount, loginWebAccount, changeWebAccountPassword, signOutAccount,
  loadAccountProgress, commitAccountProgress, pullLatestCloudProgress, listKnownDeviceAccounts,
  mergeProgressSnapshots, getLastCloudLoadStatus
} from './cloud-auth.js?v=fix-218';
import { expandEnglishContractions, canonicalizeEssayTokens, evaluateEssayLocally } from './essay-grader.js?v=fix-218';
import {
  resolveCardUnitBucket,
  selectSmart5mPool,
  buildSmart5mTypeSequence,
  computeSkillAndUnitWeaknesses,
  getWeakVocabItems,
  buildWeakWordsCsv,
  buildWeakWordsQuizletTsv,
  triggerExerciseHaptic,
  shouldShowBackupReminderToast
} from './big-update-kit.js?v=fix-218';
import { bindPdfBoxAutoFitCore, renderCurrentPdfCanvasCore, renderPdfStudyView } from './pdf-viewer.js?v=fix-218';
import {
  REVIEW_STAGES,
  compareSpeechOrDictation,
  buildListeningSpeakingPool,
  buildMiniB1Exam,
  gradeMiniB1Exam,
  computePaceForecast
} from './big-update-modes.js?v=fix-218';
import { initUiI18n, setUiLang, getUiLang } from './ui-i18n.js?v=fix-218';

const STORAGE_KEY = 'destination_b1_quest_v3';
const GUEST_CLAIMED_KEY = 'destination_b1_guest_claimed_v1';

const NAV_ITEMS = [
  { id: 'path', label: 'Lộ trình ngày', short: 'Lộ trình', icon: 'map' },
  { id: 'pdfstudy', label: 'Học trang sách', short: 'Trang sách', icon: 'book-open' },
  { id: 'comm', label: 'Giao tiếp', short: 'Giao tiếp', icon: 'message-circle' },
  { id: 'situations', label: 'Tình huống', short: 'Tình huống', icon: 'messages-square' },
  { id: 'idioms', label: 'Thành ngữ (100)', short: 'Thành ngữ', icon: 'sparkles' },
  { id: 'flashcards', label: 'Từ vựng (65)', short: 'Từ vựng', icon: 'layers' },
  { id: 'exercises', label: 'Bài tập', short: 'Bài tập', icon: 'clipboard-check' }
];

const RANKS = [
  { min: 0, title: 'Tân binh Nhập môn', icon: '🌱' },
  { min: 250, title: 'Người Gác Cổng A2', icon: '🛡️' },
  { min: 700, title: 'Thợ săn Từ Vựng', icon: '🎯' },
  { min: 1400, title: 'Ngọn Lửa Ngữ Pháp', icon: '🔥' },
  { min: 2400, title: 'Tia Chớp Phản Xạ', icon: '⚡' },
  { min: 3700, title: 'Vương Miện A2+', icon: '👑' },
  { min: 5300, title: 'Chiến Binh B1', icon: '🌿' },
  { min: 7200, title: 'Học Giả Destination', icon: '🎓' },
  { min: 9400, title: 'Kim Cương Từ Vựng', icon: '💎' },
  { min: 11800, title: 'Phi Hành Gia Giao Tiếp', icon: '🚀' },
  { min: 14500, title: 'Chinh Phục IELTS 4.5', icon: '🏆' },
  { min: 17500, title: 'Ngôi Sao B1 Vững Chắc', icon: '🌟' },
  { min: 20600, title: 'Bá Chủ Destination B1', icon: '🐉' },
  { min: 24000, title: 'Đỉnh Cao IELTS 5.0', icon: '👑' }
];

const OWL_QUOTES = [
  '"Nhịp vàng: 2 ngày giáo trình (2–3 trang/ngày) + 1 ngày giao tiếp thực chiến!"',
  '"Trang lý thuyết có ví dụ thực tế tiếng Việt; trang bài tập chỉ cần điền đáp án rồi bấm Chấm!"',
  '"Sai câu nào, đọc lại lời giải rồi thử một lần nữa nhé!"',
  '"Mở miệng đọc to 5 mẫu câu giao tiếp mỗi 3 ngày để phản xạ tự nhiên nơi công sở!"'
];

const BIRTHDAY_OWL_QUOTES = [
  '"🎂 Chúc mừng sinh nhật! Chúc tuổi mới thật rực rỡ, mọi dự định đều thành công vang dội!"',
  '"🎉 Happy Birthday! Hôm nay là ngày đặc biệt nhất — cứ tận hưởng thật trọn vẹn niềm vui nhé!"',
  '"✨ Sang tuổi mới luôn mạnh khỏe, bình an, năng lượng tràn đầy và tiếng Anh lên trình vèo vèo!"',
  '"🥳 Chúc sinh nhật thật nhiều tiếng cười, quà xịn ngập tràn và điều ước nào cũng thành hiện thực!"',
  '"🎈 Tuổi mới rực sáng! HiNo Capy gửi ngàn lời chúc may mắn, thăng hoa và hạnh phúc đến bạn!"',
  '"🍰 Thổi nến thật to, ước điều thật lớn — chúc bạn một năm mới bứt phá mọi giới hạn!"',
  '"🌟 Happy Birthday to you! Mong mỗi ngày trong tuổi mới đều mang tới thật nhiều tin vui!"',
  '"🎁 Chúc mừng ngày đặc biệt của bạn! Luôn giữ nụ cười tươi, tự tin tỏa sáng ở mọi nơi nhé!"',
  '"🥂 Nâng ly mừng tuổi mới thật rực rỡ — chúc sự nghiệp thăng tiến, cuộc sống đủ đầy và an nhiên!"',
  '"💛 Cảm ơn vì đã luôn đồng hành cùng HiNo — chúc bạn một sinh nhật ấm áp và đáng nhớ nhất!"'
];

function getActiveHeroQuote() {
  const isBday = typeof getActiveVietnamTheme === 'function' && getActiveVietnamTheme().id === 'birthday';
  if (isBday) {
    return BIRTHDAY_OWL_QUOTES[(ui.birthdayQuoteIdx || 0) % BIRTHDAY_OWL_QUOTES.length];
  }
  return OWL_QUOTES[(ui.owlQuoteIdx || 0) % OWL_QUOTES.length];
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function createDefaultState() {
  return {
    userName: '',
    deviceIp: '',
    savedAt: null,
    xp: 0,
    dailyXp: 0,
    dailyGoal: 60,
    streak: 1,
    lastActiveDate: todayKey(),
    soundEnabled: true,
    voiceVolume: 1.0,
    sfxVolume: 0.9,
    accent: 'en-US',
    speechRate: ENGLISH_SPEECH_RATE,
    theme: 'light',
    completedDays: [], // ['day-1', 'day-2', ...]
    completedComm: [], // ['comm-1', ...]
    savedIdiomIds: [], // ['id-001', ...]
    rememberedIdiomIds: [], // ['id-001', ...] marked as remembered (sinks to bottom & available in Quick Review)
    vocabStatus: {},
    vocabMasteryStats: {},
    dailyHistory: {},
    exerciseSkillStats: {},
    exerciseUnitStats: {},
    customVocab: [],
    vocabOverrides: {}, // { [id]: { word, pos, ipa, meaning, example, tip } }
    deletedVocabIds: [], // [id, ...]
    errors: structuredClone(SEEDED_ERRORS),
    unitNotes: {},
    bookDrafts: {}, // { [unitId]: { 'A:1': value } }
    studySession: null,
    pageScores: {}, // { [pageNum]: { score, total, pct } }
    pdfOffset: 0,
    pdfZoom: 1.0,
    todayVocabActions: 0,
    todayStudyActions: 0,
    chestClaimedDate: '',
    unlockedStickers: [],
    aiConfig: {
      geminiApiKey: '',
      geminiModel: '',
      geminiTtsModel: '',
      updatedAt: ''
    }
  };
}

let activeAccount = getSavedAccountSession();
// v74: Không tự chuyển dữ liệu cũ sang chế độ khách chưa đăng nhập
let state = activeAccount
  ? normalizeLoadedState(getCachedAccountProgressSync(activeAccount) || createDefaultState())
  : loadState();
let currentDeviceIp = state.deviceIp || '';
let hasUnsavedChanges = false;
let hasUncommittedProgressEdits = false;
let activeAccountCommit = null;
let lastCommittedAt = state.savedAt || null;
let lastCloudSyncOk = true;
let lastCloudSyncError = '';
let pendingExitAction = null;
let autoSaveTimerId = null;
let cloudSyncDebounceId = null;
let isHydratingAccount = false;
let authModalTab = 'login';
let authModalError = '';
let authModalBusy = false;
let accountChangeRevision = 0;
let studySaveTimer = null;
let studyRestoreInProgress = false;
let renderedStudyKey = '';
let lastStudyFocus = null;
let studyModalDraft = null;

const ui = {
  tab: 'path',
  owlQuoteIdx: 0,
  birthdayQuoteIdx: 0,
  heroCapySrc: 'assets/capy-idle/08-hoc-bai.webp?v=fix-218',
  // Path
  pathFilter: 'all',
  pathChapterOpen: new Map(),
  homeSettingsOpen: false,
  honorRoadmapOpen: false,
  homeStickersOpen: false,
  // Page-by-page Book Studio (Tr. 1..256)
  currentPage: 6,
  activeDayId: 'day-1',
  studySubTab: 'main', // 'main' (Theory or Answer Sheet) | 'notes' | 'capture'
  pdfMeta: { ...BUILTIN_BOOK_META },
  pdfTotalPages: 256,
  pageGraded: {}, // { [pageNum]: { score, total, pct, details } }
  wbHintsShown: {},
  lessonQuizAnswers: {},
  // Communication & AI Voice Coach
  commFilter: 'all', // 'all' | 'daily' | 'office'
  commSearch: '',
  activeCommId: null, // null = grid list, 'comm-1' = lesson detail
  activeCommReviewDayId: null, // e.g. 'day-13' = spaced communication review day
  situation: null,
  commQuizAnswers: {},
  aiSessions: {}, // { [commId]: { started, turnIdx, messages: [], listening, interimText, evaluating, finished, showKeyConfig } }
  // 100 Idioms Reference (Optional)
  idiomLevel: 'all', // 'all' | 'easy' | 'medium' | 'hard' | 'saved'
  idiomCategory: 'all',
  idiomSearch: '',
  idiomReviewOpen: false,
  idiomReviewIdx: 0,
  idiomReviewRevealed: false,
  idiomReviewOrder: null,
  // Flashcards
  fcView: 'cards',
  fcBatch: 'all',
  fcStatus: 'all',
  fcSort: 'newest', // 'newest' (Mới nhất -> #1) | 'oldest' (#1 -> Mới nhất)
  fcSearch: '',
  fcIndex: 0,
  fcFlipped: false,
  fcOrderIds: null,
  fcExerciseMode: 'mix', // 'mix' | 'en2vi' | 'vi2en' | 'fill' | 'listen'
  fcExerciseRound: null,
  // Practice & Real Playable Arcade Games
  practiceMode: 'meteor', // 'meteor' | 'snake' | 'memory' | 'quiz' | 'write' | 'match'
  practiceBatch: 'all',
  practiceFairShuffle: { seenIds: [], cycleShuffles: 0 },
  quizRound: null,
  writeRound: null,
  matchRound: null,
  // Errors
  errorFilter: 'all',
  studyFormDrafts: {},
  arcadeCheckpoints: {}
};

const STUDY_UI_KEYS = [
  'tab', 'pathFilter', 'homeSettingsOpen', 'homeStickersOpen', 'currentPage', 'activeDayId', 'studySubTab',
  'pageGraded', 'wbHintsShown', 'lessonQuizAnswers', 'commFilter', 'commSearch', 'activeCommId',
  'activeCommReviewDayId', 'commQuizAnswers', 'situation', 'idiomLevel', 'idiomCategory', 'idiomSearch',
  'idiomReviewOpen', 'idiomReviewIdx', 'idiomReviewRevealed', 'idiomReviewOrder', 'fcView',
  'fcBatch', 'fcStatus', 'fcSort', 'fcSearch', 'fcIndex', 'fcFlipped', 'fcOrderIds',
  'practiceMode', 'practiceBatch', 'practiceFairShuffle', 'quizRound', 'writeRound', 'matchRound',
  'errorFilter', 'studyFormDrafts', 'arcadeCheckpoints'
];
const STUDY_UI_DEFAULTS = structuredClone(Object.fromEntries(STUDY_UI_KEYS.map(key => [key, ui[key]])));
const STUDY_FORM_IDS = [
  'cap-word', 'cap-pos', 'cap-ipa', 'cap-meaning', 'cap-example', 'cap-example-vi', 'cap-tip',
  'err-unit', 'err-wrong', 'err-correct', 'err-note'
];
const STUDY_WORD_IDS = ['nw-edit-id', 'nw-source-unit', 'nw-word', 'nw-pos', 'nw-ipa', 'nw-meaning', 'nw-example', 'nw-example-vi', 'nw-tip'];
const STUDY_FOCUS_IDS = new Set([
  ...STUDY_FORM_IDS, ...STUDY_WORD_IDS, 'ai-reply-input', 'ai-voice-confirm-input', 'scenario-reply-input', 'fc-ex-input', 'fc-essay-input', 'write-answer-input', 'unit-note-textarea',
  'comm-search-input', 'fc-search-input', 'idiom-search-input'
]);

function isGenericLegacyVocabTip(tip) {
  const t = String(tip || '').trim();
  if (!t) return false;
  return /ghép vào 1 câu|bằng cách đặt câu|Thường đứng sau mạo từ a\/an\/the|Thường đứng sau "be" hoặc trước danh từ|học nguyên cụm kèm 1 ví dụ ngắn/i.test(t);
}

function sanitizeLegacyVocabTips(merged) {
  let cleanedCount = 0;
  const cleanItem = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    if (isGenericLegacyVocabTip(obj.tip)) {
      obj.tip = '';
      cleanedCount++;
    }
    if (Array.isArray(obj.senses)) {
      obj.senses.forEach(s => {
        if (s && isGenericLegacyVocabTip(s.tip)) {
          s.tip = '';
          cleanedCount++;
        }
      });
    }
  };
  if (Array.isArray(merged.customVocab)) merged.customVocab.forEach(cleanItem);
  if (merged.vocabOverrides && typeof merged.vocabOverrides === 'object') {
    Object.values(merged.vocabOverrides).forEach(cleanItem);
  }
  return cleanedCount;
}

function normalizeLoadedState(rawObj) {
  const base = createDefaultState();
  if (!rawObj || typeof rawObj !== 'object') return base;
  const merged = { ...base, ...rawObj };
  if (Number(merged.speechRate) === 0.92) merged.speechRate = ENGLISH_SPEECH_RATE;
  if (Number(merged.speechRate) === 0.78) merged.speechRate = 0.88;
  merged.completedDays = Array.isArray(merged.completedDays) ? merged.completedDays : [];
  merged.completedComm = Array.isArray(merged.completedComm) ? merged.completedComm : [];
  merged.savedIdiomIds = Array.isArray(merged.savedIdiomIds) ? merged.savedIdiomIds : [];
  merged.rememberedIdiomIds = Array.isArray(merged.rememberedIdiomIds) ? merged.rememberedIdiomIds : [];
  merged.customVocab = Array.isArray(merged.customVocab) ? merged.customVocab : [];
  merged.deletedVocabIds = Array.isArray(merged.deletedVocabIds) ? merged.deletedVocabIds : [];
  merged.errors = Array.isArray(merged.errors) ? merged.errors : structuredClone(SEEDED_ERRORS);
  merged.unlockedStickers = Array.isArray(merged.unlockedStickers) ? merged.unlockedStickers : [];
  merged.vocabStatus = merged.vocabStatus && typeof merged.vocabStatus === 'object' ? merged.vocabStatus : {};
  merged.vocabOverrides = merged.vocabOverrides && typeof merged.vocabOverrides === 'object' ? merged.vocabOverrides : {};
  merged.unitNotes = merged.unitNotes && typeof merged.unitNotes === 'object' ? merged.unitNotes : {};
  merged.bookDrafts = merged.bookDrafts && typeof merged.bookDrafts === 'object' ? merged.bookDrafts : {};
  merged.pageScores = merged.pageScores && typeof merged.pageScores === 'object' ? merged.pageScores : {};
  const _cleanedLegacyTips = sanitizeLegacyVocabTips(merged);
  if (_cleanedLegacyTips > 0) merged._legacyTipsCleaned = _cleanedLegacyTips;
  const rawAi = merged.aiConfig && typeof merged.aiConfig === 'object' ? merged.aiConfig : {};
  merged.aiConfig = {
    geminiApiKey: String(rawAi.geminiApiKey || '').trim(),
    geminiModel: String(rawAi.geminiModel || '').trim(),
    geminiTtsModel: String(rawAi.geminiTtsModel || '').trim(),
    updatedAt: String(rawAi.updatedAt || '').trim()
  };
  const today = todayKey();
  if (merged.lastActiveDate !== today) {
    const prev = new Date((merged.lastActiveDate || today) + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    const diff = Math.round((now - prev) / 86400000);
    merged.streak = diff === 1 ? (merged.streak || 1) + 1 : 1;
    merged.dailyXp = 0;
    merged.todayVocabActions = 0;
    merged.todayStudyActions = 0;
    merged.lastActiveDate = today;
  }
  return merged;
}

function hasMeaningfulProgress(st) {
  if (!st || typeof st !== 'object') return false;
  if ((st.xp || 0) > 0) return true;
  if ((st.completedDays || []).length > 0) return true;
  if ((st.completedComm || []).length > 0) return true;
  if ((st.savedIdiomIds || []).length > 0) return true;
  if ((st.rememberedIdiomIds || []).length > 0) return true;
  if (Object.keys(st.vocabStatus || {}).length > 0) return true;
  if ((st.customVocab || []).length > 0) return true;
  if (Object.keys(st.vocabOverrides || {}).length > 0) return true;
  if ((st.deletedVocabIds || []).length > 0) return true;
  if (Object.keys(st.unitNotes || {}).some(k => String(st.unitNotes[k] || '').trim().length > 0)) return true;
  if (Object.keys(st.bookDrafts || {}).some(k => Object.keys(st.bookDrafts[k] || {}).length > 0)) return true;
  if (Object.keys(st.pageScores || {}).length > 0) return true;
  if ((st.unlockedStickers || []).length > 0) return true;
  if ((st.streak || 1) > 1) return true;
  if ((st.errors || []).length !== SEEDED_ERRORS.length) return true;
  if ((st.errors || []).some(e => e && e.resolved)) return true;
  if (String(st.userName || '').trim().length > 0) return true;
  return false;
}

function clearGuestLocalProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(`${STORAGE_KEY}::ip::`)) toRemove.push(k);
    }
    toRemove.forEach(k => localStorage.removeItem(k));
    localStorage.setItem(GUEST_CLAIMED_KEY, new Date().toISOString());
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

function migrateLegacyGmailToGuestIfNeeded() {
  if (activeAccount) return;
  const legacyProg = popLegacyGmailProgressIfAny();
  if (!legacyProg || !hasMeaningfulProgress(legacyProg)) return;
  try {
    const existingRaw = localStorage.getItem(STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : null;
    if (!hasMeaningfulProgress(existing)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(legacyProg));
    }
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

function resetTransientUiState() {
  if (studySaveTimer) clearTimeout(studySaveTimer);
  studySaveTimer = null;
  renderedStudyKey = '';
  lastStudyFocus = null;
  studyModalDraft = null;
  ui.aiSessions = {};
  stopVoiceCapture({ cancel: true });
  stopActiveArcadeGame();
  document.getElementById('add-word-modal')?.classList.add('hidden');
  document.getElementById('nw-dup-side-panel')?.classList.add('hidden');
  for (const draft of Object.values(aiTipState)) {
    if (draft.timer) clearTimeout(draft.timer);
    draft.seq++;
  }
  Object.assign(ui, structuredClone(STUDY_UI_DEFAULTS), { pathChapterOpen: new Map() });
  lastRenderedTab = null;
}

function studyContextKey() {
  if (ui.tab === 'pdfstudy') return `pdfstudy:${ui.currentPage}:${ui.studySubTab}`;
  if (ui.tab === 'comm') return `comm:${ui.activeCommId || ui.activeCommReviewDayId || 'list'}`;
  if (ui.tab === 'practice') return `practice:${ui.practiceMode}`;
  return ui.tab;
}

let lastSpeechContextKey = null;
function speechContextKey() {
  if (ui.tab === 'pdfstudy') return `pdfstudy:${ui.currentPage}:${ui.studySubTab}`;
  if (ui.tab === 'comm') return `comm:${ui.activeCommId || ui.activeCommReviewDayId || 'list'}`;
  if (ui.tab === 'situations') return `situations:${ui.situation?.id || ui.situation?.activeId || 'list'}`;
  if (ui.tab === 'idioms') return `idioms:${ui.idiomReviewOpen ? 'rev:' + ui.idiomReviewIdx : ui.idiomLevel + ':' + ui.idiomCategory}`;
  if (ui.tab === 'flashcards') return `flashcards:${ui.fcView}:${ui.fcBatch}:${ui.fcStatus}:${ui.fcIndex}`;
  if (ui.tab === 'exercises') return `exercises:${ui.fcExerciseMode}:${ui.fcExerciseRound?.index ?? -1}:${ui.fcExerciseRound?.startedAt ?? 0}`;
  if (ui.tab === 'practice') return `practice:${ui.practiceMode}`;
  return `tab:${ui.tab}:${ui.activeDayId || ''}`;
}

function readStudyFields(ids) {
  const values = {};
  for (const id of ids) {
    const field = document.getElementById(id);
    if (field) values[id] = field.value;
  }
  return values;
}

function writeStudyFields(ids, values) {
  if (!values || typeof values !== 'object') return;
  for (const id of ids) {
    const field = document.getElementById(id);
    if (field && typeof values[id] === 'string') field.value = values[id];
  }
}

function rememberStudyFormDrafts() {
  if (!activeAccount || !renderedStudyKey || studyRestoreInProgress) return;
  const values = readStudyFields(STUDY_FORM_IDS);
  if (Object.values(values).some(value => value.trim())) ui.studyFormDrafts[renderedStudyKey] = values;
  else delete ui.studyFormDrafts[renderedStudyKey];
}

function rememberArcadeCheckpoint() {
  if (!activeAccount || studyRestoreInProgress) return;
  const mode = renderedStudyKey.split(':')[1];
  if (!renderedStudyKey.startsWith('practice:') || !['meteor', 'snake', 'memory'].includes(mode)) return;
  const checkpoint = getActiveArcadeCheckpoint();
  if (checkpoint) ui.arcadeCheckpoints[mode] = checkpoint;
  else delete ui.arcadeCheckpoints[mode];
}

function describeStudyFocus(field) {
  if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement)) return null;
  let target;
  if (field.dataset.bkUnit) target = { book: field.dataset.bkUnit, page: field.dataset.bkPage, question: field.dataset.bkKey };
  else if (field.dataset.nwExtraField) target = { sense: field.dataset.nwExtraIdx, field: field.dataset.nwExtraField };
  else if (STUDY_FOCUS_IDS.has(field.id)) target = { id: field.id };
  if (!target) return null;
  return { ...target, context: renderedStudyKey, start: field.selectionStart, end: field.selectionEnd };
}

function restoreStudyFocus(focus) {
  if (!focus || focus.context !== renderedStudyKey) return;
  let field = focus.id && STUDY_FOCUS_IDS.has(focus.id) ? document.getElementById(focus.id) : null;
  if (focus.book) field = [...document.querySelectorAll('[data-bk-unit]')].find(el =>
    el.dataset.bkUnit === focus.book && el.dataset.bkPage === focus.page && el.dataset.bkKey === focus.question);
  if (focus.field) field = [...document.querySelectorAll('[data-nw-extra-field]')].find(el =>
    el.dataset.nwExtraIdx === focus.sense && el.dataset.nwExtraField === focus.field);
  if (!field || field.disabled || !field.getClientRects().length) return;
  field.focus({ preventScroll: true });
  if (field.selectionStart !== null && Number.isInteger(focus.start) && Number.isInteger(focus.end)) {
    field.setSelectionRange?.(focus.start, focus.end);
  }
}

function snapshotAiSessions() {
  const entries = Object.entries(ui.aiSessions).filter(([, session]) =>
    session.started || session.pendingVoice || session.draftText || session.interimText || session.replyInFlight);
  entries.sort(([a], [b]) => Number(a === ui.activeCommId) - Number(b === ui.activeCommId));
  return Object.fromEntries(entries.slice(-5).map(([id, session]) => [id, {
    started: session.started,
    turnIdx: session.turnIdx,
    maxTurns: session.maxTurns,
    messages: session.messages,
    pendingVoice: session.pendingVoice,
    draftText: session.replyInFlight || session.draftText || session.interimText || '',
    finished: session.finished,
    sessionSummary: session.sessionSummary
  }]));
}

function readStudyScroll(root) {
  return {
    top: Math.round(window.scrollY),
    panels: Object.fromEntries([...root.querySelectorAll('[data-scroll-preserve], #ai-chat-feed')].map(el => [
      el.dataset.scrollPreserve || el.id, [Math.round(el.scrollTop), Math.round(el.scrollLeft)]
    ]))
  };
}

function queueStudySessionSave() {
  if (!activeAccount || isHydratingAccount || studyRestoreInProgress) return;
  if (studySaveTimer) clearTimeout(studySaveTimer);
  studySaveTimer = setTimeout(flushStudySession, 250);
}

function flushStudySession() {
  if (studySaveTimer) clearTimeout(studySaveTimer);
  studySaveTimer = null;
  const root = document.getElementById('app-root');
  if (!activeAccount || isHydratingAccount || studyRestoreInProgress || !root || !renderedStudyKey) return;
  rememberStudyFormDrafts();
  rememberArcadeCheckpoint();
  const activeFocus = describeStudyFocus(document.activeElement);
  if (activeFocus) lastStudyFocus = activeFocus;
  const wordModalOpen = !document.getElementById('add-word-modal')?.classList.contains('hidden');
  const matchRound = ui.matchRound && {
    ...ui.matchRound,
    activeElapsedMs: Math.max(0, Date.now() - ui.matchRound.startedAt)
  };
  const view = {
    ...Object.fromEntries(STUDY_UI_KEYS.map(key => [key, ui[key]])),
    matchRound,
    pathChapterOpen: [...ui.pathChapterOpen],
    aiSessions: snapshotAiSessions()
  };
  const snapshot = {
    version: 1,
    view,
    scroll: readStudyScroll(root),
    focus: lastStudyFocus?.context === renderedStudyKey ? lastStudyFocus : null,
    wordModal: wordModalOpen ? {
      values: readStudyFields(STUDY_WORD_IDS),
      checked: document.getElementById('nw-primary-checked').checked,
      extraSenses: nwExtraSenses
    } : null
  };
  const previous = state.studySession;
  const payload = JSON.stringify(snapshot);
  if (previous) {
    const { updatedAt, ...previousSnapshot } = previous;
    if (payload === JSON.stringify(previousSnapshot)) return;
  }
  state.studySession = { ...JSON.parse(payload), updatedAt: new Date().toISOString() };
  saveState({ studyOnly: true });
}

function restoreAccountStudySession() {
  const snapshot = state.studySession;
  const view = snapshot?.version === 1 ? snapshot.view : null;
  if (!view || !NAV_ITEMS.some(item => item.id === view.tab)) return null;
  for (const key of STUDY_UI_KEYS) {
    if (Object.hasOwn(view, key)) ui[key] = view[key];
  }
  ui.currentPage = Math.max(1, Math.min(256, Math.trunc(Number(ui.currentPage) || 6)));
  if (!['main','notes','capture'].includes(ui.studySubTab)) ui.studySubTab = 'main';
  if (ui.quizRound && !ui.quizRound.questions?.[ui.quizRound.index]) ui.quizRound = null;
  if (ui.writeRound && !ui.writeRound.items?.[ui.writeRound.index]) ui.writeRound = null;
  if (ui.matchRound && !Array.isArray(ui.matchRound.left)) ui.matchRound = null;
  if (ui.matchRound) ui.matchRound.startedAt = Date.now() - (Number(ui.matchRound.activeElapsedMs) || 0);
  ui.studyFormDrafts ||= {};
  ui.arcadeCheckpoints ||= {};
  ui.pathChapterOpen = new Map((Array.isArray(view.pathChapterOpen) ? view.pathChapterOpen : []).filter(entry => Array.isArray(entry) && typeof entry[1] === 'boolean'));
  for (const [id, saved] of Object.entries(view.aiSessions || {})) {
    if (saved && Array.isArray(saved.messages) && ALL_COMM_LESSONS.some(lesson => lesson.id === id)) {
      Object.assign(getAiSession(id), saved, { evaluating: false, listening: false, interimText: '', testingKey: false });
    }
  }
  studyModalDraft = snapshot.wordModal;
  return snapshot;
}

function renderAccountStudySession(snapshot) {
  if (!snapshot) { render({ scrollToTop: true }); return; }
  studyRestoreInProgress = true;
  render();
  if (studyModalDraft?.values) {
    const { values, checked, extraSenses } = studyModalDraft;
    openWordModal(getAllVocab().find(word => String(word.id) === values['nw-edit-id']) || null);
    writeStudyFields(STUDY_WORD_IDS, values);
    document.getElementById('nw-primary-checked').checked = checked !== false;
    nwExtraSenses = Array.isArray(extraSenses) ? extraSenses.slice(0, 3) : [];
    renderNwExtraSensePanels();
    studyModalDraft = null;
  }
  const session = activeAccount;
  const context = renderedStudyKey;
  requestAnimationFrame(() => {
    if (activeAccount === session && renderedStudyKey === context) {
      for (const el of document.querySelectorAll('#app-root [data-scroll-preserve], #ai-chat-feed')) {
        const pos = snapshot.scroll?.panels?.[el.dataset.scrollPreserve || el.id];
        if (Array.isArray(pos)) { el.scrollTop = Number(pos[0]) || 0; el.scrollLeft = Number(pos[1]) || 0; }
      }
      window.scrollTo({ top: Math.max(0, Number(snapshot.scroll?.top) || 0), behavior: 'instant' });
      lastStudyFocus = snapshot.focus || null;
      restoreStudyFocus(lastStudyFocus);
    }
    studyRestoreInProgress = false;
  });
}

function loadState() {
  // v74: Chưa đăng nhập luôn bắt đầu web mới hoàn toàn (không tự tải tiến độ khách/IP cũ)
  return createDefaultState();
}

// v118: Sync Gemini API Key + Chat Model + Latest AI TTS Voice Model across all devices on the same account
function captureLocalAiConfigToState({ forceTouch = false } = {}) {
  const localKey = (getSavedGeminiKey() || '').trim();
  const localModel = (getSavedGeminiModel() || '').trim();
  const localTts = (getSavedTtsModel() || '').trim();
  const cur = state.aiConfig && typeof state.aiConfig === 'object'
    ? state.aiConfig
    : { geminiApiKey: '', geminiModel: '', geminiTtsModel: '', updatedAt: '' };
  const nextKey = localKey || (forceTouch ? '' : cur.geminiApiKey || '');
  const nextModel = localModel || cur.geminiModel || '';
  const nextTts = localTts || cur.geminiTtsModel || '';
  const changed =
    forceTouch ||
    nextKey !== (cur.geminiApiKey || '') ||
    nextModel !== (cur.geminiModel || '') ||
    nextTts !== (cur.geminiTtsModel || '');
  if (changed) {
    state.aiConfig = {
      geminiApiKey: nextKey,
      geminiModel: nextModel,
      geminiTtsModel: nextTts,
      updatedAt: new Date().toISOString()
    };
  }
  return changed;
}

function applyStateAiConfigToLocal(st = state) {
  const cfg = st?.aiConfig && typeof st.aiConfig === 'object' ? st.aiConfig : null;
  if (!cfg) return;
  const localKey = (getSavedGeminiKey() || '').trim();
  const localModel = (getSavedGeminiModel() || '').trim();
  const localTts = (getSavedTtsModel() || '').trim();
  if (cfg.geminiApiKey && cfg.geminiApiKey !== localKey) {
    saveGeminiKey(cfg.geminiApiKey);
  }
  if (cfg.geminiModel && !isInvalidPresetGeminiModel(cfg.geminiModel) && cfg.geminiModel !== localModel) {
    saveGeminiModel(cfg.geminiModel);
  }
  if (cfg.geminiTtsModel && !/gemini-3\.[58]/i.test(cfg.geminiTtsModel) && cfg.geminiTtsModel !== localTts) {
    saveTtsModel(cfg.geminiTtsModel);
  }
}

function scheduleCloudSync(delayMs = 600) {
  if (!activeAccount || activeAccount.mode !== 'cloud') return;
  if (cloudSyncDebounceId) clearTimeout(cloudSyncDebounceId);
  cloudSyncDebounceId = setTimeout(async () => {
    cloudSyncDebounceId = null;
    if (activeAccount && hasUnsavedChanges) {
      await commitActiveAccountNow({ silent: true });
    }
  }, delayMs);
}

function saveState({ studyOnly = false } = {}) {
  if (isHydratingAccount) return;
  try {
    state.savedAt = new Date().toISOString();
    state.deviceIp = '';
    if (activeAccount) {
      accountChangeRevision++;
      // Immediately persist to THIS account's isolated progress vault (never touches guest progress)
      const savedIso = saveCachedAccountProgressSync(activeAccount, state);
      if (activeAccount.mode === 'cloud') {
        hasUnsavedChanges = true;
        if (!studyOnly) hasUncommittedProgressEdits = true;
        scheduleCloudSync();
      } else {
        lastCommittedAt = savedIso || state.savedAt;
        hasUnsavedChanges = false;
      }
      updateAccountHeaderUi();
      return;
    }
    // v74: Chỉ lưu tiến độ khi đã đăng nhập tài khoản; chưa đăng nhập không lưu localStorage/IP
    return;
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

function formatTimeShort(isoStr) {
  if (!isoStr) return '';
  try {
    const d = new Date(isoStr);
    return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  } catch (_) {
    return '';
  }
}

function updateAccountHeaderUi() {
  if (state?.userAvatar && hdAvatarLoadedForKey !== getHdAvatarKey()) {
    hydrateHdAvatarFromIdb();
  }
  const btn = document.getElementById('header-account-btn');
  const avatarEl = document.getElementById('header-account-avatar');
  const labelEl = document.getElementById('header-account-label');
  const autoPill = document.getElementById('header-autosave-pill');
  const autoText = document.getElementById('header-autosave-text');
  if (!btn || !labelEl) return;

  if (activeAccount) {
    btn.classList.add('is-signed-in');
    const shortName = activeAccount.displayName || activeAccount.username;
    labelEl.textContent = shortName;
    btn.title = `Đang học bằng tài khoản @${activeAccount.username} (${activeAccount.mode === 'cloud' ? 'Cloud Sync' : 'Lưu tự động trên thiết bị'}) — Bấm để quản lý`;
    if (avatarEl) {
      if (state.userAvatar) {
        avatarEl.classList.add('has-photo');
        avatarEl.innerHTML = `<img class="header-avt-img" src="${getDisplayUserAvatarSrc()}" alt="Avatar" />`;
      } else {
        avatarEl.classList.remove('has-photo');
        avatarEl.textContent = '👤';
      }
    }
    if (autoPill && autoText) {
      autoPill.classList.remove('hidden');
      if (activeAccount.mode === 'cloud' && !lastCloudSyncOk) {
        autoPill.classList.add('is-dirty');
        autoText.textContent = '⚠️ Chỉ lưu máy';
        autoPill.title = lastCloudSyncError || 'Chưa đồng bộ được lên Cloud — bấm để thử lại';
      } else if (hasUnsavedChanges) {
        autoPill.classList.add('is-dirty');
        autoText.textContent = '🟡 Đang đồng bộ...';
        autoPill.title = 'Đang đồng bộ dữ liệu lên Cloud...';
      } else {
        autoPill.classList.remove('is-dirty');
        const t = formatTimeShort(lastCommittedAt);
        const prefix = activeAccount.mode === 'cloud' ? '☁️ Đã lưu' : '✓ Đã lưu';
        autoText.textContent = t ? `${prefix} ${t}` : prefix;
        autoPill.title = activeAccount.mode === 'cloud' ? 'Đã đồng bộ an toàn lên Cloud' : 'Đã lưu tự động trên thiết bị này';
      }
    }
  } else {
    btn.classList.remove('is-signed-in');
    labelEl.textContent = 'Đăng nhập';
    btn.title = 'Đăng nhập hoặc tạo tài khoản để học đúng tiến độ của bạn';
    if (avatarEl) {
      if (state.userAvatar) {
        avatarEl.classList.add('has-photo');
        avatarEl.innerHTML = `<img class="header-avt-img" src="${getDisplayUserAvatarSrc()}" alt="Avatar" />`;
      } else {
        avatarEl.classList.remove('has-photo');
        avatarEl.textContent = '👤';
      }
    }
    if (autoPill) autoPill.classList.add('hidden');
  }
}

async function commitActiveAccountNow({ silent = false, skipRemoteMerge = false, forcePull = false } = {}) {
  const session = activeAccount;
  if (!session) return false;
  flushStudySession();
  captureLocalAiConfigToState();
  if (activeAccountCommit?.session === session) {
    const previousResult = await activeAccountCommit.promise;
    if (activeAccount !== session || (!hasUnsavedChanges && !forcePull) || !previousResult) return previousResult;
    return commitActiveAccountNow({ silent, skipRemoteMerge, forcePull });
  }
  if (cloudSyncDebounceId) {
    clearTimeout(cloudSyncDebounceId);
    cloudSyncDebounceId = null;
  }
  const revision = accountChangeRevision;
  const operation = { session, promise: null };
  operation.promise = commitAccountProgress(session, structuredClone(state), { skipRemoteMerge, forcePull });
  activeAccountCommit = operation;
  try {
    const res = await operation.promise;
    if (activeAccount !== session) return false;
    if (revision !== accountChangeRevision) {
      scheduleCloudSync();
      return true;
    }
    const savedIso = typeof res === 'string' ? res : res?.savedAt;
    if (res?.mergedProgress) {
      const stripTs = (obj) => {
        if (!obj || typeof obj !== 'object') return '';
        try {
          const copy = { ...obj };
          delete copy.savedAt;
          delete copy.updatedAt;
          delete copy.lastSyncedAt;
          return JSON.stringify(copy);
        } catch (_) { return ''; }
      };
      const prevSig = stripTs(state);
      const nextState = normalizeLoadedState(res.mergedProgress);
      const nextSig = stripTs(nextState);
      isHydratingAccount = true;
      state = nextState;
      isHydratingAccount = false;
      applyStateAiConfigToLocal(state);
      if (nextSig !== prevSig) {
        const activeTag = (document.activeElement?.tagName || '').toUpperCase();
        const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || !!document.activeElement?.isContentEditable;
        if (ui.tab === 'pdfstudy' || ui.tab === 'exercises' || ui.tab === 'flashcards' || ui.tab === 'situations' || ui.tab === 'comm' || isTyping) {
          // v206: NEVER reload active study/audio tabs or interrupt speech/typing during background Cloud Sync!
          updateHeaderStats();
          renderNav();
          refreshMarginVocabCards(false);
        } else {
          render();
          refreshMarginVocabCards(true);
        }
      }
    }
    const isCloudAccount = activeAccount.mode === 'cloud';
    const prevCloudOk = lastCloudSyncOk;
    const cloudOk = !isCloudAccount || res?.cloudSynced !== false;
    lastCloudSyncOk = cloudOk;
    lastCloudSyncError = cloudOk ? '' : (res?.cloudError || 'Chưa đồng bộ được lên Cloud.');
    lastCommittedAt = savedIso || new Date().toISOString();
    if (cloudOk) {
      hasUnsavedChanges = false;
      hasUncommittedProgressEdits = false;
    } else {
      hasUnsavedChanges = true;
      // v143: Auto-retry failed cloud push in 6s & notify on first failure so data loss never goes unnoticed
      scheduleCloudSync(6000);
      if (silent && prevCloudOk) {
        showToast(`⚠️ Chưa đồng bộ lên Cloud: ${lastCloudSyncError}`);
      }
    }
    updateAccountHeaderUi();
    if (!silent) {
      if (cloudOk) {
        playSound('correct', state.soundEnabled);
        cheerBino(`${isCloudAccount ? '☁️ Đã đồng bộ Cloud' : '💾 Đã lưu tiến độ'} @${activeAccount.username} (${formatTimeShort(lastCommittedAt)})!`);
      } else {
        showToast(`⚠️ Đã lưu trên máy nhưng CHƯA lên Cloud: ${lastCloudSyncError}`);
      }
    }
    return cloudOk;
  } catch (err) {
    if (!silent) showToast(`⚠️ Lỗi lưu tài khoản: ${err?.message || 'Thử lại sau.'}`);
    return false;
  } finally {
    if (activeAccountCommit === operation) activeAccountCommit = null;
  }
}

function startAutoSaveLoop() {
  if (autoSaveTimerId) clearInterval(autoSaveTimerId);
  autoSaveTimerId = setInterval(async () => {
    if (activeAccount && hasUnsavedChanges) {
      // Save completely silently in the background — never pop up or distract the learner!
      await commitActiveAccountNow({ silent: true });
    }
  }, 60000);
}

function requestExitOrSwitch(onProceed) {
  flushStudySession();
  if (activeAccount && activeAccount.mode === 'cloud' && hasUncommittedProgressEdits) {
    pendingExitAction = onProceed;
    const userEl = document.getElementById('exit-save-username');
    const lastEl = document.getElementById('exit-save-last-time');
    if (userEl) userEl.textContent = `@${activeAccount.username}`;
    if (lastEl) lastEl.textContent = lastCommittedAt ? `lúc ${formatTimeShort(lastCommittedAt)}` : 'vừa xong';
    document.getElementById('exit-save-modal')?.classList.remove('hidden');
    refreshIcons();
    return;
  }
  onProceed();
}

function closeExitSaveModal() {
  document.getElementById('exit-save-modal')?.classList.add('hidden');
  pendingExitAction = null;
}

async function activateAccountSession(session, { isNewRegistration = false, preservedGuestProgress = false } = {}) {
  activeAccount = session;
  isHydratingAccount = true;
  resetTransientUiState();
  hasUncommittedProgressEdits = false;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  if (isNewRegistration) {
    // Registration already committed initialProgress (guest progress or clean default)
    const saved = getCachedAccountProgressSync(session) || state;
    isHydratingAccount = true;
    state = normalizeLoadedState(saved);
    isHydratingAccount = false;
    lastCommittedAt = state.savedAt || new Date().toISOString();
    hasUnsavedChanges = false;
    if (preservedGuestProgress) {
      showToast(`🎉 Đã tạo tài khoản @${session.username} và giữ nguyên toàn bộ tiến độ hiện có (${state.completedDays.length} ngày · ${state.xp} XP)!`);
    } else {
      showToast(`🎉 Đã tạo tài khoản @${session.username}! Tiến độ của bạn sẽ luôn được lưu tự động.`);
    }
  } else {
    // Sign in to an existing account -> load THAT EXACT account's progress!
    const saved = await loadAccountProgress(session);
    const loadSt = getLastCloudLoadStatus();
    isHydratingAccount = true;
    state = saved ? normalizeLoadedState(saved) : createDefaultState();
    if (!state.userName && session.displayName) state.userName = session.displayName;
    isHydratingAccount = false;
    applyStateAiConfigToLocal(state);
    if (loadSt.ok && captureLocalAiConfigToState()) {
      saveState();
      commitActiveAccountNow({ silent: true }).catch(() => {});
    }
    lastCommittedAt = state.savedAt || null;
    hasUnsavedChanges = false;
    if (session.mode === 'cloud' && !loadSt.ok) {
      lastCloudSyncOk = false;
      lastCloudSyncError = loadSt.error || 'Chưa đọc được dữ liệu từ Cloud.';
      showToast(`⚠️ Không tải được Cloud: ${lastCloudSyncError}`);
    } else {
      if (!saved && loadSt.source === 'empty') {
        await commitActiveAccountNow({ silent: true });
      }
      const vocabLen = Array.isArray(state.customVocab) ? state.customVocab.length : 0;
      showToast(`✅ Xin chào @${session.username}! Đã tải tiến độ (${vocabLen} từ tự thêm · ${state.completedDays.length} ngày · ${state.xp} XP).`);
    }
  }

  document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  updateAccountHeaderUi();
  closeAccountAuthModal();
  renderAccountStudySession(restoreAccountStudySession());
  refreshMarginVocabCards(true);
  if (typeof maybeShowFirstTimeOnboarding === 'function') {
    maybeShowFirstTimeOnboarding(session?.username || '', !!isNewRegistration);
  }
}

function openAccountAuthModal(preferredTab = null) {
  stopSpeaking();
  authModalError = '';
  authModalBusy = false;
  try {
    if (preferredTab) {
      authModalTab = preferredTab;
    } else if (!activeAccount) {
      const known = listKnownDeviceAccounts();
      authModalTab = (hasMeaningfulProgress(state) && known.length === 0) ? 'register' : 'login';
    }
    renderAccountAuthModal();
  } catch (err) {
    console.error('[HiNo Auth] renderAccountAuthModal failed:', err);
  }
  document.getElementById('account-auth-modal')?.classList.remove('hidden');
  try { refreshIcons(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

function closeAccountAuthModal() {
  document.getElementById('account-auth-modal')?.classList.add('hidden');
  authModalError = '';
  authModalBusy = false;
}

function renderAccountAuthModal({ prefillUsername = '' } = {}) {
  const body = document.getElementById('account-auth-body');
  if (!body) return;

  if (activeAccount) {
    const initial = (activeAccount.displayName || activeAccount.username || 'U').trim().charAt(0).toUpperCase();
    const modeBadge = activeAccount.mode === 'cloud'
      ? '<span class="badge badge-indigo">☁️ Đồng bộ Cloud đa thiết bị</span>'
      : '<span class="badge badge-green">💻 Lưu tự động theo tài khoản</span>';
    const syncBadge = (activeAccount.mode === 'cloud' && !lastCloudSyncOk)
      ? `<span class="badge badge-amber" title="${escapeHtml(lastCloudSyncError)}">⚠️ Chỉ mới lưu trên máy (chưa lên Cloud)</span>`
      : hasUnsavedChanges
        ? '<span class="badge badge-amber">🟡 Đang đồng bộ thay đổi...</span>'
        : `<span class="badge badge-green">${activeAccount.mode === 'cloud' ? '☁️ Đã đồng bộ Cloud' : '✓ Đã lưu'} ${escapeHtml(formatTimeShort(lastCommittedAt) || 'vừa xong')}</span>`;
    const vocabMastered = Object.values(state.vocabStatus || {}).filter(v => v === 'mastered').length;
    const errorHtml = authModalError ? `<div class="auth-error-box">⚠️ ${escapeHtml(authModalError)}</div>` : '';
    const unlockedIds = Array.isArray(state.unlockedStickers) ? state.unlockedStickers : [];
    const unlockedSet = new Set(unlockedIds);
    if (!state.stickerUnlockedAt || typeof state.stickerUnlockedAt !== 'object') {
      state.stickerUnlockedAt = {};
    }
    const nowIso = new Date().toISOString();
    let tsAdded = false;
    for (const id of unlockedIds) {
      if (!state.stickerUnlockedAt[id]) {
        state.stickerUnlockedAt[id] = nowIso;
        tsAdded = true;
      }
    }
    if (tsAdded) {
      try { saveState(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    }
    const unlockedBadges = COLLECTIBLE_STICKERS.filter(s => unlockedSet.has(s.id));
    const lockedBadges = COLLECTIBLE_STICKERS.filter(s => !unlockedSet.has(s.id));
    const formatBadgeTime = (iso) => {
      if (!iso) return 'Đã mở khóa';
      try {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return 'Đã mở khóa';
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        const hh = String(d.getHours()).padStart(2, '0');
        const mi = String(d.getMinutes()).padStart(2, '0');
        return `${dd}/${mm}/${yyyy} · ${hh}:${mi}`;
      } catch (_) { return 'Đã mở khóa'; }
    };
    const streakTierNow = getStreakTier(state.streak || 0);
    const curRankNow = getRankInfo(state.xp || 0);
    const activeProfileTab = window.__hinoProfileModalTab || 'profile';
    const activeCollTab = window.__hinoCollSubTab || 'badges';
    if (!state.rankUnlockedAt || typeof state.rankUnlockedAt !== 'object') {
      state.rankUnlockedAt = {};
    }
    let rankTsAdded = false;
    const curXpNum = Number(state.xp || 0);
    RANKS.forEach((rk, i) => {
      const lv = i + 1;
      if (curXpNum >= rk.min && !state.rankUnlockedAt[lv]) {
        state.rankUnlockedAt[lv] = nowIso;
        rankTsAdded = true;
      }
    });
    if (rankTsAdded) {
      try { saveState(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    }
    const unlockedRanksCount = RANKS.filter(rk => curXpNum >= rk.min).length;
    const renderStageCard = ({ src, alt, kicker, title, desc, timeText, stateCls, pillHtml }) => `
      <div class="hst-card ${stateCls}">
        <div class="hst-beam" aria-hidden="true"></div>
        <div class="hst-pedestal-wrap">
          <img class="hst-trophy-img" src="${src}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />
          <div class="hst-pedestal" aria-hidden="true"></div>
        </div>
        <div class="hst-info">
          <div class="hst-kicker">${escapeHtml(kicker)}</div>
          <div class="hst-title">${escapeHtml(title)}</div>
          <div class="hst-desc">${desc}</div>
          ${timeText ? `<div class="hst-time">🕒 ${escapeHtml(timeText)}</div>` : ''}
          <div class="hst-pill-row">${pillHtml}</div>
        </div>
      </div>`;

    const rankStageItems = RANKS.map((rk, i) => {
      const lv = i + 1;
      const isCurrent = lv === curRankNow.level;
      const isUnlocked = curXpNum >= rk.min;
      const src = (typeof RANK_3D_ASSETS !== 'undefined' && RANK_3D_ASSETS[lv]) ? RANK_3D_ASSETS[lv] : 'assets/ranks/rank-trophy.webp?v=fix-218';
      return renderStageCard({
        src,
        alt: rk.title,
        kicker: `LV.${lv} / ${RANKS.length}`,
        title: rk.title,
        desc: `Mốc: <strong>${rk.min.toLocaleString('vi-VN')} XP</strong>`,
        timeText: isUnlocked ? formatBadgeTime(state.rankUnlockedAt[lv]) : '',
        stateCls: isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked',
        pillHtml: isCurrent
          ? '<span class="hst-pill is-cur">👑 Đang giữ</span>'
          : isUnlocked
            ? '<span class="hst-pill is-ok">✓ Đã đạt</span>'
            : `<span class="hst-pill is-lock">🔒 +${(rk.min - curXpNum).toLocaleString('vi-VN')} XP</span>`
      });
    }).join('');
    // Duplicate track once for seamless infinite slow marquee loop
    const badgeStageItems = [...unlockedBadges, ...lockedBadges].map(b => {
      const isOwn = unlockedSet.has(b.id);
      return renderStageCard({
        src: b.img || 'assets/ranks/rank-trophy.webp?v=fix-218',
        alt: b.name || '',
        kicker: b.tier || 'Thành tựu',
        title: b.name || b.title || b.id,
        desc: escapeHtml(b.desc || b.requirement || 'Thành tựu HiNo English'),
        timeText: isOwn ? formatBadgeTime(state.stickerUnlockedAt[b.id]) : '',
        stateCls: isOwn ? 'is-unlocked' : 'is-locked',
        pillHtml: isOwn
          ? '<span class="hst-pill is-ok">✓ Đã mở</span>'
          : '<span class="hst-pill is-lock">🔒 Chưa mở</span>'
      });
    }).join('');
    const badgesStageHtml = `
      <div class="hst-stage" aria-label="Sân khấu 20 huy hiệu">
        <div class="hst-stage-glow" aria-hidden="true"></div>
        <div class="hst-viewport">
          <div class="hst-track is-badges-track">${badgeStageItems}${badgeStageItems}</div>
        </div>
        <div class="hst-hint">✨ Tự cuộn chậm · Rê chuột để dừng xem chi tiết huy hiệu</div>
      </div>`;
    const ranksListHtml = `
      <div class="hst-stage" aria-label="Sân khấu 14 danh hiệu">
        <div class="hst-stage-glow" aria-hidden="true"></div>
        <div class="hst-viewport">
          <div class="hst-track is-ranks-track">${rankStageItems}${rankStageItems}</div>
        </div>
        <div class="hst-hint">✨ Tự cuộn chậm · Rê chuột để dừng ngắm từng danh hiệu</div>
      </div>`;
    const streakDaysNum = Math.max(0, Number(state.streak || 0));
    const bestStreakNum = Math.max(streakDaysNum, Number(state.bestStreak || streakDaysNum));
    const unlockedStreaksCount = STREAK_EVOLUTION_TIERS.filter(t => bestStreakNum >= t.min).length;
    const streakStageItems = STREAK_EVOLUTION_TIERS.map(t => {
      const isCurrent = t.id === streakTierNow.id;
      const isUnlocked = bestStreakNum >= t.min;
      return renderStageCard({
        src: `assets/streaks/${t.id}.webp?v=fix-218`,
        alt: t.name,
        kicker: t.badge,
        title: t.name,
        desc: escapeHtml(t.desc),
        timeText: isCurrent ? `Hiện tại: ${streakDaysNum} ngày` : isUnlocked ? `Đã vượt mốc ${t.min} ngày` : '',
        stateCls: isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked',
        pillHtml: isCurrent
          ? '<span class="hst-pill is-cur">🔥 Đang giữ</span>'
          : isUnlocked
            ? '<span class="hst-pill is-ok">✓ Đã đạt</span>'
            : `<span class="hst-pill is-lock">🔒 Cần ${t.min} ngày</span>`
      });
    }).join('');
    const streaksStageHtml = `
      <div class="hst-stage" aria-label="Sân khấu 8 ngọn lửa Streak 3D">
        <div class="hst-stage-glow" aria-hidden="true"></div>
        <div class="hst-viewport">
          <div class="hst-track is-streaks-track">${streakStageItems}${streakStageItems}</div>
        </div>
        <div class="hst-hint">✨ Tự cuộn chậm · Rê chuột để dừng ngắm 8 ngọn lửa 3D</div>
      </div>`;
    const badgesListHtml = unlockedBadges.length
      ? unlockedBadges.map(b => `
          <div class="auth-badge-item is-unlocked">
            <div class="auth-badge-ico is-real-medal"><img src="${b.img || 'assets/ranks/rank-trophy.webp?v=fix-218'}" alt="${escapeHtml(b.name || '')}" loading="lazy" decoding="async" /></div>
            <div class="auth-badge-copy">
              <div class="auth-badge-name">${escapeHtml(b.name || b.title || b.id)}</div>
              <div class="auth-badge-desc">${escapeHtml(b.desc || b.requirement || 'Thành tựu học tập HiNo English')}</div>
              <div class="auth-badge-time">🕒 Đạt được: <strong>${escapeHtml(formatBadgeTime(state.stickerUnlockedAt[b.id]))}</strong></div>
            </div>
            <span class="auth-badge-pill">Đã mở</span>
          </div>`).join('')
      : `<div class="auth-badge-empty">Chưa có huy hiệu nào được mở khóa. Hoàn thành 1 mục tiêu ngày hôm nay để nhận huy hiệu đầu tiên nhé!</div>`;
    const lockedListHtml = lockedBadges.length
      ? `<details class="auth-locked-details">
           <summary>🔒 Chưa mở khóa (${lockedBadges.length} huy hiệu)</summary>
           <div class="auth-badge-list is-locked-list">
             ${lockedBadges.map(b => `
               <div class="auth-badge-item is-locked">
                 <div class="auth-badge-ico is-real-medal is-locked-medal"><img src="${b.img || 'assets/ranks/rank-trophy.webp?v=fix-218'}" alt="${escapeHtml(b.name || '')}" loading="lazy" decoding="async" /></div>
                 <div class="auth-badge-copy">
                   <div class="auth-badge-name">${escapeHtml(b.name || b.title || b.id)}</div>
                   <div class="auth-badge-desc">${escapeHtml(b.desc || b.requirement || 'Tiếp tục học để mở khóa')}</div>
                 </div>
               </div>`).join('')}
           </div>
         </details>`
      : '';

    document.querySelector('#account-auth-modal .modal-box')?.classList.toggle('is-stage-wide', activeProfileTab === 'badges');
    body.innerHTML = `
      <div class="auth-mini-tabs" role="tablist">
        <button type="button" class="auth-mini-tab ${activeProfileTab === 'profile' ? 'is-active' : ''}" data-profile-subtab="profile">👤 Hồ sơ</button>
        <button type="button" class="auth-mini-tab ${activeProfileTab === 'badges' ? 'is-active' : ''}" data-profile-subtab="badges">🎖️ Huy hiệu &amp; Thành tựu <span>${unlockedBadges.length}/${COLLECTIBLE_STICKERS.length}</span></button>
      </div>

      <div class="auth-subpane" data-profile-pane="badges" style="${activeProfileTab === 'badges' ? '' : 'display:none;'}">
        <div class="auth-badge-summary">
          <div class="auth-bs-chip"><span>🎖️ Đã thu thập</span><strong>${unlockedBadges.length} / ${COLLECTIBLE_STICKERS.length}</strong></div>
          <div class="auth-bs-chip"><span>🏆 Danh hiệu V1</span><strong>${escapeHtml(curRankNow?.current?.title || 'Cấp ' + (curRankNow?.level || 1))}</strong></div>
          <div class="auth-bs-chip"><span>🔥 Dạng Streak</span><strong style="display:inline-flex;align-items:center;gap:4px;">${renderStreakFlameSvg(streakTierNow, 15)}${escapeHtml(streakTierNow.name)}</strong></div>
        </div>
        <div class="auth-coll-pills is-triple" role="tablist">
          <button type="button" class="auth-coll-pill ${activeCollTab === 'badges' ? 'is-active' : ''}" data-coll-subtab="badges">🎖️ Huy hiệu (${unlockedBadges.length}/${COLLECTIBLE_STICKERS.length})</button>
          <button type="button" class="auth-coll-pill ${activeCollTab === 'ranks' ? 'is-active' : ''}" data-coll-subtab="ranks">🏆 Danh hiệu (${unlockedRanksCount}/${RANKS.length})</button>
          <button type="button" class="auth-coll-pill ${activeCollTab === 'streaks' ? 'is-active' : ''}" data-coll-subtab="streaks">🔥 BST Streak (${unlockedStreaksCount}/${STREAK_EVOLUTION_TIERS.length})</button>
        </div>
        <div data-coll-pane="badges" style="${activeCollTab === 'badges' ? '' : 'display:none;'}">
          ${badgesStageHtml}
        </div>
        <div data-coll-pane="ranks" style="${activeCollTab === 'ranks' ? '' : 'display:none;'}">
          ${ranksListHtml}
        </div>
        <div data-coll-pane="streaks" style="${activeCollTab === 'streaks' ? '' : 'display:none;'}">
          ${streaksStageHtml}
        </div>
      </div>

      <div class="auth-subpane" data-profile-pane="profile" style="${activeProfileTab === 'profile' ? '' : 'display:none;'}">
      <div class="auth-account-card">
        <div class="auth-avatar-upload-wrap" id="account-avatar-trigger" title="Bấm để tải ảnh đại diện của bạn">
          <div class="auth-avatar-circle">
            ${getDisplayUserAvatarSrc() ? `<img src="${getDisplayUserAvatarSrc()}" alt="Avatar" />` : escapeHtml(initial)}
          </div>
          <span class="auth-avatar-cam-badge" aria-hidden="true">📷</span>
          <input type="file" id="account-avatar-file-input" accept="image/*" hidden />
        </div>
        <div style="min-width:0;flex:1;">
          <div style="font-weight:900;font-size:15.5px;color:var(--text-primary);">${escapeHtml(activeAccount.displayName || activeAccount.username)}</div>
          <div style="font-size:12.5px;color:var(--indigo-text);font-weight:800;word-break:break-all;">@${escapeHtml(activeAccount.username)}</div>
          <div class="auth-pro-meta-row">
            ${syncBadge || modeBadge}
          </div>
          <div class="auth-avatar-actions is-compact">
            <button type="button" id="account-avatar-upload-btn" class="auth-avt-btn">📷 Đổi ảnh</button>
            ${state.userAvatar ? '<button type="button" id="account-avatar-remove-btn" class="auth-avt-btn is-remove">🗑️ Xóa</button>' : ''}
          </div>
        </div>
      </div>

      <div class="auth-stats-grid is-kpi-pro">
        <div class="auth-kpi-tile is-kpi-route">
          <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.9"/><circle cx="17.5" cy="6.5" r="2.5" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.9"/><path d="M9 17.5h3.5a3.5 3.5 0 0 0 0-7H11a3.5 3.5 0 0 1 0-7h4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>
          <div class="auth-kpi-meta"><span class="auth-kpi-lbl">LỘ TRÌNH</span><strong class="auth-kpi-val">${(state.completedDays || []).length}/${DAILY_PLAN.length} ngày</strong></div>
        </div>
        <div class="auth-kpi-tile is-kpi-xp">
          <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.4 5.2 5.6.7-4.1 3.9 1 5.7L12 15.8l-4.9 2.7 1-5.7-4.1-3.9 5.6-.7z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
          <div class="auth-kpi-meta"><span class="auth-kpi-lbl">KINH NGHIỆM</span><strong class="auth-kpi-val">${(state.xp || 0).toLocaleString('vi-VN')} XP</strong></div>
        </div>
        <div class="auth-kpi-tile is-kpi-streak">
          <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12.5 3.2c.6 2.8-.6 4.7-2 6.2-1.2 1.2-2.5 2.5-2.5 4.8a5.5 5.5 0 0 0 11 0c0-3.2-2-5.4-3.3-6.8-.3 1.5-1.1 2.3-2 2.6.5-2.2.3-4.8-1.2-6.8z" fill="currentColor" opacity=".24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
          <div class="auth-kpi-meta"><span class="auth-kpi-lbl">STREAK</span><strong class="auth-kpi-val">${state.streak || 1} ngày</strong></div>
        </div>
        <div class="auth-kpi-tile is-kpi-vocab">
          <span class="auth-kpi-ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h11.5v15H7a2.5 2.5 0 0 0-2.5 2.5z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 11.2l1.8 1.8 3.6-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <div class="auth-kpi-meta"><span class="auth-kpi-lbl">ĐÃ THUỘC</span><strong class="auth-kpi-val">${vocabMastered} từ</strong></div>
        </div>
      </div>

      <div class="auth-pro-sync-note"><span class="auth-sync-vico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7.5 18h9.8a4.2 4.2 0 0 0 .7-8.3A5.8 5.8 0 0 0 6.8 8.2 4.5 4.5 0 0 0 7.5 18z" fill="currentColor" opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.8 13.2l1.6 1.6 3.2-3.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Tự động lưu &amp; đồng bộ cho <strong>@${escapeHtml(activeAccount.username)}</strong></div>

      ${errorHtml}

      <div class="auth-pro-actions">
        <button type="button" id="account-save-now-btn" class="btn-3d btn-green btn-sm" style="flex:1;">💾 Lưu ngay</button>
        <button type="button" id="account-signout-btn" class="btn-3d btn-amber btn-sm" style="flex:1;">🚪 Đăng xuất</button>
      </div>

      <button type="button" id="account-open-onboarding-btn" class="auth-guide-reopen-btn is-compact">
        <span>📖</span>
        <span><strong>Hướng dẫn thiết lập</strong><small>API Key, sách PDF &amp; lưu ý nhanh</small></span>
        <span aria-hidden="true">→</span>
      </button>

      <details class="auth-pro-pass-box">
        <summary>🔐 Đổi mật khẩu</summary>
        <form id="account-change-pass-form" class="stack-sm" style="margin-top:10px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu hiện tại</label>
            <div class="auth-pass-wrap">
              <input id="auth-cur-pass" type="password" class="input-field" required minlength="6" autocomplete="current-password" placeholder="Nhập mật khẩu hiện tại">
              <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-cur-pass" aria-label="Hiện/ẩn mật khẩu">👁️</button>
            </div>
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu mới (ít nhất 6 ký tự)</label>
            <div class="auth-pass-wrap">
              <input id="auth-new-pass" type="password" class="input-field" required minlength="6" autocomplete="new-password" placeholder="Nhập mật khẩu mới">
              <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-new-pass" aria-label="Hiện/ẩn mật khẩu">👁️</button>
            </div>
          </div>
          <button type="submit" class="btn-3d btn-sky btn-sm" style="width:100%;">Cập nhật mật khẩu</button>
        </form>
      </details>
      </div>
    `;
    body.querySelectorAll('[data-profile-subtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.profileSubtab;
        window.__hinoProfileModalTab = tab;
        body.querySelectorAll('[data-profile-subtab]').forEach(b => b.classList.toggle('is-active', b.dataset.profileSubtab === tab));
        body.querySelectorAll('[data-profile-pane]').forEach(p => { p.style.display = p.dataset.profilePane === tab ? '' : 'none'; });
        document.querySelector('#account-auth-modal .modal-box')?.classList.toggle('is-stage-wide', tab === 'badges');
      });
    });
    body.querySelectorAll('[data-coll-subtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.collSubtab;
        window.__hinoCollSubTab = sub;
        body.querySelectorAll('[data-coll-subtab]').forEach(b => b.classList.toggle('is-active', b.dataset.collSubtab === sub));
        body.querySelectorAll('[data-coll-pane]').forEach(p => { p.style.display = p.dataset.collPane === sub ? '' : 'none'; });
      });
    });
    return;
  }

  document.querySelector('#account-auth-modal .modal-box')?.classList.remove('is-stage-wide');
  const knownAccounts = listKnownDeviceAccounts();
  const hasGuestData = hasMeaningfulProgress(state);
  const errorHtml = authModalError ? `<div class="auth-error-box">⚠️ ${escapeHtml(authModalError)}</div>` : '';

  const tabsHtml = `
    <div class="auth-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="${authModalTab === 'login'}" class="auth-tab-btn ${authModalTab === 'login' ? 'is-active' : ''}" data-auth-tab="login">
        🔑 Đăng nhập
      </button>
      <button type="button" role="tab" aria-selected="${authModalTab === 'register'}" class="auth-tab-btn ${authModalTab === 'register' ? 'is-active' : ''}" data-auth-tab="register">
        ✨ Tạo tài khoản mới
      </button>
    </div>
  `;

  if (authModalTab === 'register') {
    const preserveBanner = hasGuestData ? `
      <div class="auth-preserve-banner">
        🎉 <strong>Giữ nguyên tiến độ hiện tại trên thiết bị!</strong><br>
        Thiết bị này đang có <strong>${(state.completedDays || []).length} ngày hoàn thành · ${state.xp || 0} XP</strong>. Khi bạn tạo tài khoản mới ngay bây giờ, toàn bộ tiến độ này sẽ được chuyển nguyên vẹn vào tài khoản của bạn!
      </div>
    ` : `
      <div style="padding:10px 12px;border-radius:12px;background:var(--indigo-soft);border:1.5px solid #a5b4fc;font-size:12.5px;line-height:1.55;color:var(--indigo-text);font-weight:700;">
        ✨ Tạo tài khoản web bằng <strong>Tên đăng nhập + Mật khẩu</strong> (không cần Gmail). Mọi tiến độ học tập sẽ được lưu riêng cho tài khoản của bạn!
      </div>
    `;

    body.innerHTML = `
      ${tabsHtml}
      ${preserveBanner}
      ${errorHtml}
      <form id="account-register-form" class="stack-sm">
        <div>
          <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Tên đăng nhập *</label>
          <input id="auth-reg-username" type="text" class="input-field" style="width:100%;" required minlength="3" maxlength="32" autocomplete="username" placeholder="VD: kiettran, minh_anh01 (không dấu, không cách)">
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Tên hiển thị (tùy chọn)</label>
          <input id="auth-reg-name" type="text" class="input-field" style="width:100%;" maxlength="40" value="${escapeHtml(state.userName || '')}" placeholder="VD: Kiệt Trần">
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu * (tối thiểu 6 ký tự)</label>
          <div class="auth-pass-wrap">
            <input id="auth-reg-password" type="password" class="input-field" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Nhập mật khẩu">
            <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-reg-password" aria-label="Hiện/ẩn mật khẩu">👁️</button>
          </div>
        </div>
        <div>
          <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Nhập lại mật khẩu *</label>
          <div class="auth-pass-wrap">
            <input id="auth-reg-password2" type="password" class="input-field" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Nhập lại mật khẩu để xác nhận">
            <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-reg-password2" aria-label="Hiện/ẩn mật khẩu">👁️</button>
          </div>
        </div>
        <button type="submit" id="auth-register-submit" class="btn-3d btn-green" style="width:100%;" ${authModalBusy ? 'disabled' : ''}>
          ${authModalBusy ? '⏳ Đang tạo tài khoản...' : (hasGuestData ? '✨ Tạo tài khoản & Giữ nguyên tiến độ' : '✨ Tạo tài khoản mới')}
        </button>
      </form>
    `;
    return;
  }

  const knownListHtml = knownAccounts.length ? `
    <div class="stack-sm">
      <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Tài khoản đã đăng nhập trên thiết bị này (chọn để điền nhanh tên đăng nhập):</div>
      ${knownAccounts.map(acc => `
        <div class="auth-saved-item">
          <div style="min-width:0;">
            <div style="font-weight:800;color:var(--text-primary);word-break:break-all;">👤 @${escapeHtml(acc.username)} ${acc.displayName && acc.displayName !== acc.username ? `<span style="font-weight:600;color:var(--text-muted);">(${escapeHtml(acc.displayName)})</span>` : ''}</div>
            <div style="font-size:11.5px;color:var(--text-muted);">${acc.daysDone} ngày · ${acc.xp} XP${acc.savedAt ? ` · lưu ${formatTimeShort(acc.savedAt)}` : ''}</div>
          </div>
          <button type="button" class="btn-3d btn-white btn-sm" data-prefill-username="${escapeHtml(acc.username)}">Chọn</button>
        </div>
      `).join('')}
    </div>
  ` : '';

    body.innerHTML = `
    ${tabsHtml}
    <div style="padding:10px 12px;border-radius:12px;background:var(--indigo-soft);border:1.5px solid #a5b4fc;font-size:12.5px;line-height:1.55;color:var(--indigo-text);font-weight:700;">
      🔑 Chỉ cần nhập đúng <strong>Tên đăng nhập</strong> và <strong>Mật khẩu</strong> — hệ thống sẽ tự mở đúng tiến độ học của tài khoản đó (không cần Gmail)!
    </div>
    ${errorHtml}
    <form id="account-login-form" class="stack-sm">
      <div>
        <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Tên đăng nhập *</label>
        <input id="auth-login-username" type="text" class="input-field" style="width:100%;" required autocomplete="username" value="${escapeHtml(prefillUsername)}" placeholder="Nhập tên đăng nhập của bạn">
      </div>
      <div>
        <label style="display:block;font-size:12px;font-weight:800;margin-bottom:4px;">Mật khẩu *</label>
        <div class="auth-pass-wrap">
          <input id="auth-login-password" type="password" class="input-field" required minlength="6" autocomplete="current-password" placeholder="Nhập mật khẩu">
          <button type="button" class="auth-pass-toggle" data-toggle-pass="auth-login-password" aria-label="Hiện/ẩn mật khẩu">👁️</button>
        </div>
      </div>
      <button type="submit" id="auth-login-submit" class="btn-3d btn-green" style="width:100%;" ${authModalBusy ? 'disabled' : ''}>
        ${authModalBusy ? '⏳ Đang kiểm tra...' : '🔑 Đăng nhập & Học đúng tiến độ'}
      </button>
    </form>
    ${knownListHtml}
  `;
}

// v131: Loại bỏ hoàn toàn đồng bộ/nhận diện theo IP thiết bị — chỉ đồng bộ duy nhất qua tài khoản Cloud!
async function detectDeviceIp() {
  currentDeviceIp = '';
  state.deviceIp = '';
  updateDeviceIpUi();
}

function updateDeviceIpUi() {
  const el = document.getElementById('device-ip-val');
  if (el) el.textContent = activeAccount?.mode === 'cloud' ? 'Đồng bộ theo tài khoản Cloud' : 'Chưa đăng nhập Cloud';
}

function splitPosList(posStr) {
  const raw = String(posStr || '').trim();
  if (!raw) return ['phr'];
  const parts = raw.split(/\s*[,/]\s*/).map(s => s.trim().toLowerCase()).filter(Boolean);
  return parts.length ? [...new Set(parts)] : ['phr'];
}

function getWordAllPosList(item) {
  const list = [...splitPosList(item?.pos)];
  (item?.extraSenses || []).forEach(s => {
    splitPosList(s?.pos).forEach(p => {
      if (!list.includes(p)) list.push(p);
    });
  });
  return list;
}

function formatWordPosSummary(item) {
  return getWordAllPosList(item).join(' · ');
}

function getWordAllSenses(item) {
  if (!item) return [];
  const primary = {
    pos: String(item.pos || 'phr').trim().toLowerCase(),
    ipa: item.ipa || '',
    meaning: item.meaning || '',
    example: item.example || '',
    exampleVi: item.exampleVi || '',
    tip: item.tip || ''
  };
  const extras = Array.isArray(item.extraSenses)
    ? item.extraSenses
        .filter(s => s && String(s.meaning || '').trim())
        .map(s => ({
          pos: String(s.pos || 'phr').trim().toLowerCase(),
          ipa: s.ipa || '',
          meaning: String(s.meaning || '').trim(),
          example: s.example || '',
          exampleVi: s.exampleVi || '',
          tip: s.tip || ''
        }))
    : [];
  return [primary, ...extras];
}

function maskWordInExample(example, word) {
  const ex = String(example || '').trim();
  const base = String(word || '').split('=')[0].split('/')[0].trim();
  if (!ex || !base) return '';
  try {
    const esc = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return ex.replace(new RegExp(`\\b${esc}\\w*\\b`, 'gi'), '___');
  } catch (_) {
    return '';
  }
}

function buildSenseDisambig(sense, allSenses, idx, word) {
  const pos = sense.pos || 'phr';
  const posVi = POS_LABEL_VI[pos] || pos;
  if (allSenses.length <= 1) {
    return {
      cue: `(${pos})`,
      cueShort: pos,
      exampleHint: ''
    };
  }
  const samePosCount = allSenses.filter(s => s.pos === pos).length;
  if (samePosCount === 1) {
    return {
      cue: `(${pos} · ${posVi})`,
      cueShort: `${pos} · ${posVi}`,
      exampleHint: ''
    };
  }
  // Same POS with multiple distinct meanings -> include sense number + masked example hint
  const exHint = maskWordInExample(sense.example, word);
  return {
    cue: `(${pos} · Nghĩa ${idx + 1}/${allSenses.length})`,
    cueShort: `${pos} · Nghĩa ${idx + 1}/${allSenses.length}`,
    exampleHint: exHint
  };
}

// Expand vocabulary list into independent study/game items (1 per sense) while keeping Vocab Table 1 word = 1 STT!
function expandVocabToSenseItems(vocabList) {
  const out = [];
  for (const v of (vocabList || [])) {
    if (!v) continue;
    const allSenses = getWordAllSenses(v);
    const isMulti = allSenses.length > 1;
    allSenses.forEach((s, idx) => {
      const { cue, cueShort, exampleHint } = buildSenseDisambig(s, allSenses, idx, v.word);
      out.push({
        id: isMulti ? `${v.id}::s${idx}` : String(v.id),
        parentId: v.id,
        senseIdx: idx,
        senseCount: allSenses.length,
        isMultiSense: isMulti,
        displayNo: v.displayNo || v.id,
        unit: v.unit || 'Tự thêm',
        fixed: v.fixed,
        word: v.word,
        displayWord: isMulti ? `${v.word} (${s.pos})` : v.word,
        pos: s.pos,
        posVi: POS_LABEL_VI[s.pos] || s.pos,
        cue,
        cueShort,
        exampleHint,
        ipa: s.ipa || v.ipa || '',
        meaning: s.meaning,
        example: s.example || '',
        exampleVi: s.exampleVi || '',
        tip: s.tip || '',
        fixNote: idx === 0 ? (v.fixNote || '') : ''
      });
    });
  }
  return out;
}

function upsertVocabWordWithSenses({ word, senses, sourceUnit = 'Tự thêm', editId = null }) {
  const cleanWord = String(word || '').trim();
  const cleanSenses = (senses || [])
    .map(s => ({
      pos: String(s?.pos || 'phr').trim().toLowerCase(),
      ipa: String(s?.ipa || '').trim(),
      meaning: String(s?.meaning || '').trim(),
      example: String(s?.example || '').trim(),
      exampleVi: String(s?.exampleVi || '').trim(),
      tip: String(s?.tip || '').trim()
    }))
    .filter(s => s.meaning);

  if (!cleanWord || !cleanSenses.length) return null;

  const primary = cleanSenses[0];
  const extras = cleanSenses.slice(1);

  if (editId !== null && editId !== undefined && String(editId).trim() !== '') {
    const numId = Number(editId);
    const customIdx = (state.customVocab || []).findIndex(v => v.id === numId);
    if (customIdx >= 0) {
      state.customVocab[customIdx] = {
        ...state.customVocab[customIdx],
        word: cleanWord,
        pos: primary.pos,
        ipa: primary.ipa,
        meaning: primary.meaning,
        example: primary.example,
        exampleVi: primary.exampleVi,
        tip: primary.tip,
        extraSenses: extras
      };
      return { merged: false, edited: true, item: state.customVocab[customIdx], senseCount: cleanSenses.length };
    }
    if (!state.vocabOverrides) state.vocabOverrides = {};
    state.vocabOverrides[numId] = {
      word: cleanWord,
      pos: primary.pos,
      ipa: primary.ipa,
      meaning: primary.meaning,
      example: primary.example,
      exampleVi: primary.exampleVi,
      tip: primary.tip,
      extraSenses: extras
    };
    return { merged: false, edited: true, item: { id: numId, word: cleanWord, ...state.vocabOverrides[numId] }, senseCount: cleanSenses.length };
  }

  const existing = getAllVocab().find(v => v.word.toLowerCase() === cleanWord.toLowerCase());
  if (existing) {
    const allExisting = getWordAllSenses(existing);
    for (const incoming of cleanSenses) {
      const sameIdx = allExisting.findIndex(
        e => e.pos === incoming.pos && e.meaning.toLowerCase() === incoming.meaning.toLowerCase()
      );
      if (sameIdx >= 0) {
        allExisting[sameIdx] = { ...allExisting[sameIdx], ...incoming };
      } else {
        allExisting.push(incoming);
      }
    }
    const mergedPrimary = allExisting[0];
    const mergedExtras = allExisting.slice(1);
    const updatedItem = {
      ...existing,
      pos: mergedPrimary.pos,
      ipa: mergedPrimary.ipa,
      meaning: mergedPrimary.meaning,
      example: mergedPrimary.example,
      exampleVi: mergedPrimary.exampleVi,
      tip: mergedPrimary.tip,
      extraSenses: mergedExtras
    };
    const customIdx = (state.customVocab || []).findIndex(v => v.id === existing.id);
    if (customIdx >= 0) {
      state.customVocab[customIdx] = { ...state.customVocab[customIdx], ...updatedItem };
    } else {
      if (!state.vocabOverrides) state.vocabOverrides = {};
      state.vocabOverrides[existing.id] = {
        word: updatedItem.word,
        pos: updatedItem.pos,
        ipa: updatedItem.ipa,
        meaning: updatedItem.meaning,
        example: updatedItem.example,
        exampleVi: updatedItem.exampleVi,
        tip: updatedItem.tip,
        extraSenses: updatedItem.extraSenses
      };
    }
    return { merged: true, edited: false, item: updatedItem, senseCount: allExisting.length };
  }

  const maxId = [...INITIAL_VOCAB, ...(state.customVocab || [])].reduce((m, v) => Math.max(m, v.id), 65);
  const newId = maxId + 1;
  const newItem = {
    id: newId,
    batch: 0,
    unit: sourceUnit,
    word: cleanWord,
    pos: primary.pos,
    ipa: primary.ipa,
    meaning: primary.meaning,
    example: primary.example,
    exampleVi: primary.exampleVi,
    tip: primary.tip,
    extraSenses: extras,
    isCustom: true
  };
  state.customVocab.unshift(newItem);
  if (ui.fcOrderIds && ui.fcOrderIds.length) ui.fcOrderIds = [newId, ...ui.fcOrderIds];
  return { merged: false, edited: false, item: newItem, senseCount: cleanSenses.length };
}

function upsertVocabWordOrSense({ word, pos, ipa, meaning, example, exampleVi, tip, sourceUnit = 'Tự thêm' }) {
  const res = upsertVocabWordWithSenses({
    word,
    senses: [{ pos, ipa, meaning, example, exampleVi, tip }],
    sourceUnit
  });
  return { merged: !!res?.merged, item: res?.item, pos: String(pos || 'phr').trim().toLowerCase() };
}

function removeExtraSenseFromWord(wordId, senseIdx) {
  const item = getAllVocab().find(v => v.id === wordId);
  if (!item || !Array.isArray(item.extraSenses) || senseIdx < 0 || senseIdx >= item.extraSenses.length) return;
  const nextExtra = item.extraSenses.filter((_, i) => i !== senseIdx);
  const customIdx = (state.customVocab || []).findIndex(v => v.id === wordId);
  if (customIdx >= 0) {
    state.customVocab[customIdx] = { ...state.customVocab[customIdx], extraSenses: nextExtra };
  } else {
    if (!state.vocabOverrides) state.vocabOverrides = {};
    state.vocabOverrides[wordId] = {
      ...(state.vocabOverrides[wordId] || {}),
      word: item.word,
      pos: item.pos,
      ipa: item.ipa,
      meaning: item.meaning,
      example: item.example,
      exampleVi: item.exampleVi,
      tip: item.tip,
      extraSenses: nextExtra
    };
  }
  saveState();
  render();
}

function getAllVocab() {
  const deleted = new Set(state.deletedVocabIds || []);
  const overrides = state.vocabOverrides || {};
  const active = [...(state.customVocab || []), ...INITIAL_VOCAB]
    .filter(item => !deleted.has(item.id))
    .map(item => (overrides[item.id] ? { ...item, ...overrides[item.id] } : { ...item }));
  // Assign continuous displayNo (1..N) from oldest -> newest so deleting words never leaves STT gaps
  const orderedAsc = [...active].sort((a, b) => a.id - b.id);
  const noMap = new Map(orderedAsc.map((it, idx) => [it.id, idx + 1]));
  return active.map(it => ({ ...it, displayNo: noMap.get(it.id) || it.id }));
}

const aiTipState = {
  nw: { timer: null, seq: 0, manualMeaning: false, manualTip: false, manualIpa: false, manualExample: false, manualExampleVi: false, lastWord: '', tipHistory: [], loading: false },
  cap: { timer: null, seq: 0, manualMeaning: false, manualTip: false, manualIpa: false, manualExample: false, manualExampleVi: false, lastWord: '', tipHistory: [], loading: false }
};

const POS_LABEL_VI = {
  n: 'Danh từ',
  v: 'Động từ',
  adj: 'Tính từ',
  adv: 'Trạng từ',
  'phr v': 'Cụm ĐT',
  phr: 'Cụm từ',
  prep: 'Giới từ',
  conj: 'Liên từ',
  idiom: 'Thành ngữ'
};

function getTipDom(kind) {
  if (kind === 'nw') {
    const isEdit = !!(document.getElementById('nw-edit-id')?.value || '').trim();
    return {
      wordEl: document.getElementById('nw-word'),
      posEl: document.getElementById('nw-pos'),
      posChipsEl: document.getElementById('nw-pos-chips'),
      ipaEl: document.getElementById('nw-ipa'),
      meaningEl: document.getElementById('nw-meaning'),
      exampleEl: document.getElementById('nw-example'),
      exampleViEl: document.getElementById('nw-example-vi'),
      tipEl: document.getElementById('nw-tip'),
      statusEl: document.getElementById('nw-tip-ai-status'),
      submitEl: document.getElementById('add-word-submit-btn'),
      defaultSubmitText: isEdit ? '💾 Lưu thay đổi' : '+ Lưu từ (+10 XP)'
    };
  }
  return {
    wordEl: document.getElementById('cap-word'),
    posEl: document.getElementById('cap-pos'),
    posChipsEl: document.getElementById('cap-pos-chips'),
    ipaEl: document.getElementById('cap-ipa'),
    meaningEl: document.getElementById('cap-meaning'),
    exampleEl: document.getElementById('cap-example'),
    exampleViEl: document.getElementById('cap-example-vi'),
    tipEl: document.getElementById('cap-tip'),
    statusEl: document.getElementById('cap-tip-ai-status'),
    submitEl: document.getElementById('pdf-capture-submit-btn'),
    defaultSubmitText: '+ Lưu vào Kho Từ Vựng (+10 XP)'
  };
}

let nwExtraSenses = []; // Extra independent sense cards rendered beside Primary Panel in #add-word-modal

const NW_POS_OPTIONS = [
  ['v', 'v (động từ)'],
  ['n', 'n (danh từ)'],
  ['adj', 'adj (tính từ)'],
  ['adv', 'adv (trạng từ)'],
  ['phr v', 'phr v (cụm ĐT)'],
  ['phr', 'phr (cụm từ)'],
  ['prep', 'prep (giới từ)'],
  ['conj', 'conj (liên từ)'],
  ['idiom', 'idiom (thành ngữ)']
];

function syncNwPrimaryBadge() {
  const posVal = document.getElementById('nw-pos')?.value || 'v';
  const wordVal = (document.getElementById('nw-word')?.value || '').trim();
  const badge = document.getElementById('nw-primary-badge');
  const chk = document.getElementById('nw-primary-checked');
  const card = document.getElementById('nw-primary-sense-card');
  const total = 1 + nwExtraSenses.length;
  const isSynMode = nwExtraSenses.some(s => String(s?.word || '').trim());
  if (badge) {
    const vi = POS_LABEL_VI[posVal] || posVal;
    if (isSynMode && total > 1) {
      badge.textContent = `Từ 1${wordVal ? ` · ${wordVal}` : ''} · ${vi}`;
    } else {
      badge.textContent = `${total > 1 ? 'Nghĩa 1' : 'Nghĩa chính'} · ${vi}`;
    }
  }
  if (chk) chk.style.display = total > 1 ? '' : 'none';
  if (card && chk) card.classList.toggle('is-unchecked', total > 1 && !chk.checked);
}

function renderNwExtraSensePanels() {
  const grid = document.getElementById('nw-senses-grid');
  const box = document.getElementById('add-word-modal-box');
  if (!grid) return;

  // Remove previously rendered extra sense cards (keep #nw-primary-sense-card intact!)
  grid.querySelectorAll('.nw-extra-sense-card').forEach(el => el.remove());

  const total = 1 + nwExtraSenses.length;
  grid.classList.toggle('cols-2', total === 2);
  grid.classList.toggle('cols-3', total >= 3);
  if (box) {
    box.classList.toggle('is-multi-2', total === 2);
    box.classList.toggle('is-multi-3', total >= 3);
  }
  syncNwPrimaryBadge();

  nwExtraSenses.forEach((s, idx) => {
    const card = document.createElement('div');
    card.className = `nw-sense-card nw-extra-sense-card ${s.checked === false ? 'is-unchecked' : ''}`;
    card.dataset.nwExtraIdx = String(idx);
    const pos = s.pos || 'n';
    const vi = POS_LABEL_VI[pos] || pos;
    const synWord = String(s.word || '').trim();
    const isSynCard = !!synWord;
    card.innerHTML = `
      <div class="nw-sense-card-head">
        <label class="nw-sense-check">
          <input type="checkbox" data-nw-extra-check="${idx}" ${s.checked === false ? '' : 'checked'}>
          <span class="badge badge-green">${isSynCard ? `Từ ${idx + 2} · ${escapeHtml(synWord)} · ${escapeHtml(vi)}` : `Nghĩa ${idx + 2} · ${escapeHtml(vi)}`}</span>
        </label>
        <div style="display:flex;align-items:center;gap:5px;">
          <select class="select-field" style="padding:5px 8px;font-size:12px;min-width:124px;" data-nw-extra-field="pos" data-nw-extra-idx="${idx}">
            ${NW_POS_OPTIONS.map(([val, lbl]) => `<option value="${val}" ${pos === val ? 'selected' : ''}>${lbl}</option>`).join('')}
          </select>
          <button type="button" class="icon-btn" style="width:28px;height:28px;color:var(--rose);" data-nw-remove-extra="${idx}" title="${isSynCard ? 'Bỏ từ đồng nghĩa này' : 'Bỏ nghĩa này'}">✕</button>
        </div>
      </div>
      ${isSynCard ? `
      <div>
        <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Từ / Cụm tiếng Anh đồng nghĩa *</label>
        <div style="display:flex;align-items:center;gap:6px;">
          <input class="input-field en-text" style="flex:1;min-width:0;font-weight:800;" data-nw-extra-field="word" data-nw-extra-idx="${idx}" value="${escapeHtml(synWord)}" placeholder="Nhập từ tiếng Anh...">
          <button type="button" class="icon-btn" style="width:34px;height:34px;flex-shrink:0;" data-speak="${escapeHtml(synWord)}" title="Nghe phát âm"><i data-lucide="volume-2" width="16" height="16"></i></button>
        </div>
      </div>` : ''}
      <div>
        <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Phiên âm IPA Anh-Mỹ</label>
        <input class="input-field" style="width:100%;" data-nw-extra-field="ipa" data-nw-extra-idx="${idx}" value="${escapeHtml(s.ipa || '')}" placeholder="VD: /rɪˈɡrɛt/">
      </div>
      <div>
        <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Nghĩa tiếng Việt *</label>
        <input class="input-field" style="width:100%;" data-nw-extra-field="meaning" data-nw-extra-idx="${idx}" value="${escapeHtml(s.meaning || '')}" placeholder="Nhập nghĩa tiếng Việt...">
      </div>
      <div>
        <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Câu ví dụ tiếng Anh & Dịch nghĩa</label>
        <textarea class="input-field nw-example-field en-text" rows="2" aria-label="Ví dụ cho nghĩa ${idx + 2}" data-nw-extra-field="example" data-nw-extra-idx="${idx}" placeholder="Câu ví dụ tiếng Anh...">${escapeHtml(s.example || '')}</textarea>
        <textarea class="input-field nw-example-field" rows="2" aria-label="Bản dịch cho nghĩa ${idx + 2}" data-nw-extra-field="exampleVi" data-nw-extra-idx="${idx}" placeholder="→ Dịch nghĩa câu ví dụ">${escapeHtml(s.exampleVi || '')}</textarea>
      </div>
      <div>
        <label style="display:block;font-size:11.5px;font-weight:800;margin-bottom:4px;">Mẹo nhớ / Giới từ đi kèm</label>
        <input class="input-field" style="width:100%;" data-nw-extra-field="tip" data-nw-extra-idx="${idx}" value="${escapeHtml(s.tip || '')}" placeholder="Mẹo nhớ hoặc giới từ đi kèm...">
      </div>
    `;
    grid.appendChild(card);
  });
  if (window.lucide && typeof window.lucide.createIcons === 'function' && grid.querySelector('i[data-lucide]')) {
    window.lucide.createIcons();
  }
}

function renderPosChips(kind, posList, selectedPos) {
  const { posChipsEl } = getTipDom(kind);
  if (!posChipsEl) return;
  if (kind === 'nw') {
    // In Add Word modal, multi-POS/multi-meaning words already render as full side-by-side cards!
    posChipsEl.classList.add('hidden');
    posChipsEl.innerHTML = '';
    return;
  }
  if (!Array.isArray(posList) || posList.length === 0) {
    posChipsEl.classList.add('hidden');
    posChipsEl.innerHTML = '';
    return;
  }
  posChipsEl.classList.remove('hidden');
  const title = posList.length > 1
    ? `✨ Từ này có ${posList.length} loại từ — chọn loại bạn muốn lưu:`
    : '✨ AI đề xuất loại từ phù hợp:';
  posChipsEl.innerHTML = `
    <div style="font-size:11.5px;font-weight:900;color:var(--indigo-text);">${title}</div>
    <div class="pos-suggest-row">
      ${posList.map(item => {
        const isActive = item.pos === selectedPos;
        const viLabel = POS_LABEL_VI[item.pos] || item.pos;
        return `
          <button type="button" class="pos-chip-btn ${isActive ? 'active' : ''}" data-pick-pos="${escapeHtml(item.pos)}" data-pick-pos-note="${escapeHtml(item.note || '')}" data-pick-pos-kind="${kind}">
            <span>${escapeHtml(item.pos)}</span>
            <span style="opacity:0.9;font-weight:700;">· ${escapeHtml(viLabel)}${item.note ? ` (${escapeHtml(item.note)})` : ''}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function setTipSubmitBusy(kind, busy) {
  const st = aiTipState[kind];
  const { submitEl, defaultSubmitText } = getTipDom(kind);
  st.loading = busy;
  if (!submitEl) return;
  submitEl.disabled = busy;
  submitEl.textContent = busy ? '⏳ AI đang điền Nghĩa, Loại từ, IPA, Ví dụ & Mẹo...' : defaultSubmitText;
}

function flashFilledField(el) {
  if (!el) return;
  el.style.borderColor = 'var(--green)';
  setTimeout(() => { if (el) el.style.borderColor = ''; }, 1400);
}

async function runAiTipSuggestion(kind, force = false, targetPos = '') {
  const st = aiTipState[kind];
  const { wordEl, posEl, ipaEl, meaningEl, exampleEl, exampleViEl, tipEl, statusEl } = getTipDom(kind);
  if (!wordEl || !tipEl) return;
  const word = wordEl.value.trim();
  const meaning = st.manualMeaning ? (meaningEl?.value || '').trim() : '';

  if (word.length < 2) {
    if (statusEl) statusEl.textContent = '';
    renderPosChips(kind, [], '');
    setTipSubmitBusy(kind, false);
    return;
  }
  const allManuallyFilled = st.manualMeaning && st.manualTip && st.manualIpa && st.manualExample;
  if (!force && allManuallyFilled) {
    setTipSubmitBusy(kind, false);
    return;
  }
  if (!force && word.toLowerCase() === st.lastWord.toLowerCase() && tipEl.value.trim()) {
    setTipSubmitBusy(kind, false);
    return;
  }

  const reqSeq = ++st.seq;
  const wordChanged = (st.lastWord || '').trim().toLowerCase() !== word.toLowerCase();
  st.lastWord = word;
  if (wordChanged) {
    // v209: Clear stale fields from previous word immediately so old Vietnamese translations NEVER bleed into the new word!
    if (ipaEl && !st.manualIpa) ipaEl.value = '';
    if (meaningEl && !st.manualMeaning) meaningEl.value = '';
    if (exampleEl && !st.manualExample) exampleEl.value = '';
    if (exampleViEl && !st.manualExampleVi) exampleViEl.value = '';
    if (tipEl && !st.manualTip) tipEl.value = '';
  }
  if (kind === 'nw' && nwExtraSenses.length) { nwExtraSenses = []; renderNwExtraSensePanels(); } // bỏ thẻ nghĩa của từ cũ
  if (statusEl) {
    statusEl.textContent = targetPos
      ? `✨ AI đang điền thông tin cho loại từ (${targetPos})...`
      : '✨ AI đang điền Nghĩa, Loại từ, IPA, Ví dụ & Mẹo...';
    statusEl.style.color = 'var(--indigo-text)';
  }
  setTipSubmitBusy(kind, true);

  try {
    const res = await suggestVocabMemoryTip(word, meaning, targetPos);
    if (reqSeq !== st.seq) return;
    if (Array.isArray(res?.posList) && res.posList.length > 0) {
      const chosenPos = res.posList[0].pos;
      if (posEl) {
        if (![...posEl.options].some(o => o.value === chosenPos)) {
          const opt = document.createElement('option');
          opt.value = chosenPos;
          opt.textContent = chosenPos;
          posEl.appendChild(opt);
        }
        posEl.value = chosenPos;
        flashFilledField(posEl);
      }
      renderPosChips(kind, res.posList, posEl ? posEl.value : chosenPos);
    }
    if (meaningEl && res?.meaning && (force || !st.manualMeaning)) {
      meaningEl.value = res.meaning;
      flashFilledField(meaningEl);
    }
    if (ipaEl && res?.ipa && (force || !st.manualIpa)) {
      ipaEl.value = res.ipa;
      flashFilledField(ipaEl);
    }
    if (exampleEl && res?.example && (force || !st.manualExample)) {
      exampleEl.value = res.example;
      flashFilledField(exampleEl);
    }
    if (exampleViEl && (force || !st.manualExampleVi)) {
      if (res?.exampleVi) {
        exampleViEl.value = res.exampleVi;
        flashFilledField(exampleViEl);
      } else if (wordChanged || force) {
        exampleViEl.value = '';
      }
    }
    if (res?.tip && (force || !st.manualTip)) {
      tipEl.value = res.tip;
      if (!Array.isArray(st.tipHistory)) st.tipHistory = [];
      if (!st.tipHistory.includes(res.tip)) st.tipHistory.push(res.tip);
      flashFilledField(tipEl);
    }
    // For Add Word modal: auto-split multi-POS / multi-meaning words into independent side-by-side panels!
    if (kind === 'nw') {
      const aiSenses = Array.isArray(res?.senses) ? res.senses : [];
      if (aiSenses.length > 1) {
        nwExtraSenses = aiSenses.slice(1).map(s => ({
          checked: true,
          pos: s.pos || 'n',
          ipa: s.ipa || '',
          meaning: s.meaning || '',
          example: s.example || '',
          exampleVi: s.exampleVi || '',
          tip: s.tip || ''
        }));
      } else {
        nwExtraSenses = [];
      }
      renderNwExtraSensePanels();
    }
    if (statusEl) {
      const senseCount = res?.senses?.length || 0;
      const posCount = res?.posList?.length || 0;
      const posLabel = posCount === 1 ? ` (${POS_LABEL_VI[res.posList[0].pos] || res.posList[0].pos})` : '';
      if (res?.source === 'error' || !senseCount) {
        statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng dự phòng (${escapeHtml(res?.error || 'chưa gọi được Gemini')}) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-tip="${escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
        statusEl.style.color = '#dc2626';
      } else if (res?.source === 'dict' || res?.source === 'offline') {
        statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng từ điển dự phòng (${senseCount} nghĩa · ${posCount} từ loại${escapeHtml(posLabel)}) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-tip="${escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
        statusEl.style.color = '#b45309';
      } else {
        statusEl.textContent = kind === 'nw' && senseCount
          ? `✨ AI gợi ý ${senseCount} nghĩa · ${posCount} từ loại${posLabel}${senseCount > 1 ? '. Bỏ chọn nghĩa bạn không muốn lưu.' : '.'}`
          : '✨ AI đã điền thông tin.';
        statusEl.style.color = 'var(--green-text)';
      }
    }
  } finally {
    if (reqSeq === st.seq) setTipSubmitBusy(kind, false);
  }
}

async function runReverseViToEnSuggestion(kind = 'nw', force = false) {
  const st = aiTipState[kind];
  const { wordEl, posEl, ipaEl, meaningEl, exampleEl, exampleViEl, tipEl, statusEl } = getTipDom(kind);
  if (!wordEl || !meaningEl || !tipEl) return;
  const viMeaning = meaningEl.value.trim();
  if (viMeaning.length < 2) {
    if (statusEl) statusEl.textContent = '';
    setTipSubmitBusy(kind, false);
    return;
  }
  const normVi = viMeaning.normalize('NFC').toLowerCase();
  if (!force && normVi === (st.lastViMeaning || '').toLowerCase() && wordEl.value.trim()) {
    setTipSubmitBusy(kind, false);
    return;
  }

  const reqSeq = ++st.seq;
  st.reverseMode = true;
  st.lastViMeaning = viMeaning;
  if (kind === 'nw' && nwExtraSenses.length) {
    nwExtraSenses = [];
    renderNwExtraSensePanels();
  }
  if (statusEl) {
    statusEl.textContent = '✨ AI đang tìm từ tiếng Anh, đồng nghĩa, IPA & ví dụ...';
    statusEl.style.color = 'var(--indigo-text)';
  }
  setTipSubmitBusy(kind, true);

  try {
    const res = await suggestEnglishFromVietnamese(viMeaning);
    if (reqSeq !== st.seq) return;
    const words = Array.isArray(res?.words) ? res.words : [];
    if (words.length) {
      const first = words[0];
      wordEl.value = first.word || '';
      st.lastWord = first.word || '';
      flashFilledField(wordEl);
      if (kind === 'nw') renderNwDupSidePanel(first.word || '');
      if (posEl && first.pos) {
        if (![...posEl.options].some(o => o.value === first.pos)) {
          const opt = document.createElement('option');
          opt.value = first.pos;
          opt.textContent = first.pos;
          posEl.appendChild(opt);
        }
        posEl.value = first.pos;
        flashFilledField(posEl);
      }
      if (ipaEl) { ipaEl.value = first.ipa || ''; if (first.ipa) flashFilledField(ipaEl); }
      if (exampleEl) { exampleEl.value = first.example || ''; if (first.example) flashFilledField(exampleEl); }
      if (exampleViEl) { exampleViEl.value = first.exampleVi || ''; if (first.exampleVi) flashFilledField(exampleViEl); }
      if (tipEl) { tipEl.value = first.tip || ''; if (first.tip) flashFilledField(tipEl); }

      if (kind === 'nw') {
        if (words.length > 1) {
          nwExtraSenses = words.slice(1).map(w => ({
            checked: true,
            word: w.word || '',
            pos: w.pos || 'phr',
            ipa: w.ipa || '',
            meaning: w.meaning || viMeaning,
            example: w.example || '',
            exampleVi: w.exampleVi || '',
            tip: w.tip || ''
          }));
        } else {
          nwExtraSenses = [];
        }
        renderNwExtraSensePanels();
      }
    }

    if (statusEl) {
      if (res?.source === 'error' || !words.length) {
        statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Chưa tìm được từ tiếng Anh (${escapeHtml(res?.error || 'chưa gọi được Gemini')}) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-vi2en="${escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
        statusEl.style.color = '#dc2626';
      } else if (res?.source === 'dict') {
        statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng dịch dự phòng ("${escapeHtml(words[0].word)}") <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-vi2en="${escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
        statusEl.style.color = '#b45309';
      } else {
        const names = words.map(w => `"${w.word}"`).join(', ');
        statusEl.textContent = words.length > 1
          ? `✨ AI gợi ý ${words.length} từ tiếng Anh đồng nghĩa (${names}). Bỏ chọn từ bạn không muốn lưu.`
          : `✨ AI gợi ý từ tiếng Anh: "${words[0].word}" (${POS_LABEL_VI[words[0].pos] || words[0].pos}).`;
        statusEl.style.color = 'var(--green-text)';
      }
    }
  } finally {
    if (reqSeq === st.seq) setTipSubmitBusy(kind, false);
  }
}

function scheduleReverseViToEnSuggestion(kind = 'nw', force = false) {
  const st = aiTipState[kind];
  if (st.timer) clearTimeout(st.timer);
  const { meaningEl, statusEl } = getTipDom(kind);
  const viMeaning = (meaningEl?.value || '').trim();
  if (viMeaning.length < 2) {
    st.seq++;
    if (statusEl) statusEl.textContent = '';
    setTipSubmitBusy(kind, false);
    return;
  }
  st.timer = setTimeout(() => {
    st.timer = null;
    runReverseViToEnSuggestion(kind, force);
  }, force ? 60 : 650);
}

async function runRegenerateTipOnly(kind) {
  const st = aiTipState[kind];
  const { wordEl, meaningEl, tipEl, statusEl } = getTipDom(kind);
  if (!wordEl || !tipEl) return;
  const word = wordEl.value.trim();
  const meaning = (meaningEl?.value || '').trim();
  if (word.length < 2) {
    showToast('Nhập từ tiếng Anh trước để AI đề xuất mẹo nhớ nhé!');
    return;
  }

  // If this word hasn't been scanned at all yet, run the full 5-field auto-fill first
  if (word.toLowerCase() !== (st.lastWord || '').toLowerCase() || !tipEl.value.trim()) {
    st.manualMeaning = false;
    st.manualTip = false;
    st.manualIpa = false;
    st.manualExample = false;
    st.tipHistory = [];
    resetAiModelHealth();
    scheduleAiTipSuggestion(kind, true);
    return;
  }

  if (st.timer) { clearTimeout(st.timer); st.timer = null; }
  const reqSeq = ++st.seq;
  if (!Array.isArray(st.tipHistory)) st.tipHistory = [];
  const curTip = tipEl.value.trim();
  if (curTip && !st.tipHistory.includes(curTip)) st.tipHistory.push(curTip);

  st.manualTip = false;
  if (statusEl) {
    statusEl.textContent = '✨ Đang đổi mẹo nhớ khác...';
    statusEl.style.color = 'var(--indigo-text)';
  }
  setTipSubmitBusy(kind, true);
  try {
    const res = await suggestAnotherVocabTip(word, meaning, st.tipHistory);
    if (reqSeq !== st.seq) return;
    if (res?.tip) {
      tipEl.value = res.tip;
      if (!st.tipHistory.includes(res.tip)) st.tipHistory.push(res.tip);
      flashFilledField(tipEl);
      if (statusEl) {
        if (res?.source === 'offline' || res?.source === 'error') {
          statusEl.innerHTML = `<span class="hino-ai-fallback-inline">⚠️ Đang dùng mẹo dự phòng (chưa gọi được AI) <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-tip-only="${escapeHtml(kind)}">🧠 Gọi lại não AI</button></span>`;
          statusEl.style.color = '#b45309';
        } else {
          statusEl.textContent = `✨ Đã đổi mẹo khác (#${st.tipHistory.length})!`;
          statusEl.style.color = 'var(--green-text)';
        }
      }
    }
  } finally {
    if (reqSeq === st.seq) setTipSubmitBusy(kind, false);
  }
}

function scheduleAiTipSuggestion(kind, force = false, targetPos = '') {
  const st = aiTipState[kind];
  if (st.timer) clearTimeout(st.timer);
  const { wordEl, statusEl } = getTipDom(kind);
  const word = (wordEl?.value || '').trim();
  if (word.length < 2) {
    st.seq++;
    if (statusEl) statusEl.textContent = '';
    renderPosChips(kind, [], '');
    setTipSubmitBusy(kind, false);
    return;
  }
  if (!force && st.manualMeaning && st.manualTip && st.manualIpa && st.manualExample) return;

  if (statusEl) {
    statusEl.textContent = targetPos
      ? `✨ Chuẩn bị quét loại từ (${targetPos})...`
      : '✨ Chuẩn bị quét từ mới...';
    statusEl.style.color = 'var(--indigo-text)';
  }
  setTipSubmitBusy(kind, true);
  st.timer = setTimeout(() => {
    st.timer = null;
    runAiTipSuggestion(kind, force, targetPos);
  }, force ? 0 : 520);
}

const B1_B2_GHOST_SUGGESTIONS = [
  { word: 'figure out', pos: 'phr v', ipa: '/ˈfɪɡ.jər aʊt/', meaning: 'tìm ra, hiểu ra cách giải quyết', example: 'I finally figured out how to solve this problem.', exampleVi: 'Cuối cùng tôi đã tìm ra cách giải quyết vấn đề này.', tip: 'Cụm giao tiếp cực phổ biến: figure OUT + vấn đề/cách làm.' },
  { word: 'catch up with', pos: 'phr v', ipa: '/kætʃ ʌp wɪð/', meaning: 'bắt kịp, gặp gỡ hàn huyên', example: 'Let\'s grab coffee soon to catch up with each other.', exampleVi: 'Sớm đi cà phê để hàn huyên với nhau nhé.', tip: 'Dùng khi rủ bạn bè lâu ngày gặp lại hoặc bắt kịp tiến độ.' },
  { word: 'make up my mind', pos: 'phr', ipa: '/meɪk ʌp maɪ maɪnd/', meaning: 'đưa ra quyết định', example: 'I still haven\'t made up my mind about the trip.', exampleVi: 'Tôi vẫn chưa quyết định về chuyến đi.', tip: 'Thay cho "decide" nghe tự nhiên như người Mỹ.' },
  { word: 'keep in touch', pos: 'phr', ipa: '/kiːp ɪn tʌtʃ/', meaning: 'giữ liên lạc', example: 'Please keep in touch after you move to a new city.', exampleVi: 'Sau khi chuyển đến thành phố mới, nhớ giữ liên lạc nhé.', tip: 'Đi với giới từ WITH: keep in touch WITH sb.' },
  { word: 'come up with', pos: 'phr v', ipa: '/kʌm ʌp wɪð/', meaning: 'nghĩ ra (ý tưởng, giải pháp)', example: 'She came up with a brilliant idea for our presentation.', exampleVi: 'Cô ấy nghĩ ra một ý tưởng tuyệt vời cho bài thuyết trình.', tip: 'Rất hay gặp trong họp nhóm & bài tập Phrasal Verbs B1–B2.' },
  { word: 'run out of', pos: 'phr v', ipa: '/rʌn aʊt əv/', meaning: 'hết sạch, cạn kiệt', example: 'We ran out of milk, so I need to go to the store.', exampleVi: 'Nhà hết sữa rồi, nên tôi cần ra cửa hàng.', tip: 'Dùng hằng ngày: run out OF + time / money / coffee.' },
  { word: 'end up', pos: 'phr v', ipa: '/end ʌp/', meaning: 'rốt cuộc lại, kết cục là', example: 'We got lost and ended up eating at a tiny local cafe.', exampleVi: 'Chúng tôi bị lạc và rốt cuộc ăn ở một quán nhỏ địa phương.', tip: 'Sau end up luôn cộng V-ing (end up + V-ing).' },
  { word: 'turn out', pos: 'phr v', ipa: '/tɜːrn aʊt/', meaning: 'hóa ra là, kết quả là', example: 'The exam turned out to be much easier than I expected.', exampleVi: 'Bài thi hóa ra dễ hơn tôi nghĩ nhiều.', tip: 'Cấu trúc hay thi: turn out TO BE + adj/noun.' },
  { word: 'deal with', pos: 'phr v', ipa: '/diːl wɪð/', meaning: 'xử lý, đối phó với', example: 'I have to deal with a lot of urgent emails every morning.', exampleVi: 'Mỗi sáng tôi phải xử lý rất nhiều email khẩn.', tip: 'Cực thông dụng nơi công sở: deal WITH a problem/client.' },
  { word: 'get rid of', pos: 'phr v', ipa: '/ɡet rɪd əv/', meaning: 'vứt bỏ, loại bỏ', example: 'I want to get rid of my bad habit of staying up late.', exampleVi: 'Tôi muốn bỏ thói quen thức khuya.', tip: 'Nhớ giới từ OF: get rid OF sth.' },
  { word: 'pay off', pos: 'phr v', ipa: '/peɪ ɔːf/', meaning: 'được đền đáp xứng đáng', example: 'All your daily English practice will definitely pay off.', exampleVi: 'Việc luyện tiếng Anh mỗi ngày chắc chắn sẽ có kết quả.', tip: 'Dùng khi nỗ lực mang lại kết quả tốt (hard work pays off).' },
  { word: 'count on', pos: 'phr v', ipa: '/kaʊnt ɑːn/', meaning: 'trông cậy, tin tưởng vào', example: 'You can always count on me whenever you need help.', exampleVi: 'Bạn luôn có thể trông cậy vào tôi khi cần giúp đỡ.', tip: 'Đồng nghĩa "rely ON" nhưng tự nhiên hơn trong giao tiếp.' },
  { word: 'postpone', pos: 'v', ipa: '/poʊstˈpoʊn/', meaning: 'trì hoãn, dời lại', example: 'We had to postpone the meeting until next Monday.', exampleVi: 'Chúng tôi phải hoãn cuộc họp đến thứ Hai tuần sau.', tip: 'Sau postpone luôn cộng V-ing (giống put off).' },
  { word: 'reliable', pos: 'adj', ipa: '/rɪˈlaɪ.ə.bəl/', meaning: 'đáng tin cậy', example: 'He is a very reliable colleague who never misses a deadline.', exampleVi: 'Anh ấy là đồng nghiệp rất đáng tin cậy, không bao giờ trễ hạn.', tip: 'Từ gốc động từ rely ON; trái nghĩa là unreliable.' },
  { word: 'flexible', pos: 'adj', ipa: '/ˈflek.sə.bəl/', meaning: 'linh hoạt, dễ thích nghi', example: 'My new job offers flexible working hours.', exampleVi: 'Công việc mới của tôi có giờ làm việc linh hoạt.', tip: 'Hay ghép trong giao tiếp: flexible schedule / flexible time.' },
  { word: 'overwhelmed', pos: 'adj', ipa: '/ˌoʊ.vərˈwelmd/', meaning: 'quá tải, choáng ngợp', example: 'I felt a bit overwhelmed by all the tasks this week.', exampleVi: 'Tuần này tôi thấy hơi choáng ngợp vì quá nhiều việc.', tip: 'Cảm xúc cực hay dùng ở B2: feel overwhelmed BY/WITH sth.' },
  { word: 'straightforward', pos: 'adj', ipa: '/ˌstreɪtˈfɔːr.wərd/', meaning: 'đơn giản, thẳng thắn, dễ hiểu', example: 'The instructions are super straightforward to follow.', exampleVi: 'Hướng dẫn rất dễ làm theo.', tip: 'Dùng khen quy trình/bài học dễ hiểu, không rắc rối.' },
  { word: 'worthwhile', pos: 'adj', ipa: '/ˌwɜːrθˈwaɪl/', meaning: 'đáng giá, bõ công', example: 'Learning English every day is a worthwhile investment.', exampleVi: 'Học tiếng Anh mỗi ngày là một khoản đầu tư đáng giá.', tip: 'Cấu trúc B2: It is worthwhile + V-ing / to V.' },
  { word: 'take into account', pos: 'phr', ipa: '/teɪk ˈɪn.tuː əˈkaʊnt/', meaning: 'cân nhắc, tính đến yếu tố', example: 'We need to take the weather into account before booking.', exampleVi: 'Chúng ta cần cân nhắc thời tiết trước khi đặt chỗ.', tip: 'Cụm ghi điểm viết & nói B2 (= consider).' },
  { word: 'in charge of', pos: 'phr', ipa: '/ɪn tʃɑːrdʒ əv/', meaning: 'phụ trách, chịu trách nhiệm', example: 'Who is in charge of organizing the team dinner?', exampleVi: 'Ai phụ trách tổ chức bữa tối của nhóm vậy?', tip: 'Luôn đi với OF + N/V-ing (hay ra bài tập điền giới từ).' },
  { word: 'make sense', pos: 'phr', ipa: '/meɪk sens/', meaning: 'có lý, dễ hiểu', example: 'Your explanation makes total sense to me now.', exampleVi: 'Giờ thì lời giải thích của bạn hoàn toàn hợp lý với tôi.', tip: 'Câu cửa miệng người Mỹ: "That makes sense!" (Nghe hợp lý đấy!).' },
  { word: 'on purpose', pos: 'phr', ipa: '/ɑːn ˈpɜːr.pəs/', meaning: 'cố tình, có chủ ý', example: 'I didn\'t break your mug on purpose — it was an accident!', exampleVi: 'Tôi không cố ý làm vỡ cốc của bạn, đó là tai nạn!', tip: 'Trái nghĩa: by accident / by mistake (vô tình).' },
  { word: 'eventually', pos: 'adv', ipa: '/ɪˈven.tʃu.ə.li/', meaning: 'cuối cùng thì, rốt cuộc', example: 'After three months of practice, I eventually spoke fluently.', exampleVi: 'Sau ba tháng luyện tập, cuối cùng tôi đã nói trôi chảy.', tip: 'KHÔNG dịch là "tình cờ" — nghĩa chuẩn là "cuối cùng sau thời gian dài".' },
  { word: 'meanwhile', pos: 'adv', ipa: '/ˈmiːn.waɪl/', meaning: 'trong lúc đó', example: 'I\'ll cook dinner; meanwhile, could you set the table?', exampleVi: 'Tôi sẽ nấu bữa tối; trong lúc đó, bạn dọn bàn giúp nhé?', tip: 'Từ nối cực tự nhiên để kể 2 việc xảy ra song song.' },
  { word: 'hesitate', pos: 'v', ipa: '/ˈhez.ə.teɪt/', meaning: 'do dự, ngại ngần', example: 'Don\'t hesitate to ask me if anything is unclear.', exampleVi: 'Đừng ngần ngại hỏi tôi nếu có gì chưa rõ.', tip: 'Cấu trúc giao tiếp lịch sự: Don\'t hesitate TO + V.' },
  { word: 'recommend', pos: 'v', ipa: '/ˌrek.əˈmend/', meaning: 'gợi ý, đề xuất', example: 'I highly recommend trying this Vietnamese iced coffee.', exampleVi: 'Tôi rất khuyên bạn thử ly cà phê sữa đá Việt Nam này.', tip: 'Bẫy bài tập B1: recommend + V-ing (KHÔNG dùng recommend sb to V).' },
  { word: 'convenient', pos: 'adj', ipa: '/kənˈviːn.jənt/', meaning: 'tiện lợi, thuận tiện', example: 'Living near the subway station is really convenient.', exampleVi: 'Sống gần ga tàu điện ngầm thật sự rất tiện.', tip: 'Đi với FOR: convenient FOR sb (tiện cho ai).' },
  { word: 'work out', pos: 'phr v', ipa: '/wɜːrk aʊt/', meaning: 'tập thể dục; diễn ra tốt đẹp', example: 'I try to work out three times a week to stay healthy.', exampleVi: 'Tôi cố tập thể dục ba lần một tuần để giữ sức khỏe.', tip: '2 nghĩa siêu phổ biến: tập gym & "Everything will work out!" (Mọi chuyện sẽ ổn!).' },
  { word: 'hang out', pos: 'phr v', ipa: '/hæŋ aʊt/', meaning: 'đi chơi, tụ tập bạn bè', example: 'We usually hang out at a coffee shop on weekends.', exampleVi: 'Cuối tuần chúng tôi thường đi chơi ở quán cà phê.', tip: 'Đi với WITH: hang out WITH friends.' },
  { word: 'look up to', pos: 'phr v', ipa: '/lʊk ʌp tuː/', meaning: 'ngưỡng mộ, kính trọng', example: 'I really look up to people who stay disciplined every day.', exampleVi: 'Tôi thực sự ngưỡng mộ những người luôn kỷ luật mỗi ngày.', tip: 'Trái nghĩa: look down ON (coi thường).' }
];

let currentGhostSuggestion = B1_B2_GHOST_SUGGESTIONS[0];

function pickNextGhostSuggestion() {
  const existingWords = new Set(getAllVocab().map(v => v.word.toLowerCase()));
  const freshPool = B1_B2_GHOST_SUGGESTIONS.filter(g => !existingWords.has(g.word.toLowerCase()) && g.word !== currentGhostSuggestion?.word);
  const pool = freshPool.length ? freshPool : B1_B2_GHOST_SUGGESTIONS.filter(g => g.word !== currentGhostSuggestion?.word);
  currentGhostSuggestion = pool[Math.floor(Math.random() * pool.length)] || B1_B2_GHOST_SUGGESTIONS[0];
  return currentGhostSuggestion;
}

function applyGhostPlaceholders(ghost) {
  if (!ghost) return;
  const wordEl = document.getElementById('nw-word');
  const ipaEl = document.getElementById('nw-ipa');
  const meaningEl = document.getElementById('nw-meaning');
  const exampleEl = document.getElementById('nw-example');
  const exampleViEl = document.getElementById('nw-example-vi');
  const tipEl = document.getElementById('nw-tip');
  const ghostLbl = document.getElementById('nw-ghost-word-label');

  if (wordEl) wordEl.placeholder = `VD: ${ghost.word}`;
  if (ipaEl) ipaEl.placeholder = `VD: ${ghost.ipa} (AI tự điền)`;
  if (meaningEl) meaningEl.placeholder = `VD: ${ghost.meaning} (AI tự điền)`;
  if (exampleEl) exampleEl.placeholder = `VD: ${ghost.example}`;
  if (tipEl) tipEl.placeholder = `VD: ${ghost.tip}`;
  if (ghostLbl) ghostLbl.textContent = `${ghost.word} (${ghost.meaning})`;
}


// v167: Side-panel live duplicate & typo checker inside #add-word-modal
function nwLevenshtein(a, b) {
  const s = String(a || '');
  const t = String(b || '');
  if (s === t) return 0;
  if (!s.length) return t.length;
  if (!t.length) return s.length;
  const prev = Array.from({ length: t.length + 1 }, (_, j) => j);
  const curr = new Array(t.length + 1);
  for (let i = 1; i <= s.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= t.length; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= t.length; j++) prev[j] = curr[j];
  }
  return prev[t.length];
}

function findDuplicateVocabMatches(rawWord, excludeId = null) {
  const q = String(rawWord || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (q.length < 2) return [];
  const exIdStr = excludeId !== null && excludeId !== undefined && String(excludeId).trim() !== '' ? String(excludeId).trim() : '';
  const all = getAllVocab();
  const hits = [];
  for (const item of all) {
    if (!item || !item.word) continue;
    if (exIdStr && String(item.id) === exIdStr) continue;
    const w = String(item.word).trim().toLowerCase().replace(/\s+/g, ' ');
    if (!w) continue;
    if (w === q) {
      hits.push({ item, matchType: 'exact', dist: 0 });
      continue;
    }
    const maxDist = q.length >= 5 ? 2 : (q.length >= 3 ? 1 : 0);
    const dist = nwLevenshtein(q, w);
    const isSub = q.length >= 3 && (w.includes(q) || (w.length >= 3 && q.includes(w)));
    if ((maxDist > 0 && dist <= maxDist) || isSub) {
      hits.push({ item, matchType: 'similar', dist: isSub ? Math.min(dist, 2) : dist });
    }
  }
  hits.sort((a, b) => {
    if (a.matchType !== b.matchType) return a.matchType === 'exact' ? -1 : 1;
    return a.dist - b.dist;
  });
  return hits.slice(0, 5);
}

function renderNwDupSidePanel(rawWord) {
  const panel = document.getElementById('nw-dup-side-panel');
  if (!panel) return;
  const editId = document.getElementById('nw-edit-id')?.value || '';
  const q = String(rawWord || '').trim();
  const matches = findDuplicateVocabMatches(q, editId);
  if (!matches.length) {
    panel.classList.add('hidden');
    panel.innerHTML = '';
    return;
  }
  const hasExact = matches.some(m => m.matchType === 'exact');
  panel.classList.remove('hidden');
  panel.classList.toggle('is-exact-dup', hasExact);
  panel.innerHTML = `
    <div class="nw-dup-head">
      <div class="nw-dup-title">${hasExact ? '⚠️ Đã có trong danh sách!' : '🔎 Phát hiện từ gần giống'}</div>
      <div class="nw-dup-sub">Đang khớp ${matches.length} từ với "<strong>${escapeHtml(q)}</strong>" — rà soát trước khi lưu để tránh trùng lặp.</div>
    </div>
    <div class="nw-dup-list">
      ${matches.map(({ item, matchType }) => {
        const st = getVocabStatus(item.id);
        const stLabel = st === 'mastered' ? 'Đã thuộc' : st === 'learning' ? 'Đang nhớ' : 'Chưa thuộc';
        const stCls = st === 'mastered' ? 'is-mastered' : st === 'learning' ? 'is-learning' : 'is-new';
        const senses = getWordAllSenses(item);
        const posText = [...new Set(senses.map(s => s.pos).filter(Boolean))].join(', ') || item.pos || '';
        const meanText = senses.map(s => s.meaning).filter(Boolean).slice(0, 2).join(' · ') || item.meaning || '';
        return `
          <div class="nw-dup-card ${matchType === 'exact' ? 'is-exact' : ''}">
            <div class="nw-dup-card-top">
              <strong class="en-text">${escapeHtml(item.word)}</strong>
              <span class="nw-dup-tag ${matchType === 'exact' ? 'is-exact' : 'is-sim'}">${matchType === 'exact' ? 'Trùng 100%' : 'Gần giống'}</span>
            </div>
            <div class="nw-dup-meta">
              <span>STT ${escapeHtml(String(item.displayNo || item.id))}</span>
              ${posText ? `<span>· ${escapeHtml(posText)}</span>` : ''}
              ${item.ipa ? `<span class="en-text">· ${escapeHtml(item.ipa)}</span>` : ''}
              <span class="nw-dup-st ${stCls}">${stLabel}</span>
            </div>
            <div class="nw-dup-mean">${escapeHtml(meanText)}</div>
            <button type="button" class="nw-dup-edit-btn" data-nw-open-existing="${escapeHtml(String(item.id))}">✏️ Mở sửa từ này</button>
          </div>`;
      }).join('')}
    </div>
  `;
}

function openCaptureConfirmModal({ word, pos = 'phr', ipa = '', meaning = '', unitLabel = 'Tự thêm', addPosMode = false }) {
  const modal = document.getElementById('add-word-modal');
  const titleEl = document.getElementById('add-word-title');
  const submitBtn = document.getElementById('add-word-submit-btn');
  const editIdEl = document.getElementById('nw-edit-id');
  const sourceEl = document.getElementById('nw-source-unit');
  const ghostBar = document.getElementById('nw-ghost-bar');
  const wordEl = document.getElementById('nw-word');
  const posEl = document.getElementById('nw-pos');
  const ipaEl = document.getElementById('nw-ipa');
  const meaningEl = document.getElementById('nw-meaning');
  const exampleEl = document.getElementById('nw-example');
  const exampleViEl = document.getElementById('nw-example-vi');
  const tipEl = document.getElementById('nw-tip');
  const statusEl = document.getElementById('nw-tip-ai-status');
  if (!modal) return;

  const existingWord = getAllVocab().find(v => v.word.toLowerCase() === String(word || '').trim().toLowerCase());
  const isAddingPos = addPosMode || !!existingWord;

  if (aiTipState.nw.timer) clearTimeout(aiTipState.nw.timer);
  aiTipState.nw = {
    timer: null,
    seq: aiTipState.nw.seq + 1,
    manualMeaning: false,
    manualTip: false,
    manualIpa: false,
    manualExample: false,
    manualExampleVi: false,
    lastWord: '',
    tipHistory: [],
    loading: false
  };
  document.getElementById('add-word-form')?.reset();
  if (ghostBar) ghostBar.style.display = 'none';
  if (titleEl) {
    titleEl.textContent = isAddingPos
      ? `➕ Bổ sung loại từ (${pos}) cho "${word}"`
      : `⚡ Xác nhận bắt từ (${pos}) vào Kho Từ Vựng`;
  }
  if (submitBtn) {
    submitBtn.textContent = isAddingPos ? '✓ Bổ sung loại từ (+10 XP)' : '✓ Xác nhận & Lưu từ (+10 XP)';
    submitBtn.disabled = false;
  }
  if (editIdEl) editIdEl.value = '';
  if (sourceEl) sourceEl.value = unitLabel || 'Tự thêm';
  if (wordEl) wordEl.value = word || '';
  if (posEl) {
    if (!Array.from(posEl.options).some(o => o.value === pos)) {
      const opt = document.createElement('option');
      opt.value = pos;
      opt.textContent = pos;
      posEl.appendChild(opt);
    }
    posEl.value = pos;
  }
  if (ipaEl) ipaEl.value = ipa || '';
  if (meaningEl) meaningEl.value = meaning || '';
  if (exampleEl) exampleEl.value = '';
  if (exampleViEl) exampleViEl.value = '';
  if (tipEl) tipEl.value = '';
  if (statusEl) statusEl.textContent = '';
  renderPosChips('nw', [], '');
  nwExtraSenses = [];
  const pChk = document.getElementById('nw-primary-checked');
  if (pChk) pChk.checked = true;
  renderNwExtraSensePanels();

  modal.classList.remove('hidden');
  renderNwDupSidePanel(word || '');
  scheduleAiTipSuggestion('nw', true, pos);
}

function openWordModal(editItem = null, opts = {}) {
  const modal = document.getElementById('add-word-modal');
  const titleEl = document.getElementById('add-word-title');
  const submitBtn = document.getElementById('add-word-submit-btn');
  const editIdEl = document.getElementById('nw-edit-id');
  const wordEl = document.getElementById('nw-word');
  const posEl = document.getElementById('nw-pos');
  const ipaEl = document.getElementById('nw-ipa');
  const meaningEl = document.getElementById('nw-meaning');
  const exampleEl = document.getElementById('nw-example');
  const exampleViEl = document.getElementById('nw-example-vi');
  const tipEl = document.getElementById('nw-tip');
  const statusEl = document.getElementById('nw-tip-ai-status');
  if (!modal) return;
  if (aiTipState.nw.timer) clearTimeout(aiTipState.nw.timer);
  aiTipState.nw = {
    timer: null,
    seq: aiTipState.nw.seq + 1,
    manualMeaning: !!(editItem && editItem.meaning),
    manualTip: !!(editItem && editItem.tip),
    manualIpa: !!(editItem && editItem.ipa),
    manualExample: !!(editItem && editItem.example),
    manualExampleVi: !!(editItem && editItem.exampleVi),
    lastWord: editItem?.word || '',
    loading: false
  };
  if (statusEl) statusEl.textContent = '';
  renderPosChips('nw', [], '');
  if (submitBtn) submitBtn.disabled = false;

  const ghostBar = document.getElementById('nw-ghost-bar');
  if (editItem) {
    if (ghostBar) ghostBar.style.display = 'none';
    if (titleEl) titleEl.textContent = `✏️ Chỉnh sửa từ STT ${editItem.displayNo || editItem.id}`;
    if (submitBtn) submitBtn.textContent = '✓ Lưu thay đổi';
    if (editIdEl) editIdEl.value = String(editItem.id);
    if (wordEl) wordEl.value = editItem.word || '';
    if (posEl) {
      if (!Array.from(posEl.options).some(o => o.value === editItem.pos)) {
        const opt = document.createElement('option');
        opt.value = editItem.pos || 'phr';
        opt.textContent = editItem.pos || 'phr';
        posEl.appendChild(opt);
      }
      posEl.value = editItem.pos || 'v';
    }
    if (ipaEl) ipaEl.value = editItem.ipa || '';
    if (meaningEl) meaningEl.value = editItem.meaning || '';
    if (exampleEl) exampleEl.value = editItem.example || '';
    if (exampleViEl) exampleViEl.value = editItem.exampleVi || '';
    if (tipEl) tipEl.value = editItem.tip || '';
    nwExtraSenses = Array.isArray(editItem.extraSenses)
      ? editItem.extraSenses.map(s => ({
          checked: true,
          pos: s.pos || 'n',
          ipa: s.ipa || '',
          meaning: s.meaning || '',
          example: s.example || '',
          exampleVi: s.exampleVi || '',
          tip: s.tip || ''
        }))
      : [];
    if (opts.appendBlankSense && nwExtraSenses.length < 3) {
      nwExtraSenses.push({
        checked: true,
        pos: opts.nextPos || 'n',
        ipa: editItem.ipa || '',
        meaning: '',
        example: '',
        exampleVi: '',
        tip: ''
      });
    }
  } else {
    document.getElementById('add-word-form')?.reset();
    if (ghostBar) ghostBar.style.display = 'flex';
    const ghost = pickNextGhostSuggestion();
    applyGhostPlaceholders(ghost);
    if (titleEl) titleEl.textContent = '✨ Thêm từ vựng mới';
    if (submitBtn) submitBtn.textContent = '+ Lưu từ (+10 XP)';
    if (editIdEl) editIdEl.value = '';
    const sourceEl = document.getElementById('nw-source-unit');
    if (sourceEl) sourceEl.value = '';
    nwExtraSenses = [];
  }
  const pChk2 = document.getElementById('nw-primary-checked');
  if (pChk2) pChk2.checked = true;
  renderNwExtraSensePanels();
  modal.classList.remove('hidden');
  if (opts.appendBlankSense && nwExtraSenses.length > 0) {
    const newIdx = nwExtraSenses.length - 1;
    const focusEl = modal.querySelector(`[data-nw-extra-idx="${newIdx}"][data-nw-extra-field="meaning"]`);
    if (focusEl) { focusEl.focus(); return; }
  }
  wordEl?.focus();
}

function getVocabStatus(id) {
  return state.vocabStatus[id] || 'new';
}

function getRankInfo(xp) {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) idx = i;
  }
  const current = RANKS[idx];
  const next = RANKS[idx + 1] || null;
  const pct = next ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100)) : 100;
  return { current, next, upcoming: RANKS[idx + 2] || null, level: idx + 1, totalLevels: RANKS.length, pct };
}

function getCurrentDayObj() {
  return DAILY_PLAN.find(d => !state.completedDays.includes(d.id)) || DAILY_PLAN[DAILY_PLAN.length - 1];
}

function awardXp(amount, anchorEl = null) {
  const prevRank = getRankInfo(state.xp).current.title;
  state.xp += amount;
  state.dailyXp = (state.dailyXp || 0) + amount;
  state.todayStudyActions = (state.todayStudyActions || 0) + 1;
  if (ui.tab === 'flashcards' || ui.tab === 'exercises' || amount === 10) {
    state.todayVocabActions = (state.todayVocabActions || 0) + 1;
  }
  const dKey = todayKey();
  state.lastActiveDate = dKey;
  if (!state.dailyHistory || typeof state.dailyHistory !== 'object') state.dailyHistory = {};
  const prevDay = state.dailyHistory[dKey] || { xp: 0, exercises: 0, words: 0 };
  state.dailyHistory[dKey] = {
    xp: Math.max(Number(prevDay.xp) || 0, Number(state.dailyXp) || 0),
    exercises: Number(prevDay.exercises) || 0,
    words: Number(prevDay.words) || 0
  };
  saveState();
  updateHeaderStats();
  spawnXpBubble(amount, anchorEl);
  if (amount >= 15) cheerBino();

  const newRank = getRankInfo(state.xp).current.title;
  if (newRank !== prevRank) {
    playSound('levelup', state.soundEnabled);
    launchConfetti();
    showToast(`🎉 Thăng hạng: ${newRank}!`);
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  root.innerHTML = '';
  root.appendChild(el);
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.remove(), 2600);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.innerHTML = state.theme === 'dark'
      ? '<i data-lucide="sun" width="18" height="18"></i>'
      : '<i data-lucide="moon" width="18" height="18"></i>';
  }
}

function getEffectiveVoiceVolume() {
  try {
    if (!localStorage.getItem('hino_vol_boost_v128')) {
      localStorage.setItem('hino_vol_boost_v128', '1');
      if (Number(state.voiceVolume) > 0 && Number(state.voiceVolume) <= 0.85) {
        state.voiceVolume = 1.0;
      }
    }
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  const n = Number(state.voiceVolume);
  if (!Number.isFinite(n)) return 1.0;
  if (n > 1) { state.voiceVolume = 1.0; return 1.0; }
  return Math.max(0, Math.min(1, n));
}

function getEffectiveSfxVolume() {
  if (!state.soundEnabled && !Number.isFinite(Number(state.sfxVolume))) return 0;
  return Number.isFinite(Number(state.sfxVolume)) ? Number(state.sfxVolume) : 0.9;
}

function updateSoundBtn() {
  const vVol = getEffectiveVoiceVolume();
  const sVol = getEffectiveSfxVolume();
  setVoiceVolume(vVol);
  setSfxVolume(sVol);
  state.soundEnabled = sVol > 0.01;

  const vPct = Math.round(vVol * 100);
  const sPct = Math.round(sVol * 100);
  const btn = document.getElementById('sound-toggle-btn');
  if (btn) {
    const bothOff = vPct <= 0 && sPct <= 0;
    const iconName = bothOff ? 'volume-x' : vPct <= 70 ? 'volume-1' : 'volume-2';
    btn.innerHTML = `<i data-lucide="${iconName}" width="18" height="18"></i>`;
    btn.style.opacity = bothOff ? '0.6' : '1';
    btn.title = `Thoại AI: ${vPct}% · Nút bấm: ${sPct}% (bấm để chỉnh)`;
  }
  const vSlider = document.getElementById('voice-volume-slider');
  if (vSlider && Number(vSlider.value) !== vPct) vSlider.value = String(vPct);
  const vBadge = document.getElementById('voice-vol-badge');
  if (vBadge) vBadge.textContent = `${vPct}%`;

  const sSlider = document.getElementById('sfx-volume-slider');
  if (sSlider && Number(sSlider.value) !== sPct) sSlider.value = String(sPct);
  const sBadge = document.getElementById('sfx-vol-badge');
  if (sBadge) sBadge.textContent = `${sPct}%`;

  document.querySelectorAll('[data-voice-preset]').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.voicePreset) === vPct);
  });
  document.querySelectorAll('[data-sfx-preset]').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.sfxPreset) === sPct);
  });
  const sp = document.getElementById('speed-val-label');
  if (sp) sp.textContent = `${state.speechRate || ENGLISH_SPEECH_RATE}x`;
}

function updateHeaderStats() {
  const s = document.getElementById('header-streak-val');
  const x = document.getElementById('header-xp-val');
  const pill = document.getElementById('header-streak-pill');
  const days = Number(state.streak || 0);
  const tier = getStreakTier(days);
  if (s) s.textContent = `${days} ngày`;
  if (x) x.textContent = `${state.xp} XP`;
  if (pill) {
    pill.dataset.streakTier = tier.id;
    pill.setAttribute('data-open-streak-popover', '1');
    pill.setAttribute('role', 'button');
    pill.setAttribute('tabindex', '0');
    pill.title = `${tier.name} (${days} ngày) — Bấm xem tiến hóa chuỗi Streak`;
    const iconSpan = pill.querySelector('.streak-flame-slot') || pill.firstElementChild;
    if (iconSpan && iconSpan.id !== 'header-streak-val') {
      iconSpan.className = 'streak-flame-slot';
      iconSpan.innerHTML = renderStreakFlameSvg(tier, 20);
    }
  }
}

const TAB_CAPY_MOOD = {
  path: 'assets/capy-laptop-nobg.png',
  pdfstudy: 'assets/capy-study-nobg.png',
  comm: 'assets/capy-laptop-nobg.png',
  idioms: 'assets/capy-camera-nobg.png',
  flashcards: 'assets/capy-camera-nobg.png',
  exercises: 'assets/capy-study-nobg.png',
  practice: 'assets/capy-chef-nobg.png',
  errors: 'assets/capy-study-nobg.png'
};

const CAPY_GALLERY = [
  'assets/capy-idle/01-uong-nuoc.webp?v=fix-218',
  'assets/capy-idle/02-an-ga.webp?v=fix-218',
  'assets/capy-idle/03-nang-ly.webp?v=fix-218',
  'assets/capy-idle/04-lap-lanh.webp?v=fix-218',
  'assets/capy-idle/05-ve.webp?v=fix-218',
  'assets/capy-idle/06-deo-tai-nghe.webp?v=fix-218',
  'assets/capy-idle/07-lam-banh.webp?v=fix-218',
  'assets/capy-idle/08-hoc-bai.webp?v=fix-218',
  'assets/capy-idle/09-laptop-va-ly.webp?v=fix-218',
  'assets/capy-idle/10-chup-anh.webp?v=fix-218'
];

let heroCapyTimerId = null;
let lastHeroCapyGalleryIdx = 0;

// v160: Lossless Original-File HD Avatar Vault in IndexedDB (0% compression blur on this device)
const HD_AVATAR_DB_NAME = 'HiNoUserAvatarHdV1';
const HD_AVATAR_STORE = 'avatars';
let hdAvatarObjectUrl = '';
let hdAvatarLoadedForKey = '';

function getHdAvatarKey() {
  const uname = String(activeAccount?.username || state?.accountUsername || 'default').trim().toLowerCase();
  return `avt_${uname || 'default'}`;
}

function openHdAvatarDb() {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === 'undefined') return resolve(null);
      const req = indexedDB.open(HD_AVATAR_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(HD_AVATAR_STORE)) db.createObjectStore(HD_AVATAR_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
}

async function saveHdAvatarBlob(blob) {
  try {
    if (hdAvatarObjectUrl) {
      try { URL.revokeObjectURL(hdAvatarObjectUrl); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    }
    hdAvatarObjectUrl = blob ? URL.createObjectURL(blob) : '';
    hdAvatarLoadedForKey = getHdAvatarKey();
    const db = await openHdAvatarDb();
    if (!db) return;
    await new Promise((resolve) => {
      const tx = db.transaction(HD_AVATAR_STORE, 'readwrite');
      const st = tx.objectStore(HD_AVATAR_STORE);
      if (blob) st.put(blob, hdAvatarLoadedForKey);
      else st.delete(hdAvatarLoadedForKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

async function hydrateHdAvatarFromIdb() {
  try {
    const key = getHdAvatarKey();
    if (hdAvatarLoadedForKey === key && hdAvatarObjectUrl) return hdAvatarObjectUrl;
    const db = await openHdAvatarDb();
    if (!db) return '';
    const blob = await new Promise((resolve) => {
      const tx = db.transaction(HD_AVATAR_STORE, 'readonly');
      const req = tx.objectStore(HD_AVATAR_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
    hdAvatarLoadedForKey = key;
    if (blob && blob instanceof Blob) {
      if (hdAvatarObjectUrl) {
        try { URL.revokeObjectURL(hdAvatarObjectUrl); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
      }
      hdAvatarObjectUrl = URL.createObjectURL(blob);
      if (typeof updateAccountHeaderUi === 'function') updateAccountHeaderUi();
      if (isUserAvatarSrc(ui.heroCapySrc)) {
        applyHeroCapySrc(hdAvatarObjectUrl);
      }
      return hdAvatarObjectUrl;
    }
    return '';
  } catch (_) {
    return '';
  }
}

function getDisplayUserAvatarSrc() {
  if (!String(state?.userAvatar || '').trim()) return '';
  return hdAvatarObjectUrl || String(state.userAvatar).trim();
}

function isUserAvatarSrc(src) {
  if (!src) return false;
  if (hdAvatarObjectUrl && src === hdAvatarObjectUrl) return true;
  return !!(state?.userAvatar && src === state.userAvatar);
}

function applyAvatarVisualClass(imgEl, src) {
  if (!imgEl) return;
  const isAvt = isUserAvatarSrc(src);
  imgEl.classList.toggle('is-user-avatar-mode', isAvt);
  imgEl.parentElement?.classList.toggle('is-showing-user-avatar', isAvt);
}

function pickNextDistinctHeroCapy(currentSrc = ui.heroCapySrc) {
  // v158: Cycle sequentially through all 10 Capybaras + 1 user avatar (11-slot loop, avatar appears once per full cycle)
  const userAvt = getDisplayUserAvatarSrc();
  const playlist = userAvt ? [...CAPY_GALLERY, userAvt] : [...CAPY_GALLERY];
  const cornerSrc = getCornerCapySrc();
  const curIdx = playlist.indexOf(currentSrc);
  const startIdx = curIdx >= 0 ? curIdx : (lastHeroCapyGalleryIdx % playlist.length);
  for (let step = 1; step <= playlist.length; step++) {
    const nextIdx = (startIdx + step) % playlist.length;
    const candidate = playlist[nextIdx];
    if (candidate === userAvt || candidate !== cornerSrc) {
      lastHeroCapyGalleryIdx = nextIdx;
      return candidate;
    }
  }
  lastHeroCapyGalleryIdx = (startIdx + 1) % playlist.length;
  return playlist[lastHeroCapyGalleryIdx];
}

function smoothSwapCapyImg(imgEl, nextSrc) {
  if (!imgEl || !nextSrc) return;
  if ((imgEl.dataset.targetSrc || imgEl.getAttribute('src')) === nextSrc) {
    applyAvatarVisualClass(imgEl, nextSrc);
    return;
  }
  imgEl.dataset.targetSrc = nextSrc;

  // Preload next image so the dissolve never flashes blank
  const preloader = new Image();
  preloader.src = nextSrc;

  const commitSwap = () => {
    if (imgEl.dataset.targetSrc !== nextSrc) return;
    const shellEl = imgEl.closest('.capy-stage-shell');
    const accEl = imgEl.parentElement?.querySelector('.capy-acc-overlay');
    imgEl.classList.add('is-swapping');
    shellEl?.classList.add('is-swapping');
    accEl?.classList.add('is-swapping');
    clearTimeout(imgEl._swapTimer);
    imgEl._swapTimer = setTimeout(() => {
      if (imgEl.dataset.targetSrc !== nextSrc) return;
      imgEl.setAttribute('src', nextSrc);
      applyAvatarVisualClass(imgEl, nextSrc);
      if (!isUserAvatarSrc(nextSrc)) refreshCapyAccessories(imgEl.parentElement);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          imgEl.classList.remove('is-swapping');
          shellEl?.classList.remove('is-swapping');
        });
      });
    }, 220);
  };

  if (preloader.complete) commitSwap();
  else {
    preloader.onload = commitSwap;
    preloader.onerror = commitSwap;
  }
}

function syncHeaderLogoCapy(nextSrc) {
  const logoImg = document.getElementById('hino-header-capy-img');
  if (!logoImg || !nextSrc) return;
  if (logoImg.getAttribute('src') === nextSrc) {
    applyAvatarVisualClass(logoImg, nextSrc);
    return;
  }
  const pre = new Image();
  pre.src = nextSrc;
  const applyNow = () => {
    if (ui.heroCapySrc !== nextSrc) return;
    logoImg.setAttribute('src', nextSrc);
    applyAvatarVisualClass(logoImg, nextSrc);
    if (!isUserAvatarSrc(nextSrc)) refreshCapyAccessories(logoImg.parentElement);
  };
  if (pre.complete) applyNow();
  else {
    pre.onload = applyNow;
    pre.onerror = applyNow;
  }
}

function applyHeroCapySrc(nextSrc) {
  ui.heroCapySrc = nextSrc;
  const heroImg = document.getElementById('hero-capy-parallax') || document.querySelector('#owl-mascot-btn img');
  if (heroImg) smoothSwapCapyImg(heroImg, nextSrc);
  syncHeaderLogoCapy(nextSrc);
}

function startHeroCapyRotation() {
  if (heroCapyTimerId) clearInterval(heroCapyTimerId);
  heroCapyTimerId = setInterval(() => {
    const nextSrc = pickNextDistinctHeroCapy(ui.heroCapySrc);
    applyHeroCapySrc(nextSrc);
  }, 10000);
}

function renderNav() {
  const headerEl = document.getElementById('hino-unified-header');
  if (headerEl) headerEl.setAttribute('data-tab-theme', ui.tab || 'path');
  document.body.dataset.screen = ui.tab;
  syncExerciseRouteHash();
  const logoWrap = document.querySelector('.hino-chibi-logo');
  const season = getActiveVietnamTheme();
  if (logoWrap && !logoWrap.querySelector('.capy-acc-overlay')) {
    refreshCapyAccessories(logoWrap, season.id);
  }
  const eyebrowBtn = document.querySelector('.hino-eyebrow');
  if (eyebrowBtn) {
    const eyebrowIcon = eyebrowBtn.querySelector('.home-season-icon');
    const eyebrowName = eyebrowBtn.querySelector('.home-season-name');
    if (eyebrowIcon) eyebrowIcon.innerHTML = renderSeasonVectorIcon(season.id, 18);
    if (eyebrowName) eyebrowName.textContent = season.shortLabel;
  }
  // Sync header logo with main CAPY_GALLERY over time while staying completely static (no motion)
  syncHeaderLogoCapy(ui.heroCapySrc);
  const desktop = document.getElementById('desktop-nav-tabs');
  const mobile = document.getElementById('mobile-nav-tabs');

  if (desktop) {
    const orderedIds = ['path', 'pdfstudy', 'flashcards', 'exercises', 'comm', 'situations', 'idioms'];
    const orderedNav = orderedIds.map(id => NAV_ITEMS.find(it => it.id === id)).filter(Boolean);
    desktop.innerHTML = orderedNav.map(item => `
      <button type="button" class="nav-tab ${ui.tab === item.id ? 'active' : ''}" data-tab="${item.id}" ${ui.tab === item.id ? 'aria-current="page"' : ''}>
        <i data-lucide="${item.icon}" width="17" height="17" aria-hidden="true"></i>
        <span>${item.short || item.label}</span>
      </button>
    `).join('');
  }
  if (mobile) {
    const moreTabs = NAV_ITEMS.filter(item => ['idioms', 'flashcards', 'exercises'].includes(item.id));
    const mobileButton = item => `
      <button type="button" class="mobile-tab ${ui.tab === item.id ? 'active' : ''}" data-tab="${item.id}" ${ui.tab === item.id ? 'aria-current="page"' : ''}>
        <i data-lucide="${item.icon}" width="20" height="20" aria-hidden="true"></i>
        <span>${item.short}</span>
      </button>
    `;
    mobile.innerHTML = `
      ${NAV_ITEMS.filter(item => !moreTabs.includes(item)).map(mobileButton).join('')}
      <details id="mobile-more-menu">
        <summary class="mobile-tab ${moreTabs.some(item => item.id === ui.tab) ? 'active' : ''}">
          <i data-lucide="ellipsis" width="20" height="20" aria-hidden="true"></i><span>Thêm</span>
        </summary>
        <div class="mobile-more-panel">${moreTabs.map(mobileButton).join('')}</div>
      </details>
    `;
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function owlSvgMarkup() {
  return `
    <svg viewBox="0 0 140 140" width="112" height="112" aria-label="Linh vật cú Destination B1">
      <path d="M28 64 C28 24, 112 24, 112 64" fill="none" stroke="#1CB0F6" stroke-width="9" stroke-linecap="round"/>
      <polygon points="36,42 48,30 56,48" fill="#6366F1"/>
      <polygon points="104,42 92,30 84,48" fill="#6366F1"/>
      <ellipse cx="70" cy="82" rx="38" ry="40" fill="#7C3AED"/>
      <ellipse cx="70" cy="92" rx="25" ry="26" fill="#EDE9FE"/>
      <path d="M58 88 Q62 93 66 88 M74 88 Q78 93 82 88 M64 98 Q70 104 76 98" fill="none" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="20" y="54" width="14" height="28" rx="7" fill="#58CC02" stroke="#3F9900" stroke-width="2.5"/>
      <rect x="106" y="54" width="14" height="28" rx="7" fill="#58CC02" stroke="#3F9900" stroke-width="2.5"/>
      <circle cx="55" cy="64" r="14" fill="#FFFFFF"/>
      <circle cx="85" cy="64" r="14" fill="#FFFFFF"/>
      <circle cx="57" cy="64" r="7" fill="#1E1B4B"/>
      <circle cx="83" cy="64" r="7" fill="#1E1B4B"/>
      <circle cx="59" cy="61" r="2.6" fill="#FFFFFF"/>
      <circle cx="85" cy="61" r="2.6" fill="#FFFFFF"/>
      <polygon points="70,69 63,78 77,78" fill="#FFC800" stroke="#D99B00" stroke-width="1.5" stroke-linejoin="round"/>
      <ellipse cx="42" cy="74" rx="5" ry="3" fill="#FDA4AF" opacity="0.7"/>
      <ellipse cx="98" cy="74" rx="5" ry="3" fill="#FDA4AF" opacity="0.7"/>
      <path d="M44 108 L70 114 L96 108 L96 125 L70 131 L44 125 Z" fill="#FFFFFF" stroke="#4338CA" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="70" y1="114" x2="70" y2="131" stroke="#4338CA" stroke-width="2.5"/>
      <text x="57" y="122" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="9" fill="#4338CA" text-anchor="middle">B1</text>
      <line x1="76" y1="117" x2="90" y2="115" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
      <line x1="76" y1="122" x2="88" y2="120" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
}

/* ============================================================================
   TAB 1: 121-DAY LEARNING PATH (LỘ TRÌNH NGÀY)
   ============================================================================ */
const CAPY_STICKERS = {
  laptop: 'assets/capy-laptop-nobg.png',
  study: 'assets/capy-study-nobg.png',
  camera: 'assets/capy-camera-nobg.png',
  chef: 'assets/capy-chef-nobg.png'
};

function capyMini(type = 'laptop') {
  return `<img class="capy-mini-sticker" src="${CAPY_STICKERS[type] || CAPY_STICKERS.laptop}" alt="" aria-hidden="true">`;
}

function renderDailyQuestsCard() {
  const today = todayKey();
  const quests = [
    { icon: '⚡', tone: 'amber', label: 'Kiếm 30 XP', value: state.dailyXp || 0, goal: 30, unit: 'XP' },
    { icon: '🃏', tone: 'indigo', label: 'Ôn / thêm từ', value: state.todayVocabActions || 0, goal: 3, unit: 'từ' },
    { icon: '📘', tone: 'sky', label: 'Bài / nói', value: state.todayStudyActions || 0, goal: 1, unit: 'lượt' }
  ];
  const questsDone = quests.filter(({ value, goal }) => value >= goal).length;
  const claimedToday = state.chestClaimedDate === today;
  const canClaim = questsDone > 0 && !claimedToday;
  const unlocked = new Set(state.unlockedStickers || []);
  const totalBadges = COLLECTIBLE_STICKERS.length;
  const unlockedCount = COLLECTIBLE_STICKERS.filter(s => unlocked.has(s.id)).length;
  const badgePct = Math.round((unlockedCount / Math.max(1, totalBadges)) * 100);
  const nextBadge = COLLECTIBLE_STICKERS.find(s => !unlocked.has(s.id)) || null;
  const previewBadges = [
    ...COLLECTIBLE_STICKERS.filter(s => unlocked.has(s.id)).slice(-2),
    ...COLLECTIBLE_STICKERS.filter(s => !unlocked.has(s.id)).slice(0, 2)
  ].slice(0, 4);

  return `
    <section class="home-quests" aria-labelledby="home-quests-title">
      <div class="home-section-head home-skills-head home-quests-head">
        <div class="home-section-head-left">
          <span class="section-emoji-badge is-emerald"><i data-lucide="award" width="17" height="17" aria-hidden="true"></i></span>
          <div class="home-section-head-titles">
            <h2 id="home-quests-title">Huy hiệu &amp; Target ngày</h2>
            <span class="home-quests-kicker">Tích điểm mở khóa rương kho báu</span>
          </div>
        </div>
        <span class="section-pill is-emerald">${questsDone}/${quests.length} target</span>
      </div>
      <div class="card home-quest-panel is-compact-quests">
        <div class="home-badge-vault" aria-label="Bộ sưu tập huy hiệu thành tích">
          <i class="vault-wm" data-lucide="gem" width="64" height="64" aria-hidden="true"></i>
          <div class="vault-head">
            <span class="vault-title">🎖️ TỦ HUY HIỆU</span>
            <div class="vault-head-right">
              <span class="vault-count-pill">${unlockedCount}/${totalBadges}</span>
              <button type="button" class="vault-preview-btn" id="toggle-badge-vault-btn" aria-expanded="${ui.homeStickersOpen ? 'true' : 'false'}" title="Xem trước toàn bộ ${totalBadges} huy hiệu có thể sưu tầm">
                <span>${ui.homeStickersOpen ? 'Thu gọn ▴' : `${totalBadges} huy hiệu ▾`}</span>
              </button>
            </div>
          </div>
          <div class="vault-showcase is-medal-rack" aria-label="4 huy hiệu thành tựu nổi bật">
            ${previewBadges.map(st => {
              const isOwn = unlocked.has(st.id);
              const isNext = nextBadge && nextBadge.id === st.id;
              const cls = isOwn ? 'is-owned' : isNext ? 'is-next' : 'is-locked';
              const statusIcon = isOwn ? '✓' : '🔒';
              return `
                <div class="vault-medal ${cls}" title="${escapeHtml(st.name)} — ${escapeHtml(st.desc)}">
                  <span class="vault-medal-emblem" aria-hidden="true">
                    <span class="vault-medal-ribbon"></span>
                    <span class="vault-medal-coin">
                      <img class="vault-medal-img" src="${st.img || 'assets/ranks/rank-trophy.webp?v=fix-218'}" alt="${escapeHtml(st.name)}" loading="lazy" decoding="async" />
                    </span>
                    <span class="vault-medal-state">${statusIcon}</span>
                  </span>
                  <span class="vault-medal-nm">${escapeHtml(st.name)}</span>
                </div>`;
            }).join('')}
          </div>
          <div class="vault-bar-wrap">
            <div class="vault-bar"><i style="width:${Math.max(unlockedCount ? 6 : 0, badgePct)}%;"></i></div>
            <div class="vault-meta">
              <span>${nextBadge ? `Sắp mở: <strong>${nextBadge.icon} ${escapeHtml(nextBadge.name)}</strong>` : '✨ Đã sưu tầm đủ toàn bộ huy hiệu!'}</span>
              <span><strong>${badgePct}%</strong></span>
            </div>
          </div>
          <div class="vault-drawer is-floating-popover ${ui.homeStickersOpen ? 'is-open' : ''}" id="badge-vault-drawer" role="dialog" aria-label="Bộ sưu tập 20 huy hiệu thành tích" ${ui.homeStickersOpen ? '' : 'hidden'}>
            <div class="pop-head">
              <div>
                <strong>Tủ 20 Huy Hiệu Thành Tích 3D</strong>
                <small>Sưu tầm ${unlockedCount}/${totalBadges} huy hiệu qua bài học &amp; rương kho báu</small>
              </div>
              <button type="button" class="pop-close" id="close-badge-vault-btn" aria-label="Đóng tủ huy hiệu">✕</button>
            </div>
            <div class="vault-drawer-list">
              ${COLLECTIBLE_STICKERS.map((st, idx) => {
                const isOwn = unlocked.has(st.id);
                const isNext = nextBadge && nextBadge.id === st.id;
                const rowCls = isOwn ? 'is-owned' : isNext ? 'is-next' : 'is-locked';
                const statusTxt = isOwn ? '✅ Đã sở hữu' : isNext ? '🎁 Rương kế tiếp' : '🔒 Chưa mở';
                return `
                  <div class="vault-row ${rowCls}">
                    <span class="vault-row-ic is-3d"><img class="vault-row-3d-img" src="${st.img || 'assets/ranks/rank-trophy.webp?v=fix-218'}" alt="" loading="lazy" decoding="async" /></span>
                    <div class="vault-row-body">
                      <div class="vault-row-top">
                        <strong>#${idx + 1} ${escapeHtml(st.name)}</strong>
                        <span class="vault-tier">${escapeHtml(st.tier || 'Khởi đầu')}</span>
                      </div>
                      <div class="vault-row-sub">
                        <span>${escapeHtml(st.desc)}</span>
                        <span class="vault-row-st">${statusTxt}</span>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="compact-daily-block">
          <button type="button" id="claim-daily-chest-btn" class="home-chest-mini ${canClaim ? 'is-ready' : ''} ${claimedToday ? 'is-claimed' : ''}" ${!canClaim ? 'disabled' : ''}>
            <span class="chest-mini-left">
              <span class="chest-mini-ic is-3d-chest" aria-hidden="true"><img src="assets/big-update/quest-chest-3d.webp?v=fix-218" alt="Rương Kho Báu 3D" /></span>
              <span>
                <strong>Rương kho báu</strong>
                <small>+50 XP &amp; 1 huy hiệu mới</small>
              </span>
            </span>
            <span class="badge ${claimedToday ? 'badge-green' : canClaim ? 'badge-amber' : 'badge-indigo'}">
              ${claimedToday ? 'Đã nhận' : canClaim ? 'Mở ngay' : 'Cần 1 target'}
            </span>
          </button>

          <ul class="home-quest-list is-slim">
            ${quests.map(({ icon, tone, label, value, goal, unit }) => `
              <li class="quest-row home-quest-row is-slim ${value >= goal ? 'done' : ''}">
                <span class="badge badge-${value >= goal ? 'green' : tone} home-quest-icon" aria-hidden="true">${value >= goal ? '✓' : icon}</span>
                <div class="home-quest-task">
                  <div><span>${label}</span><strong class="badge ${value >= goal ? 'badge-green' : 'badge-slate'}">${Math.min(value, goal)}/${goal} ${unit}</strong></div>
                  <progress value="${Math.min(value, goal)}" max="${goal}" aria-label="Tiến độ ${label}"></progress>
                </div>
              </li>`).join('')}
          </ul>
        </div>
      </div>
    </section>`;
}


function renderWeeklyProgressChart() {
  const days = [];
  const goal = Math.max(10, Number(state.dailyGoal) || 100);
  const hist = (state.dailyHistory && typeof state.dailyHistory === 'object') ? state.dailyHistory : {};
  const now = new Date();
  const wk = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  let maxXp = goal;
  let total7Xp = 0;
  let total7Ex = 0;
  const tKey = todayKey();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const entry = hist[key] || {};
    const xpVal = key === tKey
      ? Math.max(Number(entry.xp) || 0, Number(state.dailyXp) || 0)
      : (Number(entry.xp) || 0);
    const exVal = Number(entry.exercises) || 0;
    if (xpVal > maxXp) maxXp = xpVal;
    total7Xp += xpVal;
    total7Ex += exVal;
    days.push({
      key,
      label: wk[d.getDay()],
      dateLabel: `${d.getDate()}/${d.getMonth() + 1}`,
      xp: xpVal,
      exercises: exVal,
      isToday: key === tKey,
      hitGoal: xpVal >= goal
    });
  }

  return `
    <div class="home-week-chart" aria-label="Biểu đồ tiến độ 7 ngày gần nhất">
      <div class="home-week-head">
        <span>7 ngày gần đây</span>
        <strong>${total7Xp.toLocaleString('vi-VN')} XP · ${total7Ex} câu</strong>
      </div>
      <div class="home-week-bars">
        ${days.map(d => {
          const pct = d.xp > 0 ? Math.max(10, Math.round((d.xp / maxXp) * 100)) : 4;
          const cls = `home-week-bar-fill${d.hitGoal ? ' is-goal' : ''}${d.isToday ? ' is-today' : ''}`;
          return `
            <div class="home-week-col" title="${d.dateLabel}: ${d.xp} XP · ${d.exercises} câu bài tập">
              <span class="home-week-val">${d.xp > 0 ? d.xp : ''}</span>
              <div class="home-week-track">
                <div class="${cls}" style="height:${pct}%"></div>
              </div>
              <span class="home-week-lbl${d.isToday ? ' is-today' : ''}">${d.label}</span>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

const SKILL_LUXE_SVGS = {
  pdfstudy: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs><linearGradient id="skIndigo" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#818CF8"/><stop offset="1" stop-color="#4338CA"/></linearGradient></defs>
    <path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H15v22H8.5A3.5 3.5 0 0 0 5 28.5v-21Z" fill="url(#skIndigo)" fill-opacity=".22" stroke="url(#skIndigo)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M27 7.5A3.5 3.5 0 0 0 23.5 4H17v22h6.5a3.5 3.5 0 0 1 3.5 2.5v-21Z" fill="url(#skIndigo)" stroke="url(#skIndigo)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20.5 4v7.5l2-1.6 2 1.6V4" fill="#EEF2FF"/>
  </svg>`,
  comm: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs><linearGradient id="skCyan" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#38BDF8"/><stop offset="1" stop-color="#0369A1"/></linearGradient></defs>
    <path d="M6 14.5C6 9.25 10.48 5 16 5s10 4.25 10 9.5S21.52 24 16 24c-1.58 0-3.08-.34-4.4-.96L6.5 25l1.38-4.32A9.14 9.14 0 0 1 6 14.5Z" fill="url(#skCyan)" fill-opacity=".2" stroke="url(#skCyan)" stroke-width="2" stroke-linejoin="round"/>
    <rect x="11.5" y="13" width="2.2" height="5" rx="1.1" fill="url(#skCyan)"/>
    <rect x="15" y="10.5" width="2.2" height="10" rx="1.1" fill="url(#skCyan)"/>
    <rect x="18.5" y="12" width="2.2" height="7" rx="1.1" fill="url(#skCyan)"/>
  </svg>`,
  flashcards: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs><linearGradient id="skAmber" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#FBBF24"/><stop offset="1" stop-color="#B45309"/></linearGradient></defs>
    <rect x="8" y="5" width="18" height="14" rx="3.5" fill="url(#skAmber)" fill-opacity=".22" stroke="url(#skAmber)" stroke-width="2"/>
    <rect x="5" y="10" width="18" height="15" rx="3.5" fill="url(#skAmber)" stroke="url(#skAmber)" stroke-width="2"/>
    <path d="M14 14.5l1.1 2.2 2.4.35-1.75 1.7.42 2.4L14 20l-2.17 1.15.42-2.4-1.75-1.7 2.4-.35L14 14.5Z" fill="#FFFBEB"/>
  </svg>`,
  idioms: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs><linearGradient id="skEmerald" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#34D399"/><stop offset="1" stop-color="#047857"/></linearGradient></defs>
    <path d="M16 4l2.9 7.6L26.5 14.5l-7.6 2.9L16 25l-2.9-7.6-7.6-2.9 7.6-2.9L16 4Z" fill="url(#skEmerald)" fill-opacity=".22" stroke="url(#skEmerald)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M16 9.5l1.35 3.65L21 14.5l-3.65 1.35L16 19.5l-1.35-3.65L11 14.5l3.65-1.35L16 9.5Z" fill="url(#skEmerald)"/>
    <circle cx="24.5" cy="7.5" r="2" fill="#10B981"/>
  </svg>`
};

const SKILL_WM_SVGS = {
  pdfstudy: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H15v22H8.5A3.5 3.5 0 0 0 5 28.5v-21Z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M27 7.5A3.5 3.5 0 0 0 23.5 4H17v22h6.5a3.5 3.5 0 0 1 3.5 2.5v-21Z" fill="currentColor" fill-opacity=".5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`,
  comm: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M6 14.5C6 9.25 10.48 5 16 5s10 4.25 10 9.5S21.52 24 16 24c-1.58 0-3.08-.34-4.4-.96L6.5 25l1.38-4.32A9.14 9.14 0 0 1 6 14.5Z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="11.5" y="13" width="2.2" height="5" rx="1.1" fill="currentColor"/>
    <rect x="15" y="10.5" width="2.2" height="10" rx="1.1" fill="currentColor"/>
    <rect x="18.5" y="12" width="2.2" height="7" rx="1.1" fill="currentColor"/>
  </svg>`,
  flashcards: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="8" y="5" width="18" height="14" rx="3.5" fill="currentColor" fill-opacity=".24" stroke="currentColor" stroke-width="1.6"/>
    <rect x="5" y="10" width="18" height="15" rx="3.5" fill="currentColor" fill-opacity=".42" stroke="currentColor" stroke-width="1.6"/>
  </svg>`,
  idioms: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 4l2.9 7.6L26.5 14.5l-7.6 2.9L16 25l-2.9-7.6-7.6-2.9 7.6-2.9L16 4Z" fill="currentColor" fill-opacity=".34" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="24.5" cy="7.5" r="2.2" fill="currentColor"/>
  </svg>`
};

const RANK_3D_ASSETS = {
  1: 'assets/ranks/ach-capy.webp?v=fix-218',
  2: 'assets/ranks/rank-shield.webp?v=fix-218',
  3: 'assets/ranks/rank-target.webp?v=fix-218',
  4: 'assets/ranks/rank-flame.webp?v=fix-218',
  5: 'assets/ranks/rank-bolt.webp?v=fix-218',
  6: 'assets/ranks/rank-crown.webp?v=fix-218',
  7: 'assets/ranks/ach-laurel.webp?v=fix-218',
  8: 'assets/ranks/ach-grad.webp?v=fix-218',
  9: 'assets/ranks/ach-gem.webp?v=fix-218',
  10: 'assets/ranks/ach-rocket.webp?v=fix-218',
  11: 'assets/ranks/rank-trophy.webp?v=fix-218',
  12: 'assets/ranks/ach-star.webp?v=fix-218',
  13: 'assets/ranks/ach-dragon.webp?v=fix-218',
  14: 'assets/ranks/ach-capyking.webp?v=fix-218'
};

function renderHonorShieldSvg(level, isTarget = false) {
  const src = RANK_3D_ASSETS[level] || RANK_3D_ASSETS[6];
  return `
    <span class="honor-3d-stage ${isTarget ? 'is-target-3d' : 'is-current-3d'}">
      <span class="honor-3d-aura" aria-hidden="true"></span>
      <img class="honor-3d-img" src="${src}" alt="Huy hiệu cấp ${level}" loading="lazy" decoding="async" />
      <span class="honor-3d-pedestal" aria-hidden="true"></span>
      <span class="honor-3d-lv">LV.${level}</span>
    </span>`;
}

function renderHomeShortcuts(vocabCount) {
  const allVocab = getAllVocab();
  const masteredVocab = allVocab.filter(v => getVocabStatus(v.id) === 'mastered').length;
  const vocabPct = vocabCount ? Math.round((masteredVocab / vocabCount) * 100) : 0;

  const commDone = (state.completedComm || []).length;
  const commTotal = ALL_COMM_LESSONS.length || 1;
  const commPct = Math.round((commDone / commTotal) * 100);

  const curriculumDays = DAILY_PLAN.filter(d => d.kind === 'curriculum');
  const completedSet = new Set(state.completedDays || []);
  const bookDone = curriculumDays.filter(d => completedSet.has(d.id)).length;
  const bookPct = curriculumDays.length ? Math.round((bookDone / curriculumDays.length) * 100) : 0;

  const idiomDone = (state.rememberedIdiomIds || []).length;
  const idiomTotal = IDIOMS_100.length || 1;
  const idiomPct = Math.round((idiomDone / idiomTotal) * 100);

  const coreSkills = [
    {
      id: 'pdfstudy',
      corner: 'tl',
      theme: 'indigo',
      title: 'Trang sách B1',
      stat: '256 trang',
      detail: 'Lý thuyết & bài tập tự chấm',
      cta: 'Mở sách',
      progText: `${bookPct}%`,
      pct: bookPct
    },
    {
      id: 'comm',
      corner: 'tr',
      theme: 'sky',
      title: 'Giao tiếp thực chiến',
      stat: `${ALL_COMM_LESSONS.length} bài`,
      detail: 'Đời sống, Văn phòng & Shadowing',
      cta: 'Luyện nói',
      progText: `${commDone}/${ALL_COMM_LESSONS.length}`,
      pct: commPct
    },
    {
      id: 'flashcards',
      corner: 'bl',
      theme: 'amber',
      title: 'Từ vựng SRS 3D',
      stat: `${vocabCount} thẻ`,
      detail: 'Lật thẻ 3D & nhắc ôn hay quên',
      cta: 'Ôn thẻ',
      progText: `${masteredVocab}/${vocabCount}`,
      pct: vocabPct
    },
    {
      id: 'idioms',
      corner: 'br',
      theme: 'green',
      title: 'Thành ngữ bản xứ',
      stat: `${IDIOMS_100.length} cụm`,
      detail: 'Nói tự nhiên như người bản xứ',
      cta: 'Xem cụm',
      progText: `${idiomDone}/${IDIOMS_100.length}`,
      pct: idiomPct
    }
  ];

  return `
    <section class="home-shortcuts" aria-labelledby="home-shortcuts-title">
      <div class="skill-quad-card is-unified" role="group" aria-label="Học theo kỹ năng">
        <div class="skill-quad-header">
          <div class="skill-quad-header-left">
            <span class="skill-quad-badge-icon"><i data-lucide="compass" width="17" height="17" aria-hidden="true"></i></span>
            <div class="skill-quad-header-text">
              <h2 id="home-shortcuts-title">Học theo kỹ năng</h2>
              <span class="skill-quad-kicker">Chọn 1 trong 4 chế độ để bắt đầu ngay</span>
            </div>
          </div>
          <span class="skill-quad-pill">4 chế độ cốt lõi</span>
        </div>
        <div class="skill-quad-grid">
          ${coreSkills.map(s => `
            <button class="skill-quad-cell is-${s.corner} theme-${s.theme}" type="button" data-tab="${s.id}">
              <span class="quad-corner-glow" aria-hidden="true"></span>
              <span class="quad-wm" aria-hidden="true">${SKILL_WM_SVGS[s.id]}</span>
              <span class="quad-top">
                <span class="quad-icon-box">${SKILL_LUXE_SVGS[s.id]}</span>
                <span class="quad-stat-pill">${s.stat}</span>
              </span>
              <span class="quad-body">
                <strong class="quad-title">${s.title}</strong>
                <span class="quad-sub">${s.detail}</span>
              </span>
              <span class="quad-foot">
                <span class="quad-prog">
                  <span class="quad-prog-head"><span>Tiến độ</span><strong>${s.progText}</strong></span>
                  <span class="quad-prog-track"><i style="width:${Math.max(0, Math.min(100, s.pct))}%;"></i></span>
                </span>
                <span class="quad-action">${s.cta} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
              </span>
            </button>`).join('')}
        </div>
      </div>
    </section>`;
}

function renderHomeVipBannerRow(vocabCount) {
  return `
    <section class="home-vip-row" aria-label="Khu vực luyện tập đặc biệt">
      <button class="skill-card-ex is-vip-card" type="button" data-tab="exercises">
        <div class="ex-vip-top">
          <div class="ex-title-row">
            <span class="ex-badge-hot">⚡ 8 DẠNG BÀI</span>
            <span class="ex-badge">${IELTS_TOEIC_DRILLS.length} IELTS/TOEIC</span>
            <span class="ex-badge">${ERROR_SPOT_DRILLS.length} Sửa lỗi</span>
          </div>
          <strong class="ex-title">Bài tập phản xạ &amp; IELTS / TOEIC</strong>
          <p class="ex-desc">Trắc nghiệm, điền từ, nghe chọn, sửa lỗi sai &amp; đề bẫy thi thật.</p>
        </div>
        <div class="ex-vip-foot">
          <span class="ex-cta">Làm bài tập ngay <i data-lucide="arrow-right" width="15" height="15" aria-hidden="true"></i></span>
        </div>
        <img class="ex-capy-corner" src="assets/capy-study-nobg.png" alt="" aria-hidden="true" />
      </button>

      <div class="skill-hero-wrap is-vip-card">
        <button class="skill-hero" type="button" data-tab="situations">
          <span class="skill-hero-circuits" aria-hidden="true">
            <svg viewBox="0 0 760 150" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="hinoNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.2" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <linearGradient id="hinoTraceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.9"/>
                  <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.65"/>
                  <stop offset="100%" stop-color="#818cf8" stop-opacity="0.95"/>
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#hinoTraceGrad)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#hinoNeonGlow)">
                <path d="M0 32 H95 L118 55 H255 L278 32 H390"/>
                <path d="M0 118 H140 L166 92 H320 L342 114 H485 L510 88 H620"/>
                <path d="M210 0 V24 L232 46 H360 L386 20 H530"/>
                <path d="M440 150 V126 L466 100 H595 L622 126 H760"/>
                <path d="M560 0 V28 L586 54 H710 L735 30 H760"/>
              </g>
              <g fill="#67e8f9" filter="url(#hinoNeonGlow)">
                <circle cx="95" cy="32" r="3"/><circle cx="255" cy="55" r="3.2"/><circle cx="390" cy="32" r="3.5"/>
                <circle cx="166" cy="92" r="3"/><circle cx="342" cy="114" r="3.2"/><circle cx="510" cy="88" r="3.5"/>
                <circle cx="530" cy="20" r="3"/><circle cx="595" cy="100" r="3.2"/><circle cx="710" cy="54" r="3.5"/>
              </g>
            </svg>
          </span>
          <span class="skill-hero-left">
            <span class="skill-hero-pills">
              <span class="hero-tag-hot">
                <img class="capy-robo-peek" src="assets/capy-robo-peek.png?v=1" alt="" aria-hidden="true" />
                ⚡ AI TƯƠNG TÁC
              </span>
              <span class="hero-tag-glass">${SITUATIONS.length} tình huống</span>
              <span class="hero-tag-glass">6 lượt</span>
            </span>
            <strong class="skill-hero-title">Phản xạ Tình huống 1-1 với AI</strong>
            <span class="skill-hero-desc">Nói micro hoặc nhập câu — AI đối thoại tự nhiên &amp; chấm điểm.</span>
          </span>
          <span class="skill-hero-right">
            <span class="hero-cta-btn">🎙️ Bắt đầu đối thoại <i data-lucide="arrow-right" width="15" height="15" aria-hidden="true"></i></span>
          </span>
        </button>
      </div>
    </section>`;
}

function renderHomeChapter(chapter, days, current, completedDays, bounds, defaultOpenChapter) {
  const { first, last, done } = bounds;
  const count = last.day - first.day + 1;
  const chapterOpen = ui.pathChapterOpen.get(chapter) ?? chapter === defaultOpenChapter;
  const range = count === 1 ? `Ngày ${first.day}` : `Ngày ${first.day}–${last.day}`;
  const topic = first.code === last.code ? first.code : `${first.code} → ${last.code}`;

  return `
    <details class="home-chapter" data-path-chapter="${chapter}" ${chapterOpen ? 'open' : ''}>
      <summary class="chapter-banner chapter-tone-${(chapter - 1) % 5}">
        <span class="home-chapter-title"><small>Chặng ${chapter} · ${range}</small><strong>${escapeHtml(topic)}</strong></span>
        <span class="home-chapter-end"><span class="hero-pill home-chapter-count" aria-label="${done} trên ${count} ngày đã hoàn thành">${done}/${count} ngày xong</span>
          <i class="home-chapter-chevron" data-lucide="chevron-down" aria-hidden="true"></i></span>
      </summary>
      <ol class="home-days duo-path-wrap">
        ${days.map((day, offset) => {
          const isDone = completedDays.has(day.id);
          const isCurrent = day.id === current.id && !isDone;
          const kind = day.kind === 'curriculum' ? day.unitType : day.code;
          const tone = day.kind === 'comm' ? (day.category === 'office' ? 'sky' : 'amber')
            : day.kind === 'comm-review' ? 'indigo' : ({ Vocabulary: 'green', Review: 'amber', 'Progress Test': 'rose' }[kind] || 'indigo');
          const node = isDone ? 'done' : isCurrent ? 'current'
            : day.kind === 'comm-review' ? 'comm-review' : day.kind === 'comm' ? (day.category === 'office' ? 'comm-office' : 'comm') : 'upcoming';
          const icon = isDone ? '✓' : day.kind === 'comm-review' ? '🔁' : day.icon || `N${day.day}`;
          return `
            <li id="path-node-${day.id}" class="duo-node-row duo-offset-${offset % 4}">
              <button type="button" class="home-day" data-open-day="${day.id}" ${isCurrent ? 'aria-current="step"' : ''}>
                <span class="duo-node-btn node-${node}">
                  ${isCurrent ? '<span class="duo-start-tag">BẮT ĐẦU</span>' : ''}
                  <span class="home-day-mark" aria-hidden="true">${icon}</span><span class="home-day-label">Ngày ${day.day}</span>
                </span>
                <span class="duo-node-card ${isDone ? 'is-done' : isCurrent ? 'is-current' : ''}">
                  <span class="home-day-meta">
                    <span class="badge badge-${tone}">${escapeHtml(kind)}</span>
                    <span class="badge badge-slate">${escapeHtml(day.pageRangeLabel)}</span>
                    ${isDone ? '<span class="badge badge-green home-day-status">✓ Đã xong</span>' : ''}
                  </span>
                  <strong>${escapeHtml(day.title)}</strong>
                  <span class="home-day-description">${escapeHtml(day.subtitle)}</span>
                </span>
              </button>
            </li>`;
        }).join('')}
      </ol>
    </details>`;
}

const scenarioRuntime = {
  listening: false,
  interimText: '',
  loading: false,
  evaluating: false,
  errorMsg: '',
  showKeyConfig: false,
  keyStatus: '',
  testingKey: false,
  requestSeq: 0
};

function stopScenarioVoice(cancel = true) {
  if (scenarioRuntime.listening) {
    stopVoiceCapture({ cancel });
    scenarioRuntime.listening = false;
    scenarioRuntime.interimText = '';
  }
}

function createSituationSession(index, filter = 'all') {
  const safeIndex = SITUATIONS[index] ? index : 0;
  const [, exchanges] = SITUATIONS[safeIndex];
  const [firstCue, firstReply, firstCueVi, firstReplyVi] = exchanges[0];
  return {
    index: safeIndex,
    filter: filter === 'Dễ' || filter === 'Trung bình' ? filter : 'all',
    turn: 0,
    maxTurns: exchanges.length,
    hintOpen: false,
    draft: '',
    messages: [
      {
        role: 'partner',
        turn: 1,
        en: firstCue,
        vi: firstCueVi,
        hintEn: firstReply,
        hintVi: firstReplyVi
      }
    ],
    finished: false,
    evaluation: null,
    offlineUsed: false
  };
}

function ensureSituationSession() {
  if (!ui.situation || !SITUATIONS[ui.situation.index] || !Array.isArray(ui.situation.messages) || !ui.situation.messages.length) {
    ui.situation = pickRandomSituation(-1, ui.situation?.filter || 'all');
  }
  return ui.situation;
}

function pickRandomSituation(previous = -1, filter = ui.situation?.filter || 'all') {
  const validFilter = filter === 'Dễ' || filter === 'Trung bình' ? filter : 'all';
  const indexed = SITUATIONS.map((item, index) => ({ index, level: item[0] }));
  const filtered = validFilter === 'all' ? indexed : indexed.filter(item => item.level === validFilter);
  const pool = filtered.length ? filtered : indexed;
  const withoutPrev = pool.length > 1 ? pool.filter(item => item.index !== previous) : pool;
  const easyFirst = previous < 0 && validFilter === 'all'
    ? withoutPrev.filter(item => item.level === 'Dễ')
    : [];
  const finalPool = easyFirst.length ? easyFirst : withoutPrev;
  const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
  scenarioRuntime.requestSeq++;
  scenarioRuntime.loading = false;
  scenarioRuntime.evaluating = false;
  scenarioRuntime.errorMsg = '';
  return createSituationSession(picked.index, validFilter);
}

function buildOfflineSituationEvaluation(sess) {
  const userMsgs = sess.messages.filter(m => m.role === 'user');
  const shortCount = userMsgs.filter(m => m.text.trim().split(/\s+/).length <= 2).length;
  const avgWords = userMsgs.length
    ? Math.round(userMsgs.reduce((acc, m) => acc + m.text.trim().split(/\s+/).length, 0) / userMsgs.length)
    : 0;
  return {
    offline: true,
    overallScore: null,
    summary: `Bạn đã hoàn thành đủ ${userMsgs.length}/${sess.maxTurns} lượt đối đáp (trung bình ~${avgWords} từ/câu). Hãy dán Gemini API Key (miễn phí) ở khung cài đặt để AI phản hồi thật theo từng câu bạn nói và chấm điểm chi tiết điểm mạnh, điểm yếu & câu mẫu tự nhiên hơn.`,
    strengths: [
      `Hoàn thành trọn vẹn ${userMsgs.length} lượt giao tiếp không bỏ dở.`,
      userMsgs.some(m => m.viaMic) ? 'Đã chủ động dùng micro để luyện nói thành tiếng.' : 'Đã luyện phản xạ tự viết câu trả lời cho từng lượt.'
    ],
    weaknesses: [
      shortCount >= 2 ? `Có ${shortCount} lượt trả lời khá ngắn (≤ 2 từ), nên mở rộng thành câu hoàn chỉnh hơn.` : 'Chưa có đánh giá ngữ pháp & độ sát ngữ cảnh sâu vì chưa kết nối Gemini API Key.'
    ],
    improvements: [],
    nextTip: 'Nhập Gemini API Key (miễn phí từ Google AI Studio) ngay ở đầu mục Tình huống để bật đối thoại AI thật và nhận xét chi tiết sau mỗi bài.'
  };
}

async function runSituationTurnRequest(sess, userText, viaMic, turnNumber) {
  const reqId = ++scenarioRuntime.requestSeq;
  const [level, exchanges] = SITUATIONS[sess.index];
  const [openingCue, , openingCueVi] = exchanges[0];
  const maxTurns = sess.maxTurns || exchanges.length || 6;
  const isFinalTurn = turnNumber >= maxTurns;
  const hasKey = !!getSavedGeminiKey();

  if (!hasKey) {
    sess.offlineUsed = true;
    if (!isFinalTurn && exchanges[turnNumber]) {
      const [nextCue, nextReply, nextCueVi, nextReplyVi] = exchanges[turnNumber];
      sess.messages.push({
        role: 'partner',
        turn: turnNumber + 1,
        en: nextCue,
        vi: nextCueVi,
        hintEn: nextReply,
        hintVi: nextReplyVi
      });
      sess.turn = turnNumber;
      render();
      speakEnglish(nextCue, state.speechRate || ENGLISH_SPEECH_RATE);
    } else {
      sess.finished = true;
      sess.evaluation = buildOfflineSituationEvaluation(sess);
      render();
    }
    return;
  }

  scenarioRuntime.loading = true;
  scenarioRuntime.errorMsg = '';
  render();

  try {
    const res = await continueSituationTurn({
      level,
      openingCue,
      openingCueVi,
      history: sess.messages.slice(0, -1),
      userText,
      viaMic,
      turnNumber,
      maxTurns
    });
    if (reqId !== scenarioRuntime.requestSeq || ui.situation !== sess) return;

    const partnerEn = String(res?.partnerEn || '').trim() || (isFinalTurn ? 'Thanks for chatting! Have a great day.' : 'Got it! Could you tell me a bit more?');
    const partnerVi = String(res?.partnerVi || '').trim();
    const nextHintEn = isFinalTurn ? '' : String(res?.nextHintEn || '').trim();
    const nextHintVi = isFinalTurn ? '' : String(res?.nextHintVi || '').trim();

    sess.messages.push({
      role: 'partner',
      turn: isFinalTurn ? null : turnNumber + 1,
      en: partnerEn,
      vi: partnerVi,
      hintEn: nextHintEn,
      hintVi: nextHintVi
    });
    scenarioRuntime.loading = false;

    if (!isFinalTurn) {
      sess.turn = turnNumber;
      render();
      speakEnglish(partnerEn, state.speechRate || ENGLISH_SPEECH_RATE);
      document.getElementById('scenario-reply-input')?.focus({ preventScroll: true });
      return;
    }

    // Final turn finished -> trigger AI overall evaluation
    sess.finished = true;
    scenarioRuntime.evaluating = true;
    render();
    speakEnglish(partnerEn, state.speechRate || ENGLISH_SPEECH_RATE);

    try {
      const evalRes = await evaluateSituationConversation({
        level,
        openingCue,
        history: sess.messages
      });
      if (reqId !== scenarioRuntime.requestSeq || ui.situation !== sess) return;
      sess.evaluation = {
        overallScore: Math.max(1, Math.min(10, Number(evalRes?.overallScore) || 7)),
        scoreRelevance: Math.max(1, Math.min(10, Number(evalRes?.scoreRelevance) || 7)),
        scoreVocab: Math.max(1, Math.min(10, Number(evalRes?.scoreVocab) || 7)),
        scoreGrammar: Math.max(1, Math.min(10, Number(evalRes?.scoreGrammar) || 7)),
        summary: String(evalRes?.summary || '').trim(),
        strengths: Array.isArray(evalRes?.strengths) ? evalRes.strengths.filter(Boolean) : [],
        weaknesses: Array.isArray(evalRes?.weaknesses) ? evalRes.weaknesses.filter(Boolean) : [],
        improvements: Array.isArray(evalRes?.improvements) ? evalRes.improvements.filter(it => it && (it.said || it.better)) : [],
        nextTip: String(evalRes?.nextTip || '').trim()
      };
      playSound('correct', state.soundEnabled);
    } catch (evalErr) {
      if (reqId !== scenarioRuntime.requestSeq || ui.situation !== sess) return;
      scenarioRuntime.errorMsg = `Chưa tải được đánh giá tổng thể: ${evalErr?.message || 'Lỗi kết nối Gemini API.'}`;
    } finally {
      if (reqId === scenarioRuntime.requestSeq && ui.situation === sess) {
        scenarioRuntime.evaluating = false;
        render();
      }
    }
  } catch (err) {
    if (reqId !== scenarioRuntime.requestSeq || ui.situation !== sess) return;
    scenarioRuntime.loading = false;
    scenarioRuntime.errorMsg = err?.message || 'Không thể kết nối Gemini API để phản hồi.';
    playSound('wrong', state.soundEnabled);
    render();
  }
}

async function submitScenarioAnswer(rawText, viaMic = false) {
  const sess = ensureSituationSession();
  if (sess.finished || scenarioRuntime.loading || scenarioRuntime.evaluating) return;
  const clean = String(rawText || '').trim();
  if (!clean) {
    showToast('⚠️ Hãy nói hoặc nhập câu trả lời của bạn trước khi gửi nhé!');
    document.getElementById('scenario-reply-input')?.focus();
    return;
  }
  const turnNumber = sess.turn + 1;
  sess.messages.push({ role: 'user', turn: turnNumber, text: clean, viaMic: !!viaMic });
  sess.hintOpen = false;
  sess.draft = '';
  playSound('click', state.soundEnabled);
  await runSituationTurnRequest(sess, clean, !!viaMic, turnNumber);
}

function startScenarioVoiceRecording() {
  const sess = ensureSituationSession();
  if (sess.finished || scenarioRuntime.loading || scenarioRuntime.evaluating) return;
  scenarioRuntime.listening = true;
  scenarioRuntime.interimText = '';
  render();
  const applyVoiceDraftForReview = (rawText) => {
    const clean = String(rawText || '').trim();
    const curSess = ensureSituationSession();
    if (clean) {
      const prevDraft = String(curSess.draft || '').trim();
      curSess.draft = prevDraft ? `${prevDraft} ${clean}` : clean;
      scenarioRuntime.draftViaMic = true;
      playSound('click', state.soundEnabled);
    }
    scenarioRuntime.listening = false;
    scenarioRuntime.interimText = '';
    render();
    if (clean) {
      requestAnimationFrame(() => {
        const inp = document.getElementById('scenario-reply-input');
        if (inp) {
          inp.focus();
          try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
        }
      });
      showToast('🎤 Đã ghi xong — xem lại, chỉnh sửa rồi bấm Gửi ➤ nhé!');
    }
  };
  startVoiceCapture({
    lang: state.accent || 'en-US',
    onInterim: txt => {
      if (!scenarioRuntime.listening) return;
      scenarioRuntime.interimText = txt;
      const liveEl = document.getElementById('scenario-mic-live');
      if (liveEl) {
        liveEl.innerHTML = txt
          ? `“${escapeHtml(txt)}”`
          : '<span class="scenario-mic-hint">Hãy nói bằng tiếng Anh — bấm Dừng ghi âm để xem lại &amp; chỉnh sửa trước khi gửi...</span>';
      }
    },
    onResult: transcript => {
      applyVoiceDraftForReview(transcript || scenarioRuntime.interimText);
    },
    onError: msg => {
      const fallbackTxt = scenarioRuntime.interimText;
      if (fallbackTxt && fallbackTxt.trim()) {
        applyVoiceDraftForReview(fallbackTxt);
        return;
      }
      scenarioRuntime.listening = false;
      scenarioRuntime.interimText = '';
      showToast('⚠️ ' + msg);
      render();
    },
    onEnd: () => {
      if (scenarioRuntime.listening) {
        applyVoiceDraftForReview(scenarioRuntime.interimText);
      }
    }
  });
}

function renderScenarioEvaluation(ev) {
  if (!ev) return '';
  const scoreClass = n => (n >= 8 ? 'badge-green' : n >= 6 ? 'badge-amber' : 'badge-rose');
  return `
    <div class="scenario-eval-card">
      <div class="scenario-eval-head">
        <div>
          <h3>📊 Đánh giá tổng thể từ AI</h3>
          ${ev.summary ? `<p class="scenario-eval-summary">${escapeHtml(ev.summary)}</p>` : ''}
        </div>
        ${ev.overallScore ? `<div class="scenario-eval-score">${ev.overallScore}<span>/10</span></div>` : ''}
      </div>
      ${ev.overallScore ? `
        <div class="scenario-eval-badges">
          <span class="badge ${scoreClass(ev.scoreRelevance)}">Phản xạ &amp; Sát ngữ cảnh: ${ev.scoreRelevance}/10</span>
          <span class="badge ${scoreClass(ev.scoreVocab)}">Từ vựng &amp; Tự nhiên: ${ev.scoreVocab}/10</span>
          <span class="badge ${scoreClass(ev.scoreGrammar)}">Ngữ pháp: ${ev.scoreGrammar}/10</span>
        </div>` : ''}
      ${ev.strengths?.length ? `
        <div class="scenario-eval-block">
          <h4>✅ Điểm mạnh</h4>
          <ul>${ev.strengths.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </div>` : ''}
      ${ev.weaknesses?.length ? `
        <div class="scenario-eval-block">
          <h4>⚠️ Điểm yếu &amp; chỗ cần lưu ý</h4>
          <ul>${ev.weaknesses.map(w => `<li>${escapeHtml(w)}</li>`).join('')}</ul>
        </div>` : ''}
      ${ev.improvements?.length ? `
        <div class="scenario-eval-block">
          <h4>🎯 Cần cải thiện &amp; câu mẫu tự nhiên hơn</h4>
          <div class="scenario-improve-list">
            ${ev.improvements.map(item => `
              <div class="scenario-improve-item">
                ${item.said ? `<div class="scenario-improve-said"><span>Bạn đã nói:</span> <em lang="en">${escapeHtml(item.said)}</em></div>` : ''}
                ${item.better ? `
                  <div class="scenario-improve-better">
                    <div><span>Nên nói:</span> <strong lang="en">${escapeHtml(item.better)}</strong></div>
                    <button class="icon-btn" type="button" data-speak="${escapeHtml(item.better)}" aria-label="Nghe câu mẫu tự nhiên hơn"><i data-lucide="volume-2" width="16" height="16" aria-hidden="true"></i></button>
                  </div>` : ''}
                ${item.reason ? `<div class="scenario-improve-reason">💡 ${escapeHtml(item.reason)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>` : ''}
      ${ev.nextTip ? `<div class="scenario-eval-tip">🚀 <strong>Gợi ý luyện tiếp:</strong> ${escapeHtml(ev.nextTip)}</div>` : ''}
    </div>`;
}

function renderSituations() {
  const sess = ensureSituationSession();
  const activeFilter = sess.filter === 'Dễ' || sess.filter === 'Trung bình' ? sess.filter : 'all';
  const [level, exchanges] = SITUATIONS[sess.index];
  const maxTurns = sess.maxTurns || exchanges.length || 6;
  const currentTurnDisplay = Math.min(sess.turn + 1, maxTurns);
  const easyCount = SITUATIONS.filter(([lvl]) => lvl === 'Dễ').length;
  const medCount = SITUATIONS.length - easyCount;
  const micSupported = isSpeechRecSupported();
  const hasKey = !!getSavedGeminiKey();
  const lastPartner = [...sess.messages].reverse().find(m => m.role === 'partner');
  const lastMsg = sess.messages[sess.messages.length - 1];
  const needsRetryTurn = !sess.finished && !scenarioRuntime.loading && lastMsg?.role === 'user' && !!scenarioRuntime.errorMsg;

  const capyImg = scenarioRuntime.listening
    ? 'assets/capy-idle/06-deo-tai-nghe.webp?v=fix-218'
    : (scenarioRuntime.loading || scenarioRuntime.evaluating)
      ? 'assets/capy-idle/08-hoc-bai.webp?v=fix-218'
      : sess.finished
        ? 'assets/capy-idle/04-lap-lanh.webp?v=fix-218'
        : 'assets/capy-idle/09-laptop-va-ly.webp?v=fix-218';

  const capyStatusText = scenarioRuntime.listening
    ? '🎙️ Capy đang đeo tai nghe lắng nghe bạn...'
    : scenarioRuntime.loading
      ? '💭 Capy đang suy nghĩ câu đáp lại...'
      : scenarioRuntime.evaluating
        ? '✨ Capy đang chấm điểm & góp ý cả bài...'
        : sess.finished
          ? '🎉 Quá đỉnh! Hoàn thành xuất sắc!'
          : '💬 Tới lượt bạn phản xạ cùng Capy!';

  const capyMoodCls = scenarioRuntime.listening
    ? 'is-listening'
    : (scenarioRuntime.loading || scenarioRuntime.evaluating)
      ? 'is-thinking'
      : sess.finished
        ? 'is-done'
        : 'is-ready';

  return `
    <section class="card scenario-page capy-roleplay-studio capy-studio-v84" aria-labelledby="scenario-title">
      <div class="capy-rp-topbar">
        <div class="capy-rp-title-wrap">
          <span class="capy-rp-kicker">🎙️ LIVE VIDEO CALL · ĐỐI THOẠI CÙNG CAPY AI</span>
          <h1 id="scenario-title">Luyện phản xạ giao tiếp</h1>
        </div>
        <div class="scenario-header-actions">
          <button type="button" class="btn-3d btn-white btn-sm" id="scenario-key-toggle" title="Cấu hình Gemini API Key cho đối thoại AI thật">
            ${hasKey ? '🔑 AI Đã bật' : '🔑 Bật AI tương tác'}
          </button>
          <button type="button" class="btn-3d btn-indigo btn-sm" id="scenario-new"><i data-lucide="shuffle" width="16" height="16" aria-hidden="true"></i> Đổi tình huống</button>
        </div>
      </div>

      ${(!hasKey || scenarioRuntime.showKeyConfig) ? `
        <div class="scenario-key-box">
          <div class="scenario-key-copy">
            <strong>${hasKey ? '🔑 Gemini API Key đang hoạt động' : '✨ Nhập Gemini API Key (miễn phí) để Capy tương tác thật theo từng câu bạn nói & chấm điểm cuối bài'}</strong>
            <span>Key chỉ lưu riêng trên trình duyệt của bạn. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style="color:var(--indigo-text);font-weight:800;text-decoration:underline;">Lấy key miễn phí tại Google AI Studio ↗</a></span>
            ${!hasKey ? `
              <details class="scenario-key-guide">
                <summary>📖 Hướng dẫn lấy Gemini API Key miễn phí (30 giây) ▾</summary>
                <ol>
                  <li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio — API Keys</a> và đăng nhập Google.</li>
                  <li>Bấm <strong>Create API key</strong> → chọn project mặc định để tạo khóa (bắt đầu bằng <code>AIza...</code>).</li>
                  <li>Dán vào ô bên dưới rồi bấm <strong>Lưu &amp; Bật AI</strong>.</li>
                </ol>
              </details>` : ''}
          </div>
          <form id="scenario-key-form" class="scenario-key-form">
            <input id="scenario-key-input" class="input-field" type="password" placeholder="Dán Gemini API Key (AIza...) vào đây" value="${escapeHtml(getSavedGeminiKey() || '')}" autocomplete="off">
            <button type="submit" class="btn-3d btn-green btn-sm" ${scenarioRuntime.testingKey ? 'disabled' : ''}>${scenarioRuntime.testingKey ? 'Đang kiểm tra...' : 'Lưu & Bật AI'}</button>
            ${hasKey ? '<button type="button" class="btn-3d btn-white btn-sm" id="scenario-key-clear">Xóa Key</button>' : ''}
          </form>
          ${scenarioRuntime.keyStatus ? `<div class="scenario-key-status">${escapeHtml(scenarioRuntime.keyStatus)}</div>` : ''}
        </div>` : ''}

      <div class="capy-rp-stage capy-v84-stage">
        <aside class="capy-v84-callcard ${capyMoodCls}">
          <div class="capy-v84-beam" aria-hidden="true"></div>
          <div class="capy-v84-calltop">
            <span class="capy-v84-live-pill"><span class="capy-v84-live-dot"></span>LIVE · AI VOICE</span>
            <span class="capy-v84-lvl-pill ${level === 'Dễ' ? 'is-easy' : 'is-med'}">${level}</span>
          </div>

          <div class="capy-v84-hero-wrap">
            <div class="capy-v84-halo" aria-hidden="true"></div>
            <img src="${capyImg}" alt="Capy Coach đối thoại" class="capy-v84-hero-img" onerror="this.src='assets/capy-laptop-nobg.png'">
            <div class="capy-v84-pedestal" aria-hidden="true"></div>
          </div>

          <div class="capy-v84-eq ${scenarioRuntime.listening || scenarioRuntime.loading ? 'is-active' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>

          <div class="capy-v84-name">Capy Coach</div>
          <div class="capy-v84-status">${capyStatusText}</div>

          <div class="capy-v84-progress" aria-label="Tiến độ lượt hội thoại">
            ${Array.from({ length: maxTurns }).map((_, i) => `<span class="capy-v84-seg ${i < sess.turn ? 'is-done' : i === sess.turn && !sess.finished ? 'is-now' : ''}"></span>`).join('')}
            <span class="capy-v84-turn">${sess.finished ? `${maxTurns}/${maxTurns}` : `${currentTurnDisplay}/${maxTurns}`}</span>
          </div>

          <div class="scenario-filters capy-v84-filters" role="group" aria-label="Lọc độ khó tình huống">
            <button type="button" class="scenario-filter-btn ${activeFilter === 'all' ? 'active' : ''}" data-scenario-filter="all">Tất cả (${SITUATIONS.length})</button>
            <button type="button" class="scenario-filter-btn ${activeFilter === 'Dễ' ? 'active' : ''}" data-scenario-filter="Dễ">Dễ (${easyCount})</button>
            <button type="button" class="scenario-filter-btn ${activeFilter === 'Trung bình' ? 'active' : ''}" data-scenario-filter="Trung bình">Trung bình (${medCount})</button>
          </div>
        </aside>

        <div class="capy-rp-chat-col">
          <div class="scenario-conversation capy-rp-feed capy-v84-feed" data-scroll-preserve="capy-rp-feed">
            ${sess.messages.map((m, idx) => {
              if (m.role === 'partner') {
                return `
                  <div class="capy-msg-row is-partner">
                    <img src="assets/capy-idle/09-laptop-va-ly.webp" alt="" class="capy-msg-mini-avt" aria-hidden="true">
                    <div class="scenario-bubble capy-bubble-partner capy-v84-bubble-p">
                      <div class="capy-v84-bhead">
                        <span class="scenario-speaker">${m.turn ? `Capy · Lượt ${m.turn}` : 'Capy · Kết thúc'}</span>
                        <button class="capy-v84-play-btn" type="button" data-speak="${escapeHtml(m.en)}" aria-label="Nghe câu Capy ${idx + 1}">🔊 Nghe</button>
                      </div>
                      <div class="capy-v84-btext" lang="en">${escapeHtml(m.en)}</div>
                      ${m.vi ? `<details class="capy-vi-toggle"><summary>👀 Xem nghĩa tiếng Việt</summary><span>${escapeHtml(m.vi)}</span></details>` : ''}
                    </div>
                  </div>`;
              }
              return `
                <div class="capy-msg-row is-user">
                  <div class="scenario-bubble scenario-user-reply capy-bubble-user capy-v84-bubble-u">
                    <div class="capy-v84-bhead">
                      <span class="scenario-speaker">${m.viaMic ? '🎙️ Bạn nói' : '⌨️ Bạn nhập'} · Lượt ${m.turn}</span>
                      <button class="capy-v84-play-btn is-user" type="button" data-speak="${escapeHtml(m.text)}" aria-label="Nghe lại câu bạn trả lời lượt ${m.turn}">🔊</button>
                    </div>
                    <div class="capy-v84-btext" lang="en">${escapeHtml(m.text)}</div>
                  </div>
                </div>`;
            }).join('')}

            ${scenarioRuntime.loading ? `
              <div class="capy-msg-row is-partner">
                <img src="assets/capy-idle/08-hoc-bai.webp" alt="" class="capy-msg-mini-avt" aria-hidden="true">
                <div class="scenario-bubble scenario-loading-bubble capy-bubble-partner capy-v84-bubble-p" role="status">
                  <span class="scenario-speaker">Capy Coach</span>
                  <div class="capy-v84-typing"><span></span><span></span><span></span> Đang nghĩ câu đáp lại bạn...</div>
                </div>
              </div>` : ''}

            ${scenarioRuntime.evaluating ? `
              <div class="capy-msg-row is-partner">
                <img src="assets/capy-idle/04-lap-lanh.webp" alt="" class="capy-msg-mini-avt" aria-hidden="true">
                <div class="scenario-bubble scenario-loading-bubble capy-bubble-partner capy-v84-bubble-p" role="status">
                  <span class="scenario-speaker">✨ Capy AI Coach</span>
                  <div>⏳ Đang chấm điểm &amp; tổng kết toàn bộ ${maxTurns} lượt hội thoại...</div>
                </div>
              </div>` : ''}
          </div>

          ${sess.offlineUsed && !scenarioRuntime.errorMsg ? `
            <div class="hino-ai-fallback-bar">
              <span>⚠️ Đang chạy kịch bản dự phòng (chưa dùng não AI).</span>
              ${sess.finished
                ? '<button type="button" class="hino-ai-reactivate-btn" id="scenario-retry-eval">🧠 Chấm lại bằng não AI</button>'
                : '<button type="button" class="hino-ai-reactivate-btn" id="scenario-reactivate-ai">🧠 Kích hoạt lại não AI</button>'}
            </div>` : ''}
          ${scenarioRuntime.errorMsg ? `
            <div class="scenario-error-box hino-ai-fallback-bar">
              <span>⚠️ ${escapeHtml(scenarioRuntime.errorMsg)}</span>
              ${needsRetryTurn ? '<button type="button" class="hino-ai-reactivate-btn" id="scenario-retry-turn">🧠 Gọi lại não AI</button>' : ''}
              ${sess.finished ? '<button type="button" class="hino-ai-reactivate-btn" id="scenario-retry-eval">🧠 Chấm lại bằng não AI</button>' : ''}
            </div>` : ''}

          ${!sess.finished && !scenarioRuntime.loading && !needsRetryTurn ? `
            <div class="scenario-composer capy-rp-composer capy-v84-dock">
              ${sess.hintOpen && lastPartner?.hintEn ? `
                <div class="scenario-hint-box capy-v84-hint">
                  <div class="scenario-hint-head">💡 Gợi ý mở lời (nói theo ý bạn thoải mái nhé):</div>
                  <div class="scenario-line"><strong lang="en">${escapeHtml(lastPartner.hintEn)}</strong><button class="capy-v84-play-btn" type="button" data-speak="${escapeHtml(lastPartner.hintEn)}" aria-label="Nghe câu gợi ý">🔊 Nghe</button></div>
                  ${lastPartner.hintVi ? `<span class="scenario-hint-vi">${escapeHtml(lastPartner.hintVi)}</span>` : ''}
                </div>` : ''}
              ${scenarioRuntime.listening ? `
                <div class="scenario-mic-live-box" role="status" aria-live="polite">
                  <span class="scenario-mic-dot" aria-hidden="true"></span>
                  <div id="scenario-mic-live">${scenarioRuntime.interimText ? `“${escapeHtml(scenarioRuntime.interimText)}”` : '<span class="scenario-mic-hint">Hãy nói bằng tiếng Anh — bấm Dừng ghi âm để xem lại &amp; chỉnh sửa trước khi gửi...</span>'}</div>
                </div>` : ''}
              <form id="scenario-reply-form" class="scenario-input-row capy-v84-form">
                ${micSupported ? `
                  <button type="button" class="btn-3d ${scenarioRuntime.listening ? 'mic-btn-recording' : 'btn-green'} capy-v84-mic" id="scenario-mic-btn" aria-pressed="${scenarioRuntime.listening ? 'true' : 'false'}">
                    <i data-lucide="${scenarioRuntime.listening ? 'square' : 'mic'}" width="18" height="18" aria-hidden="true"></i>
                    ${scenarioRuntime.listening ? 'Dừng ghi âm' : 'Nói ngay'}
                  </button>` : ''}
                <input id="scenario-reply-input" class="input-field" type="text" placeholder="Nói hoặc gõ câu tiếng Anh trả lời Capy..." autocomplete="off" value="${escapeHtml(sess.draft || '')}" ${scenarioRuntime.listening ? 'disabled' : ''}>
                <button type="submit" class="btn-3d btn-indigo capy-v84-send" id="scenario-submit-btn" ${scenarioRuntime.listening ? 'disabled' : ''}>Gửi ➤</button>
              </form>
              ${lastPartner?.hintEn ? `
                <div class="scenario-hint-actions">
                  <button type="button" class="btn-3d btn-white btn-sm" id="scenario-hint-toggle">
                    ${sess.hintOpen ? '🙈 Ẩn gợi ý' : '💡 Bí từ? Xem câu gợi ý'}
                  </button>
                </div>` : ''}
            </div>` : ''}

          ${sess.finished && sess.evaluation ? renderScenarioEvaluation(sess.evaluation) : ''}

          ${sess.finished && !scenarioRuntime.evaluating ? `
            <div class="scenario-actions">
              <button type="button" class="btn-3d btn-green" id="scenario-another">🔄 Luyện tình huống khác</button>
              <button type="button" class="btn-3d btn-white" id="scenario-replay">🔁 Luyện lại tình huống này</button>
            </div>` : ''}
        </div>
      </div>
    </section>`;
}

function renderDailyPath() {
  if (ui.heroCapySrc === getCornerCapySrc()) ui.heroCapySrc = pickNextDistinctHeroCapy(ui.heroCapySrc);
  const curDay = getCurrentDayObj();
  const completedDays = new Set(state.completedDays);
  const rank = getRankInfo(state.xp);
  const allVocab = getAllVocab();
  const masteredVocab = allVocab.filter(v => getVocabStatus(v.id) === 'mastered').length;
  const dailyXp = state.dailyXp || 0;
  const finished = completedDays.size === DAILY_PLAN.length;
  const greeting = state.userName.trim() ? `Chào ${escapeHtml(state.userName.trim())}!` : 'Chào mừng bạn!';
  const filters = [
    { id: 'all', label: `Tất cả (${DAILY_PLAN.length})` },
    { id: 'curriculum', label: 'Giáo trình' },
    { id: 'comm', label: 'Giao tiếp' },
    { id: 'comm-review', label: 'Ôn giao tiếp' },
    { id: 'todo', label: 'Chưa học' }
  ];
  const chapterBounds = new Map();
  const chapters = new Map();
  for (const day of DAILY_PLAN) {
    if (!chapterBounds.has(day.chapter)) chapterBounds.set(day.chapter, { first: day, done: 0 });
    const bounds = chapterBounds.get(day.chapter);
    bounds.last = day;
    if (completedDays.has(day.id)) bounds.done += 1;
    const matches = ui.pathFilter === 'all' || ui.pathFilter === day.kind
      || (ui.pathFilter === 'todo' && !completedDays.has(day.id));
    if (!matches) continue;
    if (!chapters.has(day.chapter)) chapters.set(day.chapter, []);
    chapters.get(day.chapter).push(day);
  }
  const defaultOpenChapter = chapters.has(curDay.chapter) ? curDay.chapter : chapters.keys().next().value;

  return `
    <div class="hino-home">
      <div class="home-overview">
        <section class="home-hero hero-banner hero-flagship hero-bright-v53" id="bright-hero-stage" aria-labelledby="home-title">
          <div class="hero-bg-art" id="hero-bg-parallax" aria-hidden="true"></div>
          <div class="hero-bg-scrim" aria-hidden="true"></div>

          <div class="hero-bento-stage">
            <div class="hero-left-col">
              <div class="hero-masthead">
                <div class="mast-left">
                  <h1 id="home-title">Học tiếng Anh <span class="hero-title-accent">mỗi ngày.</span></h1>
                </div>
              </div>
              <div class="day-ticket">
                <div class="ticket-top">
                  <div class="day-num-badge">
                    <small>NGÀY</small>
                    <strong>${curDay.day}</strong>
                  </div>
                  <div class="ticket-copy">
                    <div class="ticket-kicker">
                      <span>NHIỆM VỤ HÔM NAY · DESTINATION B1</span>
                      <span class="ticket-pct">${Math.round((completedDays.size / Math.max(1, DAILY_PLAN.length)) * 100)}% · ${completedDays.size}/${DAILY_PLAN.length}</span>
                    </div>
                    <h2>${escapeHtml(curDay.title)}</h2>
                    <p>${escapeHtml(curDay.kind === 'curriculum' ? curDay.subtitle : curDay.pageRangeLabel)}</p>
                  </div>
                </div>

                <div class="seg-track" aria-hidden="true">
                  ${(() => {
                    const filled = Math.max(1, Math.min(12, Math.round((completedDays.size / Math.max(1, DAILY_PLAN.length)) * 12)));
                    return Array.from({ length: 12 }, (_, idx) => `<i class="${idx < filled ? 'is-on' : ''}"></i>`).join('');
                  })()}
                </div>

                <div class="ticket-actions">
                  <button class="btn-launch home-cta" type="button" data-open-day="${curDay.id}">
                    <span aria-hidden="true">▶</span> ${finished ? 'Ôn lại' : 'Bắt đầu'} Ngày ${curDay.day}
                  </button>
                  <button class="btn-drill hero-quick-btn" type="button" data-tab="exercises">
                    ⚡ Luyện bài tập
                  </button>
                </div>
              </div>
            </div>

            <div class="home-hero-art hero-mascot-open ${isUserAvatarSrc(ui.heroCapySrc) ? 'is-showing-user-avatar' : ''}">
              <div class="streak-strip is-v192-top" title="${finished ? 'Đã hoàn thành lộ trình B1!' : greeting}">
                <button type="button" class="streak-fire" data-open-streak-popover="1" data-streak-tier="${getStreakTier(state.streak || 0).id}" title="Bấm xem các dạng tiến hóa chuỗi Streak">${renderStreakFlameSvg(getStreakTier(state.streak || 0), 20)}<span>${state.streak || 0} ngày</span><span class="streak-caret" aria-hidden="true">▾</span></button>
                <div class="streak-days" aria-label="Nhịp học 7 ngày trong tuần">
                  ${(() => {
                    const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
                    const todayIdx = (new Date().getDay() + 6) % 7;
                    const sCount = Math.min(7, Math.max(0, state.streak || 0));
                    return labels.map((lb, i) => {
                      const cls = i === todayIdx
                        ? 'is-today'
                        : (i < todayIdx && (todayIdx - i) <= sCount ? 'is-done' : '');
                      return `<span class="sday ${cls}">${lb}</span>`;
                    }).join('');
                  })()}
                </div>
              </div>
              <button type="button" id="owl-mascot-btn" aria-label="Đổi tạo dáng HiNo Capybara">
                <span class="capy-stage-shell ${isUserAvatarSrc(ui.heroCapySrc) ? 'is-showing-user-avatar' : ''}" data-capy-placement="hero">
                  <img class="mascot-capy-photo hero-mascot-img ${isUserAvatarSrc(ui.heroCapySrc) ? 'is-user-avatar-mode' : ''}" id="hero-capy-parallax" src="${ui.heroCapySrc}" alt="HiNo Capybara">
                  ${renderCapyAccessories(getActiveVietnamTheme().id, ui.heroCapySrc, 'hero')}
                </span>
              </button>
              <span class="capy-xp-pill">⚡ +${dailyXp} / ${state.dailyGoal} XP</span>
            </div>
          </div>
        </section>

        <section class="card hino-world-map-card" aria-label="Bản đồ Thế giới 360 độ Destination B1">
          ${(() => {
            const chIds = Array.from(chapterBounds.keys()).sort((a, b) => a - b);
            const unlockedCh = Math.max(1, curDay.chapter || 1);
            const curChapBounds = chapterBounds.get(unlockedCh);
            const curChapRange = curChapBounds ? `Ngày ${curChapBounds.first.day}–${curChapBounds.last.day}` : `Ngày ${curDay.day}`;
            return `
              <div class="hino-wm-viewport" id="hino-world-map-viewport" data-unlocked-ch="${unlockedCh}" data-cur-day-id="${curDay.id}">
                <div class="hino-wm-topbar">
                  <div class="hino-wm-title-pill">
                    <strong>Bản đồ Thế giới 360° · Destination B1</strong>
                    <span id="hino-wm-sub">Đang ở Chặng ${unlockedCh}/${Math.max(12, chIds.length)} (${curChapRange}) · Kéo 360° khám phá</span>
                  </div>
                  <div class="hino-wm-controls">
                    <button type="button" id="hino-wm-zoom-in" class="hino-wm-ctrl-btn" title="Phóng to">+</button>
                    <button type="button" id="hino-wm-zoom-out" class="hino-wm-ctrl-btn" title="Thu nhỏ">−</button>
                    <button type="button" id="hino-wm-reset" class="hino-wm-ctrl-btn" title="Về chặng đang học">🎯</button>
                  </div>
                </div>
                <div class="hino-wm-stage" id="hino-world-map-stage">
                  <img src="assets/big-update/world-map-4realms.webp?v=fix-218" alt="Bản đồ vùng chưa khám phá" class="hino-wm-img is-gray" draggable="false" />
                  <svg class="hino-wm-color-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <radialGradient id="hinoFogBrush">
                        <stop offset="0%" stop-color="white" stop-opacity="1"/>
                        <stop offset="68%" stop-color="white" stop-opacity="0.98"/>
                        <stop offset="86%" stop-color="white" stop-opacity="0.45"/>
                        <stop offset="100%" stop-color="white" stop-opacity="0"/>
                      </radialGradient>
                      <mask id="hinoFogMask">
                        <rect width="1600" height="900" fill="black"/>
                        <g id="hino-wm-fog-circles"></g>
                      </mask>
                    </defs>
                    <image href="assets/big-update/world-map-4realms.webp?v=fix-218" width="1600" height="900" mask="url(#hinoFogMask)" preserveAspectRatio="none" />
                  </svg>
                  <svg class="hino-wm-trail-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="hinoTrailGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#34d399"/>
                        <stop offset="48%" stop-color="#fde047"/>
                        <stop offset="100%" stop-color="#f97316"/>
                      </linearGradient>
                    </defs>
                    <path id="hino-wm-trail-locked-bg" fill="none" stroke="rgba(15,23,42,0.34)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
                    <path id="hino-wm-trail-locked" fill="none" stroke="rgba(241,245,249,0.88)" stroke-width="5.5" stroke-dasharray="10 14" stroke-linecap="round" stroke-linejoin="round" />
                    <path id="hino-wm-trail-unlocked-glow" fill="none" stroke="rgba(250,204,21,0.44)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
                    <path id="hino-wm-trail-unlocked" fill="none" stroke="url(#hinoTrailGoldGrad)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
                    <path id="hino-wm-trail-unlocked-spark" class="hino-wm-trail-spark" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="3.5" stroke-dasharray="8 22" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <div id="hino-wm-nodes" class="hino-wm-nodes"></div>
                </div>
                <div class="hino-wm-bottombar">
                  <div class="hino-wm-legend">
                    <span><i class="dot-done"></i>Đã mở màu</span>
                    <span><i class="dot-cur"></i>Đang học</span>
                    <span><i class="dot-lock"></i>Chưa khám phá</span>
                  </div>
                  <span class="hino-wm-hint">✋ Kéo 360° · Cuộn để Zoom</span>
                </div>
              </div>
              <div class="hino-wm-actionbar">
                <div class="hino-wm-action-info">
                  <span class="hino-wm-star">★</span>
                  <div>
                    <strong id="hino-wm-detail-title">Chặng ${unlockedCh} · Ngày ${curDay.day}: ${escapeHtml(curDay.title)}</strong>
                    <small id="hino-wm-detail-desc">Hoàn thành chặng để tan sương mù mở khóa vùng đất tiếp theo!</small>
                  </div>
                </div>
                <button type="button" class="btn-launch home-cta hino-wm-go-btn" data-open-day="${curDay.id}">Vào học ngay →</button>
              </div>
            `;
          })()}
        </section>

        <section class="card home-progress" aria-labelledby="home-progress-title">
          <div class="home-honor-board is-featured" aria-label="Bảng vàng thành tích và mục tiêu danh hiệu">
            <i class="honor-wm" data-lucide="award" width="72" height="72" aria-hidden="true"></i>
            <div class="honor-head">
              <span class="honor-title">
                <img class="honor-title-3d-ico" src="assets/ranks/rank-trophy.webp?v=fix-218" alt="" aria-hidden="true" />
                BẢNG VÀNG DANH HIỆU
              </span>
              <div class="honor-head-right">
                <span class="honor-level-pill">Cấp ${rank.level}/${rank.totalLevels}</span>
                <button type="button" class="honor-roadmap-btn" id="toggle-honor-roadmap-btn" aria-expanded="${ui.honorRoadmapOpen ? 'true' : 'false'}" title="Xem trước toàn bộ 14 danh hiệu & mốc XP target">
                  <span>${ui.honorRoadmapOpen ? 'Thu gọn ▴' : '14 mốc ▾'}</span>
                </button>
              </div>
            </div>
            <div class="honor-crest-stage is-luxe-shields" aria-label="Huy hiệu danh hiệu hiện tại và mục tiêu kế tiếp">
              <div class="honor-crest is-current">
                <span class="honor-shield-wrap">${renderHonorShieldSvg(rank.level, false)}</span>
                <span class="honor-rank-kicker">ĐANG GIỮ</span>
                <strong class="honor-crest-name">${escapeHtml(rank.current.title)}</strong>
              </div>
              ${rank.next ? `
                <div class="honor-crest-bridge" aria-hidden="true">
                  <span class="honor-bridge-line"></span>
                  <span class="honor-bridge-arrow">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m13 17 5-5-5-5"/><path d="m6 17 5-5-5-5"/></svg>
                  </span>
                  <span class="honor-bridge-line"></span>
                </div>
                <div class="honor-crest is-target">
                  <span class="honor-shield-wrap">${renderHonorShieldSvg(rank.level + 1, true)}</span>
                  <span class="honor-rank-kicker is-next">MỤC TIÊU</span>
                  <strong class="honor-crest-name">${escapeHtml(rank.next.title)}</strong>
                </div>` : `
                <div class="honor-max-pill">ĐỈNH CAO TỐI THƯỢNG</div>`}
            </div>
            <div class="honor-bar-wrap">
              <div class="honor-bar"><i style="width:${rank.pct}%;"></i></div>
              <div class="honor-meta">
                <span>${rank.next ? `Còn <strong>${(rank.next.min - state.xp).toLocaleString('vi-VN')} XP</strong> thăng hạng` : 'Đã chinh phục toàn bộ 14 danh hiệu!'}</span>
                <span><strong>${state.xp.toLocaleString('vi-VN')}</strong>${rank.next ? ` / ${rank.next.min.toLocaleString('vi-VN')} XP` : ' XP'}</span>
              </div>
            </div>
            ${rank.upcoming ? `<div class="honor-upcoming"><span>Mốc kế tiếp: <strong>${rank.upcoming.icon} ${rank.upcoming.title}</strong> · ${rank.upcoming.min.toLocaleString('vi-VN')} XP</span></div>` : ''}
            <div class="honor-roadmap-panel is-floating-popover ${ui.honorRoadmapOpen ? 'is-open' : ''}" id="honor-roadmap-panel" role="dialog" aria-label="Lộ trình 14 danh hiệu" ${ui.honorRoadmapOpen ? '' : 'hidden'}>
              <div class="pop-head">
                <div>
                  <strong>Lộ trình 14 danh hiệu</strong>
                  <small>Destination B1 → Đỉnh cao IELTS 5.0 (24.000 XP)</small>
                </div>
                <button type="button" class="pop-close" id="close-honor-roadmap-btn" aria-label="Đóng bảng lộ trình">✕</button>
              </div>
              <div class="pop-list honor-roadmap-list">
                ${RANKS.map((r, idx) => {
                  const lv = idx + 1;
                  const isCurrent = idx === (rank.level - 1);
                  const isDone = idx < (rank.level - 1);
                  const isNextTarget = idx === rank.level;
                  const diffXp = Math.max(0, r.min - state.xp);
                  const rowCls = isCurrent ? 'is-current' : isDone ? 'is-done' : isNextTarget ? 'is-next' : 'is-locked';
                  const statusLabel = isDone
                    ? '✅ Đã đạt'
                    : isCurrent
                      ? '⭐ Đang giữ'
                      : `🎯 +${diffXp.toLocaleString('vi-VN')} XP`;
                  const iconSrc = RANK_3D_ASSETS[lv] || RANK_3D_ASSETS[1];
                  return `
                    <div class="pop-row ${rowCls}">
                      <span class="pop-ico"><img src="${iconSrc}" alt="LV.${lv}" loading="lazy" decoding="async" /></span>
                      <div class="pop-info">
                        <strong>LV.${lv} · ${escapeHtml(r.title)}</strong>
                        <span class="pop-status">${statusLabel}</span>
                      </div>
                      <span class="pop-xp">${r.min.toLocaleString('vi-VN')} XP</span>
                    </div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="home-panel-head home-panel-head-sub">
            <h2 id="home-progress-title">Tiến độ của bạn</h2>
          </div>
          <div class="home-goal">
            <div class="home-metric-text"><span>Mục tiêu hôm nay</span><strong>${dailyXp}<small> / ${state.dailyGoal} XP</small></strong></div>
            <progress value="${Math.min(dailyXp, state.dailyGoal)}" max="${state.dailyGoal}" aria-label="Mục tiêu XP hôm nay"></progress>
          </div>
          ${renderWeeklyProgressChart()}
          <details class="home-settings" ${ui.homeSettingsOpen ? 'open' : ''}>
            <summary><i data-lucide="sliders-horizontal" aria-hidden="true"></i> Tùy chỉnh &amp; Sao lưu <i data-lucide="chevron-down" aria-hidden="true"></i></summary>
            <div class="home-settings-fields">
              <span class="home-rank-next">${rank.next ? `Còn ${rank.next.min - state.xp} XP lên hạng ${rank.next.title}` : 'Đã đạt hạng tối đa'}<progress value="${rank.pct}" max="100" aria-label="Tiến độ lên hạng"></progress></span>
              <label for="dash-name-input">Tên hiển thị</label>
              <input id="dash-name-input" class="input-field" placeholder="Tên của bạn" value="${escapeHtml(state.userName)}">
              <label for="dash-goal-select">Mục tiêu XP mỗi ngày</label>
              <select id="dash-goal-select" class="select-field">
                ${[30, 60, 100].map(goal => `<option value="${goal}" ${state.dailyGoal === goal ? 'selected' : ''}>${goal} XP/ngày</option>`).join('')}
              </select>
              <div class="home-backup-row">
                <button type="button" class="btn-3d btn-white btn-sm" data-export-json="1" title="Tải file JSON sao lưu toàn bộ tiến độ học">💾 Xuất JSON</button>
                <button type="button" class="btn-3d btn-white btn-sm" data-import-json="1" title="Khôi phục tiến độ từ file JSON đã sao lưu">📥 Nhập JSON</button>
              </div>
            </div>
          </details>
        </section>
      </div>

      <div class="home-discover is-v189-balanced">
        <section class="card hino-v190-realm-deck" aria-label="Lộ trình 121 ngày và 4 Vùng Đất Chinh Phục">
          ${(() => {
            const totalDays = Math.max(1, DAILY_PLAN.length);
            const doneCount = completedDays.size;
            const pct = Math.round((doneCount / totalDays) * 100);
            const ringCirc = 157.1;
            const ringOffset = (ringCirc * (1 - Math.min(1, doneCount / totalDays))).toFixed(1);
            const fc = computePaceForecast(doneCount, totalDays, state.dailyHistory || {});
            const dotColor = { all: '#0f172a', curriculum: '#4f46e5', comm: '#0ea5e9', 'comm-review': '#10b981', todo: '#f59e0b' };
            const realms = [
              { id: 1, icon: '🌿', name: 'Thung Lũng A2+', sub: 'Chặng 1–3 · Nền tảng', chs: [1,2,3], tone: 'emerald' },
              { id: 2, icon: '🌸', name: 'Cao Nguyên B1', sub: 'Chặng 4–8 · Tăng tốc', chs: [4,5,6,7,8], tone: 'amber' },
              { id: 3, icon: '❄️', name: 'Đỉnh Tuyết B1+', sub: 'Chặng 9–12 · Bứt phá', chs: [9,10,11,12], tone: 'sky' },
              { id: 4, icon: '🏰', name: 'Thành Trì 5.0', sub: 'Về đích IELTS 5.0', chs: [12], tone: 'violet', isGoal: true }
            ];
            return `
              <div class="v190-rd-hero">
                <div class="v190-rd-hero-left">
                  <div class="v190-rd-ring">
                    <svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="25" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="5.5"/><circle cx="31" cy="31" r="25" fill="none" stroke="#34d399" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOffset}"/></svg>
                    <div class="v190-rd-ring-lbl"><strong>${pct}%</strong><span>${doneCount}/${totalDays}</span></div>
                  </div>
                  <div>
                    <span class="v190-rd-kicker">DESTINATION B1 · 4 VÙNG ĐẤT CHINH PHỤC</span>
                    <h3 id="home-path-title" class="v190-rd-title">Lộ trình ${totalDays} ngày · ${escapeHtml(fc.etaLabel)}</h3>
                  </div>
                </div>
                <button class="v190-rd-cta" type="button" id="jump-current-day-btn">🚀 Tiếp tục Ngày ${curDay.day} →</button>
              </div>

              <div class="v190-rd-filters" role="group" aria-label="Lọc lộ trình" data-scroll-preserve="path-filters">
                ${filters.map(({ id, label }) => `<button type="button" class="hino-v58-ftab ${ui.pathFilter === id ? 'active' : ''}" data-path-filter="${id}" aria-pressed="${ui.pathFilter === id}">${id !== 'all' ? `<i class="fdot" style="background:${dotColor[id] || '#64748b'}"></i>` : ''}${label}</button>`).join('')}
              </div>

              <div class="v190-rd-grid">
                ${realms.map(rm => {
                  let rDone = 0, rTot = 0;
                  rm.chs.forEach(c => {
                    const b = chapterBounds.get(c);
                    if (b) { rDone += (b.done || 0); rTot += (b.last.day - b.first.day + 1); }
                  });
                  const rPct = rTot ? Math.round((rDone / rTot) * 100) : 0;
                  return `
                    <div class="v190-biome-card is-${rm.tone}">
                      <div class="v190-biome-top">
                        <div class="v190-biome-title">
                          <span class="v190-biome-ico">${rm.icon}</span>
                          <div>
                            <strong>${rm.name}</strong>
                            <small>${rm.sub}</small>
                          </div>
                        </div>
                        <span class="v190-biome-pct">${rPct}%</span>
                      </div>
                      <div class="v190-biome-bar"><i style="width:${Math.max(rPct > 0 ? 8 : 0, rPct)}%;"></i></div>
                      <div class="v190-biome-pills">
                        ${rm.chs.map(c => {
                          const b = chapterBounds.get(c);
                          const cnt = b ? (b.last.day - b.first.day + 1) : 10;
                          const d = b ? (b.done || 0) : 0;
                          const stCls = d >= cnt && cnt > 0 ? 'is-done' : c === curDay.chapter ? 'is-cur' : '';
                          return `<button type="button" class="v190-ch-pill ${stCls}" data-jump-chapter="${c}" title="Chặng ${c} (${d}/${cnt} ngày)">${rm.isGoal ? '🏆 5.0' : 'C' + c}</button>`;
                        }).join('')}
                      </div>
                    </div>`;
                }).join('')}
              </div>
            `;
          })()}
        </section>
        ${renderDailyQuestsCard()}
      </div>

      <section class="home-path" aria-labelledby="home-path-title">
        <div class="home-chapters">
          ${Array.from(chapters, ([chapter, days]) => renderHomeChapter(chapter, days, curDay, completedDays, chapterBounds.get(chapter), defaultOpenChapter)).join('')
            || '<p class="card">Bạn đã hoàn thành tất cả các ngày trong lộ trình.</p>'}
        </div>
      </section>
    </div>
  `;
}

/* ============================================================================
   TAB 2: PAGE-BY-PAGE SMART BOOK STUDIO (ALL 256 PAGES — CASE 1, CASE 2, CASE 3)
   ============================================================================ */
function renderTabHeroBanner() {
  // Unified into the persistent color-morphing #hino-unified-header so switching tabs never jumps!
  return '';
}

function renderPdfStudy() {
  return renderPdfStudyView({
    ui, state, CURRICULUM, REFERENCE_APPENDIX, getBookPageMeta, getDayById,
    renderTabHeroBanner, escapeHtml, renderTheoryPagePanel, renderExercisePagePanel,
    renderNotesPanel, renderQuickCapturePanel
  });
}

function splitOutsideParens(str, splitChars) {
  const out = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    if (depth === 0 && splitChars.includes(ch)) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function splitSentencesOutsideParens(str) {
  const out = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    const next = str[i + 1] || '';
    const isSentenceEnd = depth === 0 && (
      ch === ';' ||
      ch === '·' ||
      (ch === '.' && (next === ' ' || next === ''))
    );
    if (isSentenceEnd) {
      if (ch === '.') cur += ch;
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function renderTheoryCardBody(title, body) {
  const cleanBody = String(body || '').trim();
  if (!cleanBody) return '';

  const isVocabListTitle = /vocabulary|phrasal|prepositional|pattern|word formation|collocation|từ vựng|cụm động từ|giới từ|cấu tạo từ/i.test(String(title || ''));
  const commaParts = splitOutsideParens(cleanBody.replace(/\.$/, ''), [',', ';']);
  const looksLikeVocabList = isVocabListTitle || (
    commaParts.length >= 3 &&
    commaParts.filter(p => /^[A-Za-z'/\-\s+]+(?:\([^)]+\))?$/.test(p)).length >= Math.ceil(commaParts.length * 0.6)
  );

  if (looksLikeVocabList && commaParts.length >= 2) {
    return `
      <div class="theory-row-list">
        ${commaParts.map(raw => {
          const item = raw.replace(/\.$/, '').trim();
          const m = item.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
          const term = m ? m[1].trim() : item;
          const meaning = m ? m[2].trim() : '';
          const speakText = term.replace(/\b(sb|sth)\b/gi, '').replace(/\+\s*V-ing|\+\s*to V/gi, '').trim();
          return `
            <div class="theory-item-row">
              <div class="theory-item-main">
                <span style="color:var(--indigo);font-weight:900;">•</span>
                <span class="theory-item-term en-text">${escapeHtml(term)}</span>
                ${meaning ? `<span class="theory-item-meaning">— ${escapeHtml(meaning)}</span>` : ''}
              </div>
              ${/[A-Za-z]{2,}/.test(speakText) ? `<button type="button" class="icon-btn" style="width:26px;height:26px;border-radius:8px;flex-shrink:0;" data-speak="${escapeHtml(speakText)}" title="Nghe phát âm">🔊</button>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  const lines = splitSentencesOutsideParens(cleanBody);
  if (lines.length >= 2) {
    return `
      <div class="theory-row-list">
        ${lines.map(line => `
          <div class="theory-bullet-row">
            <span style="color:var(--indigo);font-weight:900;flex-shrink:0;">▸</span>
            <span>${escapeHtml(line)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  return `<div style="font-size:13px;line-height:1.55;">${escapeHtml(cleanBody)}</div>`;
}

// CASE 1: THEORY PAGE — Vietnamese Grammar/Vocab Explanation + Practical Real-Life Examples + Quick 3Q Check
function renderTheoryPagePanel(unit, pageNum) {
  const lesson = INTERACTIVE_LESSONS[unit.id];
  const examples = THEORY_REAL_EXAMPLES[unit.id] || [];
  const nextExPage = pageNum + 1;

  return `
    <div class="stack-md" data-scroll-preserve="theory-panel" style="max-height:640px;overflow-y:auto;padding-right:6px;">
      <!-- Grammar / Vocab Explanation Cards -->
      ${lesson ? `
        <div class="stack-md" style="gap:10px;">
          <div style="font-weight:900;font-size:14px;color:var(--indigo-text);" class="capy-heading-row">${capyMini('study')} Giải thích trọng tâm bằng tiếng Việt</div>
          ${lesson.cards.map(c => `
            <div class="lesson-box tone-${c.tone}" style="padding:12px 14px;">
              <div style="font-weight:900;font-size:13.5px;margin-bottom:4px;">${escapeHtml(c.title)}</div>
              ${renderTheoryCardBody(c.title, c.body)}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Real-Life Practical Examples with Vietnamese Translation -->
      ${examples.length > 0 ? `
        <div class="stack-md" style="gap:10px;padding-top:6px;border-top:2px dashed var(--border);">
          <div style="font-weight:900;font-size:14px;color:var(--green-text);" class="capy-heading-row">${capyMini('camera')} Ví dụ thực tế dễ hình dung (${examples.length} tình huống)</div>
          ${examples.map(ex => `
            <div style="padding:12px 14px;border-radius:16px;background:var(--surface-subtle);border:2px solid var(--border);" class="stack-md">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="badge badge-sky">${escapeHtml(ex.situation)}</span>
                <button type="button" class="btn-3d btn-white btn-sm" style="padding:3px 9px;font-size:11px;" data-speak="${escapeHtml(ex.en)}">🔊 Nghe</button>
              </div>
              <div style="font-weight:800;font-size:14px;color:var(--text-primary);">"${escapeHtml(ex.en)}"</div>
              <div style="font-size:13px;color:var(--indigo-text);font-weight:700;">→ ${escapeHtml(ex.vi)}</div>
              <div style="font-size:12px;color:var(--text-secondary);">💡 ${escapeHtml(ex.note)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- 3-Question Quick Check -->
      ${lesson?.quiz ? `
        <div class="stack-md" style="gap:10px;padding-top:6px;border-top:2px dashed var(--border);">
          <div style="font-weight:900;font-size:14px;">⚡ Hiểu bài chưa? Kiểm tra nhanh 3 câu (+10 XP/câu)</div>
          ${lesson.quiz.map((qObj, qi) => {
            const key = `${lesson.id}-${qi}`;
            const picked = ui.lessonQuizAnswers[key];
            const hasPicked = picked !== undefined;
            const isOk = picked === qObj.answer;
            return `
              <div style="padding:12px 14px;border-radius:14px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                <div style="font-weight:800;font-size:13px;margin-bottom:8px;">${escapeHtml(qObj.q)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${qObj.options.map((opt, oi) => {
                    let cls = 'btn-white';
                    if (hasPicked) {
                      if (oi === qObj.answer) cls = 'btn-green';
                      else if (oi === picked) cls = 'btn-rose';
                    }
                    return `<button type="button" class="btn-3d ${cls} btn-sm" data-lesson-quiz="${lesson.id}" data-qi="${qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${hasPicked ? `<div style="margin-top:6px;font-size:12px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">${isOk ? '✓ Đúng! ' : '✗ Chưa đúng! '}${escapeHtml(qObj.explain)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <div style="padding-top:8px;border-top:2px solid var(--border);display:flex;justify-content:flex-end;">
        <button type="button" class="btn-3d btn-green btn-sm" data-goto-page="${nextExPage}">
          Sang trang bài tập (Tr. ${nextExPage}) →
        </button>
      </div>
    </div>
  `;
}

// CASE 2: EXERCISE PAGE — Answer-Input-Only Grid matching ONLY exercises on pageNum, Grade & Auto-Correct!
function renderExercisePagePanel(unit, pageNum) {
  const bk = BOOK_KEYS[unit.id];
  const partsOnPage = bk ? bk.parts.filter(p => p.page === pageNum) : [];
  const draft = (state.bookDrafts || {})[unit.id] || {};
  const grade = ui.pageGraded[pageNum] || null;
  const savedBest = (state.pageScores || {})[pageNum] || null;

  const totalOnPage = partsOnPage.reduce((s, p) => s + p.items.length, 0);
  const filledOnPage = partsOnPage.reduce((s, p) => s + p.items.filter(it => (draft[`${p.letter}:${it.q}`] || '').trim()).length, 0);

  return `
    <div class="stack-md">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <div style="font-size:12.5px;color:var(--text-secondary);font-weight:700;">
          Đối chiếu đề bài bên trang sách <strong>Tr. ${pageNum}</strong> và gõ đáp án vào ô tương ứng (nhấn <kbd style="padding:1px 5px;border:1px solid var(--border-strong);border-radius:5px;">Enter</kbd> sang ô tiếp).
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <span class="badge badge-indigo" id="page-filled-badge">Đã điền ${filledOnPage}/${totalOnPage}</span>
          ${savedBest ? `<span class="badge ${savedBest.pct >= 80 ? 'badge-green' : 'badge-amber'}">🏆 ${savedBest.score}/${savedBest.total} (${savedBest.pct}%)</span>` : ''}
        </div>
      </div>

      ${grade ? `
        <div class="animate-pop" style="padding:12px 14px;border-radius:16px;background:${grade.pct >= 80 ? 'var(--green-soft)' : 'var(--amber-soft)'};border:2px solid ${grade.pct >= 80 ? 'var(--green)' : 'var(--amber)'};font-weight:900;font-size:13.5px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
          <span>📊 Trang ${pageNum}: ${grade.score} / ${grade.total} câu đúng (${grade.pct}%) ${grade.pct >= 80 ? '— Tuyệt vời! (+20 XP) 🎉' : '— Xem phần sửa lỗi màu đỏ bên dưới!'}</span>
        </div>
      ` : ''}

      <div class="stack-md" data-scroll-preserve="exercise-panel" style="max-height:68vh;min-height:460px;overflow-y:auto;padding-right:6px;">
        ${partsOnPage.map(part => {
          const isLongPart = part.items.some(it => String(it.answer || '').length >= 24);
          return `
          <div class="stack-md" style="gap:8px;">
            <div class="wb-part-header">
              <span>${escapeHtml(part.title)}</span>
              <span class="badge badge-slate" style="font-size:11px;">${part.items.length} ô</span>
            </div>

            <div class="ans-only-grid ${isLongPart ? 'is-long-ans' : ''}">
              ${part.items.map(it => {
                const key = `${part.letter}:${it.q}`;
                const val = draft[key] || '';
                const res = grade ? grade.details[key] : null;
                return `
                  <div class="ans-cell ${res ? (res.ok ? 'correct' : 'wrong') : ''}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                      <span class="badge ${res ? (res.ok ? 'badge-green' : 'badge-rose') : 'badge-indigo'}">${escapeHtml(part.letter)}${escapeHtml(it.q)}</span>
                    </div>
                    <textarea rows="1" class="input-field wb-field bk-field bk-auto-grow en-text"
                      data-bk-unit="${unit.id}" data-bk-key="${key}" data-bk-page="${pageNum}"
                      placeholder="Câu ${escapeHtml(it.q)}..." autocomplete="off">${escapeHtml(val)}</textarea>
                    ${res ? (res.ok
                      ? `<div style="font-size:11.5px;font-weight:900;color:var(--green-text);">✓ Đúng!</div>`
                      : `<div style="font-size:11.5px;font-weight:900;color:var(--rose-text);line-height:1.35;">✗ Sửa: <span class="en-text" style="text-decoration:underline;">${escapeHtml(it.answer)}</span></div>`
                    ) : ''}
                    ${res?.iCaseWarn ? `<div class="i-case-warn">⚠️ Chữ "I" (tôi) tiếng Anh luôn viết HOA (khác "i" ngắn tiếng Việt)!</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        }).join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:2px solid var(--border);">
        <button type="button" class="btn-3d btn-green btn-sm" data-grade-page="${pageNum}" data-grade-unit="${unit.id}">
          ✓ Chấm đáp án trang Tr. ${pageNum} (${totalOnPage} câu)
        </button>
        <button type="button" class="btn-3d btn-white btn-sm" data-reset-page="${pageNum}" data-reset-unit="${unit.id}">🔄 Làm lại trang này</button>
        ${pageNum < 256 ? `<button type="button" class="btn-3d btn-indigo btn-sm" style="margin-left:auto;" data-goto-page="${pageNum + 1}">Trang sau (Tr. ${pageNum + 1}) →</button>` : ''}
      </div>
    </div>
  `;
}

function renderNotesPanel(unit) {
  const note = state.unitNotes[unit.id] || '';
  return `
    <div class="stack-md">
      <div style="font-weight:800;font-size:13.5px;">Ghi chú cần nhớ cho ${escapeHtml(unit.code)}:</div>
      <textarea id="unit-note-textarea" data-note-unit="${unit.id}" class="textarea-field" placeholder="Ghi công thức, mẫu câu hay quên của ${escapeHtml(unit.code)}...">${escapeHtml(note)}</textarea>
      <div style="font-size:12px;color:var(--green-text);font-weight:700;">✓ Tự động lưu ngay khi gõ</div>
    </div>
  `;
}

function renderQuickCapturePanel(unit, sourceLabel = '') {
  const label = sourceLabel || unit?.code || `Tr. ${ui.currentPage}`;
  return `
    <form id="pdf-capture-form" data-cap-source="${escapeHtml(label)}" class="stack-md">
      <div style="font-size:13px;color:var(--text-secondary);">Gặp từ mới trong <strong>${escapeHtml(label)}</strong>? Gõ từ tiếng Anh để AI tự điền đủ 5 mục & bắt ngay vào Kho Từ Vựng:</div>
      <div style="display:grid;grid-template-columns:1fr 125px;gap:8px;">
        <input id="cap-word" class="input-field en-text" required placeholder="Từ / cụm từ tiếng Anh *">
        <select id="cap-pos" class="select-field" style="width:100%;" title="Loại từ">
          <option value="v">v (động từ)</option>
          <option value="n">n (danh từ)</option>
          <option value="adj">adj (tính từ)</option>
          <option value="adv">adv (trạng từ)</option>
          <option value="phr v">phr v</option>
          <option value="phr">phr (cụm)</option>
          <option value="prep">prep</option>
          <option value="conj">conj</option>
          <option value="idiom">idiom</option>
        </select>
      </div>
      <div id="cap-pos-chips" class="pos-suggest-chips hidden"></div>
      <div style="display:grid;grid-template-columns:1fr 140px;gap:8px;">
        <input id="cap-meaning" class="input-field" required placeholder="Nghĩa tiếng Việt (AI tự điền)">
        <input id="cap-ipa" class="input-field" placeholder="IPA (AI tự điền)">
      </div>
      <input id="cap-example" class="input-field en-text" placeholder="Câu ví dụ tiếng Anh (AI tự điền trong 1–3s...)">
      <input id="cap-example-vi" class="input-field" style="font-size:12.5px;" placeholder="→ Dịch nghĩa câu ví dụ (AI tự điền)">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
          <label style="font-size:11.5px;font-weight:800;color:var(--text-secondary);">Mẹo nhớ / Giới từ đi kèm (tùy chọn)</label>
          <div style="display:flex;align-items:center;gap:6px;">
            <span id="cap-tip-ai-status" style="font-size:11px;font-weight:800;color:var(--indigo-text);"></span>
            <button type="button" id="cap-tip-regen-btn" class="btn-3d btn-white btn-sm" style="padding:2px 7px;font-size:10.5px;">✨ AI gợi ý</button>
          </div>
        </div>
        <input id="cap-tip" class="input-field" style="width:100%;" placeholder="Nhập từ ở trên, AI sẽ tự điền Loại từ, IPA, Ví dụ & Mẹo trong 1–3s...">
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" id="cap-clear-btn" class="btn-3d btn-white btn-sm" title="Hủy / Xóa từ đang nhập">✕ Thoát</button>
        <button type="submit" id="pdf-capture-submit-btn" class="btn-3d btn-green" style="flex:1;">+ Lưu vào Kho Từ Vựng (+10 XP)</button>
      </div>
    </form>
  `;
}

/* ============================================================================
   TAB 3: TIẾNG ANH GIAO TIẾP HẰNG NGÀY & VĂN PHÒNG CƠ BẢN (48 CHỦ ĐỀ + AI COACH)
   ============================================================================ */
function getAiSession(commId) {
  if (!ui.aiSessions[commId]) {
    ui.aiSessions[commId] = {
      started: false,
      draftText: '',
      turnIdx: 0,
      maxTurns: 4,
      messages: [],
      listening: false,
      interimText: '',
      pendingVoice: null, // { text, confidence } waiting for user confirmation before sending
      evaluating: false,
      finished: false,
      sessionSummary: '',
      errorMsg: '',
      showKeyConfig: false,
      testingKey: false
    };
  }
  return ui.aiSessions[commId];
}

function renderCommReviewDetail(dayObj) {
  const lessons = (dayObj.reviewCommIds || [])
    .map(cid => ALL_COMM_LESSONS.find(c => c.id === cid))
    .filter(Boolean);
  const isDone = state.completedDays.includes(dayObj.id);

  // Pull 2 core patterns & 2 reflex quiz questions from each reviewed topic
  const reviewPatterns = lessons.flatMap(l =>
    (l.patterns || []).slice(0, 2).map(p => ({ ...p, topicTitle: l.title, topicIcon: l.icon }))
  );
  const reviewQuizzes = lessons.flatMap(l =>
    (l.quiz || []).slice(0, 2).map((q, qi) => ({ ...q, lessonId: l.id, qi, topicTitle: l.title }))
  );

  return `
    <div class="stack-lg fade-in">
      <section class="card card-compact">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-3d btn-white btn-sm" data-tab="path">← Về Lộ trình ngày</button>
            <span class="badge badge-indigo">📅 Ngày ${dayObj.day} · 🔁 Ôn tập định kỳ</span>
          </div>
          <button type="button" class="btn-3d ${isDone ? 'btn-white' : 'btn-green'} btn-sm" data-complete-day="${dayObj.id}">
            ${isDone ? `✓ Đã xong Ngày ${dayObj.day}` : `✓ Hoàn thành Ôn tập (+35 XP)`}
          </button>
        </div>
      </section>

      <section class="card stack-md">
        <div>
          <div style="font-size:32px;margin-bottom:4px;">🔁</div>
          <h2 style="margin:0;font-size:24px;font-weight:900;">${escapeHtml(dayObj.title)} — Tổng ôn ${lessons.length} chủ đề giao tiếp</h2>
          <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">Ôn lại mẫu câu phản xạ, luyện Shadowing giọng Nam Anh-Mỹ và thử sức trắc nghiệm tổng hợp để nhớ sâu không bao giờ quên!</p>
        </div>

        <!-- Reviewed Topics Quick Jump -->
        <div class="stack-md">
          <h3 style="margin:0;font-size:15.5px;font-weight:900;color:var(--indigo-text);">📌 ${lessons.length} chủ đề trong đợt ôn này (bấm để mở lại & nói với AI):</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">
            ${lessons.map(l => `
              <button type="button" class="comm-card" style="text-align:left;cursor:pointer;" data-open-comm="${l.id}">
                <div style="font-size:20px;">${l.icon}</div>
                <div style="font-weight:900;font-size:14px;color:var(--text-primary);">${escapeHtml(l.title)}</div>
                <div style="font-size:12px;color:var(--indigo-text);font-weight:800;">Mở bài & luyện nói AI →</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- 1. Combined Patterns & Shadowing -->
        <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
          <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--green-text);">1️⃣ Ôn nhanh ${reviewPatterns.length} mẫu câu phản xạ + Shadowing</h3>
          <div class="stack-md" style="gap:8px;">
            ${reviewPatterns.map(p => `
              <div style="padding:11px 14px;border-radius:14px;background:var(--surface-subtle);border:2px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <div style="min-width:0;flex:1;">
                  <span class="badge badge-slate" style="font-size:10.5px;margin-bottom:3px;">${p.topicIcon} ${escapeHtml(p.topicTitle)}</span>
                  <div class="en-text" style="font-weight:900;font-size:14.5px;color:var(--text-primary);">"${escapeHtml(p.en)}"</div>
                  <div style="font-size:13px;color:var(--text-secondary);font-weight:600;">→ ${escapeHtml(p.vi)}</div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" class="btn-3d btn-sky btn-sm" style="padding:5px 10px;" data-speak="${escapeHtml(p.en)}">🔊 Nghe</button>
                  <button type="button" class="btn-3d btn-amber btn-sm" style="padding:5px 10px;" data-shadow="${escapeHtml(p.en)}">🔁 Shadow</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2. Combined Situational Reflex Quiz -->
        <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
          <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--amber-text);">2️⃣ Kiểm tra phản xạ tổng hợp (${reviewQuizzes.length} tình huống)</h3>
          ${reviewQuizzes.map((qObj, idx) => {
            const key = `${qObj.lessonId}-${qObj.qi}`;
            const picked = ui.commQuizAnswers[key];
            const hasPicked = picked !== undefined;
            const isOk = picked === qObj.answer;
            return `
              <div style="padding:12px 14px;border-radius:14px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                <div style="font-size:11.5px;font-weight:800;color:var(--indigo-text);margin-bottom:3px;">Câu ${idx + 1} · ${escapeHtml(qObj.topicTitle)}</div>
                <div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">${escapeHtml(qObj.q)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${qObj.options.map((opt, oi) => {
                    let cls = 'btn-white';
                    if (hasPicked) {
                      if (oi === qObj.answer) cls = 'btn-green';
                      else if (oi === picked) cls = 'btn-rose';
                    }
                    return `<button type="button" class="btn-3d ${cls} btn-sm" data-comm-quiz="${qObj.lessonId}" data-qi="${qObj.qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${hasPicked ? `<div style="margin-top:8px;font-size:12.5px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">${isOk ? '✓ Chuẩn xác! ' : '✗ Chưa đúng! '}${escapeHtml(qObj.explain)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;
}

// V104: Luxury Duotone Vector Icons + Faceted Crystal Diamond Watermarks for Giao tiếp (48)
function getCommCrystalWatermarkSvg(isOffice, isDone) {
  if (isDone) {
    return `<svg class="comm-v104-crystal-wm" width="96" height="86" viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <polygon points="62,6 106,34 86,92 38,92 18,34" fill="url(#crDoneA)" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
      <polygon points="62,6 84,34 62,56 40,34" fill="rgba(255,255,255,0.45)"/>
      <polygon points="62,56 106,34 86,92" fill="rgba(16,185,129,0.16)"/>
      <polygon points="62,56 18,34 38,92" fill="rgba(255,255,255,0.22)"/>
      <path d="M98 14L101 20L107 23L101 26L98 32L95 26L89 23L95 20Z" fill="rgba(255,255,255,0.88)"/>
      <defs><linearGradient id="crDoneA" x1="18" y1="6" x2="106" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity="0.72"/><stop offset="0.5" stop-color="#a7f3d0" stop-opacity="0.38"/><stop offset="1" stop-color="#99f6e4" stop-opacity="0.18"/></linearGradient></defs>
    </svg>`;
  }
  if (isOffice) {
    return `<svg class="comm-v104-crystal-wm" width="96" height="86" viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <polygon points="60,8 108,38 60,94 12,38" fill="url(#crOffA)" stroke="rgba(255,255,255,0.78)" stroke-width="1.2"/>
      <polygon points="60,8 84,38 60,52 36,38" fill="rgba(255,255,255,0.48)"/>
      <polygon points="60,52 108,38 60,94" fill="rgba(99,102,241,0.15)"/>
      <polygon points="60,52 12,38 60,94" fill="rgba(255,255,255,0.20)"/>
      <path d="M100 12L102.5 17.5L108 20L102.5 22.5L100 28L97.5 22.5L92 20L97.5 17.5Z" fill="rgba(255,255,255,0.9)"/>
      <defs><linearGradient id="crOffA" x1="12" y1="8" x2="108" y2="94" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity="0.75"/><stop offset="0.5" stop-color="#c7d2fe" stop-opacity="0.40"/><stop offset="1" stop-color="#bae6fd" stop-opacity="0.18"/></linearGradient></defs>
    </svg>`;
  }
  return `<svg class="comm-v104-crystal-wm" width="96" height="86" viewBox="0 0 120 100" fill="none" aria-hidden="true">
    <polygon points="36,10 84,10 108,38 60,92 12,38" fill="url(#crDayA)" stroke="rgba(255,255,255,0.78)" stroke-width="1.2"/>
    <polygon points="36,10 84,10 74,38 46,38" fill="rgba(255,255,255,0.46)"/>
    <polygon points="46,38 74,38 60,92" fill="rgba(244,114,182,0.14)"/>
    <polygon points="12,38 46,38 60,92" fill="rgba(255,255,255,0.24)"/>
    <path d="M102 12L104.5 17.5L110 20L104.5 22.5L102 28L99.5 22.5L94 20L99.5 17.5Z" fill="rgba(255,255,255,0.9)"/>
    <defs><linearGradient id="crDayA" x1="12" y1="10" x2="108" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity="0.76"/><stop offset="0.5" stop-color="#fbcfe8" stop-opacity="0.42"/><stop offset="1" stop-color="#fed7aa" stop-opacity="0.20"/></linearGradient></defs>
  </svg>`;
}

function getCommLuxuryIconSvg(c) {
  const txt = `${c.title || ''} ${c.subtitle || ''} ${c.icon || ''}`.toLowerCase();
  const uid = String(c.id || Math.random()).replace(/[^a-z0-9]/gi, '').slice(0, 10);
  const wrap = (inner) => `<svg class="comm-v109-3d-ico" width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  // 1. Email / Thư tín — Sapphire 3D Envelope + Gold Seal
  if (/email|thư|mail|✉️|📧/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="emA${uid}" x1="4" y1="8" x2="36" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#60a5fa"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
        <linearGradient id="emB${uid}" x1="20" y1="8" x2="20" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="#dbeafe"/><stop offset="1" stop-color="#93c5fd"/></linearGradient>
        <linearGradient id="emG${uid}" x1="16" y1="18" x2="24" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <rect x="4" y="8" width="32" height="24" rx="6" fill="url(#emA${uid})"/>
      <path d="M5.5 10.5L20 21.5L34.5 10.5C33.5 8.9 31.8 8 30 8H10C8.2 8 6.5 8.9 5.5 10.5Z" fill="url(#emB${uid})"/>
      <path d="M4 26L14.5 17.5M36 26L25.5 17.5" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="20" cy="21" r="4.2" fill="url(#emG${uid})" stroke="#ffffff" stroke-width="1.4"/>
      <path d="M18.3 21l1.2 1.2 2.4-2.4" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    `);
  }

  // 2. Lịch họp / Hẹn lịch — Ruby-Coral & Pearl 3D Calendar + Emerald Check
  if (/lịch|hẹn|📅|🗓️/.test(txt) && !/phát biểu|mở đầu cuộc họp/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="caT${uid}" x1="5" y1="6" x2="35" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#e11d48"/></linearGradient>
        <linearGradient id="caB${uid}" x1="5" y1="14" x2="35" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#e2e8f0"/></linearGradient>
        <linearGradient id="caC${uid}" x1="23" y1="22" x2="36" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
      </defs>
      <rect x="5" y="8" width="30" height="27" rx="6.5" fill="url(#caB${uid})" stroke="#cbd5e1" stroke-width="1"/>
      <path d="M5 14.5C5 10.9 7.9 8 11.5 8H28.5C32.1 8 35 10.9 35 14.5V16.5H5V14.5Z" fill="url(#caT${uid})"/>
      <rect x="11.5" y="4.5" width="3.5" height="7" rx="1.75" fill="#9f1239"/>
      <rect x="25" y="4.5" width="3.5" height="7" rx="1.75" fill="#9f1239"/>
      <rect x="10" y="20.5" width="5" height="4" rx="1.2" fill="#94a3b8"/>
      <rect x="17.5" y="20.5" width="5" height="4" rx="1.2" fill="#94a3b8"/>
      <rect x="10" y="26.5" width="5" height="4" rx="1.2" fill="#cbd5e1"/>
      <circle cx="29.5" cy="28.5" r="6.5" fill="url(#caC${uid})" stroke="#ffffff" stroke-width="1.6"/>
      <path d="M26.8 28.5l1.9 1.9 3.6-3.8" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
    `);
  }

  // 3. Cà phê / Nhà hàng / Đặt món — Warm Caramel & Gold 3D Coffee Cup
  if (/cà phê|nhà hàng|đồ uống|đặt món|ăn|☕|🍽️/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="cfA${uid}" x1="7" y1="14" x2="29" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="0.55" stop-color="#d97706"/><stop offset="1" stop-color="#92400e"/></linearGradient>
        <linearGradient id="cfS${uid}" x1="5" y1="31" x2="35" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <path d="M13 10.5c0-1.6 1.6-2.4 1.6-4M19 10.5c0-1.6 1.6-2.4 1.6-4M25 10.5c0-1.6 1.6-2.4 1.6-4" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      <path d="M28 16.5h3.2a4 4 0 0 1 0 8H28" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
      <path d="M7 14.5h22v8.5c0 5-4 9-9 9h-4c-5 0-9-4-9-9v-8.5z" fill="url(#cfA${uid})"/>
      <ellipse cx="18" cy="15" rx="10" ry="2.2" fill="#fef3c7" fill-opacity="0.7"/>
      <rect x="6" y="32.5" width="24" height="3.2" rx="1.6" fill="url(#cfS${uid})"/>
    `);
  }

  // 4. Hỏi đường / Chỉ đường / Địa điểm — Emerald & Gold 3D Luxury Compass
  if (/đường|chỉ đường|địa điểm|bản đồ|🗺️|🧭/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="mpA${uid}" x1="5" y1="5" x2="35" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="0.55" stop-color="#0d9488"/><stop offset="1" stop-color="#0f766e"/></linearGradient>
        <linearGradient id="mpN${uid}" x1="20" y1="10" x2="26" y2="20" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#e11d48"/></linearGradient>
      </defs>
      <circle cx="20" cy="20" r="15.5" fill="url(#mpA${uid})"/>
      <circle cx="20" cy="20" r="12" fill="rgba(255,255,255,0.20)" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
      <polygon points="26.5,13.5 22.2,22.2 17.8,17.8" fill="url(#mpN${uid})"/>
      <polygon points="13.5,26.5 17.8,17.8 22.2,22.2" fill="#ffffff"/>
      <circle cx="20" cy="20" r="2.3" fill="#fde047" stroke="#0f766e" stroke-width="1"/>
    `);
  }

  // 5. Mua sắm / Giá / Siêu thị — Rose-Gold & Coral 3D Luxury Shopping Tote
  if (/mua sắm|giá|trả giá|siêu thị|🛍️|🛒/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="shA${uid}" x1="7" y1="12" x2="33" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#f472b6"/><stop offset="0.55" stop-color="#ec4899"/><stop offset="1" stop-color="#be185d"/></linearGradient>
        <linearGradient id="shH${uid}" x1="14" y1="5" x2="26" y2="14" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <path d="M14 14V10a6 6 0 0 1 12 0v4" stroke="url(#shH${uid})" stroke-width="3" stroke-linecap="round"/>
      <path d="M8.5 13h23l2 18.5a4 4 0 0 1-4 4.5h-19a4 4 0 0 1-4-4.5l2-18.5z" fill="url(#shA${uid})"/>
      <path d="M10 15.5h20" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="15" cy="19.5" r="1.6" fill="#ffffff"/>
      <circle cx="25" cy="19.5" r="1.6" fill="#ffffff"/>
      <path d="M15 19.5a5 5 0 0 0 10 0" stroke="rgba(255,255,255,0.85)" stroke-width="1.7" stroke-linecap="round"/>
    `);
  }

  // 6. Phát biểu / Cuộc họp / Thuyết trình / Phỏng vấn — Royal Violet & Silver 3D Studio Mic
  if (/phát biểu|thuyết trình|phỏng vấn|mở đầu cuộc họp|cuộc họp|🎤|🎙️/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="mcA${uid}" x1="13" y1="5" x2="27" y2="23" gradientUnits="userSpaceOnUse"><stop stop-color="#a78bfa"/><stop offset="0.5" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
        <linearGradient id="mcS${uid}" x1="10" y1="18" x2="30" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#60a5fa"/><stop offset="1" stop-color="#4f46e5"/></linearGradient>
      </defs>
      <rect x="13.5" y="4.5" width="13" height="19" rx="6.5" fill="url(#mcA${uid})"/>
      <path d="M16 10h8M16 14h8M16 18h8" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M9.5 18.5a10.5 10.5 0 0 0 21 0" stroke="url(#mcS${uid})" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M20 29v5.5M14 34.5h12" stroke="url(#mcS${uid})" stroke-width="2.8" stroke-linecap="round"/>
    `);
  }

  // 7. Thời tiết / Bắt chuyện — Golden Sun & Pearl-Sky 3D Cloud
  if (/thời tiết|small talk|🌤️|☀️|⛅/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="wtS${uid}" x1="18" y1="5" x2="34" y2="21" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f97316"/></linearGradient>
        <linearGradient id="wtC${uid}" x1="6" y1="16" x2="32" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#bae6fd"/></linearGradient>
      </defs>
      <circle cx="25.5" cy="14" r="7.5" fill="url(#wtS${uid})"/>
      <path d="M12.5 32.5h15a6.5 6.5 0 0 0 .8-12.95A9 9 0 0 0 11 21.2a6 6 0 0 0 1.5 11.3z" fill="url(#wtC${uid})" stroke="#7dd3fc" stroke-width="1.2"/>
    `);
  }

  // 8. Sân bay / Máy bay / Du lịch — Sky-Azure 3D Jet
  if (/sân bay|máy bay|chuyến bay|du lịch|✈️/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="plA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
      </defs>
      <circle cx="20" cy="20" r="15.5" fill="#e0f2fe"/>
      <path d="M31 11.5c1.1 1.1.4 3.2-1.4 5L25 21l2.8 10.2-2.6 2.6-4.4-8.4-4.5 4.5.8 3.6-2 2-2.5-4.3-4.3-2.5 2-2 3.6.8 4.5-4.5-8.4-4.4 2.6-2.6L22 18l4.5-4.6c1.8-1.8 3.4-2.5 4.5-1.9z" fill="url(#plA${uid})"/>
    `);
  }

  // 9. Khách sạn / Thuê nhà / Căn hộ — Amber-Gold & Indigo 3D Building
  if (/khách sạn|thuê nhà|căn hộ|phòng|🏨|🏠/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="htA${uid}" x1="7" y1="6" x2="33" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#818cf8"/><stop offset="1" stop-color="#4338ca"/></linearGradient>
        <linearGradient id="htR${uid}" x1="6" y1="5" x2="34" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/></linearGradient>
      </defs>
      <path d="M8 17v17h24V17L20 7 8 17z" fill="url(#htA${uid})"/>
      <path d="M5.5 18L20 6l14.5 12" stroke="url(#htR${uid})" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="16" y="23" width="8" height="11" rx="2" fill="#fde68a"/>
      <rect x="12.5" y="16.5" width="4" height="4" rx="1" fill="#e0e7ff"/>
      <rect x="23.5" y="16.5" width="4" height="4" rx="1" fill="#e0e7ff"/>
    `);
  }

  // 10. Hiệu thuốc / Bác sĩ / Sức khỏe — Emerald-Teal 3D Medical Shield
  if (/thuốc|bác sĩ|bệnh viện|sức khỏe|khám|💊|🏥/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="mdA${uid}" x1="8" y1="5" x2="32" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="1" stop-color="#047857"/></linearGradient>
      </defs>
      <path d="M20 5l12 4.5v9.5c0 7.5-5 12.8-12 16-7-3.2-12-8.5-12-16V9.5L20 5z" fill="url(#mdA${uid})"/>
      <rect x="17.5" y="12.5" width="5" height="14" rx="2" fill="#ffffff"/>
      <rect x="13" y="17" width="14" height="5" rx="2" fill="#ffffff"/>
    `);
  }

  // 11. Điện thoại / Hỗ trợ / Khách hàng — Violet-Blue 3D Phone Badge
  if (/điện thoại|gọi|hotline|hỗ trợ|khách hàng|📞|☎️/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="phA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient>
      </defs>
      <rect x="5" y="5" width="30" height="30" rx="9" fill="url(#phA${uid})"/>
      <path d="M14.2 11.5h3.2l1.6 4.4-2.2 1.7a12 12 0 0 0 5.6 5.6l1.7-2.2 4.4 1.6v3.2a2.2 2.2 0 0 1-2.2 2.2C17.2 28 12 22.8 12 13.7a2.2 2.2 0 0 1 2.2-2.2z" fill="#ffffff"/>
    `);
  }

  // 12. Ngân hàng / Thanh toán / Lương / Đàm phán — Gold & Navy 3D Card
  if (/ngân hàng|thanh toán|lương|đàm phán|tài chính|ngân sách|💳|💰/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="bkA${uid}" x1="4" y1="9" x2="36" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#4f46e5"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient>
        <linearGradient id="bkG${uid}" x1="9" y1="15" x2="17" y2="21" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#d97706"/></linearGradient>
      </defs>
      <rect x="4" y="9" width="32" height="22" rx="5.5" fill="url(#bkA${uid})"/>
      <rect x="4" y="13.5" width="32" height="4" fill="rgba(255,255,255,0.18)"/>
      <rect x="8.5" y="20" width="7" height="5" rx="1.4" fill="url(#bkG${uid})"/>
      <circle cx="27.5" cy="23.5" r="3" fill="#f43f5e" fill-opacity="0.9"/>
      <circle cx="30.5" cy="23.5" r="3" fill="#fbbf24" fill-opacity="0.88"/>
    `);
  }

  // 13. Báo cáo / Dự án / Kế hoạch / Deadline — Indigo-Cyan 3D Analytics Bars
  if (/báo cáo|dự án|kế hoạch|deadline|tiến độ|📊|📈/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="rpA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#eef2ff"/><stop offset="1" stop-color="#c7d2fe"/></linearGradient>
        <linearGradient id="rp1${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
        <linearGradient id="rp2${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
        <linearGradient id="rp3${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
      </defs>
      <rect x="5" y="5" width="30" height="30" rx="8" fill="url(#rpA${uid})" stroke="#a5b4fc" stroke-width="1.2"/>
      <rect x="10.5" y="21" width="4.8" height="9.5" rx="2" fill="url(#rp1${uid})"/>
      <rect x="17.6" y="15" width="4.8" height="15.5" rx="2" fill="url(#rp2${uid})"/>
      <rect x="24.7" y="10.5" width="4.8" height="20" rx="2" fill="url(#rp3${uid})"/>
    `);
  }

  // 14. Chào hỏi / Giới thiệu / Đồng nghiệp — Dual-Bubble 3D Emerald & Gold Sparkle Chat
  if (/chào hỏi|giới thiệu|đồng nghiệp|kết bạn|giao tiếp|👋/.test(txt)) {
    return wrap(`
      <defs>
        <linearGradient id="grA${uid}" x1="4" y1="6" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
        <linearGradient id="grB${uid}" x1="16" y1="14" x2="36" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="1" stop-color="#f97316"/></linearGradient>
      </defs>
      <path d="M6 11a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-9l-5 4.5V24a5 5 0 0 1-3-4.6V11z" fill="url(#grA${uid})"/>
      <path d="M11.5 13h11M11.5 17.5h7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="29" cy="25" r="7.5" fill="url(#grB${uid})" stroke="#ffffff" stroke-width="1.8"/>
      <path d="M29 21.2l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5z" fill="#ffffff"/>
    `);
  }

  // 15. Fallback Office — Luxury Sapphire & Gold Executive Briefcase
  if (c.category === 'office') {
    return wrap(`
      <defs>
        <linearGradient id="ofA${uid}" x1="5" y1="12" x2="35" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#312e81"/></linearGradient>
        <linearGradient id="ofG${uid}" x1="17" y1="19" x2="23" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <path d="M14.5 12V9.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3V12" stroke="#4338ca" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="5" y="12" width="30" height="22" rx="6" fill="url(#ofA${uid})"/>
      <path d="M5 19.5c5 2.5 10 3.5 15 3.5s10-1 15-3.5" stroke="rgba(255,255,255,0.35)" stroke-width="1.6"/>
      <rect x="17" y="20" width="6" height="5" rx="1.6" fill="url(#ofG${uid})"/>
    `);
  }

  // 16. Fallback Daily — Rose-Coral & Gold 3D Sparkle Emblem
  return wrap(`
    <defs>
      <linearGradient id="dyA${uid}" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#f97316"/></linearGradient>
    </defs>
    <circle cx="20" cy="20" r="15.5" fill="url(#dyA${uid})"/>
    <path d="M20 9.5l2.7 6.8 6.8 2.7-6.8 2.7-2.7 6.8-2.7-6.8-6.8-2.7 6.8-2.7L20 9.5z" fill="#ffffff"/>
  `);
}
function renderComm() {
  if (ui.activeCommReviewDayId && !ui.activeCommId) {
    const dayObj = getDayById(ui.activeCommReviewDayId);
    if (dayObj && dayObj.kind === 'comm-review') return renderCommReviewDetail(dayObj);
  }
  if (ui.activeCommId) {
    const lesson = ALL_COMM_LESSONS.find(c => c.id === ui.activeCommId) || ALL_COMM_LESSONS[0];
    return renderCommDetail(lesson);
  }

  const dailyCount = ALL_COMM_LESSONS.filter(c => c.category === 'daily').length;
  const officeCount = ALL_COMM_LESSONS.filter(c => c.category === 'office').length;

  const list = ALL_COMM_LESSONS.filter(c => {
    if (ui.commFilter !== 'all' && c.category !== ui.commFilter) return false;
    if (ui.commSearch.trim()) {
      const q = ui.commSearch.trim().toLowerCase();
      if (!`${c.title} ${c.subtitle} ${c.vocab.map(v => v.word + ' ' + v.meaning).join(' ')}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const doneCount = state.completedComm.length;

  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'max',
        theme: 'sky',
        eyebrow: '🎙️ COACH MAX · GIỌNG NAM ANH-MỸ & GEMINI AI THẬT',
        title: 'Tiếng Anh Giao Tiếp Hằng Ngày & Văn Phòng',
        desc: `${ALL_COMM_LESSONS.length} tình huống thực chiến (${dailyCount} Đời sống + ${officeCount} Văn phòng) · Đã hoàn thành ${doneCount}/${ALL_COMM_LESSONS.length} chủ đề. Luyện Shadowing & đối thoại trực tiếp với AI!`
      })}
      <section class="card card-compact stack-md">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:900;font-size:15px;">🔎 Lọc & Tìm chủ đề giao tiếp</span>
            <button type="button" id="open-add-word-btn" class="btn-3d btn-green btn-sm">⚡ Bắt từ mới (AI)</button>
          </div>
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.commFilter === 'all' ? 'active' : ''}" data-comm-filter="all">Tất cả (${ALL_COMM_LESSONS.length})</button>
            <button type="button" class="seg-btn ${ui.commFilter === 'daily' ? 'active' : ''}" data-comm-filter="daily">🏠 Hằng ngày (${dailyCount})</button>
            <button type="button" class="seg-btn ${ui.commFilter === 'office' ? 'active' : ''}" data-comm-filter="office">💼 Văn phòng (${officeCount})</button>
          </div>
        </div>
        <input id="comm-search-input" class="input-field" style="width:100%;" placeholder="🔎 Tìm chủ đề giao tiếp, từ vựng, tình huống (VD: siêu thị, thuê nhà, hiệu thuốc, email, họp, sân bay...)" value="${escapeHtml(ui.commSearch)}">
      </section>

      <div class="comm-grid">
        ${list.map(c => {
          const isDone = state.completedComm.includes(c.id);
          const linkedDay = DAILY_PLAN.find(d => d.commId === c.id);
          const catCls = c.category === 'office' ? 'is-office' : 'is-daily';
          return `
            <div class="comm-card comm-card-v2 comm-card-v95 ${catCls} ${isDone ? 'done' : ''}" data-open-comm="${c.id}">
              <div class="comm-v95-banner">
                <span class="comm-v95-wm" aria-hidden="true">${getCommCrystalWatermarkSvg(c.category === 'office', isDone)}</span>
                <div class="comm-v95-banner-top">
                  <span class="comm-v95-cat-pill">
                    ${c.category === 'office'
                      ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="#c7d2fe" stroke-width="2.2" stroke-linecap="round"/><rect x="3" y="6.5" width="18" height="13.5" rx="3.5" fill="#ffffff" fill-opacity="0.96"/><path d="M3 12h18" stroke="#4f46e5" stroke-width="1.5"/><rect x="10.2" y="10.8" width="3.6" height="2.8" rx="1" fill="#f59e0b"/></svg><span>Văn phòng</span>'
                      : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M3 10.5L12 3l9 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8.5z" fill="#ffffff" fill-opacity="0.96"/><path d="M9.5 21v-6.5h5V21" fill="#fb7185"/></svg><span>Hằng ngày</span>'}
                  </span>
                  <div class="comm-v95-banner-right">
                    ${isDone ? '<span class="comm-v95-done-pill">✓ Đã xong</span>' : ''}
                    ${linkedDay
                      ? `<span class="comm-v114-day-stamp" aria-label="Ngày ${linkedDay.day}"><span class="comm-v114-day-lbl">NGÀY</span><strong class="comm-v114-day-num">${String(linkedDay.day).padStart(2, '0')}</strong></span>`
                      : `<span class="comm-v114-day-stamp is-extra" aria-label="Chủ đề mở rộng"><span class="comm-v114-day-lbl">CHỦ ĐỀ</span><strong class="comm-v114-day-num is-txt">MỞ RỘNG</strong></span>`}
                  </div>
                </div>
              </div>
              <div class="comm-v95-medallion-row">
                <div class="comm-v95-medallion" aria-hidden="true">${getCommLuxuryIconSvg(c)}</div>
                <span class="comm-v95-level-hint">${isDone ? 'Đã hoàn thành' : 'Sẵn sàng luyện nói'}</span>
              </div>
              <div class="comm-v95-body">
                <div class="comm-v95-title">${escapeHtml(c.title)}</div>
                <div class="comm-v95-sub">${escapeHtml(c.subtitle)}</div>
              </div>
              <div class="comm-v95-foot">
                <div class="comm-v95-stats">
                  <span class="comm-v95-stat">📚 ${c.vocab.length} từ</span>
                  <span class="comm-v95-stat">💬 ${c.patterns.length} câu</span>
                </div>
                <span class="comm-v95-cta">${isDone
                  ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span>Ôn lại</span>'
                  : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0M12 17.5v3.5"/></svg><span>Luyện nói →</span>'}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/* ============================================================================
   TAB EXTRA (OPTIONAL): 100 THÀNH NGỮ TIẾNG ANH (DỄ → TRUNG BÌNH → NÂNG CAO)
   ============================================================================ */
function getIdiomReviewItems() {
  const rememberedIds = Array.isArray(state.rememberedIdiomIds) ? state.rememberedIdiomIds : [];
  const rememberedSet = new Set(rememberedIds);
  const byId = new Map(IDIOMS_100.map(it => [it.id, it]));
  if (Array.isArray(ui.idiomReviewOrder)) {
    const valid = ui.idiomReviewOrder.filter(id => rememberedSet.has(id) && byId.has(id));
    const missing = rememberedIds.filter(id => !valid.includes(id) && byId.has(id));
    const mergedIds = [...valid, ...missing];
    if (mergedIds.length) return mergedIds.map(id => byId.get(id));
  }
  return IDIOMS_100.filter(it => rememberedSet.has(it.id));
}

// V113: Unified Color-Coded Idiom Category Meta + Filled 2-Tone Luxury SVG Icons (Synced across Filter Bar, Cards, Modal & Review)
function getIdiomCatMeta(catObj) {
  const lbl = (catObj && catObj.label ? catObj.label : 'Thông dụng').trim();
  const s = lbl.toLowerCase();
  if (/đời sống|hằng ngày/.test(s)) {
    return {
      cls: 'icat-daily',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#f59e0b"/><path d="M12 2.5v2.5M12 19v2.5M4.5 12H2M22 12h-2.5M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/></svg>'
    };
  }
  if (/công sở|sự nghiệp|công việc/.test(s)) {
    return {
      cls: 'icat-work',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="#4338ca" stroke-width="2.2" stroke-linecap="round"/><rect x="3" y="6.5" width="18" height="13.5" rx="3.5" fill="#4f46e5"/><path d="M3 12h18" stroke="#c7d2fe" stroke-width="1.4"/><rect x="10.2" y="10.6" width="3.6" height="2.8" rx="1" fill="#fde047"/></svg>'
    };
  }
  if (/cảm xúc|tâm trạng/.test(s)) {
    return {
      cls: 'icat-emotion',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 20.5S4 15.2 4 9.5a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9.5c0 5.7-8 11-8 11z" fill="#f43f5e"/><circle cx="9" cy="9.5" r="1.4" fill="#ffe4e6"/></svg>'
    };
  }
  if (/giao tiếp|quan hệ/.test(s)) {
    return {
      cls: 'icat-social',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 7a3.5 3.5 0 0 1 3.5-3.5h9A3.5 3.5 0 0 1 20 7v6a3.5 3.5 0 0 1-3.5 3.5H10l-4 3.5v-3.5A3.5 3.5 0 0 1 4 13V7z" fill="#0891b2"/><path d="M8.5 9.2h7M8.5 12.2h4.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/></svg>'
    };
  }
  if (/nỗ lực|thành công|quyết tâm|thử thách/.test(s)) {
    return {
      cls: 'icat-success',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.6 5.4 6 .8-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.8L12 3z" fill="#7c3aed"/><circle cx="12" cy="11.5" r="2" fill="#fde047"/></svg>'
    };
  }
  if (/thời gian|tiền bạc|tiền/.test(s)) {
    return {
      cls: 'icat-time',
      label: lbl,
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#10b981"/><path d="M12 7.2V12l3.2 2" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.4" fill="#fde047"/></svg>'
    };
  }
  return {
    cls: 'icat-all',
    label: lbl,
    svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="#4f46e5"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="#0ea5e9"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="#ec4899"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="#10b981"/></svg>'
  };
}


function renderIdioms() {
  const savedSet = new Set(state.savedIdiomIds || []);
  const rememberedSet = new Set(state.rememberedIdiomIds || []);
  const easyCount = IDIOMS_100.filter(i => i.level === 'easy').length;
  const medCount = IDIOMS_100.filter(i => i.level === 'medium').length;
  const hardCount = IDIOMS_100.filter(i => i.level === 'hard').length;

  const filtered = IDIOMS_100.filter(item => {
    if (ui.idiomLevel === 'saved') {
      if (!savedSet.has(item.id)) return false;
    } else if (ui.idiomLevel !== 'all' && item.level !== ui.idiomLevel) {
      return false;
    }
    if (ui.idiomCategory !== 'all' && item.category !== ui.idiomCategory) return false;
    if (ui.idiomSearch.trim()) {
      const q = ui.idiomSearch.trim().toLowerCase();
      if (!`${item.idiom} ${item.meaning} ${item.literal} ${item.example} ${item.exampleVi}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  // Unremembered idioms bubble up to the top; remembered idioms dim softly & sink to the bottom!
  const activeList = filtered.filter(it => !rememberedSet.has(it.id));
  const rememberedList = filtered.filter(it => rememberedSet.has(it.id));

  const levelMeta = {
    easy: { label: '🟢 Dễ (A2–B1)', cls: 'badge-green' },
    medium: { label: '🟡 Trung bình (B1)', cls: 'badge-amber' },
    hard: { label: '🔴 Nâng cao (B1+–B2)', cls: 'badge-rose' }
  };

  const indexMap = new Map(IDIOMS_100.map((it, idx) => [it.id, idx + 1]));

  const renderIdiomCard = item => {
    const isSaved = savedSet.has(item.id);
    const isRemembered = rememberedSet.has(item.id);
    const catObj = IDIOM_CATEGORIES.find(c => c.id === item.category);
    const num = indexMap.get(item.id) || 1;
    const numStr = String(num).padStart(2, '0');
    const lvlCls = item.level === 'hard' ? 'lvl-hard' : item.level === 'medium' ? 'lvl-medium' : 'lvl-easy';
    const lvlText = item.level === 'hard' ? 'Nâng cao · B1+' : item.level === 'medium' ? 'Trung bình · B1' : 'Dễ · A2–B1';
    return `
      <article class="idiom-card idiom-card-v98 ${lvlCls} ${isSaved ? 'is-saved' : ''} ${isRemembered ? 'is-remembered' : ''}" data-open-idiom="${item.id}" role="button" tabindex="0">
        <div class="idiom-v98-head">
          <span class="idiom-v98-wm" aria-hidden="true">${numStr}</span>
          <div class="idiom-v98-top">
            <span class="idiom-v98-lvl-pill">#${numStr} · ${lvlText}</span>
            <button type="button" class="idiom-v98-star ${isSaved ? 'is-active' : ''}" data-toggle-idiom="${item.id}" title="${isSaved ? 'Bỏ lưu' : 'Lưu thành ngữ yêu thích'}" aria-label="Lưu thành ngữ">
              ${isSaved ? '★' : '☆'}
            </button>
          </div>
          <div class="idiom-v98-stage">
            <h3 class="idiom-v98-phrase" lang="en">${escapeHtml(item.idiom)}</h3>
            <button type="button" class="idiom-v98-play" data-speak="${escapeHtml(item.idiom)}" title="Nghe phát âm thành ngữ" aria-label="Nghe phát âm">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            </button>
          </div>
        </div>

        <div class="idiom-v98-body">
          <div class="idiom-v98-seam-row">
            ${(() => { const cm = getIdiomCatMeta(catObj); return `<span class="idiom-v98-cat-pill idiom-cat-chip-v113 ${cm.cls}">${cm.svg}<span>${escapeHtml(cm.label)}</span></span>`; })()}
            ${isRemembered ? '<span class="idiom-v98-done-tag">✓ Đã thuộc</span>' : ''}
          </div>

          <p class="idiom-v98-meaning">${escapeHtml(item.meaning)}</p>

          <div class="idiom-v98-foot">
            <button type="button" class="idiom-v98-btn is-check ${isRemembered ? 'is-done' : ''}" data-remember-idiom="${item.id}" title="${isRemembered ? 'Bỏ đánh dấu đã nhớ' : 'Đánh dấu đã nhớ'}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${isRemembered ? 'Đã nhớ' : 'Ghi nhớ'}</span>
            </button>
            <button type="button" class="idiom-v98-btn is-detail" data-open-idiom="${item.id}">
              <span>Ví dụ &amp; Mẹo</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>
    `;
  };

  const renderIdiomModal = () => {
    if (!ui.activeIdiomModalId) return '';
    const item = IDIOMS_100.find(it => it.id === ui.activeIdiomModalId);
    if (!item) return '';
    const isSaved = savedSet.has(item.id);
    const isRemembered = rememberedSet.has(item.id);
    const catObj = IDIOM_CATEGORIES.find(c => c.id === item.category);
    const num = indexMap.get(item.id) || 1;
    const numStr = String(num).padStart(2, '0');
    const lvlCls = item.level === 'hard' ? 'lvl-hard' : item.level === 'medium' ? 'lvl-medium' : 'lvl-easy';
    const lvlText = item.level === 'hard' ? 'Nâng cao · B1+–B2' : item.level === 'medium' ? 'Trung bình · B1' : 'Dễ · A2–B1';
    const navPool = [...activeList, ...rememberedList];
    const curIdx = navPool.findIndex(it => it.id === item.id);
    const prevId = curIdx > 0 ? navPool[curIdx - 1].id : null;
    const nextId = curIdx >= 0 && curIdx < navPool.length - 1 ? navPool[curIdx + 1].id : null;
    return `
      <div class="idiom-v98-modal-backdrop" data-close-idiom-modal="1" role="dialog" aria-modal="true" aria-label="${escapeHtml(item.idiom)}">
        <div class="idiom-v98-modal ${lvlCls} ${isRemembered ? 'is-remembered' : ''}">
          <div class="idiom-v98-modal-head">
            <span class="idiom-v98-wm" aria-hidden="true">${numStr}</span>
            <div class="idiom-v98-top">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="idiom-v98-lvl-pill">#${numStr} · ${lvlText}</span>
                ${(() => { const cm = getIdiomCatMeta(catObj); return `<span class="idiom-cat-chip-v113 is-on-dark ${cm.cls}">${cm.svg}<span>${escapeHtml(cm.label)}</span></span>`; })()}
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <button type="button" class="idiom-v98-star ${isSaved ? 'is-active' : ''}" data-toggle-idiom="${item.id}" title="${isSaved ? 'Bỏ lưu' : 'Lưu yêu thích'}">${isSaved ? '★' : '☆'}</button>
                <button type="button" class="idiom-v98-close" data-close-idiom-modal="1" aria-label="Đóng cửa sổ"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="pointer-events:none;display:block;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
              </div>
            </div>
            <div class="idiom-v98-modal-title-row">
              <div>
                <h2 class="idiom-v98-modal-phrase" lang="en">${escapeHtml(item.idiom)}</h2>
                <div class="idiom-v98-modal-lit">Nghĩa đen: <em>"${escapeHtml(item.literal)}"</em></div>
              </div>
              <button type="button" class="idiom-v98-play is-lg" data-speak="${escapeHtml(item.idiom)}" title="Nghe phát âm thành ngữ">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              </button>
            </div>
          </div>

          <div class="idiom-v98-modal-body">
            <div class="idiom-v98-modal-sec">
              <div class="idiom-v98-sec-kicker">Ý NGHĨA THỰC TẾ</div>
              <div class="idiom-v98-modal-meaning">${escapeHtml(item.meaning)}</div>
            </div>

            <div class="idiom-v98-modal-ex-card">
              <div class="idiom-v98-ex-top">
                <span class="idiom-v98-sec-kicker" style="margin:0;">VÍ DỤ GIAO TIẾP</span>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="idiom-v98-mini-btn" data-speak="${escapeHtml(item.example)}">🔊 Nghe câu</button>
                  <button type="button" class="idiom-v98-mini-btn is-accent" data-shadow="${escapeHtml(item.example)}">🔁 Shadow</button>
                </div>
              </div>
              <div class="idiom-v98-modal-ex-en" lang="en">"${escapeHtml(item.example)}"</div>
              <div class="idiom-v98-modal-ex-vi">${escapeHtml(item.exampleVi)}</div>
            </div>

            <div class="idiom-v98-modal-tip">
              <span class="idiom-v98-tip-badge">💡 Mẹo dùng</span>
              <span>${escapeHtml(item.tip)}</span>
            </div>

            <div class="idiom-v98-modal-foot">
              <div class="idiom-v98-nav-group">
                <button type="button" class="idiom-v98-nav-btn" ${prevId ? `data-open-idiom="${prevId}"` : 'disabled'}>← Trước</button>
                <button type="button" class="idiom-v98-nav-btn" ${nextId ? `data-open-idiom="${nextId}"` : 'disabled'}>Sau →</button>
              </div>
              <button type="button" class="idiom-v98-btn is-check is-lg ${isRemembered ? 'is-done' : ''}" data-remember-idiom="${item.id}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${isRemembered ? 'Đã nhớ thành ngữ này' : 'Đánh dấu đã nhớ'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // Quick Review panel for all remembered idioms (v114 fixed branch + crisp SVG icons)
  let reviewPanelHtml = '';
  if (ui.idiomReviewOpen) {
    const revItems = getIdiomReviewItems();
    if (!revItems.length) {
      reviewPanelHtml = `
        <section class="idiom-review-v112 lvl-easy animate-pop">
          <div class="idiom-rev-head">
            <div class="idiom-rev-topbar">
              <div class="idiom-rev-meta">
                <span class="idiom-rev-pill is-mode">Review đã nhớ · 0 câu</span>
              </div>
              <div class="idiom-rev-top-acts">
                <button type="button" class="idiom-rev-ghost is-close" id="idiom-review-close-btn">✕ Đóng</button>
              </div>
            </div>
            <div class="idiom-rev-stage" style="padding:18px 0 8px;">
              <div class="idiom-rev-prompt">Bạn chưa đánh dấu thành ngữ nào là đã nhớ!</div>
              <div style="font-size:13.5px;color:rgba(255,255,255,0.9);margin-top:6px;">Bấm nút <strong>Đã nhớ</strong> trên các thẻ thành ngữ bên dưới để gom vào đây ôn tập nhanh nhé.</div>
            </div>
          </div>
        </section>
      `;
    } else {
      const safeIdx = ((ui.idiomReviewIdx % revItems.length) + revItems.length) % revItems.length;
      const cur = revItems[safeIdx];
      const curNum = IDIOMS_100.findIndex(x => x.id === cur.id) + 1;
      const curCat = IDIOM_CATEGORIES.find(c => c.id === cur.category);
      const curLvlCls = cur.level === 'hard' ? 'lvl-hard' : cur.level === 'medium' ? 'lvl-medium' : 'lvl-easy';
      const curLvlTxt = cur.level === 'hard' ? 'Nâng cao · B1+' : cur.level === 'medium' ? 'Trung bình · B1' : 'Dễ · A2–B1';
      const curNumStr = String(curNum).padStart(2, '0');
      reviewPanelHtml = `
        <section class="idiom-review-v112 ${curLvlCls} animate-pop">
          <div class="idiom-rev-head">
            <span class="idiom-rev-wm" aria-hidden="true">${curNumStr}</span>
            <div class="idiom-rev-topbar">
              <div class="idiom-rev-meta">
                <span class="idiom-rev-pill is-mode">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
                  <span>Review đã nhớ · ${safeIdx + 1}/${revItems.length}</span>
                </span>
                <span class="idiom-rev-pill">#${curNumStr} · ${curLvlTxt}</span>
                ${curCat ? (() => { const cm = getIdiomCatMeta(curCat); return `<span class="idiom-cat-chip-v113 is-on-dark ${cm.cls}">${cm.svg}<span>${escapeHtml(cm.label)}</span></span>`; })() : ''}
              </div>
              <div class="idiom-rev-top-acts">
                <button type="button" class="idiom-rev-ghost" id="idiom-review-shuffle-btn">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
                  <span>Xáo trộn</span>
                </button>
                <button type="button" class="idiom-rev-ghost is-close" id="idiom-review-close-btn">✕ Đóng</button>
              </div>
            </div>

            <div class="idiom-rev-stage">
              <div class="idiom-rev-prompt">Thử nhớ lại nghĩa &amp; cách dùng thành ngữ này:</div>
              <div class="idiom-rev-phrase-row">
                <h2 class="idiom-rev-phrase" lang="en">${escapeHtml(cur.idiom)}</h2>
                <button type="button" class="idiom-v98-play is-lg" data-speak="${escapeHtml(cur.idiom + '. ' + cur.example)}" title="Nghe thành ngữ & câu mẫu" aria-label="Nghe mẫu">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                </button>
              </div>
              <div class="idiom-rev-stage-acts">
                <button type="button" class="idiom-rev-cta-white" id="idiom-review-reveal-btn">
                  ${ui.idiomReviewRevealed
                    ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg><span>Ẩn đáp án</span>'
                    : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>Xem nghĩa &amp; ví dụ</span>'}
                </button>
                <button type="button" class="idiom-rev-ghost" data-shadow="${escapeHtml(cur.example)}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
                  <span>Luyện Shadow</span>
                </button>
              </div>
            </div>
          </div>

          <div class="idiom-rev-body">
            ${ui.idiomReviewRevealed ? `
              <div class="idiom-rev-answer animate-pop">
                <div class="idiom-rev-ans-top">
                  <div class="idiom-v98-sec-kicker">Ý NGHĨA THỰC TẾ</div>
                  <div class="idiom-rev-meaning">${escapeHtml(cur.meaning)}</div>
                  <div class="idiom-rev-lit">Nghĩa đen: <em>"${escapeHtml(cur.literal)}"</em></div>
                </div>
                <div class="idiom-v98-modal-ex-card">
                  <div class="idiom-v98-ex-top">
                    <span class="idiom-v98-sec-kicker" style="margin:0;">VÍ DỤ GIAO TIẾP</span>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="idiom-v98-mini-btn" data-speak="${escapeHtml(cur.example)}">Nghe câu</button>
                      <button type="button" class="idiom-v98-mini-btn is-accent" data-shadow="${escapeHtml(cur.example)}">Shadow</button>
                    </div>
                  </div>
                  <div class="idiom-v98-modal-ex-en" lang="en">"${escapeHtml(cur.example)}"</div>
                  <div class="idiom-v98-modal-ex-vi">${escapeHtml(cur.exampleVi)}</div>
                </div>
                <div class="idiom-v98-modal-tip">
                  <span class="idiom-v98-tip-badge">Mẹo dùng</span>
                  <span>${escapeHtml(cur.tip)}</span>
                </div>
              </div>
            ` : ''}

            <div class="idiom-rev-foot">
              <button type="button" class="idiom-v98-nav-btn" id="idiom-review-prev-btn" ${revItems.length <= 1 ? 'disabled' : ''}>← Câu trước</button>
              <button type="button" class="idiom-rev-forget-btn" data-remember-idiom="${cur.id}">Quên rồi — Đưa lên học lại</button>
              <button type="button" class="idiom-v98-btn is-detail" id="idiom-review-next-btn" ${revItems.length <= 1 ? 'disabled' : ''}><span>Câu tiếp →</span></button>
            </div>

            <div class="idiom-rev-chips">
              ${revItems.map((it, i) => `
                <button type="button" class="idiom-rev-chip ${i === safeIdx ? 'active' : ''}" data-idiom-review-jump="${i}" title="${escapeHtml(it.meaning)}">
                  ${escapeHtml(it.idiom)}
                </button>
              `).join('')}
            </div>
          </div>
        </section>
      `;
    }
  }

  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'sage',
        theme: 'violet',
        eyebrow: '✨ KHO THAM KHẢO THÊM · KHÔNG BẮT BUỘC · CÚ SAGE HƯỚNG DẪN',
        title: `100 Thành Ngữ Tiếng Anh Thông Dụng (Dễ → Khó)`,
        desc: `Mục tham khảo mở rộng giúp bạn hiểu người bản xứ nói tự nhiên hơn! Bấm ✅ Đã nhớ để đẩy câu thuộc xuống cuối & dùng nút 🔁 Review để ôn nhanh (${rememberedSet.size}/${IDIOMS_100.length} đã nhớ · ${savedSet.size} đã lưu).`
      })}

      <section class="idiom-toolbar-v114">
        <div class="idiom-toolbar-top-v114">
          <div class="idiom-lvl-bar-v114" role="tablist" aria-label="Lọc theo độ khó">
            <button type="button" class="idiom-lvl-chip-v114 ilvl-all ${ui.idiomLevel === 'all' ? 'is-active' : ''}" data-idiom-level="all">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7.5" height="7.5" rx="2.2" fill="#4f46e5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" fill="#818cf8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" fill="#818cf8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" fill="#4f46e5"/></svg>
              <span>Tất cả</span>
              <span class="idiom-lvl-cnt">${IDIOMS_100.length}</span>
            </button>
            <button type="button" class="idiom-lvl-chip-v114 ilvl-easy ${ui.idiomLevel === 'easy' ? 'is-active' : ''}" data-idiom-level="easy">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="13" width="4.8" height="8" rx="1.6" fill="#10b981"/><rect x="9.6" y="8" width="4.8" height="13" rx="1.6" fill="#a7f3d0"/><rect x="16.2" y="3" width="4.8" height="18" rx="1.6" fill="#d1fae5"/></svg>
              <span>Dễ</span>
              <span class="idiom-lvl-cnt">${easyCount}</span>
            </button>
            <button type="button" class="idiom-lvl-chip-v114 ilvl-medium ${ui.idiomLevel === 'medium' ? 'is-active' : ''}" data-idiom-level="medium">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="13" width="4.8" height="8" rx="1.6" fill="#f59e0b"/><rect x="9.6" y="8" width="4.8" height="13" rx="1.6" fill="#f59e0b"/><rect x="16.2" y="3" width="4.8" height="18" rx="1.6" fill="#fde68a"/></svg>
              <span>Trung bình</span>
              <span class="idiom-lvl-cnt">${medCount}</span>
            </button>
            <button type="button" class="idiom-lvl-chip-v114 ilvl-hard ${ui.idiomLevel === 'hard' ? 'is-active' : ''}" data-idiom-level="hard">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="13" width="4.8" height="8" rx="1.6" fill="#f43f5e"/><rect x="9.6" y="8" width="4.8" height="13" rx="1.6" fill="#e11d48"/><rect x="16.2" y="3" width="4.8" height="18" rx="1.6" fill="#be123c"/></svg>
              <span>Nâng cao</span>
              <span class="idiom-lvl-cnt">${hardCount}</span>
            </button>
            <button type="button" class="idiom-lvl-chip-v114 ilvl-saved ${ui.idiomLevel === 'saved' ? 'is-active' : ''}" data-idiom-level="saved">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2.8l2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17l-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L12 2.8z" fill="#f59e0b"/><circle cx="12" cy="11.5" r="2.2" fill="#fef3c7"/></svg>
              <span>Đã lưu</span>
              <span class="idiom-lvl-cnt">${savedSet.size}</span>
            </button>
          </div>
          <div class="idiom-toolbar-right-v114">
            <button type="button" id="idiom-review-toggle-btn" class="idiom-rev-toggle-v114 ${ui.idiomReviewOpen ? 'is-open' : ''}">
              ${ui.idiomReviewOpen
                ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Đang mở Review</span><span class="idiom-rev-toggle-cnt">${rememberedSet.size}</span>`
                : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg><span>Review đã nhớ</span><span class="idiom-rev-toggle-cnt">${rememberedSet.size}</span>`}
            </button>
            <div class="idiom-stat-pill-v114">
              <span>Còn học <strong>${activeList.length}</strong></span>
              <span class="idiom-stat-sep"></span>
              <span class="is-done">Đã nhớ <strong>${rememberedList.length}</strong></span>
            </div>
          </div>
        </div>

        <div class="idiom-toolbar-bot-v117">
          <div class="idiom-cat-dropdown-v117">
            ${(() => {
              const activeCatObj = ui.idiomCategory === 'all'
                ? { label: 'Mọi chủ đề' }
                : (IDIOM_CATEGORIES.find(c => c.id === ui.idiomCategory) || { label: 'Mọi chủ đề' });
              const activeMeta = getIdiomCatMeta(activeCatObj);
              return `
                <button type="button" id="idiom-cat-dropdown-toggle" class="idiom-cat-chip-v113 is-filter is-active is-trigger-v117 ${activeMeta.cls} ${ui.idiomCatDropdownOpen ? 'is-open' : ''}" aria-expanded="${ui.idiomCatDropdownOpen ? 'true' : 'false'}">
                  ${activeMeta.svg}
                  <span>${escapeHtml(activeMeta.label)}</span>
                  <svg class="idiom-cat-chev-v117" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              `;
            })()}
          </div>
          <div class="idiom-search-wrap-v114">
            <svg class="idiom-search-ico-v114" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"/></svg>
            <input id="idiom-search-input" class="idiom-search-input-v114" placeholder="Tìm thành ngữ tiếng Anh hoặc nghĩa tiếng Việt (VD: piece of cake, dễ, công sở, tiền, thời gian...)" value="${escapeHtml(ui.idiomSearch)}">
          </div>
        </div>

        ${ui.idiomCatDropdownOpen ? `
          <div class="idiom-cat-tray-v117 animate-pop">
            ${(() => {
              const allMeta = getIdiomCatMeta({ label: 'Mọi chủ đề' });
              return `<button type="button" class="idiom-cat-chip-v113 is-filter ${allMeta.cls} ${ui.idiomCategory === 'all' ? 'is-active' : ''}" data-idiom-cat="all">${allMeta.svg}<span>Mọi chủ đề</span></button>`;
            })()}
            ${IDIOM_CATEGORIES.map(cat => {
              const cm = getIdiomCatMeta(cat);
              return `<button type="button" class="idiom-cat-chip-v113 is-filter ${cm.cls} ${ui.idiomCategory === cat.id ? 'is-active' : ''}" data-idiom-cat="${cat.id}">${cm.svg}<span>${escapeHtml(cm.label)}</span></button>`;
            }).join('')}
          </div>
        ` : ''}
      </section>

      ${reviewPanelHtml}

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:36px;margin-bottom:8px;">🦉</div>
          <h3 style="margin:0 0 8px;">Chưa có thành ngữ nào khớp bộ lọc!</h3>
          <button type="button" class="btn-3d btn-indigo btn-sm" data-idiom-level="all" data-idiom-cat="all">Xem lại tất cả 100 thành ngữ</button>
        </div>
      ` : `
        ${activeList.length > 0 ? `
          <div class="idiom-grid">
            ${activeList.map(renderIdiomCard).join('')}
          </div>
        ` : `
          <div class="card" style="text-align:center;padding:24px 18px;background:var(--green-soft);border-color:var(--green);">
            <div style="font-size:28px;margin-bottom:4px;">🎉</div>
            <div style="font-weight:900;font-size:15.5px;color:var(--green-text);">Bạn đã nhớ hết toàn bộ thành ngữ trong mục này!</div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Các câu đã nhớ đang nằm gọn bên dưới — bấm <strong>🔁 Review đã nhớ</strong> để ôn nhanh nhé.</div>
          </div>
        `}

        ${rememberedList.length > 0 ? `
          <div class="idiom-remembered-divider">
            <span>✅ Đã nhớ (${rememberedList.length} câu) — Tự động làm xám nhẹ và xếp xuống cuối</span>
            <button type="button" class="btn-3d btn-white btn-sm" data-idiom-open-review="1" style="padding:4px 10px;font-size:11.5px;">🔁 Ôn nhanh</button>
          </div>
          <div class="idiom-grid">
            ${rememberedList.map(renderIdiomCard).join('')}
          </div>
        ` : ''}
      `}
      ${renderIdiomModal()}
    </div>
  `;
}

function renderAiCoachSection(lesson) {
  const sess = getAiSession(lesson.id);
  const scenario = lesson.aiScenario;
  const totalTurns = sess.maxTurns || 4;
  const savedKey = getSavedGeminiKey();
  const savedModel = getSavedGeminiModel();
  const hasKey = !!savedKey;

  const userMsgs = sess.messages.filter(m => m.role === 'user' && m.feedback);
  const avgPron = userMsgs.length ? (userMsgs.reduce((s, m) => s + m.feedback.scorePron, 0) / userMsgs.length).toFixed(1) : '0';
  const avgVocab = userMsgs.length ? (userMsgs.reduce((s, m) => s + m.feedback.scoreVocab, 0) / userMsgs.length).toFixed(1) : '0';
  const avgGram = userMsgs.length ? (userMsgs.reduce((s, m) => s + m.feedback.scoreGrammar, 0) / userMsgs.length).toFixed(1) : '0';

  return `
    <div class="ai-coach-box" id="ai-coach-section">
      <div class="toolbar-row">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:17px;font-weight:900;color:var(--indigo-text);">5️⃣ 🎙️ Trò chuyện trực tiếp với Gemini AI (${totalTurns} lượt thật)</h3>
            <span class="badge ${hasKey ? 'badge-green' : 'badge-amber'}">${hasKey ? `✨ Đã kết nối ${escapeHtml(savedModel)}` : '🔑 Cần nhập Gemini API Key'}</span>
          </div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
            Vai trò AI: <strong>${escapeHtml(scenario?.role || 'Bạn giao tiếp người Mỹ')}</strong> · Phản hồi thật theo đúng câu bạn nói, nhận xét chi tiết <strong>Điểm tốt → Phát âm → Từ vựng → Ngữ pháp</strong>!
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${hasKey ? `<button type="button" class="btn-3d btn-white btn-sm" data-ai-toggle-key="${lesson.id}">⚙️ Đổi API Key</button>` : ''}
          ${sess.started ? `<button type="button" class="btn-3d btn-white btn-sm" data-ai-restart="${lesson.id}">🔄 Bắt đầu lại</button>` : ''}
        </div>
      </div>

      ${(!hasKey || sess.showKeyConfig) ? `
        <div style="padding:14px 16px;border-radius:16px;background:var(--surface);border:2px solid #a5b4fc;font-size:13px;" class="stack-md">
          <div style="font-weight:900;color:var(--indigo-text);">🔑 Kết nối Gemini API Key cá nhân của bạn</div>
          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;">
            Key của bạn chỉ lưu riêng trong <strong>trình duyệt của bạn</strong> (không bao giờ đẩy lên GitHub công khai). Lấy key miễn phí tại <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--indigo-text);font-weight:800;">Google AI Studio</a> rồi dán vào bên dưới:
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input id="gemini-key-input" type="password" class="input-field" style="flex:1;min-width:220px;" placeholder="Dán Gemini API Key (AIzaSy...)..." value="${escapeHtml(savedKey)}">
            <button type="button" class="btn-3d btn-green btn-sm" data-ai-save-key="${lesson.id}" ${sess.testingKey ? 'disabled' : ''}>
              ${sess.testingKey ? '⏳ Đang kiểm tra...' : '✅ Kiểm tra & Lưu Key'}
            </button>
          </div>
          ${hasKey ? `<div><button type="button" class="btn-3d btn-white btn-sm" style="color:var(--rose-text);font-size:11.5px;padding:4px 10px;" data-ai-clear-key="${lesson.id}">🗑️ Xóa Key khỏi trình duyệt này</button></div>` : ''}
        </div>
      ` : ''}

      ${sess.errorMsg ? `
        <div class="hino-ai-fallback-bar">
          <span>⚠️ Não AI tạm gián đoạn: ${escapeHtml(sess.errorMsg)}</span>
          <button type="button" class="hino-ai-reactivate-btn" data-ai-retry-comm="${escapeHtml(lesson.id)}" ${sess.evaluating ? 'disabled' : ''}>🧠 Kích hoạt lại não AI</button>
        </div>
      ` : ''}

      ${!hasKey ? '' : !sess.started ? `
        <div style="text-align:center;padding:22px 14px;background:var(--surface);border-radius:18px;border:2px dashed #a5b4fc;" class="stack-md">
          <div style="font-size:40px;">🎙️✨</div>
          <div style="font-weight:900;font-size:16px;">Sẵn sàng trò chuyện tiếng Anh thật với Gemini AI?</div>
          <div style="font-size:13px;color:var(--text-secondary);max-width:540px;margin:0 auto;">
            Gemini sẽ tự mở lời bằng giọng Nam Anh-Mỹ, lắng nghe câu trả lời thật của bạn, phân tích cụ thể từng từ về <strong>Điểm tốt → Phát âm → Từ vựng → Ngữ pháp</strong> và trò chuyện tiếp tự nhiên!
          </div>
          <div>
            <button type="button" class="btn-3d btn-green btn-lg" data-ai-start="${lesson.id}" ${sess.evaluating ? 'disabled' : ''}>
              ${sess.evaluating ? '⏳ Gemini đang mở lời...' : '▶ Bắt đầu trò chuyện thật với Gemini'}
            </button>
          </div>
        </div>
      ` : `
        <!-- Real Multi-Turn Chat Feed -->
        <div class="ai-chat-feed" id="ai-chat-feed">
          ${sess.messages.map(m => {
            if (m.role === 'ai') {
              return `
                <div class="ai-bubble from-ai">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                    <span class="badge badge-indigo">✨ Gemini AI${m.turn ? ` · Lượt ${m.turn}/${totalTurns}` : ' · Kết phiên'}</span>
                    <div style="display:flex;gap:4px;">
                      <button type="button" class="icon-btn" style="width:28px;height:28px;" data-speak="${escapeHtml(m.en)}" title="Nghe giọng Nam Anh-Mỹ">
                        <i data-lucide="volume-2" width="14" height="14"></i>
                      </button>
                      <button type="button" class="btn-3d btn-amber btn-sm" style="padding:2px 7px;font-size:10.5px;" data-shadow="${escapeHtml(m.en)}" title="Shadowing câu của AI">🔁</button>
                    </div>
                  </div>
                  <div style="font-weight:800;font-size:14.5px;">${escapeHtml(m.en)}</div>
                  ${m.vi ? `<div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">→ ${escapeHtml(m.vi)}</div>` : ''}
                  ${m.hint ? `<div style="font-size:12px;color:var(--sky-text);font-weight:700;margin-top:4px;">💡 Gợi ý: ${escapeHtml(m.hint)}</div>` : ''}
                </div>
              `;
            }
            const fb = m.feedback;
            return `
              <div class="ai-bubble from-user">
                <div style="font-size:11px;opacity:0.85;font-weight:800;margin-bottom:2px;">${m.viaMic ? '🎙️ Bạn đã nói:' : '⌨️ Bạn đã trả lời:'}</div>
                <div style="font-weight:800;font-size:14.5px;">"${escapeHtml(m.text)}"</div>
              </div>
              ${fb ? `
                <div class="ai-feedback-card fade-in">
                  <div class="ai-score-row">
                    <span class="badge badge-green">🎤 Phát âm: ${fb.scorePron}/10</span>
                    <span class="badge badge-indigo">📚 Từ vựng: ${fb.scoreVocab}/10</span>
                    <span class="badge badge-sky">📐 Ngữ pháp: ${fb.scoreGrammar}/10</span>
                  </div>
                  <div><strong style="color:var(--green-text);">🌟 Điểm tốt:</strong> ${escapeHtml(fb.good)}</div>
                  <div><strong style="color:var(--indigo-text);">🎤 Phát âm:</strong> ${escapeHtml(fb.pronunciation)}</div>
                  <div><strong style="color:var(--amber-text);">📚 Từ vựng:</strong> ${escapeHtml(fb.vocabulary)}</div>
                  <div><strong style="color:var(--rose-text);">📐 Ngữ pháp:</strong> ${escapeHtml(fb.grammar)}</div>
                  <div style="padding:8px 10px;border-radius:11px;background:var(--indigo-soft);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                    <div><strong>✨ Cách nói tự nhiên như người Mỹ:</strong> "${escapeHtml(fb.betterVersion)}"</div>
                    <div style="display:flex;gap:5px;">
                      <button type="button" class="btn-3d btn-sky btn-sm" style="padding:3px 9px;font-size:11px;" data-speak="${escapeHtml(fb.betterVersion)}">🔊 Nghe mẫu</button>
                      <button type="button" class="btn-3d btn-amber btn-sm" style="padding:3px 9px;font-size:11px;" data-shadow="${escapeHtml(fb.betterVersion)}">🔁 Shadow</button>
                    </div>
                  </div>
                </div>
              ` : ''}
            `;
          }).join('')}
        </div>

        ${sess.finished ? `
          <div class="animate-pop stack-md" style="padding:18px;border-radius:18px;background:var(--green-soft);border:2px solid var(--green);">
            <div style="text-align:center;">
              <div style="font-size:34px;">🏆</div>
              <div style="font-weight:900;font-size:18px;color:var(--green-text);">Hoàn thành phiên trò chuyện thật với Gemini AI! (+30 XP)</div>
              <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0;">
                <span class="badge badge-green">🎤 TB Phát âm: ${avgPron}/10</span>
                <span class="badge badge-indigo">📚 TB Từ vựng: ${avgVocab}/10</span>
                <span class="badge badge-sky">📐 TB Ngữ pháp: ${avgGram}/10</span>
              </div>
            </div>
            ${sess.sessionSummary ? `<div style="padding:11px 13px;border-radius:12px;background:var(--surface);font-size:13px;line-height:1.55;"><strong>📋 Nhận xét tổng kết từ Gemini:</strong> ${escapeHtml(sess.sessionSummary)}</div>` : ''}
            <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button type="button" class="btn-3d btn-indigo btn-sm" data-ai-extend="${lesson.id}">💬 Trò chuyện thêm 2 lượt</button>
              <button type="button" class="btn-3d btn-green btn-sm" data-ai-restart="${lesson.id}">🔄 Bắt đầu cuộc hội thoại mới</button>
            </div>
          </div>
        ` : `
          <!-- Live Mic & Text Input Bar -->
          <div class="stack-md" style="padding:12px;border-radius:16px;background:var(--surface);border:2px solid var(--border);">
            ${sess.listening ? `
              <div style="font-size:13px;font-weight:800;color:var(--rose-text);line-height:1.5;">
                🔴 Đang thu giọng nói (không tự ngắt khi bạn dừng suy nghĩ — bấm <strong>⏹ Ngưng & ghi nhận</strong> khi nói xong):
                <div style="margin-top:5px;padding:8px 11px;border-radius:10px;background:var(--surface-subtle);border:1.5px solid var(--border);color:var(--text-primary);font-size:14px;" class="en-text">
                  ${sess.interimText ? `“${escapeHtml(sess.interimText)}”` : '<span style="color:var(--text-muted);font-weight:600;">(Hãy nói tự nhiên bằng tiếng Anh — micro sẽ giữ mở cho tới khi bạn bấm Ngưng...)</span>'}
                </div>
              </div>
            ` : sess.evaluating ? `
              <div style="font-size:13px;font-weight:800;color:var(--indigo-text);">⏳ Gemini AI đang phân tích câu nói của bạn & chuẩn bị phản hồi thật...</div>
            ` : sess.pendingVoice ? `
              <div class="voice-confirm-box animate-pop">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <span style="font-size:12.5px;font-weight:900;color:var(--indigo-text);">🎙️ Đã ghi nhận câu nói — Kiểm tra trước khi gửi:</span>
                  <span class="badge badge-sky">🎯 Độ rõ nhận diện: ${Math.round((sess.pendingVoice.confidence || 0.85) * 100)}%</span>
                </div>
                <textarea id="ai-voice-confirm-input" class="voice-confirm-transcript en-text" rows="2" data-ai-voice-edit="${lesson.id}" placeholder="Chỉnh sửa câu tiếng Anh trước khi gửi...">${escapeHtml(sess.pendingVoice.text)}</textarea>
                <div style="font-size:12px;color:var(--text-secondary);font-weight:700;">
                  Bạn có thể <strong>chỉnh sửa trực tiếp ký tự</strong> trong ô trên nếu AI nghe nhầm dấu câu/từ, rồi bấm <strong>Xác nhận gửi kết quả</strong> hoặc <strong>Nói lại</strong>!
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:2px;">
                  <button type="button" class="btn-3d btn-green btn-sm" data-ai-confirm-voice="${lesson.id}">✅ Xác nhận gửi kết quả</button>
                  <button type="button" class="btn-3d btn-amber btn-sm" data-ai-retry-voice="${lesson.id}">🔄 Nói lại</button>
                  <button type="button" id="ai-voice-speak-preview" class="btn-3d btn-white btn-sm" data-speak="${escapeHtml(sess.pendingVoice.text)}" title="Nghe lại câu trong ô">🔊 Nghe câu này</button>
                  <button type="button" class="btn-3d btn-white btn-sm" data-ai-cancel-voice="${lesson.id}">✕ Hủy</button>
                </div>
              </div>
            ` : ''}

            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn-3d ${sess.listening ? 'mic-btn-recording' : 'btn-green'}" data-ai-mic="${lesson.id}" ${sess.evaluating ? 'disabled' : ''}>
                ${sess.listening ? '⏹ Ngưng & ghi nhận' : (sess.pendingVoice ? '🎙️ Nói lại câu khác' : '🎙️ Bấm để nói')}
              </button>
              <form id="ai-text-reply-form" data-ai-form="${lesson.id}" style="display:flex;gap:8px;flex:1;min-width:210px;">
                <input id="ai-reply-input" class="input-field" style="flex:1;" placeholder="Hoặc gõ câu trả lời tiếng Anh của bạn..." autocomplete="off" value="${escapeHtml(sess.draftText || '')}" ${sess.evaluating ? 'disabled' : ''}>
                <button type="submit" class="btn-3d btn-indigo btn-sm" ${sess.evaluating ? 'disabled' : ''}>Gửi →</button>
              </form>
            </div>
          </div>
        `}
      `}
    </div>
  `;
}

function renderCommDetail(lesson) {
  const isDone = state.completedComm.includes(lesson.id);
  const linkedDay = DAILY_PLAN.find(d => d.commId === lesson.id);

  return `
    <div class="stack-lg fade-in">
      <section class="card card-compact">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" id="comm-back-btn" class="btn-3d btn-white btn-sm">← Danh sách ${ALL_COMM_LESSONS.length} chủ đề</button>
            <span class="badge ${lesson.category === 'office' ? 'badge-sky' : 'badge-amber'}">
              ${lesson.category === 'office' ? '💼 Giao tiếp Văn phòng cơ bản' : '🏠 Giao tiếp Hằng ngày'}
            </span>
            ${linkedDay ? `<span class="badge badge-indigo">📅 Ngày ${linkedDay.day} trong lộ trình</span>` : ''}
          </div>
          <button type="button" class="btn-3d ${isDone ? 'btn-white' : 'btn-green'} btn-sm" data-complete-comm="${lesson.id}">
            ${isDone ? '✓ Đã hoàn thành bài này' : '✓ Hoàn thành bài giao tiếp (+25 XP)'}
          </button>
        </div>
      </section>

      <section class="card stack-md">
        <div>
          <div style="font-size:32px;margin-bottom:4px;">${lesson.icon}</div>
          <h2 style="margin:0;font-size:24px;font-weight:900;">${escapeHtml(lesson.title)}</h2>
          <p style="margin:4px 0 0;font-size:14px;color:var(--text-secondary);">${escapeHtml(lesson.subtitle)}</p>
        </div>

        <!-- 1. Core Basic Vocabulary (12 items) -->
        <div class="stack-md">
          <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--indigo-text);" class="capy-heading-row">${capyMini('camera')} 1️⃣ Từ vựng & Cụm từ cốt lõi (${lesson.vocab.length} mục)</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:10px;">
            ${lesson.vocab.map(v => {
              const posParts = splitPosList(v.pos);
              const existingWord = getAllVocab().find(x => x.word.toLowerCase() === v.word.toLowerCase());
              const existingPosSet = new Set(existingWord ? getWordAllPosList(existingWord) : []);
              const captureButtonsHtml = posParts.length > 1
                ? `<div class="comm-capture-split">${posParts.map(p => {
                    const hasP = existingPosSet.has(p);
                    return `<button type="button" class="comm-capture-pos-btn ${hasP ? 'is-captured' : ''}" data-quick-save-comm-word="${escapeHtml(v.word)}" data-quick-save-pos="${escapeHtml(p)}" data-quick-save-ipa="${escapeHtml(v.ipa || '')}" data-quick-save-meaning="${escapeHtml(v.meaning || '')}" data-quick-save-unit="${escapeHtml('Giao tiếp · ' + lesson.title)}" title="${hasP ? `Đã lưu loại từ (${p})` : `Bắt từ ở loại từ (${p})`}">${hasP ? '✓' : '⚡'} ${escapeHtml(p)}</button>`;
                  }).join('')}</div>`
                : `<button type="button" class="icon-btn" style="width:32px;height:32px;color:var(--green-text);" data-quick-save-comm-word="${escapeHtml(v.word)}" data-quick-save-pos="${escapeHtml(posParts[0] || 'phr')}" data-quick-save-ipa="${escapeHtml(v.ipa || '')}" data-quick-save-meaning="${escapeHtml(v.meaning || '')}" data-quick-save-unit="${escapeHtml('Giao tiếp · ' + lesson.title)}" title="Bắt từ này vào Kho Từ Vựng">${existingPosSet.has(posParts[0]) ? '✓' : '⚡'}</button>`;
              return `
              <div style="padding:12px 14px;border-radius:16px;background:var(--surface-subtle);border:2px solid var(--border);display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="en-text" style="font-weight:900;font-size:15px;">${escapeHtml(v.word)}</span>
                    ${v.pos ? `<span class="badge badge-indigo" style="font-size:10.5px;padding:2px 6px;">${escapeHtml(v.pos)}</span>` : ''}
                  </div>
                  <div style="font-family:monospace;font-size:12px;color:var(--indigo-text);margin-top:2px;">${escapeHtml(v.ipa)}</div>
                  <div style="font-size:13px;color:var(--text-secondary);margin-top:3px;font-weight:700;">${escapeHtml(v.meaning)}</div>
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
                  <button type="button" class="icon-btn" style="width:32px;height:32px;" data-speak="${escapeHtml(v.word)}" title="Nghe phát âm">
                    <i data-lucide="volume-2" width="15" height="15"></i>
                  </button>
                  ${captureButtonsHtml}
                </div>
              </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 2. Ready-to-Speak Patterns (8 items) -->
        <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
          <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--green-text);">2️⃣ Mẫu câu cơ bản dùng ngay (${lesson.patterns.length} mẫu câu)</h3>
          <div class="stack-md" style="gap:10px;">
            ${lesson.patterns.map((p, idx) => `
              <div style="padding:13px 15px;border-radius:16px;background:var(--surface-subtle);border:2px solid var(--border);display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                <div>
                  <div style="font-weight:900;font-size:14.5px;color:var(--text-primary);">${idx + 1}. ${escapeHtml(p.en)}</div>
                  <div style="font-size:13.5px;color:var(--indigo-text);font-weight:700;margin-top:2px;">→ ${escapeHtml(p.vi)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">💡 ${escapeHtml(p.note)}</div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap;">
                  <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(p.en)}">🔊 Nghe</button>
                  <button type="button" class="btn-3d btn-amber btn-sm" data-shadow="${escapeHtml(p.en)}" title="Nghe chuẩn → dừng 2s cho bạn nhại lại → nghe chậm">🔁 Shadow</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 3. Mini Dialogue (6 turns) -->
        <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
          <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--sky-text);">3️⃣ Hội thoại thực tế (${lesson.dialogue.length} lượt)</h3>
          <div class="stack-md" style="gap:8px;">
            ${lesson.dialogue.map(turn => `
              <div class="dialogue-line">
                <div class="dialogue-avatar" style="background:${turn.speaker === 'A' ? 'var(--indigo)' : 'var(--green)'};">${escapeHtml(turn.speaker)}</div>
                <div style="flex:1;">
                  <div style="font-weight:800;font-size:14px;">${escapeHtml(turn.en)}</div>
                  <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(turn.vi)}</div>
                </div>
                <div style="display:flex;gap:5px;flex-shrink:0;">
                  <button type="button" class="icon-btn" style="width:32px;height:32px;" data-speak="${escapeHtml(turn.en)}" title="Nghe giọng Nam Anh-Mỹ">
                    <i data-lucide="volume-2" width="15" height="15"></i>
                  </button>
                  <button type="button" class="btn-3d btn-amber btn-sm" style="padding:4px 8px;font-size:11px;" data-shadow="${escapeHtml(turn.en)}" title="Luyện Shadowing câu thoại này">🔁</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 4. 3-Question Reflex Check -->
        <div class="stack-md" style="padding-top:10px;border-top:2px dashed var(--border);">
          <h3 style="margin:0;font-size:16px;font-weight:900;">4️⃣ Luyện phản xạ nhanh (3 câu · +10 XP/câu)</h3>
          ${lesson.quiz.map((qObj, qi) => {
            const key = `${lesson.id}-${qi}`;
            const picked = ui.commQuizAnswers[key];
            const hasPicked = picked !== undefined;
            const isOk = picked === qObj.answer;
            return `
              <div style="padding:13px 15px;border-radius:16px;background:var(--surface-subtle);border:2px solid ${hasPicked ? (isOk ? 'var(--green)' : 'var(--rose)') : 'var(--border)'};">
                <div style="font-weight:800;font-size:14px;margin-bottom:8px;">${qi + 1}. ${escapeHtml(qObj.q)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  ${qObj.options.map((opt, oi) => {
                    let cls = 'btn-white';
                    if (hasPicked) {
                      if (oi === qObj.answer) cls = 'btn-green';
                      else if (oi === picked) cls = 'btn-rose';
                    }
                    return `<button type="button" class="btn-3d ${cls} btn-sm" data-comm-quiz="${lesson.id}" data-qi="${qi}" data-oi="${oi}" ${hasPicked ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${hasPicked ? `<div style="margin-top:8px;font-size:12.5px;font-weight:700;color:${isOk ? 'var(--green-text)' : 'var(--rose-text)'};">${isOk ? '✓ Chuẩn xác! ' : '✗ Chưa đúng! '}${escapeHtml(qObj.explain)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- 5. Interactive AI Voice Coach -->
        <div style="padding-top:10px;border-top:2px dashed var(--border);">
          ${renderAiCoachSection(lesson)}
        </div>

        <!-- 6. Quick Vocab Capture (AI Auto-Fill 5 Fields) -->
        <div style="padding-top:12px;border-top:2px dashed var(--border);" class="stack-md">
          <h3 style="margin:0;font-size:16px;font-weight:900;color:var(--green-text);" class="capy-heading-row">${capyMini('chef')} 6️⃣ ⚡ Bắt từ mới trong bài giao tiếp (AI tự điền đủ 5 mục)</h3>
          <div style="padding:14px 16px;border-radius:18px;background:var(--surface-subtle);border:2px solid var(--border);">
            ${renderQuickCapturePanel(null, `Giao tiếp · ${lesson.title}`)}
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ============================================================================
   TAB 4: FLASHCARDS (65 CORE WORDS + SRS)
   ============================================================================ */
function getFilteredVocab() {
  const all = getAllVocab();
  let list = all.filter(item => {
    const st = getVocabStatus(item.id);
    if (ui.fcStatus === 'weak') {
      const mStat = getVocabMasteryStat(item.id);
      if (!((Number(mStat.totalWrong) || 0) > 0 || (Number(mStat.masteredReviewWrongs) || 0) > 0)) return false;
    } else if (ui.fcStatus !== 'all' && st !== ui.fcStatus) return false;
    if (ui.fcSearch.trim()) {
      const q = ui.fcSearch.trim().toLowerCase();
      if (!`${item.word} ${item.meaning} ${item.tip || ''} ${item.unit || ''}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
  if (ui.fcOrderIds && ui.fcOrderIds.length) {
    const orderMap = new Map(ui.fcOrderIds.map((id, idx) => [id, idx]));
    list.sort((a, b) => (orderMap.get(a.id) ?? -1) - (orderMap.get(b.id) ?? -1));
  } else if (ui.fcSort === 'oldest') {
    list.sort((a, b) => a.id - b.id);
  } else if (ui.fcStatus === 'weak') {
    list.sort((a, b) => {
      const sa = getVocabMasteryStat(a.id), sb = getVocabMasteryStat(b.id);
      const wa = (Number(sa.totalWrong) || 0) + (Number(sa.masteredReviewWrongs) || 0) * 2;
      const wb = (Number(sb.totalWrong) || 0) + (Number(sb.masteredReviewWrongs) || 0) * 2;
      return wb - wa || b.id - a.id;
    });
  } else {
    list.sort((a, b) => b.id - a.id);
  }
  return list;
}

function statusBadgeHtml(st) {
  if (st === 'mastered') return '<span class="badge badge-green">✓ Đã thuộc</span>';
  if (st === 'learning') return '<span class="badge badge-amber">◐ Đang nhớ</span>';
  return '<span class="badge badge-slate">○ Chưa thuộc</span>';
}

function getFlashcardDeck() {
  return expandVocabToSenseItems(getFilteredVocab());
}



const IELTS_TOEIC_DRILLS = [
  { tag: 'TOEIC Part 5 · Giới từ', prompt: 'The success of the project depends ________ how well the team communicates.', options: ['on', 'in', 'at', 'of'], answer: 0, vi: 'Thành công của dự án phụ thuộc vào mức độ giao tiếp của cả nhóm.', tip: 'Cụm cố định: depend ON sth/sb (phụ thuộc vào). Rất hay ra trong TOEIC Part 5.' },
  { tag: 'TOEIC Part 5 · Động từ + V-ing', prompt: 'We look forward to ________ from you by the end of this week.', options: ['hearing', 'hear', 'heard', 'be heard'], answer: 0, vi: 'Chúng tôi mong nhận được phản hồi từ bạn vào cuối tuần này.', tip: 'Bẫy kinh điển TOEIC/IELTS: "look forward to" có "to" là giới từ → sau nó luôn là V-ing!' },
  { tag: 'TOEIC Part 5 · Liên từ', prompt: '________ the heavy rain, the outdoor event started on schedule.', options: ['Despite', 'Although', 'Because', 'However'], answer: 0, vi: 'Mặc dù trời mưa to, sự kiện ngoài trời vẫn bắt đầu đúng lịch.', tip: 'Despite + Cụm danh từ (the heavy rain), còn Although + Mệnh đề (S + V).' },
  { tag: 'TOEIC Part 5 · Từ loại', prompt: 'Ms. Linh is ________ for managing all client accounts in Ho Chi Minh City.', options: ['responsible', 'responsibility', 'responsibly', 'respond'], answer: 0, vi: 'Chị Linh chịu trách nhiệm quản lý toàn bộ khách hàng tại TP.HCM.', tip: 'Sau động từ "is" cần tính từ: be responsible FOR + V-ing/N (chịu trách nhiệm về).' },
  { tag: 'IELTS Paraphrase', prompt: 'In IELTS Reading, "a sharp rise in electricity costs" is closest in meaning to:', options: ['a rapid increase in power bills', 'a slight drop in energy use', 'a stable price for fuel', 'a delayed payment for utilities'], answer: 0, vi: '"a sharp rise" = tăng mạnh/nhanh, "electricity costs" = hóa đơn tiền điện.', tip: 'IELTS Reading luôn dùng paraphrase: sharp rise = rapid increase; electricity costs = power bills.' },
  { tag: 'TOEIC Part 5 · Collocation', prompt: 'Before signing the contract, please ________ attention to the delivery terms.', options: ['pay', 'make', 'do', 'take'], answer: 0, vi: 'Trước khi ký hợp đồng, vui lòng chú ý đến các điều khoản giao hàng.', tip: 'Cụm cố định: pay attention to (chú ý tới) — không dùng make/do.' },
  { tag: 'TOEIC Part 5 · Giới từ', prompt: 'Over 40 candidates applied ________ the marketing coordinator position.', options: ['for', 'to', 'at', 'with'], answer: 0, vi: 'Hơn 40 ứng viên đã nộp đơn cho vị trí điều phối viên marketing.', tip: 'Phân biệt nhanh: apply FOR a job (vị trí) · apply TO a company (công ty).' },
  { tag: 'IELTS Writing · Từ nối', prompt: 'Traffic congestion has worsened; ________, many commuters now prefer the metro.', options: ['as a result', 'in spite of', 'in addition to', 'even though'], answer: 0, vi: 'Kẹt xe ngày càng tệ hơn; kết quả là nhiều người đi làm nay chọn tàu điện.', tip: 'Dùng "as a result" / "consequently" để nối nguyên nhân → kết quả cực ăn điểm IELTS Writing.' },
  { tag: 'TOEIC Part 5 · Bẫy thì', prompt: 'The quarterly sales report ________ by the finance team yesterday afternoon.', options: ['was finalized', 'finalized', 'is finalizing', 'has finalized'], answer: 0, vi: 'Báo cáo doanh số quý đã được phòng tài chính hoàn thiện chiều hôm qua.', tip: 'Có "by the finance team" (bị động) + "yesterday" (quá khứ đơn) → was finalized.' },
  { tag: 'TOEIC Part 5 · Ngữ cảnh', prompt: 'All employees must submit their travel ________ before Friday to get reimbursed.', options: ['receipts', 'recipes', 'receptions', 'recitals'], answer: 0, vi: 'Toàn bộ nhân viên phải nộp hóa đơn công tác trước thứ Sáu để được hoàn tiền.', tip: 'Bẫy từ gần âm TOEIC: receipt (hóa đơn) ≠ recipe (công thức nấu ăn).' },
  { tag: 'IELTS Listening · Paraphrase', prompt: 'Speaker says: "We had to put off the workshop until next month." What happened?', options: ['The workshop was postponed.', 'The workshop was cancelled forever.', 'The workshop started earlier.', 'The workshop moved online.'], answer: 0, vi: '"put off" = trì hoãn sang lúc khác = postpone.', tip: 'Cụm động từ vàng IELTS: put off = postpone (hoãn lại) ≠ call off = cancel (hủy hẳn).' },
  { tag: 'TOEIC Part 5 · Cụm cố định', prompt: 'The manager is currently away, so Minh is ________ charge of the office.', options: ['in', 'on', 'at', 'under'], answer: 0, vi: 'Quản lý hiện đang đi vắng nên Minh đang phụ trách văn phòng.', tip: 'Cụm cố định: be IN charge of sth (phụ trách việc gì).' },
  { tag: 'TOEIC Part 5 · Từ loại', prompt: 'The new cooling system runs much more ________ than the old model.', options: ['efficiently', 'efficient', 'efficiency', 'efficiencies'], answer: 0, vi: 'Hệ thống làm mát mới vận hành hiệu quả hơn nhiều so với mẫu cũ.', tip: 'Bổ nghĩa cho động từ thường "runs" cần trạng từ đuôi -ly → efficiently.' },
  { tag: 'IELTS Paraphrase', prompt: 'Which phrase best paraphrases "reduce the amount of waste we produce"?', options: ['cut down on household garbage', 'run out of storage space', 'come up with a new product', 'take up a new hobby'], answer: 0, vi: '"cut down on" = cắt giảm = reduce.', tip: 'IELTS rất thích đổi động từ học thuật (reduce) sang phrasal verb (cut down on).' },
  { tag: 'TOEIC Part 5 · Ngữ cảnh', prompt: 'Could you please ________ that the meeting room projector is working properly?', options: ['ensure', 'insure', 'assure', 'endure'], answer: 0, vi: 'Bạn vui lòng đảm bảo máy chiếu phòng họp đang hoạt động bình thường nhé.', tip: 'Phân biệt kinh điển: ensure + that (đảm bảo điều gì) · insure (mua bảo hiểm) · assure + sb (trấn an ai).' },
  { tag: 'TOEIC Part 5 · Động từ', prompt: 'The HR department decided to ________ a survey on remote work satisfaction.', options: ['conduct', 'make', 'say', 'build'], answer: 0, vi: 'Phòng Nhân sự quyết định tiến hành một khảo sát về mức độ hài lòng khi làm việc từ xa.', tip: 'Collocation chuẩn TOEIC/IELTS: conduct / carry out a survey (tiến hành khảo sát).' },
  { tag: 'TOEIC Part 5 · Giới từ thời gian', prompt: 'The train arrived right ________ time, even though the weather was terrible.', options: ['on', 'at', 'by', 'for'], answer: 0, vi: 'Chuyến tàu đến đúng giờ dù thời tiết rất xấu.', tip: 'on time = đúng giờ theo lịch trình · in time = kịp lúc trước khi quá muộn.' },
  { tag: 'IELTS Reading · Collocation', prompt: 'Regular exercise plays a vital ________ in maintaining mental health.', options: ['role', 'rule', 'roll', 'route'], answer: 0, vi: 'Tập thể dục đều đặn đóng vai trò thiết yếu trong việc duy trì sức khỏe tinh thần.', tip: 'Cụm tủ IELTS Writing & Reading: play a vital/crucial role in + V-ing.' },
  { tag: 'TOEIC Part 5 · Nguyên nhân', prompt: 'Flight VN240 was delayed ________ technical maintenance.', options: ['due to', 'because', 'since', 'although'], answer: 0, vi: 'Chuyến bay VN240 bị hoãn do bảo trì kỹ thuật.', tip: 'due to / because of + Cụm danh từ (technical maintenance); because/since + Mệnh đề.' },
  { tag: 'TOEIC Part 5 · Ngữ cảnh', prompt: 'Customers who book early are ________ for a 15% discount.', options: ['eligible', 'capable', 'available', 'suitable'], answer: 0, vi: 'Khách hàng đặt sớm đủ điều kiện nhận ưu đãi giảm 15%.', tip: 'Cụm cực hay gặp TOEIC: be eligible FOR sth (đủ điều kiện hưởng quyền lợi gì).' },
  { tag: 'IELTS Speaking/Listening', prompt: 'If someone says "I can\'t make it to dinner tonight", what do they mean?', options: ['They cannot attend dinner tonight.', 'They do not know how to cook.', 'They forgot to book a table.', 'They already ate dinner.'], answer: 0, vi: '"can\'t make it" = không thể tham dự/có mặt được.', tip: 'Cụm giao tiếp & IELTS Listening Part 1 cực phổ biến: make it = đến dự được.' },
  { tag: 'TOEIC Part 5 · Giới từ', prompt: 'Good insulation prevents heat ________ entering the building.', options: ['from', 'to', 'with', 'against'], answer: 0, vi: 'Cách nhiệt tốt giúp ngăn nhiệt truyền vào bên trong tòa nhà.', tip: 'Cấu trúc cố định: prevent sb/sth FROM + V-ing (ngăn không cho làm gì).' },
  { tag: 'TOEIC Part 5 · Từ loại', prompt: 'Thank you for your prompt ________ to our quotation request.', options: ['response', 'respond', 'responsive', 'responsively'], answer: 0, vi: 'Cảm ơn bạn đã phản hồi nhanh chóng yêu cầu báo giá của chúng tôi.', tip: 'Sau tính từ sở hữu + tính từ (your prompt ___) cần danh từ → response.' },
  { tag: 'IELTS Paraphrase', prompt: 'In IELTS, "affordable housing" is most closely paraphrased as:', options: ['reasonably priced homes', 'luxury apartments', 'temporary shelters', 'empty buildings'], answer: 0, vi: 'affordable = giá cả phải chăng = reasonably priced.', tip: 'Từ vựng lõi IELTS Band 6.5+: affordable = reasonably priced / within one\'s budget.' },
  { tag: 'TOEIC Part 5 · Liên từ', prompt: 'Please let us know ________ you need any technical support during installation.', options: ['whether', 'despite', 'however', 'during'], answer: 0, vi: 'Vui lòng cho chúng tôi biết liệu bạn có cần hỗ trợ kỹ thuật trong quá trình lắp đặt không.', tip: 'whether (+ mệnh đề) = liệu có... hay không, cực hay gặp trong email công việc TOEIC.' },
  { tag: 'TOEIC Part 5 · Từ loại', prompt: 'The hotel offers a ________ shuttle bus to the airport every 30 minutes.', options: ['complimentary', 'compliment', 'complimented', 'complimenting'], answer: 0, vi: 'Khách sạn cung cấp xe trung chuyển miễn phí ra sân bay mỗi 30 phút.', tip: 'Từ tủ TOEIC: complimentary (adj) = miễn phí (free of charge), khác với compliment (lời khen).' },
  { tag: 'IELTS Reading · Paraphrase', prompt: 'In IELTS Reading, "a significant decline in air quality" means:', options: ['air pollution has become much worse', 'the air has become noticeably cleaner', 'weather forecasts are less accurate', 'more trees were planted in the city'], answer: 0, vi: 'decline in air quality = chất lượng không khí suy giảm = ô nhiễm nặng hơn.', tip: 'IELTS Reading hay đổi danh từ (decline in quality) thành câu diễn giải (become much worse).' },
  { tag: 'TOEIC Part 5 · Giới từ', prompt: 'All safety guidelines must be followed in accordance ________ local regulations.', options: ['with', 'to', 'by', 'for'], answer: 0, vi: 'Mọi hướng dẫn an toàn phải được tuân thủ theo đúng quy định địa phương.', tip: 'Cụm cố định TOEIC 700+: in accordance WITH = tuân theo, phù hợp với.' },
  { tag: 'TOEIC Part 5 · Động từ', prompt: 'The committee will ________ the final proposal at Friday morning meeting.', options: ['review', 'revise to', 'look', 'listen'], answer: 0, vi: 'Ủy ban sẽ xem xét bản đề xuất cuối cùng vào cuộc họp sáng thứ Sáu.', tip: 'review + N (xem xét, rà soát) là ngoại động từ đi thẳng với tân ngữ không cần giới từ.' },
  { tag: 'IELTS Writing · Collocation', prompt: 'Governments should ________ strict measures to protect the environment.', options: ['implement', 'make', 'do', 'say'], answer: 0, vi: 'Chính phủ nên triển khai các biện pháp nghiêm ngặt để bảo vệ môi trường.', tip: 'Collocation ăn điểm IELTS Writing Task 2: implement / take / adopt measures.' },
  { tag: 'TOEIC Part 5 · Mệnh đề quan hệ', prompt: 'The engineer ________ designed this HVAC system won a national award.', options: ['who', 'which', 'whose', 'whom'], answer: 0, vi: 'Kỹ sư người đã thiết kế hệ thống HVAC này đã giành giải thưởng quốc gia.', tip: 'Thay cho danh từ chỉ người (The engineer) và làm chủ ngữ cho động từ "designed" → dùng who.' },
  { tag: 'TOEIC Part 5 · Ngữ cảnh', prompt: 'Due to high demand, the new laptop model is temporarily out of ________.', options: ['stock', 'order', 'reach', 'date'], answer: 0, vi: 'Do nhu cầu cao, mẫu laptop mới hiện tạm thời hết hàng.', tip: 'Phân biệt nhanh TOEIC: out of stock (hết hàng) · out of order (bị hỏng) · out of date (lỗi thời).' },
  { tag: 'IELTS Listening · Paraphrase', prompt: 'If a speaker says "entry is free of charge for students", what does it mean?', options: ['Students do not have to pay to enter.', 'Students must charge their phones.', 'Students get a 50% discount.', 'Only students can enter the hall.'], answer: 0, vi: 'free of charge = miễn phí = không phải trả tiền.', tip: 'IELTS Listening Part 1 thường đổi "free of charge" ↔ "no fee" / "do not have to pay".' },
  { tag: 'TOEIC Part 5 · So sánh', prompt: 'This quarter revenue is considerably ________ than last year.', options: ['higher', 'high', 'highest', 'highly'], answer: 0, vi: 'Doanh thu quý này cao hơn đáng kể so với năm ngoái.', tip: 'Có "than" → so sánh hơn (higher). Trạng từ "considerably" đứng trước để nhấn mạnh mức độ.' },
  { tag: 'TOEIC Part 5 · Giới từ', prompt: 'We apologize ________ any inconvenience caused by the system upgrade.', options: ['for', 'about', 'to', 'with'], answer: 0, vi: 'Chúng tôi xin lỗi vì mọi bất tiện gây ra do việc nâng cấp hệ thống.', tip: 'Cấu trúc chuẩn email TOEIC: apologize TO sb FOR sth (xin lỗi ai vì việc gì).' },
  { tag: 'IELTS Speaking/Reading', prompt: 'Which phrase is closest in meaning to "on a regular basis"?', options: ['frequently and consistently', 'only once in a while', 'at the last minute', 'by complete accident'], answer: 0, vi: 'on a regular basis = thường xuyên, đều đặn.', tip: 'Cụm ghi điểm IELTS Speaking & Reading: on a regular basis = regularly / frequently.' },
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "The new branch is conveniently located ________ walking distance of the central station.", "options": ["within", "between", "among", "along"], "answer": 0, "vi": "Chi nhánh mới nằm thuận tiện trong khoảng cách đi bộ tới ga trung tâm.", "tip": "Cụm cố định TOEIC: within walking distance of (trong phạm vi đi bộ tới)."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "Ms. Trang has been promoted to senior manager in recognition ________ her outstanding results.", "options": ["of", "for", "with", "at"], "answer": 0, "vi": "Chị Trang được thăng chức quản lý cấp cao để ghi nhận thành tích xuất sắc.", "tip": "Cụm tủ TOEIC 750+: in recognition OF sth (nhằm ghi nhận điều gì)."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "All workshop participants are required to sign ________ at the reception desk.", "options": ["in", "on", "at", "up to"], "answer": 0, "vi": "Toàn bộ người tham gia hội thảo phải ký tên điểm danh tại quầy lễ tân.", "tip": "sign in = đăng ký có mặt/điểm danh khi đến nơi · sign up (for) = đăng ký tham gia trước."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "The shipment will arrive no later ________ 5:00 PM this Thursday.", "options": ["than", "then", "until", "by"], "answer": 0, "vi": "Lô hàng sẽ đến chậm nhất là 5 giờ chiều thứ Năm tuần này.", "tip": "Cụm cố định: no later THAN + mốc thời gian (chậm nhất là)."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "Our customer service team is committed ________ resolving every complaint within 24 hours.", "options": ["to", "for", "with", "in"], "answer": 0, "vi": "Đội ngũ CSKH cam kết giải quyết mọi khiếu nại trong vòng 24 giờ.", "tip": "Bẫy kinh điển: be committed TO + V-ing (cam kết làm gì — to là giới từ)."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "The accounting software is fully compatible ________ both Windows and macOS.", "options": ["with", "to", "for", "by"], "answer": 0, "vi": "Phần mềm kế toán tương thích hoàn toàn với cả Windows và macOS.", "tip": "Cụm cố định: be compatible WITH sth (tương thích với)."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "Please refrain ________ using mobile phones inside the recording studio.", "options": ["from", "of", "against", "off"], "answer": 0, "vi": "Vui lòng hạn chế/tránh sử dụng điện thoại di động trong phòng thu.", "tip": "Cụm trang trọng rất hay gặp trong biển báo TOEIC: refrain FROM + V-ing."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "The annual budget was approved subject ________ a few minor revisions.", "options": ["to", "for", "with", "under"], "answer": 0, "vi": "Ngân sách năm đã được phê duyệt với điều kiện chỉnh sửa vài chi tiết nhỏ.", "tip": "Cụm hợp đồng TOEIC: subject TO sth (tùy thuộc vào / chịu sự chi phối của)."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "Prior ________ launching the campaign, the team tested three different ad designs.", "options": ["to", "than", "of", "from"], "answer": 0, "vi": "Trước khi chạy chiến dịch, nhóm đã thử nghiệm ba mẫu quảng cáo khác nhau.", "tip": "prior TO + N/V-ing = before (trước khi) — cực hay ra trong TOEIC Part 5 & 6."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "Employees can access the training portal regardless ________ their current department.", "options": ["of", "to", "from", "with"], "answer": 0, "vi": "Nhân viên có thể truy cập cổng đào tạo bất kể họ thuộc phòng ban nào.", "tip": "regardless OF + N/V-ing = bất kể, không phân biệt."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "The warranty covers all manufacturing defects ________ a period of two years.", "options": ["for", "during", "while", "since"], "answer": 0, "vi": "Bảo hành bao gồm mọi lỗi sản xuất trong thời hạn hai năm.", "tip": "for a period of + khoảng thời gian = trong thời hạn bao lâu."},
  {"tag": "TOEIC Part 5 · Giới từ", "prompt": "We are currently looking ________ a reliable supplier for commercial air conditioners.", "options": ["for", "at", "after", "into"], "answer": 0, "vi": "Chúng tôi hiện đang tìm kiếm nhà cung cấp uy tín cho điều hòa thương mại.", "tip": "Phân biệt nhanh: look FOR (tìm kiếm) · look INTO (điều tra) · look AFTER (chăm sóc)."},
  {"tag": "TOEIC Part 5 · Từ loại", "prompt": "The marketing director gave a very ________ presentation on next year's strategy.", "options": ["persuasive", "persuade", "persuasion", "persuasively"], "answer": 0, "vi": "Giám đốc marketing đã có bài thuyết trình rất thuyết phục về chiến lược năm tới.", "tip": "Giữa trạng từ 'very' và danh từ 'presentation' cần tính từ → persuasive."},
  {"tag": "TOEIC Part 5 · Từ loại", "prompt": "To ensure ________, all invoices must be double-checked before payment.", "options": ["accuracy", "accurate", "accurately", "accuracies"], "answer": 0, "vi": "Để đảm bảo độ chính xác, mọi hóa đơn phải được kiểm tra lại hai lần trước khi thanh toán.", "tip": "Sau ngoại động từ 'ensure' cần danh từ làm tân ngữ → accuracy."},
  {"tag": "TOEIC Part 5 · Từ loại", "prompt": "The new policy was ________ implemented across all regional branches.", "options": ["successfully", "successful", "success", "succeed"], "answer": 0, "vi": "Chính sách mới đã được triển khai thành công trên toàn bộ chi nhánh khu vực.", "tip": "Đứng giữa 'was' và phân từ 'implemented' (bị động) cần trạng từ → successfully."},
  {"tag": "TOEIC Part 5 · Từ loại", "prompt": "We appreciate your ________ in completing the customer satisfaction questionnaire.", "options": ["cooperation", "cooperate", "cooperative", "cooperatively"], "answer": 0, "vi": "Chúng tôi đánh giá cao sự hợp tác của bạn khi hoàn thành bảng khảo sát hài lòng.", "tip": "Sau tính từ sở hữu 'your' cần danh từ → cooperation."},
  {"tag": "TOEIC Part 5 · Từ loại", "prompt": "The renovated conference center can ________ up to 500 guests comfortably.", "options": ["accommodate", "accommodation", "accommodating", "accommodated"], "answer": 0, "vi": "Trung tâm hội nghị mới cải tạo có thể chứa thoải mái tới 500 khách.", "tip": "Sau động từ khuyết thiếu 'can' luôn là động từ nguyên mẫu → accommodate."},
  {"tag": "TOEIC Part 5 · Từ loại", "prompt": "Applicants must demonstrate strong ________ skills to lead international projects.", "options": ["analytical", "analyze", "analysis", "analytically"], "answer": 0, "vi": "Ứng viên phải thể hiện kỹ năng phân tích tốt để dẫn dắt các dự án quốc tế.", "tip": "Bổ nghĩa cho danh từ 'skills' cần tính từ → analytical (có tính phân tích)."},
  {"tag": "TOEIC Part 5 · Bẫy thì", "prompt": "By the time the CEO arrives, the technical team ________ the stage setup.", "options": ["will have completed", "completes", "completed", "is completing"], "answer": 0, "vi": "Vào lúc CEO đến nơi, đội kỹ thuật sẽ đã hoàn tất việc dựng sân khấu.", "tip": "Cấu trúc tủ TOEIC: By the time + Hiện tại đơn, S + will have + V3 (Tương lai hoàn thành)."},
  {"tag": "TOEIC Part 5 · Bẫy thì", "prompt": "Since opening its first showroom in 2018, the brand ________ over 10,000 units.", "options": ["has sold", "sold", "sells", "will sell"], "answer": 0, "vi": "Kể từ khi mở showroom đầu tiên năm 2018, thương hiệu đã bán hơn 10.000 thiết bị.", "tip": "Có 'Since + mốc quá khứ' → mệnh đề chính chia Hiện tại hoàn thành (has sold)."},
  {"tag": "TOEIC Part 5 · Điều kiện", "prompt": "________ you have any questions about the invoice, please contact our billing desk.", "options": ["Should", "Had", "Were", "Did"], "answer": 0, "vi": "Nếu bạn có bất kỳ thắc mắc nào về hóa đơn, vui lòng liên hệ bộ phận thanh toán.", "tip": "Đảo ngữ câu điều kiện loại 1 cực phổ biến trong TOEIC: Should + S + V(nguyên mẫu) = If S + V."},
  {"tag": "TOEIC Part 5 · Mệnh đề rút gọn", "prompt": "________ in 2012, the logistics firm now operates in twelve Asian countries.", "options": ["Founded", "Founding", "To found", "Found"], "answer": 0, "vi": "Được thành lập năm 2012, công ty logistics hiện hoạt động tại 12 quốc gia châu Á.", "tip": "Chủ ngữ 'the logistics firm' được thành lập (bị động) → rút gọn mệnh đề bằng V3 (Founded)."},
  {"tag": "TOEIC Part 5 · Đại từ", "prompt": "The technicians repaired the cooling unit ________ without calling external support.", "options": ["themselves", "their", "them", "they"], "answer": 0, "vi": "Các kỹ thuật viên đã tự mình sửa dàn lạnh mà không cần gọi hỗ trợ bên ngoài.", "tip": "Nhấn mạnh 'tự mình làm' → dùng đại từ phản thân khớp chủ ngữ số nhiều: themselves."},
  {"tag": "TOEIC Part 5 · Liên từ", "prompt": "The seminar will be held in Hall B ________ the renovation of Hall A is finished early.", "options": ["unless", "provided", "otherwise", "because of"], "answer": 0, "vi": "Hội thảo sẽ tổ chức ở Hội trường B trừ khi việc sửa Hội trường A xong sớm.", "tip": "unless = if ... not (trừ khi). Đọc nghĩa để không nhầm với provided (miễn là)."},
  {"tag": "TOEIC Part 5 · Liên từ", "prompt": "________ the prototype passed safety tests, mass production will begin in May.", "options": ["Now that", "Even if", "In spite of", "Whereas"], "answer": 0, "vi": "Vì bản mẫu đã vượt qua kiểm định an toàn, sản xuất hàng loạt sẽ bắt đầu tháng 5.", "tip": "Now that + mệnh đề = Bởi vì giờ đây (nhấn mạnh nguyên nhân vừa mới xảy ra)."},
  {"tag": "TOEIC Part 5 · Cấu trúc", "prompt": "It is essential that every visitor ________ a security badge at all times.", "options": ["wear", "wears", "wore", "wearing"], "answer": 0, "vi": "Điều thiết yếu là mọi khách tham quan phải đeo thẻ an ninh mọi lúc.", "tip": "Thức giả định (Subjunctive): It is essential/important/imperative that + S + V(nguyên mẫu không chia)."},
  {"tag": "TOEIC Part 5 · Từ hạn định", "prompt": "Only a ________ number of seats remain available for the keynote session.", "options": ["limited", "few", "little", "several"], "answer": 0, "vi": "Chỉ còn lại một số lượng ghế hạn chế cho phiên phát biểu chính.", "tip": "Cụm cố định: a limited number of + danh từ số nhiều (không dùng 'a few number of')."},
  {"tag": "TOEIC Part 5 · Từ hạn định", "prompt": "Neither the project manager nor the designers ________ satisfied with the first draft.", "options": ["were", "was", "is", "has been"], "answer": 0, "vi": "Cả quản lý dự án lẫn các nhà thiết kế đều không hài lòng với bản nháp đầu tiên.", "tip": "Neither A nor B → động từ chia theo chủ ngữ gần nhất B (the designers → số nhiều → were)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "The hotel staff were praised for their ________ service during the peak holiday season.", "options": ["attentive", "attended", "attention", "attendee"], "answer": 0, "vi": "Nhân viên khách sạn được khen ngợi vì sự phục vụ chu đáo vào mùa lễ cao điểm.", "tip": "attentive (adj) = chu đáo, tận tâm — tính từ rất hay xuất hiện trong bài review dịch vụ TOEIC."},
  {"tag": "TOEIC Part 5 · Từ dễ nhầm", "prompt": "Heavy traffic can seriously ________ delivery times during rush hour.", "options": ["affect", "effect", "effort", "afford"], "answer": 0, "vi": "Kẹt xe nặng có thể ảnh hưởng nghiêm trọng đến thời gian giao hàng giờ cao điểm.", "tip": "Bẫy kinh điển: affect (động từ: ảnh hưởng) ≠ effect (danh từ: tác động/hiệu quả)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "Please ________ the attached PDF before joining the budget review call.", "options": ["examine", "explain", "expose", "exceed"], "answer": 0, "vi": "Vui lòng xem kỹ file PDF đính kèm trước khi tham gia cuộc gọi duyệt ngân sách.", "tip": "examine = xem xét kỹ lưỡng (đồng nghĩa review/inspect)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "The airline will ________ passengers for hotel expenses caused by the overnight delay.", "options": ["reimburse", "reserve", "remind", "replace"], "answer": 0, "vi": "Hãng hàng không sẽ hoàn tiền chi phí khách sạn cho hành khách do chuyến bay trễ qua đêm.", "tip": "reimburse sb for sth = hoàn trả chi phí đã ứng trước (từ cực chuẩn TOEIC)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "To save electricity, all office monitors automatically switch to sleep mode when ________.", "options": ["idle", "ideal", "identical", "initial"], "answer": 0, "vi": "Để tiết kiệm điện, màn hình văn phòng tự chuyển sang chế độ ngủ khi không hoạt động.", "tip": "Phân biệt nhanh: idle (nhàn rỗi, không chạy) ≠ ideal (lý tưởng) ≠ identical (giống hệt)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "The updated contract will take ________ on the first day of next month.", "options": ["effect", "affect", "effort", "action"], "answer": 0, "vi": "Bản hợp đồng cập nhật sẽ có hiệu lực vào ngày đầu tiên của tháng tới.", "tip": "Cụm cố định TOEIC: take effect = come into effect (bắt đầu có hiệu lực)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "Sales of inverter air conditioners ________ expectations by more than 20 percent.", "options": ["exceeded", "succeeded", "proceeded", "conceded"], "answer": 0, "vi": "Doanh số điều hòa inverter đã vượt kỳ vọng hơn 20 phần trăm.", "tip": "Cụm tủ báo cáo kinh doanh: exceed expectations (vượt kỳ vọng)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "Mr. Nam was asked to ________ the weekly briefing while the director is abroad.", "options": ["chair", "sit", "hold on", "stand"], "answer": 0, "vi": "Anh Nam được nhờ chủ trì cuộc họp giao ban tuần khi giám đốc đi công tác nước ngoài.", "tip": "chair a meeting (động từ) = chủ trì cuộc họp — bẫy từ nhiều nghĩa rất hay gặp TOEIC."},
  {"tag": "TOEIC Part 5 · Từ dễ nhầm", "prompt": "The new employee adapted quickly to the fast-paced work ________.", "options": ["environment", "equipment", "appointment", "arrangement"], "answer": 0, "vi": "Nhân viên mới thích nghi nhanh chóng với môi trường làm việc nhịp độ cao.", "tip": "Collocation chuẩn: fast-paced work environment (môi trường làm việc năng động/nhịp độ nhanh)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "All confidential documents must be stored in a ________ cabinet.", "options": ["locked", "locking", "lockable to", "locks"], "answer": 0, "vi": "Mọi tài liệu mật phải được cất giữ trong tủ có khóa.", "tip": "a locked cabinet = tủ được khóa cẩn thận (quá khứ phân từ đóng vai trò tính từ)."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "We regret to inform you that the outdoor concert has been ________ due to lightning.", "options": ["called off", "put on", "turned up", "carried out"], "answer": 0, "vi": "Chúng tôi rất tiếc phải thông báo buổi hòa nhạc ngoài trời đã bị hủy do sấm sét.", "tip": "call off = cancel (hủy bỏ) · carry out = tiến hành · turn up = xuất hiện."},
  {"tag": "TOEIC Part 5 · Ngữ cảnh", "prompt": "The supplier promised to deliver the spare parts at short ________.", "options": ["notice", "note", "notify", "notion"], "answer": 0, "vi": "Nhà cung cấp hứa sẽ giao phụ tùng thay thế dù được báo gấp.", "tip": "Cụm cố định: at short notice = trong thời gian báo trước rất gấp."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "In IELTS Reading, 'urban residents are increasingly reliant on public transport' means:", "options": ["city dwellers depend more and more on buses and trains", "people in rural areas prefer driving private cars", "public transport fares have dropped significantly", "fewer commuters use the metro every year"], "answer": 0, "vi": "urban residents = city dwellers; increasingly reliant on = depend more and more on.", "tip": "Cặp paraphrase tủ IELTS: urban residents ↔ city dwellers; reliant on ↔ depend on."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "Which phrase best paraphrases 'a shortage of skilled labor'?", "options": ["not enough qualified workers", "too many university graduates", "high salaries for managers", "a rise in factory automation"], "answer": 0, "vi": "shortage = sự thiếu hụt (not enough); skilled labor = qualified workers.", "tip": "shortage / scarcity / lack of = not enough."},
  {"tag": "IELTS Listening · Paraphrase", "prompt": "Speaker says: 'The museum is undergoing refurbishment until June.' What is true?", "options": ["The museum is being renovated and repaired.", "The museum is moving to a new address.", "The museum has permanently closed down.", "The museum is hosting a free art show."], "answer": 0, "vi": "undergoing refurbishment = đang được tu sửa/cải tạo = being renovated.", "tip": "IELTS Listening hay dùng: refurbishment / renovation / restoration (tu sửa, nâng cấp)."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "In IELTS, 'detrimental to human health' is closest in meaning to:", "options": ["harmful to people's well-being", "beneficial for physical fitness", "unrelated to medical research", "essential for long life"], "answer": 0, "vi": "detrimental to = có hại cho = harmful to / damaging to.", "tip": "Từ vựng Band 7.0+: detrimental = harmful = adverse (gây hại)."},
  {"tag": "IELTS Listening · Paraphrase", "prompt": "Speaker says: 'Booking in advance is strongly advisable.' What should you do?", "options": ["Reserve a spot ahead of time.", "Pay in cash at the entrance.", "Arrive right when the doors close.", "Cancel your ticket before noon."], "answer": 0, "vi": "in advance = ahead of time (trước); strongly advisable = nên làm.", "tip": "Cặp từ vàng Listening Part 1 & 2: book in advance ↔ reserve ahead of time."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "Which option paraphrases 'the findings were inconclusive'?", "options": ["the study did not produce a clear answer", "the researchers proved their theory completely", "the data was stolen before publication", "the experiment cost too much money"], "answer": 0, "vi": "inconclusive = chưa đi đến kết luận rõ ràng = did not produce a clear answer.", "tip": "Tiền tố in- phủ định: conclusive (thuyết phục/rõ ràng) → inconclusive (chưa ngã ngũ)."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "In IELTS Reading, 'renewable energy sources are becoming more viable' means:", "options": ["clean power options are now more practical and feasible", "fossil fuels are cheaper than ever before", "solar panels can only work in deserts", "wind turbines are being banned worldwide"], "answer": 0, "vi": "viable = khả thi, có thể áp dụng thực tế = practical and feasible.", "tip": "viable = feasible = workable (từ xuất hiện cực nhiều ở IELTS Reading Passage 2–3)."},
  {"tag": "IELTS Listening · Paraphrase", "prompt": "Speaker says: 'We ran out of time to cover the final chapter.' What happened?", "options": ["There was not enough time left for the last chapter.", "The final chapter was skipped because it was easy.", "The class finished thirty minutes early.", "Everyone read the last chapter twice."], "answer": 0, "vi": "run out of time = hết thời gian = not enough time left.", "tip": "run out of sth = cạn kiệt, hết sạch (time, money, stock)."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "In IELTS, 'a surge in online shopping' is best paraphrased as:", "options": ["a sudden rapid growth in e-commerce", "a steady decline in digital payments", "stricter laws on retail stores", "higher shipping fees for parcels"], "answer": 0, "vi": "a surge in = sự tăng vọt đột ngột = a sudden rapid growth in.", "tip": "Nhóm từ tăng mạnh IELTS Writing Task 1 & Reading: surge / soar / skyrocket."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "What does 'ubiquitous smartphones' mean in an IELTS passage?", "options": ["smartphones that are found everywhere", "smartphones that are extremely expensive", "smartphones made from recycled plastic", "smartphones used only by engineers"], "answer": 0, "vi": "ubiquitous = có mặt ở khắp mọi nơi = found everywhere.", "tip": "ubiquitous (adj) = omnipresent / everywhere — từ ăn điểm cao trong IELTS."},
  {"tag": "IELTS Listening · Paraphrase", "prompt": "Speaker says: 'The tour is tailored to first-time visitors.' What does this mean?", "options": ["It is specially designed for newcomers.", "It is only open to tour guides.", "It requires expensive hiking boots.", "It lasts for an entire week."], "answer": 0, "vi": "be tailored to = được thiết kế riêng phù hợp với = specially designed for.", "tip": "tailor sth to sb = tùy chỉnh cho phù hợp với đối tượng cụ thể."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "Which phrase best paraphrases 'mitigate the effects of climate change'?", "options": ["reduce the negative impacts of global warming", "ignore rising sea levels completely", "measure rainfall in tropical forests", "accelerate industrial carbon emissions"], "answer": 0, "vi": "mitigate = làm giảm nhẹ (hậu quả) = reduce the negative impacts.", "tip": "mitigate / alleviate = giảm nhẹ tác hại — cực hay gặp ở chủ đề môi trường IELTS."},
  {"tag": "IELTS Listening · Paraphrase", "prompt": "Speaker says: 'Parking on site is rather restricted.' What does this imply?", "options": ["There are very few parking spaces available there.", "Parking is completely free all weekend.", "Only electric cars are allowed inside.", "The car park is open 24 hours a day."], "answer": 0, "vi": "rather restricted = khá hạn chế = very few spaces available.", "tip": "restricted = limited (bị giới hạn/hạn chế)."},
  {"tag": "IELTS Reading · Paraphrase", "prompt": "In IELTS, 'corroborate a hypothesis' is closest in meaning to:", "options": ["support a theory with extra evidence", "reject an old scientific idea", "invent a completely new formula", "publish a fictional story"], "answer": 0, "vi": "corroborate = củng cố, chứng thực thêm bằng chứng = support with extra evidence.", "tip": "corroborate = confirm / back up (thường xuất hiện ở IELTS Reading Passage 3)."},
  {"tag": "IELTS Writing · Từ nối", "prompt": "Remote work saves commuting time; ________, it can make team bonding harder.", "options": ["nevertheless", "therefore", "moreover", "for instance"], "answer": 0, "vi": "Làm việc từ xa tiết kiệm thời gian đi lại; tuy nhiên nó có thể khiến việc gắn kết nhóm khó hơn.", "tip": "Hai vế tương phản (ưu điểm ↔ nhược điểm) → dùng nevertheless / however / nonetheless."},
  {"tag": "IELTS Writing · Collocation", "prompt": "Rapid urbanization can ________ immense pressure on local infrastructure.", "options": ["put", "do", "make", "give"], "answer": 0, "vi": "Đô thị hóa nhanh có thể đặt áp lực khổng lồ lên hạ tầng địa phương.", "tip": "Collocation chuẩn: put / place pressure (or strain) ON sth."},
  {"tag": "IELTS Writing · Collocation", "prompt": "Public awareness campaigns help ________ the gap between policy and daily habits.", "options": ["bridge", "break", "build up", "turn"], "answer": 0, "vi": "Các chiến dịch nâng cao nhận thức giúp thu hẹp khoảng cách giữa chính sách và thói quen hàng ngày.", "tip": "Cụm cực đắt giá IELTS Writing: bridge the gap between A and B (thu hẹp khoảng cách)."},
  {"tag": "IELTS Writing · Từ nối", "prompt": "Solar power is clean and renewable. ________, installation costs have fallen steadily.", "options": ["Furthermore", "Conversely", "Otherwise", "Instead"], "answer": 0, "vi": "Điện mặt trời sạch và tái tạo được. Hơn nữa, chi phí lắp đặt đã giảm đều đặn.", "tip": "Bổ sung thêm một ý cùng chiều tích cực → dùng Furthermore / Moreover / In addition."},
  {"tag": "IELTS Writing · Collocation", "prompt": "Long working hours often have an adverse ________ on employees' sleep quality.", "options": ["impact", "affect", "reason", "result"], "answer": 0, "vi": "Giờ làm việc kéo dài thường gây tác động tiêu cực đến chất lượng giấc ngủ của nhân viên.", "tip": "Collocation tủ Task 2: have an adverse / profound impact ON sth."},
  {"tag": "IELTS Speaking · Idiom", "prompt": "In IELTS Speaking, 'once in a blue moon' means:", "options": ["very rarely", "every single night", "at the exact same time", "under bright moonlight"], "answer": 0, "vi": "once in a blue moon = rất hiếm khi xảy ra.", "tip": "Idiom tự nhiên cho Speaking Part 1 khi nói về tần suất (VD: I eat fast food once in a blue moon)."},
  {"tag": "IELTS Speaking · Phrasal Verb", "prompt": "In Speaking, if you 'get along well with' your coworkers, you:", "options": ["have a friendly relationship with them", "argue with them every morning", "live in the same apartment building", "finish your work faster than them"], "answer": 0, "vi": "get along (well) with sb = hòa hợp, có mối quan hệ tốt với ai.", "tip": "Cụm cực hay dùng khi nói về gia đình, bạn bè, đồng nghiệp trong IELTS Speaking."},
  {"tag": "IELTS Speaking · Idiom", "prompt": "What does 'hit the nail on the head' mean in natural conversation?", "options": ["describe a situation or problem accurately", "accidentally hurt your finger", "start a construction project early", "forget what you wanted to say"], "answer": 0, "vi": "hit the nail on the head = nói trúng phóc vấn đề.", "tip": "Rất tự nhiên khi đồng tình với ý kiến nào đó trong Speaking Part 3 hoặc giao tiếp văn phòng."},
  {"tag": "IELTS Writing · Collocation", "prompt": "Investing in early education yields long-term ________ for the entire economy.", "options": ["benefits", "harms", "obstacles", "penalties"], "answer": 0, "vi": "Đầu tư vào giáo dục sớm mang lại lợi ích lâu dài cho toàn nền kinh tế.", "tip": "yield benefits / results = mang lại lợi ích/kết quả (động từ học thuật Band 7.5+)."},
  {"tag": "IELTS Speaking · Idiom", "prompt": "If a project is 'a piece of cake' for you, it is:", "options": ["very easy to do", "too sweet to finish", "shared among ten people", "celebrated at a bakery"], "answer": 0, "vi": "a piece of cake = dễ như ăn bánh.", "tip": "Idiom quen thuộc trong giao tiếp & IELTS Speaking Part 1–2."}
];

const ERROR_SPOT_DRILLS = [
  {"tag": "Sửa lỗi · Tính từ -ed/-ing", "prompt": "She is very interesting in learning how to negotiate in English.", "options": ["interesting → interested", "very → much", "in → on", "learning → learn"], "answer": 0, "correctSentence": "She is very interested in learning how to negotiate in English.", "vi": "Cô ấy rất hứng thú với việc học cách đàm phán bằng tiếng Anh.", "tip": "Diễn tả cảm xúc của người dùng đuôi -ed (interested in), tính chất sự vật mới dùng -ing."},
  {"tag": "Sửa lỗi · Động từ + V-ing", "prompt": "I am really looking forward to meet your design team next Monday.", "options": ["meet → meeting", "looking → look", "to → for", "next Monday → on next Monday"], "answer": 0, "correctSentence": "I am really looking forward to meeting your design team next Monday.", "tip": "Cụm cố định: look forward to + V-ing (to ở đây là giới từ).", "vi": "Tôi rất mong được gặp đội thiết kế của bạn vào thứ Hai tới."},
  {"tag": "Sửa lỗi · Liên từ", "prompt": "Despite it rained heavily all morning, the outdoor workshop went smoothly.", "options": ["Despite → Although", "rained → raining", "heavily → heavy", "went → goes"], "answer": 0, "correctSentence": "Although it rained heavily all morning, the outdoor workshop went smoothly.", "vi": "Mặc dù trời mưa to suốt buổi sáng, buổi hội thảo ngoài trời vẫn diễn ra suôn sẻ.", "tip": "Despite + Cụm danh từ / V-ing; có chủ ngữ + động từ (it rained) phải dùng Although / Even though."},
  {"tag": "Sửa lỗi · Cấu trúc suggest", "prompt": "My manager suggested me to double-check the budget before sending it.", "options": ["suggested me to double-check → suggested double-checking", "before sending → before to send", "the budget → a budget", "My manager → Manager of me"], "answer": 0, "correctSentence": "My manager suggested double-checking the budget before sending it.", "vi": "Quản lý khuyên tôi kiểm tra lại ngân sách hai lần trước khi gửi.", "tip": "KHÔNG dùng suggest + sb + to V! Dùng suggest + V-ing hoặc suggest that + S + V(nguyên mẫu)."},
  {"tag": "Sửa lỗi · Danh từ không đếm được", "prompt": "Could you give me some useful advices for my upcoming job interview?", "options": ["advices → advice", "some → any", "useful → usefully", "for → to"], "answer": 0, "correctSentence": "Could you give me some useful advice for my upcoming job interview?", "vi": "Bạn có thể cho tôi vài lời khuyên hữu ích cho buổi phỏng vấn sắp tới không?", "tip": "advice, information, equipment, furniture là danh từ KHÔNG đếm được → không thêm 's'."},
  {"tag": "Sửa lỗi · Trạng từ & Tính từ", "prompt": "Our technician solved the air conditioning problem very quick.", "options": ["quick → quickly", "solved → solving", "problem → problems", "the → a"], "answer": 0, "correctSentence": "Our technician solved the air conditioning problem very quickly.", "vi": "Kỹ thuật viên của chúng tôi đã xử lý sự cố máy lạnh rất nhanh chóng.", "tip": "Bổ nghĩa cho động từ thường 'solved' phải dùng trạng từ (quickly), không dùng tính từ (quick)."},
  {"tag": "Sửa lỗi · Giới từ thừa", "prompt": "Let's discuss about the marketing timeline during this afternoon's meeting.", "options": ["discuss about → discuss", "during → while", "timeline → timelines", "Let's → Let"], "answer": 0, "correctSentence": "Let's discuss the marketing timeline during this afternoon's meeting.", "vi": "Hãy thảo luận về tiến độ marketing trong cuộc họp chiều nay.", "tip": "discuss là ngoại động từ đi thẳng với tân ngữ (discuss sth), KHÔNG đi kèm 'about'."},
  {"tag": "Sửa lỗi · Hòa hợp chủ-vị", "prompt": "The number of online shoppers have increased dramatically this year.", "options": ["have → has", "online → on-line", "dramatically → dramatic", "this year → in this year"], "answer": 0, "correctSentence": "The number of online shoppers has increased dramatically this year.", "vi": "Số lượng người mua sắm trực tuyến đã tăng mạnh trong năm nay.", "tip": "'The number of + N số nhiều' chia động từ SỐ ÍT (has); còn 'A number of' mới chia số nhiều."},
  {"tag": "Sửa lỗi · Hiện tại hoàn thành", "prompt": "I have worked at this company since five years.", "options": ["since → for", "have worked → worked", "at → on", "five years → five year"], "answer": 0, "correctSentence": "I have worked at this company for five years.", "vi": "Tôi đã làm việc tại công ty này được năm năm.", "tip": "for + khoảng thời gian (five years); since + mốc thời gian (2021)."},
  {"tag": "Sửa lỗi · Động từ khuyết thiếu", "prompt": "You must to wear a safety helmet when entering the construction site.", "options": ["must to wear → must wear", "when entering → when enter", "a safety helmet → safety helmet", "the construction site → construction site"], "answer": 0, "correctSentence": "You must wear a safety helmet when entering the construction site.", "vi": "Bạn phải đội mũ bảo hộ khi bước vào công trường.", "tip": "Sau động từ khuyết thiếu (must, should, can, will) luôn là động từ nguyên mẫu KHÔNG 'to'."},
  {"tag": "Sửa lỗi · Because vs Because of", "prompt": "The flight was postponed because the severe tropical storm.", "options": ["because → because of", "was postponed → postponed", "severe → severely", "the → a"], "answer": 0, "correctSentence": "The flight was postponed because of the severe tropical storm.", "vi": "Chuyến bay bị hoãn do cơn bão nhiệt đới mạnh.", "tip": "because of / due to + Cụm danh từ; because + Mệnh đề (S + V)."},
  {"tag": "Sửa lỗi · So sánh hơn", "prompt": "This new inverter model is more cheaper and quieter than the old one.", "options": ["more cheaper → cheaper", "quieter → more quiet", "than → then", "the old one → old one"], "answer": 0, "correctSentence": "This new inverter model is cheaper and quieter than the old one.", "vi": "Mẫu inverter mới này rẻ hơn và êm hơn mẫu cũ.", "tip": "Không dùng so sánh kép 'more cheaper' — tính từ ngắn chỉ thêm '-er' (cheaper)."},
  {"tag": "Sửa lỗi · Used to", "prompt": "After living in Saigon for a year, he is used to drive in heavy traffic.", "options": ["drive → driving", "living → live", "for → since", "in → on"], "answer": 0, "correctSentence": "After living in Saigon for a year, he is used to driving in heavy traffic.", "vi": "Sau một năm sống ở Sài Gòn, anh ấy đã quen với việc lái xe trong lúc kẹt xe.", "tip": "be/get used to + V-ing (quen với việc gì) ≠ used to + V (đã từng làm gì trong quá khứ)."},
  {"tag": "Sửa lỗi · Mệnh đề quan hệ", "prompt": "The client which called you ten minutes ago left a message at reception.", "options": ["which → who", "called → calling", "ago → before", "at → in"], "answer": 0, "correctSentence": "The client who called you ten minutes ago left a message at reception.", "vi": "Vị khách gọi cho bạn mười phút trước đã để lại lời nhắn ở quầy lễ tân.", "tip": "Thay cho danh từ chỉ người (The client) dùng 'who' hoặc 'that', không dùng 'which'."},
  {"tag": "Sửa lỗi · Câu điều kiện", "prompt": "If I will have enough free time this weekend, I will visit my grandparents.", "options": ["will have → have", "enough free time → free time enough", "will visit → visit", "this weekend → on this weekend"], "answer": 0, "correctSentence": "If I have enough free time this weekend, I will visit my grandparents.", "vi": "Nếu cuối tuần này có đủ thời gian rảnh, tôi sẽ về thăm ông bà.", "tip": "Trong mệnh đề điều kiện If loại 1, chia Hiện tại đơn (If I have), KHÔNG dùng 'will' sau If."},
  {"tag": "Sửa lỗi · Make / Let", "prompt": "The strict deadline made the entire team to work overtime on Friday.", "options": ["to work → work", "made → did", "entire → entirely", "on Friday → in Friday"], "answer": 0, "correctSentence": "The strict deadline made the entire team work overtime on Friday.", "vi": "Hạn chót gắt gao khiến cả nhóm phải tăng ca vào thứ Sáu.", "tip": "Cấu trúc chủ động: make / let + sb + V(nguyên mẫu không to)."},
  {"tag": "Sửa lỗi · Spend time", "prompt": "Many young professionals spend too much time to scroll through social media.", "options": ["to scroll → scrolling", "too much → too many", "through → on", "professionals → professional"], "answer": 0, "correctSentence": "Many young professionals spend too much time scrolling through social media.", "vi": "Nhiều người đi làm trẻ dành quá nhiều thời gian lướt mạng xã hội.", "tip": "Cấu trúc cố định: spend + time/money + (on) + V-ing."},
  {"tag": "Sửa lỗi · Giới từ cố định", "prompt": "The final price depends in how many units you order at once.", "options": ["depends in → depends on", "how many → how much", "units → unit", "at once → in once"], "answer": 0, "correctSentence": "The final price depends on how many units you order at once.", "vi": "Giá cuối cùng phụ thuộc vào số lượng máy bạn đặt cùng lúc.", "tip": "Cụm cố định: depend ON (phụ thuộc vào)."},
  {"tag": "Sửa lỗi · Danh từ không đếm được", "prompt": "We need to buy some new equipments for the audio recording room.", "options": ["equipments → equipment", "to buy → buying", "for → to", "some → any"], "answer": 0, "correctSentence": "We need to buy some new equipment for the audio recording room.", "vi": "Chúng tôi cần mua vài thiết bị mới cho phòng thu âm.", "tip": "equipment (thiết bị) không đếm được trong tiếng Anh → không bao giờ thêm 's'."},
  {"tag": "Sửa lỗi · Câu gián tiếp", "prompt": "Could you tell me where is the nearest subway station located?", "options": ["where is the nearest subway station → where the nearest subway station is", "Could → Can to", "nearest → most near", "located → locating"], "answer": 0, "correctSentence": "Could you tell me where the nearest subway station is located?", "vi": "Bạn có thể chỉ cho tôi ga tàu điện ngầm gần nhất ở đâu không?", "tip": "Câu hỏi gián tiếp sau 'Could you tell me' giữ trật tự xuôi (S + V), KHÔNG đảo ngữ 'is' lên trước."},
  {"tag": "Sửa lỗi · Too vs Enough", "prompt": "This presentation slide is not enough clear for people sitting at the back.", "options": ["enough clear → clear enough", "for → to", "sitting → sit", "at the back → on the back"], "answer": 0, "correctSentence": "This presentation slide is not clear enough for people sitting at the back.", "vi": "Slide thuyết trình này chưa đủ rõ cho người ngồi phía sau.", "tip": "Vị trí chuẩn: Tính từ/Trạng từ + ENOUGH (clear enough); còn ENOUGH + Danh từ (enough time)."},
  {"tag": "Sửa lỗi · Mặc dù ... nhưng", "prompt": "Although the hotel was quite expensive, but the service was disappointing.", "options": ["but → (bỏ 'but')", "Although → Despite", "quite → quiet", "disappointing → disappointed"], "answer": 0, "correctSentence": "Although the hotel was quite expensive, the service was disappointing.", "tip": "Lỗi người Việt hay mắc nhất: đã dùng 'Although' thì KHÔNG dùng 'but' trong cùng một câu!"},
  {"tag": "Sửa lỗi · Stop + V-ing / to V", "prompt": "He stopped to drink coffee after 4 PM so he could sleep better at night.", "options": ["to drink → drinking", "after → since", "could → can", "better → best"], "answer": 0, "correctSentence": "He stopped drinking coffee after 4 PM so he could sleep better at night.", "vi": "Anh ấy bỏ uống cà phê sau 4 giờ chiều để tối ngủ ngon hơn.", "tip": "stop + V-ing = dừng/bỏ hẳn việc gì · stop + to V = dừng lại để làm việc khác."},
  {"tag": "Sửa lỗi · Every / Each", "prompt": "Every employees in the office must complete the annual security training.", "options": ["employees → employee", "must → musts", "complete → completing", "annual → annually"], "answer": 0, "correctSentence": "Every employee in the office must complete the annual security training.", "vi": "Mọi nhân viên trong văn phòng phải hoàn thành khóa đào tạo bảo mật thường niên.", "tip": "Every / Each + Danh từ SỐ ÍT (employee)."},
  {"tag": "Sửa lỗi · Giới từ thời gian", "prompt": "Our team always has a quick stand-up meeting in Monday mornings.", "options": ["in → on", "has → have", "quick → quickly", "mornings → morning"], "answer": 0, "correctSentence": "Our team always has a quick stand-up meeting on Monday mornings.", "vi": "Nhóm chúng tôi luôn họp nhanh đầu tuần vào các sáng thứ Hai.", "tip": "Có tên thứ trong tuần (Monday mornings) luôn dùng giới từ ON."},
  {"tag": "Sửa lỗi · Chủ ngữ V-ing", "prompt": "Learn a new language consistently require patience and daily practice.", "options": ["Learn ... require → Learning ... requires", "consistently → consistent", "daily → day", "practice → practices"], "answer": 0, "correctSentence": "Learning a new language consistently requires patience and daily practice.", "vi": "Việc học một ngôn ngữ mới đều đặn đòi hỏi sự kiên nhẫn và luyện tập mỗi ngày.", "tip": "Động từ làm chủ ngữ phải ở dạng V-ing (Learning) và chia động từ số ít (requires)."},
  {"tag": "Sửa lỗi · Giới từ thừa", "prompt": "The new supervisor entered into the conference room right at nine o'clock.", "options": ["entered into → entered", "right at → right in", "conference → conferencing", "o'clock → hours"], "answer": 0, "correctSentence": "The new supervisor entered the conference room right at nine o'clock.", "vi": "Người giám sát mới bước vào phòng họp đúng chín giờ.", "tip": "enter + địa điểm (bước vào đâu) KHÔNG dùng 'into' (enter into chỉ dùng cho ký kết hợp đồng/thỏa thuận)."},
  {"tag": "Sửa lỗi · Phân biệt Make / Do", "prompt": "Before buying a laptop, you should make some research on battery life.", "options": ["make → do", "Before buying → Before to buy", "on → in", "life → lives"], "answer": 0, "correctSentence": "Before buying a laptop, you should do some research on battery life.", "vi": "Trước khi mua laptop, bạn nên tìm hiểu trước về thời lượng pin.", "tip": "Collocation chuẩn: do research (nghiên cứu/tìm hiểu), không dùng 'make research'."},
  {"tag": "Sửa lỗi · There is / are", "prompt": "There is several important updates we need to share with the clients.", "options": ["is → are", "several → much", "to share → sharing", "with → to"], "answer": 0, "correctSentence": "There are several important updates we need to share with the clients.", "vi": "Có vài cập nhật quan trọng chúng ta cần chia sẻ với khách hàng.", "tip": "'several important updates' là danh từ số nhiều → phải dùng 'There are'."},
  {"tag": "Sửa lỗi · Giới từ với married", "prompt": "My older brother got married with his college classmate last autumn.", "options": ["with → to", "got → was", "older → elder of", "last autumn → in last autumn"], "answer": 0, "correctSentence": "My older brother got married to his college classmate last autumn.", "vi": "Anh trai tôi kết hôn với bạn học đại học vào mùa thu năm ngoái.", "tip": "Cụm cố định: be/get married TO sb (không dùng 'with')."}
];

const SCRAMBLE_FALLBACK_SENTENCES = [
  {"en": "Could you send me the updated quote by Friday?", "vi": "Bạn có thể gửi tôi bảng báo giá cập nhật trước thứ Sáu không?"},
  {"en": "I really appreciate your quick response to my email.", "vi": "Tôi rất cảm kích việc bạn phản hồi email nhanh chóng."},
  {"en": "Let me double check the schedule and get back to you.", "vi": "Để tôi kiểm tra lại lịch trình rồi báo lại cho bạn nhé."},
  {"en": "We should book the meeting room in advance.", "vi": "Chúng ta nên đặt phòng họp trước."},
  {"en": "This air conditioner saves a lot of electricity every month.", "vi": "Chiếc máy lạnh này tiết kiệm rất nhiều điện mỗi tháng."},
  {"en": "Would you mind turning the volume up a little bit?", "vi": "Bạn có phiền tăng âm lượng lên một chút không?"},
  {"en": "I am trying to practice speaking English every single day.", "vi": "Tôi đang cố gắng luyện nói tiếng Anh mỗi ngày."},
  {"en": "The traffic is much heavier than usual this evening.", "vi": "Giao thông tối nay đông hơn bình thường nhiều."},
  {"en": "Please let us know if you need any further assistance.", "vi": "Vui lòng cho chúng tôi biết nếu bạn cần hỗ trợ thêm."},
  {"en": "They decided to postpone the outdoor event until next week.", "vi": "Họ quyết định hoãn sự kiện ngoài trời sang tuần sau."}
];

function persistAutoExampleViToCustomVocab(card, viText) {
  const cleanVi = String(viText || '').trim();
  if (!card || !cleanVi || card.isIdiomCard) return;
  const pid = card.parentId ?? card.id;
  if (pid === undefined || pid === null) return;
  const list = Array.isArray(state.customVocab) ? state.customVocab : [];
  const item = list.find(v => v && String(v.id) === String(pid));
  if (!item) return;
  let changed = false;
  const senseIdx = Number.isInteger(card.senseIdx) ? card.senseIdx : 0;
  if (Array.isArray(item.senses) && item.senses[senseIdx]) {
    if (!String(item.senses[senseIdx].exampleVi || '').trim()) {
      item.senses[senseIdx].exampleVi = cleanVi;
      changed = true;
    }
    if (senseIdx === 0 && !String(item.exampleVi || '').trim()) {
      item.exampleVi = cleanVi;
      changed = true;
    }
  } else if (!String(item.exampleVi || '').trim()) {
    item.exampleVi = cleanVi;
    changed = true;
  }
  if (changed) {
    try { saveState(); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  }
}

function hydrateScrambleQuestionVi(q, idx = 0) {
  if (!q || (q.type !== 'scramble' && q.type !== 'essay') || !q.viPending || !q.targetSentence) return;
  translateEnglishSentenceToVi(q.targetSentence).then((vi) => {
    const cleanVi = String(vi || '').trim();
    if (cleanVi) {
      q.targetVi = cleanVi;
      q.viPending = false;
      q.viFailed = false;
      if (q.card && !String(q.card.exampleVi || '').trim()) {
        q.card.exampleVi = cleanVi;
      }
      persistAutoExampleViToCustomVocab(q.card, cleanVi);
    } else {
      q.viPending = false;
      q.viFailed = true;
      // Only swap to a guaranteed EN+VI fallback sentence if user hasn't started picking chips yet
      if (!q.answered && (!q.pickedTokenIds || !q.pickedTokenIds.length)) {
        const fb = SCRAMBLE_FALLBACK_SENTENCES[idx % SCRAMBLE_FALLBACK_SENTENCES.length];
        const fbWords = fb.en.split(/\s+/).filter(Boolean);
        q.targetSentence = fb.en;
        q.targetVi = fb.vi;
        q.poolTokens = shuffleArr(fbWords.map((w, i) => ({ id: i, text: w })));
        q.isFallbackSentence = true;
      }
    }
    const round = ui.fcExerciseRound;
    if (round && !round.finished && round.questions[round.index] === q) {
      updateExerciseInPlace();
    }
  }).catch(() => {
    q.viPending = false;
    q.viFailed = true;
  });
}

function buildScrambleQuestion(card, idx) {
  let rawEn = String(card?.example || '').trim().replace(/^["']|["']$/g, '');
  let rawExVi = String(card?.exampleVi || '').trim();
  let words = rawEn.split(/\s+/).filter(Boolean);
  let isFallbackSentence = false;
  let viPending = false;

  if (words.length < 4 || words.length > 13) {
    const fb = SCRAMBLE_FALLBACK_SENTENCES[idx % SCRAMBLE_FALLBACK_SENTENCES.length];
    rawEn = fb.en;
    rawExVi = fb.vi;
    words = rawEn.split(/\s+/).filter(Boolean);
    isFallbackSentence = true;
  } else if (!rawExVi) {
    // Never substitute single-word card.meaning as the full sentence prompt!
    // Auto-translate the actual English example sentence in the background immediately.
    viPending = true;
  }

  const poolTokens = shuffleArr(words.map((w, i) => ({ id: i, text: w })));
  const q = {
    type: 'scramble',
    card: card || { id: `sc-${idx}`, displayNo: idx + 1, word: rawEn, meaning: rawExVi, example: rawEn, exampleVi: rawExVi, tip: 'Chú ý trật tự Chủ ngữ → Động từ → Tân ngữ → Trạng ngữ.' },
    targetSentence: rawEn,
    targetVi: rawExVi,
    viPending,
    viFailed: false,
    isFallbackSentence,
    poolTokens,
    pickedTokenIds: [],
    answered: false,
    correct: false
  };
  if (viPending) hydrateScrambleQuestionVi(q, idx);
  return q;
}


function buildEssayQuestion(card, idx) {
  let rawEn = String(card?.example || '').trim().replace(/^["']|["']$/g, '');
  let rawExVi = String(card?.exampleVi || '').trim();
  let words = rawEn.split(/\s+/).filter(Boolean);
  let isFallbackSentence = false;
  let viPending = false;

  if (words.length < 4 || words.length > 14) {
    const fb = SCRAMBLE_FALLBACK_SENTENCES[idx % SCRAMBLE_FALLBACK_SENTENCES.length];
    rawEn = fb.en;
    rawExVi = fb.vi;
    words = rawEn.split(/\s+/).filter(Boolean);
    isFallbackSentence = true;
  } else if (!rawExVi) {
    viPending = true;
  }

  const firstWord = words[0] || '';
  const lightHint = `Khoảng ${words.length} từ · Bắt đầu bằng "${firstWord.slice(0, 1).toUpperCase()}..."` + (card?.word && !isFallbackSentence ? ` · Có thể dùng nghĩa của từ "${card.word}"` : '');

  const q = {
    type: 'essay',
    card: card || { id: `es-${idx}`, displayNo: idx + 1, word: rawEn, meaning: rawExVi, example: rawEn, exampleVi: rawExVi, tip: 'Diễn đạt tự nhiên, chấp nhận viết tắt và từ đồng nghĩa đúng nghĩa.' },
    targetSentence: rawEn,
    targetVi: rawExVi,
    lightHint,
    hintShown: false,
    userInput: '',
    grading: false,
    answered: false,
    correct: false,
    acceptedNoteVi: '',
    gradeReasonVi: '',
    betterVersion: '',
    viPending,
    viFailed: false,
    isFallbackSentence
  };
  if (viPending) hydrateScrambleQuestionVi(q, idx);
  return q;
}

function makeExamQuestion(ex, i) {
  const correctText = ex.options[ex.answer];
  const opts = shuffleArr(ex.options.map((text, idx) => ({
    id: `exam-${i}-${idx}`,
    isCorrect: text === correctText,
    word: text,
    meaning: text,
    label: text
  })));
  return {
    type: 'exam',
    examItem: ex,
    card: {
      id: `exam-${i}`,
      displayNo: i + 1,
      word: ex.prompt.replace(/_{3,}/g, correctText),
      meaning: ex.vi,
      example: ex.prompt.replace(/_{3,}/g, correctText),
      exampleVi: ex.vi,
      tip: ex.tip
    },
    options: opts,
    selectedIdx: -1,
    answered: false,
    correct: false
  };
}

function makeErrorQuestion(er, i) {
  const correctText = er.options[er.answer];
  const opts = shuffleArr(er.options.map((text, idx) => ({
    id: `err-${i}-${idx}`,
    isCorrect: text === correctText,
    word: text,
    meaning: text,
    label: text
  })));
  return {
    type: 'error',
    errorItem: er,
    card: {
      id: `err-${i}`,
      displayNo: i + 1,
      word: er.correctSentence,
      meaning: er.vi,
      example: er.correctSentence,
      exampleVi: er.vi,
      tip: er.tip
    },
    options: opts,
    selectedIdx: -1,
    answered: false,
    correct: false
  };
}

function normalizeExText(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const CLOZE_BLANK_TOKEN = '__CLOZE_BLANK__';

function buildClozeSentence(card) {
  const ex = String(card.example || '').trim();
  const word = String(card.word || '').trim();
  if (!ex || !word) return null;
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`\\b${escaped}\\b`, 'i');
  if (re.test(ex)) {
    return {
      masked: ex.replace(re, CLOZE_BLANK_TOKEN),
      answer: ex.match(re)[0]
    };
  }
  // Try first significant word stem if phrase/verb inflection
  const baseWord = word.split(/\s+/)[0];
  if (baseWord.length >= 4 && !/\s/.test(word)) {
    const stemRe = new RegExp(`\\b${baseWord.slice(0, Math.max(4, baseWord.length - 1)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-z]*\\b`, 'i');
    if (stemRe.test(ex)) {
      return {
        masked: ex.replace(stemRe, CLOZE_BLANK_TOKEN),
        answer: ex.match(stemRe)[0]
      };
    }
  }
  return null;
}

function renderClozeBlankSlots(expectedAnswer, userInput = '', answered = false, isCorrect = false) {
  const target = String(expectedAnswer || '').trim();
  if (!target) return '';
  const words = target.split(/\s+/).filter(Boolean);
  const rawTyped = String(userInput || '').replace(/^\s+/, '');
  const typedWords = rawTyped ? rawTyped.split(/\s+/) : [];
  const hasTrailingSpace = /\s$/.test(rawTyped) && rawTyped.trim().length > 0;
  const activeWordIdx = hasTrailingSpace ? typedWords.length : Math.max(0, typedWords.length - 1);

  const wordHtml = words.map((word, wi) => {
    // Pure separator token such as "/" in "wait for / wait to"
    if (/^[^a-zA-Z0-9]+$/.test(word)) {
      return `<span class="fc-cloze-sep">${escapeHtml(word)}</span>`;
    }
    const typedForWord = typedWords[wi] || '';
    const typedAlnum = typedForWord.replace(/[^a-zA-Z0-9]/g, '');
    let slotIdx = 0;
    const charsHtml = [...word].map(ch => {
      if (/[a-zA-Z0-9]/.test(ch)) {
        const myIdx = slotIdx++;
        if (answered) {
          return `<span class="fc-cloze-char is-filled">${escapeHtml(ch)}</span>`;
        }
        const typedCh = typedAlnum[myIdx] || '';
        const isCurrentCursor = !answered && wi === activeWordIdx && myIdx === typedAlnum.length;
        const cls = `fc-cloze-char${typedCh ? ' is-filled' : ''}${isCurrentCursor ? ' is-active' : ''}`;
        return `<span class="${cls}">${typedCh ? escapeHtml(typedCh) : '&nbsp;'}</span>`;
      }
      return `<span class="fc-cloze-punct">${escapeHtml(ch)}</span>`;
    }).join('');
    return `<span class="fc-cloze-word">${charsHtml}</span>`;
  }).join('');

  const stateCls = answered ? (isCorrect ? ' is-ok' : ' is-bad') : '';
  return `<span id="fc-ex-cloze-slots" class="fc-cloze-blank-wrap${stateCls}" aria-label="${words.length} từ">${wordHtml}</span>`;
}

function formatClozeLengthMeta(expectedAnswer) {
  const target = String(expectedAnswer || '').trim();
  if (!target) return '';
  const words = target.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w));
  const letters = (target.match(/[a-zA-Z0-9]/g) || []).length;
  if (!letters) return '';
  return words.length > 1 ? `${words.length} từ · ${letters} ký tự` : `${letters} ký tự`;
}

function renderClozeSentenceHtml(q) {
  const masked = String(q.maskedSentence || '');
  const slotsHtml = renderClozeBlankSlots(q.expectedAnswer, q.userInput, q.answered, q.correct);
  if (masked.includes(CLOZE_BLANK_TOKEN)) {
    const parts = masked.split(CLOZE_BLANK_TOKEN);
    return parts.map(p => escapeHtml(p)).join(slotsHtml);
  }
  return escapeHtml(masked);
}

function renderExamPromptHtml(q) {
  const prompt = String(q.examItem?.prompt || '');
  if (!/_{3,}/.test(prompt)) return escapeHtml(prompt);
  const ansText = q.answered ? String(q.examItem?.options?.[q.examItem.answer] || '') : '';
  const stateCls = q.answered ? (q.correct ? ' is-ok' : ' is-bad') : '';
  const blankHtml = `<span class="fc-exam-blank${stateCls}" aria-label="chỗ trống">${ansText ? escapeHtml(ansText) : '&nbsp;'}</span>`;
  return prompt.split(/_{3,}/).map(part => escapeHtml(part)).join(blankHtml);
}


// ============================================================================
// v155: ADAPTIVE SRS FREQUENCY DECAY + AUTO-MASTERY (5 STREAK) + MASTERED REVIEW (>3 WRONGS DEMOTION)
// ============================================================================
const AUTO_MASTER_STREAK_TARGET = 5;
const MASTERED_MAX_ALLOWED_WRONGS = 3; // > 3 (4th wrong) demotes back to unmastered

function getVocabMasteryStat(wordId) {
  if (!state.vocabMasteryStats || typeof state.vocabMasteryStats !== 'object') {
    state.vocabMasteryStats = {};
  }
  const key = String(wordId);
  const raw = state.vocabMasteryStats[key];
  return {
    correctStreak: Math.max(0, Number(raw?.correctStreak) || 0),
    totalCorrect: Math.max(0, Number(raw?.totalCorrect) || 0),
    lastCorrectAt: String(raw?.lastCorrectAt || ''),
    masteredAt: String(raw?.masteredAt || ''),
    masteredReviewWrongs: Math.max(0, Number(raw?.masteredReviewWrongs) || 0),
    updatedAt: String(raw?.updatedAt || '')
  };
}

function setVocabMasteryStat(wordId, patch) {
  if (!state.vocabMasteryStats || typeof state.vocabMasteryStats !== 'object') {
    state.vocabMasteryStats = {};
  }
  const key = String(wordId);
  const cur = getVocabMasteryStat(key);
  state.vocabMasteryStats[key] = { ...cur, ...patch, updatedAt: new Date().toISOString() };
  return state.vocabMasteryStats[key];
}

function markWordManuallyMastered(wordId) {
  const now = new Date().toISOString();
  setVocabMasteryStat(wordId, {
    masteredAt: now,
    masteredReviewWrongs: 0
  });
}

function getAdaptiveVocabWeight(wordId) {
  const st = getVocabMasteryStat(wordId);
  // Frequency decays steadily as consecutive correct answers increase (0 -> 4)
  const decayTable = [1.0, 0.72, 0.48, 0.28, 0.14];
  let w = st.correctStreak < decayTable.length ? decayTable[st.correctStreak] : 0.06;
  // Gentle spaced-repetition time boost if last correct was > 24h ago
  const lastTs = Date.parse(st.lastCorrectAt || 0) || 0;
  if (lastTs > 0 && Date.now() - lastTs > 86400000) {
    w = Math.min(1.0, w * 1.35);
  }
  return w;
}

function pickWeightedUniqueVocab(items, count, weightFn) {
  const pool = [...items];
  const picked = [];
  while (pool.length && picked.length < count) {
    let totalW = 0;
    const weights = pool.map(it => {
      const w = Math.max(0.02, Number(weightFn(it)) || 0.5);
      totalW += w;
      return w;
    });
    let r = Math.random() * totalW;
    let chosenIdx = pool.length - 1;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) { chosenIdx = i; break; }
    }
    picked.push(pool.splice(chosenIdx, 1)[0]);
  }
  return picked;
}

function recordVocabExerciseOutcome(q, isCorrect, roundMode = 'mix') {
  // v170: Record skill & Unit/Group weakness stats + subtle mobile haptic feedback
  if (q && q.type) {
    try {
      if (!state.exerciseSkillStats || typeof state.exerciseSkillStats !== 'object') state.exerciseSkillStats = {};
      const sk = state.exerciseSkillStats[q.type] || { correct: 0, wrong: 0 };
      state.exerciseSkillStats[q.type] = {
        correct: (Number(sk.correct) || 0) + (isCorrect ? 1 : 0),
        wrong: (Number(sk.wrong) || 0) + (isCorrect ? 0 : 1)
      };
      const unitBucket = resolveCardUnitBucket(q.card, q.type);
      if (!state.exerciseUnitStats || typeof state.exerciseUnitStats !== 'object') state.exerciseUnitStats = {};
      const uk = state.exerciseUnitStats[unitBucket] || { correct: 0, wrong: 0 };
      state.exerciseUnitStats[unitBucket] = {
        correct: (Number(uk.correct) || 0) + (isCorrect ? 1 : 0),
        wrong: (Number(uk.wrong) || 0) + (isCorrect ? 0 : 1)
      };
      triggerExerciseHaptic(isCorrect);
    } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  }
  if (!q || !q.card || q.type === 'exam' || q.type === 'error' || q.card.isIdiomCard || q.isFallbackSentence) return;
  const pid = q.card.parentId ?? q.card.id;
  if (pid === undefined || pid === null) return;
  const now = new Date().toISOString();
  const stat = getVocabMasteryStat(pid);
  // v164: Track daily exercise activity in dailyHistory (synced across devices)
  const exDayKey = todayKey();
  if (!state.dailyHistory || typeof state.dailyHistory !== 'object') state.dailyHistory = {};
  const prevExDay = state.dailyHistory[exDayKey] || { xp: 0, exercises: 0, words: 0 };
  state.dailyHistory[exDayKey] = {
    xp: Math.max(Number(prevExDay.xp) || 0, Number(state.dailyXp) || 0),
    exercises: (Number(prevExDay.exercises) || 0) + 1,
    words: (Number(prevExDay.words) || 0) + (isCorrect ? 1 : 0)
  };
  if (!isCorrect) {
    setVocabMasteryStat(pid, { totalWrong: (Number(stat.totalWrong) || 0) + 1 });
  }

  if (roundMode === 'mastered_review') {
    if (isCorrect) {
      setVocabMasteryStat(pid, {
        totalCorrect: stat.totalCorrect + 1,
        lastCorrectAt: now
      });
    } else {
      const nextWrongs = stat.masteredReviewWrongs + 1;
      if (nextWrongs > MASTERED_MAX_ALLOWED_WRONGS) {
        // Demote back to unmastered (Chưa thuộc) & reset streak so it returns to regular Bài tập at full frequency!
        state.vocabStatus[pid] = 'learning';
        setVocabMasteryStat(pid, {
          correctStreak: 0,
          masteredReviewWrongs: 0,
          masteredAt: ''
        });
        showToast(`🔁 "${q.card.word}" đã sai quá ${MASTERED_MAX_ALLOWED_WRONGS} lần khi kiểm tra từ đã thuộc → Tự động đưa về Chưa thuộc để ôn lại từ đầu!`);
      } else {
        setVocabMasteryStat(pid, { masteredReviewWrongs: nextWrongs });
        showToast(`⚠️ "${q.card.word}" sai lần ${nextWrongs}/${MASTERED_MAX_ALLOWED_WRONGS} (sai quá ${MASTERED_MAX_ALLOWED_WRONGS} lần sẽ quay về Chưa thuộc)`);
      }
    }
    saveState();
    return;
  }

  // Regular practice mode ('mix' etc.): adaptive frequency decay + auto-mastery after 5 consecutive correct answers
  if (isCorrect) {
    const nextStreak = stat.correctStreak + 1;
    const patch = {
      correctStreak: nextStreak,
      totalCorrect: stat.totalCorrect + 1,
      lastCorrectAt: now
    };
    const curStatus = getVocabStatus(pid);
    if (curStatus !== 'mastered') {
      if (nextStreak >= AUTO_MASTER_STREAK_TARGET) {
        state.vocabStatus[pid] = 'mastered';
        patch.masteredAt = now;
        patch.masteredReviewWrongs = 0;
        showToast(`🎓 "${q.card.word}" đúng ${AUTO_MASTER_STREAK_TARGET} lần liên tiếp → Tự động chuyển vào mục Đã thuộc!`);
      } else if (curStatus === 'new') {
        state.vocabStatus[pid] = 'learning';
      }
    }
    setVocabMasteryStat(pid, patch);
  } else {
    // Wrong answer resets consecutive streak to 0 -> jumps right back to 100% frequency
    setVocabMasteryStat(pid, { correctStreak: 0 });
  }
  saveState();
}

function createVocabExerciseRound(deck, mode = ui.fcExerciseMode || 'mix', customPool = null) {
  const isRetry = Array.isArray(customPool) && customPool.length > 0;
  if (mode === 'exam') {
    const examTarget = isRetry ? customPool.length : (20 + Math.floor(Math.random() * 11));
    const pickedExams = shuffleArr(isRetry ? customPool : IELTS_TOEIC_DRILLS).slice(0, examTarget);
    return {
      mode: 'exam',
      questions: pickedExams.map((ex, i) => makeExamQuestion(ex, i)),
      index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false
    };
  }
  if (mode === 'error') {
    const errTarget = isRetry ? customPool.length : (20 + Math.floor(Math.random() * 11));
    const pickedErrs = shuffleArr(isRetry ? customPool : ERROR_SPOT_DRILLS).slice(0, Math.min(errTarget, isRetry ? customPool.length : ERROR_SPOT_DRILLS.length));
    return {
      mode: 'error',
      questions: pickedErrs.map((er, i) => makeErrorQuestion(er, i)),
      index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false
    };
  }

  // Handle retry pool that may contain mixed exam/error/vocab items
  if (isRetry) {
    const retryExam = customPool.filter(c => c && c.prompt && Array.isArray(c.options) && !c.correctSentence);
    const retryErr = customPool.filter(c => c && c.prompt && Array.isArray(c.options) && c.correctSentence);
    const retryVocab = customPool.filter(c => c && !c.prompt);
    if (retryExam.length || retryErr.length) {
      const qs = [
        ...retryExam.map((ex, i) => makeExamQuestion(ex, i)),
        ...retryErr.map((er, i) => makeErrorQuestion(er, i))
      ];
      if (retryVocab.length) {
        const sub = createVocabExerciseRound(deck, mode === 'mix' ? 'mix' : mode, retryVocab);
        if (sub?.questions?.length) qs.push(...sub.questions);
      }
      return {
        mode,
        questions: shuffleArr(qs),
        index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false
      };
    }
  }

  const idiomToExerciseCard = (item, num) => ({
    id: `idiom:${item.id}`,
    parentId: `idiom:${item.id}`,
    displayNo: `TN #${num}`,
    idiomNum: num,
    isIdiomCard: true,
    idiomId: item.id,
    word: item.idiom,
    pos: 'idiom',
    ipa: '',
    meaning: item.meaning,
    example: item.example || '',
    exampleVi: item.exampleVi || '',
    tip: item.literal ? `Nghĩa đen: "${item.literal}". ${item.tip || ''}`.trim() : (item.tip || '')
  });

  const allIdiomCards = IDIOMS_100.map((it, idx) => idiomToExerciseCard(it, idx + 1));
  if (mode === 'essay') mode = 'mix';
  const isMasteredReview = mode === 'mastered_review';
  const isWeakReview = mode === 'weak_review';
  const isSmart5m = mode === 'smart_5m';
  let source = isRetry ? customPool : deck;
  if (!isRetry) {
    if (isMasteredReview) {
      source = deck.filter(item => getVocabStatus(item.parentId ?? item.id) === 'mastered');
      if (!source.length) return { mode: 'mastered_review', questions: [], index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false };
    } else if (isWeakReview) {
      const weakIds = new Set(getWeakVocabItems(getAllVocab(), state.vocabMasteryStats || {}).map(w => String(w.id)));
      source = deck.filter(item => weakIds.has(String(item.parentId ?? item.id)));
      if (!source.length) return { mode: 'weak_review', questions: [], index: 0, score: 0, streak: 0, bestStreak: 0, xpEarned: 0, missedCards: [], finished: false };
    } else if (mode === 'mix') {
      // Regular Bài tập focuses on unmastered words (mastered words move to the dedicated Kiểm tra từ đã thuộc tab)
      const unmastered = deck.filter(item => getVocabStatus(item.parentId ?? item.id) !== 'mastered');
      if (unmastered.length > 0) source = unmastered;
    }
  }
  if (!source.length && !(state.rememberedIdiomIds || []).length) return null;
  const allSenses = expandVocabToSenseItems(getAllVocab());
  const totalTarget = isRetry
    ? source.length
    : isSmart5m
      ? Math.min(source.length, 10)
      : isMasteredReview
        ? Math.min(source.length, 20 + Math.floor(Math.random() * 11))
        : (20 + Math.floor(Math.random() * 11));
  const bonusExamCount = (!isRetry && mode === 'mix') ? (2 + Math.floor(Math.random() * 2)) : 0; // 2–3 IELTS/TOEIC
  const bonusErrCount = (!isRetry && mode === 'mix') ? 2 : 0; // 2 Error-spotting

  // Mastered idioms appear occasionally in regular mix only
  let rolledIdiomCards = [];
  if (!isRetry && !isMasteredReview) {
    const rememberedSet = new Set(state.rememberedIdiomIds || []);
    if (rememberedSet.size > 0) {
      const candidates = allIdiomCards.filter(c => rememberedSet.has(c.idiomId) && Math.random() < 0.33);
      const idiomCap = Math.max(2, Math.floor(totalTarget * 0.25));
      rolledIdiomCards = shuffleArr(candidates).slice(0, idiomCap);
    }
  }

  const vocabTarget = Math.max(1, totalTarget - bonusExamCount - bonusErrCount - rolledIdiomCards.length);

  // Guarantee no word (or multi-sense duplicate of the same word) appears twice in a single round
  const seenKeys = new Set();
  const uniqueSource = [];
  for (const item of shuffleArr(source)) {
    const wordKey = normalizeExText(item.word);
    const parentKey = String(item.parentId ?? item.id ?? '');
    if ((wordKey && seenKeys.has('w:' + wordKey)) || (parentKey && seenKeys.has('p:' + parentKey))) continue;
    if (wordKey) seenKeys.add('w:' + wordKey);
    if (parentKey) seenKeys.add('p:' + parentKey);
    uniqueSource.push(item);
  }
  const pickedVocab = isRetry
    ? uniqueSource.slice(0, Math.min(vocabTarget, uniqueSource.length))
    : isSmart5m
      ? selectSmart5mPool(source, state.vocabMasteryStats || {}, state.vocabStatus || {}, Math.min(10, source.length))
      : isMasteredReview
        // Prioritize mastered words that have prior review mistakes (1-3) so vulnerable words get verified sooner
        ? pickWeightedUniqueVocab(uniqueSource, Math.min(vocabTarget, uniqueSource.length), (it) => {
            const st = getVocabMasteryStat(it.parentId ?? it.id);
            return 1 + (st.masteredReviewWrongs * 0.75);
          })
        // Regular mix: adaptive frequency decay as consecutive correct streak increases!
        : pickWeightedUniqueVocab(uniqueSource, Math.min(vocabTarget, uniqueSource.length), (it) => getAdaptiveVocabWeight(it.parentId ?? it.id));

  const picked = (!isSmart5m && rolledIdiomCards.length) ? shuffleArr([...pickedVocab, ...rolledIdiomCards]) : pickedVocab;
  const mixCycle = ['en2vi', 'vi2en', 'fill', 'listen', 'scramble', 'essay'];
  const smart5mSeq = isSmart5m ? buildSmart5mTypeSequence(picked.length) : [];

  const questions = picked.map((card, i) => {
    const qType = isSmart5m ? (smart5mSeq[i] || 'en2vi') : ((mode === 'mix' || isMasteredReview) ? mixCycle[i % mixCycle.length] : mode);
    if (qType === 'essay') {
      return buildEssayQuestion(card, i);
    }
    if (qType === 'scramble') {
      const exWords = String(card?.example || '').trim().replace(/^["']|["']$/g, '').split(/\s+/).filter(Boolean);
      if (exWords.length >= 4 && exWords.length <= 13) {
        return buildScrambleQuestion(card, i);
      }
      // Card has no suitable 4-13 word example sentence -> test the word directly via vi2en instead of an unrelated fallback sentence
    }
    const effectiveType = (qType === 'scramble') ? 'vi2en' : qType;
    const distractorPool = card.isIdiomCard ? allIdiomCards : allSenses;
    const distractors = shuffleArr(
      distractorPool.filter(other =>
        normalizeExText(other.word) !== normalizeExText(card.word) &&
        String(other.meaning || '').trim().toLowerCase() !== String(card.meaning || '').trim().toLowerCase()
      )
    ).slice(0, 3);

    if (effectiveType === 'fill') {
      const cloze = buildClozeSentence(card);
      return {
        type: 'fill',
        card,
        maskedSentence: cloze ? cloze.masked : '',
        expectedAnswer: cloze ? cloze.answer : card.word,
        altAnswer: card.word,
        hintShown: false,
        userInput: '',
        answered: false,
        correct: false
      };
    }

    const rawOptions = shuffleArr([card, ...distractors]).map(opt => ({
      id: String(opt.id),
      isCorrect: opt.id === card.id,
      word: opt.word,
      meaning: opt.meaning,
      pos: opt.pos,
      label: effectiveType === 'en2vi'
        ? opt.meaning
        : effectiveType === 'vi2en'
          ? opt.word
          : `${opt.word} — ${opt.meaning}`
    }));

    return {
      type: effectiveType,
      card,
      options: rawOptions,
      selectedIdx: -1,
      answered: false,
      correct: false
    };
  });

  if (!isRetry && mode === 'mix') {
    const bonusExams = shuffleArr(IELTS_TOEIC_DRILLS).slice(0, bonusExamCount).map((ex, i) => makeExamQuestion(ex, 100 + i));
    const bonusErrs = shuffleArr(ERROR_SPOT_DRILLS).slice(0, bonusErrCount).map((er, i) => makeErrorQuestion(er, 200 + i));
    const finalQuestions = shuffleArr([...questions, ...bonusExams, ...bonusErrs]);
    return {
      mode,
      questions: finalQuestions,
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      xpEarned: 0,
      missedCards: [],
      finished: false
    };
  }
  return {
    mode,
    questions,
    index: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    xpEarned: 0,
    missedCards: [],
    finished: false
  };
}

let fcExAutoTimer = null;
let fcExAdvanceToken = 0;
function clearFcExAutoTimer() {
  fcExAdvanceToken++;
  if (fcExAutoTimer) {
    clearTimeout(fcExAutoTimer);
    fcExAutoTimer = null;
  }
}
function scheduleFcExAdvanceAfterSpeech() {
  // v213: Disabled auto-advance completely — learner always advances manually via click or Enter
  clearFcExAutoTimer();
}

function updateExerciseInPlace() {
  lastSpeechContextKey = speechContextKey();
  const host = document.getElementById('exercise-stage-host');
  if (!host) { render(); return; }
  const savedScrollX = window.scrollX;
  const savedScrollY = window.scrollY;
  const lockedH = Math.max(520, host.offsetHeight || 0);
  host.style.minHeight = `${lockedH}px`;
  host.innerHTML = renderVocabExercises(expandVocabToSenseItems(getAllVocab()));
  if (window.lucide && typeof window.lucide.createIcons === 'function' && host.querySelector('i[data-lucide]')) {
    window.lucide.createIcons();
  }
  if (window.scrollY !== savedScrollY || window.scrollX !== savedScrollX) {
    window.scrollTo(savedScrollX, savedScrollY);
  }
  requestAnimationFrame(() => {
    if (window.scrollY !== savedScrollY) window.scrollTo(savedScrollX, savedScrollY);
  });
}

function answerVocabExerciseOption(optIdx) {
  const round = ui.fcExerciseRound;
  if (!round || round.finished) return;
  const q = round.questions[round.index];
  if (!q || q.answered || q.type === 'fill' || q.type === 'scramble') return;
  const opt = q.options[optIdx];
  if (!opt) return;

  clearFcExAutoTimer();
  q.selectedIdx = optIdx;
  q.answered = true;
  q.correct = !!opt.isCorrect;

  recordVocabExerciseOutcome(q, q.correct, round.mode);
  if (q.correct) {
    round.score++;
    round.streak++;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    round.xpEarned += 10;
    playSound('correct', state.soundEnabled);
    awardXp(10);
    updateExerciseInPlace();
    // v214: Do NOT auto-speak answers to preserve AI TTS quota; user clicks speaker button when desired
  } else {
    round.streak = 0;
    round.missedCards.push(q.type === 'exam' ? q.examItem : q.type === 'error' ? q.errorItem : q.card);
    playSound('wrong', state.soundEnabled);
    updateExerciseInPlace();
  }
}

function submitVocabExerciseFill(rawVal) {
  const round = ui.fcExerciseRound;
  if (!round || round.finished) return;
  const q = round.questions[round.index];
  if (!q || q.answered || q.type !== 'fill') return;

  const clean = String(rawVal || '').trim();
  if (!clean) {
    showToast('⚠️ Hãy nhập từ tiếng Anh trước khi kiểm tra nhé!');
    document.getElementById('fc-ex-input')?.focus();
    return;
  }

  clearFcExAutoTimer();
  const normUser = normalizeExText(clean);
  const normExp = normalizeExText(q.expectedAnswer);
  const normAlt = normalizeExText(q.altAnswer);
  q.userInput = clean;
  q.answered = true;
  q.correct = normUser === normExp || normUser === normAlt;

  recordVocabExerciseOutcome(q, q.correct, round.mode);
  if (q.correct) {
    round.score++;
    round.streak++;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    round.xpEarned += 15;
    playSound('correct', state.soundEnabled);
    awardXp(15);
    updateExerciseInPlace();
    // v214: No auto-speak after answering fill-in-the-blank
  } else {
    round.streak = 0;
    round.missedCards.push(q.card);
    playSound('wrong', state.soundEnabled);
    updateExerciseInPlace();
  }
}

function submitVocabExerciseScramble() {
  const round = ui.fcExerciseRound;
  if (!round || round.finished) return;
  const q = round.questions[round.index];
  if (!q || q.answered || q.type !== 'scramble') return;
  if (!q.pickedTokenIds.length) {
    showToast('⚠️ Hãy bấm chọn các từ để ghép thành câu trước nhé!');
    return;
  }
  if (q.pickedTokenIds.length < q.poolTokens.length) {
    const remaining = q.poolTokens.length - q.pickedTokenIds.length;
    showToast(`⚠️ Còn ${remaining} từ chưa ghép — hãy chọn đủ tất cả các từ bên dưới rồi kiểm tra nhé!`);
    return;
  }
  clearFcExAutoTimer();
  const built = q.pickedTokenIds
    .map(id => q.poolTokens.find(t => t.id === id)?.text || '')
    .join(' ')
    .trim();
  const normBuilt = normalizeExText(built);
  const normTarget = normalizeExText(q.targetSentence);
  q.userSentence = built;
  q.answered = true;
  q.correct = normBuilt === normTarget;

  recordVocabExerciseOutcome(q, q.correct, round.mode);
  if (q.correct) {
    round.score++;
    round.streak++;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    round.xpEarned += 15;
    playSound('correct', state.soundEnabled);
    awardXp(15);
    updateExerciseInPlace();
    // v214: No auto-speak after answering sentence scramble
  } else {
    round.streak = 0;
    round.missedCards.push(q.card);
    playSound('wrong', state.soundEnabled);
    updateExerciseInPlace();
  }
}


async function submitVocabExerciseEssay(rawVal) {
  const round = ui.fcExerciseRound;
  if (!round || round.finished) return;
  const q = round.questions[round.index];
  if (!q || q.answered || q.grading || q.type !== 'essay') return;
  const val = String(rawVal || '').trim();
  if (!val) {
    showToast('⚠️ Hãy viết lại câu tiếng Anh trước khi chấm nhé!');
    document.getElementById('fc-essay-input')?.focus();
    return;
  }
  clearFcExAutoTimer();
  q.userInput = val;

  // Layer 1: Instant local contraction + synonym grading
  const local = evaluateEssayLocally(val, q.targetSentence);
  let isCorrect = false;
  let acceptedNoteVi = '';
  let gradeReasonVi = '';
  let betterVersion = '';
  let usedLocalFallback = false;
  let aiFallbackReason = '';

  if (local.matched && local.correct) {
    isCorrect = true;
    acceptedNoteVi = local.noteVi;
    gradeReasonVi = 'Đúng nghĩa và cấu trúc so với câu mẫu!';
  } else {
    // Layer 2: AI semantic grading (Gemini) for valid paraphrases, synonyms & natural grammar
    const hasKey = typeof getSavedGeminiKey === 'function' && !!getSavedGeminiKey();
    if (hasKey) {
      q.grading = true;
      updateExerciseInPlace();
      const aiRes = await gradeEnglishSentenceTranslation({
        targetVi: q.targetVi || q.card?.meaning || '',
        referenceEn: q.targetSentence,
        userEn: val,
        targetWord: q.isFallbackSentence ? '' : (q.card?.word || '')
      });
      q.grading = false;
      if (!aiRes.skipped) {
        isCorrect = !!aiRes.correct;
        acceptedNoteVi = aiRes.acceptedNoteVi || '';
        gradeReasonVi = aiRes.reasonVi || '';
        betterVersion = aiRes.betterVersion || '';
      } else {
        usedLocalFallback = true;
        aiFallbackReason = aiRes.reason || 'AI chưa kịp phản hồi';
        if (local.similarity >= 0.86) {
          isCorrect = true;
          acceptedNoteVi = 'Gần như trùng khớp hoàn toàn (chấp nhận khác biệt nhỏ về từ ngữ).';
        } else {
          gradeReasonVi = `AI chưa chấm được (${aiFallbackReason}) — đang so khớp tạm theo câu mẫu.`;
        }
      }
    } else {
      usedLocalFallback = true;
      aiFallbackReason = 'Chưa có Gemini API Key';
      if (local.similarity >= 0.86) {
        isCorrect = true;
        acceptedNoteVi = 'Gần như trùng khớp hoàn toàn (chấp nhận khác biệt nhỏ về từ ngữ).';
      } else {
        gradeReasonVi = 'Đang chấm bằng so khớp chữ (chưa có Gemini API Key trong Cài đặt).';
      }
    }
  }

  q.answered = true;
  q.correct = isCorrect;
  q.acceptedNoteVi = acceptedNoteVi;
  q.gradeReasonVi = gradeReasonVi;
  q.betterVersion = betterVersion;
  q.usedLocalFallback = usedLocalFallback;
  q.aiFallbackReason = aiFallbackReason;

  recordVocabExerciseOutcome(q, q.correct, round.mode);
  if (q.correct) {
    round.score++;
    round.streak++;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    round.xpEarned += 20;
    playSound('correct', state.soundEnabled);
    awardXp(20);
    updateExerciseInPlace();
    // v214: No auto-speak after answering essay
  } else {
    round.streak = 0;
    round.missedCards.push(q.card);
    playSound('wrong', state.soundEnabled);
    updateExerciseInPlace();
  }
}

async function regradeVocabExerciseEssayWithAi() {
  const round = ui.fcExerciseRound;
  if (!round || round.finished) return;
  const q = round.questions[round.index];
  if (!q || q.type !== 'essay' || !q.answered || q.grading) return;
  const hasKey = typeof getSavedGeminiKey === 'function' && !!getSavedGeminiKey();
  if (!hasKey) {
    showToast('⚠️ Sếp cần nhập Gemini API Key trong Cài đặt (⚙️) để dùng não AI chấm lại nhé!');
    return;
  }
  clearFcExAutoTimer();
  q.grading = true;
  updateExerciseInPlace();
  const aiRes = await gradeEnglishSentenceTranslation({
    targetVi: q.targetVi || q.card?.meaning || '',
    referenceEn: q.targetSentence,
    userEn: q.userInput || '',
    targetWord: q.isFallbackSentence ? '' : (q.card?.word || '')
  });
  q.grading = false;
  if (aiRes.skipped) {
    q.aiFallbackReason = aiRes.reason || 'AI chưa kịp phản hồi';
    q.gradeReasonVi = `AI vẫn chưa chấm được (${q.aiFallbackReason}). Sếp thử bấm lại sau vài giây nhé.`;
    updateExerciseInPlace();
    showToast(`⚠️ AI chưa phản hồi: ${q.aiFallbackReason}`);
    return;
  }
  const wasCorrect = !!q.correct;
  const nowCorrect = !!aiRes.correct;
  q.correct = nowCorrect;
  q.usedLocalFallback = false;
  q.aiFallbackReason = '';
  q.acceptedNoteVi = aiRes.acceptedNoteVi || (nowCorrect ? 'AI xác nhận đúng nghĩa & tự nhiên' : '');
  q.gradeReasonVi = aiRes.reasonVi || (nowCorrect ? 'AI xác nhận câu viết đúng nghĩa!' : 'AI phát hiện điểm cần sửa trong câu.');
  q.betterVersion = aiRes.betterVersion || '';

  if (!wasCorrect && nowCorrect) {
    round.score++;
    round.streak++;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    round.xpEarned += 20;
    const missIdx = round.missedCards.indexOf(q.card);
    if (missIdx >= 0) round.missedCards.splice(missIdx, 1);
    recordVocabExerciseOutcome(q, true, round.mode);
    playSound('correct', state.soundEnabled);
    awardXp(20);
    showToast('✅ Não AI đã chấm lại: Chính xác! (+20 XP)');
  } else if (wasCorrect && !nowCorrect) {
    round.score = Math.max(0, round.score - 1);
    round.streak = 0;
    if (!round.missedCards.includes(q.card)) round.missedCards.push(q.card);
    playSound('wrong', state.soundEnabled);
    showToast('🧠 Não AI đã chấm lại xong!');
  } else {
    playSound(nowCorrect ? 'correct' : 'wrong', state.soundEnabled);
    showToast('🧠 Não AI đã chấm lại & bổ sung giải thích!');
  }
  updateExerciseInPlace();
}

function advanceVocabExercise() {
  clearFcExAutoTimer();
  const round = ui.fcExerciseRound;
  if (!round || round.finished) return;
  if (round.index + 1 < round.questions.length) {
    round.index++;
    updateExerciseInPlace();
    const nextQ = round.questions[round.index];
    if (nextQ?.type === 'listen') {
      speakEnglish(nextQ.card.word, state.speechRate || ENGLISH_SPEECH_RATE);
    } else if (nextQ?.type === 'fill') {
      document.getElementById('fc-ex-input')?.focus({ preventScroll: true });
    }
  } else {
    round.finished = true;
    if (round.score >= Math.ceil(round.questions.length * 0.7)) {
      playSound('levelup', state.soundEnabled);
      launchConfetti();
    }
    updateExerciseInPlace();
  }
}

function renderVocabExercises(deck) {
  if (!deck.length) {
    return `<div class="card" style="text-align:center;padding:44px 20px;"><h3 style="margin:0 0 12px;">Không có từ nào khớp bộ lọc để tạo bài tập!</h3><button type="button" id="fc-reset-filter-btn" class="btn-3d btn-indigo btn-sm">Xem tất cả từ</button></div>`;
  }
  const activeMode = ['ai_exam', 'mastered_review', 'essay', 'smart_5m', 'dictation', 'shadowing', 'mini_b1'].includes(ui.fcExerciseMode) ? ui.fcExerciseMode : 'mix';
  const masteredUniqueCount = getAllVocab().filter(v => getVocabStatus(v.id) === 'mastered').length;
  const modes = [
    { id: 'mix', label: '🎲 Hỗn hợp phản xạ' },
    { id: 'essay', label: '✍️ Tự luận câu 100%' },
    { id: 'mastered_review', label: `🧠 Từ đã thuộc (${masteredUniqueCount})` },
    { id: 'ai_exam', label: '🎓 Đề thi AI (Live)' }
  ];

  const weakVocabCount = getWeakVocabItems(getAllVocab(), state.vocabMasteryStats || {}).length;
  const analytics = ui.fcShowSkillStats ? computeSkillAndUnitWeaknesses(state.exerciseSkillStats || {}, state.exerciseUnitStats || {}) : null;
  const statsPanelHtml = ui.fcShowSkillStats ? `
    <div class="fc-ex-stats-panel" id="fc-ex-stats-panel">
      <div class="fc-ex-stats-head">
        <h4>📊 Thống kê kỹ năng &amp; Điểm yếu (${analytics.totalAttempts} lượt · Chuẩn ${analytics.overallAccuracy}%)</h4>
        <button type="button" class="fc-ex-quick-pill" id="fc-ex-stats-close-btn">✕ Đóng</button>
      </div>
      ${analytics.skills.length ? `
        <div class="fc-ex-stats-grid">
          ${analytics.skills.map(sk => `
            <div class="fc-ex-skill-row">
              <div class="fc-ex-skill-top">
                <span>${sk.icon} ${escapeHtml(sk.label)}</span>
                <span>${sk.accuracyPct}% (${sk.correct}/${sk.total})</span>
              </div>
              <div class="fc-ex-skill-bar ${sk.accuracyPct < 70 ? 'is-weak' : ''}">
                <span style="width:${sk.accuracyPct}%"></span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : '<p class="muted" style="margin:0;font-size:12.5px;">Chưa có dữ liệu lỗi theo kỹ năng — làm vài câu Bài tập để hệ thống tự tổng hợp điểm yếu nhé!</p>'}
      ${analytics.topWeakUnits.length ? `
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;">🎯 Chủ điểm / Nhóm từ hay sai nhất:</div>
          <div class="fc-ex-unit-chips">
            ${analytics.topWeakUnits.map(u => `<span class="fc-ex-unit-chip">${escapeHtml(u.name)} · sai ${u.wrong} (${u.accuracyPct}%)</span>`).join('')}
          </div>
        </div>
      ` : ''}
      <div class="fc-ex-stats-exports">
        <button type="button" class="fc-ex-quick-pill" id="fc-export-weak-csv-btn" ${weakVocabCount ? '' : 'disabled'}>📥 Xuất Từ hay sai CSV (${weakVocabCount})</button>
        <button type="button" class="fc-ex-quick-pill" id="fc-export-weak-quizlet-btn" ${weakVocabCount ? '' : 'disabled'}>📋 Xuất cho Quizlet (${weakVocabCount})</button>
      </div>
    </div>` : '';

  const modeBar = `
    <div class="fc-ex-hub ${(ui.fcHubCollapsed ?? (typeof window !== 'undefined' && window.innerWidth <= 768)) ? 'is-collapsed' : ''}" role="region" aria-label="Phân loại chế độ bài tập">
      <div class="fc-ex-hub-groups">
        <div class="fc-ex-hub-group is-practice">
          <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">⚡</span><span class="fc-ex-hub-title-txt">LUYỆN TẬP &amp; PHẢN XẠ</span></div>
          <div class="fc-ex-hub-pills">
            <button type="button" class="fc-ex-pill ${activeMode === 'mix' ? 'active' : ''}" data-fc-ex-mode="mix">🎲 Hỗn hợp phản xạ</button>
            <button type="button" class="fc-ex-pill is-smart ${activeMode === 'smart_5m' ? 'active' : ''}" data-fc-ex-mode="smart_5m" title="Gom tự động 10 câu ưu tiên từ hay sai + SRS + tự luận ngắn (~5 phút)">⚡ Ôn nhanh 5p</button>
          </div>
        </div>
        <div class="fc-ex-hub-group is-audio">
          <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">🎧</span><span class="fc-ex-hub-title-txt">NGHE &amp; NÓI AI</span></div>
          <div class="fc-ex-hub-pills">
            <button type="button" class="fc-ex-pill ${activeMode === 'dictation' ? 'active' : ''}" data-fc-ex-mode="dictation" title="Nghe câu mẫu từ giọng AI và chép lại chính xác từng từ">🎧 Nghe chép</button>
            <button type="button" class="fc-ex-pill ${activeMode === 'shadowing' ? 'active' : ''}" data-fc-ex-mode="shadowing" title="Nghe giọng AI mẫu rồi đọc nhại để chấm độ khớp phát âm">🎙️ Đọc nhại</button>
          </div>
        </div>
        <div class="fc-ex-hub-group is-exam">
          <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">🏆</span><span class="fc-ex-hub-title-txt">KIỂM TRA &amp; THI THỬ</span></div>
          <div class="fc-ex-hub-pills">
            <button type="button" class="fc-ex-pill ${activeMode === 'mini_b1' ? 'active' : ''}" data-fc-ex-mode="mini_b1" title="Thi thử Mini B1 bấm giờ 15 phút theo từng chặng Review (3 Unit)">🏆 Thi thử B1</button>
            <button type="button" class="fc-ex-pill ${activeMode === 'ai_exam' ? 'active' : ''}" data-fc-ex-mode="ai_exam">🎓 Đề thi AI (Live)</button>
          </div>
        </div>
        <div class="fc-ex-hub-group is-vocab">
          <div class="fc-ex-hub-label"><span class="fc-ex-hub-ico">🧠</span><span class="fc-ex-hub-title-txt">TỪ VỰNG CHUYÊN SÂU</span></div>
          <div class="fc-ex-hub-pills">
            <button type="button" class="fc-ex-pill ${activeMode === 'mastered_review' ? 'active' : ''}" data-fc-ex-mode="mastered_review">🧠 Từ đã thuộc (${masteredUniqueCount})</button>
            <button type="button" class="fc-ex-pill ${activeMode === 'weak_review' ? 'active' : ''}" data-fc-ex-mode="weak_review">⚠️ Từ hay sai (${weakVocabCount})</button>
          </div>
        </div>
      </div>
      <div class="fc-ex-hub-utils">
        <button type="button" class="fc-ex-quick-pill ${ui.fcShowSkillStats ? 'active' : ''}" id="fc-ex-stats-toggle-btn" title="Xem thống kê lỗi theo từng kỹ năng và xuất từ hay sai">📊 Thống kê kỹ năng</button>
        <button type="button" class="fc-ex-quick-pill is-collapse-toggle" id="fc-ex-hub-collapse-btn" aria-expanded="${ui.fcHubCollapsed ? 'false' : 'true'}" title="Thu gọn hoặc mở bảng chọn chế độ bài tập">${ui.fcHubCollapsed ? '▼ Mở chọn chế độ' : '▲ Thu gọn'}</button>
        <button type="button" class="fc-ex-share-btn" id="fc-ex-copy-link-btn" title="Sao chép đường dẫn riêng mở thẳng trang Bài tập (#bai-tap)">🔗 Link riêng</button>
      </div>
    </div>
    ${statsPanelHtml}`;

  if (activeMode === 'ai_exam') {
    return renderLiveAiExamPanel(modeBar, deck);
  }
  if (activeMode === 'dictation' || activeMode === 'shadowing' || activeMode === 'mini_b1') {
    return renderBigUpdateModePanel(activeMode, modeBar, deck);
  }

  if (!ui.fcExerciseRound || ui.fcExerciseRound.mode !== activeMode || (!ui.fcExerciseRound.questions?.length && activeMode !== 'mastered_review' && activeMode !== 'weak_review')) {
    ui.fcExerciseRound = createVocabExerciseRound(deck, activeMode);
  }
  const round = ui.fcExerciseRound;

  if (activeMode === 'weak_review' && (!round || !round.questions?.length)) {
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="empty-state" style="padding:28px 16px;">
          <div style="font-size:38px;margin-bottom:8px;">🎉</div>
          <h3>Chưa có từ hay sai nào!</h3>
          <p class="muted" style="max-width:440px;margin:6px auto 14px;">Tuyệt vời! Bạn chưa bị sai lặp lại từ nào. Hãy luyện tiếp ở chế độ Hỗn hợp phản xạ để hệ thống tự lọc từ khó cho bạn.</p>
          <button type="button" class="btn-3d btn-indigo btn-sm" data-fc-ex-mode="mix">🎲 Quay lại Hỗn hợp phản xạ</button>
        </div>
      </section>`;
  }
  if (activeMode === 'mastered_review' && (!round || !round.questions?.length)) {
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="ai-exam-intro" style="text-align:center;padding:34px 20px;">
          <div style="font-size:38px;margin-bottom:8px;">🧠</div>
          <h3 style="margin:0 0 8px;">Chưa có từ nào trong mục Đã thuộc</h3>
          <p class="muted" style="max-width:520px;margin:0 auto 16px;">Trả lời đúng liên tiếp <strong>5 lần</strong> ở mục <strong>Hỗn hợp phản xạ</strong> (tần suất xuất hiện sẽ tự giảm dần) hoặc đánh dấu <em>Đã thuộc</em> trong tab Từ vựng để mở khóa bài kiểm tra này.</p>
          <button type="button" class="btn-3d btn-indigo btn-sm" data-fc-ex-mode="mix">🎲 Quay lại Hỗn hợp phản xạ</button>
        </div>
      </section>`;
  }

  if (round.finished) {
    const total = round.questions.length;
    const pct = total ? Math.round((round.score / total) * 100) : 0;
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="fc-ex-summary">
          <div class="fc-ex-score-ring">${round.score}<span>/${total}</span></div>
          <div>
            <h3>${pct >= 80 ? '🔥 Phản xạ xuất sắc!' : pct >= 50 ? '👍 Khá ổn, luyện thêm chút nữa!' : '💪 Cần ôn kỹ lại các từ vừa sai!'}</h3>
            <p>Độ chính xác <strong>${pct}%</strong> · Chuỗi đúng dài nhất <strong>${round.bestStreak}</strong> · Thưởng <strong>+${round.xpEarned} XP</strong></p>
          </div>
        </div>
        ${round.missedCards.length ? `
          <div class="fc-ex-missed">
            <h4>⚠️ Từ cần xem lại (${round.missedCards.length} từ)</h4>
            <div class="fc-ex-missed-list">
              ${round.missedCards.map(c => {
                if (c.prompt && Array.isArray(c.options)) {
                  const ans = c.options[c.answer];
                  const fullSent = c.prompt.replace(/_{3,}/g, ans);
                  return `
                    <div class="fc-ex-missed-row">
                      <div>
                        <span class="badge badge-amber">${escapeHtml(c.tag)}</span>
                        <strong class="en-text">${escapeHtml(ans)}</strong>
                        <span class="fc-ex-missed-vi">— ${escapeHtml(c.tip)}</span>
                      </div>
                      <button type="button" class="icon-btn" data-speak="${escapeHtml(fullSent)}" aria-label="Nghe lại câu mẫu"><i data-lucide="volume-2" width="16" height="16"></i></button>
                    </div>`;
                }
                return `
                  <div class="fc-ex-missed-row">
                    <div>
                      <strong class="en-text">${escapeHtml(c.word)}</strong>
                      <span class="badge badge-indigo">STT ${c.displayNo || c.parentId}</span>
                      <span class="fc-ex-missed-vi">— ${escapeHtml(c.meaning)}</span>
                    </div>
                    <button type="button" class="icon-btn" data-speak="${escapeHtml(c.word)}" aria-label="Nghe lại ${escapeHtml(c.word)}"><i data-lucide="volume-2" width="16" height="16"></i></button>
                  </div>`;
              }).join('')}
            </div>
          </div>` : ''}
        <div class="fc-ex-actions">
          <button type="button" class="btn-3d btn-green" id="fc-ex-new-round">🔄 Làm bộ mới (20–30 câu)</button>
          ${round.missedCards.length ? '<button type="button" class="btn-3d btn-amber" id="fc-ex-retry-missed">🎯 Ôn lại các từ vừa sai</button>' : ''}
        </div>
      </section>`;
  }

  const q = round.questions[round.index];
  const card = q.card;
  const pct = Math.round(((round.index + 1) / round.questions.length) * 100);
  const typeTag = q.type === 'exam' ? `🎓 ${q.examItem.tag}`
    : q.type === 'error' ? `🔎 ${q.errorItem.tag}`
    : q.type === 'essay' ? '✍️ Tự luận viết câu 100%'
    : q.type === 'scramble' ? '🧩 Ghép câu phản xạ'
    : q.type === 'en2vi' ? '🇬🇧→🇻🇳 Chọn nghĩa tiếng Việt'
    : q.type === 'vi2en' ? '🇻🇳→🇬🇧 Chọn từ tiếng Anh'
    : q.type === 'fill' ? '⚡ Điền từ nhanh vào ngữ cảnh'
    : '🎧 Nghe phát âm & Chọn đáp án';

  const hintText = (() => {
    const target = String(q.expectedAnswer || card.word || '').trim();
    if (!target) return '';
    return target.split(' ').map(w => w.length <= 2 ? w[0] + '_' : w[0] + ' ' + '_ '.repeat(Math.max(1, w.length - 2)) + w[w.length - 1]).join('   ');
  })();

  return `
    <section class="card fc-ex-card stack-md">
      ${modeBar}
      <div class="fc-ex-meta">
        <span>Câu <strong>${round.index + 1} / ${round.questions.length}</strong>${q.type === 'exam' ? ` · <span class="badge badge-indigo" title="Mỗi lượt bốc ngẫu nhiên 20–30 câu từ toàn bộ ngân hàng đề">Ngẫu nhiên từ kho ${IELTS_TOEIC_DRILLS.length} câu</span>` : q.type === 'error' ? ` · <span class="badge badge-indigo" title="Mỗi lượt bốc ngẫu nhiên từ toàn bộ ngân hàng sửa lỗi">Ngẫu nhiên từ kho ${ERROR_SPOT_DRILLS.length} câu</span>` : card.isIdiomCard ? ` · <span class="badge badge-amber">✨ Thành ngữ #${card.idiomNum}</span>` : ` · <span class="badge badge-indigo">STT ${card.displayNo || card.parentId}</span>`}</span>
        <div class="fc-ex-meta-right">
          ${activeMode === 'smart_5m' ? '<span class="badge badge-amber">⚡ Phiên 5 phút</span>' : ''}
          <span class="badge badge-sky">${typeTag}</span>
          ${(() => {
            if (!card || q.type === 'exam' || q.type === 'error' || card.isIdiomCard) return '';
            const st = getVocabMasteryStat(card.parentId ?? card.id);
            if (activeMode === 'mastered_review') {
              const cls = st.masteredReviewWrongs >= 2 ? 'badge-amber' : 'badge-indigo';
              return `<span class="badge ${cls}" title="Sai quá 3 lần từ lúc vào Đã thuộc sẽ tự quay lại Chưa thuộc">🧠 Sai đã thuộc: ${st.masteredReviewWrongs}/${MASTERED_MAX_ALLOWED_WRONGS}</span>`;
            }
            if (st.correctStreak > 0) {
              return `<span class="badge badge-indigo" title="Trả lời đúng 5 lần liên tiếp sẽ tự động đưa vào Đã thuộc">📈 Chuỗi từ: ${st.correctStreak}/${AUTO_MASTER_STREAK_TARGET}</span>`;
            }
            return '';
          })()}
          <span class="badge badge-green">Đúng: ${round.score}</span>
          ${round.streak >= 2 ? `<span class="badge badge-amber">🔥 Combo x${round.streak}</span>` : ''}
        </div>
      </div>
      <div class="progress-track" style="height:9px;background:var(--border);"><div class="progress-fill" style="width:${pct}%"></div></div>

      <div class="fc-ex-prompt">
        ${q.type === 'exam' ? `
          <div class="fc-ex-prompt-kicker">Dạng bài hay gặp trong đề thi IELTS / TOEIC:</div>
          <div class="fc-ex-cloze en-text">${renderExamPromptHtml(q)}</div>
        ` : q.type === 'error' ? `
          <div class="fc-ex-prompt-kicker">Tìm chỗ sai & cách sửa đúng trong câu sau:</div>
          <div class="fc-ex-cloze en-text">${escapeHtml(q.errorItem.prompt)}</div>
        ` : q.type === 'essay' ? `
          <div class="fc-ex-prompt-kicker">Viết lại câu tiếng Việt sau bằng tiếng Anh hoàn chỉnh (chấp nhận viết tắt & từ đồng nghĩa):</div>
          <div class="fc-ex-prompt-main">${q.targetVi ? escapeHtml(q.targetVi) : (q.viPending ? '⏳ Đang tự dịch nghĩa câu ví dụ...' : `Viết một câu tiếng Anh dùng từ "${escapeHtml(card.word || '')}"`)}</div>
          ${q.hintShown && !q.answered ? `<div class="fc-ex-hint-pill">💡 Gợi ý nhẹ: <strong>${escapeHtml(q.lightHint)}</strong></div>` : ''}
        ` : q.type === 'scramble' ? `
          <div class="fc-ex-prompt-kicker">Bấm ghép tất cả ${q.poolTokens.length} từ bên dưới thành câu tiếng Anh hoàn chỉnh:</div>
          <div class="fc-ex-prompt-main">${q.targetVi ? escapeHtml(q.targetVi) : (q.viPending ? '⏳ Đang tự dịch nghĩa câu ví dụ...' : `Ghép câu có chứa từ "${escapeHtml(card.word || '')}"`)}</div>
          ${(!q.targetVi && card.meaning) ? `<div class="fc-ex-prompt-sub"><span>Từ trọng tâm: <strong class="en-text">${escapeHtml(card.word || '')}</strong> — ${escapeHtml(card.meaning)}</span></div>` : ''}
        ` : q.type === 'en2vi' ? `
          <div class="fc-ex-prompt-kicker">Từ tiếng Anh này có nghĩa là gì?</div>
          <div class="fc-ex-prompt-main en-text">${escapeHtml(card.word)}</div>
          <div class="fc-ex-prompt-sub">
            <span class="vocab-pos-pill">${escapeHtml(card.pos)}</span>
            ${card.ipa ? `<span class="fc-ipa" style="margin:0;">${escapeHtml(card.ipa)}</span>` : ''}
            <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(card.word)}" data-speak-ipa="${escapeHtml(card.ipa || '')}" data-speak-pos="${escapeHtml(card.pos || '')}"><i data-lucide="volume-2" width="15" height="15"></i> Nghe</button>
            <button type="button" class="fc-ex-slow-btn" data-speak="${escapeHtml(card.word)}" data-speak-rate="0.75" data-speak-ipa="${escapeHtml(card.ipa || '')}" data-speak-pos="${escapeHtml(card.pos || '')}" title="Nghe chậm 0.75x rõ nối âm">🐢 0.75x</button>
          </div>
        ` : q.type === 'vi2en' ? `
          <div class="fc-ex-prompt-kicker">Chọn từ/cụm tiếng Anh đúng cho nghĩa sau:</div>
          <div class="fc-ex-prompt-main">${escapeHtml(card.meaning)}</div>
          <div class="fc-ex-prompt-sub"><span class="vocab-pos-pill">${escapeHtml(card.pos)}</span></div>
        ` : q.type === 'listen' ? `
          <div class="fc-ex-prompt-kicker">Nghe kỹ giọng AI và chọn đúng từ + nghĩa tương ứng:</div>
          <div class="fc-ex-listen-row">
            <button type="button" class="btn-3d btn-sky" data-speak="${escapeHtml(card.word)}" data-speak-ipa="${escapeHtml(card.ipa || '')}" data-speak-pos="${escapeHtml(card.pos || '')}"><i data-lucide="volume-2" width="18" height="18"></i> Nghe phát âm (phím S)</button>
            <button type="button" class="fc-ex-slow-btn" data-speak="${escapeHtml(card.word)}" data-speak-rate="0.75" data-speak-ipa="${escapeHtml(card.ipa || '')}" data-speak-pos="${escapeHtml(card.pos || '')}" title="Nghe chậm 0.75x để bắt rõ nối âm">🐢 Nghe chậm 0.75x</button>
          </div>
          ${q.answered && !q.correct ? `<div class="fc-ex-prompt-sub"><strong class="en-text">${escapeHtml(card.word)}</strong> ${card.ipa ? `<span>${escapeHtml(card.ipa)}</span>` : ''}</div>` : ''}
        ` : `
          <div class="fc-ex-prompt-kicker">${q.maskedSentence ? 'Điền từ tiếng Anh thích hợp vào chỗ trống:' : 'Gõ nhanh từ tiếng Anh tương ứng với nghĩa sau:'}</div>
          ${q.maskedSentence
            ? `<div class="fc-ex-cloze en-text">${renderClozeSentenceHtml(q)}</div>`
            : `<div class="fc-ex-prompt-main">${escapeHtml(card.meaning)}</div>
               <div class="fc-ex-cloze fc-ex-cloze-standalone en-text">${renderClozeBlankSlots(q.expectedAnswer, q.userInput, q.answered, q.correct)}</div>`}
          <div class="fc-ex-prompt-sub">
            <span class="vocab-pos-pill">${escapeHtml(card.pos)}</span>
            ${formatClozeLengthMeta(q.expectedAnswer) ? `<span class="fc-cloze-len-pill">${escapeHtml(formatClozeLengthMeta(q.expectedAnswer))}</span>` : ''}
            <span>Nghĩa: <strong>${escapeHtml(card.meaning)}</strong></span>
            ${card.exampleVi && q.maskedSentence ? `<span class="fc-ex-cloze-vi">(${escapeHtml(card.exampleVi)})</span>` : ''}
          </div>
          ${q.hintShown && !q.answered ? `<div class="fc-ex-hint-pill">💡 Gợi ý mặt chữ: <strong class="en-text">${escapeHtml(hintText)}</strong></div>` : ''}
        `}
      </div>

      ${q.type === 'essay' ? `
        <form id="fc-ex-essay-form" class="fc-essay-wrap">
          <textarea id="fc-essay-input" class="input-field en-text fc-essay-textarea" rows="1" placeholder="Viết câu tiếng Anh tại đây... (Enter nộp · Shift+Enter xuống dòng)" autocomplete="off" ${q.answered || q.grading ? 'disabled' : ''}>${escapeHtml(q.userInput || '')}</textarea>
          ${!q.answered ? `
            <div class="fc-sc-actions">
              <button type="button" class="btn-3d btn-white btn-sm" id="fc-ex-hint-btn" ${q.grading ? 'disabled' : ''}>💡 Gợi ý nhẹ</button>
              <button type="submit" class="btn-3d btn-green" id="fc-essay-check-btn" ${q.grading ? 'disabled' : ''}>${q.grading ? '⏳ AI đang chấm...' : 'Chấm câu tự luận (+20 XP)'}</button>
            </div>
          ` : ''}
        </form>
      ` : q.type === 'fill' ? `
        <form id="fc-ex-fill-form" class="fc-ex-fill-row">
          <input id="fc-ex-input" class="input-field en-text" type="text" placeholder="Gõ từ tiếng Anh tại đây..." autocomplete="off" value="${escapeHtml(q.userInput || '')}" ${q.answered ? 'disabled' : ''}>
          ${!q.answered ? `
            <button type="button" class="btn-3d btn-white btn-sm" id="fc-ex-hint-btn">💡 Gợi ý</button>
            <button type="submit" class="btn-3d btn-green">Kiểm tra</button>
          ` : ''}
        </form>
      ` : q.type === 'scramble' ? `
        <div class="fc-sc-wrap">
          <div class="fc-sc-dropzone ${q.answered ? (q.correct ? 'is-ok' : 'is-bad') : ''}">
            ${q.pickedTokenIds.length
              ? q.pickedTokenIds.map((tid, pos) => {
                  const tok = q.poolTokens.find(t => t.id === tid);
                  return `<button type="button" class="fc-sc-chip is-picked en-text" data-fc-sc-unpick="${pos}" ${q.answered ? 'disabled' : ''}>${escapeHtml(tok?.text || '')}</button>`;
                }).join('')
              : '<span class="fc-sc-placeholder">Bấm vào từng từ bên dưới để ghép thành câu...</span>'}
          </div>
          <div class="fc-sc-bank">
            ${q.poolTokens.map(tok => {
              const used = q.pickedTokenIds.includes(tok.id);
              return `<button type="button" class="fc-sc-chip en-text ${used ? 'is-used' : ''}" data-fc-sc-pick="${tok.id}" ${used || q.answered ? 'disabled' : ''}>${escapeHtml(tok.text)}</button>`;
            }).join('')}
          </div>
          ${!q.answered ? `
            <div class="fc-sc-actions">
              <button type="button" class="btn-3d btn-white btn-sm" id="fc-sc-clear-btn">↺ Xóa chọn</button>
              <button type="button" class="btn-3d btn-green" id="fc-sc-check-btn">Kiểm tra câu (${q.pickedTokenIds.length}/${q.poolTokens.length})</button>
            </div>
          ` : ''}
        </div>
      ` : `
        <div class="fc-ex-options">
          ${q.options.map((opt, idx) => {
            let cls = 'fc-ex-opt';
            if (q.answered) {
              if (opt.isCorrect) cls += ' is-correct';
              else if (idx === q.selectedIdx) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-fc-ex-opt="${idx}" ${q.answered ? 'disabled' : ''}>
                <span class="fc-ex-opt-key">${idx + 1}</span>
                <span class="fc-ex-opt-text ${q.type === 'vi2en' || q.type === 'exam' || q.type === 'error' ? 'en-text' : ''}">${escapeHtml(opt.label)}</span>
              </button>`;
          }).join('')}
        </div>
      `}

      ${q.answered ? `
        <div class="fc-ex-feedback ${q.correct ? 'ok' : 'bad'}">
          <div class="fc-ex-feedback-head">
            <strong>${q.correct ? (q.acceptedNoteVi ? `✅ Chính xác! <span style="font-weight:600;font-size:12.5px;">(${escapeHtml(q.acceptedNoteVi)})</span>` : '✅ Chính xác!') : `❌ Chưa đúng — Câu mẫu: ${escapeHtml(q.type === 'exam' ? q.examItem.options[q.examItem.answer] : q.type === 'error' ? q.errorItem.options[q.errorItem.answer] : (q.type === 'scramble' || q.type === 'essay') ? q.targetSentence : q.type === 'fill' ? q.expectedAnswer : q.type === 'en2vi' ? card.meaning : card.word)}`}</strong>
            <button type="button" class="icon-btn" data-speak="${escapeHtml((q.type === 'essay' || q.type === 'scramble') ? (q.targetSentence || card.example || card.word) : (card.example || card.word))}" aria-label="Nghe ví dụ"><i data-lucide="volume-2" width="16" height="16"></i></button>
          </div>
          ${card.example ? `<div class="en-text" style="font-style:italic;font-size:13px;">"${escapeHtml(card.example)}"${card.exampleVi ? ` <span style="font-style:normal;color:var(--indigo-text);font-weight:700;">→ ${escapeHtml(card.exampleVi)}</span>` : ''}</div>` : ''}
          ${q.type === 'essay' && q.gradeReasonVi ? `<div style="font-size:12.5px;margin-top:4px;font-weight:600;">🧠 ${escapeHtml(q.gradeReasonVi)}</div>` : ''}${q.type === 'essay' && q.betterVersion ? `<div style="font-size:12.5px;margin-top:3px;">✨ Cách viết tự nhiên hơn: <strong class="en-text">${escapeHtml(q.betterVersion)}</strong></div>` : ''}${card.tip ? `<div style="font-size:12.5px;margin-top:3px;">💡 ${escapeHtml(card.tip)}</div>` : ''}${q.type === 'essay' && q.usedLocalFallback ? `<div class="fc-essay-regrade-row"><button type="button" id="fc-essay-regrade-ai-btn" class="fc-essay-regrade-btn" ${q.grading ? 'disabled' : ''}>${q.grading ? '⏳ Đang chấm bằng não AI...' : '🧠 Chấm lại bằng não AI'}</button></div>` : ''}
        </div>
        <div class="fc-ex-actions">
          <button type="button" class="btn-3d btn-green" id="fc-ex-next-btn">${round.index + 1 < round.questions.length ? 'Câu tiếp theo →' : 'Xem kết quả tổng kết →'}</button>
        </div>
      ` : ''}
    </section>`;
}

function renderExercisesTab() {
  const allVocab = getAllVocab();
  const deck = expandVocabToSenseItems(allVocab);
  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'bino',
        theme: 'indigo',
        eyebrow: '📝 BÀI TẬP PHẢN XẠ & LUYỆN THI',
        title: `Bài Tập Phản Xạ Tiếng Anh (${deck.length} từ · ${IELTS_TOEIC_DRILLS.length} câu IELTS/TOEIC)`,
        desc: 'Luyện phản xạ giao tiếp qua trắc nghiệm Anh–Việt, Việt–Anh, điền từ nhanh, nghe chọn và mục luyện dạng bẫy hay gặp trong IELTS, TOEIC.'
      })}
      <div id="exercise-stage-host">${renderVocabExercises(deck)}</div>
    </div>
  `;
}

function renderFlashcards() {
  const allVocab = getAllVocab();
  const filtered = getFilteredVocab();
  const deck = expandVocabToSenseItems(filtered);
  if (ui.fcIndex >= deck.length) ui.fcIndex = Math.max(0, deck.length - 1);
  const current = deck[ui.fcIndex] || null;
  const pct = deck.length ? Math.round(((ui.fcIndex + 1) / deck.length) * 100) : 0;

  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'flashy',
        theme: 'amber',
        eyebrow: '⭐ FLASHY · THẺ LẬT DỌC ÊM MẮT KHÔNG GIẬT',
        title: `Kho Từ Vựng Trọng Tâm (${allVocab.length} từ · ${expandVocabToSenseItems(allVocab).length} nghĩa)`,
        desc: 'Từ có nhiều nghĩa/từ loại được giữ gọn 1 STT trong danh sách, nhưng tách thành các thẻ & câu hỏi độc lập kèm gợi ý loại từ khi lật thẻ!'
      })}
      <section class="card card-compact fc-command-bar-v94">
        <div class="fc-cmd-row fc-cmd-top">
          <div class="fc-cmd-left">
            <div class="segmented fc-seg-v94">
              <button type="button" class="seg-btn ${ui.fcView !== 'table' ? 'active' : ''}" data-fc-view="cards">🃏 Lật thẻ SRS (${deck.length})</button>
              <button type="button" class="seg-btn ${ui.fcView === 'table' ? 'active' : ''}" data-fc-view="table">📋 Danh sách (${allVocab.length})</button>
            </div>
          </div>
          <div class="fc-cmd-right">
            <select id="fc-status-select" class="select-field fc-select-v94" aria-label="Lọc trạng thái thuộc">
              <option value="all" ${ui.fcStatus === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
              <option value="new" ${ui.fcStatus === 'new' ? 'selected' : ''}>Chưa thuộc</option>
              <option value="learning" ${ui.fcStatus === 'learning' ? 'selected' : ''}>Đang nhớ</option>
              <option value="mastered" ${ui.fcStatus === 'mastered' ? 'selected' : ''}>Đã thuộc</option>
              <option value="weak" ${ui.fcStatus === 'weak' ? 'selected' : ''}>⚠️ Từ hay sai (${getAllVocab().filter(v => { const m = getVocabMasteryStat(v.id); return (Number(m.totalWrong) || 0) > 0 || (Number(m.masteredReviewWrongs) || 0) > 0; }).length})</option>
            </select>
            <select id="fc-sort-select" class="select-field fc-select-v94" title="Sắp xếp thứ tự từ vựng">
              <option value="newest" ${ui.fcSort === 'newest' ? 'selected' : ''}>🆕 Mới nhất → Cũ nhất</option>
              <option value="oldest" ${ui.fcSort === 'oldest' ? 'selected' : ''}>🔢 Cũ nhất → Mới nhất</option>
            </select>
          </div>
        </div>
        <div class="fc-cmd-divider" aria-hidden="true"></div>
        <div class="fc-cmd-row fc-cmd-bottom">
          <div class="fc-cmd-left">
            <span class="fc-voice-pill">🇺🇸 Giọng Anh–Mỹ · <strong>${state.speechRate || ENGLISH_SPEECH_RATE}x</strong></span>
            ${ui.fcView !== 'table' ? '<button type="button" id="fc-shuffle-btn" class="btn-3d btn-white btn-sm fc-act-subtle"><i data-lucide="shuffle" width="14" height="14"></i> Trộn thẻ</button>' : ''}
            
          </div>
          <div class="fc-cmd-right">
            ${ui.fcStatus === 'weak' ? '<button type="button" id="fc-export-weak-csv-btn" class="btn-3d btn-white btn-sm fc-act-subtle" title="Xuất danh sách từ hay sai ra file CSV">📥 CSV</button><button type="button" id="fc-export-weak-quizlet-btn" class="btn-3d btn-white btn-sm fc-act-subtle" title="Xuất danh sách từ hay sai chuẩn Quizlet">📋 Quizlet</button>' : ''}
            <button type="button" id="open-add-word-btn" class="btn-3d btn-green btn-sm fc-act-primary"><i data-lucide="plus" width="15" height="15"></i> Thêm từ mới</button>
          </div>
        </div>
      </section>
      ${ui.fcView === 'table' ? renderVocabTable(filtered) : renderFlashcardStage(current, deck.length, pct)}
    </div>
  `;
}

function formatVocabPosVi(pos) {
  const raw = String(pos || '').trim();
  const low = raw.toLowerCase();
  const map = {
    'v': 'v. / động từ',
    'v.': 'v. / động từ',
    'n': 'n. / danh từ',
    'n.': 'n. / danh từ',
    'adj': 'adj. / tính từ',
    'adj.': 'adj. / tính từ',
    'adv': 'adv. / trạng từ',
    'adv.': 'adv. / trạng từ',
    'prep': 'prep. / giới từ',
    'conj': 'conj. / liên từ',
    'phr': 'phr. / cụm từ',
    'phr v': 'phr.v / cụm động từ',
    'idiom': 'idiom / thành ngữ'
  };
  return map[low] || raw || 'từ vựng';
}

function renderFlashcardInnerHtml(card) {
  const st = getVocabStatus(card.parentId ?? card.id);
  const srsMeta = st === 'mastered'
    ? { ratio: '3/3', pct: 100, label: 'Thuộc', cls: 'is-mastered' }
    : st === 'learning'
      ? { ratio: '2/3', pct: 66, label: 'Đang nhớ', cls: 'is-learning' }
      : { ratio: '0/3', pct: 14, label: 'Mới học', cls: 'is-new' };
  const posFull = formatVocabPosVi(card.pos);
  const unitLabel = card.unit ? escapeHtml(card.unit) : 'Destination B1';
  const senseTag = card.isMultiSense ? ` · Nghĩa ${card.senseIdx + 1}/${card.senseCount}` : '';
  return `
    <div class="flashcard-inner ${ui.fcFlipped ? 'flipped' : ''}">
      <div class="flashcard-face flashcard-front is-v189-front">
        <div class="fc-v189-top">
          <div class="fc-v189-pills">
            <span class="fc-v189-badge">STT ${card.displayNo || card.parentId} · ${unitLabel}${senseTag}</span>
          </div>
          <div class="fc-srs-ring-wrap ${srsMeta.cls}" title="Mức ghi nhớ SRS: ${srsMeta.label}">
            <div class="fc-srs-ring" style="--srs-pct:${srsMeta.pct}%;">
              <span>${srsMeta.ratio}</span>
            </div>
            <small>${srsMeta.label}</small>
          </div>
        </div>

        <div class="fc-v189-front-body">
          <div class="fc-word fc-v189-word en-text">${escapeHtml(card.word)}</div>
          <div class="fc-v189-meta-row">
            ${card.ipa ? `<span class="fc-ipa fc-v189-ipa">${escapeHtml(card.ipa)}</span>` : ''}
            <span class="fc-v189-pos-pill">${escapeHtml(posFull)}</span>
          </div>
        </div>

        <div class="fc-v189-bottom-bar">
          <div class="fc-v189-audio-group">
            <button type="button" class="btn-3d btn-sky fc-v189-audio-btn" data-speak="${escapeHtml(card.word)}" data-speak-ipa="${escapeHtml(card.ipa || '')}" data-speak-pos="${escapeHtml(card.pos || '')}">🔊 Giọng AI chuẩn</button>
            <button type="button" class="fc-v189-slow-btn" data-speak="${escapeHtml(card.word)}" data-speak-rate="0.75" data-speak-ipa="${escapeHtml(card.ipa || '')}" data-speak-pos="${escapeHtml(card.pos || '')}" title="Nghe chậm 0.75x">🐢 0.75x</button>
          </div>
          <span class="fc-v189-flip-hint">⇅ Chạm để lật dọc</span>
        </div>
      </div>

      <div class="flashcard-face flashcard-back is-v189-back">
        <div class="fc-v189-top">
          <span class="fc-v189-back-pill">💡 Nghĩa &amp; Ví dụ</span>
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" class="fc-v189-back-audio" data-speak="${escapeHtml(card.example || card.word)}">🔊 Nghe ví dụ</button>
            <span class="fc-v189-flip-hint is-light">⇅ Lật lại</span>
          </div>
        </div>

        <div class="fc-v189-back-body">
          <div class="fc-v189-back-word-row">
            <span class="fc-v189-back-word en-text">${escapeHtml(card.word)}</span>
            <span class="fc-v189-back-pos">${escapeHtml(card.pos || '')}</span>
          </div>
          <div class="fc-v189-back-meaning">${escapeHtml(card.meaning)}</div>
          ${card.example ? `
            <div class="fc-v189-example-box">
              <div class="fc-v189-ex-en en-text">"${escapeHtml(card.example)}"</div>
              ${card.exampleVi ? `<div class="fc-v189-ex-vi">→ ${escapeHtml(card.exampleVi)}</div>` : ''}
            </div>
          ` : ''}
          ${card.tip ? `<div class="fc-v189-tip-line">✨ Mẹo nhớ: ${escapeHtml(card.tip)}</div>` : ''}
        </div>
      </div>
    </div>
  `;
}

function updateFlashcardInPlace(direction = 'next') {
  lastSpeechContextKey = speechContextKey();
  const list = getFlashcardDeck();
  if (!list.length) { render(); return; }
  if (ui.fcIndex >= list.length) ui.fcIndex = 0;
  const card = list[ui.fcIndex];
  const zone = document.getElementById('flashcard-flip-zone');
  if (!zone) { render(); return; }

  const pct = Math.round(((ui.fcIndex + 1) / list.length) * 100);
  const counterEl = document.getElementById('fc-counter-label');
  if (counterEl) {
    counterEl.innerHTML = `Thẻ <strong>${ui.fcIndex + 1} / ${list.length}</strong> · ${escapeHtml(card.unit || 'Tự thêm')}`;
    counterEl.title = card.unit || 'Tự thêm';
  }
  const progEl = document.getElementById('fc-progress-fill');
  if (progEl) progEl.style.width = `${pct}%`;

  zone.innerHTML = renderFlashcardInnerHtml(card);
  zone.classList.remove('fc-slide-next', 'fc-slide-prev');
  void zone.offsetWidth;
  zone.classList.add(direction === 'prev' ? 'fc-slide-prev' : 'fc-slide-next');

  const realWordId = String(card.parentId ?? card.id);
  document.querySelectorAll('[data-srs-rate]').forEach(btn => { btn.dataset.cardId = realWordId; });
  const editBtn = document.getElementById('fc-edit-current-btn');
  if (editBtn) editBtn.dataset.editWord = realWordId;
  const delBtn = document.getElementById('fc-delete-current-btn');
  if (delBtn) delBtn.dataset.deleteWord = realWordId;
  const prevBtn = document.getElementById('fc-prev-btn');
  if (prevBtn) prevBtn.disabled = ui.fcIndex <= 0;

  updateHeaderStats();
  refreshIcons();
}

function renderFlashcardStage(card, total, pct) {
  if (!card) {
    return `<div class="card" style="text-align:center;padding:44px 20px;"><h3 style="margin:0 0 12px;">Không có thẻ nào khớp bộ lọc!</h3><button type="button" id="fc-reset-filter-btn" class="btn-3d btn-indigo btn-sm">Xem tất cả từ</button></div>`;
  }
  const realWordId = card.parentId ?? card.id;
  return `
    <div class="flashcard-stage is-v189-stage stack-md">
      <div class="fc-stage-topbar">
        <span id="fc-counter-label" class="fc-stage-counter" title="${escapeHtml(card.unit || 'Tự thêm')}">Thẻ <strong>${ui.fcIndex + 1} / ${total}</strong> · ${escapeHtml(card.unit || 'Tự thêm')}</span>
        <span class="fc-stage-shortcuts">Space / ↓: lật · ↑: nghe từ / ví dụ · ←/→: chuyển thẻ · 1/2/3: đánh giá</span>
      </div>
      <div class="progress-track" style="height:8px;background:rgba(255,255,255,0.65);"><div id="fc-progress-fill" class="progress-fill" style="width:${pct}%"></div></div>
      <div class="fc-deck-carousel">
        <button type="button" id="fc-prev-btn" class="fc-side-arrow is-prev" aria-label="Thẻ trước" title="Thẻ trước (←)" ${ui.fcIndex <= 0 ? 'disabled' : ''}>‹</button>
        <div class="perspective-scene fc-stacked-deck" id="flashcard-flip-zone">
          ${renderFlashcardInnerHtml(card)}
        </div>
        <button type="button" id="fc-next-btn" class="fc-side-arrow is-next" aria-label="Thẻ sau" title="Thẻ sau (→)">›</button>
      </div>
      <div class="srs-grid is-v189-3d">
        <button type="button" class="fc-srs-btn is-forgot" data-srs-rate="new" data-card-id="${realWordId}">
          <strong>😟 Quên</strong>
          <small>1 · Ôn lại ngay</small>
        </button>
        <button type="button" class="fc-srs-btn is-hard" data-srs-rate="learning" data-card-id="${realWordId}">
          <strong>😐 Hơi nhớ</strong>
          <small>2 · +5 XP · Ôn sớm</small>
        </button>
        <button type="button" class="fc-srs-btn is-good" data-srs-rate="mastered" data-card-id="${realWordId}">
          <strong>✅ Thuộc lòng</strong>
          <small>3 · +10 XP · Đã thuộc</small>
        </button>
      </div>
      <div class="fc-v189-tools-row">
        <button type="button" id="fc-edit-current-btn" class="btn-3d btn-white btn-sm" data-edit-word="${realWordId}">✏️ Sửa từ</button>
        <button type="button" id="fc-delete-current-btn" class="btn-3d btn-white btn-sm" style="color:var(--rose-text);" data-delete-word="${realWordId}" title="Đã thuộc và không muốn ôn lại từ này nữa">🗑️ Xóa khỏi ôn</button>
      </div>
    </div>
  `;
}

function renderVocabTable(list) {
  return `
    <div class="stack-md">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <input id="fc-search-input" class="input-field" style="flex:1;min-width:220px;" placeholder="🔎 Tìm từ tiếng Anh, nghĩa tiếng Việt..." value="${escapeHtml(ui.fcSearch)}">
        <span class="badge badge-indigo">Hiển thị ${list.length} từ (${expandVocabToSenseItems(list).length} nghĩa)</span>
      </div>
      <div class="table-wrap">
        <table class="vocab-table">
          <thead><tr><th style="width:62px;">STT</th><th style="min-width:185px;">Từ vựng</th><th>Nghĩa, Ví dụ & Mẹo nhớ</th><th style="width:195px;">Trạng thái & Sửa / Xóa</th></tr></thead>
          <tbody>
            ${list.map(item => {
              const st = getVocabStatus(item.id);
              const allSenses = getWordAllSenses(item);
              const isMulti = allSenses.length > 1;
              const posSummary = formatWordPosSummary(item);
              return `
                <tr>
                  <td style="font-weight:900;color:var(--text-muted);">${item.displayNo || item.id}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <button type="button" class="icon-btn" style="width:30px;height:30px;" data-speak="${escapeHtml(item.word)}" data-speak-ipa="${escapeHtml(item.ipa || '')}" data-speak-pos="${escapeHtml(posSummary || item.pos || '')}"><i data-lucide="volume-2" width="14" height="14"></i></button>
                      <div>
                        <div style="font-weight:900;">${escapeHtml(item.word)} <span style="font-size:12px;color:var(--indigo-text);">(${escapeHtml(posSummary)})</span></div>
                        <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(item.ipa || '')} · ${escapeHtml(item.unit || 'Tự thêm')}${isMulti ? ` · ${allSenses.length} nghĩa` : ''}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    ${isMulti ? `
                      <div class="vocab-senses-stack">
                        ${allSenses.map((s, sIdx) => `
                          <div class="vocab-sense-block">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                              <div style="font-weight:800;">
                                <span class="vocab-pos-pill">${escapeHtml(s.pos)}</span>
                                ${s.ipa ? `<span style="font-family:monospace;font-size:11.5px;color:var(--text-muted);margin-right:6px;">${escapeHtml(s.ipa)}</span>` : ''}
                                ${escapeHtml(s.meaning)}
                              </div>
                              ${sIdx > 0 ? `<button type="button" class="vocab-sense-del-btn" data-remove-sense="${item.id}" data-sense-idx="${sIdx - 1}" title="Xóa nghĩa (${escapeHtml(s.pos)}) này">✕</button>` : ''}
                            </div>
                            ${s.example ? `<div class="en-text" style="font-size:12px;font-style:italic;color:var(--text-secondary);">"${escapeHtml(s.example)}"</div>` : ''}
                            ${s.exampleVi ? `<div style="font-size:12px;font-weight:700;color:var(--indigo-text);">→ ${escapeHtml(s.exampleVi)}</div>` : ''}
                            ${s.tip ? `<div style="font-size:12px;color:var(--text-muted);">💡 ${escapeHtml(s.tip)}</div>` : ''}
                          </div>
                        `).join('')}
                      </div>
                    ` : `
                      <div style="font-weight:800;">${escapeHtml(item.meaning)}</div>
                      ${item.example ? `<div class="en-text" style="font-size:12px;font-style:italic;color:var(--text-secondary);">"${escapeHtml(item.example)}"</div>` : ''}
                      ${item.exampleVi ? `<div style="font-size:12px;font-weight:700;color:var(--indigo-text);margin-top:1px;">→ ${escapeHtml(item.exampleVi)}</div>` : ''}
                      ${item.tip ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">💡 ${escapeHtml(item.tip)}</div>` : ''}
                    `}
                  </td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="btn-3d btn-white btn-sm" style="padding:5px 9px;font-size:11.5px;" data-cycle-status="${item.id}">
                        ${st === 'mastered' ? '✓ Đã thuộc' : st === 'learning' ? '◐ Đang nhớ' : '○ Chưa thuộc'}
                      </button>
                      <button type="button" class="btn-3d btn-white btn-sm" style="padding:4px 8px;font-size:11px;color:var(--indigo-text);" data-add-pos-word="${item.id}" title="Bổ sung thêm nghĩa / loại từ khác cho từ này">+ Nghĩa</button>
                      <button type="button" class="icon-btn" style="width:30px;height:30px;" data-edit-word="${item.id}" title="Chỉnh sửa từ này">
                        <i data-lucide="pencil" width="14" height="14"></i>
                      </button>
                      <button type="button" class="icon-btn" style="width:30px;height:30px;color:var(--rose);" data-delete-word="${item.id}" title="Đã thuộc · Xóa khỏi danh sách ôn tập">
                        <i data-lucide="trash-2" width="14" height="14"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ============================================================================
   TAB 5: MINI-GAMES (LUYỆN TẬP)
   ============================================================================ */
function shuffleArr(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function getPracticePool() {
  return expandVocabToSenseItems(getAllVocab());
}

// Fair-Coverage Random Shuffle: guarantees 100% of ALL words (including newly added ones)
// appear at least once within at most 10 shuffles, while keeping every round genuinely random.
function pickFairPracticeWords(baseCount) {
  const pool = getPracticePool();
  if (!pool.length) return [];

  if (!ui.practiceFairShuffle) ui.practiceFairShuffle = { seenIds: [], cycleShuffles: 0 };
  const validIds = new Set(pool.map(v => v.id));
  let seenSet = new Set((ui.practiceFairShuffle.seenIds || []).filter(id => validIds.has(id)));
  let cycleShuffles = ui.practiceFairShuffle.cycleShuffles || 0;

  let unseen = pool.filter(v => !seenSet.has(v.id));
  if (unseen.length === 0 || cycleShuffles >= 10) {
    seenSet = new Set();
    cycleShuffles = 0;
    unseen = [...pool];
  }

  const shufflesLeft = Math.max(1, 10 - cycleShuffles);
  const minUnseenNeeded = Math.ceil(unseen.length / shufflesLeft);
  const roundSize = Math.min(pool.length, Math.max(baseCount, minUnseenNeeded));

  const pickedUnseen = shuffleArr(unseen).slice(0, Math.min(unseen.length, roundSize));
  const pickedIds = new Set(pickedUnseen.map(v => v.id));
  const remainingSlots = roundSize - pickedUnseen.length;
  const filler = remainingSlots > 0
    ? shuffleArr(pool.filter(v => !pickedIds.has(v.id))).slice(0, remainingSlots)
    : [];

  const finalPicked = shuffleArr([...pickedUnseen, ...filler]);
  finalPicked.forEach(v => seenSet.add(v.id));
  cycleShuffles += 1;

  ui.practiceFairShuffle = {
    seenIds: [...seenSet],
    cycleShuffles
  };
  return finalPicked;
}

function initQuizRound() {
  const picked = pickFairPracticeWords(8);
  const all = getPracticePool();
  ui.quizRound = {
    questions: picked.map(item => {
      const distractors = shuffleArr(all.filter(v => v.parentId !== item.parentId)).slice(0, 3);
      return {
        item,
        options: shuffleArr([item, ...distractors]).map(v => ({ id: String(v.id), meaning: v.meaning }))
      };
    }),
    index: 0, score: 0, combo: 0, bestCombo: 0, selectedId: null, finished: false
  };
}

function initWriteRound() {
  const picked = pickFairPracticeWords(8);
  ui.writeRound = { items: picked, index: 0, score: 0, revealCount: 1, feedback: null, finished: false };
}

function initMatchRound() {
  const picked = pickFairPracticeWords(7);
  ui.matchRound = {
    left: shuffleArr(picked.map(v => ({
      id: String(v.id),
      text: v.word,
      pos: v.pos,
      cue: v.isMultiSense ? v.cueShort : ''
    }))),
    right: shuffleArr(picked.map(v => ({
      id: String(v.id),
      text: v.meaning,
      cue: v.isMultiSense ? `(${v.pos})` : ''
    }))),
    matchedIds: [], selectedLeft: null, selectedRight: null, wrongPair: null, mistakes: 0, startedAt: Date.now(), elapsedSec: 0, finished: false
  };
}

function renderPractice() {
  const isArcade = ['meteor', 'snake', 'memory'].includes(ui.practiceMode);
  if (!isArcade) {
    if (ui.practiceMode === 'quiz' && !ui.quizRound) initQuizRound();
    if (ui.practiceMode === 'write' && !ui.writeRound) initWriteRound();
    if (ui.practiceMode === 'match' && !ui.matchRound) initMatchRound();
  }

  const totalPool = getPracticePool().length;
  const seenCount = (ui.practiceFairShuffle?.seenIds || []).length;
  const shuffleStep = ui.practiceFairShuffle?.cycleShuffles || 1;

  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'spark',
        theme: 'violet',
        eyebrow: '🎮 SPARK · KHU GIẢI TRÍ VỪA HỌC VỪA CHƠI',
        title: 'Game Thực Tế & Đấu Trường Phản Xạ Từ Vựng',
        desc: 'Chơi Bắn Thiên Thạch, Rắn Săn Từ, Lật Bài 3D bằng chính kho từ của bạn (tự cập nhật từ mới thêm vào), hoặc luyện nhanh 3 chế độ xáo phủ 100%!'
      })}
      <section class="card card-compact stack-md">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-green" style="font-size:11.5px;">🎮 GAME THỰC TẾ</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.practiceMode === 'meteor' ? 'active' : ''}" data-practice-mode="meteor">🚀 Bắn Thiên Thạch</button>
              <button type="button" class="seg-btn ${ui.practiceMode === 'snake' ? 'active' : ''}" data-practice-mode="snake">🐍 Rắn Săn Từ</button>
              <button type="button" class="seg-btn ${ui.practiceMode === 'memory' ? 'active' : ''}" data-practice-mode="memory">🃏 Lật Bài 3D</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-indigo" style="font-size:11.5px;">⚡ LUYỆN NHANH</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.practiceMode === 'quiz' ? 'active' : ''}" data-practice-mode="quiz">🎯 Trắc nghiệm</button>
              <button type="button" class="seg-btn ${ui.practiceMode === 'write' ? 'active' : ''}" data-practice-mode="write">⌨️ Gõ đáp án</button>
              <button type="button" class="seg-btn ${ui.practiceMode === 'match' ? 'active' : ''}" data-practice-mode="match">🧩 Nối cặp</button>
            </div>
          </div>
        </div>
        ${!isArcade ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:6px;border-top:1.5px dashed var(--border);">
            <span class="badge badge-indigo" title="Mọi từ trong kho đều chắc chắn xuất hiện ít nhất 1 lần trong tối đa 10 lần xáo">
              📊 Đã phủ ${Math.min(seenCount, totalPool)}/${totalPool} từ · Lần xáo ${shuffleStep}/10
            </span>
            <button type="button" id="practice-restart-btn" class="btn-3d btn-amber btn-sm">🔀 Xáo từ lại</button>
          </div>
        ` : ''}
      </section>
      <div class="game-arena">
        ${isArcade
          ? `<div id="arcade-game-stage"></div>`
          : (ui.practiceMode === 'quiz' ? renderQuizGame() : ui.practiceMode === 'write' ? renderWriteGame() : renderMatchGame())}
      </div>
    </div>
  `;
}

function renderQuizGame() {
  const r = ui.quizRound;
  if (r.finished) {
    return `<div class="card animate-pop" style="text-align:center;padding:34px 20px;"><div style="font-size:48px;">🏆</div><h2>Hoàn thành: ${r.score}/${r.questions.length} câu!</h2><button type="button" id="practice-restart-btn-2" class="btn-3d btn-green">Chơi vòng mới</button></div>`;
  }
  const cur = r.questions[r.index];
  const answered = r.selectedId !== null;
  const isRight = answered && String(r.selectedId) === String(cur.item.id);
  return `
    <div class="card stack-md">
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px;"><span>Câu ${r.index + 1}/${r.questions.length}</span><span class="badge badge-green">Đúng: ${r.score}</span></div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <div style="font-family:'Be Vietnam Pro',sans-serif;font-size:32px;font-weight:900;">${escapeHtml(cur.item.word)}</div>
        <span class="game-pos-cue">${escapeHtml(cur.item.cue || `(${cur.item.pos})`)}</span>
        <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(cur.item.word)}" data-speak-ipa="${escapeHtml(cur.item.ipa || '')}" data-speak-pos="${escapeHtml(cur.item.pos || '')}">🔊 Nghe</button>
      </div>
      ${cur.item.exampleHint ? `<div class="en-text" style="font-size:12.5px;color:var(--text-muted);font-style:italic;">💡 Ngữ cảnh: "${escapeHtml(cur.item.exampleHint)}"</div>` : ''}
      <div class="stack-md" style="gap:10px;">
        ${cur.options.map((opt, idx) => {
          let cls = 'quiz-option';
          if (answered) { if (String(opt.id) === String(cur.item.id)) cls += ' correct'; else if (String(opt.id) === String(r.selectedId)) cls += ' wrong'; }
          return `<button type="button" class="${cls}" data-quiz-choice="${escapeHtml(opt.id)}" ${answered ? 'disabled' : ''}><span class="opt-key">${idx + 1}</span><span>${escapeHtml(opt.meaning)}</span></button>`;
        }).join('')}
      </div>
      ${answered ? `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:12px;border-radius:14px;background:${isRight ? 'var(--green-soft)' : 'var(--rose-soft)'};"><strong style="color:${isRight ? 'var(--green-text)' : 'var(--rose-text)'};">${isRight ? '🎉 Chính xác! +10 XP' : `✗ Đáp án: ${escapeHtml(cur.item.meaning)}`}</strong><button type="button" id="quiz-next-btn" class="btn-3d ${isRight ? 'btn-green' : 'btn-rose'} btn-sm">Tiếp theo →</button></div>` : ''}
    </div>
  `;
}

function renderWriteGame() {
  const r = ui.writeRound;
  if (r.finished) {
    return `<div class="card animate-pop" style="text-align:center;padding:34px 20px;"><div style="font-size:48px;">⌨️</div><h2>Hoàn thành: ${r.score}/${r.items.length} từ!</h2><button type="button" id="practice-restart-btn-2" class="btn-3d btn-green">Chơi vòng mới</button></div>`;
  }
  const item = r.items[r.index];
  const clean = item.word.split('=')[0].split('/')[0].trim();
  let shown = 0;
  const hint = clean.split('').map(ch => ch === ' ' ? ' ' : (shown++ < r.revealCount ? ch : '_')).join('');
  return `
    <div class="card stack-md">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-weight:800;font-size:13px;">
        <span>Từ ${r.index + 1}/${r.items.length} <span class="game-pos-cue" style="margin-left:6px;">${escapeHtml(item.cue || `(${item.pos})`)}</span></span>
        <span class="badge badge-green">Đúng: ${r.score}</span>
      </div>
      <div style="font-family:'Be Vietnam Pro',sans-serif;font-size:23px;font-weight:900;">${escapeHtml(item.meaning)}</div>
      ${item.exampleHint ? `<div class="en-text" style="font-size:12.5px;color:var(--text-muted);font-style:italic;">💡 Ngữ cảnh: "${escapeHtml(item.exampleHint)}"</div>` : ''}
      <div style="display:flex;gap:8px;align-items:center;"><code class="wb-hint-chip">${escapeHtml(hint)}</code>${!r.feedback ? '<button type="button" id="write-hint-btn" class="btn-3d btn-white btn-sm" style="padding:4px 9px;font-size:11px;">💡 Mở 1 chữ</button>' : ''}</div>
      <form id="write-check-form" style="display:flex;gap:8px;flex-wrap:wrap;">
        <input id="write-answer-input" class="input-field" style="flex:1;" autocomplete="off" placeholder="Nhập từ tiếng Anh..." value="${escapeHtml(r.answer || '')}" ${r.feedback ? 'disabled' : ''}>
        ${!r.feedback ? '<button type="submit" class="btn-3d btn-indigo">Kiểm tra</button>' : ''}
      </form>
      ${r.feedback ? `<div style="display:flex;justify-content:space-between;align-items:center;padding:12px;border-radius:14px;background:${r.feedback.ok ? 'var(--green-soft)' : 'var(--rose-soft)'};"><strong>${r.feedback.ok ? '🎉 Chuẩn xác! +15 XP' : `✗ Đáp án: ${escapeHtml(item.word)} ${escapeHtml(item.cue || '')}`}</strong><button type="button" id="write-next-btn" class="btn-3d ${r.feedback.ok ? 'btn-green' : 'btn-rose'} btn-sm">Tiếp theo →</button></div>` : ''}
    </div>
  `;
}

function renderMatchGame() {
  const r = ui.matchRound;
  if (r.finished) {
    return `<div class="card animate-pop" style="text-align:center;padding:34px 20px;"><div style="font-size:48px;">⚡</div><h2>Nối sạch ${r.left.length} cặp trong ${r.elapsedSec}s! (+25 XP)</h2><button type="button" id="practice-restart-btn-2" class="btn-3d btn-green">Chơi vòng mới</button></div>`;
  }
  return `
    <div class="card stack-md">
      <div style="display:flex;justify-content:space-between;font-weight:800;"><span>🧩 Nối từ tiếng Anh với nghĩa đúng</span><span class="badge badge-indigo">${r.matchedIds.length}/${r.left.length}</span></div>
      <div class="match-grid">
        <div class="stack-md" style="gap:8px;">${r.left.map(c => `<button type="button" class="match-card ${r.matchedIds.includes(c.id) ? 'matched' : ''} ${r.selectedLeft === c.id ? 'selected' : ''} ${r.wrongPair?.left === c.id ? 'wrong-flash' : ''}" data-match-left="${escapeHtml(c.id)}" ${r.matchedIds.includes(c.id) ? 'disabled' : ''}><span>${escapeHtml(c.text)}</span>${c.cue ? `<span class="match-sub-cue">${escapeHtml(c.cue)}</span>` : ''}</button>`).join('')}</div>
        <div class="stack-md" style="gap:8px;">${r.right.map(c => `<button type="button" class="match-card ${r.matchedIds.includes(c.id) ? 'matched' : ''} ${r.selectedRight === c.id ? 'selected' : ''} ${r.wrongPair?.right === c.id ? 'wrong-flash' : ''}" data-match-right="${escapeHtml(c.id)}" ${r.matchedIds.includes(c.id) ? 'disabled' : ''}><span>${escapeHtml(c.text)}</span>${c.cue ? `<span class="match-sub-cue">${escapeHtml(c.cue)}</span>` : ''}</button>`).join('')}</div>
      </div>
    </div>
  `;
}

/* ============================================================================
   TAB 6: SỔ LỖI & SAO LƯU JSON
   ============================================================================ */
function renderErrors() {
  const unresolvedCount = state.errors.filter(e => !e.resolved).length;
  const list = state.errors.filter(e => ui.errorFilter === 'open' ? !e.resolved : ui.errorFilter === 'resolved' ? e.resolved : true);

  return `
    <div class="stack-lg fade-in">
      ${renderTabHeroBanner({
        character: 'docfix',
        theme: 'rose',
        eyebrow: '🔍 DOC FIX · BÁC SĨ SỬA LỖI & SAO LƯU TIẾN ĐỘ',
        title: `Sổ Tay Lỗi Sai (${unresolvedCount} lỗi đang chờ vá)`,
        desc: 'Ghi lại mọi lỗi hay nhầm (ngữ pháp, giới từ, chia thì, phân biệt chữ I tiếng Anh...) để không bao giờ lặp lại lần hai!'
      })}
      <div class="errors-grid">
      <section class="card stack-md">
        <h2 style="margin:0;font-size:18px;font-weight:900;" class="capy-heading-row">${capyMini('study')} Ghi lỗi sai mới</h2>
        <form id="add-error-form" class="stack-md" style="gap:9px;">
          <input id="err-unit" class="input-field" required placeholder="Unit / Trang sách (VD: Unit 10 - Tr. 43)">
          <input id="err-wrong" class="input-field" required placeholder="Chỗ làm sai">
          <input id="err-correct" class="input-field" required placeholder="Đáp án đúng">
          <input id="err-note" class="input-field" placeholder="Ghi chú ngắn (tùy chọn)">
          <button type="submit" class="btn-3d btn-indigo" style="width:100%;">+ Lưu vào Sổ lỗi</button>
        </form>
        <div style="padding-top:12px;border-top:2px dashed var(--border);" class="stack-md">
          <div style="font-size:13px;font-weight:900;">☁️ Đồng bộ tiến độ theo tài khoản</div>
          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;">
            ${activeAccount
              ? `Đang tự động sao lưu vào tài khoản <strong>@${escapeHtml(activeAccount.username)}</strong> (chạm Capybara ở góc dưới để đồng bộ ngay).`
              : 'Đăng nhập hoặc tạo tài khoản ở góc trên để tự động lưu & đồng bộ tiến độ trên mọi thiết bị.'}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-3d btn-white btn-sm" data-export-json="1" style="flex:1;">💾 Xuất JSON sao lưu</button>
            <button type="button" class="btn-3d btn-white btn-sm" data-import-json="1" style="flex:1;">📥 Nhập JSON khôi phục</button>
          </div>
          <button type="button" id="reset-progress-btn" class="btn-3d btn-white btn-sm" style="width:100%;color:var(--rose-text);">Đặt lại toàn bộ tiến độ</button>
        </div>
      </section>

      <section class="card stack-md">
        <div class="toolbar-row">
          <h2 style="margin:0;font-size:18px;font-weight:900;">Danh sách lỗi cần vá (${unresolvedCount} chưa xử lý)</h2>
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.errorFilter === 'all' ? 'active' : ''}" data-err-filter="all">Tất cả (${state.errors.length})</button>
            <button type="button" class="seg-btn ${ui.errorFilter === 'open' ? 'active' : ''}" data-err-filter="open">Chưa xử lý</button>
            <button type="button" class="seg-btn ${ui.errorFilter === 'resolved' ? 'active' : ''}" data-err-filter="resolved">Đã nhớ</button>
          </div>
        </div>
        <div class="stack-md">
          ${list.length === 0 ? '<div style="text-align:center;padding:30px;color:var(--text-muted);font-weight:700;">🎉 Không có lỗi nào trong mục này!</div>' : list.map(err => `
            <div class="error-card ${err.resolved ? 'resolved' : ''}">
              <div style="min-width:0;flex:1;">
                <span class="badge badge-indigo" style="margin-bottom:4px;">${escapeHtml(err.unit)}</span>
                <div style="font-size:14px;"><span style="color:var(--rose-text);text-decoration:line-through;font-weight:700;">${escapeHtml(err.wrong)}</span> → <strong style="color:var(--green-text);">${escapeHtml(err.correct)}</strong></div>
                ${err.note ? `<div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${escapeHtml(err.note)}</div>` : ''}
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                <button type="button" class="btn-3d ${err.resolved ? 'btn-white' : 'btn-green'} btn-sm" data-toggle-error="${err.id}">${err.resolved ? 'Mở lại' : '✓ Đã nhớ'}</button>
                <button type="button" class="icon-btn" style="color:var(--rose);" data-del-error="${err.id}"><i data-lucide="trash-2" width="16" height="16"></i></button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      </div>
    </div>
  `;
}

/* ============================================================================
   ANSWER MATCHER & GRADING ENGINE
   ============================================================================ */
function normalizeAnswer(str) {
  return String(str || '').trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?]+$/g, '').replace(/\s+/g, ' ');
}

function expandContractions(norm) {
  const pairs = [
    [/\bcan\'t\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bwon't\b/g, 'will not'],
    [/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'], [/\bdidn't\b/g, 'did not'],
    [/\bisn't\b/g, 'is not'], [/\baren't\b/g, 'are not'], [/\bwasn't\b/g, 'was not'], [/\bweren't\b/g, 'were not'],
    [/\bhaven't\b/g, 'have not'], [/\bhasn't\b/g, 'has not'], [/\bhadn't\b/g, 'had not'],
    [/\bcouldn't\b/g, 'could not'], [/\bshouldn't\b/g, 'should not'], [/\bwouldn't\b/g, 'would not'], [/\bmustn't\b/g, 'must not'],
    [/\bi'm\b/g, 'i am'], [/\byou're\b/g, 'you are'], [/\bwe're\b/g, 'we are'], [/\bthey're\b/g, 'they are'],
    [/\bi've\b/g, 'i have'], [/\byou've\b/g, 'you have'], [/\bwe've\b/g, 'we have'], [/\bthey've\b/g, 'they have'],
    [/\bi'll\b/g, 'i will'], [/\byou'll\b/g, 'you will'], [/\bhe'll\b/g, 'he will'], [/\bshe'll\b/g, 'she will'], [/\bwe'll\b/g, 'we will'], [/\bthey'll\b/g, 'they will']
  ];
  let out = norm;
  for (const [re, rep] of pairs) out = out.replace(re, rep);
  return out;
}

function expandOptionalParens(str) {
  if (!str.includes('(')) return [str];
  return [
    str.replace(/\(([^)]+)\)/g, '$1').replace(/\s+/g, ' ').trim(),
    str.replace(/\([^)]+\)/g, '').replace(/\s+/g, ' ').trim()
  ];
}

function matchBookAnswer(rawUserVal, canonicalKey) {
  const normUser = normalizeAnswer(rawUserVal);
  if (!normUser) return false;
  const expUser = expandContractions(normUser);
  const rawKey = String(canonicalKey || '').trim();

  if (rawKey === '✓') return ['✓', 'v', 'ok', 'tick', 'correct', 'right', 'đúng', 'dung'].includes(normUser);
  if (rawKey === '✗') return ['✗', 'x', 'cross', 'wrong', 'sai'].includes(normUser);
  if (rawKey === '-') return ['-', 'x', 'none', 'zero', 'no article', 'không'].includes(normUser);

  const candidates = new Set();
  const addVariants = s => {
    for (const v of expandOptionalParens(s)) {
      const n = normalizeAnswer(v);
      if (n) { candidates.add(n); candidates.add(expandContractions(n)); }
    }
  };
  addVariants(rawKey);
  if (rawKey.includes('/')) {
    rawKey.split('/').forEach(part => addVariants(part));
    const tokens = rawKey.split(/\s+/);
    if (tokens.some(t => t.includes('/'))) {
      let combos = [''];
      for (const tok of tokens) {
        const opts = tok.includes('/') ? tok.split('/') : [tok];
        const next = [];
        for (const c of combos) for (const o of opts) next.push((c ? c + ' ' : '') + o);
        combos = next.slice(0, 16);
      }
      combos.forEach(c => addVariants(c));
    }
  }
  return candidates.has(normUser) || candidates.has(expUser);
}

function hasLowercaseEnglishPronounI(rawUserVal, canonicalKey) {
  const raw = String(rawUserVal || '');
  const key = String(canonicalKey || '');
  const keyHasCapI = /\bI(?:'(?:m|ve|ll|d))?\b/.test(key);
  const userHasLowerI = /\bi(?:'(?:m|ve|ll|d))?\b/.test(raw);
  return keyHasCapI && userHasLowerI;
}

function gradeExercisePage(unitId, pageNum, anchorEl = null) {
  const bk = BOOK_KEYS[unitId];
  if (!bk) return;
  const partsOnPage = bk.parts.filter(p => p.page === pageNum);
  const draft = (state.bookDrafts || {})[unitId] || {};
  let score = 0, total = 0;
  const details = {};

  partsOnPage.forEach(p => {
    p.items.forEach(it => {
      total++;
      const key = `${p.letter}:${it.q}`;
      const rawVal = draft[key] || '';
      const iCaseWarn = hasLowercaseEnglishPronounI(rawVal, it.answer);
      const ok = matchBookAnswer(rawVal, it.answer) && !iCaseWarn;
      if (ok) score++;
      details[key] = { ok, iCaseWarn };
    });
  });

  const pct = Math.round((score / Math.max(1, total)) * 100);
  ui.pageGraded[pageNum] = { score, total, pct, details };

  if (!state.pageScores) state.pageScores = {};
  const prev = state.pageScores[pageNum];
  if (!prev || pct >= prev.pct) {
    state.pageScores[pageNum] = { score, total, pct };
    saveState();
  }

  if (pct >= 80) {
    playSound('levelup', state.soundEnabled);
    launchConfetti();
    awardXp(20, anchorEl);
  } else {
    playSound('correct', state.soundEnabled);
  }
  render();
}

/* ============================================================================
   RENDER & EVENT DELEGATION
   ============================================================================ */
let lastRenderedTab = null;

let renderSeq = 0;
function render({ scrollToTop = false } = {}) {
  const myRenderSeq = ++renderSeq;
  const nextSpeechCtx = speechContextKey();
  if (lastSpeechContextKey !== null && lastSpeechContextKey !== nextSpeechCtx) {
    stopSpeaking();
  }
  lastSpeechContextKey = nextSpeechCtx;
  rememberStudyFormDrafts();
  rememberArcadeCheckpoint();
  stopActiveArcadeGame();
  const root = document.getElementById('app-root');
  if (!root) return;
  document.body.classList.toggle('has-open-idiom-modal', ui.tab === 'idioms' && !!ui.selectedIdiomId);

  const isSameTab = lastRenderedTab === ui.tab;
  const shouldPreserve = !scrollToTop && isSameTab;
  const oldFocus = shouldPreserve ? describeStudyFocus(document.activeElement) : null;

  // Capture exact window & inner container scroll positions BEFORE replacing DOM
  const prevWinX = window.scrollX;
  const prevWinY = window.scrollY;
  const prevHeight = shouldPreserve ? root.offsetHeight : 0;
  const innerScrollMap = new Map();
  if (shouldPreserve) {
    root.querySelectorAll('[data-scroll-preserve]').forEach(el => {
      innerScrollMap.set(el.dataset.scrollPreserve, { top: el.scrollTop, left: el.scrollLeft });
    });
    const aiFeed = document.getElementById('ai-chat-feed');
    if (aiFeed) innerScrollMap.set('__ai-chat-feed__', { top: aiFeed.scrollTop, left: aiFeed.scrollLeft });
    if (prevHeight > 0) root.style.minHeight = `${prevHeight}px`;
  }

  renderNav();
  updateHeaderStats();
  applyTheme();
  updateSoundBtn();

  if (ui.tab === 'path') { root.innerHTML = renderDailyPath(); initHomeWorldMap360(); }
  else if (ui.tab === 'pdfstudy') root.innerHTML = renderPdfStudy();
  else if (ui.tab === 'comm') root.innerHTML = renderComm();
  else if (ui.tab === 'situations') root.innerHTML = renderSituations();
  else if (ui.tab === 'idioms') root.innerHTML = renderIdioms();
  else if (ui.tab === 'flashcards') root.innerHTML = renderFlashcards();
  else if (ui.tab === 'exercises') root.innerHTML = renderExercisesTab();
  renderedStudyKey = studyContextKey();
  if (activeAccount) writeStudyFields(STUDY_FORM_IDS, ui.studyFormDrafts[renderedStudyKey]);

  // Prevent whole-page fade-in flash when updating in-place on the same tab
  if (shouldPreserve) {
    root.querySelectorAll('.fade-in').forEach(el => el.classList.remove('fade-in'));
  }

  lastRenderedTab = ui.tab;
  refreshIcons();
  refreshMarginVocabCards(!isSameTab);
  autoSizeAllBkFields();

  if (ui.tab === 'pdfstudy' && ui.pdfMeta) {
    renderCurrentPdfCanvas().then(() => {
      if (shouldPreserve && innerScrollMap.has('pdf-canvas-box')) {
        const box = root.querySelector('[data-scroll-preserve="pdf-canvas-box"]');
        const pos = innerScrollMap.get('pdf-canvas-box');
        if (box && pos) { box.scrollTop = pos.top; box.scrollLeft = pos.left; }
      }
      if (shouldPreserve) {
        window.scrollTo({ left: prevWinX, top: prevWinY, behavior: 'instant' });
      }
    });
  }

  if (ui.tab === 'practice') {
    const stage = document.getElementById('arcade-game-stage');
    if (stage) {
      const commonOpts = {
        container: stage,
        getVocabPool: () => getPracticePool(),
        isSoundEnabled: () => state.soundEnabled,
        getSpeechRate: () => state.speechRate || ENGLISH_SPEECH_RATE,
        onAwardXp: xp => awardXp(xp),
        checkpoint: activeAccount ? structuredClone(ui.arcadeCheckpoints[ui.practiceMode] || null) : null,
        onCheckpointChange: queueStudySessionSave
      };
      if (ui.practiceMode === 'meteor') mountMeteorBlaster(commonOpts);
      else if (ui.practiceMode === 'snake') mountVocabSnake(commonOpts);
      else if (ui.practiceMode === 'memory') mountMemoryFlip(commonOpts);
    } else if (ui.practiceMode === 'write') {
      const inp = document.getElementById('write-answer-input');
      if (inp && !inp.disabled) inp.focus({ preventScroll: true });
    }
  }

  if (shouldPreserve) {
    // Restore inner scroll positions & lock window scroll immediately
    innerScrollMap.forEach((pos, key) => {
      const el = key === '__ai-chat-feed__'
        ? document.getElementById('ai-chat-feed')
        : root.querySelector(`[data-scroll-preserve="${key}"]`);
      if (el) { el.scrollTop = pos.top; el.scrollLeft = pos.left; }
    });
    window.scrollTo({ left: prevWinX, top: prevWinY, behavior: 'instant' });
    requestAnimationFrame(() => {
      if (myRenderSeq !== renderSeq) return;
      root.style.minHeight = '';
    });
  } else if (scrollToTop) {
    root.style.minHeight = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    root.style.minHeight = '';
  }
  if (activeAccount && oldFocus) restoreStudyFocus(oldFocus);
  queueStudySessionSave();
}

function autoSizeBkField(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${Math.max(40, el.scrollHeight)}px`;
}

function autoSizeAllBkFields() {
  document.querySelectorAll('.bk-auto-grow').forEach(autoSizeBkField);
}

function bindPdfBoxAutoFit(canvas) {
  return bindPdfBoxAutoFitCore(canvas, { isPdfStudyActive: () => ui.tab === 'pdfstudy', onSilentRerender: () => renderCurrentPdfCanvas({ silent: true }) });
}

async function renderCurrentPdfCanvas({ silent = false } = {}) {
  return renderCurrentPdfCanvasCore({ silent, ui, state, renderPdfPageToCanvas, showToast, onSilentRerender: () => renderCurrentPdfCanvas({ silent: true }) });
}

document.addEventListener('click', async e => {
  const target = e.target;
  const mobileMore = document.getElementById('mobile-more-menu');
  if (mobileMore?.open && !mobileMore.contains(target)) mobileMore.open = false;

  const homeDisclosure = target.closest('.hino-home summary')?.parentElement;
  if (homeDisclosure?.dataset.pathChapter) {
    ui.pathChapterOpen.set(Number(homeDisclosure.dataset.pathChapter), !homeDisclosure.open);
  } else if (homeDisclosure?.classList.contains('home-stickers')) {
    ui.homeStickersOpen = !homeDisclosure.open;
  } else if (homeDisclosure?.classList.contains('home-settings')) {
    ui.homeSettingsOpen = !homeDisclosure.open;
  }

  // Local JSON Backup & Restore (works with or without account login)
  if (target.closest('[data-export-json]')) {
    playSound('click', state.soundEnabled);
    try {
      const payload = JSON.stringify(state, null, 2);
      const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `hino-english-backup-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      try {
        const nowIso = new Date().toISOString();
        localStorage.setItem('hino_last_backup_at_v1', nowIso);
        state.lastBackupAt = nowIso;
        saveState();
        updateSettingsBackupUi();
      } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
      showToast('💾 Đã tải xuống file sao lưu tiến độ (.json)!');
    } catch (err) {
      showToast('❌ Không thể xuất file sao lưu: ' + (err?.message || 'Lỗi trình duyệt'));
    }
    return;
  }

  if (target.closest('[data-import-json]')) {
    playSound('click', state.soundEnabled);
    const picker = document.createElement('input');
    picker.type = 'file';
    picker.accept = 'application/json,.json';
    picker.addEventListener('change', async () => {
      const file = picker.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object') throw new Error('File JSON không hợp lệ.');
        state = normalizeLoadedState(parsed);
        saveState();
        render();
        showToast('📥 Đã khôi phục tiến độ thành công từ file JSON!');
      } catch (err) {
        showToast('❌ File sao lưu không hợp lệ: ' + (err?.message || 'Vui lòng chọn đúng file JSON của HiNo English'));
      }
    });
    picker.click();
    return;
  }

  // Web Account (Username + Password) Modal Buttons
  if (target.closest('#header-account-btn')) {
    try { playSound('click', state.soundEnabled); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    openAccountAuthModal();
    return;
  }

  if (target.closest('#header-autosave-pill')) {
    if (!activeAccount) return;
    playSound('click', state.soundEnabled);
    if (activeAccount.mode !== 'cloud') {
      showToast('⚠️ Tài khoản này đang ở chế độ lưu máy (Local). Hãy đăng xuất rồi đăng nhập lại khi có mạng để bật đồng bộ Cloud.');
      return;
    }
    showToast('☁️ Đang đồng bộ 2 chiều với Cloud...');
    const ok = await commitActiveAccountNow({ silent: true, forcePull: true });
    if (ok) {
      const vocabCount = Array.isArray(state.customVocab) ? state.customVocab.length : 0;
      showToast(`☁️ Đồng bộ Cloud thành công @${activeAccount.username} (${vocabCount} từ tự thêm · ${state.completedDays.length} ngày · ${state.xp} XP)!`);
    } else {
      showToast(`⚠️ Đồng bộ Cloud thất bại: ${lastCloudSyncError || 'Hãy đăng xuất rồi đăng nhập lại.'}`);
    }
    return;
  }

  if (target.closest('#close-account-auth-btn') || target.id === 'account-auth-modal') {
    closeAccountAuthModal();
    return;
  }

  const authTabBtn = target.closest('[data-auth-tab]');
  if (authTabBtn) {
    authModalTab = authTabBtn.dataset.authTab === 'register' ? 'register' : 'login';
    authModalError = '';
    playSound('click', state.soundEnabled);
    renderAccountAuthModal();
    return;
  }

  const togglePassBtn = target.closest('[data-toggle-pass]');
  if (togglePassBtn) {
    const input = document.getElementById(togglePassBtn.dataset.togglePass);
    if (input) {
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      togglePassBtn.textContent = showing ? '👁️' : '🙈';
    }
    return;
  }

  const prefillBtn = target.closest('[data-prefill-username]');
  if (prefillBtn) {
    const username = prefillBtn.dataset.prefillUsername || '';
    authModalTab = 'login';
    authModalError = '';
    renderAccountAuthModal({ prefillUsername: username });
    document.getElementById('auth-login-password')?.focus();
    playSound('click', state.soundEnabled);
    return;
  }

  if (target.closest('#account-save-now-btn')) {
    await commitActiveAccountNow({ silent: false, forcePull: true });
    renderAccountAuthModal();
    return;
  }

  if (target.closest('#account-signout-btn')) {
    requestExitOrSwitch(async () => {
      // Flush latest state to this account before signing out so 100% progress is preserved
      await commitActiveAccountNow({ silent: true });
      const prevUser = activeAccount?.username || '';
      await signOutAccount();
      activeAccount = null;
      hasUnsavedChanges = false;
      hasUncommittedProgressEdits = false;
      lastCommittedAt = null;
      resetTransientUiState();
      isHydratingAccount = true;
      state = loadState();
      isHydratingAccount = false;
      document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
      updateAccountHeaderUi();
      closeAccountAuthModal();
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
      render({ scrollToTop: true });
      refreshMarginVocabCards(true);
      showToast(`👋 Đã đăng xuất tài khoản @${prevUser}.`);
    });
    return;
  }

  // Exit / Sign-Out Unsaved Confirmation Modal Buttons
  if (target.closest('#exit-save-yes-btn')) {
    const action = pendingExitAction;
    await commitActiveAccountNow({ silent: false });
    closeExitSaveModal();
    if (typeof action === 'function') await action();
    return;
  }

  if (target.closest('#exit-save-no-btn')) {
    const action = pendingExitAction;
    hasUnsavedChanges = false;
    hasUncommittedProgressEdits = false;
    closeExitSaveModal();
    if (typeof action === 'function') await action();
    return;
  }

  if (target.closest('#exit-save-cancel-btn') || target.closest('#exit-save-close-x') || target.id === 'exit-save-modal') {
    closeExitSaveModal();
    return;
  }

  if (target.closest('#brand-home-btn')) {
    e.preventDefault();
    ui.tab = 'path';
    try { playSound('click', state.soundEnabled); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    render({ scrollToTop: true });
    return;
  }

  const navBtn = target.closest('[data-tab]');
  if (navBtn && NAV_ITEMS.some(item => item.id === navBtn.dataset.tab)) {
    stopScenarioVoice(true);
    ui.tab = navBtn.dataset.tab;
    if (ui.tab === 'comm') { ui.activeCommId = null; ui.activeCommReviewDayId = null; }
    try { playSound('click', state.soundEnabled); } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    render({ scrollToTop: true });
    return;
  }

  const scenarioFilterBtn = target.closest('[data-scenario-filter]');
  if (scenarioFilterBtn && ui.tab === 'situations') {
    stopScenarioVoice(true);
    const nextFilter = scenarioFilterBtn.dataset.scenarioFilter;
    ui.situation = pickRandomSituation(ui.situation?.index ?? -1, nextFilter);
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#scenario-key-toggle') && ui.tab === 'situations') {
    scenarioRuntime.showKeyConfig = !scenarioRuntime.showKeyConfig;
    scenarioRuntime.keyStatus = '';
    render();
    return;
  }

  if (target.closest('#scenario-key-clear') && ui.tab === 'situations') {
    saveGeminiKey('');
    scenarioRuntime.keyStatus = 'Đã xóa Gemini API Key.';
    render();
    return;
  }

  if (target.closest('#scenario-hint-toggle') && ui.tab === 'situations') {
    const sess = ensureSituationSession();
    sess.hintOpen = !sess.hintOpen;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const scenarioMicBtn = target.closest('#scenario-mic-btn');
  if (scenarioMicBtn && ui.tab === 'situations') {
    if (scenarioRuntime.listening) {
      stopVoiceCapture({ cancel: false });
      return;
    }
    playSound('click', state.soundEnabled);
    startScenarioVoiceRecording();
    return;
  }

  if (target.closest('#scenario-retry-turn') && ui.tab === 'situations') {
    const sess = ensureSituationSession();
    const lastUser = [...sess.messages].reverse().find(m => m.role === 'user');
    if (lastUser) runSituationTurnRequest(sess, lastUser.text, !!lastUser.viaMic, lastUser.turn || (sess.turn + 1));
    return;
  }

  if (target.closest('#scenario-retry-eval') && ui.tab === 'situations') {
    const sess = ensureSituationSession();
    const [level, exchanges] = SITUATIONS[sess.index];
    const [openingCue] = exchanges[0];
    const reqId = ++scenarioRuntime.requestSeq;
    scenarioRuntime.evaluating = true;
    scenarioRuntime.errorMsg = '';
    render();
    evaluateSituationConversation({ level, openingCue, history: sess.messages })
      .then(evalRes => {
        if (reqId !== scenarioRuntime.requestSeq || ui.situation !== sess) return;
        sess.evaluation = {
          overallScore: Math.max(1, Math.min(10, Number(evalRes?.overallScore) || 7)),
          scoreRelevance: Math.max(1, Math.min(10, Number(evalRes?.scoreRelevance) || 7)),
          scoreVocab: Math.max(1, Math.min(10, Number(evalRes?.scoreVocab) || 7)),
          scoreGrammar: Math.max(1, Math.min(10, Number(evalRes?.scoreGrammar) || 7)),
          summary: String(evalRes?.summary || '').trim(),
          strengths: Array.isArray(evalRes?.strengths) ? evalRes.strengths.filter(Boolean) : [],
          weaknesses: Array.isArray(evalRes?.weaknesses) ? evalRes.weaknesses.filter(Boolean) : [],
          improvements: Array.isArray(evalRes?.improvements) ? evalRes.improvements.filter(it => it && (it.said || it.better)) : [],
          nextTip: String(evalRes?.nextTip || '').trim()
        };
      })
      .catch(err => {
        if (reqId !== scenarioRuntime.requestSeq || ui.situation !== sess) return;
        scenarioRuntime.errorMsg = `Chưa tải được đánh giá tổng thể: ${err?.message || 'Lỗi kết nối Gemini API.'}`;
      })
      .finally(() => {
        if (reqId === scenarioRuntime.requestSeq && ui.situation === sess) {
          scenarioRuntime.evaluating = false;
          render();
        }
      });
    return;
  }

  const scenarioButton = target.closest('#scenario-new, #scenario-another, #scenario-replay');
  if (scenarioButton && ui.tab === 'situations') {
    stopScenarioVoice(true);
    const sess = ensureSituationSession();
    if (scenarioButton.id === 'scenario-replay') {
      scenarioRuntime.requestSeq++;
      scenarioRuntime.loading = false;
      scenarioRuntime.evaluating = false;
      scenarioRuntime.errorMsg = '';
      ui.situation = createSituationSession(sess.index, sess.filter || 'all');
    } else {
      ui.situation = pickRandomSituation(sess.index, sess.filter || 'all');
    }
    playSound('click', state.soundEnabled);
    render();
    const firstSpeak = document.querySelector('.scenario-bubble [data-speak]');
    firstSpeak?.focus({ preventScroll: true });
    return;
  }

  // Open a day from the learning path.
  const openDayBtn = target.closest('[data-open-day]');
  if (openDayBtn) {
    const dayObj = getDayById(openDayBtn.dataset.openDay);
    ui.activeDayId = dayObj.id;
    playSound('click', state.soundEnabled);
    if (dayObj.kind === 'comm-review') {
      ui.tab = 'comm';
      ui.activeCommId = null;
      ui.activeCommReviewDayId = dayObj.id;
    } else if (dayObj.kind === 'comm') {
      ui.tab = 'comm';
      ui.activeCommReviewDayId = null;
      ui.activeCommId = dayObj.commId;
    } else {
      ui.tab = 'pdfstudy';
      ui.currentPage = dayObj.pages[0] || 6;
      ui.studySubTab = 'main';
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Complete a Curriculum Day
  const compDayBtn = target.closest('[data-complete-day]');
  if (compDayBtn) {
    const did = compDayBtn.dataset.completeDay;
    const exists = state.completedDays.includes(did);
    if (exists) {
      state.completedDays = state.completedDays.filter(x => x !== did);
      playSound('click', state.soundEnabled);
    } else {
      state.completedDays.push(did);
      playSound('levelup', state.soundEnabled);
      launchConfetti();
      awardXp(30, compDayBtn);
      showToast('🎉 Đã hoàn thành bài học hôm nay! (+30 XP)');
    }
    saveState();
    render();
    return;
  }

  // Jump to current day on path
  const vaultBtn = target.closest('#toggle-badge-vault-btn');
  if (vaultBtn) {
    ui.homeStickersOpen = !ui.homeStickersOpen;
    const drawer = document.getElementById('badge-vault-drawer');
    if (drawer) {
      drawer.hidden = !ui.homeStickersOpen;
      drawer.classList.toggle('is-open', ui.homeStickersOpen);
    }
    vaultBtn.setAttribute('aria-expanded', ui.homeStickersOpen ? 'true' : 'false');
    const lbl = vaultBtn.querySelector('span');
    if (lbl) lbl.textContent = ui.homeStickersOpen ? 'Thu gọn ▴' : `${COLLECTIBLE_STICKERS.length} huy hiệu ▾`;
    return;
  }

  const closeHonorBtn = target.closest('#close-honor-roadmap-btn');
  if (closeHonorBtn) {
    ui.honorRoadmapOpen = false;
    const panel = document.getElementById('honor-roadmap-panel');
    const btn = document.getElementById('toggle-honor-roadmap-btn');
    if (panel) { panel.hidden = true; panel.classList.remove('is-open'); }
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.classList.remove('is-open');
      const lbl = btn.querySelector('span');
      if (lbl) lbl.textContent = '14 mốc ▾';
    }
    return;
  }

  const honorBtn = target.closest('#toggle-honor-roadmap-btn');
  if (honorBtn) {
    ui.honorRoadmapOpen = !ui.honorRoadmapOpen;
    const panel = document.getElementById('honor-roadmap-panel');
    if (panel) {
      panel.hidden = !ui.honorRoadmapOpen;
      panel.classList.toggle('is-open', ui.honorRoadmapOpen);
    }
    honorBtn.setAttribute('aria-expanded', ui.honorRoadmapOpen ? 'true' : 'false');
    honorBtn.classList.toggle('is-open', ui.honorRoadmapOpen);
    const lbl = honorBtn.querySelector('span');
    if (lbl) lbl.textContent = ui.honorRoadmapOpen ? 'Thu gọn ▴' : '14 mốc ▾';
    return;
  }

  if (target.closest('#jump-current-day-btn')) {
    const cur = getCurrentDayObj();
    let row = document.getElementById(`path-node-${cur.id}`);
    if (!row) {
      ui.pathFilter = 'all';
      render();
      row = document.getElementById(`path-node-${cur.id}`);
    }
    row.closest('details').open = true;
    ui.pathChapterOpen.set(cur.chapter, true);
    requestAnimationFrame(() => {
      row.querySelector('button').focus({ preventScroll: true });
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      row.scrollIntoView({ behavior: motion, block: 'center' });
    });
    return;
  }

  // Path Filter
  const pf = target.closest('[data-path-filter]');
  if (pf) {
    ui.pathFilter = pf.dataset.pathFilter;
    playSound('click', state.soundEnabled);
    render();
    document.querySelector(`[data-path-filter="${ui.pathFilter}"]`)?.focus({ preventScroll: true });
    return;
  }

  // Close volume popover when clicking outside
  const volPop = document.getElementById('volume-popover');
  const soundBtnEl = document.getElementById('sound-toggle-btn');
  if (volPop && !volPop.hidden && !volPop.contains(target) && !target.closest('#sound-toggle-btn')) {
    volPop.hidden = true;
    soundBtnEl?.setAttribute('aria-expanded', 'false');
  }

  // Sound Volume Popover & Controls (Portal fixed on <body> so it ALWAYS renders above everything)
  if (target.closest('#sound-toggle-btn')) {
    if (volPop && soundBtnEl) {
      const willOpen = volPop.hidden;
      volPop.hidden = !willOpen;
      soundBtnEl.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        const rect = soundBtnEl.getBoundingClientRect();
        volPop.style.top = `${Math.round(rect.bottom + 10)}px`;
        volPop.style.right = `${Math.max(12, Math.round(window.innerWidth - rect.right))}px`;
      }
      updateSoundBtn();
      refreshIcons();
    }
    return;
  }
  const voicePresetBtn = target.closest('[data-voice-preset]');
  if (voicePresetBtn) {
    const pct = Number(voicePresetBtn.dataset.voicePreset);
    state.voiceVolume = Math.max(0, Math.min(1, pct / 100));
    saveState();
    updateSoundBtn();
    refreshIcons();
    return;
  }
  const sfxPresetBtn = target.closest('[data-sfx-preset]');
  if (sfxPresetBtn) {
    const pct = Number(sfxPresetBtn.dataset.sfxPreset);
    state.sfxVolume = Math.max(0, Math.min(2.0, pct / 100));
    state.soundEnabled = pct > 0;
    saveState();
    updateSoundBtn();
    refreshIcons();
    if (pct > 0) playSound('correct', true);
    return;
  }
  if (target.closest('#volume-test-voice-btn')) {
    if (getEffectiveVoiceVolume() <= 0) {
      state.voiceVolume = 0.5;
      saveState();
      updateSoundBtn();
      refreshIcons();
    }
    speakEnglish('Hello! Your AI voice volume is now loud and clear.', state.speechRate || ENGLISH_SPEECH_RATE);
    return;
  }
  if (target.closest('#volume-test-sfx-btn')) {
    if (getEffectiveSfxVolume() <= 0) {
      state.sfxVolume = 0.9;
      state.soundEnabled = true;
      saveState();
      updateSoundBtn();
      refreshIcons();
    }
    playSound('correct', true);
    return;
  }
  if (target.closest('#theme-toggle-btn')) {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    refreshIcons();
    return;
  }
  if (target.closest('#claim-daily-chest-btn')) {
    const today = todayKey();
    if (state.chestClaimedDate === today) return;
    state.chestClaimedDate = today;
    if (!state.unlockedStickers) state.unlockedStickers = [];
    const nextSticker = COLLECTIBLE_STICKERS.find(s => !state.unlockedStickers.includes(s.id)) || COLLECTIBLE_STICKERS[0];
    if (!state.unlockedStickers.includes(nextSticker.id)) state.unlockedStickers.push(nextSticker.id);
    saveState();
    awardXp(50, target.closest('#claim-daily-chest-btn'));
    celebrateChestUnlock(nextSticker, state.soundEnabled);
    showToast(`🎁 Mở rương thành công! +50 XP & Huy hiệu ${nextSticker.icon} ${nextSticker.name}!`);
    render();
    return;
  }

  if (target.closest('#owl-mascot-btn')) {
    const isBday = typeof getActiveVietnamTheme === 'function' && getActiveVietnamTheme().id === 'birthday';
    if (isBday) {
      ui.birthdayQuoteIdx = ((ui.birthdayQuoteIdx || 0) + 1) % BIRTHDAY_OWL_QUOTES.length;
    } else {
      ui.owlQuoteIdx = (ui.owlQuoteIdx + 1) % OWL_QUOTES.length;
    }
    playSound('correct', state.soundEnabled);
    const b = document.getElementById('owl-bubble-text');
    if (b) {
      b.classList.add('is-swapping');
      clearTimeout(b._swapTimer);
      b._swapTimer = setTimeout(() => {
        b.textContent = getActiveHeroQuote();
        requestAnimationFrame(() => b.classList.remove('is-swapping'));
      }, 220);
    }
    applyHeroCapySrc(pickNextDistinctHeroCapy(ui.heroCapySrc));
    startHeroCapyRotation();
    return;
  }

  if (target.closest('#speed-toggle-btn')) {
    const speeds = [0.88, ENGLISH_SPEECH_RATE, 1.05];
    const curIdx = speeds.indexOf(Number(state.speechRate) || ENGLISH_SPEECH_RATE);
    state.speechRate = speeds[(curIdx + 1) % speeds.length];
    saveState();
    updateSoundBtn();
    playSound('click', state.soundEnabled);
    showToast(`🇺🇸 Giọng Anh–Mỹ · Tốc độ Shadowing: ${state.speechRate}x`);
    if (ui.tab === 'flashcards') render();
    return;
  }

  const speakBtn = target.closest('[data-speak]');
  if (speakBtn) {
    e.stopPropagation();
    // v162: Stop auto-advance when user clicks to listen to example sentence or pronunciation in Bài tập
    if (ui.tab === 'exercises') clearFcExAutoTimer();
    const customRate = Number(speakBtn.dataset.speakRate);
    const playRate = (Number.isFinite(customRate) && customRate >= 0.5 && customRate <= 1.5) ? customRate : (state.speechRate || ENGLISH_SPEECH_RATE);
    speakEnglish(speakBtn.dataset.speak, playRate, { ipa: speakBtn.dataset.speakIpa || '', pos: speakBtn.dataset.speakPos || '' });
    return;
  }

  const shadowBtn = target.closest('[data-shadow]');
  if (shadowBtn) {
    e.stopPropagation();
    if (ui.tab === 'exercises') clearFcExAutoTimer();
    speakShadowing(shadowBtn.dataset.shadow, state.speechRate || ENGLISH_SPEECH_RATE, msg => showToast(msg));
    return;
  }

  // Page Navigation (1..256)
  const gotoPageBtn = target.closest('[data-goto-page]');
  if (gotoPageBtn) {
    ui.currentPage = Math.max(1, Math.min(256, Number(gotoPageBtn.dataset.gotoPage)));
    ui.studySubTab = 'main';
    playSound('click', state.soundEnabled);
    render();
    refreshMarginVocabCards(true);
    return;
  }
  if (target.closest('#page-prev-btn')) {
    ui.currentPage = Math.max(1, ui.currentPage - 1);
    ui.studySubTab = 'main';
    playSound('click', state.soundEnabled);
    render();
    refreshMarginVocabCards(true);
    return;
  }
  if (target.closest('#page-next-btn')) {
    ui.currentPage = Math.min(256, ui.currentPage + 1);
    ui.studySubTab = 'main';
    playSound('click', state.soundEnabled);
    render();
    refreshMarginVocabCards(true);
    return;
  }

  const subTabBtn = target.closest('[data-study-subtab]');
  if (subTabBtn) {
    const nextSub = subTabBtn.dataset.studySubtab;
    if (ui.studySubTab === nextSub) return;
    ui.studySubTab = nextSub;
    playSound('click', state.soundEnabled);
    const host = document.getElementById('study-subtab-host');
    const bar = document.getElementById('study-subtab-bar');
    if (host && bar) {
      const pageNum = Math.max(1, Math.min(256, Number(ui.currentPage) || 6));
      const meta = getBookPageMeta(pageNum, CURRICULUM);
      if (meta && meta.unit) {
        bar.querySelectorAll('[data-study-subtab]').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.studySubtab === nextSub);
        });
        host.innerHTML = nextSub === 'main'
          ? (meta.kind === 'theory' ? renderTheoryPagePanel(meta.unit, pageNum) : renderExercisePagePanel(meta.unit, pageNum))
          : nextSub === 'notes'
            ? renderNotesPanel(meta.unit)
            : renderQuickCapturePanel(meta.unit);
        refreshIcons();
        if (typeof scheduleUiDraftSave === 'function') scheduleUiDraftSave();
        return;
      }
    }
    render();
    return;
  }

  if (target.closest('#pdf-offset-minus')) { state.pdfOffset = (state.pdfOffset || 0) - 1; saveState(); render(); return; }
  if (target.closest('#pdf-offset-plus')) { state.pdfOffset = (state.pdfOffset || 0) + 1; saveState(); render(); return; }
  if (target.closest('#pdf-zoom-in')) {
    state.pdfZoom = Math.min(2.5, Number(((state.pdfZoom || 1.0) + 0.15).toFixed(2)));
    saveState({ studyOnly: true });
    const lbl = document.getElementById('pdf-zoom-label');
    if (lbl) lbl.textContent = `${Math.round(state.pdfZoom * 100)}%`;
    renderCurrentPdfCanvas({ silent: true });
    return;
  }
  if (target.closest('#pdf-zoom-out')) {
    state.pdfZoom = Math.max(0.6, Number(((state.pdfZoom || 1.0) - 0.15).toFixed(2)));
    saveState({ studyOnly: true });
    const lbl = document.getElementById('pdf-zoom-label');
    if (lbl) lbl.textContent = `${Math.round(state.pdfZoom * 100)}%`;
    renderCurrentPdfCanvas({ silent: true });
    return;
  }
  if (target.closest('#pdf-zoom-reset')) {
    state.pdfZoom = 1.0;
    saveState({ studyOnly: true });
    const lbl = document.getElementById('pdf-zoom-label');
    if (lbl) lbl.textContent = '100%';
    renderCurrentPdfCanvas({ silent: true });
    return;
  }
  if (target.closest('#pdf-clear-btn')) {
    if (confirm('Gỡ file PDF đã lưu khỏi trình duyệt?')) {
      await deletePdfFromIndexedDB();
      ui.pdfMeta = { ...BUILTIN_BOOK_META };
      ui.pdfTotalPages = 256;
      render();
    }
    return;
  }

  // Grade / Reset Exercise Page
  const gradePageBtn = target.closest('[data-grade-page]');
  if (gradePageBtn) {
    gradeExercisePage(gradePageBtn.dataset.gradeUnit, Number(gradePageBtn.dataset.gradePage), gradePageBtn);
    return;
  }

  const resetPageBtn = target.closest('[data-reset-page]');
  if (resetPageBtn) {
    const uid = resetPageBtn.dataset.resetUnit;
    const pg = Number(resetPageBtn.dataset.resetPage);
    const bk = BOOK_KEYS[uid];
    if (bk && state.bookDrafts[uid]) {
      bk.parts.filter(p => p.page === pg).forEach(p => {
        p.items.forEach(it => delete state.bookDrafts[uid][`${p.letter}:${it.q}`]);
      });
    }
    delete ui.pageGraded[pg];
    saveState();
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  // Theory 3Q Quick Check
  const lQuizBtn = target.closest('[data-lesson-quiz]');
  if (lQuizBtn) {
    const lid = lQuizBtn.dataset.lessonQuiz, qi = Number(lQuizBtn.dataset.qi), oi = Number(lQuizBtn.dataset.oi);
    const key = `${lid}-${qi}`;
    if (ui.lessonQuizAnswers[key] === undefined) {
      ui.lessonQuizAnswers[key] = oi;
      if (INTERACTIVE_LESSONS[lid].quiz[qi].answer === oi) { playSound('correct', state.soundEnabled); awardXp(10, lQuizBtn); }
      else playSound('wrong', state.soundEnabled);
      render();
    }
    return;
  }

  // Communication Section Interactions
  const commFilterBtn = target.closest('[data-comm-filter]');
  if (commFilterBtn) { ui.commFilter = commFilterBtn.dataset.commFilter; playSound('click', state.soundEnabled); render(); return; }

  // 100 Idioms Reference Interactions
  const idiomLevelBtn = target.closest('[data-idiom-level]');
  if (idiomLevelBtn) {
    ui.idiomLevel = idiomLevelBtn.dataset.idiomLevel;
    if (idiomLevelBtn.dataset.idiomCat) ui.idiomCategory = idiomLevelBtn.dataset.idiomCat;
    playSound('click', state.soundEnabled);
    render();
    return;
  }
  if (target.closest('#idiom-cat-dropdown-toggle')) {
    ui.idiomCatDropdownOpen = !ui.idiomCatDropdownOpen;
    playSound('click', state.soundEnabled);
    render();
    return;
  }
  const idiomCatBtn = target.closest('[data-idiom-cat]');
  if (idiomCatBtn) {
    ui.idiomCategory = idiomCatBtn.dataset.idiomCat;
    ui.idiomCatDropdownOpen = false;
    playSound('click', state.soundEnabled);
    render();
    return;
  }
  const closeIdiomModalEl = target.closest('[data-close-idiom-modal]');
  if (closeIdiomModalEl && (target === closeIdiomModalEl || closeIdiomModalEl.classList.contains('idiom-v98-close'))) {
    ui.activeIdiomModalId = null;
    render();
    return;
  }

  const toggleIdiomBtn = target.closest('[data-toggle-idiom]');
  if (toggleIdiomBtn) {
    const iid = toggleIdiomBtn.dataset.toggleIdiom;
    if (!state.savedIdiomIds) state.savedIdiomIds = [];
    if (state.savedIdiomIds.includes(iid)) {
      state.savedIdiomIds = state.savedIdiomIds.filter(x => x !== iid);
      showToast('Đã bỏ lưu thành ngữ.');
    } else {
      state.savedIdiomIds.push(iid);
      playSound('correct', state.soundEnabled);
      showToast('⭐ Đã lưu thành ngữ vào mục yêu thích!');
    }
    saveState();
    render();
    return;
  }

  const rememberIdiomBtn = target.closest('[data-remember-idiom]');
  if (rememberIdiomBtn) {
    const iid = rememberIdiomBtn.dataset.rememberIdiom;
    if (!state.rememberedIdiomIds) state.rememberedIdiomIds = [];
    if (state.rememberedIdiomIds.includes(iid)) {
      state.rememberedIdiomIds = state.rememberedIdiomIds.filter(x => x !== iid);
      ui.idiomReviewRevealed = false;
      playSound('click', state.soundEnabled);
      showToast('↩️ Đã đưa thành ngữ trở lại đầu danh sách để học lại!');
    } else {
      state.rememberedIdiomIds.push(iid);
      playSound('correct', state.soundEnabled);
      awardXp(5, rememberIdiomBtn);
      showToast('✅ Đã đánh dấu nhớ! Thành ngữ được xếp gọn xuống cuối & thêm vào Review.');
    }
    saveState();
    render();
    return;
  }

  const openIdiomBtn = target.closest('[data-open-idiom]');
  if (openIdiomBtn && !target.closest('[data-speak], [data-shadow], [data-toggle-idiom], [data-remember-idiom]')) {
    const iid = openIdiomBtn.dataset.openIdiom;
    if (iid) {
      ui.activeIdiomModalId = iid;
      playSound('click', state.soundEnabled);
      render();
      return;
    }
  }

  if (target.closest('#idiom-review-toggle-btn')) {
    ui.idiomReviewOpen = !ui.idiomReviewOpen;
    ui.idiomReviewIdx = 0;
    ui.idiomReviewRevealed = false;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('[data-idiom-open-review]')) {
    ui.idiomReviewOpen = true;
    ui.idiomReviewIdx = 0;
    ui.idiomReviewRevealed = false;
    playSound('click', state.soundEnabled);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.closest('#idiom-review-close-btn')) {
    ui.idiomReviewOpen = false;
    ui.idiomReviewRevealed = false;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#idiom-review-reveal-btn')) {
    ui.idiomReviewRevealed = !ui.idiomReviewRevealed;
    playSound('flip', state.soundEnabled);
    render();
    return;
  }

  if (target.closest('#idiom-review-prev-btn')) {
    const revItems = getIdiomReviewItems();
    if (revItems.length) {
      ui.idiomReviewIdx = (ui.idiomReviewIdx - 1 + revItems.length) % revItems.length;
      ui.idiomReviewRevealed = false;
      playSound('click', state.soundEnabled);
      render();
    }
    return;
  }

  if (target.closest('#idiom-review-next-btn')) {
    const revItems = getIdiomReviewItems();
    if (revItems.length) {
      ui.idiomReviewIdx = (ui.idiomReviewIdx + 1) % revItems.length;
      ui.idiomReviewRevealed = false;
      playSound('click', state.soundEnabled);
      render();
    }
    return;
  }

  if (target.closest('#idiom-review-shuffle-btn')) {
    const revItems = getIdiomReviewItems();
    if (revItems.length) {
      ui.idiomReviewOrder = shuffleArr(revItems.map(it => it.id));
      ui.idiomReviewIdx = 0;
      ui.idiomReviewRevealed = false;
      playSound('click', state.soundEnabled);
      render();
    }
    return;
  }

  const idiomRevJumpBtn = target.closest('[data-idiom-review-jump]');
  if (idiomRevJumpBtn) {
    ui.idiomReviewIdx = Number(idiomRevJumpBtn.dataset.idiomReviewJump) || 0;
    ui.idiomReviewRevealed = false;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  const quickCommSaveBtn = target.closest('[data-quick-save-comm-word]');
  if (quickCommSaveBtn) {
    const word = (quickCommSaveBtn.dataset.quickSaveCommWord || '').trim();
    const pos = (quickCommSaveBtn.dataset.quickSavePos || (word.includes(' ') ? 'phr' : 'n')).trim().toLowerCase();
    const ipa = (quickCommSaveBtn.dataset.quickSaveIpa || '').trim();
    const meaning = (quickCommSaveBtn.dataset.quickSaveMeaning || '').trim();
    const unitLabel = (quickCommSaveBtn.dataset.quickSaveUnit || 'Giao tiếp').trim();
    if (!word) return;
    const existing = getAllVocab().find(v => v.word.toLowerCase() === word.toLowerCase());
    if (existing) {
      const existingPosList = getWordAllPosList(existing);
      if (existingPosList.includes(pos)) {
        showToast(`✓ "${word}" (${pos}) đã có sẵn trong Kho Từ Vựng!`);
        return;
      }
      playSound('click', state.soundEnabled);
      openCaptureConfirmModal({ word, pos, ipa, meaning: '', unitLabel, addPosMode: true });
      return;
    }
    playSound('click', state.soundEnabled);
    openCaptureConfirmModal({ word, pos, ipa, meaning, unitLabel });
    return;
  }

  const addPosWordBtn = target.closest('[data-add-pos-word]');
  if (addPosWordBtn) {
    const wordId = Number(addPosWordBtn.dataset.addPosWord);
    const existing = getAllVocab().find(v => v.id === wordId);
    if (!existing) return;
    const usedPos = new Set(getWordAllPosList(existing));
    const nextPos = ['v', 'n', 'adj', 'adv', 'phr', 'phr v'].find(p => !usedPos.has(p)) || 'n';
    playSound('click', state.soundEnabled);
    openWordModal(existing, { appendBlankSense: true, nextPos });
    return;
  }

  const removeSenseBtn = target.closest('[data-remove-sense]');
  if (removeSenseBtn) {
    const wordId = Number(removeSenseBtn.dataset.removeSense);
    const senseIdx = Number(removeSenseBtn.dataset.senseIdx);
    playSound('click', state.soundEnabled);
    removeExtraSenseFromWord(wordId, senseIdx);
    showToast('🗑️ Đã xóa loại từ bổ sung.');
    return;
  }

  const openCommBtn = target.closest('[data-open-comm]');
  if (openCommBtn) { ui.activeCommId = openCommBtn.dataset.openComm; try { playSound('click', state.soundEnabled); } catch (__e) { globalThis.__hinoDiag?.('app', __e); } render({ scrollToTop: true }); return; }

  if (target.closest('#comm-back-btn')) { ui.activeCommId = null; playSound('click', state.soundEnabled); render(); return; }

  const compCommBtn = target.closest('[data-complete-comm]');
  if (compCommBtn) {
    const cid = compCommBtn.dataset.completeComm;
    const linkedDay = DAILY_PLAN.find(d => d.commId === cid);
    if (!state.completedComm.includes(cid)) {
      state.completedComm.push(cid);
      if (linkedDay && !state.completedDays.includes(linkedDay.id)) state.completedDays.push(linkedDay.id);
      playSound('levelup', state.soundEnabled);
      launchConfetti();
      awardXp(25, compCommBtn);
      showToast('🎉 Đã hoàn thành bài Giao tiếp! (+25 XP)');
    } else {
      state.completedComm = state.completedComm.filter(x => x !== cid);
      if (linkedDay) state.completedDays = state.completedDays.filter(x => x !== linkedDay.id);
      playSound('click', state.soundEnabled);
    }
    saveState();
    render();
    return;
  }

  const commQuizBtn = target.closest('[data-comm-quiz]');
  if (commQuizBtn) {
    const cid = commQuizBtn.dataset.commQuiz, qi = Number(commQuizBtn.dataset.qi), oi = Number(commQuizBtn.dataset.oi);
    const key = `${cid}-${qi}`;
    if (ui.commQuizAnswers[key] === undefined) {
      ui.commQuizAnswers[key] = oi;
      const l = ALL_COMM_LESSONS.find(x => x.id === cid);
      if (l && l.quiz[qi].answer === oi) { playSound('correct', state.soundEnabled); awardXp(10, commQuizBtn); }
      else playSound('wrong', state.soundEnabled);
      render();
    }
    return;
  }

  // Real Gemini AI Voice Coach Controls
  const aiStartBtn = target.closest('[data-ai-start]');
  if (aiStartBtn) {
    startRealAiSession(aiStartBtn.dataset.aiStart);
    return;
  }

  const aiRestartBtn = target.closest('[data-ai-restart]');
  if (aiRestartBtn) {
    stopVoiceCapture({ cancel: true });
    delete ui.aiSessions[aiRestartBtn.dataset.aiRestart];
    startRealAiSession(aiRestartBtn.dataset.aiRestart);
    return;
  }

  const aiExtendBtn = target.closest('[data-ai-extend]');
  if (aiExtendBtn) {
    const sess = getAiSession(aiExtendBtn.dataset.aiExtend);
    sess.maxTurns = (sess.maxTurns || 4) + 2;
    sess.finished = false;
    render();
    return;
  }

  const aiToggleKeyBtn = target.closest('[data-ai-toggle-key]');
  if (aiToggleKeyBtn) {
    const sess = getAiSession(aiToggleKeyBtn.dataset.aiToggleKey);
    sess.showKeyConfig = !sess.showKeyConfig;
    render();
    return;
  }

  const aiClearKeyBtn = target.closest('[data-ai-clear-key]');
  if (aiClearKeyBtn) {
    saveGeminiKey('');
    const sess = getAiSession(aiClearKeyBtn.dataset.aiClearKey);
    sess.showKeyConfig = true;
    sess.errorMsg = '';
    showToast('🗑️ Đã xóa Gemini API Key khỏi trình duyệt.');
    render();
    return;
  }

  const aiSaveKeyBtn = target.closest('[data-ai-save-key]');
  if (aiSaveKeyBtn) {
    const cid = aiSaveKeyBtn.dataset.aiSaveKey;
    const keyVal = (document.getElementById('gemini-key-input')?.value || '').trim();
    const sess = getAiSession(cid);
    sess.testingKey = true;
    sess.errorMsg = '';
    render();
    try {
      const detectedModel = await resolveAndTestGeminiKey(keyVal, status => {
        const btn = document.querySelector(`[data-ai-save-key="${cid}"]`);
        if (btn) btn.textContent = `⏳ ${status}`;
      });
      saveGeminiKey(keyVal);
      saveGeminiModel(detectedModel);
      captureLocalAiConfigToState({ forceTouch: true });
      saveState();
      if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
      sess.testingKey = false;
      sess.showKeyConfig = false;
      playSound('correct', state.soundEnabled);
      showToast(`✅ Đã kết nối Gemini API thành công (${detectedModel})!`);
      render();
    } catch (err) {
      sess.testingKey = false;
      sess.errorMsg = err?.message || 'Key không hợp lệ hoặc bị từ chối.';
      playSound('wrong', state.soundEnabled);
      render();
    }
    return;
  }

  const aiMicBtn = target.closest('[data-ai-mic]');
  if (aiMicBtn) {
    const cid = aiMicBtn.dataset.aiMic;
    const sess = getAiSession(cid);
    if (sess.listening) {
      // Stop gracefully so any captured speech moves to pendingVoice for confirmation
      stopVoiceCapture({ cancel: false });
      return;
    }
    startAiVoiceRecording(cid);
    return;
  }

  const aiConfirmVoiceBtn = target.closest('[data-ai-confirm-voice]');
  if (aiConfirmVoiceBtn) {
    const cid = aiConfirmVoiceBtn.dataset.aiConfirmVoice;
    const sess = getAiSession(cid);
    if (!sess.pendingVoice || sess.evaluating) return;
    const editedEl = document.getElementById('ai-voice-confirm-input');
    const finalText = String(editedEl ? editedEl.value : sess.pendingVoice.text).trim();
    if (!finalText) {
      showToast('⚠️ Ô câu trả lời đang trống. Hãy nhập nội dung hoặc bấm Nói lại nhé!');
      editedEl?.focus();
      return;
    }
    const confidence = sess.pendingVoice.confidence;
    sess.pendingVoice = null;
    playSound('click', state.soundEnabled);
    handleAiUserReply(cid, finalText, confidence, true);
    return;
  }

  const aiRetryVoiceBtn = target.closest('[data-ai-retry-voice]');
  if (aiRetryVoiceBtn) {
    const cid = aiRetryVoiceBtn.dataset.aiRetryVoice;
    const sess = getAiSession(cid);
    sess.pendingVoice = null;
    playSound('click', state.soundEnabled);
    startAiVoiceRecording(cid);
    return;
  }

  const aiCancelVoiceBtn = target.closest('[data-ai-cancel-voice]');
  if (aiCancelVoiceBtn) {
    const cid = aiCancelVoiceBtn.dataset.aiCancelVoice;
    const sess = getAiSession(cid);
    sess.pendingVoice = null;
    playSound('click', state.soundEnabled);
    render();
    return;
  }

  // Flashcards / Practice / Errors / Modals
  const fcViewBtn = target.closest('[data-fc-view]');
  if (fcViewBtn) {
    ui.fcView = fcViewBtn.dataset.fcView;
    if (ui.fcView === 'exercises' && !ui.fcExerciseRound) {
      ui.fcExerciseRound = createVocabExerciseRound(expandVocabToSenseItems(getFilteredVocab()), ui.fcExerciseMode || 'mix');
    }
    playSound('click', state.soundEnabled);
    render();
    if (ui.fcView === 'exercises') {
      const curQ = ui.fcExerciseRound?.questions?.[ui.fcExerciseRound.index];
      if (curQ?.type === 'listen') speakEnglish(curQ.card.word, state.speechRate || ENGLISH_SPEECH_RATE);
    }
    return;
  }

  const fcExModeBtn = target.closest('[data-fc-ex-mode]');
  if (fcExModeBtn && ui.tab === 'exercises') {
    clearFcExAutoTimer();
    ui.fcExerciseMode = fcExModeBtn.dataset.fcExMode;
    ui.fcExerciseRound = createVocabExerciseRound(expandVocabToSenseItems(getAllVocab()), ui.fcExerciseMode);
    playSound('click', state.soundEnabled);
    updateExerciseInPlace();
    const curQ = ui.fcExerciseRound?.questions?.[0];
    if (curQ?.type === 'listen') speakEnglish(curQ.card.word, state.speechRate || ENGLISH_SPEECH_RATE);
    else if (curQ?.type === 'fill') document.getElementById('fc-ex-input')?.focus({ preventScroll: true });
    return;
  }

  const fcExOptBtn = target.closest('[data-fc-ex-opt]');
  if (fcExOptBtn && ui.tab === 'exercises') {
    answerVocabExerciseOption(Number(fcExOptBtn.dataset.fcExOpt));
    return;
  }
  const scPickBtn = target.closest('[data-fc-sc-pick]');
  if (scPickBtn && ui.tab === 'exercises') {
    const q = ui.fcExerciseRound?.questions?.[ui.fcExerciseRound.index];
    const tid = Number(scPickBtn.dataset.fcScPick);
    if (q && q.type === 'scramble' && !q.answered && !q.pickedTokenIds.includes(tid)) {
      q.pickedTokenIds.push(tid);
      playSound('click', state.soundEnabled);
      updateExerciseInPlace();
    }
    return;
  }
  const scUnpickBtn = target.closest('[data-fc-sc-unpick]');
  if (scUnpickBtn && ui.tab === 'exercises') {
    const q = ui.fcExerciseRound?.questions?.[ui.fcExerciseRound.index];
    const pos = Number(scUnpickBtn.dataset.fcScUnpick);
    if (q && q.type === 'scramble' && !q.answered && pos >= 0 && pos < q.pickedTokenIds.length) {
      q.pickedTokenIds.splice(pos, 1);
      playSound('click', state.soundEnabled);
      updateExerciseInPlace();
    }
    return;
  }
  if (target.closest('#fc-sc-clear-btn') && ui.tab === 'exercises') {
    const q = ui.fcExerciseRound?.questions?.[ui.fcExerciseRound.index];
    if (q && q.type === 'scramble' && !q.answered) {
      q.pickedTokenIds = [];
      playSound('click', state.soundEnabled);
      updateExerciseInPlace();
    }
    return;
  }
  if (target.closest('#fc-sc-check-btn') && ui.tab === 'exercises') {
    submitVocabExerciseScramble();
    return;
  }

  if (target.closest('#fc-ex-hint-btn') && ui.tab === 'exercises') {
    const q = ui.fcExerciseRound?.questions?.[ui.fcExerciseRound.index];
    if (q) { q.hintShown = true; updateExerciseInPlace(); (document.getElementById('fc-essay-input') || document.getElementById('fc-ex-input'))?.focus({ preventScroll: true }); }
    return;
  }

  if (target.closest('#fc-essay-regrade-ai-btn') && ui.tab === 'exercises') {
    resetAiModelHealth();
    regradeVocabExerciseEssayWithAi();
    return;
  }

  const retryVi2EnBtn = target.closest('[data-ai-retry-vi2en]');
  if (retryVi2EnBtn) {
    const kind = retryVi2EnBtn.dataset.aiRetryVi2en || 'nw';
    if (!getSavedGeminiKey()) {
      showToast('⚠️ Sếp cần nhập Gemini API Key trong Cài đặt (⚙️) để kích hoạt não AI nhé!');
      document.getElementById('hino-settings-btn')?.click();
      return;
    }
    resetAiModelHealth();
    scheduleReverseViToEnSuggestion(kind, true);
    return;
  }

  const retryTipBtn = target.closest('[data-ai-retry-tip]');
  if (retryTipBtn) {
    const kind = retryTipBtn.dataset.aiRetryTip || 'nw';
    if (!getSavedGeminiKey()) {
      showToast('⚠️ Sếp cần nhập Gemini API Key trong Cài đặt (⚙️) để kích hoạt não AI nhé!');
      document.getElementById('hino-settings-btn')?.click();
      return;
    }
    resetAiModelHealth();
    scheduleAiTipSuggestion(kind, true);
    return;
  }

  const retryTipOnlyBtn = target.closest('[data-ai-retry-tip-only]');
  if (retryTipOnlyBtn) {
    const kind = retryTipOnlyBtn.dataset.aiRetryTipOnly || 'nw';
    if (!getSavedGeminiKey()) {
      showToast('⚠️ Sếp cần nhập Gemini API Key trong Cài đặt (⚙️) để kích hoạt não AI nhé!');
      document.getElementById('hino-settings-btn')?.click();
      return;
    }
    resetAiModelHealth();
    runRegenerateTipOnly(kind);
    return;
  }

  if (target.closest('#scenario-reactivate-ai')) {
    if (!getSavedGeminiKey()) {
      showToast('🔑 Sếp nhập Gemini API Key trong Cài đặt (⚙️) để bật não AI cho Tình huống nhé!');
      document.getElementById('hino-settings-btn')?.click();
      return;
    }
    const sess = ensureSituationSession();
    resetAiModelHealth();
    sess.offlineUsed = false;
    scenarioRuntime.errorMsg = '';
    playSound('click', state.soundEnabled);
    showToast('🧠 Đã kích hoạt lại não AI! Lượt tiếp theo sẽ do Gemini phản hồi trực tiếp.');
    render();
    return;
  }

  const retryCommBtn = target.closest('[data-ai-retry-comm]');
  if (retryCommBtn) {
    const cid = retryCommBtn.dataset.aiRetryComm;
    if (!cid) return;
    if (!getSavedGeminiKey()) {
      showToast('🔑 Sếp nhập Gemini API Key trong Cài đặt (⚙️) để kích hoạt não AI nhé!');
      document.getElementById('hino-settings-btn')?.click();
      return;
    }
    resetAiModelHealth();
    const sess = getAiSession(cid);
    sess.errorMsg = '';
    if (!sess.started) {
      startRealAiSession(cid);
    } else if (sess.draftText) {
      handleAiUserReply(cid, sess.draftText, 0.9, false);
    } else {
      render();
      showToast('🧠 Não AI đã sẵn sàng — sếp gửi lại câu trả lời nhé!');
    }
    return;
  }

  if (target.closest('#ai-exam-retry-btn')) {
    resetAiModelHealth();
    document.getElementById('ai-exam-start-btn')?.click();
    return;
  }

  if (target.closest('#fc-ex-next-btn') && ui.tab === 'exercises') {
    advanceVocabExercise();
    return;
  }

  if (target.closest('#fc-ex-new-round') && ui.tab === 'exercises') {
    clearFcExAutoTimer();
    ui.fcExerciseRound = createVocabExerciseRound(expandVocabToSenseItems(getAllVocab()), ui.fcExerciseMode || 'mix');
    playSound('click', state.soundEnabled);
    updateExerciseInPlace();
    return;
  }

  if (target.closest('#fc-ex-retry-missed') && ui.tab === 'exercises') {
    clearFcExAutoTimer();
    const missed = ui.fcExerciseRound?.missedCards || [];
    if (missed.length) {
      ui.fcExerciseRound = createVocabExerciseRound(missed, ui.fcExerciseMode || 'mix', missed);
      playSound('click', state.soundEnabled);
      updateExerciseInPlace();
    }
    return;
  }
  if (target.closest('#accent-toggle-btn')) { state.accent = state.accent === 'en-GB' ? 'en-US' : 'en-GB'; saveState(); render(); return; }
  if (target.closest('#fc-shuffle-btn')) { ui.fcOrderIds = shuffleArr(getAllVocab().map(v => v.id)); ui.fcIndex = 0; ui.fcFlipped = false; if (ui.fcView === 'cards') updateFlashcardInPlace('next'); else render(); return; }
  if (target.closest('#fc-reset-filter-btn')) { ui.fcBatch = 'all'; ui.fcStatus = 'all'; ui.fcSearch = ''; ui.fcIndex = 0; render(); return; }
  if (target.closest('#flashcard-flip-zone') && !target.closest('[data-speak], button')) {
    // Zero-flicker direct DOM vertical flip ONLY — NEVER re-render the page!
    ui.fcFlipped = !ui.fcFlipped;
    playSound('flip', state.soundEnabled);
    document.querySelector('#flashcard-flip-zone .flashcard-inner')?.classList.toggle('flipped', ui.fcFlipped);
    if (ui.fcFlipped) {
      const backSpeak = document.querySelector('#flashcard-flip-zone .flashcard-back [data-speak]');
      // v214: No passive prefetch on flashcard flip — read only when user clicks Listen
    }
    return;
  }
  const srsBtn = target.closest('[data-srs-rate]');
  if (srsBtn) {
    const id = Number(srsBtn.dataset.cardId), r = srsBtn.dataset.srsRate, prev = getVocabStatus(id);
    state.vocabStatus[id] = r; if (r === 'mastered') markWordManuallyMastered(id); else if (prev === 'mastered') setVocabMasteryStat(id, { correctStreak: 0, masteredReviewWrongs: 0, masteredAt: '' }); saveState(); if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
    if (r === 'mastered') { playSound('correct', state.soundEnabled); if (prev !== 'mastered') awardXp(10, srsBtn); }
    else if (r === 'learning') { playSound('click', state.soundEnabled); if (prev === 'new') awardXp(5, srsBtn); }
    ui.fcFlipped = false;
    const list = getFlashcardDeck();
    if (list.length) ui.fcIndex = (ui.fcIndex + 1) % list.length;
    updateFlashcardInPlace('next');
    return;
  }
  if (target.closest('#fc-prev-btn')) { const l = getFlashcardDeck(); if (l.length && ui.fcIndex > 0) { ui.fcIndex = ui.fcIndex - 1; ui.fcFlipped = false; playSound('click', state.soundEnabled); updateFlashcardInPlace('prev'); } return; }
  if (target.closest('#fc-next-btn')) { const l = getFlashcardDeck(); if (l.length) { ui.fcIndex = (ui.fcIndex + 1) % l.length; ui.fcFlipped = false; playSound('click', state.soundEnabled); updateFlashcardInPlace('next'); } return; }
  const cycBtn = target.closest('[data-cycle-status]');
  if (cycBtn) { const id = Number(cycBtn.dataset.cycleStatus), c = getVocabStatus(id); const nxt = c === 'new' ? 'learning' : c === 'learning' ? 'mastered' : 'new'; state.vocabStatus[id] = nxt; if (nxt === 'mastered') markWordManuallyMastered(id); else if (c === 'mastered') setVocabMasteryStat(id, { correctStreak: 0, masteredReviewWrongs: 0, masteredAt: '' }); saveState(); if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true }); render(); return; }
  if (target.closest('#open-add-word-btn')) { openWordModal(null); return; }
  const editWordBtn = target.closest('[data-edit-word]');
  if (editWordBtn) {
    const id = Number(editWordBtn.dataset.editWord);
    const item = getAllVocab().find(v => v.id === id);
    if (item) openWordModal(item);
    return;
  }
  const delWordBtn = target.closest('[data-delete-word]');
  if (delWordBtn) {
    const id = Number(delWordBtn.dataset.deleteWord);
    const item = getAllVocab().find(v => v.id === id);
    if (item && confirm(`Xóa "${item.word}" khỏi danh sách ôn tập?`)) {
      if (!state.deletedVocabIds) state.deletedVocabIds = [];
      if (!state.deletedVocabIds.includes(id)) state.deletedVocabIds.push(id);
      if (item.isCustom) state.customVocab = (state.customVocab || []).filter(v => v.id !== id);
      ui.quizRound = null; ui.writeRound = null; ui.matchRound = null;
      ui.fcFlipped = false;
      saveState();
      playSound('click', state.soundEnabled);
      showToast(`🗑️ Đã xóa "${item.word}" khỏi danh sách ôn tập!`);
      render();
    }
    return;
  }
  if (target.closest('#restore-deleted-vocab-btn')) {
    if (confirm('Khôi phục toàn bộ các từ mặc định đã xóa?')) {
      state.deletedVocabIds = [];
      ui.quizRound = null; ui.writeRound = null; ui.matchRound = null;
      saveState();
      showToast('♻️ Đã khôi phục các từ đã xóa!');
      render();
    }
    return;
  }
  const dupOpenBtn = target.closest('[data-nw-open-existing]');
  if (dupOpenBtn) {
    const targetId = dupOpenBtn.dataset.nwOpenExisting;
    const found = getAllVocab().find(v => String(v.id) === String(targetId));
    if (found) {
      openWordModal(found);
      showToast(`Đã mở "${found.word}" để sếp chỉnh sửa / bổ sung nghĩa!`);
    }
    return;
  }
  if (target.closest('#close-add-word-btn') || target.closest('#cancel-add-word-btn') || target.id === 'add-word-modal') {
    if (aiTipState.nw.timer) { clearTimeout(aiTipState.nw.timer); aiTipState.nw.timer = null; }
    aiTipState.nw.seq++;
    setTipSubmitBusy('nw', false);
    document.getElementById('add-word-modal')?.classList.add('hidden');
  document.getElementById('nw-dup-side-panel')?.classList.add('hidden');
    return;
  }
  if (target.closest('#cap-clear-btn')) {
    if (aiTipState.cap.timer) { clearTimeout(aiTipState.cap.timer); aiTipState.cap.timer = null; }
    aiTipState.cap = { timer: null, seq: aiTipState.cap.seq + 1, manualMeaning: false, manualTip: false, manualIpa: false, manualExample: false, lastWord: '', tipHistory: [], loading: false };
    document.getElementById('pdf-capture-form')?.reset();
    const capSt = document.getElementById('cap-tip-ai-status');
    if (capSt) capSt.textContent = '';
    renderPosChips('cap', [], '');
    setTipSubmitBusy('cap', false);
    playSound('click', state.soundEnabled);
    return;
  }
  if (target.closest('#nw-tip-regen-btn')) {
    const wVal = (document.getElementById('nw-word')?.value || '').trim();
    const mVal = (document.getElementById('nw-meaning')?.value || '').trim();
    if ((!wVal || aiTipState.nw.reverseMode) && mVal.length >= 2) {
      scheduleReverseViToEnSuggestion('nw', true);
    } else if (wVal.length >= 2) {
      scheduleAiTipSuggestion('nw', true);
    } else {
      showToast('⚠️ Nhập từ tiếng Anh hoặc nghĩa tiếng Việt trước rồi bấm "✨ Gợi ý nghĩa" nhé!');
    }
    return;
  }
  if (target.closest('#cap-tip-regen-btn')) { runRegenerateTipOnly('cap'); return; }
  if (target.closest('#nw-next-ghost-btn')) {
    const ghost = pickNextGhostSuggestion();
    applyGhostPlaceholders(ghost);
    playSound('click', state.soundEnabled);
    return;
  }
  if (target.closest('#nw-use-ghost-btn')) {
    const g = currentGhostSuggestion;
    if (!g) return;
    const { wordEl, posEl, ipaEl, meaningEl, exampleEl, tipEl, statusEl } = getTipDom('nw');
    if (aiTipState.nw.timer) { clearTimeout(aiTipState.nw.timer); aiTipState.nw.timer = null; }
    aiTipState.nw.seq++;
    aiTipState.nw.lastWord = g.word;
    aiTipState.nw.tipHistory = [g.tip];
    if (wordEl) { wordEl.value = g.word; flashFilledField(wordEl); }
    if (posEl && [...posEl.options].some(o => o.value === g.pos)) { posEl.value = g.pos; flashFilledField(posEl); }
    if (ipaEl) { ipaEl.value = g.ipa; flashFilledField(ipaEl); }
    if (meaningEl) { meaningEl.value = g.meaning; flashFilledField(meaningEl); }
    if (exampleEl) { exampleEl.value = g.example; flashFilledField(exampleEl); }
    const exViEl = document.getElementById('nw-example-vi');
    if (exViEl) exViEl.value = g.exampleVi || '';
    if (tipEl) { tipEl.value = g.tip; flashFilledField(tipEl); }
    nwExtraSenses = [];
    renderNwExtraSensePanels();
    renderPosChips('nw', [{ pos: g.pos, note: g.meaning }], g.pos);
    if (statusEl) { statusEl.textContent = '✨ Đã điền từ gợi ý B1–B2!'; statusEl.style.color = 'var(--green-text)'; }
    setTipSubmitBusy('nw', false);
    playSound('correct', state.soundEnabled);
    return;
  }
  const pickPosBtn = target.closest('[data-pick-pos]');
  if (pickPosBtn) {
    const kind = pickPosBtn.dataset.pickPosKind;
    const chosen = pickPosBtn.dataset.pickPos;
    const chosenNote = pickPosBtn.dataset.pickPosNote || '';
    const { posEl, posChipsEl, meaningEl } = getTipDom(kind);
    if (posEl) {
      if (![...posEl.options].some(o => o.value === chosen)) {
        const opt = document.createElement('option');
        opt.value = chosen;
        opt.textContent = chosen;
        posEl.appendChild(opt);
      }
      posEl.value = chosen;
    }
    if (meaningEl && chosenNote) {
      meaningEl.value = chosenNote;
      flashFilledField(meaningEl);
    }
    if (posChipsEl) {
      posChipsEl.querySelectorAll('[data-pick-pos]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.pickPos === chosen);
      });
    }
    aiTipState[kind].manualMeaning = false;
    aiTipState[kind].manualIpa = false;
    aiTipState[kind].manualExample = false;
    aiTipState[kind].manualExampleVi = false;
    aiTipState[kind].manualTip = false;
    playSound('click', state.soundEnabled);
    runAiTipSuggestion(kind, true, chosen);
    return;
  }

  if (target.closest('#nw-add-sense-btn')) {
    if (nwExtraSenses.length >= 3) {
      showToast('Tối đa 4 bảng nghĩa độc lập cho 1 từ.');
      return;
    }
    const primaryPos = document.getElementById('nw-pos')?.value || 'v';
    const nextPos = primaryPos === 'v' ? 'n' : primaryPos === 'n' ? 'v' : 'n';
    nwExtraSenses.push({ checked: true, pos: nextPos, ipa: '', meaning: '', example: '', exampleVi: '', tip: '' });
    renderNwExtraSensePanels();
    playSound('click', state.soundEnabled);
    return;
  }

  const removeExtraBtn = target.closest('[data-nw-remove-extra]');
  if (removeExtraBtn) {
    const idx = Number(removeExtraBtn.dataset.nwRemoveExtra);
    if (!Number.isNaN(idx)) {
      nwExtraSenses.splice(idx, 1);
      renderNwExtraSensePanels();
      playSound('click', state.soundEnabled);
    }
    return;
  }

  const pModeBtn = target.closest('[data-practice-mode]');
  if (pModeBtn) { ui.practiceMode = pModeBtn.dataset.practiceMode; render(); return; }
  if (target.closest('#practice-restart-btn') || target.closest('#practice-restart-btn-2')) {
    if (ui.practiceMode === 'quiz') initQuizRound(); else if (ui.practiceMode === 'write') initWriteRound(); else initMatchRound();
    render(); return;
  }
  const qChoice = target.closest('[data-quiz-choice]');
  if (qChoice && ui.quizRound && ui.quizRound.selectedId === null) {
    const cid = String(qChoice.dataset.quizChoice), r = ui.quizRound;
    r.selectedId = cid;
    if (cid === String(r.questions[r.index].item.id)) { r.score++; playSound('correct', state.soundEnabled); awardXp(10, qChoice); }
    else playSound('wrong', state.soundEnabled);
    render(); return;
  }
  if (target.closest('#quiz-next-btn') && ui.quizRound) {
    if (ui.quizRound.index + 1 >= ui.quizRound.questions.length) ui.quizRound.finished = true;
    else { ui.quizRound.index++; ui.quizRound.selectedId = null; }
    render(); return;
  }
  if (target.closest('#write-hint-btn') && ui.writeRound) { ui.writeRound.revealCount++; render(); return; }
  if (target.closest('#write-next-btn') && ui.writeRound) {
    if (ui.writeRound.index + 1 >= ui.writeRound.items.length) ui.writeRound.finished = true;
    else { ui.writeRound.index++; ui.writeRound.revealCount = 1; ui.writeRound.feedback = null; ui.writeRound.answer = ''; }
    render(); return;
  }
  const mL = target.closest('[data-match-left]'), mR = target.closest('[data-match-right]');
  if ((mL || mR) && ui.matchRound && !ui.matchRound.finished) {
    const r = ui.matchRound; r.wrongPair = null;
    if (mL) r.selectedLeft = String(mL.dataset.matchLeft);
    if (mR) r.selectedRight = String(mR.dataset.matchRight);
    if (r.selectedLeft !== null && r.selectedRight !== null) {
      if (r.selectedLeft === r.selectedRight) {
        r.matchedIds.push(r.selectedLeft); r.selectedLeft = null; r.selectedRight = null; playSound('match', state.soundEnabled);
        if (r.matchedIds.length === r.left.length) { r.finished = true; r.elapsedSec = Math.max(1, Math.round((Date.now() - r.startedAt) / 1000)); playSound('levelup', state.soundEnabled); launchConfetti(); awardXp(25, mL || mR); }
      } else { r.wrongPair = { left: r.selectedLeft, right: r.selectedRight }; r.selectedLeft = null; r.selectedRight = null; playSound('wrong', state.soundEnabled); }
    }
    render(); return;
  }

  const ef = target.closest('[data-err-filter]');
  if (ef) { ui.errorFilter = ef.dataset.errFilter; render(); return; }
  const te = target.closest('[data-toggle-error]');
  if (te) { const er = state.errors.find(x => x.id === te.dataset.toggleError); if (er) { er.resolved = !er.resolved; if (er.resolved) awardXp(10, te); saveState(); render(); } return; }
  const de = target.closest('[data-del-error]');
  if (de) { state.errors = state.errors.filter(x => x.id !== de.dataset.delError); saveState(); render(); return; }
  if (target.closest('#reset-progress-btn')) {
    if (confirm('Đặt lại toàn bộ tiến độ về mặc định?')) {
      state = createDefaultState();
      state.resetAt = new Date().toISOString();
      saveState();
      if (activeAccount) commitActiveAccountNow({ silent: true, skipRemoteMerge: true });
      render();
      refreshMarginVocabCards(true);
    }
  }
});

document.addEventListener('change', async e => {
  if (e.target?.id === 'sfx-enabled-toggle') {
    state.soundEnabled = !!e.target.checked;
    saveState();
    if (state.soundEnabled) playSound('correct', true);
    return;
  }
  const t = e.target;
  if (t.id === 'nw-pos' || t.id === 'nw-primary-checked') {
    syncNwPrimaryBadge();
    return;
  }
  if (t.dataset.nwExtraCheck !== undefined) {
    const idx = Number(t.dataset.nwExtraCheck);
    if (nwExtraSenses[idx]) {
      nwExtraSenses[idx].checked = !!t.checked;
      t.closest('.nw-sense-card')?.classList.toggle('is-unchecked', !t.checked);
    }
    return;
  }
  if (t.dataset.nwExtraField === 'pos') {
    const idx = Number(t.dataset.nwExtraIdx);
    if (nwExtraSenses[idx]) {
      nwExtraSenses[idx].pos = t.value;
      const badge = t.closest('.nw-sense-card')?.querySelector('.badge');
      const vi = POS_LABEL_VI[t.value] || t.value;
      const synW = String(nwExtraSenses[idx].word || '').trim();
      if (badge) badge.textContent = synW ? `Từ ${idx + 2} · ${synW} · ${vi}` : `Nghĩa ${idx + 2} · ${vi}`;
    }
    return;
  }
  if (t.id === 'dash-goal-select') { state.dailyGoal = Number(t.value); saveState(); render(); return; }
  if (t.id === 'page-jump-input') { ui.currentPage = Math.max(1, Math.min(256, Number(t.value) || 1)); ui.studySubTab = 'main'; render(); return; }
  if (t.id === 'pdf-section-select') { ui.currentPage = Number(t.value); ui.studySubTab = 'main'; render(); return; }
  if (t.id === 'fc-batch-select') { ui.fcBatch = t.value; ui.fcIndex = 0; ui.fcFlipped = false; render(); return; }
  if (t.id === 'fc-status-select') { ui.fcStatus = t.value; ui.fcIndex = 0; ui.fcFlipped = false; render(); return; }
  if (t.id === 'fc-sort-select') { ui.fcSort = t.value; ui.fcOrderIds = null; ui.fcIndex = 0; ui.fcFlipped = false; playSound('click', state.soundEnabled); render(); return; }
  if (t.id === 'practice-batch-select') { ui.practiceBatch = t.value; initQuizRound(); initWriteRound(); initMatchRound(); render(); return; }
  if (t.id === 'pdf-upload-input' || t.id === 'pdf-upload-input-2') {
    const file = t.files?.[0]; if (!file) return;
    showToast('⏳ Đang lưu file PDF offline...');
    try { ui.pdfMeta = await savePdfToIndexedDB(file); playSound('levelup', state.soundEnabled); showToast(`✅ Đã lưu "${file.name}" offline!`); render(); }
    catch (_) { showToast('❌ Không thể lưu file PDF.'); }
    return;
  }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'write-answer-input' && ui.writeRound) { ui.writeRound.answer = t.value; return; }
  if (t.id === 'ai-reply-input' && ui.activeCommId) { getAiSession(ui.activeCommId).draftText = t.value; return; }
  if (t.id === 'scenario-reply-input' && ui.situation) { ui.situation.draft = t.value; return; }
  if (t.id === 'voice-volume-slider') {
    const pct = Number(t.value);
    state.voiceVolume = Math.max(0, Math.min(1, pct / 100));
    saveState();
    updateSoundBtn();
    refreshIcons();
    return;
  }
  if (t.id === 'sfx-volume-slider') {
    const pct = Number(t.value);
    state.sfxVolume = Math.max(0, Math.min(2.0, pct / 100));
    state.soundEnabled = pct > 0;
    saveState();
    updateSoundBtn();
    refreshIcons();
    return;
  }
  if (t.id === 'fc-essay-input' && ui.fcExerciseRound) {
    const q = ui.fcExerciseRound.questions[ui.fcExerciseRound.index];
    if (q && q.type === 'essay' && !q.answered) q.userInput = t.value;
    return;
  }
  if (t.id === 'fc-ex-input' && ui.fcExerciseRound) {
    const q = ui.fcExerciseRound.questions?.[ui.fcExerciseRound.index];
    if (q) {
      q.userInput = t.value;
      const slotEl = document.getElementById('fc-ex-cloze-slots');
      if (slotEl && q.type === 'fill' && !q.answered) {
        const tmp = document.createElement('span');
        tmp.innerHTML = renderClozeBlankSlots(q.expectedAnswer, q.userInput, false, false);
        if (tmp.firstElementChild) slotEl.replaceWith(tmp.firstElementChild);
      }
    }
    return;
  }
  if (t.dataset.nwExtraField && t.dataset.nwExtraField !== 'pos') {
    const idx = Number(t.dataset.nwExtraIdx);
    if (nwExtraSenses[idx]) {
      nwExtraSenses[idx][t.dataset.nwExtraField] = t.value;
      if (t.dataset.nwExtraField === 'word') {
        const cardEl = t.closest('.nw-sense-card');
        const badge = cardEl?.querySelector('.badge');
        const vi = POS_LABEL_VI[nwExtraSenses[idx].pos || 'phr'] || (nwExtraSenses[idx].pos || 'phr');
        const synW = String(t.value || '').trim();
        if (badge) badge.textContent = synW ? `Từ ${idx + 2} · ${synW} · ${vi}` : `Nghĩa ${idx + 2} · ${vi}`;
        const spk = cardEl?.querySelector('[data-speak]');
        if (spk) spk.dataset.speak = synW;
      }
    }
    return;
  }
  if (t.id === 'dash-name-input') { state.userName = t.value; saveState(); return; }
  if (t.id === 'comm-search-input') {
    ui.commSearch = t.value; const p = t.selectionStart; render();
    const inp = document.getElementById('comm-search-input'); if (inp) { inp.focus({ preventScroll: true }); inp.setSelectionRange(p, p); }
    return;
  }
  if (t.id === 'idiom-search-input') {
    ui.idiomSearch = t.value; const p = t.selectionStart; render();
    const inp = document.getElementById('idiom-search-input'); if (inp) { inp.focus({ preventScroll: true }); inp.setSelectionRange(p, p); }
    return;
  }
  if (t.id === 'fc-search-input') {
    ui.fcSearch = t.value; const p = t.selectionStart; render();
    const inp = document.getElementById('fc-search-input'); if (inp) { inp.focus({ preventScroll: true }); inp.setSelectionRange(p, p); }
    return;
  }
  if (t.dataset.bkUnit) {
    const uid = t.dataset.bkUnit, pg = Number(t.dataset.bkPage);
    if (!state.bookDrafts) state.bookDrafts = {};
    if (!state.bookDrafts[uid]) state.bookDrafts[uid] = {};
    if (t.classList.contains('bk-auto-grow')) {
      if (/[\r\n]/.test(t.value)) t.value = t.value.replace(/\r?\n/g, ' ');
      autoSizeBkField(t);
    }
    state.bookDrafts[uid][t.dataset.bkKey] = t.value;
    saveState();
    const badge = document.getElementById('page-filled-badge');
    const bk = BOOK_KEYS[uid];
    if (badge && bk) {
      const parts = bk.parts.filter(p => p.page === pg);
      const tot = parts.reduce((s, p) => s + p.items.length, 0);
      const fil = parts.reduce((s, p) => s + p.items.filter(it => (state.bookDrafts[uid][`${p.letter}:${it.q}`] || '').trim()).length, 0);
      badge.textContent = `Đã điền ${fil}/${tot}`;
    }
    return;
  }
  if (t.id === 'nw-word') {
    if (aiTipState.nw.timer) { clearTimeout(aiTipState.nw.timer); aiTipState.nw.timer = null; }
    aiTipState.nw.seq++;
    aiTipState.nw.reverseMode = false;
    aiTipState.nw.lastViMeaning = '';
    aiTipState.nw.manualMeaning = false;
    aiTipState.nw.manualTip = false;
    aiTipState.nw.manualIpa = false;
    aiTipState.nw.manualExample = false;
    aiTipState.nw.manualExampleVi = false;
    aiTipState.nw.tipHistory = [];
    setTipSubmitBusy('nw', false);
    const stEl = document.getElementById('nw-tip-ai-status');
    if (stEl) stEl.textContent = '';
    syncNwPrimaryBadge();
    renderNwDupSidePanel(t.value);
    // v216: Do NOT auto-call AI while typing — user clicks "✨ Gợi ý nghĩa" when finished typing
    return;
  }
  if (t.id === 'nw-meaning') {
    if (aiTipState.nw.timer) { clearTimeout(aiTipState.nw.timer); aiTipState.nw.timer = null; }
    aiTipState.nw.seq++;
    aiTipState.nw.manualMeaning = true;
    setTipSubmitBusy('nw', false);
    const isEditing = !!(document.getElementById('nw-edit-id')?.value || '').trim();
    const curWord = (document.getElementById('nw-word')?.value || '').trim();
    if (!isEditing && (!curWord || aiTipState.nw.reverseMode)) {
      aiTipState.nw.reverseMode = true;
      aiTipState.nw.manualTip = false;
      aiTipState.nw.manualIpa = false;
      aiTipState.nw.manualExample = false;
      aiTipState.nw.manualExampleVi = false;
      const stEl = document.getElementById('nw-tip-ai-status');
      if (stEl) stEl.textContent = '';
    }
    // v216: Do NOT auto-call AI while typing — user clicks "✨ Gợi ý nghĩa" when finished typing
    return;
  }
  if (t.id === 'nw-ipa') { aiTipState.nw.manualIpa = true; return; }
  if (t.id === 'nw-example') {
    aiTipState.nw.manualExample = true;
    aiTipState.nw.manualExampleVi = false;
    scheduleExampleAutoTranslate(t, document.getElementById('nw-example-vi'), 'nw');
    return;
  }
  if (t.id === 'nw-example-vi') {
    aiTipState.nw.manualExampleVi = true;
    cancelExampleAutoTranslate(document.getElementById('nw-example'));
    return;
  }
  if (t.id === 'nw-tip') {
    aiTipState.nw.manualTip = true;
    if (aiTipState.nw.timer) { clearTimeout(aiTipState.nw.timer); aiTipState.nw.timer = null; }
    aiTipState.nw.seq++;
    setTipSubmitBusy('nw', false);
    return;
  }
  if (t.id === 'cap-word') {
    if (aiTipState.cap.timer) { clearTimeout(aiTipState.cap.timer); aiTipState.cap.timer = null; }
    aiTipState.cap.seq++;
    aiTipState.cap.manualMeaning = false;
    aiTipState.cap.manualTip = false;
    aiTipState.cap.manualIpa = false;
    aiTipState.cap.manualExample = false;
    aiTipState.cap.manualExampleVi = false;
    aiTipState.cap.tipHistory = [];
    setTipSubmitBusy('cap', false);
    const stEl = document.getElementById('cap-tip-ai-status');
    if (stEl) stEl.textContent = '';
    // v216: Do NOT auto-call AI while typing in PDF capture — user clicks Suggest button when ready
    return;
  }
  if (t.id === 'cap-meaning') { aiTipState.cap.manualMeaning = true; return; }
  if (t.id === 'cap-ipa') { aiTipState.cap.manualIpa = true; return; }
  if (t.id === 'cap-example') {
    aiTipState.cap.manualExample = true;
    aiTipState.cap.manualExampleVi = false;
    scheduleExampleAutoTranslate(t, document.getElementById('cap-example-vi'), 'cap');
    return;
  }
  if (t.id === 'cap-example-vi') {
    aiTipState.cap.manualExampleVi = true;
    cancelExampleAutoTranslate(document.getElementById('cap-example'));
    return;
  }
  if (t.id === 'cap-tip') {
    aiTipState.cap.manualTip = true;
    if (aiTipState.cap.timer) { clearTimeout(aiTipState.cap.timer); aiTipState.cap.timer = null; }
    aiTipState.cap.seq++;
    setTipSubmitBusy('cap', false);
    return;
  }
  if (t.id === 'unit-note-textarea') { state.unitNotes[t.dataset.noteUnit] = t.value; saveState(); }
  if (t.id === 'ai-voice-confirm-input') {
    const cid = t.dataset.aiVoiceEdit;
    const sess = cid ? getAiSession(cid) : null;
    if (sess?.pendingVoice) sess.pendingVoice.text = t.value;
    const speakBtn = document.getElementById('ai-voice-speak-preview');
    if (speakBtn) speakBtn.dataset.speak = t.value;
  }
});

document.addEventListener('submit', e => {
  const form = e.target;
  if (form.id === 'ai-text-reply-form') {
    e.preventDefault();
    const cid = form.dataset.aiForm;
    const val = document.getElementById('ai-reply-input')?.value?.trim();
    if (!val) return;
    handleAiUserReply(cid, val, 0.9, false);
    return;
  }

  if (form.id === 'scenario-reply-form' && ui.tab === 'situations') {
    e.preventDefault();
    const val = document.getElementById('scenario-reply-input')?.value || '';
    const viaMic = !!scenarioRuntime.draftViaMic;
    scenarioRuntime.draftViaMic = false;
    submitScenarioAnswer(val, viaMic);
    return;
  }

  if (form.id === 'fc-ex-essay-form' && ui.tab === 'exercises') {
    e.preventDefault();
    const val = document.getElementById('fc-essay-input')?.value || '';
    submitVocabExerciseEssay(val);
    return;
  }
  if (form.id === 'fc-ex-fill-form' && ui.tab === 'exercises') {
    e.preventDefault();
    const val = document.getElementById('fc-ex-input')?.value || '';
    submitVocabExerciseFill(val);
    return;
  }

  if (form.id === 'scenario-key-form' && ui.tab === 'situations') {
    e.preventDefault();
    const keyVal = document.getElementById('scenario-key-input')?.value?.trim() || '';
    if (!keyVal) {
      scenarioRuntime.keyStatus = '⚠️ Vui lòng dán Gemini API Key trước khi lưu.';
      render();
      return;
    }
    scenarioRuntime.testingKey = true;
    scenarioRuntime.keyStatus = 'Đang kiểm tra kết nối Gemini...';
    render();
    resolveAndTestGeminiKey(keyVal, status => {
      scenarioRuntime.keyStatus = status;
      const st = document.querySelector('.scenario-key-status');
      if (st) st.textContent = status;
    }).then(detectedModel => {
      saveGeminiKey(keyVal);
      saveGeminiModel(detectedModel);
      captureLocalAiConfigToState({ forceTouch: true });
      saveState();
      if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
      scenarioRuntime.testingKey = false;
      scenarioRuntime.showKeyConfig = false;
      scenarioRuntime.keyStatus = '';
      showToast(`✅ Đã bật AI tương tác thật (${detectedModel})!`);
      playSound('correct', state.soundEnabled);
      render();
    }).catch(err => {
      scenarioRuntime.testingKey = false;
      scenarioRuntime.keyStatus = '❌ ' + (err?.message || 'API Key chưa hợp lệ.');
      playSound('wrong', state.soundEnabled);
      render();
    });
    return;
  }

  if (form.id === 'write-check-form' && ui.writeRound && !ui.writeRound.feedback) {
    e.preventDefault();
    const val = document.getElementById('write-answer-input')?.value || '';
    const item = ui.writeRound.items[ui.writeRound.index];
    ui.writeRound.answer = val;
    const ok = matchBookAnswer(val, item.word.replace(/\s*=\s*/g, '/'));
    ui.writeRound.feedback = { ok };
    if (ok) { ui.writeRound.score++; playSound('correct', state.soundEnabled); awardXp(15, form); }
    else playSound('wrong', state.soundEnabled);
    render(); return;
  }
  if (form.id === 'add-word-form') {
    e.preventDefault();
    const editIdRaw = document.getElementById('nw-edit-id')?.value?.trim();
    const primaryWord = document.getElementById('nw-word').value.trim();

    const primaryChecked = (1 + nwExtraSenses.length === 1) || !!document.getElementById('nw-primary-checked')?.checked;
    const groupedByWord = new Map();
    const pushToGroup = (wStr, senseObj) => {
      const cleanW = String(wStr || '').trim();
      if (!cleanW || !senseObj.meaning) return;
      const key = cleanW.toLowerCase();
      if (!groupedByWord.has(key)) groupedByWord.set(key, { word: cleanW, senses: [] });
      groupedByWord.get(key).senses.push(senseObj);
    };

    if (primaryChecked && primaryWord) {
      const m1 = (document.getElementById('nw-meaning')?.value || '').trim();
      if (m1) {
        pushToGroup(primaryWord, {
          pos: document.getElementById('nw-pos')?.value || 'phr',
          ipa: (document.getElementById('nw-ipa')?.value || '').trim(),
          meaning: m1,
          example: (document.getElementById('nw-example')?.value || '').trim(),
          exampleVi: (document.getElementById('nw-example-vi')?.value || '').trim(),
          tip: (document.getElementById('nw-tip')?.value || '').trim()
        });
      }
    }
    nwExtraSenses.forEach(s => {
      if (s.checked !== false && String(s.meaning || '').trim()) {
        const targetWord = String(s.word || '').trim() || primaryWord;
        pushToGroup(targetWord, {
          pos: s.pos || 'n',
          ipa: (s.ipa || '').trim(),
          meaning: String(s.meaning || '').trim(),
          example: (s.example || '').trim(),
          exampleVi: (s.exampleVi || '').trim(),
          tip: (s.tip || '').trim()
        });
      }
    });

    const wordGroups = Array.from(groupedByWord.values());
    if (!wordGroups.length) {
      showToast('⚠️ Vui lòng nhập từ tiếng Anh, nghĩa tiếng Việt và chọn ít nhất 1 bảng để lưu!');
      return;
    }

    const sourceUnit = (document.getElementById('nw-source-unit')?.value || '').trim() || 'Tự thêm';
    const results = wordGroups.map((grp, idx) => upsertVocabWordWithSenses({
      word: grp.word,
      senses: grp.senses,
      sourceUnit,
      editId: idx === 0 ? (editIdRaw || null) : null
    }));
    const result = results[0];
    aiTipState.nw.reverseMode = false;
    aiTipState.nw.lastViMeaning = '';
    nwExtraSenses = [];
    renderNwExtraSensePanels();
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    ui.quizRound = null;
    ui.writeRound = null;
    ui.matchRound = null;
    form.reset();
    document.getElementById('add-word-modal')?.classList.add('hidden');
    document.getElementById('nw-dup-side-panel')?.classList.add('hidden');
    if (wordGroups.length > 1) {
      const xpGain = wordGroups.length * 10;
      awardXp(xpGain);
      saveState();
      const savedNames = wordGroups.map(g => `"${g.word}"`).join(', ');
      showToast(`✨ Đã lưu ${wordGroups.length} từ đồng nghĩa (${savedNames}) vào Lật thẻ! (+${xpGain} XP)`);
    } else if (result?.edited) {
      saveState();
      playSound('correct', state.soundEnabled);
      showToast(`✏️ Đã cập nhật "${wordGroups[0].word}" (${result.senseCount} nghĩa)!`);
    } else {
      awardXp(10);
      saveState();
      showToast(result?.merged
        ? `➕ Đã bổ sung nghĩa vào từ "${result.item.word}" (tổng ${result.senseCount} nghĩa · 1 STT)!`
        : `✨ Đã thêm "${wordGroups[0].word}" (${result?.senseCount || 1} nghĩa) vào Lật thẻ!`);
    }
    if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
    render();
    refreshMarginVocabCards(true);
    return;
  }
  if (form.id === 'pdf-capture-form') {
    e.preventDefault();
    const word = document.getElementById('cap-word').value.trim(),
          pos = document.getElementById('cap-pos')?.value || 'phr',
          ipa = (document.getElementById('cap-ipa')?.value || '').trim(),
          meaning = document.getElementById('cap-meaning').value.trim(),
          example = (document.getElementById('cap-example')?.value || '').trim(),
          exampleVi = (document.getElementById('cap-example-vi')?.value || '').trim(),
          tip = document.getElementById('cap-tip').value.trim();
    if (!word || !meaning) return;
    const meta = getBookPageMeta(ui.currentPage, CURRICULUM);
    const sourceLabel = (form.dataset.capSource || '').trim() || meta.unit?.code || `Tr. ${ui.currentPage}`;
    upsertVocabWordOrSense({ word, pos, ipa, meaning, example, exampleVi, tip, sourceUnit: sourceLabel });
    ui.quizRound = null;
    ui.writeRound = null;
    ui.matchRound = null;
    awardXp(10, form);
    saveState();
    if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
    form.reset();
    aiTipState.cap = { timer: null, seq: aiTipState.cap.seq + 1, manualMeaning: false, manualTip: false, manualIpa: false, manualExample: false, lastWord: '', loading: false };
    const capSt = document.getElementById('cap-tip-ai-status');
    if (capSt) capSt.textContent = '';
    renderPosChips('cap', [], '');
    setTipSubmitBusy('cap', false);
    renderNav();
    showToast(`⚡ Đã lưu "${word}" vào Lật thẻ!`);
    return;
  }
  if (form.id === 'add-error-form') {
    e.preventDefault();
    const unit = document.getElementById('err-unit').value.trim(), wrong = document.getElementById('err-wrong').value.trim(), correct = document.getElementById('err-correct').value.trim(), note = document.getElementById('err-note').value.trim();
    if (!unit || !wrong || !correct) return;
    state.errors.unshift({ id: `err-${Date.now()}`, unit, wrong, correct, note, resolved: false });
    saveState(); form.reset(); showToast('📝 Đã lưu vào Sổ lỗi!'); render();
  }
});

async function startRealAiSession(commId) {
  const lesson = ALL_COMM_LESSONS.find(x => x.id === commId);
  if (!lesson) return;
  const sess = getAiSession(commId);
  sess.evaluating = true;
  sess.errorMsg = '';
  render();
  try {
    const open = await startGeminiConversation(lesson);
    if (ui.aiSessions[commId] !== sess) return;
    sess.started = true;
    sess.turnIdx = 0;
    sess.finished = false;
    sess.sessionSummary = '';
    sess.messages = [{ role: 'ai', turn: 1, en: open.aiEn, vi: open.aiVi, hint: open.hint }];
    sess.evaluating = false;
    render();
    if (state.soundEnabled && open.aiEn) speakEnglish(open.aiEn, state.speechRate || ENGLISH_SPEECH_RATE);
  } catch (err) {
    if (ui.aiSessions[commId] !== sess) return;
    sess.evaluating = false;
    sess.errorMsg = err?.message || 'Không thể kết nối Gemini API.';
    playSound('wrong', state.soundEnabled);
    render();
  }
}

function startAiVoiceRecording(cid) {
  const sess = getAiSession(cid);
  if (sess.evaluating || sess.finished) return;
  sess.pendingVoice = null;
  sess.listening = true;
  sess.interimText = '';
  render();
  startVoiceCapture({
    lang: 'en-US',
    onInterim: txt => {
      if (ui.aiSessions[cid] !== sess) return;
      sess.interimText = txt;
      const box = document.getElementById('ai-coach-section');
      if (box) render();
    },
    onResult: (transcript, conf) => {
      if (ui.aiSessions[cid] !== sess) return;
      sess.listening = false;
      sess.interimText = '';
      // Wait for learner confirmation instead of auto-sending immediately!
      sess.pendingVoice = { text: transcript, confidence: conf };
      playSound('click', state.soundEnabled);
      render();
    },
    onError: msg => {
      if (ui.aiSessions[cid] !== sess) return;
      sess.listening = false;
      sess.interimText = '';
      showToast('⚠️ ' + msg);
      render();
    },
    onEnd: () => {
      if (ui.aiSessions[cid] !== sess) return;
      if (sess.listening) {
        sess.listening = false;
        sess.interimText = '';
        render();
      }
    }
  });
}

async function handleAiUserReply(commId, userText, confidence, viaMic) {
  const lesson = ALL_COMM_LESSONS.find(x => x.id === commId);
  if (!lesson) return;
  const sess = getAiSession(commId);
  if (sess.evaluating || sess.finished) return;

  sess.pendingVoice = null;
  sess.replyInFlight = userText;
  sess.evaluating = true;
  sess.errorMsg = '';
  const turnNumber = sess.turnIdx + 1;
  render();

  try {
    const res = await continueGeminiConversation({
      lesson,
      history: sess.messages,
      userText,
      confidence,
      viaMic,
      turnNumber,
      maxTurns: sess.maxTurns || 4
    });
    if (ui.aiSessions[commId] !== sess) return;

    const fb = {
      good: res.good || '',
      pronunciation: res.pronunciation || '',
      vocabulary: res.vocabulary || '',
      grammar: res.grammar || '',
      betterVersion: res.betterVersion || userText,
      scorePron: Number(res.scorePron) || 7,
      scoreVocab: Number(res.scoreVocab) || 7,
      scoreGrammar: Number(res.scoreGrammar) || 7
    };

    sess.messages.push({ role: 'user', text: userText, viaMic, feedback: fb });
    sess.draftText = '';
    sess.replyInFlight = '';
    sess.evaluating = false;

    const isDone = turnNumber >= (sess.maxTurns || 4);
    if (res.aiEn) {
      sess.messages.push({
        role: 'ai',
        turn: isDone ? null : turnNumber + 1,
        en: res.aiEn,
        vi: res.aiVi || '',
        hint: isDone ? '' : (res.hint || '')
      });
    }

    if (isDone) {
      sess.finished = true;
      sess.sessionSummary = res.sessionSummary || '';
      playSound('levelup', state.soundEnabled);
      launchConfetti();
      awardXp(30);
    } else {
      sess.turnIdx = turnNumber;
      playSound('correct', state.soundEnabled);
    }

    render();
    if (state.soundEnabled && res.aiEn) speakEnglish(res.aiEn, state.speechRate || ENGLISH_SPEECH_RATE);
    setTimeout(() => {
      const feed = document.getElementById('ai-chat-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    }, 60);
  } catch (err) {
    if (ui.aiSessions[commId] !== sess) return;
    sess.draftText = userText;
    sess.replyInFlight = '';
    sess.evaluating = false;
    sess.errorMsg = err?.message || 'Lỗi khi gọi Gemini API.';
    playSound('wrong', state.soundEnabled);
    render();
  }
}

document.addEventListener('keydown', e => {
  const mobileMore = document.getElementById('mobile-more-menu');
  if (e.key === 'Escape' && mobileMore?.open) {
    mobileMore.open = false;
    mobileMore.querySelector('summary').focus();
    return;
  }

  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

  if (e.key === 'Enter' && document.activeElement?.classList.contains('bk-field')) {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      gradeExercisePage(document.activeElement.dataset.bkUnit, Number(document.activeElement.dataset.bkPage), document.activeElement);
      return;
    }
    const fields = Array.from(document.querySelectorAll('.bk-field'));
    const idx = fields.indexOf(document.activeElement);
    if (idx >= 0 && idx + 1 < fields.length) fields[idx + 1].focus();
    return;
  }

  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !e.defaultPrevented && ui.tab === 'exercises' && ui.fcExerciseRound && !ui.fcExerciseRound.finished) {
    const q = ui.fcExerciseRound.questions[ui.fcExerciseRound.index];
    if (q && q.answered && !q.grading) {
      e.preventDefault();
      advanceVocabExercise();
      return;
    }
  }

  if (isTyping) return;

  if (ui.tab === 'exercises' && ui.fcExerciseRound && !ui.fcExerciseRound.finished) {
    const q = ui.fcExerciseRound.questions[ui.fcExerciseRound.index];
    if (!q) return;
    if (!q.answered && q.type === 'scramble' && e.key === 'Enter') { e.preventDefault(); submitVocabExerciseScramble(); return; }
    if (!q.answered && q.type !== 'fill' && q.type !== 'scramble' && ['1', '2', '3', '4'].includes(e.key)) {
      e.preventDefault();
      answerVocabExerciseOption(Number(e.key) - 1);
      return;
    }
    if (q.answered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
      e.preventDefault();
      advanceVocabExercise();
      return;
    }
    if (e.key.toLowerCase() === 's') {
      clearFcExAutoTimer();
      const txt = q.answered && q.card?.example
        ? q.card.example
        : (q.type === 'exam' ? q.examItem?.prompt?.replace(/_{2,}/g, 'blank') : q.card?.word);
      if (txt) speakEnglish(txt, state.speechRate || ENGLISH_SPEECH_RATE);
      return;
    }
  }

  if (ui.tab === 'flashcards' && ui.fcView === 'cards') {
    const list = getFlashcardDeck();
    const card = list[ui.fcIndex];
    if (!card) return;
    if (e.code === 'Space' || e.key === 'ArrowDown') {
      e.preventDefault();
      ui.fcFlipped = !ui.fcFlipped;
      playSound('flip', state.soundEnabled);
      document.querySelector('#flashcard-flip-zone .flashcard-inner')?.classList.toggle('flipped', ui.fcFlipped);
      // v214: No passive prefetch on flashcard flip — read only when user clicks Listen
    } else if (e.key === 'ArrowUp' || e.key.toLowerCase() === 's') {
      e.preventDefault();
      const innerEl = document.querySelector('#flashcard-flip-zone .flashcard-inner');
      const isFlipped = innerEl ? innerEl.classList.contains('flipped') : Boolean(ui.fcFlipped);
      const playRate = state.speechRate || ENGLISH_SPEECH_RATE;
      if (isFlipped) {
        const exampleTxt = (card.example || '').trim();
        if (exampleTxt) {
          speakEnglish(exampleTxt, playRate);
        } else {
          speakEnglish(card.word, playRate, { ipa: card.ipa || '', pos: card.pos || '' });
        }
      } else {
        speakEnglish(card.word, playRate, { ipa: card.ipa || '', pos: card.pos || '' });
      }
    } else if (e.key === 'ArrowRight') {
      ui.fcIndex = (ui.fcIndex + 1) % list.length;
      ui.fcFlipped = false;
      updateFlashcardInPlace('next');
    } else if (e.key === 'ArrowLeft') {
      ui.fcIndex = (ui.fcIndex - 1 + list.length) % list.length;
      ui.fcFlipped = false;
      updateFlashcardInPlace('prev');
    }
  }
});

// Web Account Login / Register / Change Password Form Submit
document.addEventListener('submit', async e => {
  if (e.target.id === 'account-login-form') {
    e.preventDefault();
    if (authModalBusy) return;
    const username = document.getElementById('auth-login-username')?.value?.trim() || '';
    const password = document.getElementById('auth-login-password')?.value || '';
    const uCheck = validateUsername(username);
    if (!uCheck.ok) {
      authModalError = uCheck.error;
      renderAccountAuthModal({ prefillUsername: username });
      return;
    }
    const pCheck = validatePassword(password);
    if (!pCheck.ok) {
      authModalError = pCheck.error;
      renderAccountAuthModal({ prefillUsername: username });
      return;
    }

    authModalError = '';
    authModalBusy = true;
    const submitBtn = document.getElementById('auth-login-submit');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '⏳ Đang kiểm tra...'; }

    try {
      const session = await loginWebAccount({ username: uCheck.username, password: pCheck.password });
      authModalBusy = false;
      playSound('levelup', state.soundEnabled);
      await activateAccountSession(session, { isNewRegistration: false });
    } catch (err) {
      authModalBusy = false;
      authModalError = err?.message || 'Đăng nhập thất bại. Vui lòng thử lại.';
      renderAccountAuthModal({ prefillUsername: username });
    }
    return;
  }

  if (e.target.id === 'account-register-form') {
    e.preventDefault();
    if (authModalBusy) return;
    const username = document.getElementById('auth-reg-username')?.value?.trim() || '';
    const displayName = document.getElementById('auth-reg-name')?.value?.trim() || '';
    const password = document.getElementById('auth-reg-password')?.value || '';
    const password2 = document.getElementById('auth-reg-password2')?.value || '';

    const uCheck = validateUsername(username);
    if (!uCheck.ok) {
      authModalError = uCheck.error;
      renderAccountAuthModal();
      const uEl = document.getElementById('auth-reg-username');
      if (uEl) uEl.value = username;
      return;
    }
    const pCheck = validatePassword(password);
    if (!pCheck.ok) {
      authModalError = pCheck.error;
      renderAccountAuthModal();
      const uEl = document.getElementById('auth-reg-username');
      if (uEl) uEl.value = username;
      return;
    }
    if (password !== password2) {
      authModalError = 'Mật khẩu nhập lại không khớp. Vui lòng kiểm tra lại!';
      renderAccountAuthModal();
      const uEl = document.getElementById('auth-reg-username');
      if (uEl) uEl.value = username;
      return;
    }

    authModalError = '';
    authModalBusy = true;
    const submitBtn = document.getElementById('auth-register-submit');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '⏳ Đang tạo tài khoản...'; }

    try {
      // Preserve existing device guest progress if this device has progress without an account yet!
      const guestHasProgress = !activeAccount && hasMeaningfulProgress(state);
      const initialProgress = guestHasProgress
        ? structuredClone(state)
        : createDefaultState();
      if (!initialProgress.userName && displayName) {
        initialProgress.userName = displayName;
      }

      const session = await registerWebAccount({
        username: uCheck.username,
        password: pCheck.password,
        displayName: displayName || initialProgress.userName || uCheck.username,
        initialProgress
      });

      // Clear guest slot once transferred so future new accounts on this device won't inherit this user's progress
      if (guestHasProgress) {
        clearGuestLocalProgress();
      }

      authModalBusy = false;
      playSound('levelup', state.soundEnabled);
      launchConfetti();
      await activateAccountSession(session, {
        isNewRegistration: true,
        preservedGuestProgress: guestHasProgress
      });
    } catch (err) {
      authModalBusy = false;
      authModalError = err?.message || 'Không thể tạo tài khoản. Vui lòng thử lại.';
      renderAccountAuthModal();
      const uEl = document.getElementById('auth-reg-username');
      if (uEl) uEl.value = username;
    }
    return;
  }

  if (e.target.id === 'account-change-pass-form') {
    e.preventDefault();
    const currentPassword = document.getElementById('auth-cur-pass')?.value || '';
    const newPassword = document.getElementById('auth-new-pass')?.value || '';
    authModalError = '';
    try {
      await changeWebAccountPassword({ currentPassword, newPassword });
      playSound('correct', state.soundEnabled);
      showToast('🔐 Đã đổi mật khẩu tài khoản thành công!');
      renderAccountAuthModal();
    } catch (err) {
      authModalError = err?.message || 'Không thể đổi mật khẩu.';
      renderAccountAuthModal();
    }
  }
});

// Sync live across multiple open browser tabs of the same account so one tab never overwrites another
window.addEventListener('storage', e => {
  if (!activeAccount || !e.key || !e.newValue) return;
  const expectedKey = `hino_web_progress_v1_${normalizeUsername(activeAccount.username)}`;
  if (e.key !== expectedKey) return;
  try {
    const incoming = JSON.parse(e.newValue);
    const inTs = Date.parse(incoming?.savedAt || 0) || 0;
    const curTs = Date.parse(state?.savedAt || 0) || 0;
    if (inTs > curTs) {
      isHydratingAccount = true;
      state = normalizeLoadedState(incoming);
      isHydratingAccount = false;
      lastCommittedAt = state.savedAt || lastCommittedAt;
      updateAccountHeaderUi();
      render();
    }
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
});

for (const eventName of ['click', 'input', 'change', 'submit', 'selectionchange', 'scroll']) {
  document.addEventListener(eventName, queueStudySessionSave, { capture: true, passive: true });
}
document.addEventListener('focusin', event => {
  const focus = describeStudyFocus(event.target);
  if (!activeAccount || !focus || studyRestoreInProgress) return;
  lastStudyFocus = focus;
  queueStudySessionSave();
});
function flushPendingCloudBeforeLeave() {
  flushStudySession();
  if (activeAccount?.mode === 'cloud' && hasUnsavedChanges) {
    commitActiveAccountNow({ silent: true }).catch(() => {});
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    stopSpeaking();
    flushPendingCloudBeforeLeave();
  } else if (document.visibilityState === 'visible') {
    triggerAccountCloudPull(false);
  }
});
window.addEventListener('pagehide', () => {
  stopSpeaking();
  flushPendingCloudBeforeLeave();
});

// Warn before closing/reloading tab only if Cloud Sync has pending unsynced changes
window.addEventListener('beforeunload', e => {
  if (activeAccount) {
    flushStudySession();
    if (activeAccount.mode === 'cloud' && hasUncommittedProgressEdits) {
      e.preventDefault();
      e.returnValue = '';
    }
  }
});

function isPageReloadNavigation() {
  try {
    const navEntry = performance.getEntriesByType?.('navigation')?.[0];
    if (navEntry && navEntry.type) return navEntry.type === 'reload';
    if (performance.navigation) return performance.navigation.type === 1;
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  return false;
}


// v169: Dedicated in-app URL route for Bài tập (#bai-tap / #exercises / ?tab=exercises)
function applyExerciseRouteFromUrl({ shouldRender = false } = {}) {
  try {
    const rawHash = String(window.location.hash || '').replace(/^#/, '').trim();
    const [hashPath, hashQuery] = rawHash.split('?');
    const normHash = hashPath.toLowerCase();
    const searchParams = new URLSearchParams(window.location.search || '');
    const hashParams = new URLSearchParams(hashQuery || '');
    const isExRoute = normHash === 'bai-tap' || normHash === 'exercises' || searchParams.get('tab') === 'exercises';
    if (!isExRoute) return false;
    const reqMode = (hashParams.get('mode') || searchParams.get('mode') || '').trim();
    const validModes = ['mix', 'essay', 'mastered_review', 'ai_exam', 'smart_5m', 'dictation', 'shadowing', 'mini_b1'];
    ui.tab = 'exercises';
    if (validModes.includes(reqMode)) {
      ui.fcExerciseMode = reqMode;
      ui.fcExerciseRound = null;
    }
    if (shouldRender) render({ scrollToTop: true });
    return true;
  } catch (_) {
    return false;
  }
}

function syncExerciseRouteHash() {
  try {
    if (!window.history || typeof window.history.replaceState !== 'function') return;
    const curHash = String(window.location.hash || '').replace(/^#/, '').toLowerCase();
    if (ui.tab === 'exercises') {
      const target = '#bai-tap';
      if (window.location.hash !== target) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${target}`);
      }
    } else if (curHash === 'bai-tap' || curHash === 'exercises' || curHash.startsWith('bai-tap?') || curHash.startsWith('exercises?')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

async function init() {
  window.__hinoAppReady = true;
  applyExerciseRouteFromUrl({ shouldRender: false });
  updateAccountHeaderUi();
  if (window.__hinoPendingAuthOpen) {
    window.__hinoPendingAuthOpen = false;
    openAccountAuthModal();
  }
  try {
    ui.pdfMeta = await Promise.race([
      getPdfMeta(),
      new Promise(resolve => setTimeout(() => resolve(null), 1500))
    ]);
  } catch (_) {
    ui.pdfMeta = null;
  }
  startAutoSaveLoop();
  startHeroCapyRotation();
  const isReloadNav = isPageReloadNavigation();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const checkpointAtStartup = (isReloadNav && activeAccount) ? restoreAccountStudySession() : null;
  if (checkpointAtStartup) {
    renderAccountStudySession(checkpointAtStartup);
  } else {
    if (!isReloadNav || !activeAccount) ui.tab = 'path';
    render();
    if (!isReloadNav || !activeAccount) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    }
  }
  mountLivingWorld({
    isSoundEnabled: () => state.soundEnabled,
    getBackupSnapshot: () => ({
      signedIn: !!activeAccount,
      username: activeAccount?.username || '',
      displayName: activeAccount?.displayName || activeAccount?.username || '',
      mode: activeAccount?.mode || 'local',
      daysDone: (state.completedDays || []).length,
      xp: state.xp || 0,
      lastSavedAt: lastCommittedAt || state.savedAt || null,
      hasUnsaved: hasUnsavedChanges
    }),
    onQuickBackup: async () => {
      if (activeAccount) {
        const ok = await commitActiveAccountNow({ silent: true });
        return {
          ok,
          signedIn: true,
          username: activeAccount.username,
          displayName: activeAccount.displayName || activeAccount.username,
          mode: activeAccount.mode,
          daysDone: (state.completedDays || []).length,
          xp: state.xp || 0,
          savedAt: lastCommittedAt || new Date().toISOString()
        };
      }
      saveState();
      return {
        ok: true,
        signedIn: false,
        username: '',
        displayName: state.userName || '',
        mode: 'guest',
        daysDone: (state.completedDays || []).length,
        xp: state.xp || 0,
        savedAt: state.savedAt || new Date().toISOString()
      };
    }
  });
  initMarginVocabRail({
    getVocabPool: () => getPracticePool(),
    getActiveTab: () => ui.tab,
    getSpeechRate: () => state.speechRate || ENGLISH_SPEECH_RATE,
    isSoundEnabled: () => state.soundEnabled
  });

  // Sync latest cloud snapshot for active account (awaits Firebase authStateReady cleanly)
  if (activeAccount) {
    const sessionAtStartup = activeAccount;
    const revisionAtStartup = accountChangeRevision;
    const saved = await loadAccountProgress(sessionAtStartup);
    const loadSt = getLastCloudLoadStatus();
    if (activeAccount !== sessionAtStartup) return;
    if (sessionAtStartup.mode === 'cloud' && !loadSt.ok) {
      lastCloudSyncOk = false;
      lastCloudSyncError = loadSt.error || 'Chưa kết nối được Cloud.';
      updateAccountHeaderUi();
      showToast(`⚠️ Chưa đồng bộ Cloud: ${lastCloudSyncError}`);
    } else if (saved) {
      // v144 Fix BUG C: Even if user interacted during startup (revision changed), MERGE cloud data instead of dropping it!
      const mergedStartup = revisionAtStartup === accountChangeRevision
        ? saved
        : mergeProgressSnapshots(state, saved);
      const incomingTs = Date.parse(mergedStartup.savedAt || 0) || 0;
      const currentTs = Date.parse(state.savedAt || 0) || 0;
      const stripStartupTs = (o) => {
        try {
          const c = { ...o };
          delete c.savedAt; delete c.updatedAt; delete c.lastSyncedAt;
          return JSON.stringify(c);
        } catch (_) { return ''; }
      };
      const normalizedMerged = normalizeLoadedState(mergedStartup);
      const contentDiff = stripStartupTs(normalizedMerged) !== stripStartupTs(state);
      if (incomingTs > currentTs || !state.savedAt || contentDiff) {
        isHydratingAccount = true;
        state = normalizedMerged;
        isHydratingAccount = false;
        applyStateAiConfigToLocal(state);
        lastCommittedAt = state.savedAt || null;
        hasUnsavedChanges = revisionAtStartup !== accountChangeRevision;
        document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
        updateAccountHeaderUi();
        if (isReloadNav && !checkpointAtStartup) renderAccountStudySession(restoreAccountStudySession());
        else render();
        refreshMarginVocabCards(true);
        if (hasUnsavedChanges) scheduleCloudSync(800);
      } else {
        applyStateAiConfigToLocal(state);
      }
    } else if (!saved && loadSt.source === 'empty') {
      await commitActiveAccountNow({ silent: true });
    }
  }

  detectDeviceIp();
}

init();

// Nút loa nhỏ ở ô từ tiếng Anh (modal Thêm từ vựng mới)
document.addEventListener('click', (e) => {
  const btn = e.target.closest?.('#nw-speak-btn');
  if (!btn) return;
  const w = document.getElementById('nw-word')?.value.trim();
  if (w) speakEnglish(w, state.speechRate || ENGLISH_SPEECH_RATE);
});

// v53: Close floating 14-rank popover on outside click + smooth 3D Hero mouse parallax
document.addEventListener('click', (ev) => {
  if (!ui.honorRoadmapOpen) return;
  const t = ev.target;
  if (t.closest('#honor-roadmap-panel') || t.closest('#toggle-honor-roadmap-btn')) return;
  ui.honorRoadmapOpen = false;
  const panel = document.getElementById('honor-roadmap-panel');
  const btn = document.getElementById('toggle-honor-roadmap-btn');
  if (panel) { panel.hidden = true; panel.classList.remove('is-open'); }
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    btn.classList.remove('is-open');
    const lbl = btn.querySelector('span');
    if (lbl) lbl.textContent = '14 mốc ▾';
  }
});

document.addEventListener('pointermove', (ev) => {
  if (ev.pointerType !== 'mouse') return;
  const hero = document.getElementById('bright-hero-stage');
  if (!hero) return;
  const rect = hero.getBoundingClientRect();
  if (ev.clientX < rect.left || ev.clientX > rect.right || ev.clientY < rect.top || ev.clientY > rect.bottom) return;
  const x = (ev.clientX - rect.left) / rect.width - 0.5;
  const y = (ev.clientY - rect.top) / rect.height - 0.5;
  const bg = document.getElementById('hero-bg-parallax');
  const capy = document.getElementById('hero-capy-parallax');
  if (bg) bg.style.transform = `translate3d(${x * -14}px, ${y * -10}px, 0) scale(1.03)`;
  if (capy) capy.style.transform = capy.classList.contains('is-user-avatar-mode') ? 'none' : `translate3d(${x * 10}px, ${y * 7}px, 0)`;
}, { passive: true });

// v157: Custom User Avatar Upload (HD center-crop up to 640x640 crisp WebP/JPEG, Cloud-sync safe)
function renderCrispSquareAvatar(img, targetSize) {
  const minSide = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
  const sx = ((img.naturalWidth || img.width) - minSide) / 2;
  const sy = ((img.naturalHeight || img.height) - minSide) / 2;
  const finalSize = Math.max(64, Math.min(targetSize, minSide));

  // Progressive 2-step downscale when source is >2x larger than target for noticeably sharper edges
  let sourceCanvas = null;
  let curSize = minSide;
  if (minSide > finalSize * 2) {
    const midSize = Math.min(minSide, finalSize * 2);
    sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = midSize;
    sourceCanvas.height = midSize;
    const midCtx = sourceCanvas.getContext('2d');
    midCtx.imageSmoothingEnabled = true;
    midCtx.imageSmoothingQuality = 'high';
    midCtx.drawImage(img, sx, sy, minSide, minSide, 0, 0, midSize, midSize);
    curSize = midSize;
  }

  const canvas = document.createElement('canvas');
  canvas.width = finalSize;
  canvas.height = finalSize;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (sourceCanvas) {
    ctx.drawImage(sourceCanvas, 0, 0, curSize, curSize, 0, 0, finalSize, finalSize);
  } else {
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, finalSize, finalSize);
  }
  return canvas;
}

function encodeAvatarCanvasFitCloud(img) {
  const MAX_LEN = 175000; // safely below Firestore 180k guard
  const attempts = [
    { size: 1024, mime: 'image/webp', q: 0.94 },
    { size: 800, mime: 'image/webp', q: 0.92 },
    { size: 640, mime: 'image/webp', q: 0.92 },
    { size: 640, mime: 'image/jpeg', q: 0.92 },
    { size: 512, mime: 'image/jpeg', q: 0.88 }
  ];
  let best = '';
  let cachedSize = 0;
  let canvas = null;
  for (const a of attempts) {
    if (a.size !== cachedSize) {
      canvas = renderCrispSquareAvatar(img, a.size);
      cachedSize = a.size;
    }
    try {
      const url = canvas.toDataURL(a.mime, a.q);
      if (a.mime === 'image/webp' && !url.startsWith('data:image/webp')) continue;
      best = url;
      if (url.length <= MAX_LEN) return { dataUrl: url, size: canvas.width };
    } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
  }
  return { dataUrl: best, size: cachedSize || 512 };
}

function processUserAvatarFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    if (typeof showToast === 'function') showToast('Vui lòng chọn file ảnh (JPG, PNG, WebP).');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const { dataUrl, size } = encodeAvatarCanvasFitCloud(img);
      if (!dataUrl) {
        if (typeof showToast === 'function') showToast('Không thể xử lý ảnh này, sếp thử ảnh khác nhé.');
        return;
      }
      state.userAvatar = dataUrl;
      saveHdAvatarBlob(file).then(() => {
        const displaySrc = getDisplayUserAvatarSrc() || dataUrl;
        if (typeof saveState === 'function') saveState();
        updateAccountHeaderUi();
        renderAccountAuthModal();
        if (typeof applyHeroCapySrc === 'function') applyHeroCapySrc(displaySrc);
        else if (typeof syncHeaderLogoCapy === 'function') syncHeaderLogoCapy(displaySrc);
        const srcW = img.naturalWidth || img.width; const srcH = img.naturalHeight || img.height;
        const lowSrcWarn = Math.min(srcW, srcH) < 300 ? ' ⚠️ File ảnh gốc trên máy chỉ ' + srcW + '×' + srcH + 'px nên bị mờ — sếp chọn file ảnh gốc nét hơn nhé!' : '';
        if (typeof showToast === 'function') showToast(`✅ Đã lưu ảnh đại diện GỐC 100% không nén (${srcW}×${srcH}px)!${lowSrcWarn}`);
      });
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

document.addEventListener('click', (ev) => {
  const t = ev.target;
  if (t.closest('#account-avatar-upload-btn') || (t.closest('#account-avatar-trigger') && t.id !== 'account-avatar-file-input')) {
    const inp = document.getElementById('account-avatar-file-input');
    if (inp) inp.click();
    return;
  }
  if (t.closest('#account-avatar-remove-btn')) {
    state.userAvatar = '';
    saveHdAvatarBlob(null);
    if (typeof saveState === 'function') saveState();
    updateAccountHeaderUi();
    renderAccountAuthModal();
    if (typeof showToast === 'function') showToast('Đã gỡ ảnh đại diện.');
  }
});

document.addEventListener('change', (ev) => {
  if (ev.target && ev.target.id === 'account-avatar-file-input') {
    const file = ev.target.files && ev.target.files[0];
    if (file) processUserAvatarFile(file);
    ev.target.value = '';
  }
});

// v57: Close floating 20-badge vault popover via close button or outside click
document.addEventListener('click', (ev) => {
  const t = ev.target;
  if (t.closest('#close-badge-vault-btn')) {
    ui.homeStickersOpen = false;
    const dr = document.getElementById('badge-vault-drawer');
    const btn = document.getElementById('toggle-badge-vault-btn');
    if (dr) { dr.hidden = true; dr.classList.remove('is-open'); }
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      const lbl = btn.querySelector('span');
      if (lbl) lbl.textContent = `${COLLECTIBLE_STICKERS.length} huy hiệu ▾`;
    }
    return;
  }
  if (!ui.homeStickersOpen) return;
  if (t.closest('#badge-vault-drawer') || t.closest('#toggle-badge-vault-btn')) return;
  ui.homeStickersOpen = false;
  const dr = document.getElementById('badge-vault-drawer');
  const btn = document.getElementById('toggle-badge-vault-btn');
  if (dr) { dr.hidden = true; dr.classList.remove('is-open'); }
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    const lbl = btn.querySelector('span');
    if (lbl) lbl.textContent = `${COLLECTIBLE_STICKERS.length} huy hiệu ▾`;
  }
});

// v59: Delegated quick-jump handler for 3-Zone Beacon Deck (C1-C13)
document.addEventListener('click', (ev) => {
  const btn = ev.target?.closest?.('[data-jump-chapter]');
  if (!btn) return;
  const ch = Number(btn.dataset.jumpChapter);
  if (!Number.isFinite(ch)) return;
  const chip = document.getElementById('hino-rm-live-chip');
  if (chip && btn.title) chip.textContent = '● ' + btn.title;
  const openAndScroll = () => {
    const target = document.querySelector(`.home-chapter[data-path-chapter="${ch}"]`);
    if (!target) return false;
    target.open = true;
    if (typeof ui === 'object' && ui?.pathChapterOpen) ui.pathChapterOpen.set(ch, true);
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('is-jump-flash');
    setTimeout(() => target.classList.remove('is-jump-flash'), 1200);
    return true;
  };
  if (!openAndScroll() && typeof ui === 'object' && ui.pathFilter !== 'all') {
    ui.pathFilter = 'all';
    if (ui?.pathChapterOpen) ui.pathChapterOpen.set(ch, true);
    if (typeof render === 'function') render();
    setTimeout(openAndScroll, 80);
  }
});

// === v63 STREAK & TTS PREFETCH START ===
const STREAK_EVOLUTION_TIERS = [
  {
    id: 'spark', min: 0, name: 'Tia Lửa Ngủ', badge: '0 ngày',
    desc: 'Học 1 bài bất kỳ hôm nay để thắp sáng ngọn lửa đầu tiên!',
    color: '#64748b', bg: 'rgba(148,163,184,0.14)', border: 'rgba(148,163,184,0.4)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 7c1.8 3.2 5.2 5.4 5.2 10.1a5.2 5.2 0 1 1-10.4 0C10.8 12.4 14.2 10.2 16 7Z" fill="url(#st0)" stroke="#64748b" stroke-width="1.4"/><circle cx="16" cy="18.2" r="2.1" fill="#e2e8f0"/><defs><linearGradient id="st0" x1="16" y1="7" x2="16" y2="23" gradientUnits="userSpaceOnUse"><stop stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs></svg>`
  },
  {
    id: 'ember', min: 1, name: 'Ngọn Lửa Khởi Đầu', badge: '1–2 ngày',
    desc: 'Ngọn lửa cam ấm áp đã bùng lên — giữ nhịp 3 ngày để tiến hóa!',
    color: '#ea580c', bg: 'rgba(251,146,60,0.16)', border: 'rgba(249,115,22,0.45)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M16.5 4.5c.6 4.4 6.5 7 6.5 13.3a7 7 0 1 1-14 0c0-3.4 1.8-6 3.5-8 .2 2.2 1.2 3.3 2.1 3.5-.8-3 .2-6.5 1.9-8.8Z" fill="url(#st1a)" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/><path d="M16.2 14.2c1.8 2 3.1 3.7 3.1 5.8a3.3 3.3 0 1 1-6.6 0c0-2.1 1.6-3.9 3.5-5.8Z" fill="url(#st1b)"/><defs><linearGradient id="st1a" x1="16" y1="4.5" x2="16" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="0.45" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient><linearGradient id="st1b" x1="16" y1="14" x2="16" y2="23.5" gradientUnits="userSpaceOnUse"><stop stop-color="#fef9c3"/><stop offset="1" stop-color="#facc15"/></linearGradient></defs></svg>`
  },
  {
    id: 'golden', min: 3, name: 'Lửa Nhịp Vàng', badge: '3–6 ngày',
    desc: 'Ngọn lửa song sinh rực rỡ — nhịp học 2 sách + 1 giao tiếp vào guồng!',
    color: '#d97706', bg: 'rgba(250,204,21,0.18)', border: 'rgba(245,158,11,0.52)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 3.2c2.2 3.8 7.5 6.8 7.5 13.4a7.5 7.5 0 1 1-15 0c0-4 2.4-7 4.4-9.3-.1 2.2 1 3.7 1.8 4-.7-3.4-.3-6.1 1.3-8.1Z" fill="url(#st2a)" stroke="#b45309" stroke-width="1.3"/><path d="M16 12.2c2.4 2.4 4.1 4.6 4.1 7.2a4.1 4.1 0 1 1-8.2 0c0-2.6 1.8-4.8 4.1-7.2Z" fill="url(#st2b)"/><circle cx="7.5" cy="9.5" r="1.4" fill="#fbbf24"/><circle cx="24.5" cy="7.8" r="1.2" fill="#f59e0b"/><defs><linearGradient id="st2a" x1="16" y1="3" x2="16" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="#fef08a"/><stop offset="0.45" stop-color="#f59e0b"/><stop offset="1" stop-color="#ea580c"/></linearGradient><linearGradient id="st2b" x1="16" y1="12" x2="16" y2="23.5" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#fde047"/></linearGradient></defs></svg>`
  },
  {
    id: 'plasma', min: 7, name: 'Lửa Xanh Phản Xạ', badge: '7–13 ngày',
    desc: '1 tuần liên tiếp! Ngọn lửa Plasma xanh lam sắc bén & cực bền.',
    color: '#0284c7', bg: 'rgba(56,189,248,0.18)', border: 'rgba(14,165,233,0.55)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 2.5 20.6 11l3.6-2.4c.5 4.2 1 6.7 1 8.8a9.2 9.2 0 1 1-18.4 0c0-2.6.8-5.8 2.2-8.8l3.1 2.4L16 2.5Z" fill="url(#st3a)" stroke="#0369a1" stroke-width="1.25" stroke-linejoin="round"/><path d="M16 11.5c2.6 2.6 4.4 5 4.4 7.7a4.4 4.4 0 1 1-8.8 0c0-2.7 1.9-5.1 4.4-7.7Z" fill="url(#st3b)"/><defs><linearGradient id="st3a" x1="16" y1="2.5" x2="16" y2="26.5" gradientUnits="userSpaceOnUse"><stop stop-color="#bae6fd"/><stop offset="0.45" stop-color="#0ea5e9"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient><linearGradient id="st3b" x1="16" y1="11.5" x2="16" y2="23.5" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#7dd3fc"/></linearGradient></defs></svg>`
  },
  {
    id: 'dragon', min: 14, name: 'Hỏa Long Tím', badge: '14–29 ngày',
    desc: '2 tuần bất bại! Ngọn lửa tím hoàng gia có sừng năng lượng.',
    color: '#7c3aed', bg: 'rgba(168,85,247,0.18)', border: 'rgba(147,51,234,0.52)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 2.5c2.2 3.2 3.8 5.2 4.3 7.8 2-1.2 3.4-2.8 4-4.8 1.5 3.6 2 6.8 1.4 10.6-.7 4.7-4.5 8.9-9.7 8.9s-9-4.2-9.7-8.9c-.6-3.8-.1-7 1.4-10.6.6 2 2 3.6 4 4.8.5-2.6 2.1-4.6 4.3-7.8Z" fill="url(#st4a)" stroke="#5b21b6" stroke-width="1.25" stroke-linejoin="round"/><path d="M16 12.2c2.5 2.4 4 4.7 4 7.3a4 4 0 1 1-8 0c0-2.6 1.5-4.9 4-7.3Z" fill="url(#st4b)"/><defs><linearGradient id="st4a" x1="16" y1="2.5" x2="16" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="#f472b6"/><stop offset="0.5" stop-color="#9333ea"/><stop offset="1" stop-color="#4338ca"/></linearGradient><linearGradient id="st4b" x1="16" y1="12" x2="16" y2="23.5" gradientUnits="userSpaceOnUse"><stop stop-color="#fef08a"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs></svg>`
  },
  {
    id: 'phoenix', min: 30, name: 'Lửa Phượng Hoàng', badge: '30–59 ngày',
    desc: 'Tròn 1 tháng kỷ luật thép! Đôi cánh lửa đỏ vàng rực cháy.',
    color: '#dc2626', bg: 'rgba(239,68,68,0.16)', border: 'rgba(239,68,68,0.52)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 2.2c2.5 3.6 4 6.6 4.1 9.4 2.7-1.7 5.2-4 6.4-6.7.9 4.7-.4 9.5-3.3 13.1-1.9 2.4-4.2 4.3-7.2 4.8-3-.5-5.3-2.4-7.2-4.8C5.9 14.4 4.6 9.6 5.5 4.9c1.2 2.7 3.7 5 6.4 6.7.1-2.8 1.6-5.8 4.1-9.4Z" fill="url(#st5a)" stroke="#991b1b" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 11.4c2.2 2.4 3.6 4.6 3.6 7a3.6 3.6 0 1 1-7.2 0c0-2.4 1.4-4.6 3.6-7Z" fill="url(#st5b)"/><circle cx="16" cy="26.8" r="1.8" fill="#fbbf24"/><defs><linearGradient id="st5a" x1="16" y1="2.2" x2="16" y2="23" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="0.45" stop-color="#ef4444"/><stop offset="1" stop-color="#991b1b"/></linearGradient><linearGradient id="st5b" x1="16" y1="11.4" x2="16" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs></svg>`
  },
  {
    id: 'solar', min: 60, name: 'Thái Dương Bạch Kim', badge: '60–120 ngày',
    desc: '2 tháng không nghỉ! Hào quang mặt trời kim cương chói lọi.',
    color: '#b45309', bg: 'rgba(250,204,21,0.22)', border: 'rgba(234,179,8,0.65)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="17" r="10.2" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="2.5 2.5" opacity=".85"/><path d="M16 2.8 20.5 10l5.3-1.4-2.2 6.8a8.2 8.2 0 1 1-15.2 0L6.2 8.6 11.5 10 16 2.8Z" fill="url(#st6a)" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 10.6 19.6 17 16 22.8 12.4 17 16 10.6Z" fill="#ffffff"/><defs><linearGradient id="st6a" x1="16" y1="2.8" x2="16" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="0.4" stop-color="#fde047"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient></defs></svg>`
  },
  {
    id: 'immortal', min: 121, name: 'Ngọn Lửa Bất Diệt V1', badge: '121+ ngày',
    desc: 'Chinh phục trọn lộ trình 121 ngày Destination B1 · IELTS 5.0!',
    color: '#0f172a', bg: 'linear-gradient(135deg, rgba(34,211,238,0.2), rgba(168,85,247,0.22), rgba(251,191,36,0.22))', border: 'rgba(168,85,247,0.65)',
    svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M10.5 5.5 13 8.5 16 3l3 5.5 2.5-3 1.2 4.5H9.3l1.2-4.5Z" fill="#facc15" stroke="#a16207" stroke-width="1"/><path d="M16 9.5c3.8 3.2 8.2 6.6 8.2 11.8a8.2 8.2 0 1 1-16.4 0c0-5.2 4.4-8.6 8.2-11.8Z" fill="url(#st7a)" stroke="#4c1d95" stroke-width="1.2"/><path d="M16 14.5 19.2 20 16 25 12.8 20 16 14.5Z" fill="#ffffff"/><defs><linearGradient id="st7a" x1="8" y1="10" x2="24" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#22d3ee"/><stop offset="0.5" stop-color="#a855f7"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs></svg>`
  }
];

function getStreakTier(days) {
  const n = Math.max(0, Number(days) || 0);
  let current = STREAK_EVOLUTION_TIERS[0];
  for (const t of STREAK_EVOLUTION_TIERS) {
    if (n >= t.min) current = t;
  }
  return current;
}

function renderStreakFlameSvg(tier, size = 20) {
  const s = Math.max(16, Math.round(size * 1.15));
  return `<span class="hino-streak-svg is-tier-${tier.id}" style="width:${s}px;height:${s}px;" aria-hidden="true"><img class="hino-streak-3d-img" src="assets/streaks/${tier.id}.webp?v=fix-218" alt="" loading="lazy" decoding="async" /></span>`;
}

function closeStreakEvolutionPopover() {
  const existing = document.getElementById('hino-streak-popover');
  if (existing) existing.remove();
}

function openStreakEvolutionPopover(anchorEl) {
  const existing = document.getElementById('hino-streak-popover');
  if (existing) {
    const sameAnchor = existing.dataset.anchorId && anchorEl && existing.dataset.anchorId === (anchorEl.id || anchorEl.className);
    existing.remove();
    if (sameAnchor) return;
  }

  const days = Math.max(0, Number(state.streak || 0));
  const best = Math.max(days, Number(state.bestStreak || days));
  const curIdx = STREAK_EVOLUTION_TIERS.reduce((acc, t, idx) => (days >= t.min ? idx : acc), 0);
  const curTier = STREAK_EVOLUTION_TIERS[curIdx];
  const nextTier = STREAK_EVOLUTION_TIERS[curIdx + 1] || null;
  const pctToNext = nextTier
    ? Math.max(6, Math.min(100, Math.round(((days - curTier.min) / Math.max(1, nextTier.min - curTier.min)) * 100)))
    : 100;

  const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const activeCount = Math.min(days, todayIdx + 1);
  const weekHtml = labels.map((lb, i) => {
    const isToday = i === todayIdx;
    const isDone = i <= todayIdx && i > todayIdx - activeCount;
    return `<div class="stp-day ${isDone ? 'is-done' : ''} ${isToday ? 'is-today' : ''}">
      <span class="stp-day-dot">${isDone ? renderStreakFlameSvg(curTier, 15) : '·'}</span>
      <span class="stp-day-lbl">${lb}</span>
    </div>`;
  }).join('');

  const tiersHtml = STREAK_EVOLUTION_TIERS.map((t, idx) => {
    const isCurrent = idx === curIdx;
    const isUnlocked = days >= t.min;
    return `
      <div class="stp-tier-card ${isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked'}">
        <div class="stp-tier-ico">${renderStreakFlameSvg(t, 30)}</div>
        <div class="stp-tier-info">
          <div class="stp-tier-name">${t.name}</div>
          <div class="stp-tier-req">${t.badge} · ${isCurrent ? 'Đang giữ' : isUnlocked ? 'Đã mở' : `Cần ${t.min} ngày`}</div>
        </div>
      </div>`;
  }).join('');

  const pop = document.createElement('div');
  pop.id = 'hino-streak-popover';
  pop.className = 'hino-streak-popover';
  pop.dataset.anchorId = anchorEl ? (anchorEl.id || anchorEl.className) : 'global';
  pop.innerHTML = `
    <div class="stp-head">
      <div class="stp-hero-ico">${renderStreakFlameSvg(curTier, 44)}</div>
      <div class="stp-hero-copy">
        <div class="stp-kicker">TIẾN HÓA CHUỖI STREAK · CẤP ${curIdx + 1}/8</div>
        <div class="stp-title">${curTier.name} <span>${days} ngày</span></div>
        <div class="stp-sub">${curTier.desc}</div>
      </div>
      <button type="button" class="stp-close" aria-label="Đóng">✕</button>
    </div>

    <div class="stp-progress-box">
      <div class="stp-prog-row">
        <span>${nextTier ? `Còn <strong>${Math.max(1, nextTier.min - days)} ngày</strong> lên <strong>${nextTier.name}</strong>` : '🏆 Bạn đã đạt dạng ngọn lửa tối thượng!'}</span>
        <span>Kỷ lục: <strong>${best} ngày</strong></span>
      </div>
      <div class="stp-prog-track"><div class="stp-prog-fill" style="width:${pctToNext}%"></div></div>
      <div class="stp-week-row">${weekHtml}</div>
    </div>

    <div class="stp-gallery-title">8 hình dạng lửa tiến hóa theo số ngày liên tiếp</div>
    <div class="stp-gallery-grid">${tiersHtml}</div>
  `;

  document.body.appendChild(pop);

  // Position smartly below anchor without overflowing viewport
  if (anchorEl && anchorEl.getBoundingClientRect) {
    const rect = anchorEl.getBoundingClientRect();
    const popW = Math.min(430, window.innerWidth - 20);
    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(10, Math.min(window.innerWidth - popW - 10, left));
    let top = rect.bottom + 10;
    const estH = pop.offsetHeight || 480;
    if (top + estH > window.innerHeight - 12 && rect.top > estH + 20) {
      top = rect.top - estH - 10;
    }
    pop.style.width = `${popW}px`;
    pop.style.left = `${left}px`;
    pop.style.top = `${Math.max(12, top)}px`;
  }

  pop.querySelector('.stp-close')?.addEventListener('click', closeStreakEvolutionPopover);
}

// Delegated click for opening/closing Streak Evolution Popover
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-streak-popover], #header-streak-pill, .streak-fire');
  if (trigger) {
    e.preventDefault();
    e.stopPropagation();
    playSound('click', state.soundEnabled);
    openStreakEvolutionPopover(trigger);
    return;
  }
  const pop = document.getElementById('hino-streak-popover');
  if (pop && !pop.contains(e.target)) {
    closeStreakEvolutionPopover();
  }
}, true);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeStreakEvolutionPopover();
});

// v209: Disabled aggressive pointerenter hover TTS prefetch to preserve Gemini API quota for 1-2h study sessions.

// v214: Disabled passive DOM TTS prefetch so AI TTS quota is ONLY consumed when user clicks Listen (or in listening-to-choose questions).
// === v63 STREAK & TTS PREFETCH END ===

// === v63 LIVE AI EXAM & ACCORDION START ===
const AI_EXAM_MAX_SECONDS = 120; // Strict mandatory 2-minute timer
const liveAiExamState = {
  loading: false,
  error: '',
  exam: null,
  currentIndex: 0,
  answers: {},      // qIdx -> optionIdx
  remainingSec: AI_EXAM_MAX_SECONDS,
  finished: false,
  timedOut: false,
  timerId: null
};

function stopLiveAiExamTimer() {
  if (liveAiExamState.timerId) {
    clearInterval(liveAiExamState.timerId);
    liveAiExamState.timerId = null;
  }
}

function formatCountdownMMSS(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function startLiveAiExamTimer() {
  // v79: Đã bỏ giới hạn 2 phút — chỉ đếm giờ làm bài tham khảo, không tự động nộp bài
  stopLiveAiExamTimer();
  liveAiExamState.elapsedSec = 0;
  liveAiExamState.timerId = setInterval(() => {
    if (!liveAiExamState.exam || liveAiExamState.finished || ui.fcExerciseMode !== 'ai_exam') {
      stopLiveAiExamTimer();
      return;
    }
    liveAiExamState.elapsedSec = (liveAiExamState.elapsedSec || 0) + 1;
    const badge = document.getElementById('ai-exam-live-timer');
    if (badge) {
      badge.textContent = `⏱️ ${formatCountdownMMSS(liveAiExamState.elapsedSec)}`;
    }
  }, 1000);
}

async function triggerLiveAiExamGeneration(deck = []) {
  if (liveAiExamState.loading) return;
  stopLiveAiExamTimer();
  liveAiExamState.loading = true;
  liveAiExamState.error = '';
  liveAiExamState.exam = null;
  liveAiExamState.answers = {};
  liveAiExamState.currentIndex = 0;
  liveAiExamState.remainingSec = AI_EXAM_MAX_SECONDS;
  liveAiExamState.finished = false;
  liveAiExamState.timedOut = false;
  render();

  try {
    const words = (deck || []).map(c => c?.word).filter(Boolean);
    const exam = await generateLiveIeltsToeicExam({ vocabWords: words, count: 5 });
    liveAiExamState.exam = exam;
    liveAiExamState.loading = false;
    liveAiExamState.remainingSec = AI_EXAM_MAX_SECONDS;
    startLiveAiExamTimer();
    render();
    // Auto-prefetch audio if question 1 has audioText
    if (exam.questions?.[0]?.audioText) {
      // v217: No passive AI TTS prefetch — audio loads on demand when listening
    }
  } catch (err) {
    liveAiExamState.loading = false;
    liveAiExamState.error = err?.message || 'Không thể kết nối Gemini AI lúc này. Sếp kiểm tra lại API Key nhé!';
    render();
  }
}


// v142: IELTS / TOEIC Live AI Exam — Dashed-underline non-basic words for 1-click Word Catch
const AI_EXAM_BASIC_WORDS = new Set([
  'the','and','for','are','but','not','you','all','can','had','her','was','one','our','out','day','get','has','him','his','how','man','new','now','old','see','two','way','who','boy','did','its','let','put','say','she','too','use',
  'that','with','have','this','will','your','from','they','know','want','been','good','much','some','time','very','when','come','here','just','like','long','make','many','more','only','over','such','take','than','them','well','were',
  'what','then','into','year','most','also','made','after','back','work','first','even','give','find','tell','most','very','down','call','last','need','feel','three','four','five','six','seven','eight','nine','ten',
  'about','which','their','there','could','other','would','these','those','where','being','every','under','never','again','still','while','should','might','shall','before','between','through','during','without','within',
  'today','tomorrow','yesterday','week','weeks','month','months','years','days','hours','hour','minute','minutes','morning','evening','night','next','soon','always','often','sometimes','usually',
  'people','person','woman','women','child','children','friend','friends','family','home','house','room','school','class','student','teacher','water','food','book','books','table','chair','door','window','city','country','world','place','life','hand','head','name','word','words','line','part','side','thing','things','number','money','price','shop','store','office','company','team','group','story','idea','problem','question','answer','help','start','stop','open','close','read','write','speak','talk','listen','look','watch','play','walk','move','live','stay','wait','keep','hold','bring','send','show','turn','seem','become','leave','begin','going','doing','making','taking','coming','getting','having','saying','working','using','looking','trying','asking','telling','giving','finding','knowing','thinking','wanting','needing','feeling','leaving','calling',
  'small','large','great','little','right','left','high','low','early','late','young','same','able','sure','true','false','easy','hard','free','full','best','better','worst','worse','less','least','both','each','either','neither','none','nothing','something','anything','everything','someone','anyone','everyone','nobody','myself','yourself','himself','herself','itself','ourselves','themselves','because','although','though','since','until','unless','whether','however'
]);

function renderAiExamCatchableText(rawText) {
  const str = String(rawText || '');
  if (!str) return '';
  // Match English words (including hyphenated words like eco-friendly) while leaving spaces, blanks (_____), and punctuation intact
  return str.replace(/[A-Za-z]+(?:-[A-Za-z]+)*/g, (token) => {
    const lower = token.toLowerCase();
    const isHyphenated = token.includes('-');
    if (!isHyphenated && (lower.length < 4 || AI_EXAM_BASIC_WORDS.has(lower))) {
      return escapeHtml(token);
    }
    if (isHyphenated && lower.split('-').every(part => part.length < 3 || AI_EXAM_BASIC_WORDS.has(part))) {
      return escapeHtml(token);
    }
    const cleanWord = escapeHtml(lower);
    return `<span class="ai-exam-catch-word" data-catch-exam-word="${cleanWord}" title="Bấm để bắt từ &quot;${cleanWord}&quot;">${escapeHtml(token)}</span>`;
  });
}

function renderLiveAiExamPanel(modeBar, deck) {
  if (liveAiExamState.loading) {
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="ai-exam-loading">
          <div class="ai-exam-spinner" aria-hidden="true"></div>
          <div class="ai-exam-loading-title">✨ Gemini AI đang ra đề thi IELTS / TOEIC trực tiếp...</div>
          <div class="ai-exam-loading-sub">Đề hoàn toàn mới theo xu hướng ra đề mới nhất · Làm bài thoải mái, không giới hạn thời gian.</div>
        </div>
      </section>`;
  }

  if (liveAiExamState.error || !liveAiExamState.exam) {
    const hasKey = !!getSavedGeminiKey();
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="ai-exam-intro">
          <div class="ai-exam-intro-badge">⚡ LIVE AI SIMULATOR · KHÔNG GIỚI HẠN GIỜ</div>
          <h3 class="ai-exam-intro-title">Thi thử nhanh IELTS / TOEIC do AI tạo trực tiếp</h3>
          <p class="ai-exam-intro-desc">Không dùng bộ đề form sẵn. Mỗi lần bấm bắt đầu, Gemini AI mới nhất sẽ tự biên soạn <strong>5 câu hỏi thực chiến</strong> (TOEIC Part 2/5/6 &amp; IELTS Reading MCQ / True-False-NG) theo xu hướng đề thi mới nhất, làm bài thoải mái không áp lực thời gian và tự bấm Nộp bài khi hoàn thành.</p>
          ${liveAiExamState.error ? `<div class="hino-ai-fallback-bar"><span>⚠️ ${escapeHtml(liveAiExamState.error)}</span><button type="button" class="hino-ai-reactivate-btn" id="ai-exam-retry-btn">🧠 Gọi lại não AI</button></div>` : ''}
          <div class="ai-exam-intro-actions">
            <button type="button" class="btn-3d btn-indigo" id="ai-exam-start-btn">🚀 Bắt đầu tạo đề AI</button>
            ${!hasKey ? `<button type="button" class="btn-3d btn-white btn-sm" id="ai-exam-open-key-btn">🔑 Nhập Gemini API Key</button>` : ''}
          </div>
        </div>
      </section>`;
  }

  const exam = liveAiExamState.exam;
  const qs = exam.questions;

  if (liveAiExamState.finished) {
    let correctCount = 0;
    qs.forEach((q, idx) => {
      if (Number(liveAiExamState.answers[idx]) === Number(q.answer)) correctCount++;
    });
    const usedSec = liveAiExamState.elapsedSec || 0;
    const pct = Math.round((correctCount / Math.max(1, qs.length)) * 100);
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="ai-exam-result-head">
          <div class="fc-ex-score-ring">${correctCount}<span>/${qs.length}</span></div>
          <div style="flex:1;min-width:0;">
            <div class="ai-exam-result-kicker">✅ Hoàn thành bài thi · Thời gian làm: ${formatCountdownMMSS(usedSec)}</div>
            <h3 style="margin:2px 0 4px;font-size:19px;">${pct >= 80 ? 'Xuất sắc! Chuẩn phong độ phòng thi!' : pct >= 50 ? 'Khá chắc tay! Xem kỹ bẫy phòng thi bên dưới nhé.' : 'Cần luyện thêm tốc độ & bẫy đề thi!'}</h3>
            <div style="font-size:12.5px;color:var(--text-secondary);">${escapeHtml(exam.examTitle)} · Tạo lúc ${escapeHtml(exam.generatedAt)}</div>
          </div>
          <button type="button" class="btn-3d btn-indigo btn-sm" id="ai-exam-start-btn">🔄 Tạo đề AI mới</button>
        </div>
        <div class="ai-exam-review-list">
          ${qs.map((q, idx) => {
            const picked = liveAiExamState.answers[idx];
            const isRight = Number(picked) === Number(q.answer);
            const letters = ['A', 'B', 'C', 'D'];
            return `
              <div class="ai-exam-rev-item ${isRight ? 'is-ok' : 'is-bad'}">
                <div class="ai-exam-rev-top">
                  <span class="ai-exam-fmt-pill">Câu ${idx + 1} · ${escapeHtml(q.format)}</span>
                  <strong>${isRight ? '✅ Đúng' : picked === undefined ? '⚪ Bỏ trống' : `❌ Chọn ${letters[picked]}`} · Đáp án: ${letters[q.answer]}</strong>
                </div>
                ${q.passage ? `<div class="ai-exam-rev-passage en-text">${renderAiExamCatchableText(q.passage)}</div>` : ''}
                ${q.audioText ? `<div class="ai-exam-rev-audio">🎧 <span class="en-text">"${escapeHtml(q.audioText)}"</span> <button type="button" class="icon-btn" data-speak="${escapeHtml(q.audioText)}" title="Nghe lại">🔊</button></div>` : ''}
                <div class="ai-exam-rev-prompt en-text">${renderAiExamCatchableText(q.prompt)}</div>
                <div class="ai-exam-rev-ans">Đáp án đúng: <strong class="en-text">${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong></div>
                ${q.explainVi ? `<div class="ai-exam-rev-exp">💡 <strong>Giải thích:</strong> ${escapeHtml(q.explainVi)}</div>` : ''}
                ${q.examTrapVi ? `<div class="ai-exam-rev-trap">⚠️ <strong>Bẫy đề thi:</strong> ${escapeHtml(q.examTrapVi)}</div>` : ''}
              </div>`;
          }).join('')}
        </div>
      </section>`;
  }

  const idx = Math.max(0, Math.min(qs.length - 1, liveAiExamState.currentIndex));
  const q = qs[idx];
  const picked = liveAiExamState.answers[idx];
  const answeredCount = Object.keys(liveAiExamState.answers).length;
  const letters = ['A', 'B', 'C', 'D'];
  const timerCls = '';

  return `
    <section class="card fc-ex-card stack-md">
      ${modeBar}
      <div class="ai-exam-hud">
        <div class="ai-exam-hud-left">
          <span class="ai-exam-fmt-pill">${escapeHtml(q.format)}</span>
          <span class="ai-exam-count">Câu <strong>${idx + 1}/${qs.length}</strong> · Đã chọn ${answeredCount}/${qs.length}</span>
        </div>
        <div class="ai-exam-hud-right">
          <span id="ai-exam-live-timer" class="ai-exam-timer">⏱️ ${formatCountdownMMSS(liveAiExamState.elapsedSec || 0)}</span>
          <button type="button" class="btn-3d btn-green btn-sm" id="ai-exam-submit-btn">Nộp bài</button>
        </div>
      </div>

      <div class="ai-exam-dots">
        ${qs.map((_, i) => `<button type="button" class="ai-exam-dot ${i === idx ? 'is-active' : ''} ${liveAiExamState.answers[i] !== undefined ? 'is-done' : ''}" data-ai-exam-jump="${i}">${i + 1}</button>`).join('')}
      </div>

      <div class="ai-exam-stage">
        ${q.passage ? `<div class="ai-exam-passage en-text">${renderAiExamCatchableText(q.passage)}</div>` : ''}
        ${q.audioText ? `
          <div class="ai-exam-audio-bar">
            <button type="button" class="btn-3d btn-sky btn-sm" data-speak="${escapeHtml(q.audioText)}">🔊 Nghe câu hỏi (TOEIC Audio)</button>
            <span class="ai-exam-audio-hint">Bấm nghe giọng AI bản xứ rồi chọn câu đáp lại tự nhiên nhất</span>
          </div>` : ''}
        <div class="ai-exam-prompt en-text">${renderAiExamCatchableText(q.prompt)}</div>
        <div class="fc-ex-options">
          ${q.options.map((opt, optIdx) => `
            <button type="button" class="fc-ex-opt ${Number(picked) === optIdx ? 'is-selected' : ''}" data-ai-exam-pick="${optIdx}">
              <span class="opt-key">${letters[optIdx]}</span>
              <span class="en-text">${escapeHtml(opt)}</span>
            </button>`).join('')}
        </div>
      </div>

      <div class="ai-exam-nav">
        <button type="button" class="btn-3d btn-white btn-sm" id="ai-exam-prev-btn" ${idx === 0 ? 'disabled' : ''}>← Câu trước</button>
        <button type="button" class="btn-3d btn-white btn-sm" id="ai-exam-start-btn">🔄 Đổi đề AI mới</button>
        ${idx + 1 < qs.length
          ? `<button type="button" class="btn-3d btn-indigo btn-sm" id="ai-exam-next-btn">Câu tiếp →</button>`
          : `<button type="button" class="btn-3d btn-green btn-sm" id="ai-exam-submit-btn-2">✅ Nộp bài &amp; Chấm điểm</button>`}
      </div>
    </section>`;
}

// Delegated interactions for Live 2-Minute AI Exam
document.addEventListener('click', (e) => {
  const modeBtn = e.target.closest('[data-fc-ex-mode]');
  if (modeBtn && modeBtn.dataset.fcExMode === 'ai_exam') {
    e.stopImmediatePropagation();
    ui.fcExerciseMode = 'ai_exam';
    playSound('click', state.soundEnabled);
    if (!liveAiExamState.exam && !liveAiExamState.loading && getSavedGeminiKey()) {
      triggerLiveAiExamGeneration(typeof getAllVocab === 'function' ? getAllVocab() : []);
    } else {
      render();
    }
    return;
  }
  if (modeBtn && modeBtn.dataset.fcExMode === 'mix') {
    stopLiveAiExamTimer();
  }

  if (e.target.closest('#ai-exam-start-btn')) {
    e.preventDefault();
    playSound('click', state.soundEnabled);
    const deck = typeof getAllVocab === 'function' ? getAllVocab() : [];
    triggerLiveAiExamGeneration(deck);
    return;
  }
  if (e.target.closest('#ai-exam-open-key-btn')) {
    e.preventDefault();
    ui.tab = 'situations';
    render();
    showToast('🔑 Nhập Gemini API Key rồi quay lại tab Bài tập để tạo đề AI nhé sếp!');
    return;
  }
  const pickBtn = e.target.closest('[data-ai-exam-pick]');
  if (pickBtn && liveAiExamState.exam && !liveAiExamState.finished) {
    const optIdx = Number(pickBtn.dataset.aiExamPick);
    liveAiExamState.answers[liveAiExamState.currentIndex] = optIdx;
    playSound('click', state.soundEnabled);
    if (liveAiExamState.currentIndex + 1 < liveAiExamState.exam.questions.length) {
      liveAiExamState.currentIndex++;
      const nextQ = liveAiExamState.exam.questions[liveAiExamState.currentIndex];
      // v217: No passive AI TTS prefetch — audio loads on demand when listening
    }
    render();
    return;
  }
  const jumpBtn = e.target.closest('[data-ai-exam-jump]');
  if (jumpBtn && liveAiExamState.exam && !liveAiExamState.finished) {
    liveAiExamState.currentIndex = Number(jumpBtn.dataset.aiExamJump) || 0;
    const nextQ = liveAiExamState.exam.questions[liveAiExamState.currentIndex];
    // v217: No passive AI TTS prefetch — audio loads on demand when listening
    render();
    return;
  }
  if (e.target.closest('#ai-exam-prev-btn')) {
    liveAiExamState.currentIndex = Math.max(0, liveAiExamState.currentIndex - 1);
    render();
    return;
  }
  if (e.target.closest('#ai-exam-next-btn')) {
    if (liveAiExamState.exam) {
      liveAiExamState.currentIndex = Math.min(liveAiExamState.exam.questions.length - 1, liveAiExamState.currentIndex + 1);
      render();
    }
    return;
  }
  if (e.target.closest('#ai-exam-submit-btn, #ai-exam-submit-btn-2')) {
    stopLiveAiExamTimer();
    liveAiExamState.finished = true;
    liveAiExamState.timedOut = false;
    playSound('correct', state.soundEnabled);
    render();
    return;
  }
}, true);

// Accordion Auto-Close + Snap to Top ONLY on genuine user <summary> click (never on innerHTML re-render!)
let __hinoLastChapterClickEl = null;
let __hinoLastChapterClickTs = 0;
document.addEventListener('click', (e) => {
  const summary = e.target?.closest?.('details.home-chapter > summary');
  if (summary && summary.parentElement) {
    __hinoLastChapterClickEl = summary.parentElement;
    __hinoLastChapterClickTs = performance.now();
  }
}, true);

document.addEventListener('toggle', (e) => {
  const el = e.target;
  if (el && el.tagName === 'DETAILS' && el.classList.contains('home-chapter') && el.open) {
    const isGenuineUserOpen = (el === __hinoLastChapterClickEl) && (performance.now() - __hinoLastChapterClickTs < 500);
    if (!isGenuineUserOpen) return;
    __hinoLastChapterClickEl = null;
    document.querySelectorAll('details.home-chapter[open]').forEach(other => {
      if (other !== el) other.open = false;
    });
    requestAnimationFrame(() => {
      const header = document.querySelector('.hino-unified-header');
      const headerH = header ? header.getBoundingClientRect().height : 108;
      const topY = Math.max(0, window.scrollY + el.getBoundingClientRect().top - headerH - 14);
      window.scrollTo({ top: topY, behavior: 'smooth' });
    });
  }
}, true);
// === v63 LIVE AI EXAM & ACCORDION END ===

// === v68 ONBOARDING GUIDE START ===
const ONBOARDING_DEVICE_KEY = 'hino_onboarding_seen_v1';

function hasSeenOnboardingOnDevice(username = '') {
  try {
    const raw = localStorage.getItem(ONBOARDING_DEVICE_KEY);
    if (!raw) return false;
    const map = JSON.parse(raw);
    if (map && typeof map === 'object') {
      return !!(map[username || '__any'] || map.__any);
    }
    return raw === '1';
  } catch (_) {
    return false;
  }
}

function markOnboardingSeenOnDevice(username = '') {
  try {
    let map = {};
    const raw = localStorage.getItem(ONBOARDING_DEVICE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') map = parsed;
    }
    map.__any = new Date().toISOString();
    if (username) map[username] = map.__any;
    localStorage.setItem(ONBOARDING_DEVICE_KEY, JSON.stringify(map));
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}

function maybeShowFirstTimeOnboarding(username = '', isNewRegistration = false) {
  if (isNewRegistration || !hasSeenOnboardingOnDevice(username)) {
    setTimeout(() => {
      openOnboardingGuideModal({ isFirstTime: true, username });
    }, 320);
  }
}

function closeOnboardingGuideModal(markSeen = true) {
  const modal = document.getElementById('hino-onboarding-modal');
  if (modal) modal.remove();
  if (markSeen) {
    markOnboardingSeenOnDevice(activeAccount?.username || '');
  }
}

function openOnboardingGuideModal({ isFirstTime = false, username = '' } = {}) {
  document.getElementById('hino-onboarding-modal')?.remove();
  const hasApiKey = typeof getSavedGeminiKey === 'function' && !!getSavedGeminiKey();
  const who = username || activeAccount?.username || '';

  const overlay = document.createElement('div');
  overlay.id = 'hino-onboarding-modal';
  overlay.className = 'hino-ob-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'hino-ob-title');
  overlay.innerHTML = `
    <div class="hino-ob-card">
      <div class="hino-ob-head">
        <div>
          <div class="hino-ob-kicker">${isFirstTime ? '🎉 CHÀO MỪNG THIẾT BỊ MỚI' : '📖 HƯỚNG DẪN THIẾT LẬP'}</div>
          <h2 id="hino-ob-title">${who ? `Bắt đầu chuẩn chỉnh cùng @${escapeHtml(who)}` : 'Hướng dẫn chuẩn bị trước khi học'}</h2>
          <p class="hino-ob-sub">Hoàn tất 3 bước nhanh dưới đây để mở khóa đầy đủ giọng AI bản xứ, đề thi AI Live và sách Destination B1 trên thiết bị này.</p>
        </div>
        <button type="button" class="hino-ob-close" id="hino-ob-close-btn" aria-label="Đóng hướng dẫn">✕</button>
      </div>

      <div class="hino-ob-body">
        <div class="hino-ob-step ${hasApiKey ? 'is-done' : ''}">
          <div class="hino-ob-num">${hasApiKey ? '✓' : '1'}</div>
          <div class="hino-ob-copy">
            <div class="hino-ob-step-title">
              🔑 Gắn Gemini API Key <span class="hino-ob-pill ${hasApiKey ? 'is-ok' : 'is-warn'}">${hasApiKey ? 'Đã có trên máy' : 'Chưa cài'}</span>
            </div>
            <p>Dùng cho <strong>giọng đọc AI chuẩn bản xứ</strong> (không độ trễ), <strong>Luyện phản xạ tình huống 1-1</strong> và <strong>Đề thi AI IELTS / TOEIC Live</strong>. API Key chỉ lưu riêng trên trình duyệt máy này để bảo mật.</p>
            <button type="button" class="hino-ob-action" data-ob-goto="situations">Mở mục Tình huống để nhập API →</button>
          </div>
        </div>

        <div class="hino-ob-step is-done">
          <div class="hino-ob-num">✓</div>
          <div class="hino-ob-copy">
            <div class="hino-ob-step-title">
              📕 Sách Destination B1 (256 trang) <span class="hino-ob-pill is-ok">Tích hợp sẵn · Khớp 100%</span>
            </div>
            <p>Toàn bộ 256 trang giáo trình <strong>Destination B1</strong> đã được tích hợp sẵn và căn khớp chính xác 1:1 với bài tập điện tử bên phải — chọn Unit nào sách tự nhảy đúng trang đó, lưu cache tự động để học siêu mượt không cần nạp file.</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;">
              <button type="button" class="hino-ob-action" data-ob-goto="pdfstudy">Mở Học trang sách ngay →</button>
              <a href="https://drive.google.com/file/d/1hyYOeFPIHIADPxD0dpZ34u9awn9z5QO-/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="hino-ob-action" style="background:#f8fafc;color:#1e293b;border:1.5px solid #cbd5e1;text-decoration:none;display:inline-flex;align-items:center;gap:5px;">📥 Tải bản PDF về máy ↗</a>
            </div>
          </div>
        </div>

        <div class="hino-ob-step">
          <div class="hino-ob-num">3</div>
          <div class="hino-ob-copy">
            <div class="hino-ob-step-title">🎧 Lưu ý quan trọng trước khi học</div>
            <ul class="hino-ob-list">
              <li><strong>Nhịp vàng 121 ngày:</strong> 2 ngày giáo trình (2–3 trang/ngày) + 1 ngày giao tiếp thực chiến, hướng tới <strong>Destination B1 · IELTS 5.0</strong>.</li>
              <li><strong>Âm thanh &amp; tốc độ:</strong> Bấm nút tốc độ ở góc trên để chỉnh nhịp nghe, giữ chuột lên nút loa để tải trước âm thanh mượt hơn.</li>
              <li><strong>Đồng bộ &amp; sao lưu:</strong> Tiến độ XP, Streak, từ vựng và huy hiệu tự lưu theo tài khoản; sếp có thể mở lại hướng dẫn này bất cứ lúc nào trong <strong>Tài khoản → Hướng dẫn thiết lập ban đầu</strong>.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="hino-ob-foot">
        <button type="button" class="btn-3d btn-white btn-sm" id="hino-ob-later-btn">Để sau</button>
        <button type="button" class="btn-3d btn-green" id="hino-ob-start-btn">✅ Đã hiểu, bắt đầu học ngay!</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('#hino-ob-close-btn')?.addEventListener('click', () => closeOnboardingGuideModal(true));
  overlay.querySelector('#hino-ob-later-btn')?.addEventListener('click', () => closeOnboardingGuideModal(true));
  overlay.querySelector('#hino-ob-start-btn')?.addEventListener('click', () => {
    playSound('click', state.soundEnabled);
    closeOnboardingGuideModal(true);
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeOnboardingGuideModal(true);
  });
  overlay.querySelectorAll('[data-ob-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dest = btn.dataset.obGoto;
      closeOnboardingGuideModal(true);
      if (dest) {
        ui.tab = dest;
        render({ scrollToTop: true });
      }
    });
  });
}

// Re-open onboarding anytime from Account Modal
document.addEventListener('click', (e) => {
  if (e.target.closest('#account-open-onboarding-btn')) {
    e.preventDefault();
    playSound('click', state.soundEnabled);
    closeAccountAuthModal();
    openOnboardingGuideModal({ isFirstTime: false, username: activeAccount?.username || '' });
  }
}, true);
// === v68 ONBOARDING GUIDE END ===



// V98: Close Idiom overlay modal on Escape key
if (!window.__idiomModalEscBound) {
  window.__idiomModalEscBound = true;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ui.activeIdiomModalId) {
      ui.activeIdiomModalId = null;
      render();
    }
  });
}

// v118: Auto-sync newly discovered AI TTS voice model to Cloud + auto-pull Cloud updates when returning to tab
window.addEventListener('hino:tts-model-updated', () => {
  if (!activeAccount || isHydratingAccount) return;
  if (captureLocalAiConfigToState()) {
    saveState();
    if (activeAccount.mode === 'cloud') {
      commitActiveAccountNow({ silent: true }).catch(() => {});
    }
  }
});

// v148: Legacy visibilitychange pull removed (unified into triggerAccountCloudPull with pdfstudy/typing guards).


// v122: Surface clear toast if Gemini AI TTS fails (e.g. missing key or 429) instead of silent failure
window.addEventListener('hino:tts-error', (ev) => {
  const msg = ev?.detail?.message;
  if (msg) showToast('⚠️ ' + msg);
});

// v212: Smart throttled floating notice when AI TTS falls back to browser voice (shows real reason, zero infinite loop)
let hinoTtsFallbackHideTimer = null;
let hinoLastTtsFallbackPayload = null;
window.addEventListener('hino:tts-fallback', (ev) => {
  const text = String(ev?.detail?.text || '').trim();
  const rate = Number(ev?.detail?.rate) || (state.speechRate || ENGLISH_SPEECH_RATE);
  const status = Number(ev?.detail?.status) || 0;
  const isQuota = !!ev?.detail?.isQuota;
  const reason = String(ev?.detail?.reason || '').trim();
  if (!text) return;
  hinoLastTtsFallbackPayload = { text, rate, status, isQuota, reason };
  let bar = document.getElementById('hino-tts-fallback-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'hino-tts-fallback-bar';
    bar.className = 'hino-tts-fallback-pill';
    bar.innerHTML = `
      <span class="hino-tts-fb-txt" id="hino-tts-fb-txt">⚠️ Đang dùng giọng dự phòng trình duyệt</span>
      <button type="button" class="hino-ai-reactivate-btn" id="hino-tts-reactivate-btn">🧠 Bật lại giọng AI</button>
      <button type="button" class="hino-tts-fb-close" id="hino-tts-fb-close" aria-label="Đóng">×</button>
    `;
    document.body.appendChild(bar);
    bar.addEventListener('click', async (clickEv) => {
      if (clickEv.target.closest('#hino-tts-fb-close')) {
        muteAiTtsFallbackNotice(10 * 60 * 1000);
        bar.classList.remove('is-show');
        return;
      }
      const btn = clickEv.target.closest('#hino-tts-reactivate-btn');
      if (btn) {
        if (btn.disabled) return;
        btn.disabled = true;
        const origLabel = btn.textContent;
        btn.textContent = '⏳ Đang thử AI...';
        if (hinoTtsFallbackHideTimer) clearTimeout(hinoTtsFallbackHideTimer);
        try {
          const payload = hinoLastTtsFallbackPayload || { text: 'Hello', rate: state.speechRate || ENGLISH_SPEECH_RATE };
          const res = await reactivateAiTts(payload.text, payload.rate);
          bar.classList.remove('is-show');
          if (res?.ok) {
            showToast(`✅ Đã bật lại giọng AI chuẩn (${res.modelId})!`);
          } else {
            const detail = res?.reason || 'Google đang giới hạn lượt giọng AI';
            showToast(`⚠️ ${detail} — tạm dùng giọng trình duyệt (10 phút sau thử lại)`);
          }
        } catch (_) {
          muteAiTtsFallbackNotice(10 * 60 * 1000);
          bar.classList.remove('is-show');
          showToast('⚠️ Chưa bật lại được giọng AI — tạm dùng giọng trình duyệt.');
        } finally {
          btn.disabled = false;
          btn.textContent = origLabel;
        }
      }
    });
  }
  const txtEl = bar.querySelector('#hino-tts-fb-txt');
  if (txtEl) {
    if (isQuota || status === 429) {
      txtEl.textContent = '⚠️ Giọng AI tạm hết lượt (429) · dùng giọng trình duyệt';
    } else if (status === 403 || status === 401 || status === 400) {
      txtEl.textContent = `⚠️ Lỗi API Key (${status}) · dùng giọng trình duyệt`;
    } else {
      txtEl.textContent = '⚠️ Giọng AI tạm gián đoạn · dùng giọng trình duyệt';
    }
  }
  bar.classList.add('is-show');
  if (hinoTtsFallbackHideTimer) clearTimeout(hinoTtsFallbackHideTimer);
  hinoTtsFallbackHideTimer = setTimeout(() => {
    bar?.classList.remove('is-show');
  }, 8000);
});

// ============================================================================
// v124: Header Settings & Backup Hub (API Key + Custom Gemini Model + 7-Day JSON Reminder + PWA)
// ============================================================================
var LAST_BACKUP_KEY = 'hino_last_backup_at_v1';
var SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
var deferredPwaPrompt = null;

function getLastBackupTimestamp() {
  try {
    const lsTs = Date.parse(localStorage.getItem(LAST_BACKUP_KEY) || '') || 0;
    const stTs = Date.parse(state?.lastBackupAt || '') || 0;
    return Math.max(lsTs, stTs);
  } catch (_) {
    return 0;
  }
}

function updateSettingsBackupUi() {
  const dot = document.getElementById('settings-backup-dot');
  const statusEl = document.getElementById('settings-backup-status');
  const lastTs = getLastBackupTimestamp();
  const daysAgo = lastTs ? Math.floor((Date.now() - lastTs) / (24 * 60 * 60 * 1000)) : null;
  const overdue = !lastTs || (Date.now() - lastTs >= SEVEN_DAYS_MS);
  if (dot) dot.classList.toggle('hidden', !overdue);
  if (statusEl) {
    if (!lastTs) {
      statusEl.className = 'settings-backup-banner is-warn';
      statusEl.textContent = '⏰ Chưa có bản sao lưu JSON nào — nên xuất 1 bản dự phòng mỗi 7 ngày để an toàn tuyệt đối.';
    } else if (overdue) {
      statusEl.className = 'settings-backup-banner is-warn';
      statusEl.textContent = `⏰ Đã ${daysAgo} ngày chưa sao lưu JSON (lần cuối: ${new Date(lastTs).toLocaleDateString('vi-VN')}). Sếp xuất thêm 1 bản mới nhé!`;
    } else {
      statusEl.className = 'settings-backup-banner is-ok';
      statusEl.textContent = `✅ Đã sao lưu gần nhất: ${new Date(lastTs).toLocaleDateString('vi-VN')} (${daysAgo === 0 ? 'hôm nay' : daysAgo + ' ngày trước'}).`;
    }
  }
}

var cachedGeminiModelCatalog = [...PRESET_GEMINI_MODELS];
var GEMINI_TIER_ORDER = [
  { key: 'recommended', label: '⭐ Đề xuất' },
  { key: 'new', label: '🆕 Mới nhất' },
  { key: 'stable', label: '✅ Ổn định' },
  { key: 'preview', label: '🧪 Thử nghiệm' },
  { key: 'legacy', label: '🕰️ Cũ' }
];

function updateGeminiModelQuickNote(modelId) {
  const noteEl = document.getElementById('settings-gemini-model-note');
  if (!noteEl) return;
  const item = cachedGeminiModelCatalog.find(m => m.id === modelId);
  if (item) {
    noteEl.textContent = `${item.badge} · ${item.desc || 'Model Gemini khả dụng'}`;
  } else {
    noteEl.textContent = `⚙️ Tùy chỉnh · Đang dùng mã model: ${modelId || DEFAULT_GEMINI_MODEL}`;
  }
}

function populateModelsForTier(tierKey, preferModelId = '') {
  const modelSel = document.getElementById('settings-gemini-model-select');
  const inp = document.getElementById('settings-gemini-model');
  if (!modelSel) return;
  const filtered = cachedGeminiModelCatalog.filter(m => (m.tier || 'legacy') === tierKey);
  const items = filtered.length ? filtered : cachedGeminiModelCatalog;
  modelSel.innerHTML = items.map(m => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.id)}</option>`).join('');
  const chosen = (preferModelId && items.some(m => m.id === preferModelId))
    ? preferModelId
    : (items[0]?.id || DEFAULT_GEMINI_MODEL);
  modelSel.value = chosen;
  if (inp) inp.value = chosen;
  updateGeminiModelQuickNote(chosen);
}

function renderGeminiModelOptions(models, selectedModel) {
  const tierSel = document.getElementById('settings-gemini-tier-select');
  const dl = document.getElementById('settings-gemini-model-list');
  const baseList = Array.isArray(models) && models.length ? models : PRESET_GEMINI_MODELS;
  const current = String(selectedModel || getSavedGeminiModel() || DEFAULT_GEMINI_MODEL).trim();
  const hasCurrent = baseList.some(m => m.id === current);
  cachedGeminiModelCatalog = hasCurrent
    ? [...baseList]
    : [{ id: current, tier: 'recommended', badge: '⚙️ Đang dùng', desc: 'Model tùy chỉnh hiện tại' }, ...baseList];

  if (tierSel) {
    const activeTiers = GEMINI_TIER_ORDER
      .map(t => ({ ...t, count: cachedGeminiModelCatalog.filter(m => (m.tier || 'legacy') === t.key).length }))
      .filter(t => t.count > 0);
    tierSel.innerHTML = activeTiers
      .map(t => `<option value="${t.key}">${t.label} (${t.count})</option>`)
      .join('');
    const curItem = cachedGeminiModelCatalog.find(m => m.id === current);
    const curTier = curItem?.tier || activeTiers[0]?.key || 'recommended';
    tierSel.value = curTier;
    populateModelsForTier(curTier, current);
  }
  if (dl) {
    dl.innerHTML = cachedGeminiModelCatalog.map(m => `<option value="${escapeHtml(m.id)}"></option>`).join('');
  }
}

async function refreshRealtimeGeminiModels({ silent = false } = {}) {
  const st = document.getElementById('settings-model-status');
  const btn = document.getElementById('settings-refresh-models-btn');
  const keyInp = document.getElementById('settings-gemini-key');
  const apiKey = (keyInp?.value || getSavedGeminiKey() || '').trim();
  if (btn) btn.disabled = true;
  if (st && !silent) st.textContent = '⏳ Đang tải danh sách model mới nhất từ Google Gemini API...';
  try {
    const res = await fetchRealtimeGeminiModels(apiKey);
    const modelInp = document.getElementById('settings-gemini-model');
    const targetModel = (res.live && res.highestModel)
      ? res.highestModel
      : (modelInp?.value || getSavedGeminiModel() || DEFAULT_GEMINI_MODEL).trim();
    if (modelInp && targetModel) modelInp.value = targetModel;
    renderGeminiModelOptions(res.models, targetModel);
    if (st) st.textContent = res.note;
    if (!silent && res.live) showToast(`🔄 Đã tự khóa model cao nhất: ${targetModel} (${res.liveCount} model khả dụng)!`);
  } finally {
    if (btn) btn.disabled = false;
  }
}

function openSettingsHubModal() {
  const modal = document.getElementById('settings-hub-modal');
  if (!modal) return;
  const keyInp = document.getElementById('settings-gemini-key');
  const modelInp = document.getElementById('settings-gemini-model');
  const keySt = document.getElementById('settings-key-status');
  const pwaBtn = document.getElementById('settings-pwa-install-btn');
  if (keyInp) {
    keyInp.type = 'password';
    keyInp.value = getSavedGeminiKey() || '';
  }
  const curModel = getSavedGeminiModel() || DEFAULT_GEMINI_MODEL;
  if (modelInp) modelInp.value = curModel;
  renderGeminiModelOptions(PRESET_GEMINI_MODELS, curModel);
  if (keySt) {
    keySt.textContent = getSavedGeminiKey()
      ? '✅ Đang có Gemini API Key (đồng bộ cùng tài khoản).'
      : 'ℹ️ Chưa nhập Key — nhập Key để mở Capy Coach & tải danh sách model live.';
  }
  if (pwaBtn) pwaBtn.classList.toggle('hidden', !deferredPwaPrompt);
  updateSettingsBackupUi();
  modal.classList.remove('hidden');
  if (getSavedGeminiKey()) refreshRealtimeGeminiModels({ silent: true });
}

function closeSettingsHubModal() {
  document.getElementById('settings-hub-modal')?.classList.add('hidden');
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  document.getElementById('settings-pwa-install-btn')?.classList.remove('hidden');
});

function syncUnitDropdownTitle() {
  const sel = document.getElementById('pdf-section-select');
  if (sel && sel.options && sel.selectedIndex >= 0) {
    sel.title = sel.options[sel.selectedIndex].textContent || '';
    for (const opt of sel.options) {
      if (!opt.title) opt.title = opt.textContent || '';
    }
  }
}
document.addEventListener('change', (ev) => {
  const sel = ev.target?.closest?.('#pdf-section-select');
  if (sel) { syncUnitDropdownTitle(); return; }
  const tierSel = ev.target?.closest?.('#settings-gemini-tier-select');
  if (tierSel) {
    populateModelsForTier(tierSel.value);
    return;
  }
  const modelSel = ev.target?.closest?.('#settings-gemini-model-select');
  if (modelSel) {
    const inp = document.getElementById('settings-gemini-model');
    if (inp) inp.value = modelSel.value;
    updateGeminiModelQuickNote(modelSel.value);
  }
});
document.addEventListener('mouseover', (ev) => {
  if (ev.target?.closest?.('#pdf-section-select')) syncUnitDropdownTitle();
});

document.addEventListener('click', async (ev) => {
  const t = ev.target;
  if (!t || !t.closest) return;

  if (t.closest('#header-settings-btn')) {
    playSound('click', state.soundEnabled);
    openSettingsHubModal();
    return;
  }
  if (t.closest('#close-settings-hub-btn') || t.id === 'settings-hub-modal') {
    closeSettingsHubModal();
    return;
  }
  if (t.closest('#settings-toggle-key-vis')) {
    const inp = document.getElementById('settings-gemini-key');
    if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
    return;
  }
  if (t.closest('#settings-clear-key-btn')) {
    saveGeminiKey('');
    const inp = document.getElementById('settings-gemini-key');
    if (inp) inp.value = '';
    captureLocalAiConfigToState({ forceTouch: true });
    saveState();
    if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
    const st = document.getElementById('settings-key-status');
    if (st) st.textContent = '🗑️ Đã xóa Gemini API Key (đang dùng giọng dự phòng trình duyệt).';
    showToast('🗑️ Đã xóa Gemini API Key.');
    return;
  }
  if (t.closest('#settings-save-key-btn')) {
    const keyVal = (document.getElementById('settings-gemini-key')?.value || '').trim();
    const st = document.getElementById('settings-key-status');
    if (!keyVal) {
      showToast('⚠️ Vui lòng dán Gemini API Key trước khi lưu.');
      return;
    }
    if (st) st.textContent = '⏳ Đang kiểm tra kết nối Gemini API...';
    try {
      const detectedModel = await resolveAndTestGeminiKey(keyVal, msg => {
        if (st) st.textContent = '⏳ ' + msg;
      });
      saveGeminiKey(keyVal);
      resetAiModelHealth();
      resetAiTtsCooldown();
      const customModel = (document.getElementById('settings-gemini-model')?.value || '').trim();
      const safeCustom = (customModel && !isInvalidPresetGeminiModel(customModel)) ? customModel : '';
      const finalModel = detectedModel || safeCustom || DEFAULT_GEMINI_MODEL;
      saveGeminiModel(finalModel);
      const modelInp = document.getElementById('settings-gemini-model');
      if (modelInp) modelInp.value = finalModel;
      refreshRealtimeGeminiModels({ silent: true });
      captureLocalAiConfigToState({ forceTouch: true });
      saveState();
      if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
      if (st) st.textContent = `✅ Kết nối thành công! Model đang dùng: ${finalModel}`;
      playSound('correct', state.soundEnabled);
      showToast(`✅ Đã lưu API Key & đồng bộ Cloud (${finalModel})!`);
    } catch (err) {
      if (st) st.textContent = '❌ ' + (err?.message || 'API Key chưa hợp lệ.');
      playSound('wrong', state.soundEnabled);
    }
    return;
  }
  if (t.closest('#settings-refresh-models-btn')) {
    playSound('click', state.soundEnabled);
    refreshRealtimeGeminiModels({ silent: false });
    return;
  }
  if (t.closest('#settings-save-model-btn')) {
    const modelVal = (document.getElementById('settings-gemini-model')?.value || document.getElementById('settings-gemini-model-select')?.value || '').trim();
    if (!modelVal) {
      showToast(`⚠️ Vui lòng nhập tên Model Gemini (VD: ${DEFAULT_GEMINI_MODEL}).`);
      return;
    }
    saveGeminiModel(modelVal);
    captureLocalAiConfigToState({ forceTouch: true });
    saveState();
    if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
    playSound('correct', state.soundEnabled);
    showToast(`🤖 Đã đổi Model Gemini sang: ${modelVal}`);
    return;
  }
  if (t.closest('#settings-pwa-install-btn') && deferredPwaPrompt) {
    try {
      deferredPwaPrompt.prompt();
      await deferredPwaPrompt.userChoice;
      deferredPwaPrompt = null;
      document.getElementById('settings-pwa-install-btn')?.classList.add('hidden');
    } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
    return;
  }
});

// Check 7-day backup badge & gentle once-per-day reminder on startup
setTimeout(() => {
  updateSettingsBackupUi();
  try {
    const REMIND_KEY = 'hino_backup_reminded_at_v1';
    const lastBackupTs = getLastBackupTimestamp();
    const lastRemindTs = Number(localStorage.getItem(REMIND_KEY) || '0') || 0;
    const hasStudyData = (Number(state.xp) || 0) >= 50 || Object.keys(state.vocabMasteryStats || {}).length >= 5;
    if (shouldShowBackupReminderToast(lastBackupTs, lastRemindTs, hasStudyData)) {
      localStorage.setItem(REMIND_KEY, String(Date.now()));
      showToast('💾 Đã hơn 7 ngày chưa sao lưu JSON — sếp vào Cài đặt bấm Sao lưu 1 chạm nhé!');
    }
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}, 1400);

// v170: Toggle Skill/Unit Analytics panel & Export Weak Words (CSV / Quizlet TSV)
function triggerTextFileDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.addEventListener('click', (ev) => {
  if (ev.target.closest?.('#fc-ex-hub-collapse-btn')) {
    ui.fcHubCollapsed = !ui.fcHubCollapsed;
    playSound('click', state.soundEnabled);
    render();
    return;
  }
  if (ev.target.closest?.('#fc-ex-stats-toggle-btn') || ev.target.closest?.('#fc-ex-stats-close-btn')) {
    ui.fcShowSkillStats = !ui.fcShowSkillStats;
    playSound('click', state.soundEnabled);
    render();
    return;
  }
  if (ev.target.closest?.('#fc-export-weak-csv-btn')) {
    const weak = getWeakVocabItems(getAllVocab(), state.vocabMasteryStats || {});
    if (!weak.length) {
      showToast('✨ Hiện chưa có từ hay sai nào để xuất!');
      return;
    }
    const csv = buildWeakWordsCsv(getAllVocab(), state.vocabMasteryStats || {});
    triggerTextFileDownload(`hino-tu-hay-sai-${todayKey()}.csv`, csv, 'text/csv;charset=utf-8');
    showToast(`📥 Đã xuất ${weak.length} từ hay sai ra file CSV!`);
    return;
  }
  if (ev.target.closest?.('#fc-export-weak-quizlet-btn')) {
    const weak = getWeakVocabItems(getAllVocab(), state.vocabMasteryStats || {});
    if (!weak.length) {
      showToast('✨ Hiện chưa có từ hay sai nào để xuất!');
      return;
    }
    const tsv = buildWeakWordsQuizletTsv(getAllVocab(), state.vocabMasteryStats || {});
    triggerTextFileDownload(`hino-tu-hay-sai-quizlet-${todayKey()}.txt`, tsv, 'text/plain;charset=utf-8');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(tsv).catch(() => {});
    }
    showToast(`📋 Đã xuất & sao chép ${weak.length} từ hay sai chuẩn Quizlet (dán thẳng vào mục Import)!`);
    return;
  }
});


// ============================================================================
// v138: NON-INTRUSIVE ACCOUNT-ONLY LIVE CLOUD SYNC (ZERO BOOK RELOAD)
// ============================================================================
var lastCloudFocusPullAt = 0;
async function triggerAccountCloudPull(force = false) {
  if (!activeAccount || activeAccount.mode !== 'cloud') return;
  const now = Date.now();
  if (!force && now - lastCloudFocusPullAt < 30000) return;
  lastCloudFocusPullAt = now;
  try {
    if (hasUnsavedChanges) {
      await commitActiveAccountNow({ silent: true, forcePull: false });
      return;
    }
    const pulled = await pullLatestCloudProgress(activeAccount, state);
    if (pulled?.changed && pulled.mergedProgress) {
      isHydratingAccount = true;
      state = normalizeLoadedState(pulled.mergedProgress);
      isHydratingAccount = false;
      applyStateAiConfigToLocal(state);
      updateHeaderStats();
      renderNav();
      refreshMarginVocabCards(false);
      const activeTag = (document.activeElement?.tagName || '').toUpperCase();
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || !!document.activeElement?.isContentEditable;
      if (ui.tab !== 'pdfstudy' && ui.tab !== 'exercises' && ui.tab !== 'flashcards' && ui.tab !== 'situations' && ui.tab !== 'comm' && !isTyping) {
        render();
      }
    }
  } catch (__e) { globalThis.__hinoDiag?.('app', __e); }
}
window.addEventListener('focus', () => { triggerAccountCloudPull(false); });
window.addEventListener('online', () => { triggerAccountCloudPull(true); });
setInterval(() => {
  if (document.visibilityState === 'visible') triggerAccountCloudPull(false);
}, 90000);


// ============================================================================
// v134: COMPACT HEADER ON SCROLL (hysteresis 48px / 16px to prevent jitter)
// ============================================================================
var compactHeaderActive = false;
var compactHeaderRaf = 0;
var compactHeaderLockUntil = 0;
function syncCompactHeaderState() {
  compactHeaderRaf = 0;
  const hdr = document.getElementById('hino-unified-header');
  if (!hdr) return;
  const now = performance.now();
  if (now < compactHeaderLockUntil) return;
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  // v154: Only compact header when page actually has >= 160px scrollable room (prevents sticky-header height reflow from clamping scrollY back to 0 and causing infinite 60fps jitter!)
  if (!compactHeaderActive && y > 72 && maxScroll >= 160) {
    compactHeaderActive = true;
    compactHeaderLockUntil = now + 260;
    hdr.classList.add('is-compact-header');
  } else if (compactHeaderActive && y <= 4) {
    compactHeaderActive = false;
    compactHeaderLockUntil = now + 260;
    hdr.classList.remove('is-compact-header');
  }
}
window.addEventListener('scroll', () => {
  if (!compactHeaderRaf) compactHeaderRaf = requestAnimationFrame(syncCompactHeaderState);
}, { passive: true });
syncCompactHeaderState();


// ============================================================================
// v141: PDF BOOK VIEWER — HAND DRAG-TO-PAN & GENTLE MOUSE-WHEEL ZOOM
// ============================================================================
(function initPdfHandPanAndWheelZoom() {
  let panBox = null;
  let startX = 0;
  let startY = 0;
  let startScrollLeft = 0;
  let startScrollTop = 0;

  document.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    const box = e.target.closest('.pdf-canvas-box.has-pdf');
    if (!box) return;
    // v147: Compute click coordinates relative to the visible scrollbox viewport (NOT the zoomed canvas!)
    // so dragging works 100% reliably anywhere on the book page, while still letting users grab the scrollbars.
    const rect = box.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    if (relX < 0 || relY < 0 || relX > box.clientWidth || relY > box.clientHeight) return;
    panBox = box;
    startX = e.clientX;
    startY = e.clientY;
    startScrollLeft = box.scrollLeft;
    startScrollTop = box.scrollTop;
    box.classList.add('is-panning');
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!panBox) return;
    if ((e.buttons & 1) === 0) {
      stopPan();
      return;
    }
    panBox.scrollLeft = startScrollLeft - (e.clientX - startX);
    panBox.scrollTop = startScrollTop - (e.clientY - startY);
  });

  function stopPan() {
    if (!panBox) return;
    panBox.classList.remove('is-panning');
    panBox = null;
  }
  window.addEventListener('mouseup', stopPan);
  window.addEventListener('blur', stopPan);

  // Gentle wheel zoom (8% per tick) with instant visual preview + seamless offscreen double-buffered re-render
  let wheelZoomTimer = null;
  let baseRenderedZoom = null;
  let anchorScrollLeft = 0;
  let anchorScrollTop = 0;
  let anchorRelX = 0;
  let anchorRelY = 0;

  document.addEventListener('wheel', (e) => {
    const box = e.target.closest('.pdf-canvas-box.has-pdf');
    if (!box) return;
    e.preventDefault();

    const curZoom = Number(state.pdfZoom || 1.0);
    if (baseRenderedZoom === null) {
      baseRenderedZoom = curZoom;
      anchorScrollLeft = box.scrollLeft;
      anchorScrollTop = box.scrollTop;
      const rect = box.getBoundingClientRect();
      anchorRelX = Math.max(0, Math.min(box.clientWidth, e.clientX - rect.left));
      anchorRelY = Math.max(0, Math.min(box.clientHeight, e.clientY - rect.top));
    }
    const dir = e.deltaY < 0 ? 1 : -1;
    const step = 0.08;
    const nextZoom = Math.max(0.6, Math.min(2.5, Number((curZoom + dir * step).toFixed(2))));
    if (nextZoom === curZoom) return;

    state.pdfZoom = nextZoom;
    const lbl = document.getElementById('pdf-zoom-label');
    if (lbl) lbl.textContent = `${Math.round(nextZoom * 100)}%`;

    // Smooth lightweight preview scale while wheeling (kept until offscreen canvas blits atomically)
    const canvas = document.getElementById('pdf-render-canvas');
    if (canvas && baseRenderedZoom > 0) {
      const previewScale = nextZoom / baseRenderedZoom;
      canvas.style.transform = `scale(${previewScale.toFixed(4)})`;
    }

    if (wheelZoomTimer) clearTimeout(wheelZoomTimer);
    wheelZoomTimer = setTimeout(async () => {
      const ratio = baseRenderedZoom > 0 ? (state.pdfZoom / baseRenderedZoom) : 1;
      const sLeft = anchorScrollLeft;
      const sTop = anchorScrollTop;
      const rX = anchorRelX;
      const rY = anchorRelY;
      baseRenderedZoom = null;
      saveState({ studyOnly: true });
      await renderCurrentPdfCanvas({ silent: true });
      const freshBox = document.querySelector('.pdf-canvas-box.has-pdf');
      if (freshBox && ratio !== 1) {
        freshBox.scrollLeft = Math.max(0, (sLeft + rX) * ratio - rX);
        freshBox.scrollTop = Math.max(0, (sTop + rY) * ratio - rY);
      }
    }, 220);
  }, { passive: false });
})();

// v142: Click any dashed-underlined word in IELTS/TOEIC AI Exam -> open Word Catch modal without interrupting exam
document.addEventListener('click', (e) => {
  const catchEl = e.target.closest('.ai-exam-catch-word[data-catch-exam-word]');
  if (!catchEl) return;
  e.preventDefault();
  e.stopPropagation();
  const word = String(catchEl.dataset.catchExamWord || '').trim();
  if (!word) return;
  playSound('click', state.soundEnabled);
  openWordModal(null);
  const wordEl = document.getElementById('nw-word');
  const sourceEl = document.getElementById('nw-source-unit');
  if (wordEl) wordEl.value = word;
  if (sourceEl) sourceEl.value = 'IELTS / TOEIC AI';
  if (typeof scheduleAiTipSuggestion === 'function') {
    scheduleAiTipSuggestion('nw', true);
  }
});

// v209: Removed duplicate hover TTS prefetch to stop background Gemini API quota drain.

// ============================================================================
// v153: AUTO-TRANSLATE EXAMPLE SENTENCE TO VIETNAMESE WHEN EDITING VOCAB MODAL
// ============================================================================
const exampleAutoTranslateState = new WeakMap();

function cancelExampleAutoTranslate(srcEl) {
  if (!srcEl) return;
  const st = exampleAutoTranslateState.get(srcEl);
  if (!st) return;
  if (st.timer) { clearTimeout(st.timer); st.timer = null; }
  st.seq = (st.seq || 0) + 1;
}

async function translateEnglishSentenceToVi(enText) {
  const clean = String(enText || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : null;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, { signal: ctrl?.signal });
    if (timer) clearTimeout(timer);
    if (!res.ok) return '';
    const data = await res.json();
    if (!Array.isArray(data?.[0])) return '';
    const translated = data[0].map(seg => (Array.isArray(seg) ? String(seg[0] || '') : '')).join('').trim();
    return translated;
  } catch (_) {
    if (timer) clearTimeout(timer);
    return '';
  }
}

function scheduleExampleAutoTranslate(srcEl, targetViEl, kind = '') {
  if (!srcEl || !targetViEl) return;
  let st = exampleAutoTranslateState.get(srcEl);
  if (!st) {
    st = { timer: null, seq: 0, lastTranslatedSrc: '' };
    exampleAutoTranslateState.set(srcEl, st);
  }
  if (st.timer) { clearTimeout(st.timer); st.timer = null; }
  st.seq += 1;
  const mySeq = st.seq;

  const rawText = String(srcEl.value || '').trim();
  if (!rawText) {
    targetViEl.value = '';
    st.lastTranslatedSrc = '';
    if (targetViEl.dataset.nwExtraField === 'exampleVi') {
      targetViEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
    return;
  }

  // Wait 420ms after user stops typing before translating
  st.timer = setTimeout(async () => {
    st.timer = null;
    const latestText = String(srcEl.value || '').trim();
    if (!latestText || latestText.length < 2) return;
    if (latestText === st.lastTranslatedSrc && String(targetViEl.value || '').trim()) return;

    const prevPlaceholder = targetViEl.placeholder;
    if (!String(targetViEl.value || '').trim()) {
      targetViEl.placeholder = 'Đang tự dịch nghĩa câu ví dụ...';
    }
    const vi = await translateEnglishSentenceToVi(latestText);
    if (!String(targetViEl.value || '').trim()) {
      targetViEl.placeholder = prevPlaceholder;
    }

    // Abort if user kept typing or manually edited the Vietnamese field in the meantime
    if (st.seq !== mySeq) return;
    if (kind === 'nw' && aiTipState?.nw?.manualExampleVi) return;
    if (kind === 'cap' && aiTipState?.cap?.manualExampleVi) return;
    if (!vi) return;

    st.lastTranslatedSrc = latestText;
    targetViEl.value = vi;
    if (targetViEl.dataset.nwExtraField === 'exampleVi') {
      // Sync extra sense state silently without triggering cancel
      targetViEl.dataset.autoUpdating = '1';
      targetViEl.dispatchEvent(new Event('input', { bubbles: true }));
      delete targetViEl.dataset.autoUpdating;
    }
  }, 420);
}

// Also support auto-translating extra sense example textareas inside #add-word-modal
document.addEventListener('input', (e) => {
  const el = e.target;
  if (!el || !el.dataset) return;
  if (el.dataset.nwExtraField === 'example') {
    const card = el.closest('.nw-extra-sense-card');
    const viEl = card?.querySelector('[data-nw-extra-field="exampleVi"]');
    if (viEl) scheduleExampleAutoTranslate(el, viEl, 'extra');
  } else if (el.dataset.nwExtraField === 'exampleVi' && !el.dataset.autoUpdating) {
    const card = el.closest('.nw-extra-sense-card');
    const exEl = card?.querySelector('[data-nw-extra-field="example"]');
    if (exEl) cancelExampleAutoTranslate(exEl);
  }
});

// v163: Press Enter inside #fc-essay-input to submit & grade essay immediately (Shift+Enter inserts newline)
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.defaultPrevented) return;
  const el = e.target;
  if (!el || el.id !== 'fc-essay-input') return;
  if (ui.tab !== 'exercises') return;
  e.preventDefault();
  e.stopPropagation();
  const q = ui.fcExerciseRound?.questions?.[ui.fcExerciseRound.index];
  if (!q || q.type !== 'essay') return;
  if (q.answered) {
    advanceVocabExercise();
  } else if (!q.grading) {
    submitVocabExerciseEssay(el.value || '');
  }
});

// v169: Listen for direct #bai-tap link navigation & copy button
window.addEventListener('hashchange', () => {
  applyExerciseRouteFromUrl({ shouldRender: true });
});

document.addEventListener('click', (ev) => {
  if (!ev.target.closest?.('#fc-ex-copy-link-btn')) return;
  const exUrl = `${window.location.origin}${window.location.pathname}#bai-tap`;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(exUrl).then(() => {
      showToast('🔗 Đã sao chép đường dẫn riêng Bài tập (#bai-tap) — lưu vào điện thoại mở thẳng là học!');
    }).catch(() => {
      showToast(`🔗 Link riêng: ${exUrl}`);
    });
  } else {
    showToast(`🔗 Link riêng: ${exUrl}`);
  }
});
// v171: Auto-grow answer textareas on mobile (compact 1-line start, expands smoothly as answer grows)
function autoGrowMobileTextarea(el) {
  if (!el || el.tagName !== 'TEXTAREA') return;
  if (typeof window !== 'undefined' && window.innerWidth > 768) return;
  el.style.height = 'auto';
  const nextH = Math.min(180, Math.max(42, el.scrollHeight));
  el.style.height = `${nextH}px`;
  el.style.overflowY = el.scrollHeight > 180 ? 'auto' : 'hidden';
}

document.addEventListener('input', (ev) => {
  const el = ev.target;
  if (!el || el.tagName !== 'TEXTAREA') return;
  if (el.id === 'fc-essay-input' || el.id === 'scenario-reply-input' || el.id === 'ai-reply-input' || el.id === 'write-answer-input') {
    autoGrowMobileTextarea(el);
  }
});

document.addEventListener('focusin', (ev) => {
  const el = ev.target;
  if (!el || el.tagName !== 'TEXTAREA') return;
  if (el.id === 'fc-essay-input' || el.id === 'scenario-reply-input' || el.id === 'ai-reply-input' || el.id === 'write-answer-input') {
    autoGrowMobileTextarea(el);
  }
});
// v180: Silent-by-default diagnostic ring buffer (set localStorage.hino_debug='1' to print to console)
const __hinoDiagLog = [];
function hinoDiag(scope, err) {
  const entry = { ts: new Date().toISOString(), scope, msg: String(err?.message || err || 'unknown') };
  __hinoDiagLog.push(entry);
  if (__hinoDiagLog.length > 30) __hinoDiagLog.shift();
  try {
    if (localStorage.getItem('hino_debug') === '1') console.warn('[HiNo:' + scope + ']', err);
  } catch (_) {}
}
if (typeof window !== 'undefined') {
  window.__hinoDiagLog = __hinoDiagLog;
  window.__hinoDiag = hinoDiag;
}

// ============================================================================
// BIG UPDATE v184: Dictation (Nghe chép), Shadowing (Đọc nhại), Mini B1 Exam
// ============================================================================
const buState = {
  dictation: { items: [], idx: 0, input: '', result: null, revealed: false, score: 0, done: false },
  shadowing: { items: [], idx: 0, listening: false, transcript: '', result: null, score: 0, done: false },
  miniB1: { stageId: 'all', exam: null, report: null, timerId: null }
};

function stopMiniB1Timer() {
  if (buState.miniB1.timerId) {
    clearInterval(buState.miniB1.timerId);
    buState.miniB1.timerId = null;
  }
}

function startMiniB1Timer() {
  stopMiniB1Timer();
  buState.miniB1.timerId = setInterval(() => {
    const ex = buState.miniB1.exam;
    if (!ex || ex.finished || ui.tab !== 'exercises' || ui.fcExerciseMode !== 'mini_b1') {
      stopMiniB1Timer();
      return;
    }
    ex.remainingSec = Math.max(0, (ex.remainingSec || 0) - 1);
    const el = document.getElementById('bu-exam-timer-val');
    if (el) {
      const m = String(Math.floor(ex.remainingSec / 60)).padStart(2, '0');
      const s = String(ex.remainingSec % 60).padStart(2, '0');
      el.textContent = `${m}:${s}`;
    }
    if (ex.remainingSec <= 0) finishMiniB1ExamNow();
  }, 1000);
}

function finishMiniB1ExamNow() {
  stopMiniB1Timer();
  const ex = buState.miniB1.exam;
  if (!ex || ex.finished) return;
  ex.finished = true;
  const rep = gradeMiniB1Exam(ex);
  buState.miniB1.report = rep;
  if (!Array.isArray(state.miniB1History)) state.miniB1History = [];
  state.miniB1History.unshift({
    date: new Date().toISOString().slice(0, 10),
    stageId: ex.stageId,
    stageLabel: ex.stageLabel,
    pct: rep.pct,
    correct: rep.correct,
    total: rep.total,
    band: rep.band.code
  });
  if (state.miniB1History.length > 20) state.miniB1History.length = 20;
  awardXp(Math.max(15, rep.correct * 4));
  saveState();
  if (rep.pct >= 75) launchConfetti();
  if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true }); // v186-b1
  updateExerciseInPlace();
}

function ensureBuPool(mode, deck) {
  const st = buState[mode];
  if (!st.items.length) {
    st.items = buildListeningSpeakingPool(deck, ALL_COMM_LESSONS, 8);
    st.idx = 0;
    st.score = 0;
    st.done = false;
    st.result = null;
    st.input = '';
    st.transcript = '';
    st.revealed = false;
  }
  return st;
}

function renderDiffTokensHtml(tokens = []) {
  return `<div class="bu-diff-chips">${tokens.map(t => `<span class="bu-diff-chip is-${t.status}">${escapeHtml(t.word)}</span>`).join('')}</div>`;
}

function renderBigUpdateModePanel(activeMode, modeBar, deck) {
  if (activeMode === 'dictation') {
    const st = ensureBuPool('dictation', deck);
    if (st.done || !st.items.length) {
      const pct = st.items.length ? Math.round((st.score / st.items.length) * 100) : 0;
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="bu-panel bu-summary">
            <div style="font-size:38px;">🎧</div>
            <h3>Hoàn thành phiên Nghe chép chính tả!</h3>
            <p class="muted">Đạt <strong>${st.score}/${st.items.length}</strong> câu chuẩn (${pct}%). Giọng mẫu đã lưu sẵn trong máy để nghe lại siêu nhanh.</p>
            <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-dict-restart-btn">🔄 Luyện 8 câu mới</button>
          </div>
        </section>`;
    }
    const item = st.items[st.idx];
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="bu-panel stack-sm">
          <div class="bu-head">
            <span class="badge badge-indigo">🎧 Nghe chép · Câu ${st.idx + 1}/${st.items.length}</span>
            <span class="badge badge-slate">${escapeHtml(item.source)}</span>
          </div>
          <div class="bu-audio-row">
            <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-dict-play-btn">🔊 Nghe câu mẫu</button>
            <button type="button" class="fc-ex-quick-pill" id="bu-dict-slow-btn">🐢 Nghe chậm 0.75x</button>
            <button type="button" class="fc-ex-quick-pill" id="bu-dict-reveal-btn">${st.revealed ? '🙈 Ẩn gợi ý' : '💡 Gợi ý nghĩa'}</button>
          </div>
          ${st.revealed && item.vi ? `<div class="bu-hint-box">Nghĩa tiếng Việt: <strong>${escapeHtml(item.vi)}</strong></div>` : ''}
          <textarea id="bu-dict-input" class="bu-textarea" rows="2" placeholder="Gõ lại chính xác câu tiếng Anh bạn vừa nghe...">${escapeHtml(st.input)}</textarea>
          <div class="bu-actions">
            <button type="button" class="btn-3d btn-green btn-sm" id="bu-dict-check-btn">✓ Kiểm tra</button>
            <button type="button" class="fc-ex-quick-pill" id="bu-dict-next-btn">${st.idx + 1 >= st.items.length ? 'Hoàn thành →' : 'Câu tiếp →'}</button>
          </div>
          ${st.result ? `
            <div class="bu-feedback is-${st.result.passed ? 'good' : 'warn'}">
              <div><strong>${st.result.passed ? '✅ Chuẩn xác!' : '⚡ Gần đúng rồi:'}</strong> Khớp ${st.result.matchedCount}/${st.result.totalCount} từ (${st.result.scorePct}%)</div>
              ${renderDiffTokensHtml(st.result.tokens)}
              <div class="bu-answer-line">Câu gốc: <strong>${escapeHtml(item.en)}</strong>${item.vi ? ` — <em>${escapeHtml(item.vi)}</em>` : ''}</div>
            </div>` : ''}
        </div>
      </section>`;
  }

  if (activeMode === 'shadowing') {
    const st = ensureBuPool('shadowing', deck);
    const micSupported = isSpeechRecSupported();
    if (st.done || !st.items.length) {
      const pct = st.items.length ? Math.round((st.score / st.items.length) * 100) : 0;
      return `
        <section class="card fc-ex-card stack-md">
          ${modeBar}
          <div class="bu-panel bu-summary">
            <div style="font-size:38px;">🎙️</div>
            <h3>Hoàn thành phiên Đọc nhại (Shadowing)!</h3>
            <p class="muted">Đạt <strong>${st.score}/${st.items.length}</strong> câu phát âm rõ (${pct}%).</p>
            <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-shad-restart-btn">🔄 Luyện 8 câu mới</button>
          </div>
        </section>`;
    }
    const item = st.items[st.idx];
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="bu-panel stack-sm">
          <div class="bu-head">
            <span class="badge badge-indigo">🎙️ Đọc nhại · Câu ${st.idx + 1}/${st.items.length}</span>
            <span class="badge badge-slate">${escapeHtml(item.source)}</span>
          </div>
          <div class="bu-target-card">
            <div class="bu-target-en">${escapeHtml(item.en)}</div>
            ${item.vi ? `<div class="bu-target-vi">${escapeHtml(item.vi)}</div>` : ''}
          </div>
          <div class="bu-audio-row">
            <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-shad-play-btn">🔊 Nghe giọng mẫu</button>
            <button type="button" class="fc-ex-quick-pill" id="bu-shad-slow-btn">🐢 Chậm 0.75x</button>
            <button type="button" class="bu-mic-btn ${st.listening ? 'is-recording' : ''}" id="bu-shad-mic-btn" ${micSupported ? '' : 'disabled'}>
              ${st.listening ? '⏹️ Đang nghe... (bấm để dừng)' : '🎙️ Bấm để đọc nhại'}
            </button>
          </div>
          ${!micSupported ? '<div class="bu-hint-box">⚠️ Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói (Web Speech API). Sếp dùng Chrome hoặc Safari bản mới để bấm mic đọc nhại nhé.</div>' : ''}
          ${st.transcript ? `<div class="bu-transcript-box">Máy nghe được: <strong>"${escapeHtml(st.transcript)}"</strong></div>` : ''}
          ${st.result ? `
            <div class="bu-feedback is-${st.result.passed ? 'good' : 'warn'}">
              <div><strong>${st.result.passed ? '✅ Phát âm rất rõ!' : '⚡ Đọc lại chậm hơn chút nhé:'}</strong> Độ khớp ${st.result.scorePct}% (${st.result.matchedCount}/${st.result.totalCount} từ)</div>
              ${renderDiffTokensHtml(st.result.tokens)}
            </div>` : ''}
          <div class="bu-actions">
            <button type="button" class="fc-ex-quick-pill" id="bu-shad-next-btn">${st.idx + 1 >= st.items.length ? 'Hoàn thành →' : 'Câu tiếp →'}</button>
          </div>
        </div>
      </section>`;
  }

  const mb = buState.miniB1;
  const ex = mb.exam;
  if (!ex) {
    const recent = (state.miniB1History || []).slice(0, 3);
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="bu-panel stack-sm">
          <div class="bu-head">
            <span class="badge badge-indigo">🏆 Thi thử Mini B1 · 15 câu · 15 phút</span>
          </div>
          <p class="muted" style="margin:0;">Đề tổng hợp 3 kỹ năng (Từ vựng · Ngữ cảnh Collocation · Tự luận câu B1) theo đúng từng chặng Review 3 Unit của <em>Destination B1</em>.</p>
          <div class="bu-stage-row">
            <label for="bu-b1-stage-select" style="font-weight:700;font-size:13px;">Chọn chặng Review:</label>
            <select id="bu-b1-stage-select" class="bu-select">
              ${REVIEW_STAGES.map(s => `<option value="${s.id}" ${mb.stageId === s.id ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('')}
            </select>
            <button type="button" class="btn-3d btn-green btn-sm" id="bu-b1-start-btn">🚀 Bắt đầu thi (15:00)</button>
          </div>
          ${recent.length ? `
            <div class="bu-history-box">
              <div style="font-size:12px;font-weight:700;margin-bottom:6px;">📜 Kết quả gần đây:</div>
              ${recent.map(h => `<div class="bu-history-row"><span>${escapeHtml(h.stageLabel)} (${h.date})</span><strong>${h.correct}/${h.total} · ${h.pct}% · ${escapeHtml(h.band)}</strong></div>`).join('')}
            </div>` : ''}
        </div>
      </section>`;
  }

  if (ex.finished && mb.report) {
    const rep = mb.report;
    return `
      <section class="card fc-ex-card stack-md">
        ${modeBar}
        <div class="bu-panel stack-sm">
          <div class="bu-head">
            <span class="badge badge-indigo">${escapeHtml(ex.stageLabel)}</span>
            <span class="badge badge-${rep.band.tone === 'good' ? 'green' : rep.band.tone === 'ok' ? 'indigo' : 'amber'}">${escapeHtml(rep.band.code)}</span>
          </div>
          <h3 style="margin:4px 0;">Kết quả: ${rep.correct} / ${rep.total} câu đúng (${rep.pct}%)</h3>
          <div class="bu-skill-list">
            ${rep.skills.map(sk => `<div class="bu-skill-pill">${escapeHtml(sk.skill)}: <strong>${sk.correct}/${sk.total}</strong></div>`).join('')}
          </div>
          ${rep.wrongList.length ? `
            <div class="bu-wrong-review">
              <div style="font-weight:700;font-size:13px;margin-bottom:6px;">🔍 Câu cần ôn lại (${rep.wrongList.length}):</div>
              ${rep.wrongList.slice(0, 8).map(w => `
                <div class="bu-wrong-item">
                  <div class="bu-wrong-q">${escapeHtml(w.prompt)}</div>
                  <div class="bu-wrong-a">Bạn chọn/viết: <span class="is-bad">${escapeHtml(w.userAns)}</span> → Đáp án: <strong class="is-ok">${escapeHtml(w.answer)}</strong></div>
                </div>`).join('')}
            </div>` : '<div class="bu-feedback is-good"><strong>🎉 Tuyệt đối 100%! Không sai câu nào.</strong></div>'}
          <div class="bu-actions">
            <button type="button" class="btn-3d btn-indigo btn-sm" id="bu-b1-reset-btn">🔄 Chọn chặng thi mới</button>
          </div>
        </div>
      </section>`;
  }

  const q = ex.questions[ex.idx];
  const curAns = ex.answers[q.id] || '';
  const mm = String(Math.floor((ex.remainingSec || 0) / 60)).padStart(2, '0');
  const ss = String((ex.remainingSec || 0) % 60).padStart(2, '0');
  return `
    <section class="card fc-ex-card stack-md">
      ${modeBar}
      <div class="bu-panel stack-sm">
        <div class="bu-head">
          <span class="badge badge-indigo">Câu ${ex.idx + 1}/${ex.questions.length} · ${escapeHtml(q.skill)}</span>
          <span class="bu-exam-timer">⏱️ <strong id="bu-exam-timer-val">${mm}:${ss}</strong></span>
        </div>
        <div class="bu-target-card">
          <div class="bu-target-en">${escapeHtml(q.prompt)}</div>
          ${q.sub ? `<div class="bu-target-vi">${escapeHtml(q.sub)}</div>` : ''}
        </div>
        ${q.kind === 'mcq' ? `
          <div class="bu-mcq-grid">
            ${q.options.map((opt, oi) => `<button type="button" class="bu-mcq-opt ${curAns === opt ? 'is-selected' : ''}" data-bu-b1-opt="${oi}">${escapeHtml(opt)}</button>`).join('')}
          </div>` : `
          <input type="text" id="bu-b1-text-input" class="bu-text-input" value="${escapeHtml(curAns)}" placeholder="${q.kind === 'fill' ? 'Nhập từ tiếng Anh...' : 'Viết câu tiếng Anh hoàn chỉnh...'}" autocomplete="off" />`}
        <div class="bu-actions">
          <button type="button" class="fc-ex-quick-pill" id="bu-b1-prev-btn" ${ex.idx === 0 ? 'disabled' : ''}>← Câu trước</button>
          ${ex.idx + 1 < ex.questions.length
            ? '<button type="button" class="btn-3d btn-indigo btn-sm" id="bu-b1-next-btn">Câu tiếp →</button>'
            : '<button type="button" class="btn-3d btn-green btn-sm" id="bu-b1-submit-btn">✓ Nộp bài &amp; Chấm điểm</button>'}
          <button type="button" class="fc-ex-quick-pill" id="bu-b1-submit-early-btn">Nộp sớm</button>
        </div>
      </div>
    </section>`;
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (!t || ui.tab !== 'exercises') return;

  if (t.closest('#bu-dict-play-btn')) {
    const it = buState.dictation.items[buState.dictation.idx];
    if (it) speakEnglish(it.en, state.speechRate || ENGLISH_SPEECH_RATE);
    return;
  }
  if (t.closest('#bu-dict-slow-btn')) {
    const it = buState.dictation.items[buState.dictation.idx];
    if (it) speakEnglish(it.en, 0.75);
    return;
  }
  if (t.closest('#bu-dict-reveal-btn')) {
    buState.dictation.input = document.getElementById('bu-dict-input')?.value || buState.dictation.input;
    buState.dictation.revealed = !buState.dictation.revealed;
    updateExerciseInPlace();
    return;
  }
  if (t.closest('#bu-dict-check-btn')) {
    const it = buState.dictation.items[buState.dictation.idx];
    if (!it) return;
    const val = document.getElementById('bu-dict-input')?.value || '';
    buState.dictation.input = val;
    const wasChecked = !!buState.dictation.result;
    const res = compareSpeechOrDictation(val, it.en);
    buState.dictation.result = res;
    if (!wasChecked && res.passed) {
      buState.dictation.score += 1;
      awardXp(8);
      playSound('correct', state.soundEnabled);
    } else if (!res.passed) {
      playSound('wrong', state.soundEnabled);
    }
    updateExerciseInPlace();
    return;
  }
  if (t.closest('#bu-dict-next-btn')) {
    const st = buState.dictation;
    if (st.idx + 1 >= st.items.length) { st.done = true; saveState(); if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true }); } // v186-bu-done
    else { st.idx += 1; st.input = ''; st.result = null; st.revealed = false; }
    updateExerciseInPlace();
    if (!st.done && st.items[st.idx]) speakEnglish(st.items[st.idx].en, state.speechRate || ENGLISH_SPEECH_RATE);
    return;
  }
  if (t.closest('#bu-dict-restart-btn')) {
    buState.dictation.items = [];
    updateExerciseInPlace();
    return;
  }

  if (t.closest('#bu-shad-play-btn')) {
    const it = buState.shadowing.items[buState.shadowing.idx];
    if (it) speakEnglish(it.en, state.speechRate || ENGLISH_SPEECH_RATE);
    return;
  }
  if (t.closest('#bu-shad-slow-btn')) {
    const it = buState.shadowing.items[buState.shadowing.idx];
    if (it) speakEnglish(it.en, 0.75);
    return;
  }
  if (t.closest('#bu-shad-mic-btn')) {
    const st = buState.shadowing;
    const it = st.items[st.idx];
    if (!it || !isSpeechRecSupported()) return;
    if (st.listening) {
      try { stopVoiceCapture(); } catch (__e) { globalThis.__hinoDiag?.('shadowing', __e); }
      st.listening = false;
      updateExerciseInPlace();
      return;
    }
    st.listening = true;
    st.transcript = '';
    updateExerciseInPlace();
    startVoiceCapture({
      lang: 'en-US',
      onInterim: (txt) => { st.transcript = txt; const b = document.querySelector('.bu-transcript-box strong'); if (b) b.textContent = `"${txt}"`; },
      onFinal: (txt) => {
        st.listening = false;
        st.transcript = txt || st.transcript;
        const wasPassed = st.result?.passed;
        st.result = compareSpeechOrDictation(st.transcript, it.en);
        if (!wasPassed && st.result.passed) {
          st.score += 1;
          awardXp(10);
          playSound('correct', state.soundEnabled);
        }
        updateExerciseInPlace();
      },
      onError: (err) => {
        globalThis.__hinoDiag?.('shadowing-mic', err);
        st.listening = false;
        showToast('⚠️ Chưa thu được giọng nói — kiểm tra quyền Micro rồi thử lại.');
        updateExerciseInPlace();
      }
    });
    return;
  }
  if (t.closest('#bu-shad-next-btn')) {
    const st = buState.shadowing;
    if (st.listening) { try { stopVoiceCapture(); } catch (__e) { globalThis.__hinoDiag?.('shadowing', __e); } st.listening = false; }
    if (st.idx + 1 >= st.items.length) { st.done = true; saveState(); if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true }); } // v186-bu-done
    else { st.idx += 1; st.transcript = ''; st.result = null; }
    updateExerciseInPlace();
    return;
  }
  if (t.closest('#bu-shad-restart-btn')) {
    buState.shadowing.items = [];
    updateExerciseInPlace();
    return;
  }

  if (t.closest('#bu-b1-start-btn')) {
    const sel = document.getElementById('bu-b1-stage-select');
    if (sel) buState.miniB1.stageId = sel.value;
    buState.miniB1.exam = buildMiniB1Exam(buState.miniB1.stageId, expandVocabToSenseItems(getAllVocab()), 15);
    buState.miniB1.report = null;
    startMiniB1Timer();
    updateExerciseInPlace();
    return;
  }
  const b1Opt = t.closest('[data-bu-b1-opt]');
  if (b1Opt && buState.miniB1.exam && !buState.miniB1.exam.finished) {
    const ex = buState.miniB1.exam;
    const q = ex.questions[ex.idx];
    const optVal = q?.options?.[Number(b1Opt.dataset.buB1Opt)];
    if (q && optVal !== undefined) {
      ex.answers[q.id] = optVal;
      playSound('click', state.soundEnabled);
      updateExerciseInPlace();
    }
    return;
  }
  if (t.closest('#bu-b1-prev-btn') && buState.miniB1.exam) {
    const ex = buState.miniB1.exam;
    const inp = document.getElementById('bu-b1-text-input');
    if (inp) ex.answers[ex.questions[ex.idx].id] = inp.value;
    ex.idx = Math.max(0, ex.idx - 1);
    updateExerciseInPlace();
    return;
  }
  if (t.closest('#bu-b1-next-btn') && buState.miniB1.exam) {
    const ex = buState.miniB1.exam;
    const inp = document.getElementById('bu-b1-text-input');
    if (inp) ex.answers[ex.questions[ex.idx].id] = inp.value;
    ex.idx = Math.min(ex.questions.length - 1, ex.idx + 1);
    updateExerciseInPlace();
    return;
  }
  if (t.closest('#bu-b1-submit-btn') || t.closest('#bu-b1-submit-early-btn')) {
    const ex = buState.miniB1.exam;
    if (ex) {
      const inp = document.getElementById('bu-b1-text-input');
      if (inp) ex.answers[ex.questions[ex.idx].id] = inp.value;
      finishMiniB1ExamNow();
    }
    return;
  }
  if (t.closest('#bu-b1-reset-btn')) {
    stopMiniB1Timer();
    buState.miniB1.exam = null;
    buState.miniB1.report = null;
    updateExerciseInPlace();
    return;
  }
});

// v184: Initialize bilingual VI/EN UI Chrome Switcher
try { initUiI18n(); } catch (__e) { globalThis.__hinoDiag?.('ui-i18n-init', __e); }

// v186-pageshow-cloud-pull: Wake-up sync for iPhone Safari / Zalo WebView BFCache + UI lang sync
if (typeof window !== 'undefined') {
  window.addEventListener('pageshow', (ev) => {
    if (ev.persisted && activeAccount?.mode === 'cloud') {
      triggerAccountCloudPull(true);
    }
  });
  document.getElementById('header-lang-btn')?.addEventListener('click', () => {
    setTimeout(() => {
      try {
        state.uiLang = getUiLang();
        saveState();
        if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
      } catch (__e) { globalThis.__hinoDiag?.('lang-cloud-sync', __e); }
    }, 30);
  });
}


function initHomeWorldMap360() {
  const vp = document.getElementById('hino-world-map-viewport');
  const stage = document.getElementById('hino-world-map-stage');
  const nodesWrap = document.getElementById('hino-wm-nodes');
  const fogGroup = document.getElementById('hino-wm-fog-circles');
  const trailUnlocked = document.getElementById('hino-wm-trail-unlocked');
  const trailUnlockedGlow = document.getElementById('hino-wm-trail-unlocked-glow');
  const trailUnlockedSpark = document.getElementById('hino-wm-trail-unlocked-spark');
  const trailLocked = document.getElementById('hino-wm-trail-locked');
  const trailLockedBg = document.getElementById('hino-wm-trail-locked-bg');
  if (!vp || !stage || !nodesWrap || !fogGroup) return;

  const W = 1600, H = 900;
  const unlockedCh = Math.max(1, parseInt(vp.dataset.unlockedCh || '1', 10));
  const NODES = [
    { ch: 1,  label: 'C1',  realm: 'Vùng 1 · Thung lũng Xanh A2+',     x: 224,  y: 780, r: 235 },
    { ch: 2,  label: 'C2',  realm: 'Vùng 1 · Thung lũng Xanh A2+',     x: 542,  y: 584, r: 235 },
    { ch: 3,  label: 'C3',  realm: 'Vùng 1 · Thung lũng Xanh A2+',     x: 706,  y: 642, r: 235 },
    { ch: 4,  label: 'C4',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 822,  y: 732, r: 240 },
    { ch: 5,  label: 'C5',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1000, y: 776, r: 240 },
    { ch: 6,  label: 'C6',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1374, y: 598, r: 240 },
    { ch: 7,  label: 'C7',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1192, y: 496, r: 240 },
    { ch: 8,  label: 'C8',  realm: 'Vùng 2 · Cao nguyên Hoa Đào B1',   x: 1016, y: 498, r: 240 },
    { ch: 9,  label: 'C9',  realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 738,  y: 416, r: 245 },
    { ch: 10, label: 'C10', realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 560,  y: 300, r: 245 },
    { ch: 11, label: 'C11', realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 768,  y: 198, r: 245 },
    { ch: 12, label: 'C12', realm: 'Vùng 3 · Đỉnh Núi Tuyết B1+',      x: 920,  y: 254, r: 245 },
    { ch: 13, label: '5.0', realm: 'Vùng 4 · Thành Trì Hoàng Kim 5.0', x: 1166, y: 364, r: 265, isGoal: true }
  ];

  // Exact cobblestone road centerline waypoints for smooth Catmull-Rom Cubic Bezier curves
  const ROAD_SEGMENTS = {
    1:  [[224,780],[282,742],[322,686],[382,628],[446,596],[496,586],[542,584]],
    2:  [[542,584],[608,592],[662,616],[706,642]],
    3:  [[706,642],[762,688],[822,732]],
    4:  [[822,732],[906,766],[1000,776]],
    5:  [[1000,776],[1100,766],[1186,734],[1248,684],[1338,650],[1370,626],[1374,598]],
    6:  [[1374,598],[1350,544],[1290,514],[1192,496]],
    7:  [[1192,496],[1104,498],[1016,498]],
    8:  [[1016,498],[924,486],[840,460],[738,416]],
    9:  [[738,416],[646,380],[582,342],[560,300]],
    10: [[560,300],[576,250],[648,214],[768,198]],
    11: [[768,198],[858,214],[920,254]],
    12: [[920,254],[992,306],[1076,348],[1166,364]]
  };

  const buildRoadPts = (maxCh) => {
    const pts = [];
    for (let ch = 1; ch < maxCh; ch++) {
      const seg = ROAD_SEGMENTS[ch];
      if (!seg) continue;
      if (pts.length) pts.push(...seg.slice(1));
      else pts.push(...seg);
    }
    return pts;
  };
  const catmullRomToSvg = (pts) => {
    if (pts.length < 2) return '';
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1x = +(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1);
      const c1y = +(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1);
      const c2x = +(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1);
      const c2y = +(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1);
      d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
    }
    return d;
  };

  fogGroup.innerHTML = NODES.filter(n => n.ch <= unlockedCh).map(n =>
    `<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="url(#hinoFogBrush)" />`
  ).join('');

  const lockedD = catmullRomToSvg(buildRoadPts(13));
  const unlockedD = catmullRomToSvg(buildRoadPts(Math.min(13, unlockedCh)));
  if (trailLockedBg) trailLockedBg.setAttribute('d', lockedD);
  if (trailLocked) trailLocked.setAttribute('d', lockedD);
  if (trailUnlockedGlow) trailUnlockedGlow.setAttribute('d', unlockedD);
  if (trailUnlocked) trailUnlocked.setAttribute('d', unlockedD);
  if (trailUnlockedSpark) trailUnlockedSpark.setAttribute('d', unlockedD);

  nodesWrap.innerHTML = NODES.map(n => {
    const isDone = n.ch < unlockedCh;
    const isCur = n.ch === unlockedCh;
    const cls = isDone ? 'is-done' : isCur ? 'is-cur' : 'is-lock';
    const icon = n.isGoal ? '🏆' : isDone ? '✓' : isCur ? '★' : '🔒';
    return `
      <button type="button" class="hino-wm-node ${cls}" data-wm-ch="${n.ch}" data-jump-chapter="${Math.min(12, n.ch)}" style="left:${(n.x / W) * 100}%;top:${(n.y / H) * 100}%;" title="${n.label} · ${n.realm}">
        <span class="hino-wm-tile">${icon}</span>
        <span class="hino-wm-lbl">${n.label}</span>
      </button>
    `;
  }).join('');

  const getFitScale = () => {
    const vw = vp.clientWidth || 760;
    const vh = vp.clientHeight || 428;
    return Math.min(vw / W, vh / H);
  };
  let scale = getFitScale();
  let tx = 0, ty = 0;
  const focusNode = NODES.find(n => n.ch === unlockedCh) || NODES[0];
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const applyTransform = () => {
    const vw = vp.clientWidth || 760;
    const vh = vp.clientHeight || 428;
    const minScale = getFitScale();
    scale = clamp(scale, minScale, 1.85);
    const sw = W * scale;
    const sh = H * scale;
    if (sw <= vw) {
      tx = (vw - sw) / 2;
    } else {
      tx = clamp(tx, vw - sw, 0);
    }
    if (sh <= vh) {
      ty = (vh - sh) / 2;
    } else {
      ty = clamp(ty, vh - sh, 0);
    }
    stage.style.transformOrigin = '0 0';
    stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
  };

  const zoomAtCenter = (delta) => {
    const vw = vp.clientWidth || 760;
    const vh = vp.clientHeight || 428;
    const oldScale = scale;
    const nextScale = clamp(oldScale + delta, getFitScale(), 1.85);
    if (nextScale === oldScale) return;
    const cx = (vw / 2 - tx) / oldScale;
    const cy = (vh / 2 - ty) / oldScale;
    scale = nextScale;
    tx = vw / 2 - cx * scale;
    ty = vh / 2 - cy * scale;
    applyTransform();
  };

  const focusCurrentStage = () => {
    scale = Math.min(1.85, Math.max(getFitScale() * 1.55, 0.78));
    const vw = vp.clientWidth || 760;
    const vh = vp.clientHeight || 428;
    tx = vw / 2 - focusNode.x * scale;
    ty = vh / 2 - focusNode.y * scale;
    applyTransform();
  };
  focusCurrentStage();

  let dragging = false, activePtr = null, sx = 0, sy = 0, stx = 0, sty = 0;
  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    e.preventDefault();
    dragging = true;
    activePtr = e.pointerId;
    sx = e.clientX; sy = e.clientY; stx = tx; sty = ty;
    vp.classList.add('is-dragging');
    try { vp.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const onPointerMove = (e) => {
    if (!dragging || e.pointerId !== activePtr) return;
    e.preventDefault();
    tx = stx + (e.clientX - sx);
    ty = sty + (e.clientY - sy);
    applyTransform();
  };
  const onPointerUp = (e) => {
    if (e.pointerId !== activePtr) return;
    dragging = false;
    activePtr = null;
    vp.classList.remove('is-dragging');
    try { vp.releasePointerCapture(e.pointerId); } catch (_) {}
  };

  if (window._hinoWmAbort) window._hinoWmAbort.abort();
  const ac = new AbortController();
  window._hinoWmAbort = ac;
  const sig = ac.signal;
  vp.addEventListener('pointerdown', onPointerDown, { signal: sig });
  vp.addEventListener('pointermove', onPointerMove, { signal: sig });
  vp.addEventListener('pointerup', onPointerUp, { signal: sig });
  vp.addEventListener('pointercancel', onPointerUp, { signal: sig });
  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomAtCenter(e.deltaY < 0 ? 0.14 : -0.14);
  }, { passive: false, signal: sig });
  window.addEventListener('resize', () => applyTransform(), { signal: sig });

  document.getElementById('hino-wm-zoom-in')?.addEventListener('click', () => zoomAtCenter(0.18), { signal: sig });
  document.getElementById('hino-wm-zoom-out')?.addEventListener('click', () => zoomAtCenter(-0.18), { signal: sig });
  document.getElementById('hino-wm-reset')?.addEventListener('click', () => focusCurrentStage(), { signal: sig });
}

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
} from './ai-coach.js?v=fix-236';
import { ENGLISH_SPEECH_RATE, playSound, speakEnglish, stopSpeaking, prefetchEnglishSpeech, speakShadowing, spawnXpBubble, launchConfetti, setVoiceVolume, setSfxVolume, getSavedTtsModel, saveTtsModel, resetAiTtsCooldown, reactivateAiTts, muteAiTtsFallbackNotice } from './sound-fx.js?v=fix-237';
import { getActiveArcadeCheckpoint, mountMeteorBlaster, mountVocabSnake, mountMemoryFlip, stopActiveArcadeGame } from './arcade-games.js?v=home-preview-4';
import { mountLivingWorld, cheerBino, celebrateChestUnlock, COLLECTIBLE_STICKERS, initMarginVocabRail, refreshMarginVocabCards, getCornerCapySrc, getActiveVietnamTheme, renderCapyAccessories, refreshCapyAccessories, renderSeasonVectorIcon } from './living-world.js?v=fix-237';
import { BUILTIN_BOOK_META, savePdfToIndexedDB, deletePdfFromIndexedDB, getPdfMeta, renderPdfPageToCanvas } from './pdf-store.js?v=fix-226';
import {
  isCloudSyncEnabled, isCloudPasswordAuthDisabled,
  getSavedAccountSession, normalizeUsername, validateUsername, validatePassword,
  getCachedAccountProgressSync, saveCachedAccountProgressSync, popLegacyGmailProgressIfAny,
  registerWebAccount, loginWebAccount, changeWebAccountPassword, signOutAccount,
  loadAccountProgress, commitAccountProgress, pullLatestCloudProgress, listKnownDeviceAccounts,
  mergeProgressSnapshots, getLastCloudLoadStatus
} from './cloud-auth.js?v=fix-236';
import { expandEnglishContractions, canonicalizeEssayTokens, evaluateEssayLocally } from './essay-grader.js?v=fix-226';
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
} from './big-update-kit.js?v=fix-226';
import { bindPdfBoxAutoFitCore, renderCurrentPdfCanvasCore, renderPdfStudyView } from './pdf-viewer.js?v=fix-226';
import {
  REVIEW_STAGES,
  compareSpeechOrDictation,
  buildListeningSpeakingPool,
  buildMiniB1Exam,
  gradeMiniB1Exam,
  computePaceForecast
} from './big-update-modes.js?v=fix-235';
import { initUiI18n, setUiLang, getUiLang } from './ui-i18n.js?v=fix-226';
import { initTelemetry } from './modules/telemetry.js?v=fix-226';
import { registerDocClick } from './modules/event-router.js?v=fix-226';
import { buildSafeCloudAiConfig } from './modules/state-store.js?v=fix-226';
import { initPdfHandPanAndWheelZoom } from './modules/book-pan-zoom.js?v=fix-226';
import { createCommUi } from './modules/comm-ui.js?v=fix-226';
import { createVocabUi } from './modules/vocab-ui.js?v=fix-236';
import { createExercisesUi } from './modules/exercises-ui.js?v=fix-238';
import { createSettingsUi } from './modules/settings-ui.js?v=fix-226';
import { createHomeBookUi } from './modules/home-book-ui.js?v=fix-226';
import { createVocabDrillUi, VOCAB_DRILL_STREAK_TARGET } from './modules/vocab-drill-ui.js?v=fix-230';
import { initAiQuotaHud } from './modules/ai-quota-hud.js?v=fix-236';
initTelemetry();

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
  heroCapySrc: 'assets/capy-idle/08-hoc-bai.webp?v=fix-226',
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
  fcDrillSubMode: 'auto',
  fcDrillRound: null,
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
  const localModel = (getSavedGeminiModel() || '').trim();
  const localTts = (getSavedTtsModel() || '').trim();
  // v219 SECURITY: Never persist plaintext geminiApiKey to Firestore; only sync model preferences
  const res = buildSafeCloudAiConfig(state.aiConfig, { localModel, localTts, forceTouch });
  if (res.changed) {
    state.aiConfig = res.aiConfig;
  }
  return res.changed;
}

function applyStateAiConfigToLocal(st = state) {
  const cfg = st?.aiConfig && typeof st.aiConfig === 'object' ? st.aiConfig : null;
  if (!cfg) return;
  const localModel = (getSavedGeminiModel() || '').trim();
  const localTts = (getSavedTtsModel() || '').trim();
  if (cfg.geminiModel && !isInvalidPresetGeminiModel(cfg.geminiModel) && cfg.geminiModel !== localModel) {
    saveGeminiModel(cfg.geminiModel);
  }
  if (cfg.geminiTtsModel && cfg.geminiTtsModel !== localTts) {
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
    if (document.hidden) return;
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

// [v222 modularized -> js/modules/settings-ui.js: renderAccountAuthModal]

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

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: upsertVocabWordWithSenses]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: upsertVocabWordOrSense]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: removeExtraSenseFromWord]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getAllVocab]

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

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getTipDom]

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

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: syncNwPrimaryBadge]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderNwExtraSensePanels]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderPosChips]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: setTipSubmitBusy]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: flashFilledField]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: runAiTipSuggestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: runReverseViToEnSuggestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: scheduleReverseViToEnSuggestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: runRegenerateTipOnly]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: scheduleAiTipSuggestion]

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

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: pickNextGhostSuggestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: applyGhostPlaceholders]


// v167: Side-panel live duplicate & typo checker inside #add-word-modal
// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: nwLevenshtein]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: findDuplicateVocabMatches]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderNwDupSidePanel]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: openCaptureConfirmModal]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: openWordModal]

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
  const isDark = state.theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    const nextIcon = isDark ? 'sun' : 'moon';
    if (btn.dataset.lucideCurrent !== nextIcon || !btn.querySelector('svg')) {
      btn.dataset.lucideCurrent = nextIcon;
      btn.innerHTML = `<i data-lucide="${nextIcon}" width="18" height="18"></i>`;
    }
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
    if (btn.dataset.lucideCurrent !== iconName || !btn.querySelector('svg')) {
      btn.dataset.lucideCurrent = iconName;
      btn.innerHTML = `<i data-lucide="${iconName}" width="18" height="18"></i>`;
    }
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
  path: 'assets/capy-laptop-nobg.webp',
  pdfstudy: 'assets/capy-study-nobg.webp',
  comm: 'assets/capy-laptop-nobg.webp',
  idioms: 'assets/capy-camera-nobg.webp',
  flashcards: 'assets/capy-camera-nobg.webp',
  exercises: 'assets/capy-study-nobg.webp',
  practice: 'assets/capy-chef-nobg.webp',
  errors: 'assets/capy-study-nobg.webp'
};

const CAPY_GALLERY = [
  'assets/capy-idle/01-uong-nuoc.webp?v=fix-226',
  'assets/capy-idle/02-an-ga.webp?v=fix-226',
  'assets/capy-idle/03-nang-ly.webp?v=fix-226',
  'assets/capy-idle/04-lap-lanh.webp?v=fix-226',
  'assets/capy-idle/05-ve.webp?v=fix-226',
  'assets/capy-idle/06-deo-tai-nghe.webp?v=fix-226',
  'assets/capy-idle/07-lam-banh.webp?v=fix-226',
  'assets/capy-idle/08-hoc-bai.webp?v=fix-226',
  'assets/capy-idle/09-laptop-va-ly.webp?v=fix-226',
  'assets/capy-idle/10-chup-anh.webp?v=fix-226'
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
    if (document.hidden) return;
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
    const existingTabs = desktop.querySelectorAll(':scope > button.nav-tab[data-tab]');
    if (existingTabs.length === 7) {
      existingTabs.forEach(btn => {
        const isActive = btn.dataset.tab === ui.tab;
        btn.classList.toggle('active', isActive);
        if (isActive) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
    } else {
      const orderedIds = ['path', 'pdfstudy', 'flashcards', 'exercises', 'comm', 'situations', 'idioms'];
      const orderedNav = orderedIds.map(id => NAV_ITEMS.find(it => it.id === id)).filter(Boolean);
      desktop.innerHTML = orderedNav.map(item => `
        <button type="button" class="nav-tab ${ui.tab === item.id ? 'active' : ''}" data-tab="${item.id}" ${ui.tab === item.id ? 'aria-current="page"' : ''}>
          <i data-lucide="${item.icon}" width="17" height="17" aria-hidden="true"></i>
          <span>${item.short || item.label}</span>
        </button>
      `).join('');
    }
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
  laptop: 'assets/capy-laptop-nobg.webp',
  study: 'assets/capy-study-nobg.webp',
  camera: 'assets/capy-camera-nobg.webp',
  chef: 'assets/capy-chef-nobg.webp'
};

// [v222 modularized -> js/modules/home-book-ui.js: capyMini]

// [v222 modularized -> js/modules/home-book-ui.js: renderDailyQuestsCard]


// [v222 modularized -> js/modules/home-book-ui.js: renderWeeklyProgressChart]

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
  1: 'assets/ranks/ach-capy.webp?v=fix-226',
  2: 'assets/ranks/rank-shield.webp?v=fix-226',
  3: 'assets/ranks/rank-target.webp?v=fix-226',
  4: 'assets/ranks/rank-flame.webp?v=fix-226',
  5: 'assets/ranks/rank-bolt.webp?v=fix-226',
  6: 'assets/ranks/rank-crown.webp?v=fix-226',
  7: 'assets/ranks/ach-laurel.webp?v=fix-226',
  8: 'assets/ranks/ach-grad.webp?v=fix-226',
  9: 'assets/ranks/ach-gem.webp?v=fix-226',
  10: 'assets/ranks/ach-rocket.webp?v=fix-226',
  11: 'assets/ranks/rank-trophy.webp?v=fix-226',
  12: 'assets/ranks/ach-star.webp?v=fix-226',
  13: 'assets/ranks/ach-dragon.webp?v=fix-226',
  14: 'assets/ranks/ach-capyking.webp?v=fix-226'
};

// [v222 modularized -> js/modules/home-book-ui.js: renderHonorShieldSvg]

// [v222 modularized -> js/modules/home-book-ui.js: renderHomeShortcuts]

// [v222 modularized -> js/modules/home-book-ui.js: renderHomeVipBannerRow]

// [v222 modularized -> js/modules/home-book-ui.js: renderHomeChapter]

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

// [v222 modularized -> js/modules/comm-ui.js: stopScenarioVoice]

// [v222 modularized -> js/modules/comm-ui.js: createSituationSession]

// [v222 modularized -> js/modules/comm-ui.js: ensureSituationSession]

// [v222 modularized -> js/modules/comm-ui.js: pickRandomSituation]

// [v222 modularized -> js/modules/comm-ui.js: buildOfflineSituationEvaluation]

// [v222 modularized -> js/modules/comm-ui.js: runSituationTurnRequest]

// [v222 modularized -> js/modules/comm-ui.js: submitScenarioAnswer]

// [v222 modularized -> js/modules/comm-ui.js: startScenarioVoiceRecording]

// [v222 modularized -> js/modules/comm-ui.js: renderScenarioEvaluation]

// [v222 modularized -> js/modules/comm-ui.js: renderSituations]

// [v222 modularized -> js/modules/home-book-ui.js: renderDailyPath]

/* ============================================================================
   TAB 2: PAGE-BY-PAGE SMART BOOK STUDIO (ALL 256 PAGES — CASE 1, CASE 2, CASE 3)
   ============================================================================ */
// [v222 modularized -> js/modules/home-book-ui.js: renderTabHeroBanner]

// [v222 modularized -> js/modules/home-book-ui.js: renderPdfStudy]

// [v222 modularized -> js/modules/home-book-ui.js: splitOutsideParens]

// [v222 modularized -> js/modules/home-book-ui.js: splitSentencesOutsideParens]

// [v222 modularized -> js/modules/home-book-ui.js: renderTheoryCardBody]

// CASE 1: THEORY PAGE — Vietnamese Grammar/Vocab Explanation + Practical Real-Life Examples + Quick 3Q Check
// [v222 modularized -> js/modules/home-book-ui.js: renderTheoryPagePanel]

// CASE 2: EXERCISE PAGE — Answer-Input-Only Grid matching ONLY exercises on pageNum, Grade & Auto-Correct!
// [v222 modularized -> js/modules/home-book-ui.js: renderExercisePagePanel]

// [v222 modularized -> js/modules/home-book-ui.js: renderNotesPanel]

// [v222 modularized -> js/modules/home-book-ui.js: renderQuickCapturePanel]

/* ============================================================================
   TAB 3: TIẾNG ANH GIAO TIẾP HẰNG NGÀY & VĂN PHÒNG CƠ BẢN (48 CHỦ ĐỀ + AI COACH)
   ============================================================================ */
// [v222 modularized -> js/modules/home-book-ui.js: getAiSession]

// [v222 modularized -> js/modules/comm-ui.js: renderCommReviewDetail]

// V104: Luxury Duotone Vector Icons + Faceted Crystal Diamond Watermarks for Giao tiếp (48)
// [v222 modularized -> js/modules/comm-ui.js: getCommCrystalWatermarkSvg]

// [v222 modularized -> js/modules/comm-ui.js: getCommLuxuryIconSvg]
// [v222 modularized -> js/modules/comm-ui.js: renderComm]

/* ============================================================================
   TAB EXTRA (OPTIONAL): 100 THÀNH NGỮ TIẾNG ANH (DỄ → TRUNG BÌNH → NÂNG CAO)
   ============================================================================ */
// [v222 modularized -> js/modules/comm-ui.js: getIdiomReviewItems]

// V113: Unified Color-Coded Idiom Category Meta + Filled 2-Tone Luxury SVG Icons (Synced across Filter Bar, Cards, Modal & Review)
// [v222 modularized -> js/modules/comm-ui.js: getIdiomCatMeta]


// [v222 modularized -> js/modules/comm-ui.js: renderIdioms]

// [v222 modularized -> js/modules/comm-ui.js: renderAiCoachSection]

// [v222 modularized -> js/modules/comm-ui.js: renderCommDetail]

/* ============================================================================
   TAB 4: FLASHCARDS (65 CORE WORDS + SRS)
   ============================================================================ */
// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getFilteredVocab]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: statusBadgeHtml]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getFlashcardDeck]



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

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: persistAutoExampleViToCustomVocab]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: hydrateScrambleQuestionVi]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: buildScrambleQuestion]


// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: buildEssayQuestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: makeExamQuestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: makeErrorQuestion]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: normalizeExText]

const CLOZE_BLANK_TOKEN = '__CLOZE_BLANK__';

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: buildClozeSentence]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderClozeBlankSlots]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: formatClozeLengthMeta]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderClozeSentenceHtml]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderExamPromptHtml]


// ============================================================================
// v155: ADAPTIVE SRS FREQUENCY DECAY + AUTO-MASTERY (5 STREAK) + MASTERED REVIEW (>3 WRONGS DEMOTION)
// ============================================================================
const AUTO_MASTER_STREAK_TARGET = 5;
const MASTERED_MAX_ALLOWED_WRONGS = 3; // > 3 (4th wrong) demotes back to unmastered

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getVocabMasteryStat]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: setVocabMasteryStat]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: markWordManuallyMastered]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getAdaptiveVocabWeight]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: pickWeightedUniqueVocab]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: recordVocabExerciseOutcome]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: createVocabExerciseRound]

let fcExAutoTimer = null;
let fcExAdvanceToken = 0;
// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: clearFcExAutoTimer]
// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: scheduleFcExAdvanceAfterSpeech]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: updateExerciseInPlace]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: answerVocabExerciseOption]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: submitVocabExerciseFill]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: submitVocabExerciseScramble]


// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: submitVocabExerciseEssay]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: regradeVocabExerciseEssayWithAi]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: advanceVocabExercise]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderVocabExercises]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderExercisesTab]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderFlashcards]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: formatVocabPosVi]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderFlashcardInnerHtml]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: updateFlashcardInPlace]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderFlashcardStage]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderVocabTable]

/* ============================================================================
   TAB 5: MINI-GAMES (LUYỆN TẬP)
   ============================================================================ */
// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: shuffleArr]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: getPracticePool]

// Fair-Coverage Random Shuffle: guarantees 100% of ALL words (including newly added ones)
// appear at least once within at most 10 shuffles, while keeping every round genuinely random.
// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: pickFairPracticeWords]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: initQuizRound]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: initWriteRound]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: initMatchRound]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderPractice]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderQuizGame]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderWriteGame]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderMatchGame]

/* ============================================================================
   TAB 6: SỔ LỖI & SAO LƯU JSON
   ============================================================================ */
// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: renderErrors]

/* ============================================================================
   ANSWER MATCHER & GRADING ENGINE
   ============================================================================ */
// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: normalizeAnswer]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: expandContractions]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: expandOptionalParens]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: matchBookAnswer]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: hasLowercaseEnglishPronounI]

// [v222 modularized -> js/modules/vocab-ui.js?v=fix-236: gradeExercisePage]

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

registerDocClick( async e => {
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
    if (ui.fcView === 'drill' && !ui.fcDrillRound) {
      ui.fcDrillRound = createVocabDrillRound(getAllVocab(), ui.fcDrillSubMode || 'auto');
    }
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
  const drillSubBtn = target.closest('[data-drill-submode]');
  if (drillSubBtn) {
    ui.fcDrillSubMode = drillSubBtn.dataset.drillSubmode || 'auto';
    ui.fcDrillRound = createVocabDrillRound(getAllVocab(), ui.fcDrillSubMode);
    render();
    return;
  }
  const drillOptBtn = target.closest('[data-drill-option]');
  if (drillOptBtn) {
    submitDrillOption(ui.fcDrillRound, Number(drillOptBtn.dataset.drillOption));
    return;
  }
  if (target.closest('[data-drill-submit]')) {
    const inp = document.getElementById('fc-drill-input');
    submitDrillTyping(ui.fcDrillRound, inp ? inp.value : '', false);
    return;
  }
  if (target.closest('[data-drill-skip]')) {
    submitDrillTyping(ui.fcDrillRound, '', true);
    return;
  }
  if (target.closest('[data-drill-next]')) {
    advanceDrillQuestion(ui.fcDrillRound);
    return;
  }
  const drillSpeakBtn = target.closest('[data-drill-speak]');
  if (drillSpeakBtn) {
    speakEnglish(drillSpeakBtn.dataset.drillSpeak || '');
    return;
  }
  if (target.closest('[data-drill-new-round]')) {
    ui.fcDrillRound = createVocabDrillRound(getAllVocab(), ui.fcDrillSubMode || 'auto');
    render();
    return;
  }
  if (target.closest('[data-drill-retry-missed]')) {
    const missed = ui.fcDrillRound?.missedCards || [];
    ui.fcDrillRound = createVocabDrillRound(getAllVocab(), ui.fcDrillSubMode || 'auto', missed);
    render();
    return;
  }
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
      if (activeAccount?.mode === 'cloud') commitActiveAccountNow({ silent: true });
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

// [v222 modularized -> js/modules/comm-ui.js: handleAiUserReply]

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

  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !e.defaultPrevented && ui.tab === 'flashcards' && ui.fcView === 'drill') {
    const isDrillInput = document.activeElement?.id === 'fc-drill-input';
    if (!isTyping || isDrillInput) {
      const round = ui.fcDrillRound;
      const curQ = round?.questions?.[round.index];
      if (round && !round.finished && curQ) {
        e.preventDefault();
        if (!curQ.answered && (curQ.type === 'drill_vi2en' || curQ.type === 'drill_listen')) {
          const inp = document.getElementById('fc-drill-input');
          submitDrillTyping(round, inp ? inp.value : '', false);
        } else if (curQ.answered) {
          advanceDrillQuestion(round);
        }
        return;
      }
    }
  }

  // v238: Full keyboard navigation for Thi thử Mini B1 (Enter -> next/submit, ArrowLeft/ArrowRight -> prev/next, 1-4 -> pick MCQ)
  if (ui.tab === 'exercises' && ui.fcExerciseMode === 'mini_b1' && buState.miniB1.exam && !buState.miniB1.exam.finished && !e.isComposing && !e.defaultPrevented) {
    const ex = buState.miniB1.exam;
    const curQ = ex.questions[ex.idx];
    const b1Input = document.getElementById('bu-b1-text-input');
    const isInB1Input = document.activeElement === b1Input;
    const saveB1Input = () => {
      if (b1Input && curQ) ex.answers[curQ.id] = b1Input.value;
    };
    const focusB1InputIfAny = () => {
      setTimeout(() => {
        const nextInp = document.getElementById('bu-b1-text-input');
        if (nextInp) nextInp.focus();
      }, 20);
    };
    if (e.key === 'Enter' && !e.shiftKey && (!isTyping || isInB1Input)) {
      e.preventDefault();
      saveB1Input();
      if (ex.idx + 1 < ex.questions.length) {
        ex.idx += 1;
        updateExerciseInPlace();
        focusB1InputIfAny();
      } else {
        finishMiniB1ExamNow();
      }
      return;
    }
    if (e.key === 'ArrowLeft') {
      const canStepFromInput = isInB1Input && (e.altKey || (b1Input.selectionStart === 0 && b1Input.selectionEnd === 0));
      if (!isTyping || canStepFromInput) {
        e.preventDefault();
        saveB1Input();
        if (ex.idx > 0) {
          ex.idx -= 1;
          updateExerciseInPlace();
          focusB1InputIfAny();
        }
        return;
      }
    }
    if (e.key === 'ArrowRight') {
      const len = b1Input ? b1Input.value.length : 0;
      const canStepFromInput = isInB1Input && (e.altKey || (b1Input.selectionStart === len && b1Input.selectionEnd === len));
      if (!isTyping || canStepFromInput) {
        e.preventDefault();
        saveB1Input();
        if (ex.idx + 1 < ex.questions.length) {
          ex.idx += 1;
          updateExerciseInPlace();
          focusB1InputIfAny();
        }
        return;
      }
    }
    if (!isTyping && curQ && curQ.kind === 'mcq') {
      const k = String(e.key || '').toLowerCase();
      const idxMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      if (Object.prototype.hasOwnProperty.call(idxMap, k)) {
        const optVal = curQ.options?.[idxMap[k]];
        if (optVal !== undefined) {
          e.preventDefault();
          ex.answers[curQ.id] = optVal;
          playSound('click', state.soundEnabled);
          updateExerciseInPlace();
          return;
        }
      }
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

  if (ui.tab === 'flashcards' && ui.fcView === 'drill') {
    const round = ui.fcDrillRound;
    const curQ = round?.questions?.[round.index];
    if (round && !round.finished && curQ && !curQ.answered && curQ.type === 'drill_en2vi' && ['1', '2', '3', '4'].includes(e.key)) {
      e.preventDefault();
      submitDrillOption(round, Number(e.key) - 1);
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

// ============================================================================
// v222 MODULAR UI BRIDGE (comm-ui, vocab-ui, exercises-ui, settings-ui, home-book-ui)
// ============================================================================
const __hinoAppCtx = {
  get AI_EXAM_BASIC_WORDS() { return AI_EXAM_BASIC_WORDS; },
  get AI_EXAM_MAX_SECONDS() { return AI_EXAM_MAX_SECONDS; },
  get ALL_COMM_LESSONS() { return ALL_COMM_LESSONS; },
  get AUTO_MASTER_STREAK_TARGET() { return AUTO_MASTER_STREAK_TARGET; },
  get B1_B2_GHOST_SUGGESTIONS() { return B1_B2_GHOST_SUGGESTIONS; },
  get BIRTHDAY_OWL_QUOTES() { return BIRTHDAY_OWL_QUOTES; },
  get BOOK_KEYS() { return BOOK_KEYS; },
  get BUILTIN_BOOK_META() { return BUILTIN_BOOK_META; },
  get CAPY_GALLERY() { return CAPY_GALLERY; },
  get CAPY_STICKERS() { return CAPY_STICKERS; },
  get CLOZE_BLANK_TOKEN() { return CLOZE_BLANK_TOKEN; },
  get COLLECTIBLE_STICKERS() { return COLLECTIBLE_STICKERS; },
  get CURRICULUM() { return CURRICULUM; },
  get DAILY_PLAN() { return DAILY_PLAN; },
  get DEFAULT_GEMINI_MODEL() { return DEFAULT_GEMINI_MODEL; },
  get ENGLISH_SPEECH_RATE() { return ENGLISH_SPEECH_RATE; },
  get ERROR_SPOT_DRILLS() { return ERROR_SPOT_DRILLS; },
  get GUEST_CLAIMED_KEY() { return GUEST_CLAIMED_KEY; },
  get HD_AVATAR_DB_NAME() { return HD_AVATAR_DB_NAME; },
  get HD_AVATAR_STORE() { return HD_AVATAR_STORE; },
  get IDIOMS_100() { return IDIOMS_100; },
  get IDIOM_CATEGORIES() { return IDIOM_CATEGORIES; },
  get IELTS_TOEIC_DRILLS() { return IELTS_TOEIC_DRILLS; },
  get INITIAL_VOCAB() { return INITIAL_VOCAB; },
  get INTERACTIVE_LESSONS() { return INTERACTIVE_LESSONS; },
  get MASTERED_MAX_ALLOWED_WRONGS() { return MASTERED_MAX_ALLOWED_WRONGS; },
  get NAV_ITEMS() { return NAV_ITEMS; },
  get NW_POS_OPTIONS() { return NW_POS_OPTIONS; },
  get ONBOARDING_DEVICE_KEY() { return ONBOARDING_DEVICE_KEY; },
  get OWL_QUOTES() { return OWL_QUOTES; },
  get POS_LABEL_VI() { return POS_LABEL_VI; },
  get PRESET_GEMINI_MODELS() { return PRESET_GEMINI_MODELS; },
  get RANKS() { return RANKS; },
  get RANK_3D_ASSETS() { return RANK_3D_ASSETS; },
  get REFERENCE_APPENDIX() { return REFERENCE_APPENDIX; },
  get REVIEW_STAGES() { return REVIEW_STAGES; },
  get SCRAMBLE_FALLBACK_SENTENCES() { return SCRAMBLE_FALLBACK_SENTENCES; },
  get SEEDED_ERRORS() { return SEEDED_ERRORS; },
  get SITUATIONS() { return SITUATIONS; },
  get SKILL_LUXE_SVGS() { return SKILL_LUXE_SVGS; },
  get SKILL_WM_SVGS() { return SKILL_WM_SVGS; },
  get STORAGE_KEY() { return STORAGE_KEY; },
  get STREAK_EVOLUTION_TIERS() { return STREAK_EVOLUTION_TIERS; },
  get STUDY_FOCUS_IDS() { return STUDY_FOCUS_IDS; },
  get STUDY_FORM_IDS() { return STUDY_FORM_IDS; },
  get STUDY_UI_DEFAULTS() { return STUDY_UI_DEFAULTS; },
  get STUDY_UI_KEYS() { return STUDY_UI_KEYS; },
  get STUDY_WORD_IDS() { return STUDY_WORD_IDS; },
  get TAB_CAPY_MOOD() { return TAB_CAPY_MOOD; },
  get THEORY_REAL_EXAMPLES() { return THEORY_REAL_EXAMPLES; },
  get VOCAB_BATCHES() { return VOCAB_BATCHES; },
  get __hinoDiagLog() { return __hinoDiagLog; },
  get __hinoLastChapterClickEl() { return __hinoLastChapterClickEl; }, set __hinoLastChapterClickEl(v) { __hinoLastChapterClickEl = v; },
  get __hinoLastChapterClickTs() { return __hinoLastChapterClickTs; }, set __hinoLastChapterClickTs(v) { __hinoLastChapterClickTs = v; },
  get accountChangeRevision() { return accountChangeRevision; }, set accountChangeRevision(v) { accountChangeRevision = v; },
  get activateAccountSession() { return activateAccountSession; },
  get activeAccount() { return activeAccount; }, set activeAccount(v) { activeAccount = v; },
  get activeAccountCommit() { return activeAccountCommit; }, set activeAccountCommit(v) { activeAccountCommit = v; },
  get advanceVocabExercise() { return advanceVocabExercise; },
  get aiTipState() { return aiTipState; },
  get answerVocabExerciseOption() { return answerVocabExerciseOption; },
  get applyAvatarVisualClass() { return applyAvatarVisualClass; },
  get applyExerciseRouteFromUrl() { return applyExerciseRouteFromUrl; },
  get applyGhostPlaceholders() { return applyGhostPlaceholders; },
  get applyHeroCapySrc() { return applyHeroCapySrc; },
  get applyStateAiConfigToLocal() { return applyStateAiConfigToLocal; },
  get applyTheme() { return applyTheme; },
  get authModalBusy() { return authModalBusy; }, set authModalBusy(v) { authModalBusy = v; },
  get authModalError() { return authModalError; }, set authModalError(v) { authModalError = v; },
  get authModalTab() { return authModalTab; }, set authModalTab(v) { authModalTab = v; },
  get autoGrowMobileTextarea() { return autoGrowMobileTextarea; },
  get autoSaveTimerId() { return autoSaveTimerId; }, set autoSaveTimerId(v) { autoSaveTimerId = v; },
  get autoSizeAllBkFields() { return autoSizeAllBkFields; },
  get autoSizeBkField() { return autoSizeBkField; },
  get awardXp() { return awardXp; },
  get bindPdfBoxAutoFit() { return bindPdfBoxAutoFit; },
  get bindPdfBoxAutoFitCore() { return bindPdfBoxAutoFitCore; },
  get buState() { return buState; },
  get buildClozeSentence() { return buildClozeSentence; },
  get buildEssayQuestion() { return buildEssayQuestion; },
  get buildListeningSpeakingPool() { return buildListeningSpeakingPool; },
  get buildMiniB1Exam() { return buildMiniB1Exam; },
  get buildOfflineSituationEvaluation() { return buildOfflineSituationEvaluation; },
  get buildSafeCloudAiConfig() { return buildSafeCloudAiConfig; },
  get buildScrambleQuestion() { return buildScrambleQuestion; },
  get buildSenseDisambig() { return buildSenseDisambig; },
  get buildSmart5mTypeSequence() { return buildSmart5mTypeSequence; },
  get buildWeakWordsCsv() { return buildWeakWordsCsv; },
  get buildWeakWordsQuizletTsv() { return buildWeakWordsQuizletTsv; },
  get cancelExampleAutoTranslate() { return cancelExampleAutoTranslate; },
  get canonicalizeEssayTokens() { return canonicalizeEssayTokens; },
  get captureLocalAiConfigToState() { return captureLocalAiConfigToState; },
  get capyMini() { return capyMini; },
  get celebrateChestUnlock() { return celebrateChestUnlock; },
  get changeWebAccountPassword() { return changeWebAccountPassword; },
  get cheerBino() { return cheerBino; },
  get clearFcExAutoTimer() { return clearFcExAutoTimer; },
  get clearGuestLocalProgress() { return clearGuestLocalProgress; },
  get closeAccountAuthModal() { return closeAccountAuthModal; },
  get closeExitSaveModal() { return closeExitSaveModal; },
  get closeOnboardingGuideModal() { return closeOnboardingGuideModal; },
  get closeSettingsHubModal() { return closeSettingsHubModal; },
  get closeStreakEvolutionPopover() { return closeStreakEvolutionPopover; },
  get cloudSyncDebounceId() { return cloudSyncDebounceId; }, set cloudSyncDebounceId(v) { cloudSyncDebounceId = v; },
  get commitAccountProgress() { return commitAccountProgress; },
  get commitActiveAccountNow() { return commitActiveAccountNow; },
  get compareSpeechOrDictation() { return compareSpeechOrDictation; },
  get computePaceForecast() { return computePaceForecast; },
  get computeSkillAndUnitWeaknesses() { return computeSkillAndUnitWeaknesses; },
  get continueGeminiConversation() { return continueGeminiConversation; },
  get continueSituationTurn() { return continueSituationTurn; },
  get createDefaultState() { return createDefaultState; },
  get createSituationSession() { return createSituationSession; },
  get createVocabExerciseRound() { return createVocabExerciseRound; },
  get currentDeviceIp() { return currentDeviceIp; }, set currentDeviceIp(v) { currentDeviceIp = v; },
  get currentGhostSuggestion() { return currentGhostSuggestion; }, set currentGhostSuggestion(v) { currentGhostSuggestion = v; },
  get deletePdfFromIndexedDB() { return deletePdfFromIndexedDB; },
  get describeStudyFocus() { return describeStudyFocus; },
  get detectDeviceIp() { return detectDeviceIp; },
  get encodeAvatarCanvasFitCloud() { return encodeAvatarCanvasFitCloud; },
  get ensureBuPool() { return ensureBuPool; },
  get ensureSituationSession() { return ensureSituationSession; },
  get escapeHtml() { return escapeHtml; },
  get evaluateEssayLocally() { return evaluateEssayLocally; },
  get evaluateSituationConversation() { return evaluateSituationConversation; },
  get exampleAutoTranslateState() { return exampleAutoTranslateState; },
  get expandContractions() { return expandContractions; },
  get expandEnglishContractions() { return expandEnglishContractions; },
  get expandOptionalParens() { return expandOptionalParens; },
  get expandVocabToSenseItems() { return expandVocabToSenseItems; },
  get fcExAdvanceToken() { return fcExAdvanceToken; }, set fcExAdvanceToken(v) { fcExAdvanceToken = v; },
  get fcExAutoTimer() { return fcExAutoTimer; }, set fcExAutoTimer(v) { fcExAutoTimer = v; },
  get fetchRealtimeGeminiModels() { return fetchRealtimeGeminiModels; },
  get findDuplicateVocabMatches() { return findDuplicateVocabMatches; },
  get finishMiniB1ExamNow() { return finishMiniB1ExamNow; },
  get flashFilledField() { return flashFilledField; },
  get flushPendingCloudBeforeLeave() { return flushPendingCloudBeforeLeave; },
  get flushStudySession() { return flushStudySession; },
  get formatClozeLengthMeta() { return formatClozeLengthMeta; },
  get formatCountdownMMSS() { return formatCountdownMMSS; },
  get formatTimeShort() { return formatTimeShort; },
  get formatVocabPosVi() { return formatVocabPosVi; },
  get formatWordPosSummary() { return formatWordPosSummary; },
  get generateLiveIeltsToeicExam() { return generateLiveIeltsToeicExam; },
  get getActiveArcadeCheckpoint() { return getActiveArcadeCheckpoint; },
  get getActiveHeroQuote() { return getActiveHeroQuote; },
  get getActiveVietnamTheme() { return getActiveVietnamTheme; },
  get getAdaptiveVocabWeight() { return getAdaptiveVocabWeight; },
  get getAiSession() { return getAiSession; },
  get getAllVocab() { return getAllVocab; },
  get getBookPageMeta() { return getBookPageMeta; },
  get getCachedAccountProgressSync() { return getCachedAccountProgressSync; },
  get getCommCrystalWatermarkSvg() { return getCommCrystalWatermarkSvg; },
  get getCommLuxuryIconSvg() { return getCommLuxuryIconSvg; },
  get getCornerCapySrc() { return getCornerCapySrc; },
  get getCurrentDayObj() { return getCurrentDayObj; },
  get getDayById() { return getDayById; },
  get getDisplayUserAvatarSrc() { return getDisplayUserAvatarSrc; },
  get getEffectiveSfxVolume() { return getEffectiveSfxVolume; },
  get getEffectiveVoiceVolume() { return getEffectiveVoiceVolume; },
  get getFilteredVocab() { return getFilteredVocab; },
  get getFlashcardDeck() { return getFlashcardDeck; },
  get getHdAvatarKey() { return getHdAvatarKey; },
  get getHeroCharacterSvg() { return getHeroCharacterSvg; },
  get getIdiomCatMeta() { return getIdiomCatMeta; },
  get getIdiomReviewItems() { return getIdiomReviewItems; },
  get getLastBackupTimestamp() { return getLastBackupTimestamp; },
  get getLastCloudLoadStatus() { return getLastCloudLoadStatus; },
  get getPdfMeta() { return getPdfMeta; },
  get getPracticePool() { return getPracticePool; },
  get getRankInfo() { return getRankInfo; },
  get getSavedAccountSession() { return getSavedAccountSession; },
  get getSavedGeminiKey() { return getSavedGeminiKey; },
  get getSavedGeminiModel() { return getSavedGeminiModel; },
  get getSavedTtsModel() { return getSavedTtsModel; },
  get getSceneBadgeSvg() { return getSceneBadgeSvg; },
  get getStreakTier() { return getStreakTier; },
  get getTipDom() { return getTipDom; },
  get getUiLang() { return getUiLang; },
  get getVocabMasteryStat() { return getVocabMasteryStat; },
  get getVocabStatus() { return getVocabStatus; },
  get getWeakVocabItems() { return getWeakVocabItems; },
  get getWordAllPosList() { return getWordAllPosList; },
  get getWordAllSenses() { return getWordAllSenses; },
  get gradeEnglishSentenceTranslation() { return gradeEnglishSentenceTranslation; },
  get gradeExercisePage() { return gradeExercisePage; },
  get gradeMiniB1Exam() { return gradeMiniB1Exam; },
  get handleAiUserReply() { return handleAiUserReply; },
  get hasLowercaseEnglishPronounI() { return hasLowercaseEnglishPronounI; },
  get hasMeaningfulProgress() { return hasMeaningfulProgress; },
  get hasSeenOnboardingOnDevice() { return hasSeenOnboardingOnDevice; },
  get hasUncommittedProgressEdits() { return hasUncommittedProgressEdits; }, set hasUncommittedProgressEdits(v) { hasUncommittedProgressEdits = v; },
  get hasUnsavedChanges() { return hasUnsavedChanges; }, set hasUnsavedChanges(v) { hasUnsavedChanges = v; },
  get hdAvatarLoadedForKey() { return hdAvatarLoadedForKey; }, set hdAvatarLoadedForKey(v) { hdAvatarLoadedForKey = v; },
  get hdAvatarObjectUrl() { return hdAvatarObjectUrl; }, set hdAvatarObjectUrl(v) { hdAvatarObjectUrl = v; },
  get heroCapyTimerId() { return heroCapyTimerId; }, set heroCapyTimerId(v) { heroCapyTimerId = v; },
  get hinoDiag() { return hinoDiag; },
  get hinoLastTtsFallbackPayload() { return hinoLastTtsFallbackPayload; }, set hinoLastTtsFallbackPayload(v) { hinoLastTtsFallbackPayload = v; },
  get hinoTtsFallbackHideTimer() { return hinoTtsFallbackHideTimer; }, set hinoTtsFallbackHideTimer(v) { hinoTtsFallbackHideTimer = v; },
  get hydrateHdAvatarFromIdb() { return hydrateHdAvatarFromIdb; },
  get hydrateScrambleQuestionVi() { return hydrateScrambleQuestionVi; },
  get init() { return init; },
  get initHomeWorldMap360() { return initHomeWorldMap360; },
  get initMarginVocabRail() { return initMarginVocabRail; },
  get initMatchRound() { return initMatchRound; },
  get initPdfHandPanAndWheelZoom() { return initPdfHandPanAndWheelZoom; },
  get initQuizRound() { return initQuizRound; },
  get initTelemetry() { return initTelemetry; },
  get initUiI18n() { return initUiI18n; },
  get initWriteRound() { return initWriteRound; },
  get isCloudPasswordAuthDisabled() { return isCloudPasswordAuthDisabled; },
  get isCloudSyncEnabled() { return isCloudSyncEnabled; },
  get isGenericLegacyVocabTip() { return isGenericLegacyVocabTip; },
  get isHydratingAccount() { return isHydratingAccount; }, set isHydratingAccount(v) { isHydratingAccount = v; },
  get isInvalidPresetGeminiModel() { return isInvalidPresetGeminiModel; },
  get isPageReloadNavigation() { return isPageReloadNavigation; },
  get isSpeechRecSupported() { return isSpeechRecSupported; },
  get isUserAvatarSrc() { return isUserAvatarSrc; },
  get lastCloudSyncError() { return lastCloudSyncError; }, set lastCloudSyncError(v) { lastCloudSyncError = v; },
  get lastCloudSyncOk() { return lastCloudSyncOk; }, set lastCloudSyncOk(v) { lastCloudSyncOk = v; },
  get lastCommittedAt() { return lastCommittedAt; }, set lastCommittedAt(v) { lastCommittedAt = v; },
  get lastHeroCapyGalleryIdx() { return lastHeroCapyGalleryIdx; }, set lastHeroCapyGalleryIdx(v) { lastHeroCapyGalleryIdx = v; },
  get lastRenderedTab() { return lastRenderedTab; }, set lastRenderedTab(v) { lastRenderedTab = v; },
  get lastSpeechContextKey() { return lastSpeechContextKey; }, set lastSpeechContextKey(v) { lastSpeechContextKey = v; },
  get lastStudyFocus() { return lastStudyFocus; }, set lastStudyFocus(v) { lastStudyFocus = v; },
  get launchConfetti() { return launchConfetti; },
  get listKnownDeviceAccounts() { return listKnownDeviceAccounts; },
  get liveAiExamState() { return liveAiExamState; },
  get loadAccountProgress() { return loadAccountProgress; },
  get loadState() { return loadState; },
  get loginWebAccount() { return loginWebAccount; },
  get makeErrorQuestion() { return makeErrorQuestion; },
  get makeExamQuestion() { return makeExamQuestion; },
  get markOnboardingSeenOnDevice() { return markOnboardingSeenOnDevice; },
  get markWordManuallyMastered() { return markWordManuallyMastered; },
  get dedupeMasteredVocab() { return dedupeMasteredVocab; },
  get resetWordBothSidesOnWrong() { return resetWordBothSidesOnWrong; },
  get VOCAB_DRILL_STREAK_TARGET() { return VOCAB_DRILL_STREAK_TARGET; },
  get evaluateVocabNearMatch() { return evaluateVocabNearMatch; },
  get renderVocabDrillStage() { return renderVocabDrillStage; },
  get createVocabDrillRound() { return createVocabDrillRound; },
  get maskWordInExample() { return maskWordInExample; },
  get matchBookAnswer() { return matchBookAnswer; },
  get maybeShowFirstTimeOnboarding() { return maybeShowFirstTimeOnboarding; },
  get mergeProgressSnapshots() { return mergeProgressSnapshots; },
  get migrateLegacyGmailToGuestIfNeeded() { return migrateLegacyGmailToGuestIfNeeded; },
  get mountLivingWorld() { return mountLivingWorld; },
  get mountMemoryFlip() { return mountMemoryFlip; },
  get mountMeteorBlaster() { return mountMeteorBlaster; },
  get mountVocabSnake() { return mountVocabSnake; },
  get muteAiTtsFallbackNotice() { return muteAiTtsFallbackNotice; },
  get normalizeAnswer() { return normalizeAnswer; },
  get normalizeExText() { return normalizeExText; },
  get normalizeLoadedState() { return normalizeLoadedState; },
  get normalizeUsername() { return normalizeUsername; },
  get nwExtraSenses() { return nwExtraSenses; }, set nwExtraSenses(v) { nwExtraSenses = v; },
  get nwLevenshtein() { return nwLevenshtein; },
  get openAccountAuthModal() { return openAccountAuthModal; },
  get openCaptureConfirmModal() { return openCaptureConfirmModal; },
  get openHdAvatarDb() { return openHdAvatarDb; },
  get openOnboardingGuideModal() { return openOnboardingGuideModal; },
  get openSettingsHubModal() { return openSettingsHubModal; },
  get openStreakEvolutionPopover() { return openStreakEvolutionPopover; },
  get openWordModal() { return openWordModal; },
  get owlSvgMarkup() { return owlSvgMarkup; },
  get pendingExitAction() { return pendingExitAction; }, set pendingExitAction(v) { pendingExitAction = v; },
  get persistAutoExampleViToCustomVocab() { return persistAutoExampleViToCustomVocab; },
  get pickFairPracticeWords() { return pickFairPracticeWords; },
  get pickNextDistinctHeroCapy() { return pickNextDistinctHeroCapy; },
  get pickNextGhostSuggestion() { return pickNextGhostSuggestion; },
  get pickRandomSituation() { return pickRandomSituation; },
  get pickWeightedUniqueVocab() { return pickWeightedUniqueVocab; },
  get playSound() { return playSound; },
  get popLegacyGmailProgressIfAny() { return popLegacyGmailProgressIfAny; },
  get populateModelsForTier() { return populateModelsForTier; },
  get prefetchEnglishSpeech() { return prefetchEnglishSpeech; },
  get processUserAvatarFile() { return processUserAvatarFile; },
  get pullLatestCloudProgress() { return pullLatestCloudProgress; },
  get queueStudySessionSave() { return queueStudySessionSave; },
  get reactivateAiTts() { return reactivateAiTts; },
  get readStudyFields() { return readStudyFields; },
  get readStudyScroll() { return readStudyScroll; },
  get recordVocabExerciseOutcome() { return recordVocabExerciseOutcome; },
  get refreshCapyAccessories() { return refreshCapyAccessories; },
  get refreshIcons() { return refreshIcons; },
  get refreshMarginVocabCards() { return refreshMarginVocabCards; },
  get refreshRealtimeGeminiModels() { return refreshRealtimeGeminiModels; },
  get registerDocClick() { return registerDocClick; },
  get registerWebAccount() { return registerWebAccount; },
  get regradeVocabExerciseEssayWithAi() { return regradeVocabExerciseEssayWithAi; },
  get rememberArcadeCheckpoint() { return rememberArcadeCheckpoint; },
  get rememberStudyFormDrafts() { return rememberStudyFormDrafts; },
  get removeExtraSenseFromWord() { return removeExtraSenseFromWord; },
  get render() { return render; },
  get renderAccountAuthModal() { return renderAccountAuthModal; },
  get renderAccountStudySession() { return renderAccountStudySession; },
  get renderAiCoachSection() { return renderAiCoachSection; },
  get renderAiExamCatchableText() { return renderAiExamCatchableText; },
  get renderBigUpdateModePanel() { return renderBigUpdateModePanel; },
  get renderCapyAccessories() { return renderCapyAccessories; },
  get renderClozeBlankSlots() { return renderClozeBlankSlots; },
  get renderClozeSentenceHtml() { return renderClozeSentenceHtml; },
  get renderComm() { return renderComm; },
  get renderCommDetail() { return renderCommDetail; },
  get renderCommReviewDetail() { return renderCommReviewDetail; },
  get renderCrispSquareAvatar() { return renderCrispSquareAvatar; },
  get renderCurrentPdfCanvas() { return renderCurrentPdfCanvas; },
  get renderCurrentPdfCanvasCore() { return renderCurrentPdfCanvasCore; },
  get renderDailyPath() { return renderDailyPath; },
  get renderDailyQuestsCard() { return renderDailyQuestsCard; },
  get renderDiffTokensHtml() { return renderDiffTokensHtml; },
  get renderErrors() { return renderErrors; },
  get renderExamPromptHtml() { return renderExamPromptHtml; },
  get renderExercisePagePanel() { return renderExercisePagePanel; },
  get renderExercisesTab() { return renderExercisesTab; },
  get renderFlashcardInnerHtml() { return renderFlashcardInnerHtml; },
  get renderFlashcardStage() { return renderFlashcardStage; },
  get renderFlashcards() { return renderFlashcards; },
  get renderGeminiModelOptions() { return renderGeminiModelOptions; },
  get renderHomeChapter() { return renderHomeChapter; },
  get renderHomeShortcuts() { return renderHomeShortcuts; },
  get renderHomeVipBannerRow() { return renderHomeVipBannerRow; },
  get renderHonorShieldSvg() { return renderHonorShieldSvg; },
  get renderIdioms() { return renderIdioms; },
  get renderLiveAiExamPanel() { return renderLiveAiExamPanel; },
  get renderMatchGame() { return renderMatchGame; },
  get renderNav() { return renderNav; },
  get renderNotesPanel() { return renderNotesPanel; },
  get renderNwDupSidePanel() { return renderNwDupSidePanel; },
  get renderNwExtraSensePanels() { return renderNwExtraSensePanels; },
  get renderPdfPageToCanvas() { return renderPdfPageToCanvas; },
  get renderPdfStudy() { return renderPdfStudy; },
  get renderPdfStudyView() { return renderPdfStudyView; },
  get renderPosChips() { return renderPosChips; },
  get renderPractice() { return renderPractice; },
  get renderQuickCapturePanel() { return renderQuickCapturePanel; },
  get renderQuizGame() { return renderQuizGame; },
  get renderScenarioEvaluation() { return renderScenarioEvaluation; },
  get renderSeasonVectorIcon() { return renderSeasonVectorIcon; },
  get renderSeq() { return renderSeq; }, set renderSeq(v) { renderSeq = v; },
  get renderSituations() { return renderSituations; },
  get renderStreakFlameSvg() { return renderStreakFlameSvg; },
  get renderTabHeroBanner() { return renderTabHeroBanner; },
  get renderTheoryCardBody() { return renderTheoryCardBody; },
  get renderTheoryPagePanel() { return renderTheoryPagePanel; },
  get renderVocabExercises() { return renderVocabExercises; },
  get renderVocabTable() { return renderVocabTable; },
  get renderWeeklyProgressChart() { return renderWeeklyProgressChart; },
  get renderWriteGame() { return renderWriteGame; },
  get renderedStudyKey() { return renderedStudyKey; }, set renderedStudyKey(v) { renderedStudyKey = v; },
  get requestExitOrSwitch() { return requestExitOrSwitch; },
  get resetAiModelHealth() { return resetAiModelHealth; },
  get resetAiTtsCooldown() { return resetAiTtsCooldown; },
  get resetTransientUiState() { return resetTransientUiState; },
  get resolveAndTestGeminiKey() { return resolveAndTestGeminiKey; },
  get resolveCardUnitBucket() { return resolveCardUnitBucket; },
  get restoreAccountStudySession() { return restoreAccountStudySession; },
  get restoreStudyFocus() { return restoreStudyFocus; },
  get runAiTipSuggestion() { return runAiTipSuggestion; },
  get runRegenerateTipOnly() { return runRegenerateTipOnly; },
  get runReverseViToEnSuggestion() { return runReverseViToEnSuggestion; },
  get runSituationTurnRequest() { return runSituationTurnRequest; },
  get sanitizeLegacyVocabTips() { return sanitizeLegacyVocabTips; },
  get saveCachedAccountProgressSync() { return saveCachedAccountProgressSync; },
  get saveGeminiKey() { return saveGeminiKey; },
  get saveGeminiModel() { return saveGeminiModel; },
  get saveHdAvatarBlob() { return saveHdAvatarBlob; },
  get savePdfToIndexedDB() { return savePdfToIndexedDB; },
  get saveState() { return saveState; },
  get saveTtsModel() { return saveTtsModel; },
  get scenarioRuntime() { return scenarioRuntime; },
  get scheduleAiTipSuggestion() { return scheduleAiTipSuggestion; },
  get scheduleCloudSync() { return scheduleCloudSync; },
  get scheduleExampleAutoTranslate() { return scheduleExampleAutoTranslate; },
  get scheduleFcExAdvanceAfterSpeech() { return scheduleFcExAdvanceAfterSpeech; },
  get scheduleReverseViToEnSuggestion() { return scheduleReverseViToEnSuggestion; },
  get selectSmart5mPool() { return selectSmart5mPool; },
  get setSfxVolume() { return setSfxVolume; },
  get setTipSubmitBusy() { return setTipSubmitBusy; },
  get setUiLang() { return setUiLang; },
  get setVocabMasteryStat() { return setVocabMasteryStat; },
  get setVoiceVolume() { return setVoiceVolume; },
  get shouldShowBackupReminderToast() { return shouldShowBackupReminderToast; },
  get showToast() { return showToast; },
  get shuffleArr() { return shuffleArr; },
  get signOutAccount() { return signOutAccount; },
  get smoothSwapCapyImg() { return smoothSwapCapyImg; },
  get snapshotAiSessions() { return snapshotAiSessions; },
  get spawnXpBubble() { return spawnXpBubble; },
  get speakEnglish() { return speakEnglish; },
  get speakShadowing() { return speakShadowing; },
  get speechContextKey() { return speechContextKey; },
  get splitOutsideParens() { return splitOutsideParens; },
  get splitPosList() { return splitPosList; },
  get splitSentencesOutsideParens() { return splitSentencesOutsideParens; },
  get startAiVoiceRecording() { return startAiVoiceRecording; },
  get startAutoSaveLoop() { return startAutoSaveLoop; },
  get startGeminiConversation() { return startGeminiConversation; },
  get startHeroCapyRotation() { return startHeroCapyRotation; },
  get startLiveAiExamTimer() { return startLiveAiExamTimer; },
  get startMiniB1Timer() { return startMiniB1Timer; },
  get startRealAiSession() { return startRealAiSession; },
  get startScenarioVoiceRecording() { return startScenarioVoiceRecording; },
  get startVoiceCapture() { return startVoiceCapture; },
  get state() { return state; }, set state(v) { state = v; },
  get statusBadgeHtml() { return statusBadgeHtml; },
  get stopActiveArcadeGame() { return stopActiveArcadeGame; },
  get stopLiveAiExamTimer() { return stopLiveAiExamTimer; },
  get stopMiniB1Timer() { return stopMiniB1Timer; },
  get stopScenarioVoice() { return stopScenarioVoice; },
  get stopSpeaking() { return stopSpeaking; },
  get stopVoiceCapture() { return stopVoiceCapture; },
  get studyContextKey() { return studyContextKey; },
  get studyModalDraft() { return studyModalDraft; }, set studyModalDraft(v) { studyModalDraft = v; },
  get studyRestoreInProgress() { return studyRestoreInProgress; }, set studyRestoreInProgress(v) { studyRestoreInProgress = v; },
  get studySaveTimer() { return studySaveTimer; }, set studySaveTimer(v) { studySaveTimer = v; },
  get submitScenarioAnswer() { return submitScenarioAnswer; },
  get submitVocabExerciseEssay() { return submitVocabExerciseEssay; },
  get submitVocabExerciseFill() { return submitVocabExerciseFill; },
  get submitVocabExerciseScramble() { return submitVocabExerciseScramble; },
  get suggestAnotherVocabTip() { return suggestAnotherVocabTip; },
  get suggestEnglishFromVietnamese() { return suggestEnglishFromVietnamese; },
  get suggestVocabMemoryTip() { return suggestVocabMemoryTip; },
  get syncCompactHeaderState() { return syncCompactHeaderState; },
  get syncExerciseRouteHash() { return syncExerciseRouteHash; },
  get syncHeaderLogoCapy() { return syncHeaderLogoCapy; },
  get syncNwPrimaryBadge() { return syncNwPrimaryBadge; },
  get syncUnitDropdownTitle() { return syncUnitDropdownTitle; },
  get todayKey() { return todayKey; },
  get translateEnglishSentenceToVi() { return translateEnglishSentenceToVi; },
  get triggerAccountCloudPull() { return triggerAccountCloudPull; },
  get triggerExerciseHaptic() { return triggerExerciseHaptic; },
  get triggerLiveAiExamGeneration() { return triggerLiveAiExamGeneration; },
  get triggerTextFileDownload() { return triggerTextFileDownload; },
  get ui() { return ui; },
  get updateAccountHeaderUi() { return updateAccountHeaderUi; },
  get updateDeviceIpUi() { return updateDeviceIpUi; },
  get updateExerciseInPlace() { return updateExerciseInPlace; },
  get updateFlashcardInPlace() { return updateFlashcardInPlace; },
  get updateGeminiModelQuickNote() { return updateGeminiModelQuickNote; },
  get updateHeaderStats() { return updateHeaderStats; },
  get updateSettingsBackupUi() { return updateSettingsBackupUi; },
  get updateSoundBtn() { return updateSoundBtn; },
  get upsertVocabWordOrSense() { return upsertVocabWordOrSense; },
  get upsertVocabWordWithSenses() { return upsertVocabWordWithSenses; },
  get validatePassword() { return validatePassword; },
  get validateUsername() { return validateUsername; },
  get writeStudyFields() { return writeStudyFields; },
  get LAST_BACKUP_KEY() { return LAST_BACKUP_KEY; }, set LAST_BACKUP_KEY(val) { LAST_BACKUP_KEY = val; },
  get SEVEN_DAYS_MS() { return SEVEN_DAYS_MS; }, set SEVEN_DAYS_MS(val) { SEVEN_DAYS_MS = val; },
  get deferredPwaPrompt() { return deferredPwaPrompt; }, set deferredPwaPrompt(val) { deferredPwaPrompt = val; },
  get cachedGeminiModelCatalog() { return cachedGeminiModelCatalog; }, set cachedGeminiModelCatalog(val) { cachedGeminiModelCatalog = val; },
  get GEMINI_TIER_ORDER() { return GEMINI_TIER_ORDER; }, set GEMINI_TIER_ORDER(val) { GEMINI_TIER_ORDER = val; },
  get lastCloudFocusPullAt() { return lastCloudFocusPullAt; }, set lastCloudFocusPullAt(val) { lastCloudFocusPullAt = val; },
  get cloudPullTimerId() { return cloudPullTimerId; }, set cloudPullTimerId(val) { cloudPullTimerId = val; },
  get compactHeaderActive() { return compactHeaderActive; }, set compactHeaderActive(val) { compactHeaderActive = val; },
  get compactHeaderRaf() { return compactHeaderRaf; }, set compactHeaderRaf(val) { compactHeaderRaf = val; },
  get compactHeaderLockUntil() { return compactHeaderLockUntil; }, set compactHeaderLockUntil(val) { compactHeaderLockUntil = val; }
};
const { stopScenarioVoice, createSituationSession, ensureSituationSession, pickRandomSituation, buildOfflineSituationEvaluation, runSituationTurnRequest, submitScenarioAnswer, startScenarioVoiceRecording, renderScenarioEvaluation, renderSituations, renderCommReviewDetail, getCommCrystalWatermarkSvg, getCommLuxuryIconSvg, renderComm, getIdiomReviewItems, getIdiomCatMeta, renderIdioms, renderAiCoachSection, renderCommDetail, handleAiUserReply } = createCommUi(__hinoAppCtx);
const { upsertVocabWordWithSenses, upsertVocabWordOrSense, removeExtraSenseFromWord, getAllVocab, getTipDom, syncNwPrimaryBadge, renderNwExtraSensePanels, renderPosChips, setTipSubmitBusy, flashFilledField, runAiTipSuggestion, runReverseViToEnSuggestion, scheduleReverseViToEnSuggestion, runRegenerateTipOnly, scheduleAiTipSuggestion, pickNextGhostSuggestion, applyGhostPlaceholders, nwLevenshtein, findDuplicateVocabMatches, renderNwDupSidePanel, openCaptureConfirmModal, openWordModal, getFilteredVocab, statusBadgeHtml, getFlashcardDeck, persistAutoExampleViToCustomVocab, hydrateScrambleQuestionVi, buildScrambleQuestion, buildEssayQuestion, makeExamQuestion, makeErrorQuestion, normalizeExText, buildClozeSentence, renderClozeBlankSlots, formatClozeLengthMeta, renderClozeSentenceHtml, renderExamPromptHtml, getVocabMasteryStat, setVocabMasteryStat, markWordManuallyMastered, dedupeMasteredVocab, resetWordBothSidesOnWrong, getAdaptiveVocabWeight, pickWeightedUniqueVocab, renderFlashcardInnerHtml, updateFlashcardInPlace, renderFlashcardStage, renderVocabTable, shuffleArr, getPracticePool, pickFairPracticeWords, initQuizRound, initWriteRound, initMatchRound, renderPractice, renderQuizGame, renderWriteGame, renderMatchGame, renderErrors, normalizeAnswer, expandContractions, expandOptionalParens, matchBookAnswer, hasLowercaseEnglishPronounI, gradeExercisePage } = createVocabUi(__hinoAppCtx);
const { recordVocabExerciseOutcome, createVocabExerciseRound, clearFcExAutoTimer, scheduleFcExAdvanceAfterSpeech, updateExerciseInPlace, answerVocabExerciseOption, submitVocabExerciseFill, submitVocabExerciseScramble, submitVocabExerciseEssay, regradeVocabExerciseEssayWithAi, advanceVocabExercise, renderVocabExercises, renderExercisesTab, renderFlashcards, formatVocabPosVi, triggerLiveAiExamGeneration, renderAiExamCatchableText, renderLiveAiExamPanel, hasSeenOnboardingOnDevice, markOnboardingSeenOnDevice, maybeShowFirstTimeOnboarding, closeOnboardingGuideModal, startMiniB1Timer, finishMiniB1ExamNow, ensureBuPool, renderDiffTokensHtml, renderBigUpdateModePanel } = createExercisesUi(__hinoAppCtx);
const { renderAccountAuthModal, renderStreakFlameSvg, closeStreakEvolutionPopover, openStreakEvolutionPopover, stopLiveAiExamTimer, formatCountdownMMSS, startLiveAiExamTimer, openOnboardingGuideModal, getLastBackupTimestamp, updateSettingsBackupUi, updateGeminiModelQuickNote, populateModelsForTier, renderGeminiModelOptions, refreshRealtimeGeminiModels, openSettingsHubModal, closeSettingsHubModal, syncUnitDropdownTitle, triggerTextFileDownload, triggerAccountCloudPull, syncCompactHeaderState, cancelExampleAutoTranslate, translateEnglishSentenceToVi, scheduleExampleAutoTranslate, autoGrowMobileTextarea, hinoDiag, stopMiniB1Timer } = createSettingsUi(__hinoAppCtx);
const { capyMini, renderDailyQuestsCard, renderWeeklyProgressChart, renderHonorShieldSvg, renderHomeShortcuts, renderHomeVipBannerRow, renderHomeChapter, renderDailyPath, renderTabHeroBanner, renderPdfStudy, splitOutsideParens, splitSentencesOutsideParens, renderTheoryCardBody, renderTheoryPagePanel, renderExercisePagePanel, renderNotesPanel, renderQuickCapturePanel, getAiSession, initHomeWorldMap360 } = createHomeBookUi(__hinoAppCtx);

const {
  evaluateVocabNearMatch,
  getVocabDrillWeight,
  getDrillPendingPool,
  createVocabDrillRound,
  recordVocabDrillOutcome,
  submitDrillTyping,
  submitDrillOption,
  advanceDrillQuestion,
  renderVocabDrillStage
} = createVocabDrillUi(__hinoAppCtx);

const aiQuotaHud = initAiQuotaHud();

init();

// Nút loa nhỏ ở ô từ tiếng Anh (modal Thêm từ vựng mới)
registerDocClick( (e) => {
  const btn = e.target.closest?.('#nw-speak-btn');
  if (!btn) return;
  const w = document.getElementById('nw-word')?.value.trim();
  if (w) speakEnglish(w, state.speechRate || ENGLISH_SPEECH_RATE);
});

// v53: Close floating 14-rank popover on outside click + smooth 3D Hero mouse parallax
registerDocClick( (ev) => {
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

registerDocClick( (ev) => {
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
registerDocClick( (ev) => {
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
registerDocClick( (ev) => {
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

// [v222 modularized -> js/modules/settings-ui.js: renderStreakFlameSvg]

// [v222 modularized -> js/modules/settings-ui.js: closeStreakEvolutionPopover]

// [v222 modularized -> js/modules/settings-ui.js: openStreakEvolutionPopover]

// Delegated click for opening/closing Streak Evolution Popover
registerDocClick( (e) => {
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

// [v222 modularized -> js/modules/settings-ui.js: stopLiveAiExamTimer]

// [v222 modularized -> js/modules/settings-ui.js: formatCountdownMMSS]

// [v222 modularized -> js/modules/settings-ui.js: startLiveAiExamTimer]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: triggerLiveAiExamGeneration]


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

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderAiExamCatchableText]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderLiveAiExamPanel]

// Delegated interactions for Live 2-Minute AI Exam
registerDocClick( (e) => {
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
registerDocClick( (e) => {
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

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: hasSeenOnboardingOnDevice]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: markOnboardingSeenOnDevice]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: maybeShowFirstTimeOnboarding]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: closeOnboardingGuideModal]

// [v222 modularized -> js/modules/settings-ui.js: openOnboardingGuideModal]

// Re-open onboarding anytime from Account Modal
registerDocClick( (e) => {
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

// [v222 modularized -> js/modules/settings-ui.js: getLastBackupTimestamp]

// [v222 modularized -> js/modules/settings-ui.js: updateSettingsBackupUi]

var cachedGeminiModelCatalog = [...PRESET_GEMINI_MODELS];
var GEMINI_TIER_ORDER = [
  { key: 'recommended', label: '⭐ Đề xuất' },
  { key: 'new', label: '🆕 Mới nhất' },
  { key: 'stable', label: '✅ Ổn định' },
  { key: 'preview', label: '🧪 Thử nghiệm' },
  { key: 'legacy', label: '🕰️ Cũ' }
];

// [v222 modularized -> js/modules/settings-ui.js: updateGeminiModelQuickNote]

// [v222 modularized -> js/modules/settings-ui.js: populateModelsForTier]

// [v222 modularized -> js/modules/settings-ui.js: renderGeminiModelOptions]

// [v222 modularized -> js/modules/settings-ui.js: refreshRealtimeGeminiModels]

// [v222 modularized -> js/modules/settings-ui.js: openSettingsHubModal]

// [v222 modularized -> js/modules/settings-ui.js: closeSettingsHubModal]

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  document.getElementById('settings-pwa-install-btn')?.classList.remove('hidden');
});

// [v222 modularized -> js/modules/settings-ui.js: syncUnitDropdownTitle]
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

registerDocClick( async (ev) => {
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
// [v222 modularized -> js/modules/settings-ui.js: triggerTextFileDownload]

registerDocClick( (ev) => {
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
// [v222 modularized -> js/modules/settings-ui.js: triggerAccountCloudPull]
window.addEventListener('focus', () => { triggerAccountCloudPull(false); });
window.addEventListener('online', () => { triggerAccountCloudPull(true); });
var cloudPullTimerId = setInterval(() => {
  if (!document.hidden && document.visibilityState === 'visible') triggerAccountCloudPull(false);
}, 90000);


// ============================================================================
// v134: COMPACT HEADER ON SCROLL (hysteresis 48px / 16px to prevent jitter)
// ============================================================================
var compactHeaderActive = false;
var compactHeaderRaf = 0;
var compactHeaderLockUntil = 0;
// [v222 modularized -> js/modules/settings-ui.js: syncCompactHeaderState]
window.addEventListener('scroll', () => {
  if (!compactHeaderRaf) compactHeaderRaf = requestAnimationFrame(syncCompactHeaderState);
}, { passive: true });
syncCompactHeaderState();


// ============================================================================
// v141: PDF BOOK VIEWER — HAND DRAG-TO-PAN & GENTLE MOUSE-WHEEL ZOOM
// ============================================================================
initPdfHandPanAndWheelZoom({
  getZoom: () => state.pdfZoom,
  setZoom: (z) => { state.pdfZoom = z; },
  onZoomCommit: async () => {
    saveState({ studyOnly: true });
    await renderCurrentPdfCanvas({ silent: true });
  }
});

// v142: Click any dashed-underlined word in IELTS/TOEIC AI Exam -> open Word Catch modal without interrupting exam
registerDocClick( (e) => {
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

// [v222 modularized -> js/modules/settings-ui.js: cancelExampleAutoTranslate]

// [v222 modularized -> js/modules/settings-ui.js: translateEnglishSentenceToVi]

// [v222 modularized -> js/modules/settings-ui.js: scheduleExampleAutoTranslate]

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

registerDocClick( (ev) => {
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
// [v222 modularized -> js/modules/settings-ui.js: autoGrowMobileTextarea]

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
// [v222 modularized -> js/modules/settings-ui.js: hinoDiag]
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

// [v222 modularized -> js/modules/settings-ui.js: stopMiniB1Timer]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: startMiniB1Timer]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: finishMiniB1ExamNow]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: ensureBuPool]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderDiffTokensHtml]

// [v222 modularized -> js/modules/exercises-ui.js?v=fix-235: renderBigUpdateModePanel]

registerDocClick( (e) => {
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
    if (buState.miniB1.loading) return;
    const sel = document.getElementById('bu-b1-stage-select');
    if (sel) buState.miniB1.stageId = sel.value;
    buState.miniB1.loading = true;
    buState.miniB1.report = null;
    updateExerciseInPlace();
    requestAnimationFrame(() => {
      setTimeout(() => {
        try {
          const built = buildMiniB1Exam(buState.miniB1.stageId, expandVocabToSenseItems(getAllVocab()), 15);
          buState.miniB1.loading = false;
          if (!built || !built.questions || !built.questions.length) {
            buState.miniB1.exam = null;
            showToast('⚠️ Kho từ vựng hiện chưa đủ dữ liệu để tạo đề Thi thử B1.');
          } else {
            buState.miniB1.exam = built;
            startMiniB1Timer();
          }
        } catch (err) {
          buState.miniB1.loading = false;
          buState.miniB1.exam = null;
          globalThis.__hinoDiag?.('mini-b1', err);
          showToast('⚠️ Không thể khởi tạo đề Thi thử B1, sếp thử lại giúp em nhé.');
        }
        updateExerciseInPlace();
      }, 140);
    });
    return;
  }
  const b1Jump = t.closest('[data-bu-b1-jump]');
  if (b1Jump && buState.miniB1.exam && !buState.miniB1.exam.finished) {
    const ex = buState.miniB1.exam;
    const inp = document.getElementById('bu-b1-text-input');
    if (inp && ex.questions[ex.idx]) ex.answers[ex.questions[ex.idx].id] = inp.value;
    const targetIdx = Number(b1Jump.dataset.buB1Jump);
    if (Number.isInteger(targetIdx) && targetIdx >= 0 && targetIdx < ex.questions.length) {
      ex.idx = targetIdx;
      playSound('click', state.soundEnabled);
      updateExerciseInPlace();
    }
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


// [v222 modularized -> js/modules/home-book-ui.js: initHomeWorldMap360]

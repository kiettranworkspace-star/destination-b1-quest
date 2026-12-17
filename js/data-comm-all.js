// Destination B1 Quest — Unified 48 Enriched Communication Lessons (30 Daily + 18 Basic Office)

import { COMM_LESSONS } from './data-comm.js';
import { COMM_ENRICH } from './data-comm-enrich.js';
import { COMM_DAILY_MORE } from './data-comm-daily-more.js';

const EXACT_POS = {
  // Single words & hyphenated words (242 items audited)
  originally: 'adv', anytime: 'adv', overall: 'adv, adj',
  sleepy: 'adj', productive: 'adj', vegetarian: 'adj, n', spicy: 'adj', lost: 'adj',
  available: 'adj', tentative: 'adj', 'double-booked': 'adj', brief: 'adj',
  humid: 'adj', chilly: 'adj', pouring: 'adj', pleasant: 'adj', soaked: 'adj', mild: 'adj',
  urgent: 'adj', pending: 'adj', delayed: 'adj', overweight: 'adj', reachable: 'adj',
  dizzy: 'adj', frozen: 'adj', realistic: 'adj', feasible: 'adj', 'close-knit': 'adj',
  constructive: 'adj', 'spot-on': 'adj', 'well-structured': 'adj', actionable: 'adj',
  grateful: 'adj', punctual: 'adj', 'view-only': 'adj', impressed: 'adj', thoughtful: 'adj',
  flattered: 'adj', gorgeous: 'adj', spotless: 'adj', humble: 'adj', lagging: 'adj',
  hydrated: 'adj', energized: 'adj', 'cost-effective': 'adj', missing: 'adj',
  'must-try': 'adj', memorable: 'adj', furnished: 'adj', 'over-the-counter': 'adj',
  drowsy: 'adj', crispy: 'adj', savory: 'adj', flavorful: 'adj', fragile: 'adj',
  damaged: 'adj', defective: 'adj',
  regarding: 'prep',
  cheers: 'excl', congratulations: 'excl, n',
  recommend: 'v', refill: 'v, n', attach: 'v', forward: 'v', clarify: 'v',
  reschedule: 'v', confirm: 'v', exchange: 'v, n', refund: 'v, n', bargain: 'n, v',
  suggest: 'v', brainstorm: 'v', appreciate: 'v', 'double-check': 'v', troubleshoot: 'v',
  upgrade: 'v, n', update: 'v, n', estimate: 'v, n', 'binge-watch': 'v', unwind: 'v',
  speaking: 'v', dial: 'v', cough: 'v, n', restart: 'v', crash: 'v, n',
  prioritize: 'v', deliver: 'v', polish: 'v', improve: 'v', tweak: 'v, n',
  reiterate: 'v', welcome: 'v, excl', escort: 'v', finalize: 'v', proofread: 'v',
  repeat: 'v', unmute: 'v', rejoin: 'v', recharge: 'v', stretch: 'v',
  handle: 'v', collaborate: 'v', delegate: 'v', cancel: 'v', reimburse: 'v',
  mingle: 'v', compromise: 'v, n', recap: 'v, n', adjourn: 'v', activate: 'v',
  declare: 'v', forecast: 'n, v', drizzle: 'n, v', conflict: 'n, v', commute: 'n, v',
  discount: 'n, v', deposit: 'n, v', echo: 'n, v', toast: 'n, v',
  hometown: 'n', pleasure: 'n', weekend: 'n', traffic: 'n', caffeine: 'n',
  menu: 'n', specials: 'n', intersection: 'n', crosswalk: 'n', landmark: 'n',
  receipt: 'n', cashier: 'n', agenda: 'n', objective: 'n', concern: 'n',
  umbrella: 'n', breeze: 'n', heatwave: 'n', reservation: 'n', blocker: 'n',
  priority: 'n', milestone: 'n', 'follow-up': 'n', customs: 'n', 'half-day': 'n',
  extension: 'n', voicemail: 'n', symptom: 'n', fever: 'n', headache: 'n',
  prescription: 'n', pharmacy: 'n', dosage: 'n', 'check-up': 'n', screenshot: 'n',
  glitch: 'n', deadline: 'n', 'heads-up': 'n', siblings: 'n', favor: 'n',
  lifesaver: 'n', refreshments: 'n', reception: 'n', restroom: 'n', destination: 'n',
  seatbelt: 'n', meter: 'n', fare: 'n', shortcut: 'n', trunk: 'n', roundabout: 'n',
  draft: 'n', typo: 'n', revision: 'n', connection: 'n', burnout: 'n',
  workload: 'n', bandwidth: 'n', appointment: 'n', slot: 'n', 'walk-in': 'n',
  confirmation: 'n', 'no-show': 'n', budget: 'n', invoice: 'n', breakdown: 'n',
  emergency: 'n', wallet: 'n', embassy: 'n', belongings: 'n', promotion: 'n',
  achievement: 'n', takeaway: 'n', owner: 'n', sightseeing: 'n', itinerary: 'n',
  souvenir: 'n', hospitality: 'n', aisle: 'n', checkout: 'n', 'self-checkout': 'n',
  landlord: 'n', tenant: 'n', utilities: 'n', balcony: 'n', neighborhood: 'n',
  pharmacist: 'n', painkiller: 'n', balance: 'n', esim: 'n', coverage: 'n',
  signal: 'n', hotspot: 'n', roaming: 'n', showtime: 'n', craving: 'n',
  membership: 'n', cardio: 'n', weightlifting: 'n', treadmill: 'n', immigration: 'n',
  accommodation: 'n', fingerprint: 'n', broth: 'n', host: 'n', guest: 'n'
};

const PHRASAL_V_RE = /^(come|work|live|stay|get|pick|drop|hang|catch|check|sign|log|fill|put|take|turn|look|bring|carry|run|set|show|wrap|follow|reach|touch|break|cut|go|keep|make|pay|hand|pass|send|hold|call|figure|sort|calm|cool|warm|speed|slow|back|end|give|find|point|move|step|sit|stand)\s+(from|as|in|on|up|out|off|by|over|down|away|back|through|into|with|to|for|after|around|ahead)\b/i;

function inferCommPos(word) {
  const clean = String(word || '').trim();
  const lower = clean.toLowerCase();
  if (EXACT_POS[lower]) return EXACT_POS[lower];
  if (lower.includes('/')) {
    const first = lower.split('/')[0].trim();
    if (EXACT_POS[first]) return EXACT_POS[first];
    if (first.startsWith('the ') || first.startsWith('a ')) return 'n';
  }
  if (/^(allergic|keen|fond|good|bad|interested|afraid|scared|proud|famous|responsible|similar|different|based|ready|busy|available|open|closed|due)\s+(to|on|of|at|in|for|with|from|by)\b/i.test(lower)) {
    return 'adj + prep';
  }
  if (PHRASAL_V_RE.test(lower) && lower.split(/\s+/).length <= 3) return 'phr v';
  if (clean.includes(' ')) return 'phr';
  return 'n';
}

function attachPos(lesson) {
  return {
    ...lesson,
    vocab: (lesson.vocab || []).map(v => ({ ...v, pos: v.pos || inferCommPos(v.word) }))
  };
}

const enrichedBase = COMM_LESSONS.map(lesson => {
  const extra = COMM_ENRICH[lesson.id];
  if (!extra) return attachPos(lesson);
  return attachPos({
    ...lesson,
    vocab: [...lesson.vocab, ...(extra.extraVocab || [])],
    patterns: [...lesson.patterns, ...(extra.extraPatterns || [])],
    dialogue: [...lesson.dialogue, ...(extra.extraDialogue || [])],
    aiScenario: extra.aiScenario || null
  });
});

export const ALL_COMM_LESSONS = [...enrichedBase, ...COMM_DAILY_MORE.map(attachPos)];

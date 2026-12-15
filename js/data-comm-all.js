// Destination B1 Quest — Unified 48 Enriched Communication Lessons (30 Daily + 18 Basic Office)

import { COMM_LESSONS } from './data-comm.js';
import { COMM_ENRICH } from './data-comm-enrich.js';
import { COMM_DAILY_MORE } from './data-comm-daily-more.js';

const enrichedBase = COMM_LESSONS.map(lesson => {
  const extra = COMM_ENRICH[lesson.id];
  if (!extra) return lesson;
  return {
    ...lesson,
    vocab: [...lesson.vocab, ...(extra.extraVocab || [])],
    patterns: [...lesson.patterns, ...(extra.extraPatterns || [])],
    dialogue: [...lesson.dialogue, ...(extra.extraDialogue || [])],
    aiScenario: extra.aiScenario || null
  };
});

export const ALL_COMM_LESSONS = [...enrichedBase, ...COMM_DAILY_MORE];

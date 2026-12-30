// HiNo English — Adaptive SRS & Streak Evolution Constants (v219)

export const AUTO_MASTER_STREAK_TARGET = 5;

export const STREAK_EVOLUTION_TIERS = [
  { min: 30, id: 'legend', label: 'Huyền thoại', badge: '👑', color: '#f59e0b' },
  { min: 14, id: 'master', label: 'Bền bỉ', badge: '🔥', color: '#ef4444' },
  { min: 7,  id: 'rising', label: 'Đang bứt phá', badge: '⚡', color: '#8b5cf6' },
  { min: 3,  id: 'warm',   label: 'Vào guồng', badge: '✨', color: '#3b82f6' },
  { min: 0,  id: 'start',  label: 'Khởi hành', badge: '🌱', color: '#10b981' }
];

export function resolveStreakTier(streakDays = 0) {
  const n = Math.max(0, Number(streakDays) || 0);
  return STREAK_EVOLUTION_TIERS.find(t => n >= t.min) || STREAK_EVOLUTION_TIERS[STREAK_EVOLUTION_TIERS.length - 1];
}

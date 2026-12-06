export const SEASON_STORAGE_KEY = 'home_season_effect_v1';
export const SEASON_SPEED_STORAGE_KEY = 'home_season_speed_v1';

export const SEASON_SPEED_MODES = [
  { id: 'very_slow', label: '아주 천천히', icon: '🐢', multiplier: 0.45 },
  { id: 'slow',      label: '천천히',      icon: '🕊️', multiplier: 0.75 },
  { id: 'normal',    label: '보통',        icon: '🍃', multiplier: 1.05 },
  { id: 'fast',      label: '빠르게',      icon: '💨', multiplier: 1.45 },
];

export const SEASON_MODES = [
  { id: 'auto',   label: '자동',   icon: '🗓️', desc: '계절 자동' },
  { id: 'winter', label: '눈',     icon: '❄️', desc: '겨울 눈송이' },
  { id: 'spring', label: '벚꽃',   icon: '🌸', desc: '봄 벚꽃잎' },
  { id: 'summer', label: '반딧불', icon: '✨', desc: '여름 윤슬·반딧불' },
  { id: 'autumn', label: '단풍',   icon: '🍂', desc: '가을 낙엽·단풍' },
  { id: 'off',    label: '끄기',   icon: '⏸️', desc: '효과 끄기' },
];

export const SEASON_META = {
  winter: {
    label: '겨울 · 눈',
    icon: '❄️',
    glow: 'radial-gradient(ellipse at 50% 40%, rgba(186, 230, 253, 0.14) 0%, rgba(212, 175, 55, 0.06) 48%, transparent 76%)',
  },
  spring: {
    label: '봄 · 벚꽃',
    icon: '🌸',
    glow: 'radial-gradient(ellipse at 50% 40%, rgba(249, 168, 212, 0.14) 0%, rgba(253, 230, 138, 0.05) 50%, transparent 76%)',
  },
  summer: {
    label: '여름 · 반딧불',
    icon: '✨',
    glow: 'radial-gradient(ellipse at 50% 40%, rgba(110, 231, 183, 0.12) 0%, rgba(253, 224, 71, 0.06) 50%, transparent 76%)',
  },
  autumn: {
    label: '가을 · 단풍',
    icon: '🍂',
    glow: 'radial-gradient(ellipse at 50% 40%, rgba(251, 146, 60, 0.13) 0%, rgba(212, 175, 55, 0.06) 50%, transparent 76%)',
  },
  off: {
    label: '효과 꺼짐',
    icon: '⏸️',
    glow: 'none',
  },
};

const VALID_MODES = new Set(SEASON_MODES.map((m) => m.id));
const VALID_SPEEDS = new Set(['auto', ...SEASON_SPEED_MODES.map((s) => s.id)]);

export function isValidSeasonMode(mode) {
  return VALID_MODES.has(mode);
}

export function isValidSeasonSpeed(speedId) {
  return VALID_SPEEDS.has(speedId);
}

export function resolveSeasonSpeedId(localSpeed = 'auto', churchDefaultSpeed = 'slow') {
  const cleanLocal = isValidSeasonSpeed(localSpeed) ? localSpeed : 'auto';
  if (cleanLocal !== 'auto') return cleanLocal;
  const cleanChurch =
    churchDefaultSpeed && churchDefaultSpeed !== 'auto' && isValidSeasonSpeed(churchDefaultSpeed)
      ? churchDefaultSpeed
      : 'slow';
  return cleanChurch;
}

export function getSeasonSpeedMultiplier(speedId = 'slow') {
  const found = SEASON_SPEED_MODES.find((s) => s.id === speedId);
  return found ? found.multiplier : 0.75;
}

/**
 * Resolve meteorological season from date (Korea seasons: 3-5 spring, 6-8 summer, 9-11 autumn, 12-2 winter).
 */
export function getCalendarSeason(date = new Date()) {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

/**
 * Resolve the active visual effect ('winter' | 'spring' | 'summer' | 'autumn' | 'off')
 * given local preference, optional church default from Firestore, and calendar date.
 */
export function resolveSeasonEffect(localMode = 'auto', churchDefault = 'auto', date = new Date()) {
  const cleanLocal = isValidSeasonMode(localMode) ? localMode : 'auto';
  if (cleanLocal !== 'auto') return cleanLocal;

  const cleanChurch = isValidSeasonMode(churchDefault) ? churchDefault : 'auto';
  if (cleanChurch !== 'auto') return cleanChurch;

  return getCalendarSeason(date);
}

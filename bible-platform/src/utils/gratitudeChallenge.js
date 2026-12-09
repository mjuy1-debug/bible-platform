// 한줄감사 & 감사챌린지 유틸리티 (익명 가림 · 스트릭 · 도장판 · 추천 감사 글귀)

export const GRATITUDE_CHALLENGE_GOALS = [
  { days: 7, label: '7일 감사 습관', emoji: '🌱' },
  { days: 21, label: '21일 감사 여정', emoji: '🌿' },
  { days: 40, label: '40일 감사의 기적', emoji: '🌳' },
];

export const GRATITUDE_QUICK_PROMPTS = [
  { text: '오늘도 새로운 아침과 호흡을 주심에 감사합니다.', verse: '애 3:23' },
  { text: '사랑하는 가족과 교우들의 건강과 평안을 지켜주셔서 감사합니다.', verse: '살전 5:18' },
  { text: '작은 일에도 마음의 평강을 누릴 수 있어 감사합니다.', verse: '빌 4:6-7' },
  { text: '오늘 말씀과 기도로 다시 일어설 힘을 얻어 감사합니다.', verse: '시 100:4' },
  { text: '보이지 않는 곳에서도 선하게 인도하시는 주님께 감사합니다.', verse: '롬 8:28' },
];

export const GRATITUDE_VERSES = [
  '살전 5:18',
  '시 100:4',
  '시 136:1',
  '골 3:15',
  '빌 4:6',
  '시 50:23',
];

export const ANONYMOUS_WARM_ALIASES = [
  '따뜻한 촛불',
  '은혜의 햇살',
  '새벽의 감사',
  '기쁨의 나그네',
  '평안의 열매',
  '소망의 작은별',
  '온유한 시냇물',
  '감사의 백합화',
];

const STORAGE_KEYS = {
  DEVICE_SECRET: 'bethel_gratitude_anon_secret_v1',
  GOAL_DAYS: 'bethel_gratitude_goal_days_v1',
  MASK_MODE: 'bethel_gratitude_mask_mode_v1',
  WARM_ALIAS: 'bethel_gratitude_warm_alias_v1',
  AMEN_IDS: 'bethel_gratitude_amen_ids_v1',
};

export function getLocalDateKey(dateInput = new Date()) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    return dateInput;
  }
  const dt = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(dt.getTime())) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function shiftDateKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
  dt.setDate(dt.getDate() + deltaDays);
  return getLocalDateKey(dt);
}

// 이름/아이디가 절대 노출되지 않는 일방향 해시 소유자 토큰 생성 (본인 글 삭제 식별 전용)
function fnvHash(input, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(36);
}

export function getGratitudeOwnerToken(uid) {
  let secret = '';
  try {
    secret = localStorage.getItem(STORAGE_KEYS.DEVICE_SECRET) || '';
    if (!secret) {
      secret = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(STORAGE_KEYS.DEVICE_SECRET, secret);
    }
  } catch {
    secret = 'fallback_guest_token';
  }
  const raw = uid ? `bethel-uid::${uid}` : `bethel-guest::${secret}`;
  return `gt_${fnvHash(raw, 2166136261)}_${fnvHash(raw + '#salt', 3735928559)}`;
}

// 이름 또는 이메일을 ** 마스킹 (옵션 선택 시에만 사용, 기본값은 완전 익명 '익명의 성도')
export function maskDisplayName(rawName) {
  const clean = String(rawName || '').trim();
  if (!clean) return '익명의 성도';
  if (clean.includes('@')) {
    const [local] = clean.split('@');
    if (local.length <= 2) return `${local[0] || '*'}** 성도`;
    return `${local.slice(0, 2)}${'*'.repeat(Math.min(4, local.length - 2))} 성도`;
  }
  if (clean.length === 1) return `${clean}* 성도`;
  if (clean.length === 2) return `${clean[0]}* 성도`;
  return `${clean[0]}${'*'.repeat(Math.min(3, clean.length - 1))} 성도`;
}

export function pickOrLoadWarmAlias() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.WARM_ALIAS);
    if (saved && ANONYMOUS_WARM_ALIASES.includes(saved)) return saved;
    const picked = ANONYMOUS_WARM_ALIASES[Math.floor(Math.random() * ANONYMOUS_WARM_ALIASES.length)];
    localStorage.setItem(STORAGE_KEYS.WARM_ALIAS, picked);
    return picked;
  } catch {
    return ANONYMOUS_WARM_ALIASES[0];
  }
}

export function loadMaskMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.MASK_MODE);
    if (saved === 'anon' || saved === 'alias' || saved === 'masked') return saved;
  } catch {
    // ignore
  }
  return 'anon';
}

export function saveMaskMode(mode) {
  try {
    localStorage.setItem(STORAGE_KEYS.MASK_MODE, mode);
  } catch {
    // ignore
  }
}

export function resolvePublicGratitudeAuthor(maskMode, displayNameOrEmail) {
  if (maskMode === 'alias') return pickOrLoadWarmAlias();
  if (maskMode === 'masked') return maskDisplayName(displayNameOrEmail);
  return '익명의 성도';
}

export function loadGoalDays() {
  try {
    const n = Number(localStorage.getItem(STORAGE_KEYS.GOAL_DAYS));
    if (n === 7 || n === 21 || n === 40) return n;
  } catch {
    // ignore
  }
  return 21;
}

export function saveGoalDays(days) {
  try {
    localStorage.setItem(STORAGE_KEYS.GOAL_DAYS, String(days));
  } catch {
    // ignore
  }
}

export function loadAmenedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AMEN_IDS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function markAmenedId(id) {
  const prev = loadAmenedIds();
  if (prev.includes(id)) return prev;
  const next = [id, ...prev].slice(0, 300);
  try {
    localStorage.setItem(STORAGE_KEYS.AMEN_IDS, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function calculateGratitudeStats(gratitudes = [], goalDays = 21) {
  const todayKey = getLocalDateKey(new Date());
  const yesterdayKey = shiftDateKey(todayKey, -1);

  const uniqueSet = new Set();
  for (const item of gratitudes || []) {
    const k = item?.dateKey || (item?.createdAt ? getLocalDateKey(item.createdAt) : '');
    if (k && /^\d{4}-\d{2}-\d{2}$/.test(k)) {
      uniqueSet.add(k);
    }
  }

  const sortedAsc = Array.from(uniqueSet).sort();
  const doneToday = uniqueSet.has(todayKey);

  // 현재 진행 중인 연속 감사 스트릭 (오늘 썼으면 오늘부터, 아직 안 썼으면 어제부터 계산)
  let currentStreak = 0;
  let cursor = doneToday ? todayKey : (uniqueSet.has(yesterdayKey) ? yesterdayKey : null);
  while (cursor && uniqueSet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // 역대 최장 연속 일수
  let longestStreak = 0;
  let run = 0;
  let prevDate = null;
  for (const dk of sortedAsc) {
    if (prevDate && shiftDateKey(prevDate, 1) === dk) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevDate = dk;
  }

  const todayCount = (gratitudes || []).filter(
    (g) => (g?.dateKey || (g?.createdAt ? getLocalDateKey(g.createdAt) : '')) === todayKey
  ).length;

  const completedCycles = currentStreak > 0 ? Math.floor(currentStreak / goalDays) : 0;
  const activeStepInGoal =
    currentStreak === 0 ? 0 : currentStreak % goalDays === 0 ? goalDays : currentStreak % goalDays;

  const badge =
    currentStreak >= 40
      ? '🏆 40일 감사의 기적 완주'
      : currentStreak >= 21
      ? '🌿 21일 감사 습관 정복'
      : currentStreak >= 7
      ? '🌱 7일 감사 싹틔움'
      : currentStreak >= 1
      ? '✨ 감사 챌린지 도전중'
      : '🤍 오늘의 첫 감사를 기다려요';

  return {
    todayKey,
    doneToday,
    todayCount,
    totalCount: (gratitudes || []).length,
    totalUniqueDays: uniqueSet.size,
    currentStreak,
    longestStreak,
    goalDays,
    completedCycles,
    activeStepInGoal,
    badge,
    uniqueDatesSet: uniqueSet,
  };
}

export function formatGratitudeTimestamp(item) {
  if (item?.dateKey) {
    const today = getLocalDateKey();
    const yesterday = shiftDateKey(today, -1);
    if (item.dateKey === today) {
      const dt = item?.createdAt?.toDate ? item.createdAt.toDate() : null;
      if (dt) {
        return `오늘 ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
      }
      return '오늘';
    }
    if (item.dateKey === yesterday) return '어제';
    return item.dateKey.replace(/-/g, '.');
  }
  const dt = item?.createdAt?.toDate ? item.createdAt.toDate() : null;
  if (!dt) return '방금 전';
  return `${dt.getMonth() + 1}월 ${dt.getDate()}일`;
}

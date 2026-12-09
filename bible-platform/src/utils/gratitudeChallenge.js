// 한줄감사 & 감사챌린지 유틸리티 (아이디·이름 마스킹 · N번째 넘버링 · 100감사 성장 · 명예의 전당)

export const GRATITUDE_CHALLENGE_GOALS = [
  { days: 7, label: '7일 감사 습관', emoji: '🌱' },
  { days: 21, label: '21일 감사 여정', emoji: '🌿' },
  { days: 40, label: '40일 감사의 기적', emoji: '🪴' },
  { days: 100, label: '100일 감사 훈련', emoji: '🌲' },
  { days: 365, label: '365일 1년 감사', emoji: '🌳' },
];

export const GRATITUDE_MILESTONE_STEPS = [5, 10, 21, 30, 50, 100, 150, 200, 300, 500, 1000];

export const GRATITUDE_BANNER_VERSES = [
  { text: '범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라', ref: '데살로니가전서 5:18' },
  { text: '여호와께 감사하라 그는 선하시며 그 인자하심이 영원함이로다', ref: '시편 136:1' },
  { text: '감사함으로 그의 문에 들어가며 찬송함으로 그의 궁정에 들어가서 그에게 감사하며 그의 이름을 송축할지어다', ref: '시편 100:4' },
  { text: '감사로 제사를 드리는 자가 나를 영화롭게 하나니 그의 행위를 옳게 하는 자에게 내가 하나님의 구원을 보이리라', ref: '시편 50:23' },
  { text: '아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라', ref: '빌립보서 4:6' },
];

export const GRATITUDE_TAGS = ['#일상', '#가족', '#말씀', '#예배', '#건강', '#교우', '#일터'];

export const GRATITUDE_QUICK_PROMPTS = [
  { text: '오늘도 새로운 아침과 호흡을 주심에 감사합니다.', verse: '애 3:23', tag: '#일상' },
  { text: '사랑하는 가족과 교우들의 건강과 평안을 지켜주셔서 감사합니다.', verse: '살전 5:18', tag: '#가족' },
  { text: '작은 일에도 마음의 평강을 누릴 수 있어 감사합니다.', verse: '빌 4:6', tag: '#일상' },
  { text: '오늘 말씀과 기도로 다시 일어설 힘을 얻어 감사합니다.', verse: '시 100:4', tag: '#말씀' },
  { text: '주일과 예배 가운데 은혜를 부어주셔서 감사합니다.', verse: '시 50:23', tag: '#예배' },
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
  MASK_MODE: 'bethel_gratitude_mask_mode_v2',
  WARM_ALIAS: 'bethel_gratitude_warm_alias_v1',
  AMEN_IDS: 'bethel_gratitude_amen_ids_v1',
  REPORTED_IDS: 'bethel_gratitude_reported_ids_v1',
  POSTED_MILESTONES: 'bethel_gratitude_posted_milestones_v1',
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

// 이름/아이디가 절대 노출되지 않는 일방향 해시 소유자 토큰 생성 (본인 글 삭제 및 참여자 수 집계 전용)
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

// 갓피플 스타일: 이메일 아이디 앞 3글자 + *** 또는 한글 이름 첫 글자 + **
export function maskIdOrNameStar(email, displayName, ownerToken = '') {
  const cleanEmail = String(email || '').trim();
  if (cleanEmail && cleanEmail.includes('@')) {
    const local = cleanEmail.split('@')[0] || '';
    if (local.length >= 3) return `${local.slice(0, 3)}***`;
    if (local.length > 0) return `${local}***`;
  }
  const cleanName = String(displayName || '').trim();
  if (cleanName) {
    if (/^[A-Za-z0-9_.-]+$/.test(cleanName)) {
      return `${cleanName.slice(0, Math.min(3, cleanName.length))}***`;
    }
    if (cleanName.length === 1) return `${cleanName}*`;
    if (cleanName.length === 2) return `${cleanName[0]}*`;
    return `${cleanName[0]}${'*'.repeat(Math.min(2, cleanName.length - 1))}`;
  }
  const tail = String(ownerToken || '').replace(/^gt_/, '').slice(0, 3);
  return tail ? `${tail}***` : '성도***';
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

// maskMode: 'id_mask' (기본: abc*** / 김**) | 'anon' (익명의 성도) | 'alias' (따뜻한 별칭)
export function loadMaskMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.MASK_MODE);
    if (saved === 'id_mask' || saved === 'anon' || saved === 'alias') return saved;
  } catch {
    // ignore
  }
  return 'id_mask';
}

export function saveMaskMode(mode) {
  try {
    localStorage.setItem(STORAGE_KEYS.MASK_MODE, mode);
  } catch {
    // ignore
  }
}

export function resolvePublicGratitudeAuthor(maskMode, { email = '', displayName = '', ownerToken = '' } = {}) {
  if (maskMode === 'anon') return '익명의 성도';
  if (maskMode === 'alias') return pickOrLoadWarmAlias();
  return maskIdOrNameStar(email, displayName, ownerToken);
}

export function loadGoalDays() {
  try {
    const n = Number(localStorage.getItem(STORAGE_KEYS.GOAL_DAYS));
    if ([7, 21, 40, 100, 365].includes(n)) return n;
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

export function loadReportedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REPORTED_IDS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function markReportedId(id) {
  const prev = loadReportedIds();
  if (prev.includes(id)) return prev;
  const next = [id, ...prev].slice(0, 200);
  try {
    localStorage.setItem(STORAGE_KEYS.REPORTED_IDS, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadPostedMilestones(ownerToken) {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEYS.POSTED_MILESTONES}_${ownerToken}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function markPostedMilestone(ownerToken, milestoneNum) {
  const prev = loadPostedMilestones(ownerToken);
  if (prev.includes(milestoneNum)) return prev;
  const next = [...prev, milestoneNum];
  try {
    localStorage.setItem(`${STORAGE_KEYS.POSTED_MILESTONES}_${ownerToken}`, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function getGrowthStage(totalCount) {
  const n = Number(totalCount) || 0;
  if (n >= 100) {
    return { emoji: '🌳', title: '100감사 열매 맺은 풍성한 숲', nextTarget: Math.ceil((n + 1) / 100) * 100, progressPct: 100 };
  }
  if (n >= 70) {
    return { emoji: '🌲', title: '100감사 완주가 눈앞인 큰 나무', nextTarget: 100, progressPct: n };
  }
  if (n >= 30) {
    return { emoji: '🪴', title: '매일 감사가 뿌리내리는 어린나무', nextTarget: 100, progressPct: n };
  }
  if (n >= 10) {
    return { emoji: '🌿', title: '은혜의 잎사귀가 자라는 중', nextTarget: 100, progressPct: n };
  }
  if (n >= 1) {
    return { emoji: '🌱', title: '#100감사챌린지 새싹 도전중!', nextTarget: 100, progressPct: n };
  }
  return { emoji: '🌰', title: '오늘 첫 감사의 씨앗을 심어보세요', nextTarget: 100, progressPct: 0 };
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

  let currentStreak = 0;
  let cursor = doneToday ? todayKey : (uniqueSet.has(yesterdayKey) ? yesterdayKey : null);
  while (cursor && uniqueSet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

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

  const totalCount = (gratitudes || []).length;
  const completedCycles = currentStreak > 0 ? Math.floor(currentStreak / goalDays) : 0;
  const activeStepInGoal =
    currentStreak === 0 ? 0 : currentStreak % goalDays === 0 ? goalDays : currentStreak % goalDays;

  const growthStage = getGrowthStage(totalCount);

  return {
    todayKey,
    doneToday,
    todayCount,
    totalCount,
    totalUniqueDays: uniqueSet.size,
    currentStreak,
    longestStreak,
    goalDays,
    completedCycles,
    activeStepInGoal,
    growthStage,
    uniqueDatesSet: uniqueSet,
  };
}

export function buildYearMonthlyStampData(uniqueDatesSet, year = new Date().getFullYear()) {
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const totalYearDays = isLeap ? 366 : 365;
  let yearCompletedDays = 0;

  const months = Array.from({ length: 12 }, (_, idx) => {
    const month = idx + 1;
    const daysInMonth = new Date(year, month, 0).getDate();
    const prefix = `${year}-${String(month).padStart(2, '0')}-`;
    let count = 0;
    uniqueDatesSet.forEach((dk) => {
      if (dk.startsWith(prefix)) count += 1;
    });
    yearCompletedDays += count;
    return {
      month,
      label: `${month}월`,
      daysInMonth,
      completedDaysCount: count,
    };
  });

  const yearPct = Math.min(100, Math.round((yearCompletedDays / totalYearDays) * 1000) / 10);
  return { year, totalYearDays, yearCompletedDays, yearPct, months };
}

export function getMonthCalendarCells(year, month, uniqueDatesSet) {
  const todayKey = getLocalDateKey(new Date());
  const firstWeekday = new Date(year, month - 1, 1).getDay(); // 0(일) ~ 6(토)
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push({ empty: true, key: `empty_${i}` });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({
      empty: false,
      key: dateKey,
      day,
      dateKey,
      stamped: uniqueDatesSet.has(dateKey),
      isToday: dateKey === todayKey,
    });
  }
  return cells;
}

export function formatRelativeTimeAgo(item) {
  const dt = item?.createdAt?.toDate
    ? item.createdAt.toDate()
    : item?.createdAt
    ? new Date(item.createdAt)
    : null;

  if (dt && !Number.isNaN(dt.getTime())) {
    const diffSec = Math.max(0, Math.floor((Date.now() - dt.getTime()) / 1000));
    if (diffSec < 60) return '방금 전';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `약 ${diffMin}분 전`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `약 ${diffHour}시간 전`;
    const diffDay = Math.floor(diffHour / 24);
    if (diffDay === 1) return '어제';
    if (diffDay < 7) return `${diffDay}일 전`;
    return `${dt.getFullYear()}.${String(dt.getMonth() + 1).padStart(2, '0')}.${String(dt.getDate()).padStart(2, '0')}`;
  }

  if (item?.dateKey) {
    const today = getLocalDateKey();
    if (item.dateKey === today) return '오늘';
    if (item.dateKey === shiftDateKey(today, -1)) return '어제';
    return item.dateKey.replace(/-/g, '.');
  }
  return '방금 전';
}

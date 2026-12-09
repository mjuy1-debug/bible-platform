// src/services/notificationService.js
// FCM Web Push 알림 및 브라우저 알림 서비스

import { getMessagingInstance, getToken, VAPID_KEY, db } from './firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { getTodayVerse } from '../data/dailyVerses';

const SETTINGS_KEY = 'bible_notification_settings';
const DEVICE_ID_KEY = 'fcm_device_id';
const ADMIN_EMAILS = ['mjuy1@naver.com'];

// 기본 알림 설정
const DEFAULT_SETTINGS = {
  enabled: false,
  morningTime: '06:00', // 아침 6시 기본
  sound: true,
  topics: {
    dailyVerse: true,   // 매일 아침 오늘의 말씀
    prayerWall: true,   // 중보 기도 새 글
    announcements: true // 교회 공지
  }
};

function getOrCreateDeviceId() {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = `d_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

function resolveIsAdmin(currentUser, explicitIsAdmin = false) {
  if (explicitIsAdmin) return true;
  const email = (currentUser?.email || '').toLowerCase();
  return Boolean(email && ADMIN_EMAILS.includes(email));
}

function getFcmDocId(currentUser) {
  const deviceId = getOrCreateDeviceId();
  return currentUser?.uid ? `${currentUser.uid}_${deviceId}` : `anon_${deviceId}`;
}

async function getMessagingSwRegistration() {
  if (!('serviceWorker' in navigator)) return null;
  const base = import.meta.env.BASE_URL || '/';
  const swUrl = `${base}firebase-messaging-sw.js`;
  const existing = await navigator.serviceWorker.getRegistration(base);
  if (existing) {
    existing.update().catch(() => {});
    return existing;
  }
  const reg = await navigator.serviceWorker.register(swUrl, { scope: base });
  await navigator.serviceWorker.ready;
  return reg;
}

/**
 * 저장된 알림 설정 가져오기 (구 Profile push_* 키와 통합)
 */
export function getNotificationSettings() {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    const legacyEnabled = localStorage.getItem('push_enabled');
    const legacyHour = localStorage.getItem('push_hour');
    const legacyMinute = localStorage.getItem('push_minute');

    const merged = {
      ...DEFAULT_SETTINGS,
      ...parsed,
      topics: { ...DEFAULT_SETTINGS.topics, ...(parsed.topics || {}) },
    };

    if (!saved && legacyEnabled === 'true') {
      merged.enabled = true;
    } else if (legacyEnabled === 'true' && parsed.enabled === undefined) {
      merged.enabled = true;
    }

    if (!parsed.morningTime && legacyHour !== null) {
      const hh = String(Math.max(0, Math.min(23, parseInt(legacyHour, 10) || 6))).padStart(2, '0');
      const mm = String(Math.max(0, Math.min(59, parseInt(legacyMinute || '0', 10) || 0))).padStart(2, '0');
      merged.morningTime = `${hh}:${mm}`;
    }

    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/**
 * 알림 설정 저장 및 Firestore 동기화
 */
export async function saveNotificationSettings(settings, currentUser = null, options = {}) {
  try {
    const prev = getNotificationSettings();
    const timeChanged = Boolean(settings.morningTime && settings.morningTime !== prev.morningTime);

    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    if (settings.morningTime) {
      const [h, m] = settings.morningTime.split(':').map(Number);
      localStorage.setItem('push_hour', String(isNaN(h) ? 6 : h));
      localStorage.setItem('push_minute', String(isNaN(m) ? 0 : m));
    }
    localStorage.setItem('push_enabled', settings.enabled ? 'true' : 'false');

    if (timeChanged || options.resetTodaySchedule) {
      localStorage.removeItem('last_daily_verse_notif_date');
    }

    await syncNotificationToFirestore(settings, currentUser, {
      ...options,
      resetTodaySchedule: timeChanged || options.resetTodaySchedule,
    });
  } catch (e) {
    console.error('설정 저장 실패:', e);
  }
}

/**
 * Firestore fcmTokens 컬렉션과 기기별 토큰/시간/토픽/관리자 여부 동기화
 */
export async function syncNotificationToFirestore(settings, currentUser = null, options = {}) {
  try {
    const token = options.token || localStorage.getItem('fcm_token');
    if (!token && !currentUser?.uid) return;

    const deviceId = getOrCreateDeviceId();
    const docId = getFcmDocId(currentUser);
    localStorage.setItem('fcm_device_uid', docId);

    const [h, m] = (settings.morningTime || '06:00').split(':').map(Number);
    const isAdminFlag = resolveIsAdmin(currentUser, options.isAdmin);

    const dataToSave = {
      enabled: !!settings.enabled,
      notifHour: isNaN(h) ? 6 : h,
      notifMinute: isNaN(m) ? 0 : m,
      topics: settings.topics || { dailyVerse: true, prayerWall: true, announcements: true },
      isAdmin: isAdminFlag,
      deviceId,
      updatedAt: serverTimestamp()
    };

    if (token) dataToSave.token = token;
    if (currentUser?.uid) {
      dataToSave.uid = currentUser.uid;
      dataToSave.email = currentUser.email || '';
      dataToSave.displayName = currentUser.displayName || '';
    }
    if (options.resetTodaySchedule) {
      dataToSave.lastDailyVerseDate = '';
    }

    await setDoc(doc(db, 'fcmTokens', docId), dataToSave, { merge: true });

    // 로그인 전 익명 토큰 문서 또는 과거 단일 uid 문서와 토큰 중복 방지 정리
    if (currentUser?.uid && token) {
      const anonDocId = `anon_${deviceId}`;
      setDoc(doc(db, 'fcmTokens', anonDocId), { enabled: false, migratedTo: docId }, { merge: true }).catch(() => {});

      try {
        const legacyRef = doc(db, 'fcmTokens', currentUser.uid);
        const legacySnap = await getDoc(legacyRef);
        if (legacySnap.exists() && legacySnap.data()?.token === token) {
          await setDoc(legacyRef, { enabled: false, migratedTo: docId }, { merge: true });
        }
      } catch {
        // 읽기 규칙 제한 시 무시
      }
    }
  } catch (err) {
    console.warn('Firestore fcmTokens 동기화 건너뜀:', err?.message);
  }
}

/**
 * 알림 권한 요청 및 FCM 토큰 발급 (백그라운드 푸시 등록)
 */
export async function requestNotificationPermission(currentUser = null, isAdmin = false) {
  if (!('Notification' in window)) {
    return { ok: false, error: '이 브라우저는 웹 알림을 지원하지 않습니다.' };
  }

  try {
    // 1. 브라우저 권한 요청
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      return { ok: false, error: '알림 권한이 거부되었습니다. 브라우저 설정에서 권한을 허용해주세요.' };
    }

    // 2. 서비스 워커 등록 확인
    let swReg = null;
    try {
      swReg = await getMessagingSwRegistration();
    } catch (swErr) {
      console.warn('서비스워커 등록 경고:', swErr);
    }

    // 3. FCM 토큰 획득
    let token = null;
    try {
      const msg = await getMessagingInstance();
      if (msg) {
        token = await getToken(msg, {
          vapidKey: VAPID_KEY,
          serviceWorkerRegistration: swReg || undefined
        });
      }
    } catch (fcmErr) {
      console.warn('FCM 토큰 발급 경고 (로컬 알림으로 폴백):', fcmErr.message);
    }

    if (token) {
      localStorage.setItem('fcm_token', token);
    }

    const current = getNotificationSettings();
    const updated = { ...current, enabled: true };
    const [h, m] = (updated.morningTime || '06:00').split(':').map(Number);
    const notifHour = isNaN(h) ? 6 : h;
    const notifMinute = isNaN(m) ? 0 : m;

    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    localStorage.setItem('push_enabled', 'true');
    localStorage.setItem('push_hour', String(notifHour));
    localStorage.setItem('push_minute', String(notifMinute));

    // 4. Firestore에 기기별 토큰 + 설정 + 관리자 여부 저장
    if (token) {
      await syncNotificationToFirestore(updated, currentUser, { token, isAdmin });
    }

    return { ok: true, token, permission };
  } catch (error) {
    console.error('알림 권한 요청 실패:', error);
    return { ok: false, error: error.message };
  }
}

/**
 * 앱 시작 / 로그인 시 이미 알림 허용된 기기의 FCM 토큰 및 관리자 권한을 자동 최신화
 */
export async function syncActiveFcmOnLogin(currentUser = null, isAdmin = false) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return null;
    const settings = getNotificationSettings();
    if (!settings.enabled) return null;

    let swReg = null;
    try {
      swReg = await getMessagingSwRegistration();
    } catch { /* ignore */ }

    let token = localStorage.getItem('fcm_token');
    const msg = await getMessagingInstance();
    if (msg) {
      try {
        const freshToken = await getToken(msg, {
          vapidKey: VAPID_KEY,
          serviceWorkerRegistration: swReg || undefined
        });
        if (freshToken) {
          token = freshToken;
          localStorage.setItem('fcm_token', freshToken);
        }
      } catch {
        // 오프라인/일시 실패 시 기존 토큰으로 설정만 동기화
      }
    }

    if (token) {
      await syncNotificationToFirestore(settings, currentUser, { token, isAdmin });
    }
    return token;
  } catch (err) {
    console.warn('FCM 자동 동기화 건너뜀:', err?.message);
    return null;
  }
}

/**
 * 브라우저 로컬 알림 발송 (테스트 또는 로컬 스케줄용)
 */
export function showLocalNotification(title, options = {}) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return false;
  }

  const defaultOptions = {
    icon: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png',
    badge: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png',
    tag: 'bible-notification',
    vibrate: [300, 150, 300],
    renotify: true,
    requireInteraction: true,
    ...options
  };

  try {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, defaultOptions);
      });
    } else {
      new Notification(title, defaultOptions);
    }
    return true;
  } catch (e) {
    console.error('알림 발송 실패:', e);
    return false;
  }
}

/**
 * 오늘의 말씀 알림 조건 검사 및 발송
 * - 강제 발송(force=true)이거나, 현재 시각이 설정된 알림 시간(예: 07:00) 일치 구간일 때만 발송
 * - 앱 접속 시 엉뚱한 시간에 갑자기 팝업이 뜨는 현상을 완벽 방지
 */
export function checkAndTriggerDailyVerseNotification(force = false) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return false;
  }

  const settings = getNotificationSettings();
  if (!settings.enabled && !force) {
    return false;
  }

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const lastSentDate = localStorage.getItem('last_daily_verse_notif_date');

  // 오늘 이미 발송되었고 강제 발송이 아니면 건너뜀
  if (lastSentDate === todayStr && !force) {
    return false;
  }

  // 시간 일치 검사 (force가 아닐 때 설정된 시간 창 체크)
  if (!force) {
    const [targetHour, targetMinute] = (settings.morningTime || '06:00').split(':').map(Number);
    const curHour = today.getHours();
    const curMinute = today.getMinutes();

    // 현재 시각이 설정된 시각(시/분)과 일치(또는 10분 이내)하지 않으면 발송하지 않음
    const isTargetHour = curHour === (isNaN(targetHour) ? 6 : targetHour);
    const minuteDiff = curMinute - (isNaN(targetMinute) ? 0 : targetMinute);
    const isTargetMinute = minuteDiff >= 0 && minuteDiff < 10;

    if (!isTargetHour || !isTargetMinute) {
      return false;
    }
  }

  const todayVerse = getTodayVerse();
  const title = `☀️ [화도벧엘교회] 오늘의 은혜로운 말씀`;
  const body = `"${todayVerse.text}"\n- ${todayVerse.ref} -`;

  const success = showLocalNotification(title, {
    body,
    tag: `daily-verse-${todayStr}`,
    data: { url: window.location.origin + window.location.pathname }
  });

  if (success) {
    localStorage.setItem('last_daily_verse_notif_date', todayStr);
  }

  return success;
}

/**
 * 테스트 알림 발송
 */
export function sendTestNotification() {
  const todayVerse = getTodayVerse();
  return showLocalNotification('☀️ [화도벧엘교회] 오늘의 은혜로운 말씀', {
    body: `"${todayVerse.text}"\n- ${todayVerse.ref} -`,
    tag: 'test-daily-verse'
  });
}

/**
 * 관리자: 전체 성도에게 오늘의 말씀 푸시 브로드캐스트 발송
 */
export async function broadcastDailyVerseToAll(currentUser) {
  const todayVerse = getTodayVerse();
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const notifData = {
    type: 'daily_verse',
    title: '☀️ [화도벧엘교회] 오늘의 은혜로운 말씀',
    body: `"${todayVerse.text}"\n- ${todayVerse.ref} -`,
    verseText: todayVerse.text,
    verseRef: todayVerse.ref,
    senderUid: currentUser?.uid || 'admin',
    senderName: currentUser?.displayName || '관리자',
    createdAt: serverTimestamp(),
    dateStr: todayStr
  };

  const { addDoc, collection } = await import('firebase/firestore');
  return addDoc(collection(db, 'broadcastNotifications'), notifData);
}

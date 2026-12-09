import React, { useContext, useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';
import Home from './pages/Home';
import Read from './pages/Read';
import Devotion from './pages/Devotion';
import AiAssistant from './pages/AiAssistant';
import Plan from './pages/Plan';
import Schedule from './pages/Schedule';
import Profile from './pages/Profile';
import Search from './pages/Search';
import Favorites from './pages/Favorites';
import Sermons from './pages/Sermons';
import VerseCard from './pages/VerseCard';
import Prayer from './pages/Prayer';
import PrayerWall from './pages/PrayerWall';
import GratitudeChallenge from './pages/GratitudeChallenge';
import Groups from './pages/Groups';
import Bulletin from './pages/Bulletin';
import Memorize from './pages/Memorize';
import BibleMap from './pages/BibleMap';
import Hymns from './pages/Hymns';
import GospelSongs from './pages/GospelSongs';
import Stats from './pages/Stats';
import Quiz from './pages/Quiz';
import Announce from './pages/Announce';
import Gallery from './pages/Gallery';
import AdminDashboard from './pages/AdminDashboard';
import ApprovalPending from './components/ApprovalPending';
import LiveBanner from './components/LiveBanner';
import PwaInstallModal from './components/PwaInstallModal';
import ScrollToTop from './components/ScrollToTop';
import { CHURCH_DEPARTMENT_NAMES } from './data/churchDepartments';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider, UserContext } from './context/UserContext';
import { getMessagingInstance, onMessage, db } from './services/firebase';
import { collection, doc, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { checkAndTriggerDailyVerseNotification } from './services/notificationService';
import { detectInAppBrowser, openInExternalBrowser, copyUrlSafely } from './utils/inAppBrowser';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.error('App render error:', err);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: '#f8fafc', padding: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>⛪</div>
          <h2 style={{ margin: '0 0 8px', color: '#ffd700' }}>화면을 불러오는 중 문제가 발생했습니다</h2>
          <p style={{ margin: '0 0 18px', fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5, wordBreak: 'keep-all' }}>
            카카오톡 등 인앱 브라우저에서는 연결이 제한될 수 있습니다.<br />Safari 또는 Chrome으로 열어주세요.
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => { if (!openInExternalBrowser()) window.location.reload(); }}
              style={{ padding: '10px 18px', borderRadius: '12px', border: 'none', background: '#fbbf24', color: '#111827', fontWeight: 700, cursor: 'pointer' }}
            >
              Safari / 외부 브라우저로 열기
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{ padding: '10px 18px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.25)', background: 'transparent', color: '#f8fafc', fontWeight: 600, cursor: 'pointer' }}
            >
              새로고침
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── 독립 직분/구역 수정 모달 (입력 포커스 유지) ──
const ProfileEditModal = ({ initialName = '', initialPosition = '', initialDistrict = '', onSave, onClose }) => {
  const [name, setName] = useState(initialName);
  const [position, setPosition] = useState(initialPosition);
  const [district, setDistrict] = useState(initialDistrict);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '1.5rem',
      backdropFilter: 'blur(8px)',
    }}>
      <div style={{
        background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
        borderRadius: '20px', padding: '2rem', width: '100%', maxWidth: '380px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      }}>
        <h3 style={{ color: 'var(--accent-gold)', marginBottom: '1.25rem', textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>
          ✏️ 실명 및 직분 / 구역 입력
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', textAlign: 'center', lineHeight: 1.5 }}>
          교회 성도 확인 및 빠른 승인을 위해<br />
          <strong style={{ color: '#ffd700' }}>실명(본명)</strong>과 <strong style={{ color: '#ffd700' }}>직분</strong>을 정확하게 입력해주세요.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.35rem', fontWeight: 600 }}>
              성도 실명 (본명) *
            </label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="예: 홍길동"
              style={{
                width: '100%', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--text-primary)', fontSize: '0.95rem',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.35rem', fontWeight: 600 }}>
              교회 직분
            </label>
            <select
              value={position}
              onChange={e => setPosition(e.target.value)}
              style={{
                width: '100%', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--text-primary)', fontSize: '0.95rem',
              }}
            >
              <option value="">직분을 선택해주세요</option>
              {['성도', '집사', '권사', '장로', '전도사', '목사', '사모', '청년', '어린이/청소년'].map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.35rem', fontWeight: 600 }}>
              소속 기관 / 부서 *
            </label>
            <select
              value={district}
              onChange={e => setDistrict(e.target.value)}
              style={{
                width: '100%', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--text-primary)', fontSize: '0.95rem',
              }}
            >
              <option value="">소속 기관을 선택해주세요</option>
              {CHURCH_DEPARTMENT_NAMES.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onSave({ displayName: name.trim() || undefined, position, district })}
            style={{
              background: 'linear-gradient(135deg, var(--accent-gold), #b8860b)',
              border: 'none', borderRadius: '12px', color: '#1a1400',
              padding: '0.85rem', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
              marginTop: '0.5rem',
            }}
          >
            저장하기
          </button>
          <button
            onClick={onClose}
            style={{
              background: 'transparent', border: '1px solid var(--glass-border)',
              borderRadius: '12px', color: 'var(--text-secondary)', padding: '0.75rem', cursor: 'pointer',
            }}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
};

const AppInner = () => {
  const {
    toast, showToast, currentUser, memberStatus, memberProfile, isAdmin,
    isOpenAccessMode, updateMemberProfile, loginWithGoogle,
    isInstallModalOpen, closeInstallModal, openInstallModal, deferredPrompt, isStandalone
  } = useContext(UserContext);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [{ isKakao, isInApp, isIOS }] = useState(() => detectInAppBrowser());

  // ── 0-A. 카카오톡 등 인앱 브라우저 외부 브라우저(Safari/Chrome) 자동 전환 시도 ──
  useEffect(() => {
    if (!isKakao) return;
    try {
      if (sessionStorage.getItem('kakao_ext_attempted')) return;
      sessionStorage.setItem('kakao_ext_attempted', '1');
    } catch {
      // ignore storage failure in private webview
    }
    openInExternalBrowser();
  }, [isKakao]);

  // ── 0. 오디오 잠금 해제 ──
  useEffect(() => {
    const unlockAudio = () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && !window.__globalAudioCtx) window.__globalAudioCtx = new AudioCtx();
        if (window.__globalAudioCtx?.state === 'suspended') window.__globalAudioCtx.resume();
      } catch (e) {}
    };
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    return () => { window.removeEventListener('click', unlockAudio); window.removeEventListener('touchstart', unlockAudio); };
  }, []);

  // ── 1. FCM 포그라운드 푸시 수신 ──
  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    getMessagingInstance().then((msg) => {
      if (!active || !msg) return;
      unsubscribe = onMessage(msg, (payload) => {
        if (payload.notification) showToast(`${payload.notification.title} - ${payload.notification.body}`);
      });
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [showToast]);

  // ── 2. 긴급 기도 실시간 감시 ──
  useEffect(() => {
    let isInitialLoad = true;
    const q = query(collection(db, 'prayerWall'), orderBy('createdAt', 'desc'), limit(10));
    const playChime = () => {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          const ctx = new AudioContext();
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.setValueAtTime(554.37, now + 0.15);
          osc.frequency.setValueAtTime(659.25, now + 0.3);
          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now); osc.stop(now + 1.2);
        }
      } catch (e) {}
    };
    const triggerSystemNotification = (title, body, tag) => {
      if ('Notification' in window && Notification.permission === 'granted') {
        const notifOptions = { body, icon: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png', badge: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png', tag, vibrate: [300, 100, 300], renotify: true, requireInteraction: true };
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.ready.then(reg => reg.showNotification(title, notifOptions)).catch(() => { try { new Notification(title, notifOptions); } catch (e) {} });
        } else { try { new Notification(title, notifOptions); } catch (e) {} }
      }
    };
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (isInitialLoad) {
        isInitialLoad = false;
        const recentUrgent = snapshot.docs.map(d => ({ id: d.id, ...d.data() })).find(p => p.isUrgent);
        if (recentUrgent) {
          const pTime = recentUrgent.createdAt?.toDate ? recentUrgent.createdAt.toDate().getTime() : 0;
          const twelveHoursAgo = Date.now() - (12 * 60 * 60 * 1000);
          const lastSeenId = localStorage.getItem('last_seen_urgent_id');
          if (pTime > twelveHoursAgo && lastSeenId !== recentUrgent.id) {
            localStorage.setItem('last_seen_urgent_id', recentUrgent.id);
            const title = `🚨 [긴급 기도] ${recentUrgent.author || '익명'} 성도님의 기도 요청`;
            const body = recentUrgent.text ? (recentUrgent.text.length > 50 ? recentUrgent.text.slice(0, 50) + '…' : recentUrgent.text) : '기도제목을 확인하고 함께 기도해주세요.';
            showToast(`${title} - ${body}`, 'error'); playChime(); triggerSystemNotification(title, body, recentUrgent.id);
          }
        }
        return;
      }
      snapshot.docChanges().forEach(change => {
        if (change.type === 'added') {
          const prayer = change.doc.data();
          if (prayer.isUrgent) {
            localStorage.setItem('last_seen_urgent_id', change.doc.id);
            const title = `🚨 [긴급 기도] ${prayer.author || '익명'} 성도님의 기도 요청`;
            const body = prayer.text ? (prayer.text.length > 50 ? prayer.text.slice(0, 50) + '…' : prayer.text) : '기도제목을 확인하고 함께 기도해주세요.';
            showToast(`${title} - ${body}`, 'error'); playChime();
            if ('vibrate' in navigator) navigator.vibrate([300, 100, 300, 100, 300]);
            triggerSystemNotification(title, body, change.doc.id);
          }
        }
      });
    }, err => console.warn('긴급 기도 실시간 감시 오류:', err));
    return () => unsubscribe();
  }, [showToast]);

  // ── 3. 교회 공지 실시간 감시 ──
  useEffect(() => {
    let isInitialLoad = true;
    const q = query(collection(db, 'churchAnnouncements'), orderBy('createdAt', 'desc'), limit(5));
    const unsubAnnounce = onSnapshot(q, snapshot => {
      if (isInitialLoad) { isInitialLoad = false; return; }
      snapshot.docChanges().forEach(change => {
        if (change.type === 'added') {
          const ann = change.doc.data();
          const title = ann.title || '📢 새로운 공지사항';
          const body = ann.content ? (ann.content.length > 60 ? ann.content.slice(0, 60) + '…' : ann.content) : '';
          showToast(`${title}${body ? ' — ' + body : ''}`);
          if ('Notification' in window && Notification.permission === 'granted') {
            const notifOptions = { body, icon: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png', tag: `announce-${change.doc.id}`, requireInteraction: false };
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.ready.then(reg => reg.showNotification(`📢 ${title}`, notifOptions)).catch(() => { try { new Notification(`📢 ${title}`, notifOptions); } catch (e) {} });
            } else { try { new Notification(`📢 ${title}`, notifOptions); } catch (e) {} }
          }
        }
      });
    }, err => console.warn('공지 감시 오류:', err));
    return () => unsubAnnounce();
  }, [showToast]);

  // ── 4. 생방송 알림 감시 ──
  useEffect(() => {
    let isInitial = true;
    const unsubLive = onSnapshot(doc(db, 'settings', 'liveStream'), snap => {
      if (isInitial) {
        isInitial = false;
        if (snap.exists()) {
          const data = snap.data();
          if (data.isLive && data.notificationId) {
            const notifTime = data.notificationTriggeredAt || 0;
            const fifteenMinutesAgo = Date.now() - (15 * 60 * 1000);
            const lastSeenNotifId = localStorage.getItem('last_seen_live_notif_id');
            if (notifTime > fifteenMinutesAgo && lastSeenNotifId !== String(data.notificationId)) {
              localStorage.setItem('last_seen_live_notif_id', String(data.notificationId));
              const title = data.title || '🔴 [생방송] 실시간 예배 중계';
              const body = data.subtitle || '지금 벧엘교회 실시간 예배가 방송되고 있습니다.';
              showToast(`${title} — ${body}`);
            }
          }
        }
        return;
      }
      if (snap.exists()) {
        const data = snap.data();
        if (data.isLive && data.notificationId) {
          const lastSeenNotifId = localStorage.getItem('last_seen_live_notif_id');
          if (lastSeenNotifId !== String(data.notificationId)) {
            localStorage.setItem('last_seen_live_notif_id', String(data.notificationId));
            const title = data.title || '🔴 [생방송] 실시간 예배 중계';
            const body = data.subtitle || '지금 벧엘교회 실시간 예배가 방송되고 있습니다.';
            showToast(`${title} — ${body}`);
            if ('vibrate' in navigator) navigator.vibrate([200, 100, 200, 100, 400]);
          }
        }
      }
    }, err => console.warn('라이브 방송 알림 감시 오류:', err));
    return () => unsubLive();
  }, [showToast]);

  // ── 5. ☀️ 매일 아침 '오늘의 말씀' 자동 알림 스케줄러 & 실시간 말씀 푸시 감시 ──
  useEffect(() => {
    // 1) 초기 실행 및 1분 주기 스케줄러
    const checkDailyVerse = () => {
      try {
        checkAndTriggerDailyVerseNotification(false);
      } catch (e) {}
    };

    checkDailyVerse();
    const interval = setInterval(checkDailyVerse, 60 * 1000);

    // 2) 관리자가 전송한 실시간 '오늘의 말씀' 푸시 브로드캐스트 감시
    let isInitialLoad = true;
    const broadcastQuery = query(collection(db, 'broadcastNotifications'), orderBy('createdAt', 'desc'), limit(3));
    const unsubBroadcast = onSnapshot(broadcastQuery, snapshot => {
      if (isInitialLoad) {
        isInitialLoad = false;
        return;
      }
      snapshot.docChanges().forEach(change => {
        if (change.type === 'added') {
          const data = change.doc.data();
          const notifId = change.doc.id;
          const lastSeenNotif = localStorage.getItem('last_seen_broadcast_id');
          if (lastSeenNotif !== notifId) {
            localStorage.setItem('last_seen_broadcast_id', notifId);
            const title = data.title || '☀️ [화도벧엘교회] 오늘의 은혜로운 말씀';
            const body = data.body || `"${data.verseText || ''}" - ${data.verseRef || ''}`;
            
            showToast(`${title}\n${body}`);
            if ('vibrate' in navigator) navigator.vibrate([200, 100, 200, 100, 300]);

            if ('Notification' in window && Notification.permission === 'granted') {
              const notifOptions = {
                body,
                icon: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png',
                badge: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png',
                tag: `broadcast-${notifId}`,
                vibrate: [200, 100, 200, 100, 300],
                requireInteraction: true
              };
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.ready.then(reg => reg.showNotification(title, notifOptions)).catch(() => {
                  try { new Notification(title, notifOptions); } catch (e) {}
                });
              } else {
                try { new Notification(title, notifOptions); } catch (e) {}
              }
            }
          }
        }
      });
    }, err => console.warn('말씀 브로드캐스트 감시 오류:', err));

    return () => {
      clearInterval(interval);
      unsubBroadcast();
    };
  }, [showToast]);

  // ── 5. 관리자 전용: 신규 성도 가입 신청 실시간 감시 (인덱스 에러 방지 + 즉시 알림 + 소리/진동/푸시) ──
  useEffect(() => {
    if (!isAdmin) return;

    let isInitial = true;
    // 복합 인덱스 없이도 100% 동작하도록 컬렉션 전체 구독 후 클라이언트 필터링
    const q = collection(db, 'memberProfiles');

    const playChime = () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = window.__globalAudioCtx || new AudioCtx();
        if (ctx.state === 'suspended') ctx.resume();

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);        // C5
        osc.frequency.setValueAtTime(659.25, now + 0.12); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.24); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.36); // C6
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      } catch (e) {
        console.log('Chime sound play error:', e);
      }
    };

    const triggerSystemNotification = async (title, body, docId) => {
      let perm = typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'denied';
      if (perm === 'default') {
        try {
          perm = await Notification.requestPermission();
        } catch (e) {}
      }

      if (perm === 'granted') {
        const notifOptions = {
          body,
          icon: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png',
          badge: 'https://mjuy1-debug.github.io/bible-platform/icon-192.png',
          tag: `pending-member-${docId || Date.now()}`,
          vibrate: [300, 150, 300, 150, 400],
          renotify: true,
          requireInteraction: true,
          data: { url: '/bible-platform/#/admin' }
        };

        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.ready.then(reg => {
            reg.showNotification(title, notifOptions);
          }).catch(() => {
            try { new Notification(title, notifOptions); } catch (e) {}
          });
        } else {
          try { new Notification(title, notifOptions); } catch (e) {}
        }
      }
    };

    const unsubPending = onSnapshot(q, (snapshot) => {
      if (isInitial) {
        isInitial = false;
        const pendingDocs = snapshot.docs.filter(d => d.data().status === 'pending');
        if (pendingDocs.length > 0) {
          const lastSeenCount = localStorage.getItem('last_notified_pending_count');
          if (lastSeenCount !== String(pendingDocs.length)) {
            localStorage.setItem('last_notified_pending_count', String(pendingDocs.length));
            showToast(`👑 [가입 승인 대기] ${pendingDocs.length}명의 성도님이 승인을 기다리고 있습니다.`);
          }
        }
        return;
      }

      snapshot.docChanges().forEach((change) => {
        const m = change.doc.data();
        // 신규 가입(added) 또는 가입 정보 수정(modified)인데 status가 pending인 경우
        if ((change.type === 'added' || change.type === 'modified') && m.status === 'pending') {
          const name = m.displayName || '성도';
          const pos = m.position ? `(${m.position})` : '';
          const title = `👑 [새 성도 가입 신청] ${name} ${pos}`;
          const body = `${m.email || ''} 성도님이 가입 승인을 요청했습니다. 클릭하여 승인해주세요!`;

          showToast(`${title} — ${body}`);
          playChime();
          if ('vibrate' in navigator) navigator.vibrate([200, 100, 200, 100, 300]);
          triggerSystemNotification(title, body, change.doc.id);
        }
      });
    }, (err) => console.warn('가입 신청 감시 오류:', err));

    return () => unsubPending();
  }, [memberProfile?.isAdmin, showToast]);

  // ── 로그인 안 된 상태 ──
  if (!currentUser) {
    return (
      <>
        <div style={{
          minHeight: '100dvh',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-primary)',
          padding: 'calc(2rem + env(safe-area-inset-top, 0px)) clamp(1.25rem, 5vw, 2rem) calc(2.5rem + env(safe-area-inset-bottom, 0px))',
          textAlign: 'center',
          overflowY: 'auto',
        }} className="custom-scrollbar">
          <div style={{ width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '0.75rem', lineHeight: 1 }}>✝️</div>
            <h1 style={{
              fontSize: 'clamp(1.5rem, 5vw, 1.9rem)',
              fontWeight: 700,
              color: 'var(--accent-gold)',
              marginBottom: '0.5rem',
              fontFamily: 'var(--font-serif)',
              wordBreak: 'keep-all',
              lineHeight: 1.3,
            }}>
              벧엘교회 말씀 플랫폼
            </h1>
            <p style={{
              color: 'var(--text-secondary)',
              marginBottom: '2rem',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              wordBreak: 'keep-all',
            }}>
              {isOpenAccessMode ? (
                <span style={{ color: '#4ade80', fontWeight: 600 }}>
                  🌐 현재 [전체 공개 모드] 운영 중입니다.<br />
                  로그인 즉시 관리자 승인 없이 모든 기능을 이용하실 수 있습니다.
                </span>
              ) : (
                <>
                  벧엘교회 성도 전용 말씀 묵상 앱입니다.<br />
                  로그인 후 관리자 승인 시 모든 기능을 이용하실 수 있습니다.
                </>
              )}
            </p>
            {isInApp && (
              <div style={{
                width: '100%',
                marginBottom: '1rem',
                padding: '14px',
                borderRadius: '16px',
                background: 'rgba(251, 191, 36, 0.14)',
                border: '1px solid rgba(251, 191, 36, 0.45)',
                textAlign: 'left',
              }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#fde68a', marginBottom: '6px' }}>
                  📱 {isIOS ? '아이폰 카카오톡' : '인앱 브라우저'} 접속 안내
                </div>
                <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.5, wordBreak: 'keep-all' }}>
                  카카오톡 내부 창에서는 보안 정책으로 구글 로그인이 차단될 수 있습니다. 아래 버튼으로 <strong>{isIOS ? 'Safari(사파리)' : '외부 브라우저'}</strong>에서 열어주세요.
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => {
                      const launched = openInExternalBrowser();
                      if (!launched && showToast) {
                        showToast(isIOS ? '화면 오른쪽 아래 [···] → [Safari로 열기]를 눌러주세요.' : '메뉴에서 [다른 브라우저로 열기]를 선택해 주세요.');
                      }
                    }}
                    style={{
                      flex: '1 1 160px',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      border: 'none',
                      background: '#fbbf24',
                      color: '#111827',
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    🧭 {isIOS ? 'Safari로 바로 열기' : '외부 브라우저로 열기'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyUrlSafely();
                      if (showToast) showToast(ok ? '주소가 복사되었습니다! Safari 주소창에 붙여넣어 주세요.' : '주소 복사에 실패했습니다.');
                    }}
                    style={{
                      padding: '9px 12px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.28)',
                      background: 'rgba(15,23,42,0.55)',
                      color: '#f8fafc',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    📋 주소 복사
                  </button>
                </div>
                {isIOS && (
                  <div style={{ marginTop: '8px', fontSize: '0.75rem', color: '#fcd34d' }}>
                    * 버튼이 반응하지 않으면 화면 오른쪽 아래 <strong>[ ··· ] → [Safari로 열기]</strong>를 눌러주세요.
                  </div>
                )}
              </div>
            )}
            <button
              onClick={loginWithGoogle}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                background: '#fff',
                color: '#333',
                borderRadius: '16px',
                padding: '0.95rem 1.75rem',
                fontSize: '1rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
                width: '100%',
                maxWidth: '320px',
                wordBreak: 'keep-all',
              }}
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: '20px', height: '20px' }} />
              Google 계정으로 로그인
            </button>

            {/* 홈 화면에 앱 설치하기 버튼 */}
            {!isStandalone && (
              <button
                onClick={openInstallModal}
                style={{
                  marginTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '0.75rem 1.5rem',
                  background: 'rgba(212, 175, 55, 0.12)',
                  border: '1px solid rgba(212, 175, 55, 0.4)',
                  borderRadius: '12px',
                  color: 'var(--accent-gold)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  width: '100%',
                  maxWidth: '320px'
                }}
              >
                📱 홈 화면에 앱 설치하기
              </button>
            )}

            <p style={{
              marginTop: '2rem',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              opacity: 0.6,
              lineHeight: 1.5,
              wordBreak: 'keep-all',
            }}>
              문의: 교회 사무실 또는 담당 교역자
            </p>
          </div>
        </div>
        <PwaInstallModal
          isOpen={isInstallModalOpen}
          onClose={closeInstallModal}
          deferredPrompt={deferredPrompt}
          isStandalone={isStandalone}
        />
        {toast && <Toast message={toast.message} type={toast.type} />}
      </>
    );
  }

  // ── 승인 상태 로딩 중 ──
  if (memberStatus === null && !isOpenAccessMode) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>
        ⏳ 승인 상태 확인 중...
      </div>
    );
  }

  // ── 승인 대기 / 거부 상태 (전체 공개 모드에서는 자유 입장) ──
  if ((memberStatus === 'pending' || memberStatus === 'rejected') && !isOpenAccessMode) {
    return (
      <>
        <ApprovalPending
          userProfile={memberProfile}
          onEditProfile={() => setShowProfileEdit(true)}
        />
        {showProfileEdit && (
          <ProfileEditModal
            initialName={memberProfile?.displayName || currentUser?.displayName || ''}
            initialPosition={memberProfile?.position || ''}
            initialDistrict={memberProfile?.district || ''}
            onSave={async (data) => {
              await updateMemberProfile(data);
              setShowProfileEdit(false);
            }}
            onClose={() => setShowProfileEdit(false)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} />}
      </>
    );
  }

  // ── 승인된 사용자 (또는 전체 공개 모드): 앱 전체 렌더 ──
  return (
    <>
      <Navbar />
      {isOpenAccessMode && (
        <div style={{
          background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
          color: '#fff', padding: '6px 12px', textAlign: 'center', fontSize: '0.78rem', fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
          position: 'sticky', top: 'var(--navbar-height)', zIndex: 990,
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}>
          <span>🌐 현재 누구나 접속 가능한 [전체 공개 모드]가 가동 중입니다.</span>
        </div>
      )}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: 'calc(var(--navbar-height) + 1.5rem) clamp(1rem, 3vw, 1.5rem) calc(var(--bottomnav-height) + env(safe-area-inset-bottom, 1rem))' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/read" element={<Read />} />
          <Route path="/devotion" element={<Devotion />} />
          <Route path="/ai" element={<AiAssistant />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/sermon" element={<Sermons />} />
          <Route path="/verse-card" element={<VerseCard />} />
          <Route path="/prayer" element={<Prayer />} />
          <Route path="/prayer-wall" element={<PrayerWall />} />
          <Route path="/gratitude" element={<GratitudeChallenge />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/bulletin" element={<Bulletin />} />
          <Route path="/memorize" element={<Memorize />} />
          <Route path="/bible-map" element={<BibleMap />} />
          <Route path="/hymns" element={<Hymns />} />
          <Route path="/gospel" element={<GospelSongs />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/announce" element={<Announce />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin" element={isAdmin ? <AdminDashboard currentUser={currentUser} /> : <Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <BottomNav />
      {showProfileEdit && (
        <ProfileEditModal
          initialName={memberProfile?.displayName || currentUser?.displayName || ''}
          initialPosition={memberProfile?.position || ''}
          initialDistrict={memberProfile?.district || ''}
          onSave={async (data) => {
            await updateMemberProfile(data);
            setShowProfileEdit(false);
          }}
          onClose={() => setShowProfileEdit(false)}
        />
      )}
      <PwaInstallModal
        isOpen={isInstallModalOpen}
        onClose={closeInstallModal}
        deferredPrompt={deferredPrompt}
        isStandalone={isStandalone}
      />
      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Router>
          <ScrollToTop />
          <AppErrorBoundary>
            <AppInner />
          </AppErrorBoundary>
        </Router>
      </UserProvider>
    </ThemeProvider>
  );
}
export default App;

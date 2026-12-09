import React, { createContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { DEFAULT_PLAN, generatePlan } from '../data/readingPlanData';
import { SAMPLE_EVENTS } from '../data/scheduleData';
import { syncActiveFcmOnLogin } from '../services/notificationService';
import { auth, db, googleProvider } from '../services/firebase';
import { detectInAppBrowser } from '../utils/inAppBrowser';
import { signInWithPopup, signOut, onAuthStateChanged, updateProfile } from 'firebase/auth';
import {
  collection, addDoc, serverTimestamp, doc, deleteDoc,
  query, where, getDocs, setDoc, getDoc, onSnapshot, updateDoc,
  arrayUnion, deleteField
} from 'firebase/firestore';

export const UserContext = createContext();

const INITIAL_STATE = {
  favorites: [],
  devotions: [],
  highlights: {},
  memorized: {},
  prayers: [],
  gratitudes: [],
  streak: { current: 0, longest: 0, lastCompletedDate: null },
  planProgress: {
    type: DEFAULT_PLAN.type,
    totalDays: DEFAULT_PLAN.totalDays,
    completedDays: [],
    dailySchedule: DEFAULT_PLAN.dailySchedule,
    selectedBooks: DEFAULT_PLAN.selectedBooks,
  },
  events: SAMPLE_EVENTS,
};

// 기존 Prayer.jsx의 localStorage('prayers') 데이터를 1회 병합
const loadLegacyPrayers = () => {
  try {
    const raw = localStorage.getItem('prayers');
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.map(p => ({
      id: p.id || Date.now(),
      text: p.text || '',
      verse: p.verse || '',
      createdAt: p.createdAt || p.dateAdded || new Date().toISOString(),
      answered: Boolean(p.answered),
      answeredAt: p.answeredAt || p.dateAnswered || null,
    }));
  } catch {
    return [];
  }
};

// ── 로컬 스토리지에서 초기 상태 불러오기 ──
const loadLocalState = () => {
  const legacyPrayers = loadLegacyPrayers();
  try {
    const saved = localStorage.getItem('luxverbi_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      // planProgress 복원 및 dailySchedule 완전 보장
      if (parsed.planProgress) {
        const planType = parsed.planProgress.type || 'full-year';
        const planBooks = parsed.planProgress.selectedBooks || [];
        const generated = generatePlan(planType, planBooks);
        parsed.planProgress = {
          ...generated,
          ...parsed.planProgress,
          dailySchedule: (parsed.planProgress.dailySchedule && parsed.planProgress.dailySchedule.length > 0)
            ? parsed.planProgress.dailySchedule
            : generated.dailySchedule,
          completedDays: Array.isArray(parsed.planProgress.completedDays) ? parsed.planProgress.completedDays : [],
        };
      }
      parsed.events = SAMPLE_EVENTS;
      const basePrayers = Array.isArray(parsed.prayers) ? parsed.prayers : [];
      const existingIds = new Set(basePrayers.map(p => String(p.id)));
      const mergedPrayers = [
        ...basePrayers,
        ...legacyPrayers.filter(p => !existingIds.has(String(p.id))),
      ];
      return {
        ...INITIAL_STATE,
        ...parsed,
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        devotions: Array.isArray(parsed.devotions) ? parsed.devotions : [],
        highlights: parsed.highlights || {},
        memorized: parsed.memorized || {},
        prayers: mergedPrayers,
        gratitudes: Array.isArray(parsed.gratitudes) ? parsed.gratitudes : [],
      };
    }
  } catch { /* ignore */ }
  return {
    ...INITIAL_STATE,
    prayers: legacyPrayers,
  };
};

// Firestore 문서 경로: users/{uid}/userData/main
const userDocRef = (uid) => doc(db, 'users', uid, 'userData', 'main');

// Firestore 저장 가능한 형태로 변환 (undefined 제거)
const sanitize = (obj) => JSON.parse(JSON.stringify(obj ?? {}));

const SCHEDULE_CACHE_KEY = 'bethel_cloud_schedules_v1';

const loadCachedCloudSchedules = () => {
  try {
    const raw = localStorage.getItem(SCHEDULE_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        eventsById: parsed.eventsById && typeof parsed.eventsById === 'object' ? parsed.eventsById : {},
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds.map(String) : [],
      };
    }
  } catch { /* ignore */ }
  return { eventsById: {}, deletedIds: [] };
};

export const UserProvider = ({ children }) => {
  const [state, setState] = useState(loadLocalState);
  const [cloudSchedules, setCloudSchedules] = useState(loadCachedCloudSchedules);
  const [toast, setToast] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [cloudSynced, setCloudSynced] = useState(false);
  const [memberStatus, setMemberStatus] = useState(null); // null=loading, 'pending'|'approved'|'rejected'
  const [memberProfile, setMemberProfile] = useState(null);
  const [isOpenAccessMode, setIsOpenAccessMode] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const unsubCloudRef = useRef(null);
  const unsubMemberRef = useRef(null);
  const savingToCloud = useRef(false);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // ── PWA 설치 프롬프트 및 Standalone 실행 모드 감지 ──
  useEffect(() => {
    const checkStandalone = () => {
      const isPWA = window.matchMedia('(display-mode: standalone)').matches || 
                    window.navigator.standalone === true ||
                    document.referrer.includes('android-app://');
      setIsStandalone(isPWA);
    };
    checkStandalone();

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const openInstallModal = useCallback(() => {
    setIsInstallModalOpen(true);
  }, []);

  const closeInstallModal = useCallback(() => {
    setIsInstallModalOpen(false);
  }, []);

  // ── 교회 전체 일정(Firestore settings/churchSchedules) 실시간 동기화 ──
  useEffect(() => {
    try {
      const unsub = onSnapshot(doc(db, 'settings', 'churchSchedules'), (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          const next = {
            eventsById: data.eventsById && typeof data.eventsById === 'object' ? data.eventsById : {},
            deletedIds: Array.isArray(data.deletedIds) ? data.deletedIds.map(String) : [],
          };
          setCloudSchedules(next);
          try { localStorage.setItem(SCHEDULE_CACHE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
        }
      }, (err) => {
        console.warn('교회 일정 실시간 동기화 오류:', err.code);
      });
      return () => unsub();
    } catch (e) {
      console.warn('교회 일정 리스너 초기화 실패:', e);
    }
  }, []);

  // 정적 기본 일정 + 클라우드 등록/수정/삭제 일정 병합
  const events = useMemo(() => {
    const deletedSet = new Set((cloudSchedules.deletedIds || []).map(String));
    const byId = cloudSchedules.eventsById || {};
    const map = new Map();

    SAMPLE_EVENTS.forEach((ev) => {
      const key = String(ev.id);
      if (deletedSet.has(key)) return;
      if (byId[key]) {
        map.set(key, { ...ev, ...byId[key], id: ev.id });
      } else {
        map.set(key, ev);
      }
    });

    Object.entries(byId).forEach(([key, ev]) => {
      if (deletedSet.has(String(key)) || !ev) return;
      if (!map.has(String(key))) {
        map.set(String(key), { ...ev, id: ev.id ?? key });
      }
    });

    return Array.from(map.values());
  }, [cloudSchedules]);

  // ── 전체 공개(자유 입장) 모드 시스템 설정 실시간 감지 ──
  useEffect(() => {
    try {
      const unsub = onSnapshot(doc(db, 'systemSettings', 'accessControl'), (snap) => {
        if (snap.exists()) {
          setIsOpenAccessMode(snap.data().openAccessMode === true);
        } else {
          setIsOpenAccessMode(false);
        }
      }, (err) => {
        console.warn('accessControl 실시간 감지 오류:', err.code);
      });
      return () => unsub();
    } catch (e) {
      console.warn('accessControl 리스너 초기화 실패:', e);
    }
  }, []);

  const toggleOpenAccessMode = useCallback(async (enabled) => {
    try {
      await setDoc(doc(db, 'systemSettings', 'accessControl'), {
        openAccessMode: enabled,
        updatedAt: serverTimestamp(),
        updatedBy: currentUser?.email || 'admin',
      }, { merge: true });
      setIsOpenAccessMode(enabled);
      showToast(enabled ? '🌐 전체 공개(자유 입장) 모드가 활성화되었습니다!' : '🔒 교인 승인제 모드로 전환되었습니다.');
    } catch (err) {
      console.error('접근 제어 설정 저장 실패:', err);
      showToast('설정 저장 중 오류가 발생했습니다: ' + err.message, 'error');
    }
  }, [currentUser, showToast]);

  // ── 로컬 스토리지 자동 저장 ──
  useEffect(() => {
    try {
      localStorage.setItem('luxverbi_user', JSON.stringify(state));
    } catch {
      // ignore iOS WebView/private mode storage quota errors
    }
  }, [state]);

  // ── Firestore에 저장 (debounce 500ms) ──
  const cloudSaveTimer = useRef(null);
  const saveToCloud = useCallback((uid, newState) => {
    if (!uid) return;
    clearTimeout(cloudSaveTimer.current);
    cloudSaveTimer.current = setTimeout(async () => {
      if (savingToCloud.current) return;
      savingToCloud.current = true;
      try {
        const payload = sanitize({
          favorites: newState.favorites,
          devotions: newState.devotions,
          highlights: newState.highlights,
          memorized: newState.memorized,
          prayers: newState.prayers,
          gratitudes: newState.gratitudes,
          planProgress: {
            type: newState.planProgress.type,
            totalDays: newState.planProgress.totalDays,
            completedDays: newState.planProgress.completedDays,
            selectedBooks: newState.planProgress.selectedBooks,
            dailySchedule: newState.planProgress.dailySchedule,
          },
          updatedAt: new Date().toISOString(),
        });
        await setDoc(userDocRef(uid), payload, { merge: true });
      } catch (err) {
        console.error('클라우드 저장 실패:', err);
      } finally {
        savingToCloud.current = false;
      }
    }, 500);
  }, []);

  // ── 로그인 상태 감지 → 클라우드 데이터 실시간 동기화 + 회원 승인 상태 감지 ──
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);

      // 이전 리스너 정리
      if (unsubCloudRef.current) { unsubCloudRef.current(); unsubCloudRef.current = null; }
      if (unsubMemberRef.current) { unsubMemberRef.current(); unsubMemberRef.current = null; }

      if (user) {
        // ── 관리자 이메일 화이트리스트 (항상 approved + isAdmin) ──
        const ADMIN_EMAILS = ['mjuy1@naver.com'];
        const isAdminEmail = ADMIN_EMAILS.includes((user.email || '').toLowerCase());

        // ── 1. 회원 승인 상태 실시간 감지 ──
        const memberRef = doc(db, 'memberProfiles', user.uid);

        try {
          const memberSnap = await getDoc(memberRef);

          // 관리자 이메일이면 Firestore 문서 상태와 무관하게 즉시 approved + isAdmin 처리
          if (isAdminEmail) {
            const existingData = memberSnap.exists() ? memberSnap.data() : {};
            const adminProfile = {
              uid: user.uid,
              displayName: user.displayName || '',
              email: user.email || '',
              photoURL: user.photoURL || '',
              status: 'approved',
              isAdmin: true,
              position: existingData.position || '관리자',
              district: existingData.district || '',
            };
            // Firestore 문서도 자동으로 approved+isAdmin으로 동기화
            try {
              await setDoc(memberRef, { ...adminProfile, updatedAt: serverTimestamp() }, { merge: true });
            } catch (e) { /* 규칙 문제여도 로컬 처리 */ }
            setMemberStatus('approved');
            setMemberProfile(adminProfile);
            syncActiveFcmOnLogin(user, true);
            // 실시간 리스너 등록 (관리자는 항상 approved 강제 유지)
            unsubMemberRef.current = onSnapshot(memberRef, (snap) => {
              if (snap.exists()) {
                const d = snap.data();
                setMemberProfile({ ...d, status: 'approved', isAdmin: true });
              }
            }, () => {});

          } else if (!memberSnap.exists()) {
            // 최초 로그인: memberProfile 생성 (pending 상태)
            try {
              await setDoc(memberRef, {
                uid: user.uid,
                displayName: user.displayName || '',
                email: user.email || '',
                photoURL: user.photoURL || '',
                status: 'pending',
                isAdmin: false,
                position: '',
                district: '',
                createdAt: serverTimestamp(),
              });
            } catch (writeErr) {
              console.warn('memberProfile 생성 실패 (규칙 미설정):', writeErr.code);
            }
            setMemberStatus('pending');
            setMemberProfile({ status: 'pending', isAdmin: false });
            // 실시간 리스너 (관리자가 승인하면 즉시 반영)
            unsubMemberRef.current = onSnapshot(memberRef, (snap) => {
              if (snap.exists()) {
                const d = snap.data();
                setMemberStatus(d.status || 'pending');
                setMemberProfile(d);
                if (d.status === 'approved') {
                  const prevStatus = localStorage.getItem('_prevMemberStatus');
                  if (prevStatus === 'pending') showToast('🎉 관리자가 승인했습니다! 앱을 이용해 주세요.');
                }
                localStorage.setItem('_prevMemberStatus', d.status || 'pending');
              }
            }, (snapErr) => {
              console.warn('memberProfile 실시간 감지 오류:', snapErr.code);
              setMemberStatus('approved');
            });

          } else {
            const mData = memberSnap.data();
            setMemberStatus(mData.status || 'approved');
            setMemberProfile(mData);
            syncActiveFcmOnLogin(user, Boolean(mData?.isAdmin));
            // 실시간 리스너 (승인 상태 변경 감지)
            unsubMemberRef.current = onSnapshot(memberRef, (snap) => {
              if (snap.exists()) {
                const d = snap.data();
                setMemberStatus(d.status || 'approved');
                setMemberProfile(d);
                if (d.status === 'approved') {
                  const prevStatus = localStorage.getItem('_prevMemberStatus');
                  if (prevStatus === 'pending') showToast('🎉 관리자가 승인했습니다! 앱을 이용해 주세요.');
                }
                localStorage.setItem('_prevMemberStatus', d.status || 'approved');
              }
            }, (snapErr) => {
              console.warn('memberProfile 실시간 감지 오류:', snapErr.code);
              setMemberStatus('approved');
            });
          }

        } catch (memberErr) {
          console.warn('memberProfile 읽기 실패 (규칙 미설정):', memberErr.code);
          // Firestore 규칙이 아직 설정되지 않은 경우 → 앱 정상 접근 허용
          setMemberStatus('approved');
          setMemberProfile({ status: 'approved', isAdmin: isAdminEmail });
        }

        // ── 2. 클라우드 데이터 동기화 ──
        try {
          const snap = await getDoc(userDocRef(user.uid));
          if (snap.exists()) {
            const cloudData = snap.data();
            setState(prev => {
              // planProgress 복원 및 dailySchedule 완전 보장
              let loadedPlan = prev.planProgress;
              if (cloudData.planProgress) {
                const planType = cloudData.planProgress.type || prev.planProgress.type || 'full-year';
                const planBooks = cloudData.planProgress.selectedBooks || prev.planProgress.selectedBooks || [];
                const generated = generatePlan(planType, planBooks);
                loadedPlan = {
                  ...generated,
                  ...cloudData.planProgress,
                  dailySchedule: (cloudData.planProgress.dailySchedule && cloudData.planProgress.dailySchedule.length > 0)
                    ? cloudData.planProgress.dailySchedule
                    : generated.dailySchedule,
                  completedDays: Array.isArray(cloudData.planProgress.completedDays)
                    ? cloudData.planProgress.completedDays
                    : (prev.planProgress.completedDays || []),
                };
              }

              const merged = {
                ...prev,
                favorites: Array.isArray(cloudData.favorites) && cloudData.favorites.length > 0 ? cloudData.favorites : prev.favorites,
                devotions: Array.isArray(cloudData.devotions) && cloudData.devotions.length > 0 ? cloudData.devotions : prev.devotions,
                highlights: cloudData.highlights && Object.keys(cloudData.highlights).length > 0 ? cloudData.highlights : prev.highlights,
                memorized: cloudData.memorized && Object.keys(cloudData.memorized).length > 0 ? cloudData.memorized : prev.memorized,
                prayers: Array.isArray(cloudData.prayers) && cloudData.prayers.length > 0 ? cloudData.prayers : prev.prayers,
                gratitudes: Array.isArray(cloudData.gratitudes) && cloudData.gratitudes.length > 0 ? cloudData.gratitudes : prev.gratitudes,
                planProgress: loadedPlan,
              };
              return merged;
            });
            setCloudSynced(true);
            showToast('☁️ 클라우드 데이터가 동기화되었습니다!');
          } else {
            const local = loadLocalState();
            const payload = sanitize({
              favorites: local.favorites || [],
              devotions: local.devotions || [],
              highlights: local.highlights || {},
              memorized: local.memorized || {},
              prayers: local.prayers || [],
              gratitudes: local.gratitudes || [],
              planProgress: {
                type: local.planProgress.type,
                totalDays: local.planProgress.totalDays,
                completedDays: local.planProgress.completedDays || [],
                selectedBooks: local.planProgress.selectedBooks || [],
                dailySchedule: local.planProgress.dailySchedule || [],
              },
              updatedAt: new Date().toISOString(),
            });
            await setDoc(userDocRef(user.uid), payload);
            setCloudSynced(true);
            showToast('☁️ 기존 데이터를 클라우드에 안전하게 백업했습니다!');
          }
        } catch (err) {
          console.error('클라우드 로드 실패:', err);
        }

        // 실시간 리스너 (다른 기기에서 변경 시 동기화)
        unsubCloudRef.current = onSnapshot(userDocRef(user.uid), (snap) => {
          if (!snap.exists() || savingToCloud.current) return;
          const cloudData = snap.data();
          setState(prev => {
            let loadedPlan = prev.planProgress;
            if (cloudData.planProgress) {
              const planType = cloudData.planProgress.type || prev.planProgress.type || 'full-year';
              const planBooks = cloudData.planProgress.selectedBooks || prev.planProgress.selectedBooks || [];
              const generated = generatePlan(planType, planBooks);
              loadedPlan = {
                ...generated,
                ...cloudData.planProgress,
                dailySchedule: (cloudData.planProgress.dailySchedule && cloudData.planProgress.dailySchedule.length > 0)
                  ? cloudData.planProgress.dailySchedule
                  : generated.dailySchedule,
                completedDays: Array.isArray(cloudData.planProgress.completedDays)
                  ? cloudData.planProgress.completedDays
                  : (prev.planProgress.completedDays || []),
              };
            }
            return {
              ...prev,
              favorites: Array.isArray(cloudData.favorites) ? cloudData.favorites : prev.favorites,
              devotions: Array.isArray(cloudData.devotions) ? cloudData.devotions : prev.devotions,
              highlights: cloudData.highlights ?? prev.highlights,
              memorized: cloudData.memorized ?? prev.memorized,
              prayers: Array.isArray(cloudData.prayers) ? cloudData.prayers : prev.prayers,
              gratitudes: Array.isArray(cloudData.gratitudes) ? cloudData.gratitudes : prev.gratitudes,
              planProgress: loadedPlan,
            };
          });
        });
      } else {
        setCloudSynced(false);
        setMemberStatus(null);
        setMemberProfile(null);
      }
    });

    return () => {
      unsubAuth();
      if (unsubCloudRef.current) unsubCloudRef.current();
      if (unsubMemberRef.current) unsubMemberRef.current();
    };
  }, [showToast]);

  // ── state 변경 시 클라우드에 자동 저장 ──
  useEffect(() => {
    if (currentUser) {
      saveToCloud(currentUser.uid, state);
    }
  }, [state, currentUser, saveToCloud]);

  // ── Google 로그인 / 로그아웃 ──
  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('로그인에 성공했습니다! 🎉');
    } catch (error) {
      console.error('Google Login Error:', error);
      const { isInApp, isIOS } = detectInAppBrowser();
      const errText = `${error?.code || ''} ${error?.message || ''}`.toLowerCase();
      if (isInApp || errText.includes('disallowed_useragent') || errText.includes('popup-blocked')) {
        showToast(
          isIOS
            ? '카카오톡 안에서는 구글 로그인이 차단됩니다. 아래 "Safari로 열기" 또는 우측 하단 [···] → [Safari로 열기]를 이용해 주세요.'
            : '인앱 브라우저에서는 구글 로그인이 제한될 수 있습니다. Chrome 등 외부 브라우저로 열어주세요.',
          'error'
        );
      } else {
        showToast(`로그인 실패: ${error.message}`, 'error');
      }
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      showToast('로그아웃 되었습니다.');
    } catch {
      showToast('로그아웃 중 오류가 발생했습니다.', 'error');
    }
  };

  // ── 즐겨찾기 ──
  const toggleFavorite = useCallback((verse) => {
    setState(prev => {
      const exists = prev.favorites.find(f => f.ref === verse.ref);
      const newFavorites = exists
        ? prev.favorites.filter(f => f.ref !== verse.ref)
        : [...prev.favorites, { ...verse, savedAt: new Date().toISOString() }];
      return { ...prev, favorites: newFavorites };
    });
    showToast(state.favorites.find(f => f.ref === verse.ref) ? '즐겨찾기에서 제거했습니다.' : '즐겨찾기에 저장했습니다. ✨');
  }, [state.favorites, showToast]);

  const isFavorite = useCallback((ref) => {
    return state.favorites.some(f => f.ref === ref);
  }, [state.favorites]);

  // ── 묵상 ──
  const addDevotion = useCallback(async (devotion) => {
    const newDevotion = { ...devotion, id: Date.now(), createdAt: new Date().toISOString(), isShared: false };
    setState(prev => ({ ...prev, devotions: [newDevotion, ...prev.devotions] }));
    showToast('나의 묵상에 저장되었습니다. 🙏');
  }, [showToast]);

  const deleteDevotion = useCallback(async (id) => {
    setState(prev => ({ ...prev, devotions: prev.devotions.filter(d => d.id !== id) }));
    if (currentUser) {
      try {
        const q = query(collection(db, 'sharedDevotions'), where('id', '==', id), where('userId', '==', currentUser.uid));
        const snapshot = await getDocs(q);
        snapshot.forEach(async (docSnap) => { await deleteDoc(doc(db, 'sharedDevotions', docSnap.id)); });
      } catch (err) { console.error('서버 연동 삭제 실패:', err); }
    }
    showToast('묵상이 완전히 삭제되었습니다.');
  }, [showToast, currentUser]);

  const shareDevotion = useCallback(async (devotion) => {
    if (!currentUser) { showToast('공유하려면 로그인이 필요합니다.', 'error'); return; }
    try {
      const payload = sanitize({
        id: devotion.id || Date.now(),
        verse: devotion.verse || '',
        verseText: devotion.verseText || '',
        feeling: devotion.feeling || '',
        apply: devotion.apply || '',
        prayer: devotion.prayer || '',
        userId: currentUser.uid,
        userName: currentUser.displayName || '익명',
        userPhoto: currentUser.photoURL || '',
        createdAt: serverTimestamp(),
      });
      await addDoc(collection(db, 'sharedDevotions'), payload);
      setState(prev => ({ ...prev, devotions: prev.devotions.map(d => d.id === devotion.id ? { ...d, isShared: true } : d) }));
      showToast('나눔터에 묵상을 공유했습니다! 🌐');
    } catch (err) {
      console.error('커뮤니티 공유 실패:', err);
      showToast(`공유 중 오류가 발생했습니다: ${err.message}`, 'error');
    }
  }, [showToast, currentUser]);

  const deleteSharedDevotion = useCallback(async (docId) => {
    if (!currentUser) return;
    try {
      await deleteDoc(doc(db, 'sharedDevotions', docId));
      // 로컬 상태 업데이트 - docId 또는 sharedDocId 모두 대응
      setState(prev => ({
        ...prev,
        devotions: prev.devotions.map(d =>
          (d.id === docId || d.sharedDocId === docId || d.sharedId === docId)
            ? { ...d, isShared: false, sharedDocId: null }
            : d
        )
      }));
      showToast('나눔터에서 묵상이 삭제되었습니다.');
    } catch (err) {
      console.error('커뮤니티 삭제 실패:', err);
      // Firestore 권한 오류여도 로컬 UI는 제거
      if (err.code === 'permission-denied') {
        showToast('삭제 권한이 없습니다. (본인 글만 삭제 가능)', 'error');
      } else {
        // 네트워크 등 기타 오류 시 재시도 안내
        showToast(`삭제 중 오류: ${err.message}`, 'error');
      }
    }
  }, [showToast, currentUser]);

  // 스트릭 로직 포함
  const togglePlanDay = useCallback((day) => {
    setState(prev => {
      const completed = prev.planProgress.completedDays;
      const newCompleted = completed.includes(day) ? completed.filter(d => d !== day) : [...completed, day];
      
      // 스트릭 계산
      let newStreak = { ...prev.streak };
      if (!completed.includes(day)) {
        const today = new Date().toDateString();
        const last = newStreak.lastCompletedDate;
        if (last === today) {
          // already done today, no change
        } else if (last === new Date(Date.now() - 86400000).toDateString()) {
          newStreak.current += 1;
        } else {
          newStreak.current = 1;
        }
        newStreak.lastCompletedDate = today;
        if (newStreak.current > newStreak.longest) newStreak.longest = newStreak.current;
      }

      const currentType = prev.planProgress.type || 'full-year';
      const updatedHistory = {
        ...(prev.planHistory || {}),
        [currentType]: newCompleted
      };
      
      return {
        ...prev,
        planHistory: updatedHistory,
        planProgress: { ...prev.planProgress, completedDays: newCompleted },
        streak: newStreak
      };
    });
    showToast('오늘 말씀을 완료했습니다! 🎉');
  }, [showToast]);

  // 기도 제목 CRUD (클라우드 자동 동기화)
  const addPrayer = useCallback((prayer) => {
    const newPrayer = { ...prayer, id: Date.now(), createdAt: new Date().toISOString(), answered: false, answeredAt: null };
    setState(prev => ({ ...prev, prayers: [newPrayer, ...(prev.prayers || [])] }));
    showToast('기도 제목이 저장되었습니다. 🙏');
  }, [showToast]);

  const togglePrayerAnswered = useCallback((id) => {
    setState(prev => ({
      ...prev,
      prayers: (prev.prayers || []).map(p => String(p.id) === String(id)
        ? { ...p, answered: !p.answered, answeredAt: !p.answered ? new Date().toISOString() : null }
        : p
      )
    }));
  }, []);

  const deletePrayer = useCallback((id) => {
    setState(prev => ({ ...prev, prayers: (prev.prayers || []).filter(p => String(p.id) !== String(id)) }));
    showToast('기도 제목이 삭제되었습니다.');
  }, [showToast]);

  // 오늘의 감사 일기 CRUD (클라우드 자동 동기화)
  const addGratitude = useCallback((gratitude, options = {}) => {
    const nowIso = new Date().toISOString();
    const d = new Date();
    const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const newEntry = {
      ...gratitude,
      id: Date.now(),
      dateKey,
      createdAt: nowIso,
    };
    setState(prev => ({ ...prev, gratitudes: [newEntry, ...(prev.gratitudes || [])] }));
    if (!options?.silent) {
      showToast('오늘의 감사가 기록되었습니다! 🌿');
    }
    return newEntry;
  }, [showToast]);

  const updateGratitude = useCallback((id, patch) => {
    setState(prev => ({
      ...prev,
      gratitudes: (prev.gratitudes || []).map(g =>
        String(g.id) === String(id) ? { ...g, ...patch } : g
      ),
    }));
  }, []);

  const deleteGratitude = useCallback((id) => {
    setState(prev => ({ ...prev, gratitudes: (prev.gratitudes || []).filter(g => String(g.id) !== String(id)) }));
    showToast('감사 기록이 삭제되었습니다.');
  }, [showToast]);

  const resetPlan = useCallback((type, selectedBookIds = [], targetCompletedDays = null) => {
    const newPlan = generatePlan(type, selectedBookIds);
    setState(prev => {
      const currentType = prev.planProgress.type || 'full-year';
      const updatedHistory = {
        ...(prev.planHistory || {}),
        [currentType]: prev.planProgress.completedDays || []
      };

      let restoredDays = [];
      if (Array.isArray(targetCompletedDays)) {
        restoredDays = targetCompletedDays;
      } else if (Array.isArray(updatedHistory[type]) && updatedHistory[type].length > 0) {
        restoredDays = updatedHistory[type];
      }

      return {
        ...prev,
        planHistory: updatedHistory,
        planProgress: {
          ...newPlan,
          completedDays: restoredDays
        }
      };
    });
    showToast(`[${PLAN_TYPE_LABELS[type] || '선택한 플랜'}]이 설정되었습니다! 📖`);
  }, [showToast]);

  // ── 특정 일차까지 일괄 완료 체크 (빠른 복구 기능) ──
  const setCompletedUpToDay = useCallback((targetDay, targetPlanType = null) => {
    const num = parseInt(targetDay, 10);
    if (isNaN(num) || num <= 0) return;
    setState(prev => {
      let currentPlan = prev.planProgress;
      if (targetPlanType && targetPlanType !== currentPlan.type) {
        currentPlan = generatePlan(targetPlanType);
      }
      const maxDay = Math.min(num, currentPlan.totalDays);
      const newCompleted = [];
      for (let i = 1; i <= maxDay; i++) {
        newCompleted.push(i);
      }
      const updatedHistory = {
        ...(prev.planHistory || {}),
        [currentPlan.type]: newCompleted
      };
      return {
        ...prev,
        planHistory: updatedHistory,
        planProgress: {
          ...currentPlan,
          completedDays: newCompleted,
        }
      };
    });
    showToast(`Day ${targetDay}까지 일괄 완료 처리되었습니다! ✨`);
  }, [showToast]);

  // ── 암송 완료 표시 ──
  const toggleMemorized = useCallback((verseRef, forceValue) => {
    setState(prev => {
      const newMemorized = { ...prev.memorized };
      if (forceValue === true) {
        newMemorized[verseRef] = true;
      } else if (forceValue === false) {
        delete newMemorized[verseRef];
      } else {
        if (newMemorized[verseRef]) { delete newMemorized[verseRef]; }
        else { newMemorized[verseRef] = true; }
      }
      return { ...prev, memorized: newMemorized };
    });
  }, []);

  // ── 하이라이트 ──
  const toggleHighlight = useCallback((verseRef, color) => {
    setState(prev => {
      const current = prev.highlights[verseRef];
      const newHighlights = { ...prev.highlights };
      if (current === color) { delete newHighlights[verseRef]; } else { newHighlights[verseRef] = color; }
      return { ...prev, highlights: newHighlights };
    });
  }, []);

  const removeHighlight = useCallback((verseRef) => {
    setState(prev => {
      const newHighlights = { ...prev.highlights };
      delete newHighlights[verseRef];
      return { ...prev, highlights: newHighlights };
    });
  }, []);

  // ── 일정 관리 (모바일/PC 공용 실시간 Firestore 동기화) ──
  const addEvent = useCallback(async (event) => {
    const id = Date.now();
    const key = String(id);
    const payload = sanitize({
      ...event,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: currentUser?.displayName || currentUser?.email || '관리자',
    });

    setCloudSchedules(prev => {
      const next = {
        ...prev,
        eventsById: { ...(prev.eventsById || {}), [key]: payload },
        deletedIds: (prev.deletedIds || []).filter(d => String(d) !== key),
      };
      try { localStorage.setItem(SCHEDULE_CACHE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });

    try {
      await setDoc(doc(db, 'settings', 'churchSchedules'), {
        eventsById: { [key]: payload },
        updatedAt: serverTimestamp(),
      }, { merge: true });
      showToast('☁️ 일정이 등록되어 모든 성도에게 실시간 반영되었습니다! 📅');
      return payload;
    } catch (err) {
      console.error('일정 클라우드 저장 실패:', err);
      showToast('일정 저장 중 오류가 발생했습니다: ' + err.message, 'error');
      throw err;
    }
  }, [currentUser, showToast]);

  const deleteEvent = useCallback(async (id) => {
    const key = String(id);
    setCloudSchedules(prev => {
      const nextById = { ...(prev.eventsById || {}) };
      delete nextById[key];
      const nextDeleted = Array.from(new Set([...(prev.deletedIds || []), key]));
      const next = { eventsById: nextById, deletedIds: nextDeleted };
      try { localStorage.setItem(SCHEDULE_CACHE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });

    try {
      const schedRef = doc(db, 'settings', 'churchSchedules');
      try {
        await updateDoc(schedRef, {
          [`eventsById.${key}`]: deleteField(),
          deletedIds: arrayUnion(key),
          updatedAt: serverTimestamp(),
        });
      } catch (upErr) {
        if (upErr.code === 'not-found') {
          await setDoc(schedRef, {
            eventsById: {},
            deletedIds: [key],
            updatedAt: serverTimestamp(),
          });
        } else {
          throw upErr;
        }
      }
      showToast('☁️ 일정이 삭제되어 실시간 반영되었습니다.');
    } catch (err) {
      console.error('일정 삭제 실패:', err);
      showToast('일정 삭제 중 오류가 발생했습니다: ' + err.message, 'error');
      throw err;
    }
  }, [showToast]);

  const updateEvent = useCallback(async (id, updates) => {
    const key = String(id);
    const existing = events.find(e => String(e.id) === key) || {};
    const payload = sanitize({
      ...existing,
      ...updates,
      id: existing.id ?? id,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser?.displayName || currentUser?.email || '관리자',
    });

    setCloudSchedules(prev => {
      const next = {
        ...prev,
        eventsById: { ...(prev.eventsById || {}), [key]: payload },
      };
      try { localStorage.setItem(SCHEDULE_CACHE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });

    try {
      await setDoc(doc(db, 'settings', 'churchSchedules'), {
        eventsById: { [key]: payload },
        updatedAt: serverTimestamp(),
      }, { merge: true });
      showToast('☁️ 일정이 수정되어 실시간 반영되었습니다.');
      return payload;
    } catch (err) {
      console.error('일정 수정 실패:', err);
      showToast('일정 수정 중 오류가 발생했습니다: ' + err.message, 'error');
      throw err;
    }
  }, [events, currentUser, showToast]);

  // ── 수동 재동기화 ──
  const forceSync = useCallback(async () => {
    if (!currentUser) { showToast('로그인이 필요합니다.'); return; }
    showToast('⏳ 클라우드에서 데이터를 불러오는 중...');
    try {
      const snap = await getDoc(userDocRef(currentUser.uid));
      if (snap.exists()) {
        const cloudData = snap.data();
        setState(prev => {
          let loadedPlan = prev.planProgress;
          if (cloudData.planProgress) {
            const planType = cloudData.planProgress.type || prev.planProgress.type || 'full-year';
            const planBooks = cloudData.planProgress.selectedBooks || prev.planProgress.selectedBooks || [];
            const generated = generatePlan(planType, planBooks);
            loadedPlan = {
              ...generated,
              ...cloudData.planProgress,
              dailySchedule: (cloudData.planProgress.dailySchedule && cloudData.planProgress.dailySchedule.length > 0)
                ? cloudData.planProgress.dailySchedule
                : generated.dailySchedule,
              completedDays: Array.isArray(cloudData.planProgress.completedDays)
                ? cloudData.planProgress.completedDays
                : (prev.planProgress.completedDays || []),
            };
          }
          return {
            ...prev,
            favorites: Array.isArray(cloudData.favorites) && cloudData.favorites.length > 0 ? cloudData.favorites : prev.favorites,
            devotions: Array.isArray(cloudData.devotions) && cloudData.devotions.length > 0 ? cloudData.devotions : prev.devotions,
            highlights: cloudData.highlights && Object.keys(cloudData.highlights).length > 0 ? cloudData.highlights : prev.highlights,
            memorized: cloudData.memorized && Object.keys(cloudData.memorized).length > 0 ? cloudData.memorized : prev.memorized,
            prayers: Array.isArray(cloudData.prayers) && cloudData.prayers.length > 0 ? cloudData.prayers : prev.prayers,
            gratitudes: Array.isArray(cloudData.gratitudes) && cloudData.gratitudes.length > 0 ? cloudData.gratitudes : prev.gratitudes,
            planProgress: loadedPlan,
          };
        });
        setCloudSynced(true);
        showToast('✅ 클라우드 데이터 복구 완료!');
      } else {
        // 처음 사용자: 로컬 데이터 업로드
        const local = loadLocalState();
        const payload = sanitize({
          favorites: local.favorites || [],
          devotions: local.devotions || [],
          highlights: local.highlights || {},
          memorized: local.memorized || {},
          prayers: local.prayers || [],
          gratitudes: local.gratitudes || [],
          planProgress: {
            type: local.planProgress.type,
            totalDays: local.planProgress.totalDays,
            completedDays: local.planProgress.completedDays || [],
            selectedBooks: local.planProgress.selectedBooks || [],
            dailySchedule: local.planProgress.dailySchedule || []
          },
          updatedAt: new Date().toISOString(),
        });
        await setDoc(userDocRef(currentUser.uid), payload);
        setCloudSynced(true);
        showToast('✅ 로컬 데이터를 클라우드에 저장했습니다!');
      }
    } catch (err) {
      console.error('수동 동기화 실패:', err);
      showToast(`❌ 동기화 실패: ${err.code || err.message}`);
    }
  }, [currentUser, showToast]);

  // ── 회원 이름/직분/구역 프로필 업데이트 ──
  const updateMemberProfile = useCallback(async (updates) => {
    if (!currentUser) return;
    try {
      const ADMIN_EMAILS = ['mjuy1@naver.com'];
      const isAdminEmail = ADMIN_EMAILS.includes((currentUser.email || '').toLowerCase());

      // 1. Firebase Auth displayName 변경
      if (updates.displayName && updates.displayName !== currentUser.displayName) {
        await updateProfile(auth.currentUser, { displayName: updates.displayName });
        setCurrentUser({ ...auth.currentUser, displayName: updates.displayName });
      }

      // 2. Firestore memberProfiles 문서 변경 (관리자 계정은 항상 isAdmin: true 유지)
      const memberRef = doc(db, 'memberProfiles', currentUser.uid);
      const payload = {
        ...updates,
        ...(isAdminEmail ? { isAdmin: true, status: 'approved' } : {}),
        updatedAt: serverTimestamp(),
      };
      await setDoc(memberRef, payload, { merge: true });

      // 3. 로컬 상태 즉시 반영
      setMemberProfile(prev => ({
        ...prev,
        ...updates,
        ...(isAdminEmail ? { isAdmin: true, status: 'approved' } : {}),
      }));
      showToast('✅ 프로필 정보가 성공적으로 수정되었습니다.');
    } catch (err) {
      console.error('프로필 업데이트 오류:', err);
      showToast('프로필 업데이트 실패: ' + err.message, 'error');
    }
  }, [currentUser, showToast]);

  const ADMIN_EMAILS = ['mjuy1@naver.com'];
  const isAdmin = Boolean(
    (currentUser?.email && ADMIN_EMAILS.includes(currentUser.email.toLowerCase())) ||
    memberProfile?.isAdmin === true
  );

  return (
    <UserContext.Provider value={{
      ...state,
      events,
      toast,
      cloudSynced,
      memberStatus,
      memberProfile,
      isAdmin,
      isOpenAccessMode,
      toggleOpenAccessMode,
      updateMemberProfile,
      forceSync,
      toggleFavorite,
      isFavorite,
      addDevotion,
      deleteDevotion,
      togglePlanDay,
      resetPlan,
      setCompletedUpToDay,
      toggleHighlight,
      removeHighlight,
      toggleMemorized,
      showToast,
      addPrayer,
      togglePrayerAnswered,
      deletePrayer,
      addGratitude,
      updateGratitude,
      deleteGratitude,
      addEvent,
      deleteEvent,
      updateEvent,
      currentUser,
      loginWithGoogle,
      logout,
      shareDevotion,
      deleteSharedDevotion,
      deferredPrompt,
      isStandalone,
      isInstallModalOpen,
      openInstallModal,
      closeInstallModal,
    }}>
      {children}
    </UserContext.Provider>
  );
};

import React, { useContext, useEffect, useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Sparkles, CalendarDays, BookHeart, ArrowRight, Heart, Search, CalendarClock, Clock, X, MapPin, AlignLeft, Users, Handshake, Map, FileText, Brain, Music, Trophy, Megaphone, Video, Copy, Share2, Check, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Camera, Play } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import { ThemeContext } from '../context/ThemeContext';
import { applySavedTtsToUtterance } from '../utils/ttsVoiceHelper';
import { db } from '../services/firebase';
import { collection, doc, onSnapshot, query, setDoc } from 'firebase/firestore';
import { CATEGORY_COLORS, CATEGORY_LABELS, getUpcomingEvents } from '../data/scheduleData';
import { getTodayVerse } from '../data/dailyVerses';
import { getPatternForVerse } from '../data/dailyBiblePatterns';
import LiveBanner from '../components/LiveBanner';
import HeroSeasonEffect from '../components/HeroSeasonEffect';
import HomeGratitudeCard from '../components/HomeGratitudeCard';
import {
  SEASON_HIDDEN_STORAGE_KEY,
  SEASON_MODES,
  SEASON_SPEED_MODES,
  SEASON_META,
  isValidSeasonMode,
  isValidSeasonSpeed,
  resolveChurchSeasonEffect,
  resolveSeasonEffect,
  resolveSeasonSpeedId,
  getSeasonSpeedMultiplier,
} from '../utils/seasonEffectHelper';

const formatLocalYMD = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const parseLocalYMD = (ymd) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
};

const shiftLocalYMD = (ymd, deltaDays) => {
  const dt = parseLocalYMD(ymd);
  dt.setDate(dt.getDate() + deltaDays);
  return formatLocalYMD(dt);
};

const diffDaysFromToday = (targetYmd, todayYmd) => {
  const ms = parseLocalYMD(todayYmd).getTime() - parseLocalYMD(targetYmd).getTime();
  return Math.round(ms / 86400000);
};

// 홈화면 퀵 링크 - 주요 기능 (4가지 조화 팔레트: 블루 · 골드 · 세이지 · 로즈)
const MAIN_LINKS = [
  { to: '/read',       icon: BookOpen,     title: '성경 읽기',   color: '#4f86c6' },
  { to: '/sermon',     icon: Video,        title: '말씀과 설교', color: '#e15b64' },
  { to: '/hymns',      icon: Music,        title: '찬송가',      color: '#d4af37' },
  { to: '/gospel',     icon: Music,        title: '복음성가',    color: '#e15b64' },
  { to: '/devotion',   icon: BookHeart,    title: '묵상 노트',   color: '#c4a484' },
  { to: '/plan',       icon: CalendarDays, title: '통독 플랜',   color: '#34a87d' },
  { to: '/quiz',       icon: Trophy,       title: '말씀 퀴즈',   color: '#d4af37' },
  { to: '/memorize',   icon: Brain,        title: '말씀 암송',   color: '#4f86c6' },
  { to: '/favorites',  icon: Heart,        title: '즐겨찾기',    color: '#e15b64' },
];

// 커뮤니티 & 기타
const COMMUNITY_LINKS = [
  { to: '/announce',   icon: Megaphone,     title: '교회 공지',   color: '#d4af37' },
  { to: '/gallery',    icon: Camera,        title: '교회 앨범',   color: '#4f86c6' },
  { to: '/ai',         icon: Sparkles,      title: 'AI 도우미',   color: '#4f86c6' },
  { to: '/schedule',   icon: CalendarClock, title: '일정 & 계획',  color: '#c4a484' },
  { to: '/bulletin',   icon: FileText,      title: '교회 주보',   color: '#c4a484' },
  { to: '/prayer-wall',icon: Handshake,     title: '중보 기도',   color: '#34a87d' },
  { to: '/gratitude',  icon: BookHeart,     title: '감사 챌린지', color: '#4ade80' },
  { to: '/groups',     icon: Users,         title: '소그룹',      color: '#34a87d' },
  { to: '/bible-map',  icon: Map,           title: '성경 지도',   color: '#4f86c6' },
  { to: '/search',     icon: Search,        title: '말씀 검색',   color: '#d4af37' },
];

const Home = () => {
  const { planProgress, devotions, favorites, events, openInstallModal, isStandalone, isAdmin: contextIsAdmin, showToast } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);
  const isAdmin = import.meta.env.DEV || contextIsAdmin;
  const { completedDays, totalDays } = planProgress;
  const pct = ((completedDays.length / totalDays) * 100).toFixed(1);

  const [isSeasonHidden, setIsSeasonHidden] = useState(() => {
    try {
      return localStorage.getItem(SEASON_HIDDEN_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [churchSeasonMode, setChurchSeasonMode] = useState('auto');
  const [churchSeasonSpeed, setChurchSeasonSpeed] = useState('slow');
  const [showSeasonPicker, setShowSeasonPicker] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'churchConfig', 'homeAtmosphere'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (isValidSeasonMode(data?.defaultMode)) {
            setChurchSeasonMode(data.defaultMode);
          }
          if (isValidSeasonSpeed(data?.defaultSpeed)) {
            setChurchSeasonSpeed(data.defaultSpeed);
          }
        }
      },
      () => {}
    );
    return () => unsub();
  }, []);

  const churchEffect = resolveChurchSeasonEffect(churchSeasonMode);
  const churchEffectMeta = SEASON_META[churchEffect] || SEASON_META.off;
  const activeSeasonEffect = resolveSeasonEffect(churchSeasonMode, isSeasonHidden);
  const activeSpeedId = resolveSeasonSpeedId(churchSeasonSpeed);
  const activeSeasonSpeed = getSeasonSpeedMultiplier(activeSpeedId);
  const activeSpeedLabel = SEASON_SPEED_MODES.find((s) => s.id === activeSpeedId)?.label || '천천히';

  const handleToggleUserSeasonHide = () => {
    setIsSeasonHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SEASON_HIDDEN_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleAdminUpdateChurchAtmosphere = async (nextMode, nextSpeed) => {
    if (!isAdmin) return;
    if (isValidSeasonMode(nextMode)) setChurchSeasonMode(nextMode);
    if (isValidSeasonSpeed(nextSpeed)) setChurchSeasonSpeed(nextSpeed);
    try {
      await setDoc(
        doc(db, 'churchConfig', 'homeAtmosphere'),
        {
          defaultMode: nextMode,
          defaultSpeed: nextSpeed,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
      const modeLabel = SEASON_MODES.find((m) => m.id === nextMode)?.label || nextMode;
      const speedLabel = SEASON_SPEED_MODES.find((s) => s.id === nextSpeed)?.label || nextSpeed;
      if (showToast) {
        showToast(
          nextMode === 'off'
            ? '✅ 모든 성도 화면에서 홈 분위기 효과를 껐습니다.'
            : `✅ 전체 성도 분위기 효과를 [${modeLabel} · ${speedLabel}]로 적용했습니다!`
        );
      }
    } catch (err) {
      if (showToast) showToast('전체 분위기 설정 저장에 실패했습니다: ' + (err?.message || err));
    }
  };

  const todayYMD = formatLocalYMD(new Date());
  const minArchiveYMD = shiftLocalYMD(todayYMD, -364);
  const [selectedVerseYMD, setSelectedVerseYMD] = useState(todayYMD);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [archiveRangeDays, setArchiveRangeDays] = useState(30);
  const [archiveSearch, setArchiveSearch] = useState('');

  const selectedDateObj = useMemo(() => parseLocalYMD(selectedVerseYMD), [selectedVerseYMD]);
  const isTodaySelected = selectedVerseYMD === todayYMD;
  const daysAgoSelected = useMemo(
    () => diffDaysFromToday(selectedVerseYMD, todayYMD),
    [selectedVerseYMD, todayYMD]
  );

  const selectedVerseLabel = useMemo(() => {
    const dt = selectedDateObj;
    const base = dt.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });
    if (daysAgoSelected === 0) return `${base} · 오늘`;
    if (daysAgoSelected === 1) return `${base} · 어제`;
    return `${base} · ${daysAgoSelected}일 전`;
  }, [selectedDateObj, daysAgoSelected]);

  const todayVerse = useMemo(() => getTodayVerse(selectedDateObj), [selectedDateObj]);
  // 영어 탭 패턴: 선택된 날짜 말씀 구절에 1:1 매칭된 패턴·예문·핵심 표현
  const todayPattern = useMemo(
    () => getPatternForVerse(todayVerse.ref, todayVerse.engText || ''),
    [todayVerse.ref, todayVerse.engText]
  );

  const archiveEntries = useMemo(() => {
    const total = archiveRangeDays;
    const q = archiveSearch.trim().toLowerCase();
    const list = [];
    for (let i = 0; i < total; i++) {
      const ymd = shiftLocalYMD(todayYMD, -i);
      const dt = parseLocalYMD(ymd);
      const verse = getTodayVerse(dt);
      if (q) {
        const hay = `${verse.ref} ${verse.text} ${verse.engText || ''}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      list.push({
        ymd,
        daysAgo: i,
        dateLabel: dt.toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric', weekday: 'short' }),
        verse,
      });
    }
    return list;
  }, [todayYMD, archiveRangeDays, archiveSearch]);

  const [verseTab, setVerseTab] = useState('korean'); // 'korean' | 'english_pattern'
  const [isDevotionExpanded, setIsDevotionExpanded] = useState(false);
  const [speakingTarget, setSpeakingTarget] = useState(null); // null | 'verse' | 'example'
  const [copied, setCopied] = useState(false);

  const selectVerseDate = (nextYmd) => {
    const clamped = nextYmd > todayYMD ? todayYMD : (nextYmd < minArchiveYMD ? minArchiveYMD : nextYmd);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setSpeakingTarget(null);
    setSelectedVerseYMD(clamped);
    setCopied(false);
  };

  const getFullDevotionText = () => {
    const headerLabel = isTodaySelected
      ? '오늘의 말씀'
      : `${selectedVerseYMD.replace(/-/g, '.')} 말씀`;
    let out = `[☀️ ${headerLabel}]\n\n`;
    out += `말씀\n${todayVerse.ref}\n\n${todayVerse.text}\n\n`;
    if (todayVerse.engText) {
      out += `(NIV) ${todayVerse.engText}\n\n`;
    }
    if (todayVerse.commentary) {
      out += `🕊 본문 해설\n${todayVerse.commentary}\n\n`;
    }
    if (todayVerse.questions && todayVerse.questions.length > 0) {
      out += `🙏 묵상 질문\n` + todayVerse.questions.map((q, i) => `${i + 1}. ${q}`).join('\n') + `\n\n`;
    }
    if (todayVerse.prayer) {
      out += `🙏 기도문\n${todayVerse.prayer}\n\n`;
    }
    out += `화도벧엘교회 성경 플랫폼\nhttps://mjuy1-debug.github.io/bible-platform`;
    return out;
  };

  const handleCopyDevotion = async () => {
    try {
      await navigator.clipboard.writeText(getFullDevotionText());
      setCopied(true);
      if (showToast) showToast('📋 말씀과 해설, 기도문이 복사되었습니다!');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      if (showToast) showToast('복사에 실패했습니다.');
    }
  };

  const handleShareDevotion = async () => {
    const text = getFullDevotionText();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `☀️ [화도벧엘교회] ${isTodaySelected ? '오늘의 말씀' : selectedVerseYMD} (${todayVerse.ref})`,
          text: text,
          url: 'https://mjuy1-debug.github.io/bible-platform'
        });
      } catch {
        // user cancelled share sheet
      }
    } else {
      handleCopyDevotion();
    }
  };

  const speakEngText = (text, target) => {
    if (!window.speechSynthesis || !text) return;
    const isSameRunning = speakingTarget === target;
    window.speechSynthesis.cancel();
    if (isSameRunning) {
      setSpeakingTarget(null);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    applySavedTtsToUtterance(utterance, 'en');
    utterance.onend = () => setSpeakingTarget(null);
    utterance.onerror = () => setSpeakingTarget(null);
    setSpeakingTarget(target);
    window.speechSynthesis.speak(utterance);
  };

  const upcoming = useMemo(() => getUpcomingEvents(events, 3), [events]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [recentGallery, setRecentGallery] = useState([]);
  const galleryScrollRef = useRef(null);

  const scrollGallery = (dir) => {
    if (!galleryScrollRef.current) return;
    galleryScrollRef.current.scrollBy({ left: dir * 260, behavior: 'smooth' });
  };

  useEffect(() => {
    const q = query(collection(db, 'bulletins', 'churchGallery', 'items'));
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => {
        const dA = String(a.date || '');
        const dB = String(b.date || '');
        if (dB !== dA) return dB.localeCompare(dA);
        return (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0);
      });
      setRecentGallery(list.slice(0, 8));
    }, () => {});
    return () => unsub();
  }, []);

  const [greeting, setGreeting] = useState('');
  useEffect(() => {
    const h = new Date().getHours();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (h < 5)  setGreeting('아직 밤이 깊네요. 말씀 안에서 쉬세요 🌙');
    else if (h < 12) setGreeting('좋은 아침이에요 ☀️ 오늘도 말씀으로 시작해요');
    else if (h < 17) setGreeting('오후에도 말씀과 함께해요 🌿');
    else if (h < 21) setGreeting('저녁에 찾아와 주셨네요 🌆');
    else setGreeting('오늘 하루도 수고하셨어요 🌙');
  }, []);

  return (
    <>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>

      {/* 실시간 주일/수요 예배 라이브 스트리밍 알림 배너 */}
      <LiveBanner />

      {/* 📱 스마트폰 홈 화면에 앱 설치 안내 배너 (미설치 시 슬림 바 + 테마 대응) */}
      {!isStandalone && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{
            maxWidth: '760px',
            margin: '0 auto 0.85rem',
            background: 'linear-gradient(135deg, rgba(212,175,55,0.12) 0%, var(--glass-bg) 100%)',
            border: '1px solid rgba(212,175,55,0.38)',
            borderRadius: '14px',
            padding: '9px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: '1 1 220px' }}>
            <span style={{ fontSize: '1.15rem', flexShrink: 0 }}>📱</span>
            <div style={{ textAlign: 'left', minWidth: 0 }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-primary)', marginRight: '6px' }}>
                홈 화면에 앱 설치
              </span>
              <span style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', wordBreak: 'keep-all' }}>
                스토어 없이 1초 설치 &amp; 매일 아침 말씀 알림
              </span>
            </div>
          </div>
          <button
            onClick={openInstallModal}
            style={{
              padding: '6px 12px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #d4af37, #f3e5ab)',
              color: '#1a1400',
              fontWeight: 800,
              fontSize: '0.76rem',
              border: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: '0 2px 8px rgba(212,175,55,0.35)'
            }}
          >
            설치하기 ➔
          </button>
        </motion.div>
      )}

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: 'clamp(1.1rem, 3.2vw, 2.2rem) 1rem clamp(1.2rem, 3vw, 2rem)', position: 'relative' }}>
        <HeroSeasonEffect effect={activeSeasonEffect} theme={theme} speed={activeSeasonSpeed} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.span
            style={{ display: 'inline-block', background: 'var(--bg-secondary)', padding: '0.4rem 1.2rem',
              borderRadius: '20px', fontSize: '0.82rem', color: 'var(--accent-gold)', marginBottom: '1.2rem',
              border: '1px solid var(--glass-border)' }}
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
          </motion.span>

          <motion.p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', marginBottom: '0.8rem' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            {greeting}
          </motion.p>

          <motion.h1 className="serif-font"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1.3, marginBottom: '0.5rem',
              background: 'linear-gradient(135deg, var(--text-primary) 40%, var(--accent-gold))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            BethelChurch<br />말씀묵상
          </motion.h1>
          <motion.p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '0.95rem' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            말씀을 읽고, 듣고, 묵상하는 하루
          </motion.p>

          {/* 계절별 분위기 효과 컨트롤: 관리자는 전체 설정, 일반 사용자는 숨기기/켜기만 제공 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowSeasonPicker((prev) => !prev)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  title="관리자 전용: 홈 분위기 효과 및 속도 전역 설정"
                >
                  <span>{churchEffectMeta.icon}</span>
                  <span>
                    {churchEffectMeta.label}
                    {churchSeasonMode === 'auto' ? ' (자동)' : ''}
                    {churchEffect !== 'off' ? ` · ${activeSpeedLabel}` : ''}
                    {isSeasonHidden ? ' (내 화면 숨김)' : ''}
                  </span>
                  <span style={{ color: 'var(--accent-gold)' }}>· 관리자 설정</span>
                </button>

                {showSeasonPicker && (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '16px',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: 'var(--shadow-sm)',
                    maxWidth: '540px',
                  }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
                      👑 관리자 전역 설정 · 선택 시 모든 성도 화면에 동일 적용됩니다
                    </span>

                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '6px' }}>
                      {SEASON_MODES.map((m) => {
                        const selected = churchSeasonMode === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => handleAdminUpdateChurchAtmosphere(m.id, activeSpeedId)}
                            title={m.desc}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '4px 10px',
                              borderRadius: '999px',
                              border: selected ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                              background: selected ? 'rgba(212, 175, 55, 0.2)' : 'var(--bg-secondary)',
                              color: selected ? 'var(--accent-gold)' : 'var(--text-secondary)',
                              fontSize: '0.75rem',
                              fontWeight: selected ? 800 : 500,
                              cursor: 'pointer',
                            }}
                          >
                            <span>{m.icon}</span>
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {churchEffect !== 'off' && (
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '6px',
                        paddingTop: '6px',
                        borderTop: '1px dashed var(--glass-border)',
                        width: '100%',
                      }}>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700, marginRight: '2px' }}>
                          속도:
                        </span>
                        {SEASON_SPEED_MODES.map((s) => {
                          const selected = activeSpeedId === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => handleAdminUpdateChurchAtmosphere(churchSeasonMode, s.id)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '3px 9px',
                                borderRadius: '999px',
                                border: selected ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                                background: selected ? 'rgba(212, 175, 55, 0.18)' : 'var(--bg-secondary)',
                                color: selected ? 'var(--accent-gold)' : 'var(--text-secondary)',
                                fontSize: '0.72rem',
                                fontWeight: selected ? 800 : 500,
                                cursor: 'pointer',
                              }}
                            >
                              <span>{s.icon}</span>
                              <span>{s.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {churchEffect !== 'off' && (
                      <button
                        type="button"
                        onClick={handleToggleUserSeasonHide}
                        style={{
                          padding: '3px 10px',
                          borderRadius: '999px',
                          border: '1px solid var(--glass-border)',
                          background: 'var(--bg-secondary)',
                          color: 'var(--text-secondary)',
                          fontSize: '0.71rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {isSeasonHidden ? '👁️ 내 화면만 효과 다시 켜기' : '🙈 내 화면만 임시 숨기기'}
                      </button>
                    )}
                  </div>
                )}
              </>
            ) : (
              churchEffect !== 'off' && (
                <button
                  type="button"
                  onClick={handleToggleUserSeasonHide}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {isSeasonHidden ? (
                    <span>👁️ 분위기 효과 다시 켜기</span>
                  ) : (
                    <>
                      <span>{churchEffectMeta.icon}</span>
                      <span>{churchEffectMeta.label}</span>
                      <span style={{ color: 'var(--accent-gold)' }}>· 효과 끄기</span>
                    </>
                  )}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Today's Verse & Daily Pattern Card */}
      <motion.div className="glass-card"
        style={{ maxWidth: '760px', margin: '0 auto 2.5rem', textAlign: 'center', padding: 'clamp(1.2rem, 4vw, 2.2rem)', position: 'relative', borderRadius: '24px' }}
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        
        {/* 이전 말씀 날짜 네비게이션 바 (< 어제 · 선택 날짜 · 내일 > + 지난 말씀 모아보기) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '6px',
          marginBottom: '0.9rem',
          paddingBottom: '0.75rem',
          borderBottom: '1px dashed var(--glass-border)',
          flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flex: '1 1 auto', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => selectVerseDate(shiftLocalYMD(selectedVerseYMD, -1))}
              disabled={selectedVerseYMD <= minArchiveYMD}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2px',
                padding: '5px 9px',
                borderRadius: '999px',
                border: '1px solid var(--glass-border)',
                background: 'var(--bg-secondary)',
                color: selectedVerseYMD <= minArchiveYMD ? 'var(--text-secondary)' : 'var(--text-primary)',
                opacity: selectedVerseYMD <= minArchiveYMD ? 0.45 : 1,
                fontSize: '0.74rem',
                fontWeight: 700,
                cursor: selectedVerseYMD <= minArchiveYMD ? 'not-allowed' : 'pointer',
              }}
              title="하루 이전 말씀 보기"
            >
              <ChevronLeft size={14} /> 이전 날
            </button>

            <button
              type="button"
              onClick={() => setIsArchiveOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(212,175,55,0.42)',
                background: isTodaySelected ? 'rgba(212,175,55,0.12)' : 'rgba(212,175,55,0.22)',
                color: 'var(--accent-gold)',
                fontSize: '0.77rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
              title="클릭하여 지난 날짜 말씀 모아보기"
            >
              <span>📅</span>
              <span>{selectedVerseLabel}</span>
              <ChevronDown size={13} />
            </button>

            <button
              type="button"
              onClick={() => selectVerseDate(shiftLocalYMD(selectedVerseYMD, 1))}
              disabled={isTodaySelected}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2px',
                padding: '5px 9px',
                borderRadius: '999px',
                border: '1px solid var(--glass-border)',
                background: 'var(--bg-secondary)',
                color: isTodaySelected ? 'var(--text-secondary)' : 'var(--text-primary)',
                opacity: isTodaySelected ? 0.4 : 1,
                fontSize: '0.74rem',
                fontWeight: 700,
                cursor: isTodaySelected ? 'not-allowed' : 'pointer',
              }}
              title="다음 날 말씀 보기"
            >
              다음 날 <ChevronRight size={14} />
            </button>

            {!isTodaySelected && (
              <button
                type="button"
                onClick={() => selectVerseDate(todayYMD)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'var(--accent-gold)',
                  color: '#1A1400',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                오늘로
              </button>
            )}
          </div>
        </div>

        {/* 상단 탭 전환: [오늘의 말씀] vs [하루 1 영어패턴] */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '1.2rem' }}>
          <button
            onClick={() => setVerseTab('korean')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: verseTab === 'korean' ? 'none' : '1px solid var(--glass-border)',
              background: verseTab === 'korean' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
              color: verseTab === 'korean' ? '#111' : 'var(--text-secondary)',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            ✦ 오늘의 말씀
          </button>
          <button
            onClick={() => setVerseTab('english_pattern')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: verseTab === 'english_pattern' ? 'none' : '1px solid var(--glass-border)',
              background: verseTab === 'english_pattern' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
              color: verseTab === 'english_pattern' ? '#111' : 'var(--text-secondary)',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            🇺🇸 영어로 읽기
          </button>
        </div>

        {verseTab === 'korean' ? (
          <div style={{ textAlign: 'left' }}>
            {/* 1. 📖 말씀 영역 */}
            <div style={{ textAlign: 'center', marginBottom: '1.2rem', paddingBottom: '1.2rem', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
              <span style={{ display: 'inline-block', fontSize: '0.8rem', background: 'rgba(212,175,55,0.18)', color: 'var(--accent-gold)', padding: '4px 14px', borderRadius: '14px', fontWeight: 800, marginBottom: '12px', border: '1px solid rgba(212,175,55,0.3)' }}>
                📖 말씀 · {todayVerse.ref}
              </span>
              <p className="serif-font" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.48rem)', lineHeight: 1.9, margin: '0 0 0.8rem', color: 'var(--text-primary)', wordBreak: 'keep-all', fontWeight: 700 }}>
                &ldquo;{todayVerse.text}&rdquo;
              </p>
              {todayVerse.engText && (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic', margin: 0, lineHeight: 1.6 }}>
                  {todayVerse.engText}
                </p>
              )}
            </div>

            {/* 🕊️ 깊은 묵상 & 기도 펼치기/접기 버튼 */}
            <div style={{ textAlign: 'center', margin: '0.8rem 0 1.2rem' }}>
              <button
                onClick={() => setIsDevotionExpanded(prev => !prev)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: isDevotionExpanded
                    ? 'rgba(212, 175, 55, 0.15)'
                    : 'linear-gradient(135deg, rgba(212, 175, 55, 0.22), rgba(168, 85, 247, 0.22))',
                  color: 'var(--accent-gold)',
                  border: '1px solid rgba(212, 175, 55, 0.45)',
                  borderRadius: '24px',
                  padding: '9px 18px',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: isDevotionExpanded ? 'none' : '0 4px 14px rgba(212, 175, 55, 0.18)',
                  transition: 'all 0.25s ease'
                }}
              >
                <span>🕊️</span>
                <span>{isDevotionExpanded ? '묵상 내용 접기' : '깊은 묵상 & 기도문 열기'}</span>
                {isDevotionExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {!isDevotionExpanded && (
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  ✦ 본문 해설 · 묵상 질문 · 기도문
                </div>
              )}
            </div>

            {/* 본문 해설 · 묵상 질문 · 기도문 펼침 영역 */}
            <AnimatePresence>
              {isDevotionExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  {/* 2. 🕊 본문 해설 */}
                  {todayVerse.commentary && (
                    <div style={{ marginBottom: '1.2rem', background: 'var(--bg-secondary)', padding: '16px 20px', borderRadius: '18px', border: '1px solid var(--glass-border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '10px' }}>
                        <span>🕊</span>
                        <span>본문 해설</span>
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.85, whiteSpace: 'pre-line', wordBreak: 'keep-all' }}>
                        {todayVerse.commentary}
                      </div>
                    </div>
                  )}

                  {/* 3. 🙏 묵상 질문 */}
                  {todayVerse.questions && todayVerse.questions.length > 0 && (
                    <div style={{ marginBottom: '1.2rem', background: 'rgba(212,175,55,0.06)', padding: '16px 20px', borderRadius: '18px', border: '1px solid rgba(212,175,55,0.22)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '10px' }}>
                        <span>🙏</span>
                        <span>묵상 질문</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {todayVerse.questions.map((q, idx) => (
                          <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.65 }}>
                            <span style={{ background: 'rgba(212,175,55,0.25)', color: 'var(--accent-gold)', width: '22px', height: '22px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.74rem', fontWeight: 800, flexShrink: 0, marginTop: '2px' }}>
                              {idx + 1}
                            </span>
                            <span>{q}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. 🙏 기도문 */}
                  {todayVerse.prayer && (
                    <div style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(79,134,198,0.08) 0%, rgba(168,85,247,0.08) 100%)', padding: '16px 20px', borderRadius: '18px', border: '1px solid rgba(168,85,247,0.25)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 800, color: theme === 'dark' ? '#c084fc' : '#7c3aed', marginBottom: '10px' }}>
                        <span>🙏</span>
                        <span>기도문</span>
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.85, whiteSpace: 'pre-line', wordBreak: 'keep-all' }}>
                        {todayVerse.prayer}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* 5. 🛠 액션 버튼 바 */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', alignItems: 'center', marginTop: '1.2rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
              <button
                onClick={handleCopyDevotion}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: copied ? 'rgba(34,197,94,0.18)' : 'var(--bg-secondary)',
                  color: copied ? (theme === 'dark' ? '#4ade80' : '#15803d') : 'var(--text-primary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '20px',
                  padding: '8px 16px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? '복사 완료!' : '전체 복사'}
              </button>

              <button
                onClick={handleShareDevotion}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '20px',
                  padding: '8px 16px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Share2 size={15} />
                은혜 나누기
              </button>

              <Link
                to="/devotion"
                state={{ verse: todayVerse.ref, verseText: todayVerse.text }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(196,164,132,0.2)',
                  color: 'var(--accent-gold)',
                  border: '1px solid rgba(212,175,55,0.35)',
                  borderRadius: '20px',
                  padding: '8px 16px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  textDecoration: 'none'
                }}
              >
                ✏️ 묵상 노트 쓰기
              </Link>

              <Link
                to="/verse-card"
                state={{
                  verses: [{ verse: 1, text: todayVerse.text, ref: todayVerse.ref, book: todayVerse.ref.split(' ')[0], chapter: 1 }],
                  refText: todayVerse.ref
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'linear-gradient(135deg, rgba(212,175,55,0.22), rgba(245,158,11,0.22))',
                  color: 'var(--accent-gold)',
                  border: '1px solid var(--accent-gold)',
                  borderRadius: '20px',
                  padding: '8px 16px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  textDecoration: 'none'
                }}
              >
                💌 말씀 카드
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'left', background: 'var(--bg-secondary)', padding: 'clamp(14px, 3vw, 20px)', borderRadius: '18px', border: '1px solid var(--glass-border)' }}>
            {/* 상단 뱃지 & 발음 듣기 버튼 헤더 행 (양쪽 정렬) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '0.74rem', background: 'rgba(212,175,55,0.15)', color: 'var(--accent-gold)', padding: '3px 10px', borderRadius: '6px', fontWeight: 800 }}>
                📖 NIV · {todayVerse.ref}
              </span>

              <button
                onClick={() => speakEngText(todayVerse.engText || '', 'verse')}
                style={{
                  background: speakingTarget === 'verse' ? '#be123c' : 'var(--accent-gold)',
                  border: 'none',
                  color: speakingTarget === 'verse' ? '#fff' : '#111',
                  borderRadius: '10px',
                  padding: '5px 10px',
                  minWidth: '82px',
                  height: '30px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  flexShrink: 0,
                  transition: 'background 0.2s'
                }}
              >
                {speakingTarget === 'verse' ? '⏹️ 중지' : '🔊 발음 듣기'}
              </button>
            </div>

            {/* 영문 구절 본문 — 오늘의 말씀과 동일한 구절 NIV */}
            <div style={{ width: '100%', marginBottom: '8px' }}>
              {todayVerse.engText ? (
                <p style={{ margin: '0 0 10px', fontSize: 'clamp(1.02rem, 2.5vw, 1.15rem)', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.7 }}>
                  &ldquo;{todayVerse.engText}&rdquo;
                </p>
              ) : (
                <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  (영어 번역을 준비 중입니다)
                </p>
              )}
              {/* 한글 대조 */}
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500, lineHeight: 1.55, borderLeft: '2px solid rgba(212,175,55,0.35)', paddingLeft: '8px' }}>
                🇰🇷 {todayVerse.text.replace(/^\[.*?\]\s*/, '')}
              </div>
            </div>

            {/* 핵심 문법 패턴 + 핵심 표현 + 예문 듣기 (todayPattern 활용) */}
            <div style={{ marginTop: '12px', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '4px' }}>
                💡 오늘의 영어 패턴: <span style={{ color: 'var(--text-primary)' }}>{todayPattern.pattern}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '6px' }}>
                👉 뜻: {todayPattern.meaning}
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: '0 0 10px', lineHeight: 1.55 }}>
                {todayPattern.explanation}
              </p>

              {/* 오늘의 핵심 단어 / 표현 */}
              {Array.isArray(todayPattern.keyWords) && todayPattern.keyWords.length > 0 && (
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '5px' }}>
                    🔑 오늘의 핵심 표현
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {todayPattern.keyWords.map((kw, kIdx) => (
                      <div
                        key={kIdx}
                        style={{
                          fontSize: '0.73rem',
                          padding: '4px 9px',
                          borderRadius: '8px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--glass-border)',
                          color: 'var(--text-primary)',
                          lineHeight: 1.35,
                        }}
                      >
                        <strong style={{ color: 'var(--accent-gold)' }}>{kw.word}</strong>
                        <span style={{ color: 'var(--text-secondary)', marginLeft: '5px' }}>{kw.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ fontSize: '0.76rem', background: 'var(--bg-secondary)', padding: '8px 10px', borderRadius: '8px', borderLeft: '3px solid var(--accent-gold)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                  <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>✨ 응용 예문</span>
                  <button
                    type="button"
                    onClick={() => speakEngText(todayPattern.exampleSentence || '', 'example')}
                    style={{
                      background: speakingTarget === 'example' ? '#be123c' : 'rgba(212,175,55,0.16)',
                      color: speakingTarget === 'example' ? '#fff' : 'var(--accent-gold)',
                      border: '1px solid rgba(212,175,55,0.35)',
                      borderRadius: '8px',
                      padding: '2px 8px',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {speakingTarget === 'example' ? '⏹️ 중지' : '🔊 예문 듣기'}
                  </button>
                </div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.5 }}>
                  {todayPattern.exampleSentence}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.73rem', marginTop: '2px' }}>
                  ({todayPattern.exampleMeaning})
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '12px' }}>
              <Link
                to="/memorize"
                state={{
                  verse: todayVerse.text,
                  engVerse: todayVerse.engText || todayVerse.text,
                  reference: todayVerse.ref,
                  initialMode: 'en'
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  background: 'rgba(212,175,55,0.15)', color: 'var(--accent-gold)', padding: '0.45rem 1.1rem',
                  borderRadius: '20px', border: '1px solid var(--glass-border)', fontWeight: 700, fontSize: '0.82rem' }}>
                🧠 영어 말씀 4단계 암송하러 가기 →
              </Link>
            </div>
          </div>
        )}
      </motion.div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: 'clamp(0.75rem, 2vw, 1.5rem)', maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        {[
          { label: '통독 진행률', value: `${pct}%`, to: '/plan' },
          { label: '저장한 묵상', value: `${devotions.length}편`, to: '/devotion' },
          { label: '즐겨찾기', value: `${favorites.length}개`, to: '/favorites' },
        ].map(({ label, value, to }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.08 }}>
            <Link to={to} style={{ textDecoration: 'none' }}>
              <div className="glass-card" style={{ textAlign: 'center', padding: 'clamp(1rem, 3vw, 1.5rem)',
                transition: 'transform 0.2s, border-color 0.2s' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'var(--accent-gold)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
                <p style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '0.25rem' }}>{value}</p>
                <p style={{ fontSize: 'clamp(0.72rem, 1.8vw, 0.85rem)', color: 'var(--text-secondary)' }}>{label}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* 한줄감사 & 감사챌린지 위젯 */}
      <HomeGratitudeCard />

      {/* Upcoming Events Widget */}
      {upcoming.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          style={{ maxWidth: '760px', margin: '0 auto 2.5rem' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
            <h3 className="serif-font" style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CalendarClock size={18} color="var(--accent-gold)" /> 다가오는 일정
            </h3>
            <Link to="/schedule" style={{ fontSize: '0.82rem', color: 'var(--accent-gold)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              전체보기 <ArrowRight size={13} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {upcoming.map(ev => {
              // 카테고리를 배열로 정규화 (문자열/배열 모두 처리)
              const cats = Array.isArray(ev.category)
                ? ev.category
                : (typeof ev.category === 'string' ? ev.category.split(',').map(s => s.trim()) : [ev.category]);

              // 카드 배경/테두리는 첫 번째 카테고리 색상 사용
              const firstColors = CATEGORY_COLORS[cats[0]] || CATEGORY_COLORS.normal;

              return (
                <div key={ev.id} onClick={() => setSelectedEvent(ev)} style={{ textDecoration: 'none', cursor: 'pointer' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.8rem',
                    padding: '0.8rem 1rem', borderRadius: '12px',
                    background: firstColors.bg, border: `1px solid ${firstColors.border}`,
                    transition: 'transform 0.15s',
                  }}
                    onMouseOver={e => e.currentTarget.style.transform = 'translateX(4px)'}
                    onMouseOut={e => e.currentTarget.style.transform = ''}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: firstColors.dot, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{ev.title}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.75rem', color: firstColors.text, marginTop: '0.2rem' }}>
                        <span>{ev.date.slice(5).replace('-', '/')}</span>
                        {ev.time && <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Clock size={10} /> {ev.time}</span>}
                        {/* 모든 카테고리 태그 표시 */}
                        {cats.map(cat => {
                          const c = CATEGORY_COLORS[cat] || CATEGORY_COLORS.normal;
                          const lbl = CATEGORY_LABELS[cat] || CATEGORY_LABELS.normal;
                          return (
                            <span key={cat} style={{ padding: '0 0.4rem', borderRadius: '6px', background: c.bg, color: c.text, fontWeight: 600, fontSize: '0.68rem', border: `1px solid ${c.border}` }}>
                              {lbl}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <ArrowRight size={14} color="var(--text-secondary)" />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* 최근 교회 활동 영상 & 사진 가로 슬라이드 */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.52 }}
        className="glass-card"
        style={{ maxWidth: '960px', margin: '0 auto 2rem', padding: '1.1rem 1.25rem' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: recentGallery.length > 0 ? '0.9rem' : 0 }}>
          {/* 1행: 전체 폭 타이틀 (모바일/태블릿/PC 모두 줄바꿈 없이 깔끔하게 표시) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
            <Camera size={18} color="#38bdf8" style={{ flexShrink: 0 }} />
            <h2 style={{
              fontSize: 'clamp(0.95rem, 3.8vw, 1.08rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              margin: 0,
              lineHeight: 1.35,
              wordBreak: 'keep-all',
            }}>
              교회 활동 영상 · 사진 앨범
            </h2>
          </div>

          {/* 2행: 좌측 슬라이드 화살표 + 우측 전체 보기 버튼 분리 배치 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {recentGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollGallery(-1)}
                    aria-label="이전 활동 보기"
                    style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.06)', border: '1px solid var(--glass-border)',
                      color: 'var(--text-secondary)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0
                    }}
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollGallery(1)}
                    aria-label="다음 활동 보기"
                    style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.06)', border: '1px solid var(--glass-border)',
                      color: 'var(--text-secondary)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0
                    }}
                  >
                    <ChevronRight size={15} />
                  </button>
                </>
              )}
              {recentGallery.length > 0 && (
                <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  최신 {recentGallery.length}개 {recentGallery.length > 1 ? '· 좌우로 넘겨보기' : ''}
                </span>
              )}
            </div>

            <Link
              to="/gallery"
              style={{
                fontSize: '0.78rem',
                color: 'var(--accent-gold)',
                background: 'rgba(212,175,55,0.12)',
                border: '1px solid rgba(212,175,55,0.32)',
                padding: '4px 11px',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontWeight: 700,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                marginLeft: 'auto',
              }}
            >
              전체 보기 <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {recentGallery.length > 0 ? (
          <div
            ref={galleryScrollRef}
            style={{
              display: 'flex',
              gap: '12px',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              paddingBottom: '4px',
            }}
          >
            {recentGallery.map(item => {
              const isVideo = item.mediaType === 'video';
              const thumb = item.thumbnailUrl || (item.videoId ? `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg` : item.photos?.[0]);
              return (
                <Link
                  key={item.id}
                  to="/gallery"
                  state={{ openItemId: item.id }}
                  style={{
                    flex: '0 0 clamp(205px, 68vw, 250px)',
                    scrollSnapAlign: 'start',
                    textDecoration: 'none',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#111' }}>
                    {thumb && (
                      <img src={thumb} alt={item.title} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                    )}
                    <span style={{
                      position: 'absolute', top: '6px', right: '6px',
                      padding: '2px 7px', borderRadius: '8px',
                      background: isVideo ? 'rgba(220,38,38,0.88)' : 'rgba(15,23,42,0.8)',
                      color: '#fff', fontSize: '0.66rem', fontWeight: 800
                    }}>
                      {isVideo ? '🎬 영상' : `📸 ${item.photos?.length || 0}장`}
                    </span>
                    {isVideo && (
                      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(220,38,38,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Play size={15} color="#fff" fill="#fff" style={{ marginLeft: '2px' }} />
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '9px 10px' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '3px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{item.category || '일반 활동'}</span>
                      <span>{item.date || ''}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <Link to="/gallery" style={{ display: 'block', marginTop: '0.6rem', fontSize: '0.82rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
            우리 교회 수련회·행사 영상과 사진을 모아보는 공간입니다. 보러가기 →
          </Link>
        )}
      </motion.div>

      {/* Quick Links - Main Features */}
      <div style={{ maxWidth: '960px', margin: '0 auto 2rem' }}>
        <h2 style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)', letterSpacing: '1px', textTransform: 'uppercase' }}>✦ 주요 기능</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 'clamp(0.6rem, 1.5vw, 0.9rem)' }}>
          {MAIN_LINKS.map(({ to, icon: Icon, title, color }, i) => (
            <motion.div key={to} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 + i * 0.06 }}>
              <Link to={to} style={{ textDecoration: 'none' }}>
                <div className="glass-card" style={{ padding: 'clamp(0.9rem, 2.5vw, 1.3rem)', textAlign: 'center',
                  transition: 'transform 0.2s, border-color 0.2s', cursor: 'pointer' }}
                  onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = color; }}
                  onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: color + '22',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.7rem' }}>
                    <Icon size={22} color={color} />
                  </div>
                  <p style={{ fontSize: 'clamp(0.82rem, 2vw, 0.95rem)', fontWeight: 700, color: 'var(--text-primary)' }}>{title}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Links - Community */}
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)', letterSpacing: '1px', textTransform: 'uppercase' }}>✦ 커뮤니티 & 탐색</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 'clamp(0.6rem, 1.5vw, 0.9rem)' }}>
          {COMMUNITY_LINKS.map(({ to, icon: Icon, title, color }, i) => (
            <motion.div key={to} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.06 }}>
              <Link to={to} style={{ textDecoration: 'none' }}>
                <div className="glass-card" style={{ padding: 'clamp(0.9rem, 2.5vw, 1.3rem)', textAlign: 'center',
                  transition: 'transform 0.2s, border-color 0.2s', cursor: 'pointer' }}
                  onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = color; }}
                  onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: color + '22',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.7rem' }}>
                    <Icon size={22} color={color} />
                  </div>
                  <p style={{ fontSize: 'clamp(0.82rem, 2vw, 0.95rem)', fontWeight: 700, color: 'var(--text-primary)' }}>{title}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>

      {/* ─── 지난 오늘의 말씀 모아보기 모달 ─── */}
      <AnimatePresence>
        {isArchiveOpen && (
          <motion.div
            key="verse-archive-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 3000,
              background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '1rem',
            }}
            onClick={() => setIsArchiveOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="glass-card"
              style={{
                width: '100%',
                maxWidth: '540px',
                maxHeight: '85vh',
                display: 'flex',
                flexDirection: 'column',
                padding: '1.25rem',
                borderRadius: '20px',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <div>
                  <h3 className="serif-font" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                    📅 지난 오늘의 말씀 모아보기
                  </h3>
                  <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                    지나간 날짜를 선택하면 그날의 말씀·해설·기도문과 영어 패턴을 다시 볼 수 있습니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsArchiveOpen(false)}
                  style={{ padding: '5px', background: 'var(--bg-secondary)', borderRadius: '50%', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex' }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* 날짜 직접 선택 + 키워드 검색 */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                <input
                  type="date"
                  value={selectedVerseYMD}
                  min={minArchiveYMD}
                  max={todayYMD}
                  onChange={(e) => {
                    if (e.target.value) {
                      selectVerseDate(e.target.value);
                      setIsArchiveOpen(false);
                    }
                  }}
                  style={{
                    padding: '7px 10px',
                    borderRadius: '10px',
                    border: '1px solid var(--glass-border)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                />
                <div style={{ position: 'relative', flex: '1 1 180px' }}>
                  <input
                    type="text"
                    value={archiveSearch}
                    onChange={(e) => setArchiveSearch(e.target.value)}
                    placeholder="장절 또는 말씀 키워드 검색 (예: 시편, 평안)"
                    style={{
                      width: '100%',
                      padding: '7px 12px',
                      borderRadius: '10px',
                      border: '1px solid var(--glass-border)',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      fontSize: '0.8rem',
                    }}
                  />
                </div>
              </div>

              {/* 기간 선택 칩 */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '0.75rem', alignItems: 'center' }}>
                {[
                  { days: 7, label: '최근 7일' },
                  { days: 30, label: '최근 30일' },
                  { days: 90, label: '최근 3개월' },
                  { days: 365, label: '전체 1년' },
                ].map((opt) => {
                  const active = archiveRangeDays === opt.days;
                  return (
                    <button
                      key={opt.days}
                      type="button"
                      onClick={() => setArchiveRangeDays(opt.days)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '999px',
                        border: active ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                        background: active ? 'rgba(212,175,55,0.18)' : 'var(--bg-secondary)',
                        color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                        fontSize: '0.73rem',
                        fontWeight: active ? 800 : 600,
                        cursor: 'pointer',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* 지난 말씀 리스트 */}
              <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '2px' }}>
                {archiveEntries.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    검색 조건에 맞는 말씀이 없습니다.
                  </div>
                ) : (
                  archiveEntries.map(({ ymd, daysAgo, dateLabel, verse }) => {
                    const isSel = ymd === selectedVerseYMD;
                    return (
                      <button
                        key={ymd}
                        type="button"
                        onClick={() => {
                          selectVerseDate(ymd);
                          setIsArchiveOpen(false);
                        }}
                        style={{
                          textAlign: 'left',
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          border: isSel ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                          background: isSel ? 'rgba(212,175,55,0.14)' : 'var(--bg-secondary)',
                          cursor: 'pointer',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                            📖 {verse.ref}
                          </span>
                          <span style={{ fontSize: '0.71rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                            {daysAgo === 0 ? `오늘 · ${dateLabel}` : daysAgo === 1 ? `어제 · ${dateLabel}` : `${daysAgo}일 전 · ${dateLabel}`}
                          </span>
                        </div>
                        <div style={{
                          fontSize: '0.83rem',
                          color: 'var(--text-primary)',
                          lineHeight: 1.45,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          wordBreak: 'keep-all',
                        }}>
                          {verse.text.replace(/^\[.*?\]\s*/, '')}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Event Detail Modal ─── */}
      <AnimatePresence>
        {selectedEvent && (() => {
          const firstCat = Array.isArray(selectedEvent.category) ? selectedEvent.category[0] : (typeof selectedEvent.category === 'string' ? selectedEvent.category.split(',')[0].trim() : selectedEvent.category);
          const colors = CATEGORY_COLORS[firstCat] || CATEGORY_COLORS.normal;
          const label = CATEGORY_LABELS[firstCat] || CATEGORY_LABELS.normal;

          return (
            <motion.div
              key="event-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed', inset: 0, zIndex: 3000,
                background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '1.5rem',
              }}
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="glass-card"
                style={{ width: '100%', maxWidth: '480px', padding: '1.8rem', maxHeight: '85vh', overflowY: 'auto' }}
                onClick={e => e.stopPropagation()}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: colors.dot, flexShrink: 0 }} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: colors.text,
                      background: colors.bg, padding: '0.2rem 0.8rem', borderRadius: '20px', border: `1px solid ${colors.border}` }}>
                      {label}
                    </span>
                  </div>
                  <button onClick={() => setSelectedEvent(null)}
                    style={{ padding: '0.3rem', background: 'var(--bg-secondary)', borderRadius: '50%',
                      border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <X size={18} />
                  </button>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', lineHeight: 1.4 }}>
                  {selectedEvent.title}
                </h3>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <CalendarClock size={16} color="var(--accent-gold)" />
                    <span>
                      {selectedEvent.date.replace(/-/g, '.')}
                      {selectedEvent.endDate && ` ~ ${selectedEvent.endDate.replace(/-/g, '.')}`}
                      {selectedEvent.time && ` · ${selectedEvent.time}`}
                    </span>
                  </div>
                  {selectedEvent.description && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      <AlignLeft size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                      <span style={{ lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{selectedEvent.description}</span>
                    </div>
                  )}
                </div>

                {/* Footer btn */}
                <Link to="/schedule" onClick={() => setSelectedEvent(null)}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                    padding: '0.75rem', borderRadius: '10px', background: 'var(--accent-gold)',
                    color: '#1a1a2e', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
                    transition: 'opacity 0.2s' }}>
                  전체 일정 보기 <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </>
  );
};

export default Home;

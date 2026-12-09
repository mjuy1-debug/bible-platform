import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import {
  addDoc,
  collection,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { ArrowRight, Flame, Heart, Lock, Send, Sparkles } from 'lucide-react';
import { db } from '../services/firebase';
import { UserContext } from '../context/UserContext';
import {
  calculateGratitudeStats,
  formatGratitudeTimestamp,
  getGratitudeOwnerToken,
  getLocalDateKey,
  loadAmenedIds,
  loadGoalDays,
  loadMaskMode,
  markAmenedId,
  resolvePublicGratitudeAuthor,
} from '../utils/gratitudeChallenge';

export default function HomeGratitudeCard() {
  const { currentUser, memberProfile, gratitudes = [], addGratitude, showToast } = useContext(UserContext);

  const [quickText, setQuickText] = useState('');
  const [sharePublicly, setSharePublicly] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [recentFeed, setRecentFeed] = useState([]);
  const [totalPublicCount, setTotalPublicCount] = useState(0);
  const [todayPublicCount, setTodayPublicCount] = useState(0);
  const [amenedIds, setAmenedIds] = useState(() => loadAmenedIds());

  const goalDays = useMemo(() => loadGoalDays(), []);
  const maskMode = useMemo(() => loadMaskMode(), []);
  const stats = useMemo(() => calculateGratitudeStats(gratitudes, goalDays), [gratitudes, goalDays]);
  const ownerToken = useMemo(() => getGratitudeOwnerToken(currentUser?.uid), [currentUser?.uid]);

  const identitySource = memberProfile?.displayName || currentUser?.displayName || currentUser?.email || '';
  const publicAuthorLabel = useMemo(
    () => resolvePublicGratitudeAuthor(maskMode, identitySource),
    [maskMode, identitySource]
  );

  useEffect(() => {
    const q = query(
      collection(db, 'prayerWall'),
      where('postType', '==', 'gratitude'),
      orderBy('createdAt', 'desc')
    );
    const fallbackQ = query(collection(db, 'prayerWall'), orderBy('createdAt', 'desc'));
    const todayKey = getLocalDateKey();

    const applyItems = (items) => {
      setTotalPublicCount(items.length);
      setTodayPublicCount(
        items.filter((item) => {
          if (item.dateKey) return item.dateKey === todayKey;
          const dt = item.createdAt?.toDate ? item.createdAt.toDate() : null;
          return dt ? getLocalDateKey(dt) === todayKey : false;
        }).length
      );
      setRecentFeed(items.slice(0, 3));
    };

    let unsubFallback = null;
    const unsub = onSnapshot(
      q,
      (snap) => {
        applyItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      () => {
        unsubFallback = onSnapshot(fallbackQ, (snap) => {
          const items = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .filter((d) => d.postType === 'gratitude');
          applyItems(items);
        });
      }
    );

    return () => {
      unsub();
      if (unsubFallback) unsubFallback();
    };
  }, []);

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    const cleanText = quickText.trim();
    if (!cleanText || submitting) return;

    setSubmitting(true);
    const nextStreak = stats.doneToday ? Math.max(1, stats.currentStreak) : stats.currentStreak + 1;

    try {
      addGratitude(
        {
          text: cleanText,
          verse: '',
          sharedAnonymously: sharePublicly,
        },
        { silent: sharePublicly }
      );

      if (sharePublicly) {
        await addDoc(collection(db, 'prayerWall'), {
          postType: 'gratitude',
          text: cleanText,
          verse: '',
          author: publicAuthorLabel,
          authorId: 'anonymous_masked',
          ownerToken,
          isAnonymous: true,
          identityHidden: true,
          streakDay: nextStreak,
          dateKey: getLocalDateKey(),
          isUrgent: false,
          prayCount: 0,
          createdAt: serverTimestamp(),
        });
        if (showToast) {
          showToast(`🌿 익명(${publicAuthorLabel})으로 오늘의 한줄감사가 올라갔습니다!`);
        }
      }

      setQuickText('');
    } catch (err) {
      console.error('홈 한줄감사 등록 오류:', err);
      if (showToast) showToast('감사 나눔 등록 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAmen = async (id) => {
    if (amenedIds.includes(id)) {
      if (showToast) showToast('이미 아멘으로 함께 감사하셨습니다 💛');
      return;
    }
    try {
      setAmenedIds(markAmenedId(id));
      await updateDoc(doc(db, 'prayerWall', id), { prayCount: increment(1) });
    } catch (err) {
      console.error('홈 아멘 오류:', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.51 }}
      className="glass-card"
      style={{
        maxWidth: '760px',
        margin: '0 auto 2.2rem',
        padding: '1.15rem 1.25rem',
        border: '1px solid rgba(74, 222, 128, 0.3)',
        background: 'linear-gradient(145deg, rgba(74, 222, 128, 0.08), rgba(212, 175, 55, 0.05))',
      }}
    >
      {/* 헤더 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
          <Sparkles size={18} color="#4ade80" style={{ flexShrink: 0 }} />
          <h3 className="serif-font" style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            오늘의 한줄감사 &amp; 감사챌린지
          </h3>
          {stats.currentStreak > 0 && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', padding: '2px 8px', borderRadius: '999px', background: 'rgba(249,115,22,0.16)', color: '#fb923c', fontSize: '0.71rem', fontWeight: 800 }}>
              <Flame size={11} /> {stats.currentStreak}일째
            </span>
          )}
        </div>

        <Link
          to="/gratitude"
          style={{ fontSize: '0.8rem', color: '#4ade80', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}
        >
          챌린지 도장판 · 전체보기 <ArrowRight size={13} />
        </Link>
      </div>

      {/* 공동체/개인 상태 바 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '0.85rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
        <span>
          {stats.doneToday
            ? `✅ 오늘 나의 감사 ${stats.todayCount}건 기록 완료 (${stats.activeStepInGoal}/${goalDays}일차)`
            : `🌱 오늘 첫 한줄감사를 남기고 ${goalDays}일 챌린지를 이어가 보세요`}
        </span>
        <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>
          오늘 교회 감사 +{todayPublicCount}건 · 누적 {totalPublicCount}건
        </span>
      </div>

      {/* 한줄 입력 폼 */}
      <form onSubmit={handleQuickSubmit} style={{ marginBottom: recentFeed.length > 0 ? '0.95rem' : 0 }}>
        <div style={{ display: 'flex', gap: '7px', alignItems: 'stretch' }}>
          <input
            type="text"
            maxLength={200}
            placeholder="오늘 감사한 한 가지를 적어주세요..."
            value={quickText}
            onChange={(e) => setQuickText(e.target.value)}
            style={{
              flex: 1,
              minWidth: 0,
              padding: '0.62rem 0.85rem',
              borderRadius: '11px',
              border: '1px solid var(--glass-border)',
              background: 'rgba(0,0,0,0.2)',
              color: 'var(--text-primary)',
              fontSize: '16px',
            }}
          />
          <button
            type="submit"
            disabled={!quickText.trim() || submitting}
            style={{
              padding: '0 14px',
              borderRadius: '11px',
              border: 'none',
              background: quickText.trim() ? '#4ade80' : 'rgba(255,255,255,0.12)',
              color: quickText.trim() ? '#052e16' : 'var(--text-secondary)',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: quickText.trim() && !submitting ? 'pointer' : 'not-allowed',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            <Send size={14} /> 올리기
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginTop: '7px', fontSize: '0.73rem' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={sharePublicly}
              onChange={(e) => setSharePublicly(e.target.checked)}
            />
            <span>익명으로 우리 교회 감사 담벼락에 함께 나누기</span>
          </label>
          <span style={{ color: '#4ade80', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Lock size={11} />
            {sharePublicly ? `표시: ${publicAuthorLabel} (이름·ID 비공개)` : '나만 보기 (비공개 저장)'}
          </span>
        </div>
      </form>

      {/* 최근 익명 감사 피드 미리보기 */}
      {recentFeed.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '0.75rem', borderTop: '1px dashed rgba(255,255,255,0.12)' }}>
          {recentFeed.map((item) => {
            const amened = amenedIds.includes(item.id);
            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '2px', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>🕊️ {item.author || '익명의 성도'}</span>
                    {Number(item.streakDay) > 0 && (
                      <span style={{ color: '#fb923c', fontWeight: 700 }}>🔥 {item.streakDay}일째</span>
                    )}
                    <span>· {formatGratitudeTimestamp(item)}</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.45, wordBreak: 'keep-all' }}>
                    {item.text}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAmen(item.id)}
                  style={{
                    flexShrink: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 9px',
                    borderRadius: '14px',
                    border: amened ? '1px solid rgba(250, 204, 21, 0.45)' : '1px solid var(--glass-border)',
                    background: amened ? 'rgba(250, 204, 21, 0.14)' : 'transparent',
                    color: amened ? '#facc15' : 'var(--text-secondary)',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Heart size={12} fill={amened ? '#facc15' : 'none'} />
                  {item.prayCount || 0}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}

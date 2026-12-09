import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  Check,
  Flame,
  Heart,
  Lock,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import { db } from '../services/firebase';
import { UserContext } from '../context/UserContext';
import {
  GRATITUDE_CHALLENGE_GOALS,
  GRATITUDE_QUICK_PROMPTS,
  GRATITUDE_VERSES,
  calculateGratitudeStats,
  formatGratitudeTimestamp,
  getGratitudeOwnerToken,
  getLocalDateKey,
  loadAmenedIds,
  loadGoalDays,
  loadMaskMode,
  markAmenedId,
  resolvePublicGratitudeAuthor,
  saveGoalDays,
  saveMaskMode,
} from '../utils/gratitudeChallenge';

const CHALLENGE_MILESTONES = [50, 100, 300, 500, 1000, 2000, 5000];

export default function GratitudeChallenge() {
  const {
    currentUser,
    memberProfile,
    isAdmin,
    gratitudes = [],
    addGratitude,
    deleteGratitude,
    showToast,
  } = useContext(UserContext);

  const [goalDays, setGoalDays] = useState(() => loadGoalDays());
  const [maskMode, setMaskMode] = useState(() => loadMaskMode());
  const [sharePublicly, setSharePublicly] = useState(true);
  const [text, setText] = useState('');
  const [verse, setVerse] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [feedItems, setFeedItems] = useState([]);
  const [feedFilter, setFeedFilter] = useState('all'); // 'all' | 'today' | 'mine' | 'personal'
  const [amenedIds, setAmenedIds] = useState(() => loadAmenedIds());

  const ownerToken = useMemo(() => getGratitudeOwnerToken(currentUser?.uid), [currentUser?.uid]);
  const stats = useMemo(() => calculateGratitudeStats(gratitudes, goalDays), [gratitudes, goalDays]);
  const todayKey = stats.todayKey;

  const myIdentitySource = memberProfile?.displayName || currentUser?.displayName || currentUser?.email || '';
  const previewPublicAuthor = useMemo(
    () => resolvePublicGratitudeAuthor(maskMode, myIdentitySource),
    [maskMode, myIdentitySource]
  );

  useEffect(() => {
    const q = query(
      collection(db, 'prayerWall'),
      where('postType', '==', 'gratitude'),
      orderBy('createdAt', 'desc')
    );
    const fallbackQ = query(collection(db, 'prayerWall'), orderBy('createdAt', 'desc'));

    let unsubFallback = null;
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setFeedItems(items);
      },
      () => {
        // 복합 인덱스가 아직 없는 경우 전체 구독 후 클라이언트 필터로 안전 폴백
        unsubFallback = onSnapshot(fallbackQ, (snap) => {
          const items = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .filter((d) => d.postType === 'gratitude');
          setFeedItems(items);
        });
      }
    );

    return () => {
      unsub();
      if (unsubFallback) unsubFallback();
    };
  }, []);

  const handleSelectGoal = (days) => {
    setGoalDays(days);
    saveGoalDays(days);
  };

  const handleSelectMaskMode = (mode) => {
    setMaskMode(mode);
    saveMaskMode(mode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanText = text.trim();
    if (!cleanText || submitting) return;

    setSubmitting(true);
    const cleanVerse = verse.trim();
    const nextStreak = stats.doneToday ? Math.max(1, stats.currentStreak) : stats.currentStreak + 1;

    try {
      // 1) 개인 챌린지 기록 저장 (도장판 & 연속 일수 계산용)
      addGratitude(
        {
          text: cleanText,
          verse: cleanVerse,
          sharedAnonymously: sharePublicly,
        },
        { silent: sharePublicly }
      );

      // 2) 익명 감사챌린지 공동 담벼락 공유 (이름·이메일·UID 절대 저장 안 함)
      if (sharePublicly) {
        await addDoc(collection(db, 'prayerWall'), {
          postType: 'gratitude',
          text: cleanText,
          verse: cleanVerse,
          author: previewPublicAuthor,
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
          showToast(`🌿 익명(${previewPublicAuthor})으로 한줄감사가 나뉘어졌습니다!`);
        }
      }

      setText('');
      setVerse('');
    } catch (err) {
      console.error('한줄감사 등록 오류:', err);
      if (showToast) showToast('감사 나눔 등록 중 잠시 오류가 발생했습니다.');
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
      console.error('아멘 오류:', err);
    }
  };

  const handleDeletePublic = async (item) => {
    if (!window.confirm('감사 챌린지 담벼락에서 이 글을 삭제하시겠습니까?')) return;
    try {
      await deleteDoc(doc(db, 'prayerWall', item.id));
      if (showToast) showToast('익명 감사 나눔이 삭제되었습니다.');
    } catch {
      if (showToast) showToast('삭제할 수 없습니다.');
    }
  };

  const todayPublicCount = useMemo(
    () =>
      feedItems.filter((item) => {
        if (item.dateKey) return item.dateKey === todayKey;
        const dt = item.createdAt?.toDate ? item.createdAt.toDate() : null;
        return dt ? getLocalDateKey(dt) === todayKey : false;
      }).length,
    [feedItems, todayKey]
  );

  const churchMilestoneTarget = useMemo(() => {
    const count = feedItems.length;
    return CHALLENGE_MILESTONES.find((m) => count < m) || Math.ceil((count + 100) / 500) * 500;
  }, [feedItems.length]);

  const churchProgressPct = Math.min(100, Math.round((feedItems.length / churchMilestoneTarget) * 100));

  const filteredPublicFeed = useMemo(() => {
    if (feedFilter === 'today') {
      return feedItems.filter((item) => {
        if (item.dateKey) return item.dateKey === todayKey;
        const dt = item.createdAt?.toDate ? item.createdAt.toDate() : null;
        return dt ? getLocalDateKey(dt) === todayKey : false;
      });
    }
    if (feedFilter === 'mine') {
      return feedItems.filter((item) => item.ownerToken === ownerToken);
    }
    return feedItems;
  }, [feedItems, feedFilter, todayKey, ownerToken]);

  const activeGoalMeta = GRATITUDE_CHALLENGE_GOALS.find((g) => g.days === goalDays) || GRATITUDE_CHALLENGE_GOALS[1];

  return (
    <div style={{ paddingBottom: '4rem', maxWidth: '820px', margin: '0 auto' }}>
      {/* ─── 상단 헤더 ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1.25rem' }}>
        <div style={{ flex: '1 1 240px', minWidth: 0 }}>
          <h1 style={{ fontSize: 'clamp(1.25rem, 4.8vw, 1.7rem)', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
            <Sparkles size={22} color="#4ade80" style={{ flexShrink: 0 }} />
            한줄감사 &amp; 감사챌린지
          </h1>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '6px 0 0', lineHeight: 1.55, wordBreak: 'keep-all' }}>
            작성자의 이름과 아이디는 가린 채 순수한 감사만 나누며, 매일 감사 습관을 세워가는 공동체 챌린지입니다.
          </p>
        </div>
        <Link
          to="/prayer"
          style={{
            padding: '7px 14px',
            borderRadius: '20px',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            color: 'var(--text-primary)',
            fontSize: '0.8rem',
            fontWeight: 700,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          🙏 내 기도·감사 노트
        </Link>
      </div>

      {/* ─── 공동체 챌린지 실시간 목표 게이지 ─── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          padding: '1.1rem 1.25rem',
          marginBottom: '1rem',
          border: '1px solid rgba(74, 222, 128, 0.35)',
          background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.10), rgba(212, 175, 55, 0.08))',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.92rem', color: '#4ade80' }}>
            <Users size={16} />
            <span>우리 교회 함께 모은 감사</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
            <span style={{ padding: '2px 9px', borderRadius: '12px', background: 'rgba(74,222,128,0.18)', color: '#4ade80', fontWeight: 700 }}>
              오늘 +{todayPublicCount}건
            </span>
            <span style={{ fontWeight: 800, color: 'var(--accent-gold)' }}>
              {feedItems.length} / {churchMilestoneTarget}건
            </span>
          </div>
        </div>
        <div style={{ width: '100%', height: '9px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
          <div
            style={{
              width: `${churchProgressPct}%`,
              height: '100%',
              borderRadius: '999px',
              background: 'linear-gradient(90deg, #4ade80, #d4af37)',
              transition: 'width 0.4s ease',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
          <span>목표 {churchMilestoneTarget}건 달성률 {churchProgressPct}%</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <ShieldCheck size={12} color="#4ade80" /> 익명 보호 적용 중
          </span>
        </div>
      </motion.div>

      {/* ─── 나의 감사 챌린지 도장판 ─── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass-card"
        style={{ padding: '1.15rem 1.25rem', marginBottom: '1.15rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Flame size={19} color={stats.currentStreak > 0 ? '#f97316' : 'var(--text-secondary)'} />
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                나의 {activeGoalMeta.emoji} {activeGoalMeta.label}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{stats.badge}</div>
            </div>
          </div>

          {/* 7일 / 21일 / 40일 목표 전환 */}
          <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.2)', padding: '3px', borderRadius: '999px', border: '1px solid var(--glass-border)' }}>
            {GRATITUDE_CHALLENGE_GOALS.map((g) => (
              <button
                key={g.days}
                type="button"
                onClick={() => handleSelectGoal(g.days)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  background: goalDays === g.days ? '#4ade80' : 'transparent',
                  color: goalDays === g.days ? '#052e16' : 'var(--text-secondary)',
                }}
              >
                {g.days}일
              </button>
            ))}
          </div>
        </div>

        {/* 요약 수치 3칸 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '8px 6px', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>연속 도전</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f97316' }}>{stats.currentStreak}일</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '8px 6px', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>오늘 상태</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: stats.doneToday ? '#4ade80' : 'var(--accent-gold)' }}>
              {stats.doneToday ? '완료 ✓' : '대기중'}
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '8px 6px', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>누적 감사</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>{stats.totalCount}건</div>
          </div>
        </div>

        {/* 스탬프 도장판 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: goalDays === 7 ? 'repeat(7, 1fr)' : 'repeat(auto-fill, minmax(34px, 1fr))',
            gap: '6px',
          }}
        >
          {Array.from({ length: goalDays }, (_, idx) => {
            const dayNum = idx + 1;
            const stamped = dayNum <= stats.activeStepInGoal;
            const isNextTarget = !stats.doneToday && dayNum === stats.activeStepInGoal + 1;
            return (
              <div
                key={dayNum}
                title={`${dayNum}일차`}
                style={{
                  height: '34px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  border: stamped
                    ? '1px solid #4ade80'
                    : isNextTarget
                    ? '1px dashed var(--accent-gold)'
                    : '1px solid var(--glass-border)',
                  background: stamped
                    ? 'rgba(74, 222, 128, 0.22)'
                    : isNextTarget
                    ? 'rgba(212, 175, 55, 0.12)'
                    : 'rgba(255,255,255,0.02)',
                  color: stamped ? '#4ade80' : isNextTarget ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                {stamped ? <Check size={14} strokeWidth={3} /> : dayNum}
              </div>
            );
          })}
        </div>

        {stats.completedCycles > 0 && (
          <div style={{ marginTop: '10px', padding: '7px 10px', borderRadius: '10px', background: 'rgba(212,175,55,0.14)', border: '1px solid rgba(212,175,55,0.35)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Trophy size={15} />
            축하합니다! {goalDays}일 감사챌린지를 {stats.completedCycles}회 완주하셨습니다!
          </div>
        )}
      </motion.div>

      {/* ─── 한줄감사 작성 폼 ─── */}
      <form
        onSubmit={handleSubmit}
        className="glass-card"
        style={{
          padding: '1.15rem 1.25rem',
          marginBottom: '1.35rem',
          border: '1px solid rgba(74, 222, 128, 0.28)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
          <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            ✍️ 오늘의 한줄감사 남기기
          </span>
          <span style={{ fontSize: '0.74rem', color: '#4ade80', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Lock size={12} /> 이름·아이디 비공개 보장
          </span>
        </div>

        {/* 추천 한줄 칩 */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '6px' }}>
          {GRATITUDE_QUICK_PROMPTS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setText(item.text);
                setVerse(item.verse);
              }}
              style={{
                flexShrink: 0,
                padding: '4px 10px',
                borderRadius: '16px',
                border: '1px solid var(--glass-border)',
                background: 'rgba(255,255,255,0.04)',
                color: 'var(--text-secondary)',
                fontSize: '0.74rem',
                cursor: 'pointer',
              }}
            >
              ✨ {item.text.slice(0, 18)}…
            </button>
          ))}
        </div>

        <textarea
          rows={2}
          maxLength={220}
          placeholder="오늘 하나님께 감사한 한 가지를 짧게 적어보세요 (예: 오늘 하루 무사히 마칠 수 있어 감사합니다)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '0.78rem',
            borderRadius: '10px',
            border: '1px solid var(--glass-border)',
            background: 'rgba(0,0,0,0.2)',
            color: 'var(--text-primary)',
            fontSize: '16px',
            resize: 'vertical',
            fontFamily: 'inherit',
            marginBottom: '8px',
          }}
        />

        {/* 말씀 선택 + 직접 입력 */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="함께 붙든 말씀 (선택 · 예: 살전 5:18)"
            value={verse}
            onChange={(e) => setVerse(e.target.value)}
            style={{
              flex: '1 1 180px',
              padding: '0.55rem 0.75rem',
              borderRadius: '9px',
              border: '1px solid var(--glass-border)',
              background: 'rgba(0,0,0,0.2)',
              color: 'var(--text-primary)',
              fontSize: '16px',
            }}
          />
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {GRATITUDE_VERSES.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVerse(v)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '8px',
                  border: verse === v ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                  background: verse === v ? 'rgba(212,175,55,0.18)' : 'transparent',
                  color: verse === v ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* 익명 공개 / 이름 가림 설정 */}
        <div
          style={{
            padding: '9px 11px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--glass-border)',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              <input
                type="checkbox"
                checked={sharePublicly}
                onChange={(e) => setSharePublicly(e.target.checked)}
              />
              <span>우리 교회 감사챌린지 담벼락에 함께 나누기</span>
            </label>
            <span style={{ fontSize: '0.73rem', color: sharePublicly ? '#4ade80' : 'var(--text-secondary)', fontWeight: 700 }}>
              {sharePublicly ? `표시 이름: ${previewPublicAuthor}` : '🔒 나만 보기 (개인 일기만 저장)'}
            </span>
          </div>

          {sharePublicly && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
              {[
                { id: 'anon', label: '완전 익명 (익명의 성도)' },
                { id: 'alias', label: '따뜻한 별칭' },
                { id: 'masked', label: '이름* 가림' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectMaskMode(opt.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '14px',
                    border: maskMode === opt.id ? '1px solid #4ade80' : '1px solid var(--glass-border)',
                    background: maskMode === opt.id ? 'rgba(74, 222, 128, 0.16)' : 'transparent',
                    color: maskMode === opt.id ? '#4ade80' : 'var(--text-secondary)',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            disabled={!text.trim() || submitting}
            style={{
              padding: '0.7rem 1.35rem',
              borderRadius: '12px',
              border: 'none',
              background: text.trim() ? '#4ade80' : 'rgba(255,255,255,0.12)',
              color: text.trim() ? '#052e16' : 'var(--text-secondary)',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: text.trim() && !submitting ? 'pointer' : 'not-allowed',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Plus size={17} />
            {submitting ? '올리는 중...' : sharePublicly ? '익명으로 감사 챌린지 올리기' : '내 감사 일기에 저장'}
          </button>
        </div>
      </form>

      {/* ─── 피드 필터 탭 ─── */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '14px', overflowX: 'auto', paddingBottom: '2px' }}>
        {[
          { id: 'all', label: `전체 감사 나눔 (${feedItems.length})` },
          { id: 'today', label: `오늘의 감사 (${todayPublicCount})` },
          { id: 'mine', label: '내가 올린 나눔' },
          { id: 'personal', label: `내 개인 감사 일기 (${gratitudes.length})` },
        ].map((tab) => {
          const active = feedFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFeedFilter(tab.id)}
              style={{
                padding: '6px 13px',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.78rem',
                whiteSpace: 'nowrap',
                border: `1px solid ${active ? '#4ade80' : 'var(--glass-border)'}`,
                background: active ? 'rgba(74, 222, 128, 0.2)' : 'var(--glass-bg)',
                color: active ? '#4ade80' : 'var(--text-secondary)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ─── 피드 목록 ─── */}
      {feedFilter === 'personal' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {gratitudes.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              아직 기록된 개인 감사 일기가 없습니다. 위에서 오늘 첫 한줄감사를 적어보세요!
            </div>
          ) : (
            gratitudes.map((item) => (
              <div
                key={item.id}
                className="glass-card"
                style={{ padding: '1rem 1.15rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 6px', fontSize: '0.95rem', lineHeight: 1.55, color: 'var(--text-primary)', wordBreak: 'keep-all' }}>
                    {item.text}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    <span>{(item.dateKey || '').replace(/-/g, '.')}</span>
                    {item.verse && <span style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>📖 {item.verse}</span>}
                    {item.sharedAnonymously && <span style={{ color: '#4ade80' }}>· 익명 챌린지 나눔 완료</span>}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('이 개인 감사 기록을 삭제하시겠습니까?')) {
                      deleteGratitude(item.id);
                    }
                  }}
                  style={{ background: 'rgba(239,68,68,0.12)', border: 'none', borderRadius: '50%', padding: '6px', color: '#ef4444', cursor: 'pointer', display: 'flex' }}
                  title="삭제"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <AnimatePresence>
            {filteredPublicFeed.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card"
                style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}
              >
                {feedFilter === 'today'
                  ? '오늘 첫 번째 익명 감사의 주인공이 되어보세요!'
                  : feedFilter === 'mine'
                  ? '내가 익명으로 나눈 감사가 아직 없습니다.'
                  : '첫 번째 한줄감사를 올려 서로에게 은혜의 도전을 전해보세요!'}
              </motion.div>
            ) : (
              filteredPublicFeed.map((item) => {
                const isMine = item.ownerToken && item.ownerToken === ownerToken;
                const canDelete = isMine || isAdmin;
                const amened = amenedIds.includes(item.id);
                const displayName = item.author || '익명의 성도';

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card"
                    style={{
                      padding: '1rem 1.15rem',
                      border: isMine ? '1px solid rgba(74, 222, 128, 0.35)' : '1px solid var(--glass-border)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '7px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 800, fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                          🕊️ {displayName}
                        </span>
                        <span style={{ fontSize: '0.67rem', padding: '1px 7px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)', border: '1px solid var(--glass-border)' }}>
                          🔒 비공개
                        </span>
                        {Number(item.streakDay) > 0 && (
                          <span style={{ fontSize: '0.69rem', padding: '1px 7px', borderRadius: '10px', background: 'rgba(249, 115, 22, 0.16)', color: '#fb923c', fontWeight: 800 }}>
                            🔥 {item.streakDay}일째 도전중
                          </span>
                        )}
                        {isMine && (
                          <span style={{ fontSize: '0.68rem', padding: '1px 6px', borderRadius: '8px', background: 'rgba(74,222,128,0.16)', color: '#4ade80', fontWeight: 700 }}>
                            내 글
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                          {formatGratitudeTimestamp(item)}
                        </span>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDeletePublic(item)}
                            title="삭제"
                            style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px', display: 'flex' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>

                    <p style={{ margin: '0 0 8px', fontSize: '0.96rem', lineHeight: 1.6, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', wordBreak: 'keep-all' }}>
                      {item.text}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                      {item.verse ? (
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', background: 'rgba(212,175,55,0.12)', padding: '2px 9px', borderRadius: '8px' }}>
                          📖 {item.verse}
                        </span>
                      ) : (
                        <span />
                      )}

                      <button
                        type="button"
                        onClick={() => handleAmen(item.id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '5px 12px',
                          borderRadius: '18px',
                          border: amened ? '1px solid rgba(250, 204, 21, 0.5)' : '1px solid var(--glass-border)',
                          background: amened ? 'rgba(250, 204, 21, 0.16)' : 'rgba(255,255,255,0.05)',
                          color: amened ? '#facc15' : 'var(--text-secondary)',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        <Heart size={13} fill={amened ? '#facc15' : 'none'} />
                        아멘 · 나도 감사 ({item.prayCount || 0})
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

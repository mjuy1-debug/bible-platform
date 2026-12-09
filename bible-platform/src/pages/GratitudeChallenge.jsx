import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Flag,
  Flame,
  Heart,
  Lock,
  MoreVertical,
  Share2,
  Sparkles,
  Trash2,
  Trophy,
  Unlock,
} from 'lucide-react';
import { UserContext } from '../context/UserContext';
import GratitudeScoreboardTicker from '../components/GratitudeScoreboardTicker';
import {
  GRATITUDE_BANNER_VERSES,
  GRATITUDE_CHALLENGE_GOALS,
  GRATITUDE_QUICK_PROMPTS,
  GRATITUDE_TAGS,
  GRATITUDE_VERSES,
  buildYearMonthlyStampData,
  calculateGratitudeStats,
  formatRelativeTimeAgo,
  getGratitudeOwnerToken,
  getLocalDateKey,
  getMonthCalendarCells,
  loadAmenedIds,
  loadGoalDays,
  loadMaskMode,
  loadReportedIds,
  resolvePublicGratitudeAuthor,
  saveGoalDays,
  saveMaskMode,
} from '../utils/gratitudeChallenge';
import {
  deletePublicGratitudeDoc,
  publishPublicGratitude,
  reportPublicGratitude,
  sendGratitudeAmen,
  subscribeChurchGratitudeBoard,
} from '../utils/gratitudeSync';

export default function GratitudeChallenge() {
  const {
    currentUser,
    memberProfile,
    isAdmin,
    gratitudes = [],
    addGratitude,
    updateGratitude,
    deleteGratitude,
    showToast,
  } = useContext(UserContext);

  const [mainTab, setMainTab] = useState('note'); // 'note' (한줄감사) | 'challenge' (감사챌린지)
  const [goalDays, setGoalDays] = useState(() => loadGoalDays());
  const [selectedYearMonth, setSelectedYearMonth] = useState(() => new Date().getMonth() + 1);
  const [challengeViewMode, setChallengeViewMode] = useState('streak'); // 'streak' | '100'
  const [maskMode, setMaskMode] = useState(() => loadMaskMode());
  const [sharePublicly, setSharePublicly] = useState(true);

  const [text, setText] = useState('');
  const [verse, setVerse] = useState('');
  const [selectedTag, setSelectedTag] = useState('#일상');
  const [submitting, setSubmitting] = useState(false);

  const [noteTagFilter, setNoteTagFilter] = useState('전체');
  const [publicFeedFilter, setPublicFeedFilter] = useState('all'); // 'all' | 'today' | 'mine'
  const [openMenuId, setOpenMenuId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const [boardData, setBoardData] = useState({
    publicGratitudes: [],
    milestones: [],
    totalPublicCount: 0,
    participantCount: 0,
  });
  const [amenedIds, setAmenedIds] = useState(() => loadAmenedIds());
  const [reportedIds, setReportedIds] = useState(() => loadReportedIds());

  const ownerToken = useMemo(() => getGratitudeOwnerToken(currentUser?.uid), [currentUser?.uid]);
  const stats = useMemo(() => calculateGratitudeStats(gratitudes, goalDays), [gratitudes, goalDays]);
  const yearStampData = useMemo(
    () => buildYearMonthlyStampData(stats.uniqueDatesSet),
    [stats.uniqueDatesSet]
  );
  const monthCalendarCells = useMemo(
    () => getMonthCalendarCells(yearStampData.year, selectedYearMonth, stats.uniqueDatesSet),
    [yearStampData.year, selectedYearMonth, stats.uniqueDatesSet]
  );
  const todayKey = stats.todayKey;
  const nextPersonalNth = gratitudes.length + 1;

  // 오늘의 말씀 배너 (날짜 기준 순환)
  const bannerVerse = useMemo(() => {
    const dayIndex = Math.floor(Date.now() / 86400000) % GRATITUDE_BANNER_VERSES.length;
    return GRATITUDE_BANNER_VERSES[dayIndex];
  }, []);

  const previewPublicAuthor = useMemo(
    () =>
      resolvePublicGratitudeAuthor(maskMode, {
        email: currentUser?.email || '',
        displayName: memberProfile?.displayName || currentUser?.displayName || '',
        ownerToken,
      }),
    [maskMode, currentUser, memberProfile, ownerToken]
  );

  useEffect(() => {
    const unsub = subscribeChurchGratitudeBoard(setBoardData, (err) => {
      console.error('감사 챌린지 보드 구독 오류:', err);
    });
    return () => unsub();
  }, []);

  // 개인 감사에 1번째, 2번째 순번 부여 (오래된 글이 1번째, 최신 글이 N번째)
  const numberedPersonalGratitudes = useMemo(() => {
    const total = gratitudes.length;
    return gratitudes.map((item, idx) => ({
      ...item,
      personalNth: total - idx,
    }));
  }, [gratitudes]);

  const filteredPersonalNotes = useMemo(() => {
    if (noteTagFilter === '전체') return numberedPersonalGratitudes;
    return numberedPersonalGratitudes.filter((item) => item.tag === noteTagFilter);
  }, [numberedPersonalGratitudes, noteTagFilter]);

  const visiblePublicGratitudes = useMemo(() => {
    return boardData.publicGratitudes.filter((item) => {
      if (reportedIds.includes(item.id)) return false;
      if (Number(item.reportCount) >= 5 && item.ownerToken !== ownerToken && !isAdmin) return false;
      if (publicFeedFilter === 'today') {
        const key = item.dateKey || (item.createdAt?.toDate ? getLocalDateKey(item.createdAt.toDate()) : '');
        return key === todayKey;
      }
      if (publicFeedFilter === 'mine') {
        return item.ownerToken === ownerToken;
      }
      return true;
    });
  }, [boardData.publicGratitudes, reportedIds, publicFeedFilter, todayKey, ownerToken, isAdmin]);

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
    const nextStreak = stats.doneToday ? Math.max(1, stats.currentStreak) : stats.currentStreak + 1;
    const nextTotal = gratitudes.length + 1;

    try {
      const createdEntry = addGratitude(
        {
          text: cleanText,
          verse: verse.trim(),
          tag: selectedTag,
          sharedAnonymously: sharePublicly,
          publicDocId: null,
        },
        { silent: sharePublicly }
      );

      if (sharePublicly) {
        const { publicDocId, maskedAuthor, achievedMilestone } = await publishPublicGratitude({
          text: cleanText,
          verse: verse.trim(),
          tag: selectedTag,
          streakDay: nextStreak,
          personalTotal: nextTotal,
          dateKey: getLocalDateKey(),
          currentUser,
          memberProfile,
          maskMode,
          existingMilestones: boardData.milestones,
        });
        if (createdEntry?.id && publicDocId) {
          updateGratitude(createdEntry.id, { publicDocId, sharedAnonymously: true });
        }
        if (showToast) {
          if (achievedMilestone) {
            showToast(`🏆 축하합니다! ${achievedMilestone}감사 성공으로 명예의 전당에 올랐습니다!`);
          } else {
            showToast(`🌿 ${nextTotal}번째 감사가 ${maskedAuthor} 이름으로 공개되었습니다!`);
          }
        }
      }

      setText('');
      setVerse('');
    } catch (err) {
      console.error('한줄감사 등록 오류:', err);
      if (showToast) showToast('감사 등록 중 잠시 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  // 개인 카드에서 원터치 공개 ↔ 비공개 전환
  const handleToggleCardVisibility = async (item) => {
    if (togglingId) return;
    setTogglingId(item.id);
    try {
      if (item.sharedAnonymously) {
        if (item.publicDocId) {
          try {
            await deletePublicGratitudeDoc(item.publicDocId);
          } catch {
            // 이미 삭제된 경우 무시
          }
        }
        updateGratitude(item.id, { sharedAnonymously: false, publicDocId: null });
        if (showToast) showToast('🔒 나만 보기(비공개)로 전환되었습니다.');
      } else {
        const { publicDocId, maskedAuthor } = await publishPublicGratitude({
          text: item.text,
          verse: item.verse || '',
          tag: item.tag || '',
          streakDay: Math.max(1, stats.currentStreak),
          personalTotal: item.personalNth || gratitudes.length,
          dateKey: item.dateKey || getLocalDateKey(),
          currentUser,
          memberProfile,
          maskMode,
          existingMilestones: boardData.milestones,
        });
        updateGratitude(item.id, { sharedAnonymously: true, publicDocId });
        if (showToast) showToast(`🔓 ${maskedAuthor} 이름으로 감사챌린지에 공개되었습니다!`);
      }
    } catch (err) {
      console.error('공개/비공개 전환 오류:', err);
      if (showToast) showToast('상태 전환 중 오류가 발생했습니다.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleDeletePersonal = async (item) => {
    setOpenMenuId(null);
    if (!window.confirm('이 한줄감사 기록을 삭제하시겠습니까?')) return;
    if (item.publicDocId) {
      try {
        await deletePublicGratitudeDoc(item.publicDocId);
      } catch {
        // ignore
      }
    }
    deleteGratitude(item.id);
  };

  const handleAmen = async (id) => {
    try {
      const { alreadyAmened, nextAmenedIds } = await sendGratitudeAmen(id, amenedIds);
      if (alreadyAmened) {
        if (showToast) showToast('이미 아멘으로 함께 감사하셨습니다 💛');
        return;
      }
      setAmenedIds(nextAmenedIds);
    } catch (err) {
      console.error('아멘 오류:', err);
    }
  };

  const handleDeletePublic = async (item) => {
    setOpenMenuId(null);
    if (!window.confirm('공개 감사 피드에서 이 글을 삭제하시겠습니까?')) return;
    try {
      await deletePublicGratitudeDoc(item.id);
      const linkedLocal = gratitudes.find((g) => g.publicDocId === item.id);
      if (linkedLocal) {
        updateGratitude(linkedLocal.id, { sharedAnonymously: false, publicDocId: null });
      }
      if (showToast) showToast('삭제되었습니다.');
    } catch {
      if (showToast) showToast('삭제할 수 없습니다.');
    }
  };

  const handleReportPublic = async (item) => {
    setOpenMenuId(null);
    if (!window.confirm('이 글을 부적절한 글로 신고하고 내 화면에서 숨기시겠습니까?')) return;
    const nextReported = await reportPublicGratitude(item.id);
    setReportedIds(nextReported);
    if (showToast) showToast('신고가 접수되어 목록에서 숨겨졌습니다.');
  };

  const handleShareChallenge = async () => {
    const shareText = `🌿 BethelChurch #100감사챌린지\n현재 ${stats.totalCount}번째 감사 (${stats.currentStreak}일 연속 도전중!)\n우리 교회 누적 ${boardData.totalPublicCount}번째 감사와 함께 해요 💛`;
    const shareUrl = `${window.location.origin}${window.location.pathname}#/gratitude`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'BethelChurch 감사챌린지', text: shareText, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        if (showToast) showToast('📋 감사챌린지 공유 문구가 복사되었습니다! 카카오톡 등에 붙여넣어 보세요.');
      }
    } catch {
      // 사용자가 공유 취소
    }
  };

  const activeGoalMeta = GRATITUDE_CHALLENGE_GOALS.find((g) => g.days === goalDays) || GRATITUDE_CHALLENGE_GOALS[1];
  const hundredMilestones = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <div style={{ paddingBottom: '4.5rem', maxWidth: '820px', margin: '0 auto' }}>
      {/* ─── 상단 갓피플 스타일 2단 헤더 탭 ─── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          borderBottom: '1px solid var(--glass-border)',
          marginBottom: '1rem',
          paddingBottom: '2px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: '4px' }}>
          {[
            { id: 'note', label: `한줄감사 (${gratitudes.length})` },
            { id: 'challenge', label: `감사챌린지 (${boardData.totalPublicCount})` },
          ].map((tab) => {
            const active = mainTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMainTab(tab.id)}
                style={{
                  padding: '10px 16px',
                  border: 'none',
                  borderBottom: active ? '3px solid #4ade80' : '3px solid transparent',
                  background: 'transparent',
                  color: active ? '#4ade80' : 'var(--text-secondary)',
                  fontSize: '1rem',
                  fontWeight: active ? 800 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          to="/prayer"
          style={{
            padding: '5px 12px',
            borderRadius: '18px',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            color: 'var(--text-secondary)',
            fontSize: '0.76rem',
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          🙏 기도 노트
        </Link>
      </div>

      {/* ══════════════════════════════════════════════════ */}
      {/* 탭 1: 한줄감사 (개인 노트 + 원터치 공개/비공개 + 넘버링) */}
      {/* ══════════════════════════════════════════════════ */}
      {mainTab === 'note' && (
        <div>
          {/* 상단 말씀 배너 */}
          <div
            className="glass-card"
            style={{
              padding: '1.35rem 1.25rem',
              marginBottom: '0.9rem',
              textAlign: 'center',
              background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.12), rgba(74, 222, 128, 0.08))',
              border: '1px solid rgba(168, 85, 247, 0.25)',
            }}
          >
            <p className="serif-font" style={{ margin: '0 0 8px', fontSize: 'clamp(0.95rem, 3.2vw, 1.12rem)', lineHeight: 1.75, color: 'var(--text-primary)', fontWeight: 700, wordBreak: 'keep-all' }}>
              {bannerVerse.text}
            </p>
            <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
              {bannerVerse.ref}
            </div>
          </div>

          {/* 실시간 미니 전광판 */}
          <GratitudeScoreboardTicker
            compact
            publicGratitudes={boardData.publicGratitudes}
            milestones={boardData.milestones}
            totalPublicCount={boardData.totalPublicCount}
            participantCount={boardData.participantCount}
          />

          {/* 한줄감사 입력 카드 (N번째 감사 라벨) */}
          <form
            onSubmit={handleSubmit}
            className="glass-card"
            style={{
              padding: '1rem 1.1rem',
              marginBottom: '1rem',
              border: '1px solid rgba(74, 222, 128, 0.3)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: '10px',
                  background: 'rgba(168, 85, 247, 0.18)',
                  color: '#c084fc',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                }}
              >
                {nextPersonalNth}번째 감사
              </span>
              <span style={{ fontSize: '0.73rem', color: sharePublicly ? '#4ade80' : 'var(--text-secondary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {sharePublicly ? <Unlock size={12} /> : <Lock size={12} />}
                {sharePublicly ? `공개 표시: ${previewPublicAuthor} (아이디 가림)` : '나만 보기 (비공개)'}
              </span>
            </div>

            {/* 추천 감사 문구 칩 */}
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '8px' }}>
              {GRATITUDE_QUICK_PROMPTS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setText(item.text);
                    setVerse(item.verse);
                    setSelectedTag(item.tag);
                  }}
                  style={{
                    flexShrink: 0,
                    padding: '4px 10px',
                    borderRadius: '14px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(255,255,255,0.04)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.73rem',
                    cursor: 'pointer',
                  }}
                >
                  ✨ {item.text.slice(0, 17)}…
                </button>
              ))}
            </div>

            <textarea
              rows={2}
              maxLength={1000}
              placeholder="여호와께 감사하라 그는 선하시며 그 인자하심이 영원함이로다..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '0.75rem',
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

            {/* #태그 + 말씀 입력 */}
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '8px' }}>
              {GRATITUDE_TAGS.map((tg) => (
                <button
                  key={tg}
                  type="button"
                  onClick={() => setSelectedTag(tg)}
                  style={{
                    padding: '3px 9px',
                    borderRadius: '12px',
                    border: selectedTag === tg ? '1px solid #c084fc' : '1px solid var(--glass-border)',
                    background: selectedTag === tg ? 'rgba(192, 132, 252, 0.16)' : 'transparent',
                    color: selectedTag === tg ? '#c084fc' : 'var(--text-secondary)',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {tg}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
              <input
                type="text"
                placeholder="함께 붙든 말씀 (선택)"
                value={verse}
                onChange={(e) => setVerse(e.target.value)}
                style={{
                  flex: '1 1 160px',
                  padding: '0.5rem 0.7rem',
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
                      background: verse === v ? 'rgba(212,175,55,0.16)' : 'transparent',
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

            {/* 마스킹 선택 + 하단 툴바 (#, 🔒, 0/1000, 올림) */}
            {sharePublicly && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '9px' }}>
                {[
                  { id: 'id_mask', label: `아이디 가림 (${resolvePublicGratitudeAuthor('id_mask', { email: currentUser?.email, displayName: memberProfile?.displayName || currentUser?.displayName, ownerToken })})` },
                  { id: 'anon', label: '완전 익명 (익명의 성도)' },
                  { id: 'alias', label: '따뜻한 별칭' },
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
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid var(--glass-border)' }}>
              <button
                type="button"
                onClick={() => setSharePublicly((v) => !v)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 11px',
                  borderRadius: '16px',
                  border: `1px solid ${sharePublicly ? 'rgba(74, 222, 128, 0.45)' : 'var(--glass-border)'}`,
                  background: sharePublicly ? 'rgba(74, 222, 128, 0.15)' : 'rgba(255,255,255,0.05)',
                  color: sharePublicly ? '#4ade80' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {sharePublicly ? <Unlock size={13} /> : <Lock size={13} />}
                {sharePublicly ? '익명 공개' : '나만 보기'}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                  <span style={{ color: '#ef4444', fontWeight: 700 }}>{text.length}</span> / 1000
                </span>
                <button
                  type="submit"
                  disabled={!text.trim() || submitting}
                  style={{
                    padding: '6px 16px',
                    borderRadius: '10px',
                    border: 'none',
                    background: text.trim() ? '#4ade80' : 'rgba(255,255,255,0.12)',
                    color: text.trim() ? '#052e16' : 'var(--text-secondary)',
                    fontWeight: 800,
                    fontSize: '0.86rem',
                    cursor: text.trim() && !submitting ? 'pointer' : 'not-allowed',
                  }}
                >
                  {submitting ? '등록 중...' : '올림'}
                </button>
              </div>
            </div>
          </form>

          {/* 태그 필터 */}
          <div style={{ display: 'flex', gap: '5px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '6px' }}>
            {['전체', ...GRATITUDE_TAGS].map((tg) => (
              <button
                key={tg}
                type="button"
                onClick={() => setNoteTagFilter(tg)}
                style={{
                  flexShrink: 0,
                  padding: '4px 11px',
                  borderRadius: '16px',
                  border: `1px solid ${noteTagFilter === tg ? '#c084fc' : 'var(--glass-border)'}`,
                  background: noteTagFilter === tg ? 'rgba(192, 132, 252, 0.2)' : 'transparent',
                  color: noteTagFilter === tg ? '#c084fc' : 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {tg}
              </button>
            ))}
          </div>

          {/* 나의 N번째 감사 타임라인 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {filteredPersonalNotes.length === 0 ? (
              <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                아직 기록된 감사가 없습니다. 오늘 1번째 감사를 적어보세요!
              </div>
            ) : (
              filteredPersonalNotes.map((item) => (
                <div key={item.id} className="glass-card" style={{ padding: '0.95rem 1.1rem', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#c084fc' }}>
                        {item.personalNth} 번째 감사
                      </span>
                      {item.tag && (
                        <span style={{ fontSize: '0.7rem', padding: '1px 7px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)' }}>
                          {item.tag}
                        </span>
                      )}
                      {item.verse && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
                          📖 {item.verse}
                        </span>
                      )}
                    </div>

                    <div style={{ position: 'relative' }}>
                      <button
                        type="button"
                        onClick={() => setOpenMenuId(openMenuId === item.id ? null : item.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '2px' }}
                        title="메뉴"
                      >
                        <MoreVertical size={15} />
                      </button>
                      {openMenuId === item.id && (
                        <div
                          style={{
                            position: 'absolute',
                            right: 0,
                            top: '22px',
                            zIndex: 20,
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '10px',
                            padding: '4px',
                            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
                            minWidth: '105px',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => handleDeletePersonal(item)}
                            style={{ width: '100%', padding: '6px 8px', background: 'none', border: 'none', color: '#ef4444', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                          >
                            <Trash2 size={13} /> 삭제하기
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p style={{ margin: '0 0 8px', fontSize: '0.96rem', lineHeight: 1.58, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', wordBreak: 'keep-all' }}>
                    {item.text}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    <button
                      type="button"
                      disabled={togglingId === item.id}
                      onClick={() => handleToggleCardVisibility(item)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 9px',
                        borderRadius: '12px',
                        border: `1px solid ${item.sharedAnonymously ? 'rgba(74, 222, 128, 0.4)' : 'var(--glass-border)'}`,
                        background: item.sharedAnonymously ? 'rgba(74, 222, 128, 0.14)' : 'transparent',
                        color: item.sharedAnonymously ? '#4ade80' : 'var(--text-secondary)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {item.sharedAnonymously ? <Unlock size={11} /> : <Lock size={11} />}
                      {item.sharedAnonymously ? '익명 공개 중 (누르면 비공개)' : '나만 보기 (누르면 공개)'}
                    </button>
                    <span>{formatRelativeTimeAgo(item)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════ */}
      {/* 탭 2: 감사챌린지 (전광판 + 새싹 성장 + 명예의 전당 + 공개 피드) */}
      {/* ══════════════════════════════════════════════════ */}
      {mainTab === 'challenge' && (
        <div>
          {/* 1) 초대형 누적 감사 카운터 + 실시간 전광판 */}
          <GratitudeScoreboardTicker
            publicGratitudes={boardData.publicGratitudes}
            milestones={boardData.milestones}
            totalPublicCount={boardData.totalPublicCount}
            participantCount={boardData.participantCount}
          />

          {/* 2) 새싹 → 나무 성장 비주얼 & #100감사챌린지 */}
          <div
            className="glass-card"
            style={{
              padding: '1.2rem',
              marginBottom: '1rem',
              background: 'linear-gradient(180deg, rgba(56, 189, 248, 0.12) 0%, rgba(74, 222, 128, 0.14) 72%, rgba(22, 101, 52, 0.25) 100%)',
              border: '1px solid rgba(74, 222, 128, 0.35)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {stats.totalCount}번째 감사
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#4ade80', marginTop: '2px' }}>
              #100감사챌린지 도전중!
            </div>

            <div style={{ fontSize: '3rem', margin: '12px 0 6px', lineHeight: 1 }}>
              {stats.growthStage.emoji}
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
              {stats.growthStage.title} ({Math.min(100, stats.totalCount)} / 100)
            </div>

            {/* 성장 게이지 */}
            <div style={{ maxWidth: '340px', margin: '0 auto 10px', height: '8px', borderRadius: '999px', background: 'rgba(0,0,0,0.28)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.min(100, stats.growthStage.progressPct)}%`,
                  height: '100%',
                  borderRadius: '999px',
                  background: 'linear-gradient(90deg, #4ade80, #facc15)',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', paddingTop: '8px', borderTop: '1px dashed rgba(255,255,255,0.18)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                🔥 현재 {stats.currentStreak}일 연속 · 최장 {stats.longestStreak}일
              </span>
              <button
                type="button"
                onClick={handleShareChallenge}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#a855f7',
                  color: '#fff',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                <Share2 size={12} /> #감사챌린지 공유
              </button>
            </div>
          </div>

          {/* 3) 도장판 (연속 출석 7·21·40일 ↔ 100감사 마일스톤) */}
          <div className="glass-card" style={{ padding: '1rem 1.15rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', gap: '5px' }}>
                <button
                  type="button"
                  onClick={() => setChallengeViewMode('streak')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '14px',
                    border: `1px solid ${challengeViewMode === 'streak' ? '#4ade80' : 'var(--glass-border)'}`,
                    background: challengeViewMode === 'streak' ? 'rgba(74, 222, 128, 0.18)' : 'transparent',
                    color: challengeViewMode === 'streak' ? '#4ade80' : 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  연속 출석 도장판
                </button>
                <button
                  type="button"
                  onClick={() => setChallengeViewMode('100')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '14px',
                    border: `1px solid ${challengeViewMode === '100' ? '#c084fc' : 'var(--glass-border)'}`,
                    background: challengeViewMode === '100' ? 'rgba(192, 132, 252, 0.18)' : 'transparent',
                    color: challengeViewMode === '100' ? '#c084fc' : 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  100감사 단계
                </button>
              </div>

              {challengeViewMode === 'streak' && (
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {GRATITUDE_CHALLENGE_GOALS.map((g) => (
                    <button
                      key={g.days}
                      type="button"
                      onClick={() => handleSelectGoal(g.days)}
                      style={{
                        padding: '3px 9px',
                        borderRadius: '12px',
                        border: 'none',
                        background: goalDays === g.days ? '#4ade80' : 'rgba(255,255,255,0.06)',
                        color: goalDays === g.days ? '#052e16' : 'var(--text-secondary)',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      {g.days === 365 ? '365일(1년)' : `${g.days}일`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {challengeViewMode === 'streak' ? (
              goalDays === 365 ? (
                <div>
                  {/* 365일 연간 달성률 바 */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 800, color: '#4ade80' }}>
                      🌳 {yearStampData.year}년 감사 출석 {yearStampData.yearCompletedDays} / {yearStampData.totalYearDays}일
                    </span>
                    <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>
                      {yearStampData.yearPct}%
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '7px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: `${yearStampData.yearPct}%`,
                        height: '100%',
                        borderRadius: '999px',
                        background: 'linear-gradient(90deg, #4ade80, #d4af37)',
                        transition: 'width 0.35s ease',
                      }}
                    />
                  </div>

                  {/* 1월 ~ 12월 선택 그리드 */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px', marginBottom: '10px' }}>
                    {yearStampData.months.map((m) => {
                      const active = selectedYearMonth === m.month;
                      return (
                        <button
                          key={m.month}
                          type="button"
                          onClick={() => setSelectedYearMonth(m.month)}
                          style={{
                            padding: '5px 2px',
                            borderRadius: '8px',
                            border: active ? '1px solid #4ade80' : '1px solid var(--glass-border)',
                            background: active
                              ? 'rgba(74, 222, 128, 0.2)'
                              : m.completedDaysCount > 0
                              ? 'rgba(74, 222, 128, 0.08)'
                              : 'rgba(255,255,255,0.02)',
                            color: active ? '#4ade80' : 'var(--text-primary)',
                            fontSize: '0.69rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          <div>{m.label}</div>
                          <div style={{ fontSize: '0.62rem', color: m.completedDaysCount > 0 ? '#4ade80' : 'var(--text-secondary)' }}>
                            {m.completedDaysCount}/{m.daysInMonth}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* 선택한 달 요일별 365 스탬프 달력 */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', marginBottom: '4px' }}>
                    {['일', '월', '화', '수', '목', '금', '토'].map((w) => (
                      <div key={w} style={{ fontSize: '0.66rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                        {w}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                    {monthCalendarCells.map((cell) =>
                      cell.empty ? (
                        <div key={cell.key} style={{ height: '30px' }} />
                      ) : (
                        <div
                          key={cell.key}
                          title={cell.dateKey}
                          style={{
                            height: '30px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            border: cell.stamped
                              ? '1px solid #4ade80'
                              : cell.isToday
                              ? '1px dashed var(--accent-gold)'
                              : '1px solid var(--glass-border)',
                            background: cell.stamped
                              ? 'rgba(74, 222, 128, 0.22)'
                              : cell.isToday
                              ? 'rgba(212, 175, 55, 0.12)'
                              : 'rgba(255,255,255,0.02)',
                            color: cell.stamped ? '#4ade80' : cell.isToday ? 'var(--accent-gold)' : 'var(--text-secondary)',
                          }}
                        >
                          {cell.stamped ? <Check size={12} strokeWidth={3} /> : cell.day}
                        </div>
                      )
                    )}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      goalDays === 7
                        ? 'repeat(7, 1fr)'
                        : goalDays === 100
                        ? 'repeat(10, 1fr)'
                        : 'repeat(auto-fill, minmax(32px, 1fr))',
                    gap: goalDays === 100 ? '4px' : '5px',
                  }}
                >
                  {Array.from({ length: goalDays }, (_, idx) => {
                    const dayNum = idx + 1;
                    const stamped = dayNum <= stats.activeStepInGoal;
                    return (
                      <div
                        key={dayNum}
                        style={{
                          height: goalDays === 100 ? '26px' : '32px',
                          borderRadius: goalDays === 100 ? '6px' : '9px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: goalDays === 100 ? '0.62rem' : '0.7rem',
                          fontWeight: 800,
                          border: stamped ? '1px solid #4ade80' : '1px solid var(--glass-border)',
                          background: stamped ? 'rgba(74, 222, 128, 0.22)' : 'rgba(255,255,255,0.02)',
                          color: stamped ? '#4ade80' : 'var(--text-secondary)',
                        }}
                      >
                        {stamped ? <Check size={goalDays === 100 ? 11 : 13} strokeWidth={3} /> : dayNum}
                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
                {hundredMilestones.map((m) => {
                  const reached = stats.totalCount >= m;
                  return (
                    <div
                      key={m}
                      style={{
                        padding: '7px 4px',
                        borderRadius: '10px',
                        textAlign: 'center',
                        border: reached ? '1px solid #c084fc' : '1px solid var(--glass-border)',
                        background: reached ? 'rgba(192, 132, 252, 0.2)' : 'rgba(255,255,255,0.02)',
                        color: reached ? '#e9d5ff' : 'var(--text-secondary)',
                        fontSize: '0.73rem',
                        fontWeight: 800,
                      }}
                    >
                      {reached ? '🐑' : '⚪'} {m}
                    </div>
                  );
                })}
              </div>
            )}
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
              {activeGoalMeta.emoji} 목표 {goalDays}일 중 {stats.activeStepInGoal}일 완료
              {stats.completedCycles > 0 ? ` (${stats.completedCycles}회차 완주 🏆)` : ''}
            </div>
          </div>

          {/* 4) 감사 챌린지 명예의 전당 전광판 */}
          <div
            className="glass-card"
            style={{
              padding: '1rem 1.15rem',
              marginBottom: '1.15rem',
              border: '1px solid rgba(250, 204, 21, 0.3)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#facc15', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Trophy size={16} /> 감사 챌린지 명예의 전당
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                도전성공 {boardData.milestones.length}건
              </span>
            </div>

            {boardData.milestones.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', padding: '6px 0' }}>
                5감사·10감사·21감사·100감사를 달성하면 여기에 익명으로 명예의 전당 축하 메시지가 올라옵니다!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '185px', overflowY: 'auto' }}>
                {boardData.milestones.slice(0, 12).map((m) => (
                  <div
                    key={m.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      padding: '6px 9px',
                      borderRadius: '9px',
                      background: 'rgba(255,255,255,0.03)',
                      fontSize: '0.78rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                      <span style={{ flexShrink: 0, padding: '2px 7px', borderRadius: '8px', background: 'rgba(168,85,247,0.2)', color: '#d8b4fe', fontWeight: 800, fontSize: '0.7rem' }}>
                        {m.milestone}감사 성공
                      </span>
                      <span style={{ color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        <strong>{m.author || '성도***'}</strong> 축하합니다.
                      </span>
                    </div>
                    <span style={{ flexShrink: 0, fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                      {formatRelativeTimeAgo(m)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 5) 공개 한줄감사 피드 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 800, color: '#c084fc', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={16} /> 공개 한줄감사
              </h2>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                감사를 🔒→🔓 공개하면 나눔이 풍성해집니다. 부적절한 글은 ⋮ 눌러 신고해 주세요.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '5px' }}>
              {[
                { id: 'all', label: '전체' },
                { id: 'today', label: '오늘' },
                { id: 'mine', label: '내 공개글' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPublicFeedFilter(f.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '14px',
                    border: `1px solid ${publicFeedFilter === f.id ? '#4ade80' : 'var(--glass-border)'}`,
                    background: publicFeedFilter === f.id ? 'rgba(74, 222, 128, 0.18)' : 'transparent',
                    color: publicFeedFilter === f.id ? '#4ade80' : 'var(--text-secondary)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            <AnimatePresence>
              {visiblePublicGratitudes.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '2.2rem 1rem', color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
                  공개된 한줄감사가 없습니다. &lsquo;한줄감사&rsquo; 탭에서 첫 감사를 나눠보세요!
                </div>
              ) : (
                visiblePublicGratitudes.map((item) => {
                  const isMine = item.ownerToken && item.ownerToken === ownerToken;
                  const canDelete = isMine || isAdmin;
                  const amened = amenedIds.includes(item.id);

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card"
                      style={{ padding: '0.95rem 1.1rem', position: 'relative' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#c084fc' }}>
                            {(item.churchNth || 1).toLocaleString()}번째 감사
                          </span>
                          {Number(item.streakDay) > 0 && (
                            <span style={{ fontSize: '0.68rem', padding: '1px 7px', borderRadius: '8px', background: 'rgba(249,115,22,0.16)', color: '#fb923c', fontWeight: 800 }}>
                              <Flame size={10} style={{ verticalAlign: 'middle' }} /> {item.streakDay}일째
                            </span>
                          )}
                          {item.tag && (
                            <span style={{ fontSize: '0.69rem', padding: '1px 7px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)' }}>
                              {item.tag}
                            </span>
                          )}
                        </div>

                        <div style={{ position: 'relative' }}>
                          <button
                            type="button"
                            onClick={() => setOpenMenuId(openMenuId === `pub_${item.id}` ? null : `pub_${item.id}`)}
                            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '2px' }}
                            title="옵션"
                          >
                            <MoreVertical size={15} />
                          </button>
                          {openMenuId === `pub_${item.id}` && (
                            <div
                              style={{
                                position: 'absolute',
                                right: 0,
                                top: '22px',
                                zIndex: 20,
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--glass-border)',
                                borderRadius: '10px',
                                padding: '4px',
                                boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
                                minWidth: '115px',
                              }}
                            >
                              {canDelete && (
                                <button
                                  type="button"
                                  onClick={() => handleDeletePublic(item)}
                                  style={{ width: '100%', padding: '6px 8px', background: 'none', border: 'none', color: '#ef4444', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                                >
                                  <Trash2 size={13} /> 삭제하기
                                </button>
                              )}
                              {!isMine && (
                                <button
                                  type="button"
                                  onClick={() => handleReportPublic(item)}
                                  style={{ width: '100%', padding: '6px 8px', background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                                >
                                  <Flag size={13} /> 신고·숨김
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <p style={{ margin: '0 0 8px', fontSize: '0.96rem', lineHeight: 1.58, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', wordBreak: 'keep-all' }}>
                        {item.text}
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <button
                            type="button"
                            onClick={() => handleAmen(item.id)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '4px 10px',
                              borderRadius: '14px',
                              border: amened ? '1px solid rgba(250, 204, 21, 0.5)' : '1px solid var(--glass-border)',
                              background: amened ? 'rgba(250, 204, 21, 0.16)' : 'rgba(255,255,255,0.04)',
                              color: amened ? '#facc15' : 'var(--text-secondary)',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            <Heart size={12} fill={amened ? '#facc15' : 'none'} />
                            아멘 ({item.prayCount || 0})
                          </button>
                          {item.verse && (
                            <span style={{ fontSize: '0.71rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
                              📖 {item.verse}
                            </span>
                          )}
                        </div>

                        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                          {item.author || '익명***'} · {formatRelativeTimeAgo(item)}
                        </span>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}

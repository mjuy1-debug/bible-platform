import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Heart, Lock, Send, Sparkles, Unlock } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import GratitudeScoreboardTicker from './GratitudeScoreboardTicker';
import {
  calculateGratitudeStats,
  formatRelativeTimeAgo,
  getGratitudeOwnerToken,
  getLocalDateKey,
  loadAmenedIds,
  loadGoalDays,
  loadMaskMode,
  loadReportedIds,
  resolvePublicGratitudeAuthor,
} from '../utils/gratitudeChallenge';
import {
  publishPublicGratitude,
  sendGratitudeAmen,
  subscribeChurchGratitudeBoard,
} from '../utils/gratitudeSync';

export default function HomeGratitudeCard() {
  const {
    currentUser,
    memberProfile,
    gratitudes = [],
    addGratitude,
    updateGratitude,
    showToast,
  } = useContext(UserContext);

  const [quickText, setQuickText] = useState('');
  const [sharePublicly, setSharePublicly] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showFeedPreview, setShowFeedPreview] = useState(false);
  const [boardData, setBoardData] = useState({
    publicGratitudes: [],
    milestones: [],
    totalPublicCount: 0,
    participantCount: 0,
  });
  const [amenedIds, setAmenedIds] = useState(() => loadAmenedIds());
  const [reportedIds] = useState(() => loadReportedIds());

  const goalDays = useMemo(() => loadGoalDays(), []);
  const maskMode = useMemo(() => loadMaskMode(), []);
  const stats = useMemo(() => calculateGratitudeStats(gratitudes, goalDays), [gratitudes, goalDays]);
  const ownerToken = useMemo(() => getGratitudeOwnerToken(currentUser?.uid), [currentUser?.uid]);
  const nextPersonalNth = gratitudes.length + 1;

  const publicAuthorLabel = useMemo(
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
      console.error('홈 감사 전광판 구독 오류:', err);
    });
    return () => unsub();
  }, []);

  // 홈 화면 세로 길이 고정을 위해 최대 2건만 미리보기로 표시
  const previewFeed = useMemo(
    () =>
      boardData.publicGratitudes
        .filter((item) => !reportedIds.includes(item.id) && (Number(item.reportCount) || 0) < 5)
        .slice(0, 2),
    [boardData.publicGratitudes, reportedIds]
  );

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    const cleanText = quickText.trim();
    if (!cleanText || submitting) return;

    setSubmitting(true);
    const nextStreak = stats.doneToday ? Math.max(1, stats.currentStreak) : stats.currentStreak + 1;
    const nextTotal = gratitudes.length + 1;

    try {
      const created = addGratitude(
        {
          text: cleanText,
          verse: '',
          tag: '#일상',
          sharedAnonymously: sharePublicly,
          publicDocId: null,
        },
        { silent: sharePublicly }
      );

      if (sharePublicly) {
        const { publicDocId, maskedAuthor, achievedMilestone } = await publishPublicGratitude({
          text: cleanText,
          verse: '',
          tag: '#일상',
          streakDay: nextStreak,
          personalTotal: nextTotal,
          dateKey: getLocalDateKey(),
          currentUser,
          memberProfile,
          maskMode,
          existingMilestones: boardData.milestones,
        });
        if (created?.id && publicDocId) {
          updateGratitude(created.id, { publicDocId, sharedAnonymously: true });
        }
        if (showToast) {
          if (achievedMilestone) {
            showToast(`🏆 축하합니다! ${achievedMilestone}감사 성공으로 전광판 명예의 전당에 올랐습니다!`);
          } else {
            showToast(`🌿 ${nextTotal}번째 감사가 ${maskedAuthor} 이름으로 올라갔습니다!`);
          }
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
    try {
      const { alreadyAmened, nextAmenedIds } = await sendGratitudeAmen(id, amenedIds);
      if (alreadyAmened) {
        if (showToast) showToast('이미 아멘으로 함께 감사하셨습니다 💛');
        return;
      }
      setAmenedIds(nextAmenedIds);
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
        padding: '1.1rem 1.2rem',
        border: '1px solid rgba(74, 222, 128, 0.3)',
        background: 'linear-gradient(145deg, rgba(74, 222, 128, 0.08), rgba(168, 85, 247, 0.05))',
      }}
    >
      {/* 헤더 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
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
          명예의 전당 · 전체보기 <ArrowRight size={13} />
        </Link>
      </div>

      {/* 실시간 감사 전광판 (최신 공개글 + 명예의 전당 축하 티커) */}
      <GratitudeScoreboardTicker
        compact
        publicGratitudes={boardData.publicGratitudes}
        milestones={boardData.milestones}
        totalPublicCount={boardData.totalPublicCount}
        participantCount={boardData.participantCount}
        onAmen={handleAmen}
        amenedIds={amenedIds}
      />

      {/* 개인 상태 바 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '0.65rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
        <span>
          {stats.growthStage.emoji} 나의 {gratitudes.length}번째 감사 ·{' '}
          {stats.doneToday
            ? `오늘 완료 (${stats.activeStepInGoal}/${goalDays}일차)`
            : `#100감사챌린지 도전중!`}
        </span>
        <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>
          {boardData.participantCount}명 참여중
        </span>
      </div>

      {/* 한줄 입력 폼 */}
      <form onSubmit={handleQuickSubmit} style={{ marginBottom: previewFeed.length > 0 ? '0.8rem' : 0 }}>
        <div style={{ display: 'flex', gap: '7px', alignItems: 'stretch' }}>
          <input
            type="text"
            maxLength={1000}
            placeholder={`${nextPersonalNth}번째 감사를 남겨보세요...`}
            value={quickText}
            onChange={(e) => setQuickText(e.target.value)}
            style={{
              flex: 1,
              minWidth: 0,
              padding: '0.6rem 0.85rem',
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
            <Send size={14} /> 올림
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginTop: '7px', fontSize: '0.72rem' }}>
          <button
            type="button"
            onClick={() => setSharePublicly((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '3px 9px',
              borderRadius: '12px',
              border: `1px solid ${sharePublicly ? 'rgba(74, 222, 128, 0.4)' : 'var(--glass-border)'}`,
              background: sharePublicly ? 'rgba(74, 222, 128, 0.12)' : 'transparent',
              color: sharePublicly ? '#4ade80' : 'var(--text-secondary)',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {sharePublicly ? <Unlock size={11} /> : <Lock size={11} />}
            {sharePublicly ? `익명 공개 (${publicAuthorLabel})` : '나만 보기 (비공개)'}
          </button>

          {previewFeed.length > 0 && (
            <button
              type="button"
              onClick={() => setShowFeedPreview((v) => !v)}
              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
            >
              {showFeedPreview ? '최신 나눔 접기 ▲' : `최신 공개 나눔 ${previewFeed.length}건 펼치기 ▼`}
            </button>
          )}
        </div>
      </form>

      {/* 최근 공개 감사 미리보기 (최대 2건 + 2줄 제한으로 홈 화면 높이 고정) */}
      {showFeedPreview && previewFeed.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '0.7rem', borderTop: '1px dashed rgba(255,255,255,0.12)' }}>
          {previewFeed.map((item) => {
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
                    <span style={{ fontWeight: 800, color: '#c084fc' }}>
                      {(item.churchNth || 1).toLocaleString()}번째 감사
                    </span>
                    <span>· {item.author || '성도***'}</span>
                    <span>· {formatRelativeTimeAgo(item)}</span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-primary)',
                      lineHeight: 1.4,
                      wordBreak: 'keep-all',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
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

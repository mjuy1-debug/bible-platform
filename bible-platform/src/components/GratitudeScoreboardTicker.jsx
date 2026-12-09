import React, { useEffect, useMemo, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronRight, Heart, Radio } from 'lucide-react';
import { formatRelativeTimeAgo } from '../utils/gratitudeChallenge';

export default function GratitudeScoreboardTicker({
  publicGratitudes = [],
  milestones = [],
  totalPublicCount = 0,
  participantCount = 0,
  compact = false,
  onAmen,
  amenedIds = [],
}) {
  const tickerItems = useMemo(() => {
    const list = [];
    milestones.slice(0, 5).forEach((m) => {
      list.push({
        key: `m_${m.id}`,
        docId: null,
        kind: 'milestone',
        badge: `🏆 ${m.milestone}감사 성공`,
        text: `${m.author || '익명***'} 성도님 축하합니다!`,
        author: m.author || '성도***',
        time: formatRelativeTimeAgo(m),
        prayCount: 0,
      });
    });
    publicGratitudes.slice(0, 8).forEach((g) => {
      list.push({
        key: `g_${g.id}`,
        docId: g.id,
        kind: 'gratitude',
        badge: `${(g.churchNth || 1).toLocaleString()}번째 감사`,
        text: `${g.text}`,
        author: g.author || '성도***',
        time: formatRelativeTimeAgo(g),
        prayCount: g.prayCount || 0,
      });
    });
    return list;
  }, [publicGratitudes, milestones]);

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (tickerItems.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % tickerItems.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [tickerItems.length]);

  const safeIdx = tickerItems.length > 0 ? activeIdx % tickerItems.length : 0;
  const current = tickerItems[safeIdx];

  if (compact) {
    const isAmened = current?.docId && amenedIds.includes(current.docId);

    return (
      <div
        style={{
          padding: '9px 11px',
          borderRadius: '12px',
          background: 'rgba(15, 23, 42, 0.45)',
          border: '1px solid rgba(74, 222, 128, 0.28)',
          marginBottom: '0.75rem',
        }}
      >
        {/* 1줄째: 고정 높이 메타 헤더 (한 줄 유지 · 줄바꿈 없음) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '6px',
            height: '22px',
            marginBottom: '6px',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', minWidth: 0, flex: 1, overflow: 'hidden' }}>
            <span
              style={{
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 7px',
                borderRadius: '8px',
                background: 'rgba(74, 222, 128, 0.18)',
                color: '#4ade80',
                fontSize: '0.67rem',
                fontWeight: 800,
                whiteSpace: 'nowrap',
              }}
            >
              <Radio size={10} /> 실시간 전광판
            </span>
            {current && (
              <span
                style={{
                  flexShrink: 0,
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: current.kind === 'milestone' ? '#facc15' : '#c084fc',
                  whiteSpace: 'nowrap',
                }}
              >
                {current.badge}
              </span>
            )}
            {current?.kind === 'gratitude' && (
              <span
                style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                · {current.author} · {current.time}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#4ade80', whiteSpace: 'nowrap' }}>
              총 {totalPublicCount.toLocaleString()}건
            </span>
            {tickerItems.length > 1 && (
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % tickerItems.length)}
                title="다음 감사 보기"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <ChevronRight size={12} />
              </button>
            )}
          </div>
        </div>

        {/* 2줄째: 완전 고정 높이(42px)로 글 길이 변화에 따른 화면 출렁임 방지 */}
        <div style={{ height: '42px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          {current ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: '20px',
                    maxHeight: '40px',
                    wordBreak: 'keep-all',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {current.text}
                </div>

                {current.kind === 'gratitude' && current.docId && onAmen && (
                  <button
                    type="button"
                    onClick={() => onAmen(current.docId)}
                    style={{
                      flexShrink: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 9px',
                      borderRadius: '14px',
                      border: isAmened ? '1px solid rgba(250, 204, 21, 0.5)' : '1px solid var(--glass-border)',
                      background: isAmened ? 'rgba(250, 204, 21, 0.14)' : 'rgba(255,255,255,0.05)',
                      color: isAmened ? '#facc15' : 'var(--text-secondary)',
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Heart size={12} fill={isAmened ? '#facc15' : 'none'} />
                    {current.prayCount || 0}
                  </button>
                )}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '20px' }}>
              우리 교회 첫 번째 감사의 주인공이 되어보세요!
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="glass-card"
      style={{
        padding: '1.25rem 1.2rem',
        marginBottom: '1rem',
        textAlign: 'center',
        border: '1px solid rgba(168, 85, 247, 0.3)',
        background: 'linear-gradient(155deg, rgba(168, 85, 247, 0.12), rgba(74, 222, 128, 0.08))',
      }}
    >
      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
        하나님께 올린 우리 교회 한줄감사
      </div>
      <div
        style={{
          fontSize: 'clamp(1.85rem, 6.5vw, 2.55rem)',
          fontWeight: 900,
          letterSpacing: '-0.5px',
          background: 'linear-gradient(90deg, #c084fc, #4ade80)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.15,
        }}
      >
        {totalPublicCount.toLocaleString()}
        <span style={{ fontSize: '1rem', fontWeight: 800 }}>번</span>
      </div>
      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px', marginBottom: '12px' }}>
        <strong style={{ color: 'var(--text-primary)' }}>{participantCount.toLocaleString()}명</strong>의 성도와 함께 합니다
      </div>

      {/* 실시간 감사 전광판 바 (고정 높이 2줄 가독성 레이아웃) */}
      <div
        style={{
          padding: '9px 12px',
          borderRadius: '12px',
          background: 'rgba(0, 0, 0, 0.28)',
          border: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '6px',
            height: '22px',
            marginBottom: '5px',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, overflow: 'hidden' }}>
            <span
              style={{
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 8px',
                borderRadius: '999px',
                background: 'rgba(74, 222, 128, 0.18)',
                color: '#4ade80',
                fontSize: '0.69rem',
                fontWeight: 800,
                whiteSpace: 'nowrap',
              }}
            >
              <Award size={11} /> 실시간 전광판
            </span>
            {current && (
              <span style={{ fontSize: '0.73rem', fontWeight: 800, color: current.kind === 'milestone' ? '#facc15' : '#c084fc', whiteSpace: 'nowrap' }}>
                {current.badge}
              </span>
            )}
          </div>
          {current && (
            <span style={{ flexShrink: 0, fontSize: '0.7rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
              {current.kind === 'gratitude' ? `${current.author} · ${current.time}` : current.time}
            </span>
          )}
        </div>

        <div style={{ height: '42px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          {current ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24 }}
                style={{
                  width: '100%',
                  fontSize: '0.86rem',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  lineHeight: '20px',
                  maxHeight: '40px',
                  wordBreak: 'keep-all',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {current.text}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '20px' }}>
              아직 올라온 감사가 없습니다. 오늘 첫 감사를 올려보세요!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

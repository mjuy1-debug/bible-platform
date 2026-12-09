import React, { useEffect, useMemo, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Radio } from 'lucide-react';
import { formatRelativeTimeAgo } from '../utils/gratitudeChallenge';

export default function GratitudeScoreboardTicker({
  publicGratitudes = [],
  milestones = [],
  totalPublicCount = 0,
  participantCount = 0,
  compact = false,
}) {
  const tickerItems = useMemo(() => {
    const list = [];
    milestones.slice(0, 5).forEach((m) => {
      list.push({
        key: `m_${m.id}`,
        kind: 'milestone',
        badge: `🏆 ${m.milestone}감사 성공`,
        text: `${m.author || '익명***'} 성도님 축하합니다!`,
        time: formatRelativeTimeAgo(m),
      });
    });
    publicGratitudes.slice(0, 8).forEach((g) => {
      list.push({
        key: `g_${g.id}`,
        kind: 'gratitude',
        badge: `${(g.churchNth || 1).toLocaleString()}번째 감사`,
        text: `${g.text}`,
        author: g.author || '성도***',
        time: formatRelativeTimeAgo(g),
      });
    });
    return list;
  }, [publicGratitudes, milestones]);

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (tickerItems.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % tickerItems.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [tickerItems.length]);

  const safeIdx = tickerItems.length > 0 ? activeIdx % tickerItems.length : 0;
  const current = tickerItems[safeIdx];

  if (compact) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '7px 10px',
          borderRadius: '10px',
          background: 'rgba(15, 23, 42, 0.45)',
          border: '1px solid rgba(74, 222, 128, 0.25)',
          marginBottom: '0.75rem',
          overflow: 'hidden',
        }}
      >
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
            fontSize: '0.68rem',
            fontWeight: 800,
          }}
        >
          <Radio size={11} /> 실시간 전광판
        </span>

        <div style={{ flex: 1, minWidth: 0, height: '20px', position: 'relative', overflow: 'hidden' }}>
          {current ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.76rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    fontWeight: 800,
                    color: current.kind === 'milestone' ? '#facc15' : 'var(--accent-gold)',
                  }}
                >
                  [{current.badge}]
                </span>
                <span style={{ color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {current.text}
                </span>
                {current.author && (
                  <span style={{ flexShrink: 0, color: 'var(--text-secondary)', fontSize: '0.7rem' }}>
                    · {current.author}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              우리 교회 첫 번째 감사의 주인공이 되어보세요!
            </div>
          )}
        </div>

        <span style={{ flexShrink: 0, fontSize: '0.71rem', fontWeight: 800, color: '#4ade80' }}>
          총 {totalPublicCount.toLocaleString()}건
        </span>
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

      {/* 실시간 감사 전광판 바 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 12px',
          borderRadius: '12px',
          background: 'rgba(0, 0, 0, 0.28)',
          border: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'left',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            flexShrink: 0,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '3px 8px',
            borderRadius: '999px',
            background: 'rgba(74, 222, 128, 0.18)',
            color: '#4ade80',
            fontSize: '0.7rem',
            fontWeight: 800,
          }}
        >
          <Award size={12} /> 전광판
        </span>
        <div style={{ flex: 1, minWidth: 0, height: '22px', position: 'relative', overflow: 'hidden' }}>
          {current ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.8rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                <span style={{ flexShrink: 0, fontWeight: 800, color: current.kind === 'milestone' ? '#facc15' : '#4ade80' }}>
                  [{current.badge}]
                </span>
                <span style={{ color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {current.text}
                </span>
                <span style={{ flexShrink: 0, fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  {current.author ? `· ${current.author}` : ''} ({current.time})
                </span>
              </motion.div>
            </AnimatePresence>
          ) : (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              아직 올라온 감사가 없습니다. 오늘 첫 감사를 올려보세요!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

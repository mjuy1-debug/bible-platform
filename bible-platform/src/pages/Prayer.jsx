import React, { useState, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, Plus, Filter, Cloud, Sparkles, Share2, HeartHandshake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import {
  calculateGratitudeStats,
  getGratitudeOwnerToken,
  getLocalDateKey,
  loadGoalDays,
  loadMaskMode,
  resolvePublicGratitudeAuthor,
} from '../utils/gratitudeChallenge';

const getTodayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const formatDisplayDate = (val) => {
  if (!val) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val.replace(/-/g, '.');
  const d = new Date(val);
  if (!isNaN(d.getTime())) {
    return d.toLocaleDateString('ko-KR');
  }
  return String(val);
};

const Prayer = () => {
  const {
    currentUser,
    cloudSynced,
    prayers = [],
    addPrayer,
    togglePrayerAnswered,
    deletePrayer,
    gratitudes = [],
    addGratitude,
    deleteGratitude,
    showToast,
  } = useContext(UserContext);

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('prayer'); // 'prayer' | 'gratitude'
  const [newPrayerText, setNewPrayerText] = useState('');
  const [newPrayerVerse, setNewPrayerVerse] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'answered'

  // 감사 일기 입력 상태
  const [newGratitudeText, setNewGratitudeText] = useState('');
  const [newGratitudeVerse, setNewGratitudeVerse] = useState('');
  const [sharingId, setSharingId] = useState(null);

  const todayKey = getTodayKey();
  const todayGratitudes = useMemo(
    () => gratitudes.filter(g => (g.dateKey || (g.createdAt || '').slice(0, 10)) === todayKey),
    [gratitudes, todayKey]
  );

  const handleAddPrayer = (e) => {
    e.preventDefault();
    if (!newPrayerText.trim()) return;
    addPrayer({
      text: newPrayerText.trim(),
      verse: newPrayerVerse.trim(),
    });
    setNewPrayerText('');
    setNewPrayerVerse('');
  };

  const handleAddGratitude = (e) => {
    e.preventDefault();
    if (!newGratitudeText.trim()) return;
    addGratitude({
      text: newGratitudeText.trim(),
      verse: newGratitudeVerse.trim(),
    });
    setNewGratitudeText('');
    setNewGratitudeVerse('');
  };

  const handleShareTestimony = async (item, kind) => {
    if (kind === 'gratitude') {
      if (!window.confirm('이름과 아이디를 가린 익명으로 [한줄감사 & 감사챌린지]에 함께 나누시겠습니까?')) return;
      setSharingId(item.id);
      try {
        const stats = calculateGratitudeStats(gratitudes, loadGoalDays());
        const maskMode = loadMaskMode();
        const maskedAuthor = resolvePublicGratitudeAuthor(
          maskMode,
          currentUser?.displayName || currentUser?.email || ''
        );
        await addDoc(collection(db, 'prayerWall'), {
          postType: 'gratitude',
          text: item.text,
          verse: item.verse || '',
          author: maskedAuthor,
          authorId: 'anonymous_masked',
          ownerToken: getGratitudeOwnerToken(currentUser?.uid),
          isAnonymous: true,
          identityHidden: true,
          streakDay: Math.max(1, stats.currentStreak),
          dateKey: item.dateKey || getLocalDateKey(),
          isUrgent: false,
          prayCount: 0,
          createdAt: serverTimestamp(),
        });
        if (showToast) showToast(`🌿 익명(${maskedAuthor})으로 감사챌린지에 나뉘어졌습니다!`);
      } catch (err) {
        console.error('익명 감사 공유 오류:', err);
        if (showToast) showToast(`공유 중 오류가 발생했습니다: ${err.message}`, 'error');
      } finally {
        setSharingId(null);
      }
      return;
    }

    if (!window.confirm('이 응답 간증을 성도들과 함께 나누는 [중보 기도 & 응답 간증] 게시판에 올리시겠습니까?')) return;
    setSharingId(item.id);
    try {
      await addDoc(collection(db, 'prayerWall'), {
        postType: 'testimony',
        text: `[기도 응답 간증] ${item.text}`,
        verse: item.verse || '',
        author: currentUser?.displayName || '성도',
        authorId: currentUser?.uid || ('guest_' + Date.now()),
        isUrgent: false,
        prayCount: 0,
        createdAt: serverTimestamp(),
      });
      if (showToast) showToast('✨ 응답 간증이 성도 나눔터에 공유되었습니다!');
    } catch (err) {
      console.error('간증 공유 오류:', err);
      if (showToast) showToast(`공유 중 오류가 발생했습니다: ${err.message}`, 'error');
    } finally {
      setSharingId(null);
    }
  };

  const filteredPrayers = prayers.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'pending') return !p.answered;
    if (filter === 'answered') return p.answered;
    return true;
  });

  const total = prayers.length;
  const answeredCount = prayers.filter(p => p.answered).length;
  const rate = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  return (
    <div style={{ padding: 'clamp(1rem, 3vw, 2rem) 0 4rem', maxWidth: '820px', margin: '0 auto', color: 'var(--text-primary, #fff)' }}>
      {/* 헤더 */}
      <header style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 4.5vw, 2rem)', color: 'var(--accent-gold, #d4af37)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', margin: 0 }}>
          기도 &amp; 감사 노트 🙏
        </h1>
        <p style={{ margin: '0.45rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          기도 제목과 매일의 감사를 기록하고 응답의 은혜를 나누어 보세요
        </p>
        <div style={{ marginTop: '0.65rem', display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            fontSize: '0.75rem', fontWeight: 600, padding: '3px 10px', borderRadius: '14px',
            background: currentUser && cloudSynced ? 'rgba(74, 222, 128, 0.12)' : 'rgba(255,255,255,0.06)',
            color: currentUser && cloudSynced ? '#4ade80' : 'var(--text-secondary)',
            border: `1px solid ${currentUser && cloudSynced ? 'rgba(74, 222, 128, 0.35)' : 'var(--glass-border)'}`,
          }}>
            <Cloud size={12} />
            {currentUser ? (cloudSynced ? '클라우드 자동 동기화됨' : '클라우드 연결 중...') : '기기 저장 중 (로그인 시 클라우드 동기화)'}
          </span>
          <button
            type="button"
            onClick={() => navigate('/prayer-wall')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              fontSize: '0.75rem', fontWeight: 700, padding: '3px 11px', borderRadius: '14px',
              background: 'rgba(212,175,55,0.12)', color: 'var(--accent-gold)',
              border: '1px solid rgba(212,175,55,0.35)', cursor: 'pointer',
            }}
          >
            <HeartHandshake size={12} /> 중보 기도·간증 나눔터 가기 →
          </button>
        </div>
      </header>

      {/* 상단 탭 전환 */}
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
        <button
          onClick={() => setActiveTab('prayer')}
          style={{
            flex: '1 1 160px', maxWidth: '240px',
            padding: '0.7rem 1rem', borderRadius: '24px', cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem',
            border: `1px solid ${activeTab === 'prayer' ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
            background: activeTab === 'prayer' ? 'var(--accent-gold)' : 'var(--glass-bg)',
            color: activeTab === 'prayer' ? '#111' : 'var(--text-secondary)',
            transition: 'all 0.2s',
          }}
        >
          🙏 나의 기도 제목 ({total})
        </button>
        <button
          onClick={() => setActiveTab('gratitude')}
          style={{
            flex: '1 1 160px', maxWidth: '240px',
            padding: '0.7rem 1rem', borderRadius: '24px', cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem',
            border: `1px solid ${activeTab === 'gratitude' ? '#4ade80' : 'var(--glass-border)'}`,
            background: activeTab === 'gratitude' ? 'rgba(74, 222, 128, 0.2)' : 'var(--glass-bg)',
            color: activeTab === 'gratitude' ? '#4ade80' : 'var(--text-secondary)',
            transition: 'all 0.2s',
          }}
        >
          🌿 오늘의 감사 일기 ({gratitudes.length})
        </button>
      </div>

      {activeTab === 'prayer' ? (
        <>
          {/* Stats */}
          <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div style={{ background: 'var(--bg-secondary, #1a1a1a)', padding: '0.95rem', borderRadius: '12px', flex: '1 1 90px', textAlign: 'center', border: '1px solid var(--glass-border, rgba(255,255,255,0.1))' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #aaa)' }}>총 기도 제목</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{total}</div>
            </div>
            <div style={{ background: 'var(--bg-secondary, #1a1a1a)', padding: '0.95rem', borderRadius: '12px', flex: '1 1 90px', textAlign: 'center', border: '1px solid var(--glass-border, rgba(255,255,255,0.1))' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #aaa)' }}>응답된 기도</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#4ade80' }}>{answeredCount}</div>
            </div>
            <div style={{ background: 'var(--bg-secondary, #1a1a1a)', padding: '0.95rem', borderRadius: '12px', flex: '1 1 90px', textAlign: 'center', border: '1px solid var(--glass-border, rgba(255,255,255,0.1))' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #aaa)' }}>응답률</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--accent-gold, #d4af37)' }}>{rate}%</div>
            </div>
          </div>

          {/* Add Form */}
          <form onSubmit={handleAddPrayer} style={{ background: 'var(--bg-secondary, #1a1a1a)', padding: '1.25rem', borderRadius: '14px', marginBottom: '1.5rem', border: '1px solid var(--glass-border, rgba(255,255,255,0.1))' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <input
                type="text"
                placeholder="기도 제목을 입력하세요..."
                value={newPrayerText}
                onChange={(e) => setNewPrayerText(e.target.value)}
                style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid var(--glass-border, rgba(255,255,255,0.2))', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', fontSize: '16px' }}
              />
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="관련 말씀 (예: 시편 23:1) - 선택사항"
                  value={newPrayerVerse}
                  onChange={(e) => setNewPrayerVerse(e.target.value)}
                  style={{ flex: '1 1 200px', padding: '0.8rem', borderRadius: '10px', border: '1px solid var(--glass-border, rgba(255,255,255,0.2))', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', fontSize: '16px' }}
                />
                <button type="submit" style={{ padding: '0.75rem 1.4rem', borderRadius: '10px', background: 'var(--accent-gold, #d4af37)', color: '#111', border: 'none', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Plus size={18} /> 추가
                </button>
              </div>
            </div>
          </form>

          {/* Filters */}
          <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Filter size={16} color="var(--text-secondary, #aaa)" />
            <button onClick={() => setFilter('all')} style={{ background: filter === 'all' ? 'var(--accent-gold, #d4af37)' : 'transparent', color: filter === 'all' ? '#111' : 'var(--text-secondary, #aaa)', border: '1px solid ' + (filter === 'all' ? 'transparent' : 'var(--glass-border, rgba(255,255,255,0.2))'), padding: '0.35rem 0.95rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>전체</button>
            <button onClick={() => setFilter('pending')} style={{ background: filter === 'pending' ? 'var(--accent-gold, #d4af37)' : 'transparent', color: filter === 'pending' ? '#111' : 'var(--text-secondary, #aaa)', border: '1px solid ' + (filter === 'pending' ? 'transparent' : 'var(--glass-border, rgba(255,255,255,0.2))'), padding: '0.35rem 0.95rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>응답 대기</button>
            <button onClick={() => setFilter('answered')} style={{ background: filter === 'answered' ? 'var(--accent-gold, #d4af37)' : 'transparent', color: filter === 'answered' ? '#111' : 'var(--text-secondary, #aaa)', border: '1px solid ' + (filter === 'answered' ? 'transparent' : 'var(--glass-border, rgba(255,255,255,0.2))'), padding: '0.35rem 0.95rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>응답됨</button>
          </div>

          {/* List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <AnimatePresence>
              {filteredPrayers.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary, #aaa)' }}>
                  해당하는 기도 제목이 없습니다.
                </motion.div>
              ) : (
                filteredPrayers.map(prayer => (
                  <motion.div
                    key={prayer.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    style={{
                      background: prayer.answered ? 'rgba(74, 222, 128, 0.08)' : 'var(--bg-secondary, #1a1a1a)',
                      padding: '1.2rem',
                      borderRadius: '14px',
                      border: `1px solid ${prayer.answered ? 'rgba(74, 222, 128, 0.35)' : 'var(--glass-border, rgba(255,255,255,0.1))'}`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.8rem' }}>
                      <div style={{ flex: 1, minWidth: 0, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                        <div style={{
                          fontSize: '1.02rem', marginBottom: '0.4rem', lineHeight: 1.55,
                          textDecoration: prayer.answered ? 'line-through' : 'none',
                          opacity: prayer.answered ? 0.8 : 1,
                        }}>
                          {prayer.text}
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary, #aaa)', flexWrap: 'wrap' }}>
                          <span>{formatDisplayDate(prayer.createdAt || prayer.dateAdded)}</span>
                          {prayer.verse && <span style={{ color: 'var(--accent-gold, #d4af37)' }}>📖 {prayer.verse}</span>}
                          {prayer.answered && <span style={{ color: '#4ade80', fontWeight: 700 }}>✅ 응답일: {formatDisplayDate(prayer.answeredAt || prayer.dateAnswered)}</span>}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.45rem', flexShrink: 0 }}>
                        <button
                          onClick={() => togglePrayerAnswered(prayer.id)}
                          title={prayer.answered ? '응답 대기로 되돌리기' : '응답 완료 체크'}
                          style={{ padding: '0.5rem', borderRadius: '50%', background: prayer.answered ? '#4ade80' : 'rgba(255,255,255,0.1)', color: prayer.answered ? '#000' : '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('이 기도 제목을 삭제하시겠습니까?')) {
                              deletePrayer(prayer.id);
                            }
                          }}
                          title="삭제"
                          style={{ padding: '0.5rem', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {prayer.answered && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.5rem', borderTop: '1px dashed rgba(74,222,128,0.25)' }}>
                        <button
                          type="button"
                          disabled={sharingId === prayer.id}
                          onClick={() => handleShareTestimony(prayer, 'prayer')}
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: '5px',
                            padding: '5px 12px', borderRadius: '18px', fontSize: '0.78rem', fontWeight: 700,
                            background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)',
                            color: 'var(--accent-gold)', cursor: 'pointer',
                          }}
                        >
                          <Sparkles size={13} />
                          {sharingId === prayer.id ? '공유 중...' : '응답 간증으로 나누기'}
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </>
      ) : (
        /* ── 오늘의 감사 일기 탭 ── */
        <>
          <div style={{
            background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.12), rgba(212, 175, 55, 0.10))',
            border: '1px solid rgba(74, 222, 128, 0.3)',
            borderRadius: '14px',
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.8rem',
          }}>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#4ade80' }}>
                🌿 오늘({todayKey.replace(/-/g, '.')}) 기록한 감사: {todayGratitudes.length}건
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                &ldquo;감사로 제사를 드리는 자가 나를 영화롭게 하나니...&rdquo; (시편 50:23)
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                누적 감사 {gratitudes.length}개
              </span>
              <button
                type="button"
                onClick={() => navigate('/gratitude')}
                style={{
                  padding: '5px 11px',
                  borderRadius: '16px',
                  border: '1px solid rgba(74, 222, 128, 0.45)',
                  background: 'rgba(74, 222, 128, 0.16)',
                  color: '#4ade80',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                🏆 익명 감사챌린지 도장판 →
              </button>
            </div>
          </div>

          <form onSubmit={handleAddGratitude} style={{ background: 'var(--bg-secondary, #1a1a1a)', padding: '1.25rem', borderRadius: '14px', marginBottom: '1.5rem', border: '1px solid var(--glass-border, rgba(255,255,255,0.1))' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <textarea
                rows={2}
                placeholder="오늘 하루 하나님께 감사한 일을 적어보세요 (예: 가족의 건강과 평안을 지켜주셔서 감사합니다)"
                value={newGratitudeText}
                onChange={(e) => setNewGratitudeText(e.target.value)}
                style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid var(--glass-border, rgba(255,255,255,0.2))', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', fontSize: '16px', resize: 'vertical', fontFamily: 'inherit' }}
              />
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="함께 붙든 말씀 (선택 · 예: 살전 5:18)"
                  value={newGratitudeVerse}
                  onChange={(e) => setNewGratitudeVerse(e.target.value)}
                  style={{ flex: '1 1 200px', padding: '0.8rem', borderRadius: '10px', border: '1px solid var(--glass-border, rgba(255,255,255,0.2))', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', fontSize: '16px' }}
                />
                <button type="submit" style={{ padding: '0.75rem 1.4rem', borderRadius: '10px', background: '#4ade80', color: '#052e16', border: 'none', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Plus size={18} /> 감사 기록하기
                </button>
              </div>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <AnimatePresence>
              {gratitudes.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary, #aaa)' }}>
                  오늘 첫 번째 감사를 기록해 보세요! 감사는 삶을 풀어내는 마스터키입니다.
                </motion.div>
              ) : (
                gratitudes.map(item => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    style={{
                      background: 'var(--bg-secondary, #1a1a1a)',
                      padding: '1.15rem 1.25rem',
                      borderRadius: '14px',
                      border: '1px solid rgba(74, 222, 128, 0.22)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.8rem' }}>
                      <div style={{ flex: 1, minWidth: 0, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                        <p style={{ margin: '0 0 0.4rem', fontSize: '1rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                          {item.text}
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-secondary, #aaa)', flexWrap: 'wrap' }}>
                          <span>{formatDisplayDate(item.dateKey || item.createdAt)}</span>
                          {item.verse && <span style={{ color: 'var(--accent-gold)' }}>📖 {item.verse}</span>}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (window.confirm('이 감사 기록을 삭제하시겠습니까?')) {
                            deleteGratitude(item.id);
                          }
                        }}
                        title="삭제"
                        style={{ padding: '0.45rem', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444', border: 'none', cursor: 'pointer', display: 'flex', flexShrink: 0 }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.45rem', borderTop: '1px dashed rgba(255,255,255,0.08)' }}>
                      <button
                        type="button"
                        disabled={sharingId === item.id}
                        onClick={() => handleShareTestimony(item, 'gratitude')}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: '5px',
                          padding: '4px 11px', borderRadius: '16px', fontSize: '0.76rem', fontWeight: 700,
                          background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.35)',
                          color: 'var(--accent-gold)', cursor: 'pointer',
                        }}
                      >
                        <Share2 size={12} />
                        {sharingId === item.id ? '공유 중...' : '익명으로 감사챌린지 나누기'}
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </>
      )}

      <footer style={{ marginTop: '3.5rem', textAlign: 'center', color: 'var(--accent-gold, #d4af37)', fontStyle: 'italic', padding: '1.5rem', borderTop: '1px solid var(--glass-border, rgba(255,255,255,0.1))' }}>
        {activeTab === 'prayer'
          ? '"주께서 내게 응답하시리로다 - 시편 86:7"'
          : '"범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라 - 살전 5:18"'}
      </footer>
    </div>
  );
};

export default Prayer;

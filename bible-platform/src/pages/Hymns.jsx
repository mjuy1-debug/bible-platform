import React, { useState, useMemo, useContext, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Music, Search, Heart, Share2, Copy, X, BookOpen, ChevronLeft, FileText, Maximize2, Minimize2 } from 'lucide-react';
import { TONGL_HYMNS, HYMN_CATEGORIES } from '../data/hymnsData';
import { WORSHIP_CREEDS, RESPONSIVE_READINGS } from '../data/worshipTextsData';
import { getHymnDisplayList } from '../utils/worshipHelpers';
import { UserContext } from '../context/UserContext';
import WorshipAccompanimentPanel from '../components/WorshipAccompanimentPanel';
import { hasCuratedHymnTrack, hasSatbHymnTrack } from '../data/worshipTracksData';

function resolveInitialNavigation(st) {
  if (!st) {
    return { activeVersion: 'old', selectedWorshipText: null, selectedHymn: null };
  }
  if (st.tab === 'worship') {
    let worshipTarget = null;
    if (st.readingNum || st.readingTitle) {
      const foundReading = st.readingNum
        ? RESPONSIVE_READINGS.find(r => Number(r.num) === Number(st.readingNum))
        : null;
      if (foundReading) {
        worshipTarget = { kind: 'reading', data: foundReading };
      } else {
        worshipTarget = {
          kind: 'reading',
          data: {
            num: st.readingNum || '-',
            title: st.readingTitle || '성시교독',
            scripture: st.readingScripture || st.readingTitle || '교독문',
            parts: [],
          },
        };
      }
    } else if (st.creedId) {
      const foundCreed = WORSHIP_CREEDS.find(c => c.id === st.creedId);
      if (foundCreed) worshipTarget = { kind: 'creed', data: foundCreed };
    }
    return { activeVersion: 'worship', selectedWorshipText: worshipTarget, selectedHymn: null };
  }
  if (st.hymnNum) {
    const n = Number(st.hymnNum);
    const alt = st.altNum ? Number(st.altNum) : null;
    const found =
      TONGL_HYMNS.find(h => h.num === n) ||
      (alt ? TONGL_HYMNS.find(h => h.newNum === alt || h.num === alt) : null) ||
      TONGL_HYMNS.find(h => h.newNum === n);
    if (found) {
      return {
        activeVersion: found.num === n ? 'old' : 'new',
        selectedWorshipText: null,
        selectedHymn: found,
      };
    }
  }
  return { activeVersion: 'old', selectedWorshipText: null, selectedHymn: null };
}

export default function Hymns() {
  const { showToast } = useContext(UserContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [handledLocationKey, setHandledLocationKey] = useState(location.key);
  const [bulletinContext, setBulletinContext] = useState(() =>
    location.state?.fromBulletin
      ? { bulletinId: location.state.bulletinId || null, bulletinTitle: location.state.bulletinTitle || '주일 주보' }
      : null
  );
  const [activeVersion, setActiveVersion] = useState(() => resolveInitialNavigation(location.state).activeVersion); // 'old' (통일찬송가) | 'new' (새찬송가) | 'worship' (교독문·신앙고백)
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [selectedHymn, setSelectedHymn] = useState(() => resolveInitialNavigation(location.state).selectedHymn);
  const [selectedWorshipText, setSelectedWorshipText] = useState(() => resolveInitialNavigation(location.state).selectedWorshipText); // { kind: 'creed' | 'reading', data }
  const [viewMode, setViewMode] = useState('score'); // 'lyrics' (가사) or 'score' (악보) - 기본 악보 보기
  const [fontSize, setFontSize] = useState(18); // 기본 18px (어르신 가독성)
  const [scoreZoom, setScoreZoom] = useState(false);
  const [scoreFullscreen, setScoreFullscreen] = useState(false);
  const [scoreLoading, setScoreLoading] = useState(false);
  const [showAccompaniment, setShowAccompaniment] = useState(false);
  const [autoPlayAccompaniment, setAutoPlayAccompaniment] = useState(false);
  const [autoScrollLyrics, setAutoScrollLyrics] = useState(true);
  const [accompStatus, setAccompStatus] = useState(null);
  const lyricRowRefs = useRef({});
  const [favoriteHymns, setFavoriteHymns] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorite_hymns') || '[]');
    } catch {
      return [];
    }
  });

  // 주보 등 외부 페이지에서 동일 경로로 다시 네비게이션한 경우 상태 동기화
  if (location.key !== handledLocationKey) {
    setHandledLocationKey(location.key);
    if (location.state) {
      const next = resolveInitialNavigation(location.state);
      setActiveVersion(next.activeVersion);
      setSelectedWorshipText(next.selectedWorshipText);
      setSelectedHymn(next.selectedHymn);
      setBulletinContext(
        location.state.fromBulletin
          ? { bulletinId: location.state.bulletinId || null, bulletinTitle: location.state.bulletinTitle || '주일 주보' }
          : null
      );
      if (next.selectedHymn) {
        setViewMode('score');
        setScoreZoom(false);
        setScoreFullscreen(false);
        setScoreLoading(true);
      }
    }
  }

  const handleReturnToBulletin = () => {
    navigate('/bulletin', {
      state: {
        reopenBulletinId: bulletinContext?.bulletinId || null,
      }
    });
  };

  const handleCloseHymnModal = () => {
    setShowAccompaniment(false);
    setAutoPlayAccompaniment(false);
    setScoreFullscreen(false);
    setAccompStatus(null);
    if (bulletinContext) {
      handleReturnToBulletin();
    } else {
      setSelectedHymn(null);
    }
  };

  const handleCloseWorshipModal = () => {
    if (bulletinContext) {
      handleReturnToBulletin();
    } else {
      setSelectedWorshipText(null);
    }
  };

  // 즐겨찾기 토글
  const toggleFavorite = (hymnNum, e) => {
    if (e) e.stopPropagation();
    let updated;
    if (favoriteHymns.includes(hymnNum)) {
      updated = favoriteHymns.filter(n => n !== hymnNum);
      if (showToast) showToast('즐겨찾기에서 제거되었습니다.');
    } else {
      updated = [...favoriteHymns, hymnNum];
      if (showToast) showToast('⭐ 즐겨찾는 찬송가에 추가되었습니다!');
    }
    setFavoriteHymns(updated);
    localStorage.setItem('favorite_hymns', JSON.stringify(updated));
  };

  // 교독문 검색 필터
  const filteredReadings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RESPONSIVE_READINGS;
    const cleanNum = q.replace(/번$/, '').trim();
    return RESPONSIVE_READINGS.filter(r =>
      String(r.num) === cleanNum ||
      r.title.toLowerCase().includes(q) ||
      r.scripture.toLowerCase().includes(q) ||
      r.parts.some(p => p.text.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // 찬송가 목록 필터링 (검색 & 카테고리)
  const filteredHymns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return TONGL_HYMNS.filter(h => {
      // 카테고리 필터
      if (selectedCategory === '⭐ 즐겨찾기') {
        if (!favoriteHymns.includes(h.num)) return false;
      } else if (selectedCategory !== '전체' && h.theme !== selectedCategory) {
        return false;
      }

      // 검색어 필터
      if (!q) return true;

      const cleanNum = q.replace(/장$/, '').trim();
      const numMatch = String(h.num) === cleanNum || String(h.newNum) === cleanNum || String(h.num) === q;
      const titleMatch = h.title.toLowerCase().includes(q) || h.title.replace(/\s+/g, '').includes(q.replace(/\s+/g, ''));
      const lyricsMatch = h.lyrics.some(line => line.toLowerCase().includes(q) || line.replace(/\s+/g, '').includes(q.replace(/\s+/g, '')));

      return numMatch || titleMatch || lyricsMatch;
    });
  }, [searchQuery, selectedCategory, favoriteHymns]);

  const navHymnList = useMemo(() => {
    if (!selectedHymn) return TONGL_HYMNS;
    return filteredHymns.some(h => h.num === selectedHymn.num) ? filteredHymns : TONGL_HYMNS;
  }, [filteredHymns, selectedHymn]);

  const navHymnIdx = selectedHymn ? navHymnList.findIndex(h => h.num === selectedHymn.num) : -1;

  const handleNavigateHymn = (delta, opts = {}) => {
    if (navHymnIdx === -1) return;
    const nextIdx = navHymnIdx + delta;
    if (nextIdx >= 0 && nextIdx < navHymnList.length) {
      const nextHymn = navHymnList[nextIdx];
      setSelectedHymn(nextHymn);
      setScoreZoom(false);
      setScoreLoading(viewMode === 'score');
      setAccompStatus(null);
      setAutoPlayAccompaniment(Boolean(opts.autoPlay));
    }
  };

  useEffect(() => {
    if (!showAccompaniment || !autoScrollLyrics || viewMode !== 'lyrics') return;
    const idx = accompStatus?.lyricIndex;
    if (idx === null || idx === undefined) return;
    const el = lyricRowRefs.current[idx];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [showAccompaniment, autoScrollLyrics, viewMode, accompStatus?.lyricIndex]);

  // 가사 복사 (각 절과 분리된 후렴을 정확하고 아름답게 포맷팅)
  const handleCopyLyrics = (hymn) => {
    let formattedText = `[통일찬송가 ${hymn.num}장 (새 ${hymn.newNum}장)] ${hymn.title}\n\n`;
    getHymnDisplayList(hymn).forEach((item) => {
      if (item.type === 'chorus') {
        formattedText += `[후렴] ${item.text}\n\n`;
      } else if (item.type === 'intro') {
        formattedText += `[도입] ${item.text}\n\n`;
      } else {
        formattedText += `${item.text}\n`;
      }
    });
    formattedText += `벧엘교회 말씀묵상 앱`;
    navigator.clipboard.writeText(formattedText.trim());
    if (showToast) showToast('가사가 클립보드에 복사되었습니다! 📋');
  };

  // 카카오톡 공유
  const handleShareKakao = (hymn) => {
    let shareText = `🎵 [통일찬송가 ${hymn.num}장 (새 ${hymn.newNum}장)] ${hymn.title}\n\n${hymn.lyrics[0] || ''}\n`;
    if (hymn.chorus) {
      shareText += `[후렴] ${hymn.chorus}\n`;
    }
    shareText += `...\n벧엘교회 말씀묵상에서 찬양 가사를 확인해보세요!`;

    if (navigator.share) {
      navigator.share({
        title: `찬송가 ${hymn.num}장 - ${hymn.title}`,
        text: shareText,
        url: window.location.href,
      }).catch(() => {});
    } else {
      handleCopyLyrics(hymn);
    }
  };

  return (
    <div style={{ paddingBottom: '3rem', maxWidth: '880px', margin: '0 auto' }}>
      {/* 주보에서 진입한 경우 상단 원클릭 복귀 배너 */}
      {bulletinContext && (
        <button
          type="button"
          onClick={handleReturnToBulletin}
          style={{
            width: '100%',
            marginBottom: '1rem',
            padding: '10px 14px',
            borderRadius: '14px',
            border: '1px solid rgba(212,175,55,0.45)',
            background: 'linear-gradient(135deg, rgba(212,175,55,0.16), rgba(212,175,55,0.06))',
            color: 'var(--accent-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.88rem',
            textAlign: 'left',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ChevronLeft size={18} />
            <span>방금 보던 주보로 돌아가기</span>
          </span>
          <span style={{ fontSize: '0.75rem', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <FileText size={13} /> 다음 예배 순서 보기
          </span>
        </button>
      )}

      {/* 1. 상단 타이틀 & 소개 문구 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ flex: '1 1 280px', minWidth: 0 }}>
          <h1 style={{ fontSize: 'clamp(1.4rem, 4.5vw, 1.8rem)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)', margin: 0, lineHeight: 1.2 }}>
            <Music color="var(--accent-gold)" /> 찬송가
          </h1>
          <p style={{ fontSize: 'clamp(0.82rem, 2.5vw, 0.88rem)', color: 'var(--text-secondary)', marginTop: '0.4rem', lineHeight: 1.55, wordBreak: 'keep-all', overflowWrap: 'break-word', margin: '6px 0 0 0' }}>
            벧엘교회에서 부르는 통일찬송가(구찬송가 558장)와 새찬송가 대조 뷰어입니다.
          </p>
        </div>

        {/* 찬송가 & 예배 예식문 선택 탭 */}
        <div style={{
          display: 'flex', background: 'var(--bg-secondary)', padding: '4px',
          borderRadius: '24px', border: '1px solid var(--glass-border)', flexWrap: 'wrap', gap: '4px'
        }}>
          <button
            onClick={() => setActiveVersion('old')}
            style={{
              padding: '6px 12px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              background: activeVersion === 'old' ? 'var(--accent-gold)' : 'transparent',
              color: activeVersion === 'old' ? '#111' : 'var(--text-secondary)',
              fontWeight: 700, fontSize: '0.78rem', transition: 'all 0.2s'
            }}
          >
            구찬송가 (통일)
          </button>
          <button
            onClick={() => setActiveVersion('new')}
            style={{
              padding: '6px 12px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              background: activeVersion === 'new' ? 'var(--accent-gold)' : 'transparent',
              color: activeVersion === 'new' ? '#111' : 'var(--text-secondary)',
              fontWeight: 700, fontSize: '0.78rem', transition: 'all 0.2s'
            }}
          >
            새찬송가 (대조)
          </button>
          <button
            onClick={() => setActiveVersion('worship')}
            style={{
              padding: '6px 12px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              background: activeVersion === 'worship' ? 'var(--accent-gold)' : 'transparent',
              color: activeVersion === 'worship' ? '#111' : 'var(--text-secondary)',
              fontWeight: 700, fontSize: '0.78rem', transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: '4px'
            }}
          >
            <BookOpen size={13} /> 교독문 · 신앙고백
          </button>
        </div>
      </div>

      {/* 2. 빠른 검색창 */}
      <div style={{
        position: 'relative', marginBottom: '1rem', background: 'var(--bg-secondary)',
        borderRadius: '14px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', padding: '0 1rem'
      }}>
        <Search size={18} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={activeVersion === 'worship'
            ? '교독문 번호(예: 24), 성경(시편 100편), 제목 검색...'
            : '장수 번호(예: 405, 28), 제목(나 같은 죄인), 가사 검색...'}
          style={{
            width: '100%', padding: '0.9rem 0.8rem', background: 'transparent',
            border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: '0.95rem'
          }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {activeVersion === 'worship' ? (
        /* ── 교독문 · 사도신경 · 주기도문 · 십계명 뷰 ── */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* 기본 신앙고백 & 예식문 */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-gold)', margin: '0 0 0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🙏 예배 기본 예식문 (큰 글씨 보기)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
              {WORSHIP_CREEDS.map(creed => (
                <motion.div
                  key={creed.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedWorshipText({ kind: 'creed', data: creed })}
                  style={{
                    background: 'linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.03))',
                    border: '1px solid rgba(212,175,55,0.35)',
                    borderRadius: '14px',
                    padding: '14px 16px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '4px' }}>
                    {creed.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {creed.subtitle}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 성시교독 (교독문) */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              📖 성시교독 (교독문 {filteredReadings.length}편)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '10px' }}>
              {filteredReadings.map(reading => (
                <motion.div
                  key={reading.num}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedWorshipText({ kind: 'reading', data: reading })}
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '12px',
                    padding: '12px 14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: 'rgba(168,85,247,0.14)', border: '1px solid rgba(168,85,247,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: 800, color: '#c084fc', flexShrink: 0
                  }}>
                    {reading.num}번
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ margin: 0, fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {reading.title}
                    </h4>
                    <p style={{ margin: '2px 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      {reading.scripture} · {reading.parts.length}절 교독
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            {filteredReadings.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-secondary)' }}>
                검색된 교독문이 없습니다.
              </div>
            )}
          </div>
        </div>
      ) : (
      <>
      {/* 3. 주제별 카테고리 칩 */}
      <div style={{
        display: 'flex', gap: '0.45rem', overflowX: 'auto', paddingBottom: '0.6rem',
        marginBottom: '1rem', scrollbarWidth: 'none'
      }}>
        <button
          onClick={() => setSelectedCategory('⭐ 즐겨찾기')}
          style={{
            padding: '6px 14px', borderRadius: '18px', border: '1px solid var(--accent-gold)',
            background: selectedCategory === '⭐ 즐겨찾기' ? 'var(--accent-gold)' : 'rgba(212,175,55,0.1)',
            color: selectedCategory === '⭐ 즐겨찾기' ? '#111' : 'var(--accent-gold)',
            fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0
          }}
        >
          ⭐ 즐겨찾기 ({favoriteHymns.length})
        </button>
        {HYMN_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '6px 13px', borderRadius: '18px',
              background: selectedCategory === cat ? 'var(--accent-gold)' : 'rgba(255,255,255,0.05)',
              color: selectedCategory === cat ? '#111' : 'var(--text-secondary)',
              border: selectedCategory === cat ? 'none' : '1px solid var(--glass-border)',
              fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
              transition: 'all 0.15s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. 찬송가 목록 그리드 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '10px' }}>
        {filteredHymns.map((hymn) => {
          const isFav = favoriteHymns.includes(hymn.num);
          const primaryNum = activeVersion === 'old' ? hymn.num : hymn.newNum;
          const secondaryNum = activeVersion === 'old' ? `새 ${hymn.newNum}장` : `구 ${hymn.num}장`;

          return (
            <motion.div
              key={hymn.num}
              whileHover={{ scale: 1.01 }}
              onClick={() => {
                setSelectedHymn(hymn);
                setViewMode('score');
                setScoreZoom(false);
                setScoreFullscreen(false);
                setScoreLoading(true);
              }}
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '14px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'border-color 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-gold)'}
              onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                {/* 장수 배지 */}
                <div style={{
                  width: '46px', height: '46px', borderRadius: '12px',
                  background: 'rgba(212, 175, 55, 0.12)', border: '1px solid rgba(212, 175, 55, 0.3)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--accent-gold)' }}>
                    {primaryNum}장
                  </span>
                  <span style={{ fontSize: '9px', color: 'var(--text-secondary)', marginTop: '-1px' }}>
                    {secondaryNum}
                  </span>
                </div>

                {/* 찬송가 제목 & 가사 미리보기 */}
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
                    <h4 style={{ margin: 0, fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {hymn.title}
                    </h4>
                    {hasSatbHymnTrack(hymn.num) ? (
                      <span style={{ flexShrink: 0, fontSize: '10px', fontWeight: 800, padding: '1px 6px', borderRadius: '8px', background: 'rgba(74, 222, 128, 0.16)', color: '#4ade80', border: '1px solid rgba(74, 222, 128, 0.35)' }}>
                        🎼 원곡반주
                      </span>
                    ) : hasCuratedHymnTrack(hymn.num) ? (
                      <span style={{ flexShrink: 0, fontSize: '10px', fontWeight: 800, padding: '1px 6px', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.16)', color: '#7dd3fc', border: '1px solid rgba(56, 189, 248, 0.35)' }}>
                        🎹 코드반주
                      </span>
                    ) : null}
                  </div>
                  <p style={{ margin: '3px 0 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {hymn.lyrics[0] ? hymn.lyrics[0].replace(/^[0-9]\.\s*/, '') : hymn.engTitle}
                  </p>
                </div>
              </div>

              {/* 즐겨찾기 버튼 */}
              <button
                onClick={(e) => toggleFavorite(hymn.num, e)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: isFav ? '#ef4444' : 'var(--text-secondary)',
                  padding: '6px', display: 'flex', alignItems: 'center', flexShrink: 0
                }}
              >
                <Heart size={18} fill={isFav ? '#ef4444' : 'none'} />
              </button>
            </motion.div>
          );
        })}
      </div>

      {filteredHymns.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
          <Music size={40} style={{ opacity: 0.3, marginBottom: '0.8rem' }} />
          <p style={{ margin: 0, fontSize: '0.95rem' }}>검색 결과가 없습니다.</p>
          <p style={{ margin: '4px 0 0', fontSize: '0.8rem' }}>장수 번호나 찬송가 제목을 다시 확인해주세요.</p>
        </div>
      )}
      </>
      )}

      {/* 5. 찬송가 가사 상세 모달 */}
      <AnimatePresence>
        {selectedHymn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.82)', zIndex: 1100,
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              padding: viewMode === 'score' ? '6px' : '16px', backdropFilter: 'blur(6px)'
            }}
            onClick={handleCloseHymnModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--glass-border)',
                borderRadius: viewMode === 'score' ? '14px' : '20px',
                width: '100%', maxWidth: viewMode === 'score' ? '960px' : '640px',
                maxHeight: viewMode === 'score' ? '96vh' : '90vh',
                height: viewMode === 'score' ? '96vh' : 'auto',
                display: 'flex', flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                overflow: 'hidden'
              }}
            >
              {/* 모달 상단 헤더 */}
              <div style={{
                padding: viewMode === 'score' ? '10px 14px' : '16px 20px', borderBottom: '1px solid var(--glass-border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(255,255,255,0.02)'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      background: 'var(--accent-gold)', color: '#111', fontWeight: 800,
                      fontSize: '12px', padding: '2px 8px', borderRadius: '6px'
                    }}>
                      통일 {selectedHymn.num}장
                    </span>
                    <span style={{
                      background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)',
                      fontSize: '11px', padding: '2px 8px', borderRadius: '6px'
                    }}>
                      새찬송가 {selectedHymn.newNum}장
                    </span>
                  </div>
                  <h3 style={{ margin: '6px 0 0', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {selectedHymn.title}
                  </h3>
                  <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {selectedHymn.engTitle} • {selectedHymn.theme}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {bulletinContext && (
                    <button
                      type="button"
                      onClick={handleReturnToBulletin}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '5px 10px',
                        borderRadius: '14px',
                        background: 'var(--accent-gold)',
                        color: '#111',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <ChevronLeft size={14} /> 주보로
                    </button>
                  )}
                  <button
                    onClick={handleCloseHymnModal}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px' }}
                  >
                    <X size={22} />
                  </button>
                </div>
              </div>

              {/* 모달 툴바 (가사/악보 전환 & 폰트 조절 & 기능 버튼) */}
              <div style={{
                padding: '10px 20px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--glass-border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px'
              }}>
                {/* 가사 / 악보 모드 전환 버튼 */}
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: '18px', padding: '3px', border: '1px solid var(--glass-border)' }}>
                  <button
                    onClick={() => setViewMode('lyrics')}
                    style={{
                      padding: '4px 12px', borderRadius: '14px', border: 'none', cursor: 'pointer',
                      background: viewMode === 'lyrics' ? 'var(--accent-gold)' : 'transparent',
                      color: viewMode === 'lyrics' ? '#111' : 'var(--text-secondary)',
                      fontWeight: 700, fontSize: '12px', transition: 'all 0.2s'
                    }}
                  >
                    📝 가사 보기
                  </button>
                  <button
                    onClick={() => { setViewMode('score'); setScoreLoading(true); }}
                    style={{
                      padding: '4px 12px', borderRadius: '14px', border: 'none', cursor: 'pointer',
                      background: viewMode === 'score' ? 'var(--accent-gold)' : 'transparent',
                      color: viewMode === 'score' ? '#111' : 'var(--text-secondary)',
                      fontWeight: 700, fontSize: '12px', transition: 'all 0.2s'
                    }}
                  >
                    🎼 악보 보기
                  </button>
                </div>

                {/* 반주 재생 토글 버튼 */}
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlayAccompaniment(false);
                    setShowAccompaniment(prev => !prev);
                  }}
                  style={{
                    padding: '5px 12px', borderRadius: '16px',
                    border: `1px solid ${showAccompaniment ? '#4ade80' : 'rgba(212,175,55,0.45)'}`,
                    background: showAccompaniment ? 'rgba(74, 222, 128, 0.2)' : 'rgba(212, 175, 55, 0.14)',
                    color: showAccompaniment ? '#4ade80' : 'var(--accent-gold)',
                    fontWeight: 800, fontSize: '12px', cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', gap: '4px'
                  }}
                >
                  🎹 {showAccompaniment ? '반주 닫기' : '반주 재생'}
                </button>

                {/* 가사 모드일 때: 폰트 조절 */}
                {viewMode === 'lyrics' ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>글자 크기:</span>
                    <button
                      onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
                      style={{ padding: '2px 8px', borderRadius: '6px', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '12px' }}
                    >
                      가-
                    </button>
                    <span style={{ fontSize: '12px', fontWeight: 700, minWidth: '32px', textAlign: 'center' }}>
                      {fontSize}px
                    </span>
                    <button
                      onClick={() => setFontSize(prev => Math.min(30, prev + 2))}
                      style={{ padding: '2px 8px', borderRadius: '6px', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '12px' }}
                    >
                      가+
                    </button>
                  </div>
                ) : (
                  /* 악보 모드일 때: 확대 및 전체화면 토글 */
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setScoreZoom(!scoreZoom)}
                      style={{
                        padding: '4px 10px', borderRadius: '14px',
                        background: scoreZoom ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                        color: scoreZoom ? '#111' : 'var(--text-primary)',
                        border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      {scoreZoom ? '🔍 화면 맞춤' : '🔍 악보 확대'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScoreFullscreen(true)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '4px 10px', borderRadius: '14px',
                        background: 'rgba(56, 189, 248, 0.18)',
                        color: '#7dd3fc',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        fontSize: '12px', fontWeight: 700, cursor: 'pointer'
                      }}
                    >
                      <Maximize2 size={12} /> 전체화면
                    </button>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '6px' }}>
                  {viewMode === 'lyrics' ? (
                    <button
                      onClick={() => handleCopyLyrics(selectedHymn)}
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '14px', background: 'rgba(255,255,255,0.08)', border: 'none', color: 'var(--text-primary)', fontSize: '12px', cursor: 'pointer' }}
                    >
                      <Copy size={13} /> 복사
                    </button>
                  ) : (
                    <a
                      href={`${import.meta.env.BASE_URL}hymn-scores/hymn${String(selectedHymn.num).padStart(3, '0')}.png`}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={`통일찬송가_${selectedHymn.num}장_${selectedHymn.title}.png`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '14px', background: 'rgba(255,255,255,0.08)', border: 'none', color: 'var(--text-primary)', fontSize: '12px', textDecoration: 'none', cursor: 'pointer' }}
                    >
                      악보 저장 ↗
                    </a>
                  )}
                  <button
                    onClick={() => handleShareKakao(selectedHymn)}
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '14px', background: 'var(--accent-gold)', border: 'none', color: '#111', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    <Share2 size={13} /> 공유
                  </button>
                </div>
              </div>

              {/* 🎹 피아노/워십 반주 엔진 컨트롤 영역 (가사 모드에서는 상단 고정, 악보 모드에서는 본문과 함께 스크롤되어 악보 가림 방지) */}
              {showAccompaniment && viewMode === 'lyrics' && (
                <div style={{ padding: '12px 16px 2px', maxHeight: '46vh', overflowY: 'auto', borderBottom: '1px solid var(--glass-border)' }}>
                  <WorshipAccompanimentPanel
                    kind="hymn"
                    songItem={selectedHymn}
                    onPrevSong={(opts) => handleNavigateHymn(-1, opts)}
                    onNextSong={(opts) => handleNavigateHymn(1, opts)}
                    hasPrev={navHymnIdx > 0}
                    hasNext={navHymnIdx !== -1 && navHymnIdx < navHymnList.length - 1}
                    autoPlayOnLoad={autoPlayAccompaniment}
                    onSectionChange={setAccompStatus}
                    autoScrollLyrics={autoScrollLyrics}
                    onToggleAutoScrollLyrics={() => setAutoScrollLyrics(prev => !prev)}
                    showToast={showToast}
                  />
                </div>
              )}

              {/* 모달 본문 영역 (가사 또는 악보 이미지) */}
              {viewMode === 'lyrics' ? (
                <div style={{
                  padding: '24px 20px', overflowY: 'auto', flex: 1,
                  lineHeight: 1.8, wordBreak: 'keep-all', overflowWrap: 'break-word',
                  fontSize: `${fontSize}px`, color: 'var(--text-primary)'
                }}>
                  {getHymnDisplayList(selectedHymn).map((item, idx) => {
                    const isChorus = item.type === 'chorus';
                    const isActiveLyric = showAccompaniment && accompStatus?.state === 'playing' && accompStatus?.lyricIndex === idx;
                    return (
                      <div
                        key={idx}
                        ref={(el) => { lyricRowRefs.current[idx] = el; }}
                        style={{
                          marginBottom: isChorus ? '1.5rem' : '0.6rem',
                          padding: isChorus ? '12px 16px' : '10px 16px',
                          borderRadius: '12px',
                          background: isActiveLyric
                            ? 'rgba(74, 222, 128, 0.14)'
                            : isChorus
                            ? 'rgba(212, 175, 55, 0.09)'
                            : 'rgba(255,255,255,0.02)',
                          borderLeft: `4px solid ${isActiveLyric ? '#4ade80' : isChorus ? 'var(--accent-gold)' : 'rgba(255,255,255,0.2)'}`,
                          boxShadow: isActiveLyric ? '0 0 0 1px rgba(74,222,128,0.4)' : isChorus ? '0 2px 8px rgba(0,0,0,0.15)' : 'none',
                          transition: 'all 0.25s ease'
                        }}>
                        {isChorus ? (
                          <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '6px',
                            padding: '2px 8px', borderRadius: '10px',
                            background: 'rgba(212, 175, 55, 0.2)', border: '1px solid rgba(212, 175, 55, 0.4)',
                            fontSize: `${Math.max(11, fontSize - 5)}px`,
                            fontWeight: 800, color: 'var(--accent-gold)',
                            letterSpacing: '0.05em'
                          }}>
                            ♪ [후렴]
                          </div>
                        ) : item.type === 'intro' ? (
                          <div style={{
                            display: 'inline-block', marginBottom: '4px',
                            padding: '1px 7px', borderRadius: '6px',
                            background: 'rgba(168, 85, 247, 0.18)',
                            fontSize: `${Math.max(11, fontSize - 5)}px`,
                            fontWeight: 700, color: '#c084fc'
                          }}>
                            도입
                          </div>
                        ) : (
                          /* 일반 절의 경우 절 번호 하이라이트 */
                          item.text.match(/^(\d+)\.\s*/) && (
                            <div style={{
                              display: 'inline-block', marginBottom: '4px',
                              padding: '1px 7px', borderRadius: '6px',
                              background: 'rgba(255,255,255,0.08)',
                              fontSize: `${Math.max(11, fontSize - 5)}px`,
                              fontWeight: 700, color: 'var(--text-secondary)'
                            }}>
                              {item.text.match(/^(\d+)\./)[1]}절
                            </div>
                          )
                        )}
                        <p style={{
                          margin: 0,
                          whiteSpace: 'pre-wrap',
                          color: isChorus ? 'var(--text-primary)' : 'var(--text-primary)',
                          fontStyle: isChorus ? 'italic' : 'normal',
                          fontWeight: isChorus ? 500 : 400
                        }}>
                          {/* 절 번호가 뱃지로 표시되었으면 본문에서는 숫자. 제거하거나 깔끔하게 표시 */}
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* 🎼 악보 이미지 뷰어 (여백 최소화·잘림 없는 전체 스크롤 + 탭 시 전체화면) */
                <div style={{
                  padding: '8px 6px 18px',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  flex: 1,
                  background: '#0d0d0d',
                  WebkitOverflowScrolling: 'touch',
                }}>
                  {showAccompaniment && (
                    <div style={{ marginBottom: '10px', padding: '0 4px' }}>
                      <WorshipAccompanimentPanel
                        kind="hymn"
                        songItem={selectedHymn}
                        onPrevSong={(opts) => handleNavigateHymn(-1, opts)}
                        onNextSong={(opts) => handleNavigateHymn(1, opts)}
                        hasPrev={navHymnIdx > 0}
                        hasNext={navHymnIdx !== -1 && navHymnIdx < navHymnList.length - 1}
                        autoPlayOnLoad={autoPlayAccompaniment}
                        onSectionChange={setAccompStatus}
                        autoScrollLyrics={autoScrollLyrics}
                        onToggleAutoScrollLyrics={() => setAutoScrollLyrics(prev => !prev)}
                        showToast={showToast}
                      />
                    </div>
                  )}
                  {showAccompaniment && accompStatus?.sectionLabel && (
                    <div style={{
                      width: '100%', maxWidth: '640px', margin: '0 auto 8px', padding: '7px 12px',
                      borderRadius: '10px', background: 'rgba(74, 222, 128, 0.14)', border: '1px solid rgba(74, 222, 128, 0.35)',
                      color: '#4ade80', fontSize: '12px', fontWeight: 800, textAlign: 'center'
                    }}>
                      🎵 현재 연주 위치: {accompStatus.sectionLabel} ({accompStatus.currentBar}/{accompStatus.totalBars}마디)
                    </div>
                  )}
                  {/* 로딩 스켈레톤 */}
                  {scoreLoading && (
                    <div style={{
                      width: '100%', borderRadius: '12px', padding: '16px',
                      background: '#1a1a1a', boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                      display: 'flex', flexDirection: 'column', gap: '10px',
                      animation: 'pulse 1.5s ease-in-out infinite'
                    }}>
                      <style>{`
                        @keyframes skeletonPulse {
                          0%, 100% { opacity: 0.4; }
                          50% { opacity: 1; }
                        }
                      `}</style>
                      <div style={{ height: '18px', width: '60%', borderRadius: '6px', background: 'linear-gradient(90deg, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0.4) 50%, rgba(212,175,55,0.2) 100%)', backgroundSize: '200% 100%', animation: 'skeletonPulse 1.4s ease-in-out infinite' }} />
                      {[1,2,3,4,5,6,7].map(i => (
                        <div key={i} style={{
                          height: i % 3 === 0 ? '40px' : '22px',
                          width: i === 7 ? '75%' : '100%',
                          borderRadius: '6px',
                          background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0.04) 100%)',
                          backgroundSize: '200% 100%',
                          animation: `skeletonPulse ${1.2 + i * 0.08}s ease-in-out infinite`,
                          animationDelay: `${i * 0.07}s`
                        }} />
                      ))}
                      <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '12px', color: 'rgba(212,175,55,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-gold)', animation: 'skeletonPulse 0.8s ease-in-out infinite' }} />
                        악보 이미지 불러오는 중…
                      </div>
                    </div>
                  )}

                  {/* 실제 악보 이미지 (좌우 잘림 방지를 위해 block 래퍼로 감싸 좌우 끝까지 자연스럽게 스크롤) */}
                  <div style={{
                    display: scoreLoading ? 'none' : 'block',
                    width: '100%',
                    overflowX: scoreZoom ? 'auto' : 'hidden',
                    WebkitOverflowScrolling: 'touch',
                  }}>
                    <div
                      onClick={() => setScoreFullscreen(true)}
                      title="눌러서 전체화면으로 악보 보기"
                      style={{
                        background: '#ffffff',
                        borderRadius: '8px',
                        padding: '4px',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                        width: scoreZoom ? '160%' : '100%',
                        margin: '0 auto',
                        transition: 'width 0.25s ease',
                        cursor: 'zoom-in',
                      }}
                    >
                      <img
                        key={`score-${selectedHymn.num}`}
                        src={`${import.meta.env.BASE_URL}hymn-scores/hymn${String(selectedHymn.num).padStart(3, '0')}.png`}
                        alt={`통일찬송가 ${selectedHymn.num}장 악보`}
                        style={{
                          width: '100%',
                          height: 'auto',
                          display: 'block',
                          borderRadius: '4px',
                          opacity: 0,
                          transition: 'opacity 0.35s ease'
                        }}
                        loading="eager"
                        onLoad={(e) => {
                          setScoreLoading(false);
                          e.currentTarget.style.opacity = '1';
                        }}
                        onError={(e) => {
                          const fallbackUrl = `https://wsrv.nl/?url=http%3A%2F%2Fwww.holybible.or.kr%2FHYMN%2FHYMN_SCR%2F${String(selectedHymn.num).padStart(3, '0')}.jpg&output=jpg&n=-1`;
                          if (!e.currentTarget.dataset.fallbackStep) {
                            e.currentTarget.dataset.fallbackStep = '1';
                            e.currentTarget.src = fallbackUrl;
                          } else {
                            e.currentTarget.onerror = null;
                            setScoreLoading(false);
                            e.currentTarget.parentElement.innerHTML = `<div style="padding:20px;color:#666;font-size:13px;text-align:center"><p>악보를 불러올 수 없습니다.<br/><a href="http://www.holybible.or.kr/HYMN/HYMN_SCR/${String(selectedHymn.num).padStart(3, '0')}.jpg" target="_blank" rel="noopener noreferrer" style="color:#4a9eff">원본 이미지 보기 ↗</a></p></div>`;
                          }
                        }}
                      />
                    </div>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '11.5px', marginTop: '10px', textAlign: 'center', display: scoreLoading ? 'none' : 'block' }}>
                    💡 악보를 터치하거나 <strong>[전체화면]</strong>을 누르면 화면 가득 전체 악보를 보실 수 있습니다.
                  </p>
                </div>
              )}

              {/* 하단 닫기 바 */}
              <div style={{ padding: '12px 20px', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  onClick={() => toggleFavorite(selectedHymn.num)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: favoriteHymns.includes(selectedHymn.num) ? '#ef4444' : 'var(--text-secondary)',
                    fontSize: '13px', fontWeight: 600
                  }}
                >
                  <Heart size={16} fill={favoriteHymns.includes(selectedHymn.num) ? '#ef4444' : 'none'} />
                  {favoriteHymns.includes(selectedHymn.num) ? '즐겨찾기 됨' : '즐겨찾기 추가'}
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {bulletinContext ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedHymn(null)}
                        style={{ padding: '6px 12px', borderRadius: '16px', background: 'rgba(255,255,255,0.08)', border: 'none', color: 'var(--text-secondary)', fontSize: '12px', cursor: 'pointer', fontWeight: 600 }}
                      >
                        전체 목록
                      </button>
                      <button
                        type="button"
                        onClick={handleReturnToBulletin}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '7px 16px', borderRadius: '16px', background: 'var(--accent-gold)', border: 'none', color: '#111', fontSize: '13px', cursor: 'pointer', fontWeight: 800 }}
                      >
                        <ChevronLeft size={15} /> 주보로 돌아가기
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setSelectedHymn(null)}
                      style={{ padding: '6px 18px', borderRadius: '16px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'var(--text-primary)', fontSize: '13px', cursor: 'pointer', fontWeight: 600 }}
                    >
                      닫기
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 찬송가 악보 전체화면 라이트박스 */}
      {selectedHymn && scoreFullscreen && (
        <div
          onClick={() => setScoreFullscreen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2500,
            background: '#090b10',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '10px 14px',
              background: 'rgba(15, 23, 42, 0.95)',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              flexShrink: 0,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span style={{ color: 'var(--accent-gold)', fontWeight: 800, fontSize: '13px' }}>
                {selectedHymn.num}장
              </span>{' '}
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '13.5px' }}>
                {selectedHymn.title}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setScoreZoom((z) => !z)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: scoreZoom ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                  color: scoreZoom ? '#111' : '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {scoreZoom ? '화면 맞춤' : '160% 확대'}
              </button>
              <button
                type="button"
                onClick={() => setScoreFullscreen(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '5px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'rgba(255,255,255,0.16)',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Minimize2 size={13} /> 닫기
              </button>
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              flex: 1,
              overflowY: 'auto',
              overflowX: scoreZoom ? 'auto' : 'hidden',
              padding: '6px',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: '6px',
                padding: '4px',
                width: scoreZoom ? '160%' : '100%',
                maxWidth: scoreZoom ? 'none' : '980px',
                margin: '0 auto',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}hymn-scores/hymn${String(selectedHymn.num).padStart(3, '0')}.png`}
                alt={`통일찬송가 ${selectedHymn.num}장 전체화면 악보`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallbackStep) {
                    e.currentTarget.dataset.fallbackStep = '1';
                    e.currentTarget.src = `https://wsrv.nl/?url=http%3A%2F%2Fwww.holybible.or.kr%2FHYMN%2FHYMN_SCR%2F${String(selectedHymn.num).padStart(3, '0')}.jpg&output=jpg&n=-1`;
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* 6. 교독문 / 신앙고백 상세 모달 */}
      <AnimatePresence>
        {selectedWorshipText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              backgroundColor: 'rgba(0,0,0,0.78)', zIndex: 1150,
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              padding: '16px', backdropFilter: 'blur(6px)'
            }}
            onClick={handleCloseWorshipModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--glass-border)',
                borderRadius: '20px',
                width: '100%', maxWidth: '640px',
                maxHeight: '90vh',
                display: 'flex', flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                overflow: 'hidden'
              }}
            >
              {/* 헤더 */}
              <div style={{
                padding: '16px 20px', borderBottom: '1px solid var(--glass-border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(255,255,255,0.02)'
              }}>
                <div>
                  <span style={{
                    background: selectedWorshipText.kind === 'creed' ? 'var(--accent-gold)' : '#a855f7',
                    color: selectedWorshipText.kind === 'creed' ? '#111' : '#fff',
                    fontWeight: 800, fontSize: '12px', padding: '2px 8px', borderRadius: '6px'
                  }}>
                    {selectedWorshipText.kind === 'creed'
                      ? '예배 예식문'
                      : `교독문 ${selectedWorshipText.data.num}번`}
                  </span>
                  <h3 style={{ margin: '6px 0 0', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {selectedWorshipText.data.title}
                  </h3>
                  <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {selectedWorshipText.kind === 'creed'
                      ? selectedWorshipText.data.subtitle
                      : selectedWorshipText.data.scripture}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {bulletinContext && (
                    <button
                      type="button"
                      onClick={handleReturnToBulletin}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '5px 10px',
                        borderRadius: '14px',
                        background: 'var(--accent-gold)',
                        color: '#111',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <ChevronLeft size={14} /> 주보로
                    </button>
                  )}
                  <button
                    onClick={handleCloseWorshipModal}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px' }}
                  >
                    <X size={22} />
                  </button>
                </div>
              </div>

              {/* 폰트 조절 + 복사 툴바 */}
              <div style={{
                padding: '10px 20px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--glass-border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>글자 크기:</span>
                  <button
                    onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
                    style={{ padding: '2px 8px', borderRadius: '6px', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '12px' }}
                  >
                    가-
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 700, minWidth: '32px', textAlign: 'center' }}>{fontSize}px</span>
                  <button
                    onClick={() => setFontSize(prev => Math.min(30, prev + 2))}
                    style={{ padding: '2px 8px', borderRadius: '6px', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '12px' }}
                  >
                    가+
                  </button>
                </div>

                <button
                  onClick={() => {
                    const text = selectedWorshipText.kind === 'creed'
                      ? `[${selectedWorshipText.data.title}]\n\n${selectedWorshipText.data.lines.join('\n')}`
                      : `[교독문 ${selectedWorshipText.data.num}번 - ${selectedWorshipText.data.title} (${selectedWorshipText.data.scripture})]\n\n` +
                        selectedWorshipText.data.parts.map(p => `${p.role}: ${p.text}`).join('\n\n');
                    navigator.clipboard.writeText(text);
                    if (showToast) showToast('클립보드에 복사되었습니다! 📋');
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '14px', background: 'rgba(255,255,255,0.08)', border: 'none', color: 'var(--text-primary)', fontSize: '12px', cursor: 'pointer' }}
                >
                  <Copy size={13} /> 복사
                </button>
              </div>

              {/* 본문 */}
              <div style={{
                padding: '22px 20px', overflowY: 'auto', flex: 1,
                lineHeight: 1.85, wordBreak: 'keep-all', fontSize: `${fontSize}px`, color: 'var(--text-primary)'
              }}>
                {selectedWorshipText.kind === 'creed' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {selectedWorshipText.data.lines.map((line, i) => (
                      <p key={i} style={{
                        margin: 0, padding: '8px 12px', borderRadius: '10px',
                        background: 'rgba(255,255,255,0.025)',
                        borderLeft: '3px solid var(--accent-gold)'
                      }}>
                        {line}
                      </p>
                    ))}
                  </div>
                ) : selectedWorshipText.data.parts?.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {selectedWorshipText.data.parts.map((part, i) => {
                      const isCongregation = part.role === '회중';
                      const isAll = part.role === '다같이';
                      return (
                        <div key={i} style={{
                          padding: '12px 15px',
                          borderRadius: '12px',
                          background: isAll
                            ? 'rgba(212,175,55,0.12)'
                            : isCongregation
                              ? 'rgba(168,85,247,0.08)'
                              : 'rgba(255,255,255,0.025)',
                          borderLeft: `4px solid ${isAll ? 'var(--accent-gold)' : isCongregation ? '#c084fc' : 'rgba(255,255,255,0.28)'}`
                        }}>
                          <span style={{
                            display: 'inline-block',
                            fontSize: `${Math.max(11, fontSize - 5)}px`,
                            fontWeight: 800,
                            padding: '1px 8px',
                            borderRadius: '8px',
                            marginBottom: '5px',
                            background: isAll
                              ? 'rgba(212,175,55,0.22)'
                              : isCongregation
                                ? 'rgba(168,85,247,0.22)'
                                : 'rgba(255,255,255,0.1)',
                            color: isAll ? 'var(--accent-gold)' : isCongregation ? '#d8b4fe' : 'var(--text-secondary)'
                          }}>
                            {part.role}
                          </span>
                          <p style={{ margin: 0, fontWeight: isCongregation || isAll ? 600 : 400 }}>
                            {part.text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '28px 12px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    해당 번호의 교독문 본문이 기본 목록에 없습니다. 창을 닫고 교독문 전체 목록에서 찾아보실 수 있습니다.
                  </div>
                )}
              </div>

              <div style={{ padding: '12px 20px', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                {bulletinContext ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setSelectedWorshipText(null)}
                      style={{ padding: '6px 12px', borderRadius: '16px', background: 'rgba(255,255,255,0.08)', border: 'none', color: 'var(--text-secondary)', fontSize: '12px', cursor: 'pointer', fontWeight: 600 }}
                    >
                      전체 목록
                    </button>
                    <button
                      type="button"
                      onClick={handleReturnToBulletin}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '7px 16px', borderRadius: '16px', background: 'var(--accent-gold)', border: 'none', color: '#111', fontSize: '13px', cursor: 'pointer', fontWeight: 800 }}
                    >
                      <ChevronLeft size={15} /> 주보로 돌아가기
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setSelectedWorshipText(null)}
                    style={{ padding: '6px 18px', borderRadius: '16px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'var(--text-primary)', fontSize: '13px', cursor: 'pointer', fontWeight: 600 }}
                  >
                    닫기
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 찬송가 악보 전체화면 라이트박스 */}
      {selectedHymn && scoreFullscreen && (
        <div
          onClick={() => setScoreFullscreen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2500,
            background: '#090b10',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '10px 14px',
              background: 'rgba(15, 23, 42, 0.95)',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              flexShrink: 0,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span style={{ color: 'var(--accent-gold)', fontWeight: 800, fontSize: '13px' }}>
                {selectedHymn.num}장
              </span>{' '}
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '13.5px' }}>
                {selectedHymn.title}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setScoreZoom((z) => !z)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: scoreZoom ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                  color: scoreZoom ? '#111' : '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {scoreZoom ? '화면 맞춤' : '160% 확대'}
              </button>
              <button
                type="button"
                onClick={() => setScoreFullscreen(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '5px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'rgba(255,255,255,0.16)',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Minimize2 size={13} /> 닫기
              </button>
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              flex: 1,
              overflowY: 'auto',
              overflowX: scoreZoom ? 'auto' : 'hidden',
              padding: '6px',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: '6px',
                padding: '4px',
                width: scoreZoom ? '160%' : '100%',
                maxWidth: scoreZoom ? 'none' : '980px',
                margin: '0 auto',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}hymn-scores/hymn${String(selectedHymn.num).padStart(3, '0')}.png`}
                alt={`통일찬송가 ${selectedHymn.num}장 전체화면 악보`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallbackStep) {
                    e.currentTarget.dataset.fallbackStep = '1';
                    e.currentTarget.src = `https://wsrv.nl/?url=http%3A%2F%2Fwww.holybible.or.kr%2FHYMN%2FHYMN_SCR%2F${String(selectedHymn.num).padStart(3, '0')}.jpg&output=jpg&n=-1`;
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

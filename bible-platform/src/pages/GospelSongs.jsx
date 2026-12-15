import React, { useState, useEffect, useMemo, useContext } from 'react';
import {
  Search, Music, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut,
  Heart, Copy, BookOpen, AlignLeft, Image as ImageIcon, Edit3
} from 'lucide-react';
import { db } from '../services/firebase';
import { collection, onSnapshot, query, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { UserContext } from '../context/UserContext';
import {
  CCM_SCORES,
  CCM_EXTRACTED_LYRICS,
  CCM_COLLECTION_PATH,
  normalizeCcmKey,
  findCcmMatch,
  filterAndSortGospelSongs,
} from '../data/ccmLyricsData';
import {
  CCM_YOUTUBE_LINKS,
  normalizeYouTubeTrack,
  normalizeAudioTrack,
} from '../data/ccmMediaData';
import CcmHybridPlayer from '../components/CcmHybridPlayer';
import WorshipAccompanimentPanel from '../components/WorshipAccompanimentPanel';
import { hasCuratedCcmTrack, hasMelodyCcmTrack } from '../data/worshipTracksData';

const KOREAN_INITIALS = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const INITIAL_GROUPS = [
  { label: '전체', value: 'ALL' },
  { label: 'ㄱ', chars: ['ㄱ', 'ㄲ'] },
  { label: 'ㄴ', chars: ['ㄴ'] },
  { label: 'ㄷ', chars: ['ㄷ', 'ㄸ'] },
  { label: 'ㄹ', chars: ['ㄹ'] },
  { label: 'ㅁ', chars: ['ㅁ'] },
  { label: 'ㅂ', chars: ['ㅂ', 'ㅃ'] },
  { label: 'ㅅ', chars: ['ㅅ', 'ㅆ'] },
  { label: 'ㅇ', chars: ['ㅇ'] },
  { label: 'ㅈ', chars: ['ㅈ', 'ㅉ'] },
  { label: 'ㅊ', chars: ['ㅊ'] },
  { label: 'ㅋ~ㅎ', chars: ['ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'] },
  { label: '영문', value: 'EN' },
];

function getFirstInitial(title = '') {
  const ch = String(title).trim().charAt(0);
  if (!ch) return '';
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const idx = Math.floor((code - 0xac00) / 588);
    return KOREAN_INITIALS[idx] || '';
  }
  if (/[a-zA-Z]/.test(ch)) return 'EN';
  return '';
}

function getChapterNum(code = '') {
  return String(code).split('-')[0] || '';
}

export default function GospelSongs() {
  const { isAdmin, showToast } = useContext(UserContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [chapterJump, setChapterJump] = useState('');
  const [selectedInitial, setSelectedInitial] = useState('ALL');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [customCcms, setCustomCcms] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bible_gospel_favorites') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // 상세 뷰어 모달 상태
  const [selectedSongCode, setSelectedSongCode] = useState(null);
  const [viewerTab, setViewerTab] = useState('score'); // 'score' | 'lyrics'
  const [scoreZoom, setScoreZoom] = useState(false);
  const [fontSize, setFontSize] = useState(17);
  const [isEditingLyrics, setIsEditingLyrics] = useState(false);
  const [editingLyricsText, setEditingLyricsText] = useState('');
  const [savingLyrics, setSavingLyrics] = useState(false);
  const [ccmPlayerTab, setCcmPlayerTab] = useState('media'); // 'media' | 'accompaniment'
  const [autoPlayAccompaniment, setAutoPlayAccompaniment] = useState(false);

  useEffect(() => {
    const qCcm = query(collection(db, ...CCM_COLLECTION_PATH));
    const unsubscribe = onSnapshot(
      qCcm,
      (snapshot) => {
        setCustomCcms(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      () => {}
    );
    return () => unsubscribe();
  }, []);

  // 복음성가 v2 382곡 + 악보 추출 가사/사용자 등록 가사·음원·유튜브 병합
  const allSongs = useMemo(() => {
    return CCM_SCORES.map((item) => {
      const ext = CCM_EXTRACTED_LYRICS[item.code];
      const customByCode = customCcms.find((c) => c.code === item.code);
      const matched = customByCode || findCcmMatch(`${item.code} ${item.title}`, customCcms);
      const customDoc = customByCode || matched;
      const lyrics = (customByCode?.lyrics || matched?.lyrics || ext?.lyrics || '').trim();
      const author = (customByCode?.author || matched?.author || ext?.author || '').trim();

      const customYoutubeLinks = (Array.isArray(customDoc?.youtubeLinks) ? customDoc.youtubeLinks : [])
        .map((t) => normalizeYouTubeTrack({ ...t, isCustom: true }, '직접 등록'))
        .filter(Boolean);
      const builtInYoutube = (CCM_YOUTUBE_LINKS[item.code] || [])
        .map((t) => normalizeYouTubeTrack({ ...t, isCustom: false }, t.tag || '대표 찬양'))
        .filter(Boolean);

      const seenYt = new Set();
      const youtubeTracks = [];
      for (const track of [...customYoutubeLinks, ...builtInYoutube]) {
        if (!seenYt.has(track.videoId)) {
          seenYt.add(track.videoId);
          youtubeTracks.push(track);
        }
      }

      const rawAudios = [
        ...(customDoc?.audioUrl ? [customDoc.audioUrl] : []),
        ...(Array.isArray(customDoc?.audioTracks) ? customDoc.audioTracks : []),
      ];
      const seenAudio = new Set();
      const customAudioTracks = [];
      for (const rawAudio of rawAudios) {
        const normalized = normalizeAudioTrack(rawAudio, `${item.title} 자체 음원`);
        if (normalized && !seenAudio.has(normalized.url)) {
          seenAudio.add(normalized.url);
          customAudioTracks.push(normalized);
        }
      }

      return {
        ...item,
        chapter: getChapterNum(item.code),
        lyrics,
        author,
        hasLyrics: Boolean(lyrics.trim()),
        youtubeTracks,
        customYoutubeLinks,
        audioTracks: customAudioTracks,
        customAudioTracks,
        hasAudio: customAudioTracks.length > 0,
      };
    });
  }, [customCcms]);

  const uniqueChapters = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const s of allSongs) {
      if (!seen.has(s.chapter)) {
        seen.add(s.chapter);
        list.push(s.chapter);
      }
    }
    return list;
  }, [allSongs]);

  const filteredSongs = useMemo(() => {
    let base = allSongs;

    if (onlyFavorites) {
      const favSet = new Set(favorites);
      base = base.filter((s) => favSet.has(s.code));
    }

    if (chapterJump) {
      base = base.filter((s) => s.chapter === chapterJump);
    }

    if (selectedInitial !== 'ALL') {
      const group = INITIAL_GROUPS.find((g) => (g.value || g.label) === selectedInitial);
      if (group?.value === 'EN') {
        base = base.filter((s) => getFirstInitial(s.title) === 'EN');
      } else if (group?.chars) {
        base = base.filter((s) => group.chars.includes(getFirstInitial(s.title)));
      }
    }

    return filterAndSortGospelSongs(base, searchQuery);
  }, [allSongs, onlyFavorites, favorites, chapterJump, selectedInitial, searchQuery]);

  const activeSongIndex = useMemo(() => {
    if (!selectedSongCode) return -1;
    const inFiltered = filteredSongs.findIndex((s) => s.code === selectedSongCode);
    if (inFiltered !== -1) return inFiltered;
    return -1;
  }, [selectedSongCode, filteredSongs]);

  const selectedSong = useMemo(() => {
    if (!selectedSongCode) return null;
    return allSongs.find((s) => s.code === selectedSongCode) || null;
  }, [selectedSongCode, allSongs]);

  const toggleFavorite = (code, e) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code];
      try {
        localStorage.setItem('bible_gospel_favorites', JSON.stringify(next));
      } catch {
        // ignore storage quota
      }
      return next;
    });
  };

  const openSong = (song) => {
    setSelectedSongCode(song.code);
    setViewerTab('score');
    setScoreZoom(false);
    setIsEditingLyrics(false);
    setEditingLyricsText(song.lyrics || '');
    setAutoPlayAccompaniment(false);
  };

  const navigateSong = (delta, opts = {}) => {
    const list = activeSongIndex !== -1 ? filteredSongs : allSongs;
    const curIdx = list.findIndex((s) => s.code === selectedSongCode);
    if (curIdx === -1) return;
    const nextIdx = curIdx + delta;
    if (nextIdx >= 0 && nextIdx < list.length) {
      const nextSong = list[nextIdx];
      setSelectedSongCode(nextSong.code);
      setScoreZoom(false);
      setIsEditingLyrics(false);
      setEditingLyricsText(nextSong.lyrics || '');
      setAutoPlayAccompaniment(Boolean(opts.autoPlay));
    }
  };

  const handleSaveLyrics = async () => {
    if (!selectedSong) return;
    const trimmed = editingLyricsText.trim();
    if (!trimmed) {
      if (showToast) showToast('가사를 입력해 주세요.');
      return;
    }
    setSavingLyrics(true);
    try {
      const docId = normalizeCcmKey(selectedSong.title) || `ccm-${selectedSong.code}`;
      await setDoc(
        doc(db, ...CCM_COLLECTION_PATH, docId),
        {
          title: selectedSong.title,
          lyrics: trimmed,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setIsEditingLyrics(false);
      if (showToast) showToast(`"${selectedSong.title}" 가사가 저장되었습니다.`);
    } catch (err) {
      console.error(err);
      if (showToast) showToast('가사 저장에 실패했습니다.');
    } finally {
      setSavingLyrics(false);
    }
  };

  const handleCopyLyrics = (song) => {
    const text = song.lyrics
      ? `[${song.code}. ${song.title}]\n\n${song.lyrics}`
      : `[복음성가 v2 · ${song.code}] ${song.title}`;
    navigator.clipboard.writeText(text);
    if (showToast) showToast('클립보드에 복사되었습니다!');
  };

  const modalList = activeSongIndex !== -1 ? filteredSongs : allSongs;
  const modalIdx = selectedSong ? modalList.findIndex((s) => s.code === selectedSong.code) : -1;

  return (
    <div style={{ paddingBottom: '3rem', maxWidth: '900px', margin: '0 auto' }}>
      {/* 헤더 */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: 'clamp(1.35rem, 4.5vw, 1.7rem)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)', margin: 0 }}>
            <span style={{
              width: '36px', height: '36px', borderRadius: '12px',
              background: 'rgba(236, 72, 153, 0.16)', color: '#ec4899',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <Music size={20} />
            </span>
            복음성가 (v2)
          </h1>
          <span style={{
            fontSize: '12px', fontWeight: 700, padding: '5px 12px', borderRadius: '16px',
            background: 'rgba(236, 72, 153, 0.12)', color: '#f472b6', border: '1px solid rgba(236, 72, 153, 0.28)',
          }}>
            총 {allSongs.length}곡 수록
          </span>
        </div>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '8px 0 0', lineHeight: 1.5, wordBreak: 'keep-all' }}>
          복음성가 v2 악보 이미지와 가사를 곡 제목 또는 장 번호(예: <strong style={{ color: 'var(--text-primary)' }}>37</strong>, <strong style={{ color: 'var(--text-primary)' }}>37-1</strong>)로 바로 검색해 보실 수 있습니다.
        </p>
      </div>

      {/* 검색 & 장 번호 바로가기 바 */}
      <div className="glass-card" style={{ padding: '14px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 230px' }}>
            <Search size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제목 또는 장 번호 검색 (예: 꽃들도, 37, 37-1, 102-3)"
              style={{
                width: '100%',
                padding: '11px 34px 11px 38px',
                borderRadius: '12px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-primary)',
                fontSize: '0.92rem',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
                aria-label="검색어 지우기"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* 장 번호 선택 */}
          <select
            value={chapterJump}
            onChange={(e) => setChapterJump(e.target.value)}
            style={{
              padding: '10px 12px',
              borderRadius: '12px',
              background: 'var(--bg-primary)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-primary)',
              fontSize: '0.88rem',
              fontWeight: 600,
              minWidth: '120px',
            }}
          >
            <option value="">전체 장 (1~102)</option>
            {uniqueChapters.map((ch) => (
              <option key={ch} value={ch}>{ch}장</option>
            ))}
          </select>

          {/* 즐겨찾기 필터 */}
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '10px 14px',
              borderRadius: '12px',
              border: onlyFavorites ? '1px solid #f43f5e' : '1px solid var(--glass-border)',
              background: onlyFavorites ? 'rgba(244, 63, 94, 0.16)' : 'var(--bg-primary)',
              color: onlyFavorites ? '#fda4af' : 'var(--text-secondary)',
              fontSize: '0.86rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Heart size={15} fill={onlyFavorites ? '#f43f5e' : 'none'} color={onlyFavorites ? '#f43f5e' : 'currentColor'} />
            즐겨찾기 ({favorites.length})
          </button>
        </div>

        {/* 가나다 초성 필터 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {INITIAL_GROUPS.map((g) => {
            const val = g.value || g.label;
            const active = selectedInitial === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setSelectedInitial(val)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '14px',
                  border: active ? '1px solid #ec4899' : '1px solid var(--glass-border)',
                  background: active ? 'rgba(236, 72, 153, 0.2)' : 'transparent',
                  color: active ? '#fbcfe8' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                }}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 검색 결과 개수 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
        <span>표시 중인 곡: <strong style={{ color: 'var(--text-primary)' }}>{filteredSongs.length}</strong>곡</span>
        {(searchQuery || chapterJump || selectedInitial !== 'ALL' || onlyFavorites) && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setChapterJump('');
              setSelectedInitial('ALL');
              setOnlyFavorites(false);
            }}
            style={{ background: 'none', border: 'none', color: '#f472b6', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
          >
            필터 초기화
          </button>
        )}
      </div>

      {/* 곡 리스트 */}
      {filteredSongs.length === 0 ? (
        <div className="glass-card" style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Music size={34} style={{ opacity: 0.4, marginBottom: '10px' }} />
          <p style={{ margin: 0, fontSize: '0.95rem' }}>검색 조건에 맞는 복음성가가 없습니다.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '10px' }}>
          {filteredSongs.map((song) => {
            const isFav = favorites.includes(song.code);
            return (
              <div
                key={song.code}
                onClick={() => openSong(song)}
                className="glass-card"
                style={{
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  cursor: 'pointer',
                  transition: 'transform 0.15s, border-color 0.15s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
                  <span style={{
                    padding: '4px 9px',
                    borderRadius: '10px',
                    background: 'rgba(236, 72, 153, 0.16)',
                    color: '#f9a8d4',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    flexShrink: 0,
                  }}>
                    {song.code}
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{
                      fontWeight: 700,
                      fontSize: '0.93rem',
                      color: 'var(--text-primary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}>
                      {song.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      🎼 악보{song.hasLyrics ? ' · 📝 가사' : ''}
                      {hasMelodyCcmTrack(song.code) ? (
                        <span style={{ color: '#c4b5fd', fontWeight: 700 }}> · 🎼 멜로디+코드</span>
                      ) : hasCuratedCcmTrack(song.code) ? (
                        <span style={{ color: '#4ade80', fontWeight: 700 }}> · 🎹 원곡코드반주</span>
                      ) : ''}
                      {song.hasAudio ? <span style={{ color: '#6ee7b7', fontWeight: 700 }}> · 🔊 자체음원 {song.audioTracks.length}</span> : ''}
                      {song.youtubeTracks.length > 0 ? <span style={{ color: '#f9a8d4' }}> · 🎧 찬양 {song.youtubeTracks.length}곡</span> : ''}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => toggleFavorite(song.code, e)}
                  style={{ background: 'none', border: 'none', padding: '4px', cursor: 'pointer', flexShrink: 0 }}
                  aria-label="즐겨찾기"
                >
                  <Heart size={16} fill={isFav ? '#f43f5e' : 'none'} color={isFav ? '#f43f5e' : 'var(--text-secondary)'} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 복음성가 악보 & 가사 모달 */}
      {selectedSong && (
        <div
          onClick={() => setSelectedSongCode(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(6, 11, 25, 0.92)',
            backdropFilter: 'blur(10px)',
            zIndex: 2400,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* 상단 고정 바 */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              background: 'rgba(15, 23, 42, 0.94)',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedSongCode(null)}
              style={{ background: 'none', border: 'none', color: '#fff', fontWeight: 700, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
            >
              <ChevronLeft size={20} /> 목록으로
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                onClick={(e) => toggleFavorite(selectedSong.code, e)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: '8px',
                  padding: '5px 9px',
                  color: '#fff',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                }}
              >
                <Heart size={14} fill={favorites.includes(selectedSong.code) ? '#f43f5e' : 'none'} color={favorites.includes(selectedSong.code) ? '#f43f5e' : '#fff'} />
              </button>

              {viewerTab === 'score' && !isEditingLyrics ? (
                <button
                  type="button"
                  onClick={() => setScoreZoom((z) => !z)}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '8px',
                    padding: '5px 10px',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  {scoreZoom ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                  {scoreZoom ? '축소' : '악보 확대'}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setFontSize((f) => Math.max(13, f - 2))}
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize((f) => Math.min(28, f + 2))}
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    A+
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 본문 */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '740px', margin: '0 auto', padding: '18px 14px 42px', flex: 1 }}
          >
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '18px',
              padding: '18px 16px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px', marginBottom: '14px' }}>
                <div>
                  <span style={{
                    display: 'inline-block',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    color: '#f9a8d4',
                    background: 'rgba(236, 72, 153, 0.18)',
                    padding: '2px 8px',
                    borderRadius: '8px',
                    marginBottom: '6px',
                  }}>
                    복음성가 v2 · {selectedSong.code}
                  </span>
                  <h2 style={{ margin: 0, fontSize: 'clamp(1.2rem, 4vw, 1.55rem)', fontWeight: 800, color: '#fff' }}>
                    {selectedSong.title}
                  </h2>
                  {selectedSong.author && (
                    <div style={{ fontSize: '12.5px', color: '#94a3b8', marginTop: '4px' }}>
                      {selectedSong.author}
                    </div>
                  )}
                </div>

                {/* 악보 / 가사 탭 & 편집 버튼 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'inline-flex', background: 'rgba(15,23,42,0.85)', padding: '3px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.16)' }}>
                    <button
                      type="button"
                      onClick={() => { setIsEditingLyrics(false); setViewerTab('score'); }}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '5px 11px', borderRadius: '11px', border: 'none', cursor: 'pointer',
                        fontSize: '12px', fontWeight: 700,
                        background: viewerTab === 'score' && !isEditingLyrics ? '#ec4899' : 'transparent',
                        color: viewerTab === 'score' && !isEditingLyrics ? '#fff' : '#cbd5e1',
                      }}
                    >
                      <ImageIcon size={13} /> 악보 이미지
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsEditingLyrics(false); setViewerTab('lyrics'); }}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '5px 11px', borderRadius: '11px', border: 'none', cursor: 'pointer',
                        fontSize: '12px', fontWeight: 700,
                        background: viewerTab === 'lyrics' && !isEditingLyrics ? '#ec4899' : 'transparent',
                        color: viewerTab === 'lyrics' && !isEditingLyrics ? '#fff' : '#cbd5e1',
                      }}
                    >
                      <AlignLeft size={13} /> 가사 보기
                    </button>
                  </div>

                  {selectedSong.hasLyrics && !isEditingLyrics && (
                    <button
                      type="button"
                      onClick={() => handleCopyLyrics(selectedSong)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '6px 10px', borderRadius: '10px',
                        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)',
                        color: '#e2e8f0', fontSize: '12px', cursor: 'pointer',
                      }}
                    >
                      <Copy size={12} /> 복사
                    </button>
                  )}

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingLyricsText(selectedSong.lyrics || '');
                        setIsEditingLyrics((v) => !v);
                      }}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '6px 10px', borderRadius: '10px',
                        background: 'rgba(236,72,153,0.16)', border: '1px solid rgba(244,114,182,0.4)',
                        color: '#f9a8d4', fontSize: '12px', fontWeight: 700, cursor: 'pointer',
                      }}
                    >
                      <Edit3 size={12} /> {isEditingLyrics ? '취소' : selectedSong.hasLyrics ? '가사 수정' : '가사 등록'}
                    </button>
                  )}
                </div>
              </div>

              {/* 찬양 재생 영역: 기존 유튜브/음원 플레이어 + 피아노·워십 반주 엔진 */}
              {!isEditingLyrics && (
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setCcmPlayerTab('media')}
                      style={{
                        padding: '6px 12px', borderRadius: '14px', cursor: 'pointer', fontSize: '12px', fontWeight: 700,
                        border: `1px solid ${ccmPlayerTab === 'media' ? '#ec4899' : 'rgba(255,255,255,0.16)'}`,
                        background: ccmPlayerTab === 'media' ? 'rgba(236, 72, 153, 0.2)' : 'rgba(255,255,255,0.04)',
                        color: ccmPlayerTab === 'media' ? '#f9a8d4' : '#cbd5e1',
                      }}
                    >
                      🎧 유튜브 · 자체 음원
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlayAccompaniment(false);
                        setCcmPlayerTab('accompaniment');
                      }}
                      style={{
                        padding: '6px 12px', borderRadius: '14px', cursor: 'pointer', fontSize: '12px', fontWeight: 800,
                        border: `1px solid ${ccmPlayerTab === 'accompaniment' ? '#d4af37' : 'rgba(255,255,255,0.16)'}`,
                        background: ccmPlayerTab === 'accompaniment' ? 'rgba(212, 175, 55, 0.2)' : 'rgba(255,255,255,0.04)',
                        color: ccmPlayerTab === 'accompaniment' ? '#facc15' : '#cbd5e1',
                      }}
                    >
                      🎹 피아노 반주 엔진
                    </button>
                  </div>

                  {ccmPlayerTab === 'media' ? (
                    <CcmHybridPlayer
                      key={selectedSong.code}
                      song={selectedSong}
                      isAdmin={isAdmin}
                      showToast={showToast}
                    />
                  ) : (
                    <WorshipAccompanimentPanel
                      kind="ccm"
                      songItem={selectedSong}
                      onPrevSong={(opts) => navigateSong(-1, opts)}
                      onNextSong={(opts) => navigateSong(1, opts)}
                      hasPrev={modalIdx > 0}
                      hasNext={modalIdx !== -1 && modalIdx < modalList.length - 1}
                      autoPlayOnLoad={autoPlayAccompaniment}
                      showToast={showToast}
                    />
                  )}
                </div>
              )}

              {/* 뷰어 내용 */}
              {isEditingLyrics && isAdmin ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <textarea
                    rows={12}
                    value={editingLyricsText}
                    onChange={(e) => setEditingLyricsText(e.target.value)}
                    placeholder="이 곡의 텍스트 가사를 입력해 주세요. 저장하면 복음성가 메뉴와 주보·실시간 예배 화면 모두에 즉시 반영됩니다."
                    style={{
                      width: '100%',
                      padding: '14px',
                      borderRadius: '12px',
                      background: 'rgba(15, 23, 42, 0.9)',
                      border: '1px solid rgba(244, 114, 182, 0.4)',
                      color: '#fff',
                      fontSize: '15px',
                      lineHeight: 1.7,
                      resize: 'vertical',
                    }}
                  />
                  <button
                    type="button"
                    disabled={savingLyrics}
                    onClick={handleSaveLyrics}
                    style={{
                      padding: '12px',
                      borderRadius: '10px',
                      border: 'none',
                      background: '#db2777',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: savingLyrics ? 'not-allowed' : 'pointer',
                      opacity: savingLyrics ? 0.7 : 1,
                    }}
                  >
                    {savingLyrics ? '저장 중...' : '텍스트 가사 저장하기'}
                  </button>
                </div>
              ) : viewerTab === 'score' ? (
                <div style={{ overflowX: scoreZoom ? 'auto' : 'hidden', textAlign: 'center', background: '#fff', borderRadius: '12px', padding: '8px' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}${selectedSong.scoreImage}`}
                    alt={`${selectedSong.code} ${selectedSong.title} 악보`}
                    style={{
                      width: scoreZoom ? '155%' : '100%',
                      maxWidth: scoreZoom ? 'none' : '100%',
                      height: 'auto',
                      display: 'block',
                      margin: '0 auto',
                      borderRadius: '8px',
                    }}
                  />
                </div>
              ) : selectedSong.hasLyrics ? (
                <div style={{
                  whiteSpace: 'pre-wrap',
                  fontSize: `${fontSize}px`,
                  lineHeight: 1.85,
                  color: '#f1f5f9',
                  wordBreak: 'keep-all',
                  padding: '6px 4px',
                }}>
                  {selectedSong.lyrics}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '28px 14px', color: '#94a3b8', lineHeight: 1.75 }}>
                  <BookOpen size={28} style={{ opacity: 0.45, marginBottom: '8px' }} />
                  <p style={{ margin: '0 0 12px' }}>
                    텍스트 가사가 아직 별도로 등록되지 않았습니다.<br />
                    위의 <strong style={{ color: '#f9a8d4' }}>악보 이미지</strong> 탭에서 악보와 가사를 바로 보실 수 있습니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => setViewerTab('score')}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '10px',
                      border: '1px solid rgba(244,114,182,0.45)',
                      background: 'rgba(236,72,153,0.18)',
                      color: '#fbcfe8',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    🎼 악보 이미지 바로 보기
                  </button>
                </div>
              )}
            </div>

            {/* 이전 / 다음 곡 이동 */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
              <button
                type="button"
                disabled={modalIdx <= 0}
                onClick={() => navigateSong(-1)}
                style={{
                  flex: 1,
                  padding: '11px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(255,255,255,0.06)',
                  color: modalIdx <= 0 ? '#64748b' : '#fff',
                  fontWeight: 700,
                  cursor: modalIdx <= 0 ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                }}
              >
                <ChevronLeft size={16} /> 이전 곡
              </button>
              <button
                type="button"
                disabled={modalIdx === -1 || modalIdx >= modalList.length - 1}
                onClick={() => navigateSong(1)}
                style={{
                  flex: 1,
                  padding: '11px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(255,255,255,0.06)',
                  color: modalIdx === -1 || modalIdx >= modalList.length - 1 ? '#64748b' : '#fff',
                  fontWeight: 700,
                  cursor: modalIdx === -1 || modalIdx >= modalList.length - 1 ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                }}
              >
                다음 곡 <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

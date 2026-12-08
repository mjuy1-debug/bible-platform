import React, { useState, useRef, useEffect } from 'react';
import {
  Play, Pause, Video, Volume2, ExternalLink, Plus, Trash2,
  Settings, Repeat, ChevronDown, ChevronUp, Minimize2, Maximize2
} from 'lucide-react';
import { db } from '../services/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { CCM_COLLECTION_PATH, normalizeCcmKey } from '../data/ccmLyricsData';
import {
  extractYouTubeVideoId,
  normalizeYouTubeTrack,
  normalizeAudioTrack,
  buildYouTubeSearchUrl,
} from '../data/ccmMediaData';

const YOUTUBE_TAGS = ['직접 등록', '대표 찬양', '워십·라이브', '반주·MR'];
const AUDIO_TAGS = ['자체 음원', '반주 MR', '교회 녹음'];
const PLAYBACK_RATES = [0.85, 1, 1.15];

function getTagStyle(tag = '') {
  if (tag.includes('MR') || tag.includes('반주')) {
    return { bg: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7', border: 'rgba(16, 185, 129, 0.35)' };
  }
  if (tag.includes('워십') || tag.includes('라이브')) {
    return { bg: 'rgba(139, 92, 246, 0.18)', color: '#c4b5fd', border: 'rgba(139, 92, 246, 0.38)' };
  }
  if (tag.includes('직접')) {
    return { bg: 'rgba(245, 158, 11, 0.18)', color: '#fcd34d', border: 'rgba(245, 158, 11, 0.38)' };
  }
  return { bg: 'rgba(236, 72, 153, 0.18)', color: '#f9a8d4', border: 'rgba(236, 72, 153, 0.38)' };
}

export default function CcmHybridPlayer({ song, isAdmin, showToast }) {
  const youtubeTracks = song?.youtubeTracks || [];
  const audioTracks = song?.audioTracks || [];
  const hasSelfAudio = audioTracks.length > 0;

  const [sourceMode, setSourceMode] = useState(hasSelfAudio ? 'audio' : 'youtube');
  const [selectedYtIdx, setSelectedYtIdx] = useState(0);
  const [selectedAudioIdx, setSelectedAudioIdx] = useState(0);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(hasSelfAudio);
  const [compactVideo, setCompactVideo] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isLoop, setIsLoop] = useState(false);

  // 관리자 음원/유튜브 등록 상태
  const [showManage, setShowManage] = useState(false);
  const [newYtUrl, setNewYtUrl] = useState('');
  const [newYtTitle, setNewYtTitle] = useState('');
  const [newYtTag, setNewYtTag] = useState('직접 등록');
  const [newAudioUrl, setNewAudioUrl] = useState('');
  const [newAudioTitle, setNewAudioTitle] = useState('');
  const [newAudioTag, setNewAudioTag] = useState('자체 음원');
  const [savingMedia, setSavingMedia] = useState(false);

  const audioRef = useRef(null);

  const activeYt = youtubeTracks[selectedYtIdx] || youtubeTracks[0] || null;
  const activeAudio = audioTracks[selectedAudioIdx] || audioTracks[0] || null;

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, activeAudio?.url, sourceMode]);

  const getSongDocId = () => normalizeCcmKey(song.title) || `ccm-${song.code}`;

  const handleSelectYouTube = (index) => {
    setSelectedYtIdx(index);
    setSourceMode('youtube');
    setIsPlayerExpanded(true);
  };

  const handleSelectAudio = (index) => {
    setSelectedAudioIdx(index);
    setSourceMode('audio');
    setIsPlayerExpanded(true);
  };

  const persistCustomMedia = async (nextYoutubeLinks, nextAudioTracks, successMsg) => {
    setSavingMedia(true);
    try {
      const docId = getSongDocId();
      await setDoc(
        doc(db, ...CCM_COLLECTION_PATH, docId),
        {
          code: song.code,
          title: song.title,
          youtubeLinks: nextYoutubeLinks,
          audioTracks: nextAudioTracks,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      if (showToast && successMsg) showToast(successMsg);
    } catch (err) {
      console.error(err);
      if (showToast) showToast('저장에 실패했습니다. 관리자 권한과 네트워크를 확인해 주세요.');
    } finally {
      setSavingMedia(false);
    }
  };

  const handleAddYouTube = async (e) => {
    e.preventDefault();
    const videoId = extractYouTubeVideoId(newYtUrl);
    if (!videoId) {
      if (showToast) showToast('유효한 유튜브 URL 또는 11자리 영상 ID를 입력해 주세요.');
      return;
    }
    const existing = song.customYoutubeLinks || [];
    if (existing.some((t) => t.videoId === videoId)) {
      if (showToast) showToast('이미 등록된 유튜브 영상입니다.');
      return;
    }
    const entry = normalizeYouTubeTrack(
      {
        videoId,
        title: newYtTitle.trim() || `${song.title} (${newYtTag})`,
        tag: newYtTag,
        isCustom: true,
      },
      newYtTag
    );
    const nextYt = [entry, ...existing];
    await persistCustomMedia(nextYt, song.customAudioTracks || [], '유튜브 찬양 링크가 추가되었습니다.');
    setNewYtUrl('');
    setNewYtTitle('');
    setSourceMode('youtube');
    setSelectedYtIdx(0);
    setIsPlayerExpanded(true);
  };

  const handleRemoveCustomYouTube = async (videoId) => {
    const existing = song.customYoutubeLinks || [];
    const nextYt = existing.filter((t) => t.videoId !== videoId);
    await persistCustomMedia(nextYt, song.customAudioTracks || [], '등록된 유튜브 링크가 삭제되었습니다.');
    setSelectedYtIdx(0);
  };

  const handleAddAudio = async (e) => {
    e.preventDefault();
    const normalized = normalizeAudioTrack(
      {
        url: newAudioUrl.trim(),
        title: newAudioTitle.trim() || `${song.title} (${newAudioTag})`,
        tag: newAudioTag,
      },
      song.title
    );
    if (!normalized) {
      if (showToast) showToast('https:// 로 시작하는 유효한 오디오(MP3/M4A) URL을 입력해 주세요.');
      return;
    }
    const existing = song.customAudioTracks || [];
    if (existing.some((a) => a.url === normalized.url)) {
      if (showToast) showToast('이미 등록된 음원 URL입니다.');
      return;
    }
    const nextAudio = [normalized, ...existing];
    await persistCustomMedia(song.customYoutubeLinks || [], nextAudio, '자체 음원(광고 없음)이 등록되었습니다.');
    setNewAudioUrl('');
    setNewAudioTitle('');
    setSourceMode('audio');
    setSelectedAudioIdx(0);
    setIsPlayerExpanded(true);
  };

  const handleRemoveCustomAudio = async (url) => {
    const existing = song.customAudioTracks || [];
    const nextAudio = existing.filter((a) => a.url !== url);
    await persistCustomMedia(song.customYoutubeLinks || [], nextAudio, '자체 음원이 삭제되었습니다.');
    setSelectedAudioIdx(0);
    if (nextAudio.length === 0) setSourceMode('youtube');
  };

  return (
    <div
      style={{
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: '14px',
        padding: '12px 13px',
        marginBottom: '14px',
      }}
    >
      {/* 상단 요약 및 모드 컨트롤 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setIsPlayerExpanded((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '20px',
              border: 'none',
              background: isPlayerExpanded ? '#ec4899' : 'linear-gradient(135deg, #ec4899, #8b5cf6)',
              color: '#fff',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {isPlayerExpanded ? <Pause size={13} /> : <Play size={13} fill="#fff" />}
            {isPlayerExpanded ? '플레이어 접기' : hasSelfAudio ? '찬양 바로 듣기 (무광고/유튜브)' : `찬양 듣기 · ${youtubeTracks.length}곡`}
            {isPlayerExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          {hasSelfAudio && (
            <button
              type="button"
              onClick={() => handleSelectAudio(0)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 10px',
                borderRadius: '16px',
                border: sourceMode === 'audio' && isPlayerExpanded ? '1px solid #34d399' : '1px solid rgba(52, 211, 153, 0.35)',
                background: sourceMode === 'audio' && isPlayerExpanded ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.1)',
                color: '#6ee7b7',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Volume2 size={12} /> 자체음원 {audioTracks.length}
            </button>
          )}

          {youtubeTracks.length > 0 && (
            <button
              type="button"
              onClick={() => handleSelectYouTube(selectedYtIdx)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 10px',
                borderRadius: '16px',
                border: sourceMode === 'youtube' && isPlayerExpanded ? '1px solid #f87171' : '1px solid rgba(248, 113, 113, 0.35)',
                background: sourceMode === 'youtube' && isPlayerExpanded ? 'rgba(239, 68, 68, 0.22)' : 'rgba(239, 68, 68, 0.1)',
                color: '#fca5a5',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Video size={13} /> 유튜브 {youtubeTracks.length}곡
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <a
            href={buildYouTubeSearchUrl(song.title, '복음성가 찬양')}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 9px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#cbd5e1',
              fontSize: '11.5px',
              textDecoration: 'none',
            }}
          >
            더 찾기 <ExternalLink size={11} />
          </a>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowManage((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 9px',
                borderRadius: '10px',
                background: showManage ? 'rgba(245, 158, 11, 0.24)' : 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: showManage ? '#fcd34d' : '#e2e8f0',
                fontSize: '11.5px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Settings size={12} /> 음원 관리
            </button>
          )}
        </div>
      </div>

      {/* 빠른 트랙 선택 칩 (플레이어 접혀있어도 원클릭 재생 가능) */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '9px' }}>
        {audioTracks.map((track, idx) => {
          const isActive = isPlayerExpanded && sourceMode === 'audio' && selectedAudioIdx === idx;
          return (
            <button
              key={`audio-pill-${track.url}`}
              type="button"
              onClick={() => handleSelectAudio(idx)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 9px',
                borderRadius: '8px',
                border: isActive ? '1px solid #34d399' : '1px solid rgba(52, 211, 153, 0.28)',
                background: isActive ? 'rgba(16, 185, 129, 0.26)' : 'rgba(16, 185, 129, 0.08)',
                color: '#a7f3d0',
                fontSize: '11.5px',
                fontWeight: 600,
                cursor: 'pointer',
                maxWidth: '100%',
              }}
            >
              <Volume2 size={11} />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '190px' }}>
                {track.tag}: {track.title}
              </span>
            </button>
          );
        })}

        {youtubeTracks.map((track, idx) => {
          const isActive = isPlayerExpanded && sourceMode === 'youtube' && selectedYtIdx === idx;
          const style = getTagStyle(track.tag);
          return (
            <button
              key={`yt-pill-${track.videoId}-${idx}`}
              type="button"
              onClick={() => handleSelectYouTube(idx)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 9px',
                borderRadius: '8px',
                border: isActive ? `1px solid ${style.color}` : `1px solid ${style.border}`,
                background: isActive ? style.bg : 'rgba(255, 255, 255, 0.04)',
                color: isActive ? '#fff' : style.color,
                fontSize: '11.5px',
                fontWeight: isActive ? 700 : 600,
                cursor: 'pointer',
                maxWidth: '100%',
              }}
            >
              <Play size={10} fill="currentColor" />
              <span>[{track.tag}]</span>
              {track.duration && <span style={{ opacity: 0.78 }}>{track.duration}</span>}
            </button>
          );
        })}
      </div>

      {/* 펼쳐진 실제 플레이어 영역 */}
      {isPlayerExpanded && (
        <div style={{ marginTop: '11px', paddingTop: '11px', borderTop: '1px solid rgba(255,255,255,0.09)' }}>
          {sourceMode === 'audio' && activeAudio ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#6ee7b7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Volume2 size={14} /> {activeAudio.title}
                  <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>· 광고 없는 자체 음원</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {PLAYBACK_RATES.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setPlaybackRate(rate)}
                      style={{
                        padding: '3px 7px',
                        borderRadius: '6px',
                        border: playbackRate === rate ? '1px solid #34d399' : '1px solid rgba(255,255,255,0.14)',
                        background: playbackRate === rate ? 'rgba(16,185,129,0.22)' : 'transparent',
                        color: playbackRate === rate ? '#6ee7b7' : '#cbd5e1',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {rate}x
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIsLoop((v) => !v)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      padding: '3px 7px',
                      borderRadius: '6px',
                      border: isLoop ? '1px solid #34d399' : '1px solid rgba(255,255,255,0.14)',
                      background: isLoop ? 'rgba(16,185,129,0.22)' : 'transparent',
                      color: isLoop ? '#6ee7b7' : '#cbd5e1',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Repeat size={11} /> 반복
                  </button>
                </div>
              </div>
              <audio
                ref={audioRef}
                controls
                preload="metadata"
                loop={isLoop}
                src={activeAudio.url}
                style={{ width: '100%', height: '38px' }}
              />
            </div>
          ) : activeYt ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {activeYt.title}
                  </div>
                  {activeYt.channel && (
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                      {activeYt.channel} {activeYt.duration ? `· ${activeYt.duration}` : ''}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={() => setCompactVideo((v) => !v)}
                    title={compactVideo ? '영상 크게 보기' : '악보와 함께 작게 보기'}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '7px',
                      border: '1px solid rgba(255,255,255,0.16)',
                      background: 'rgba(255,255,255,0.06)',
                      color: '#cbd5e1',
                      fontSize: '11px',
                      cursor: 'pointer',
                    }}
                  >
                    {compactVideo ? <Maximize2 size={11} /> : <Minimize2 size={11} />}
                    {compactVideo ? '크게' : '악보용 작게'}
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeYt.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      padding: '4px 8px',
                      borderRadius: '7px',
                      border: '1px solid rgba(248, 113, 113, 0.35)',
                      background: 'rgba(239, 68, 68, 0.12)',
                      color: '#fca5a5',
                      fontSize: '11px',
                      textDecoration: 'none',
                    }}
                  >
                    유튜브 <ExternalLink size={10} />
                  </a>
                </div>
              </div>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: compactVideo ? '195px' : '320px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  background: '#000',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <iframe
                  key={activeYt.videoId}
                  src={`https://www.youtube.com/embed/${activeYt.videoId}?rel=0&playsinline=1`}
                  title={activeYt.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                * 위 영상을 재생한 상태로 아래 악보나 가사를 함께 보실 수 있습니다. 다른 버전은 위 태그를 눌러 전환하세요.
              </div>
            </div>
          ) : null}

          {/* 상세 링크 목록 (전곡 제목/채널/삭제 관리) */}
          <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {audioTracks.map((track, idx) => {
              const active = sourceMode === 'audio' && selectedAudioIdx === idx;
              return (
                <div
                  key={`detail-aud-${track.url}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '6px 9px',
                    borderRadius: '8px',
                    background: active ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.03)',
                    border: active ? '1px solid rgba(52,211,153,0.4)' : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectAudio(idx)}
                    style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', color: '#e2e8f0', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span style={{ color: '#6ee7b7', fontWeight: 700, flexShrink: 0 }}>[{track.tag}]</span>
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</span>
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      disabled={savingMedia}
                      onClick={() => handleRemoveCustomAudio(track.url)}
                      style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', padding: '2px' }}
                      title="자체 음원 삭제"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              );
            })}

            {youtubeTracks.map((track, idx) => {
              const active = sourceMode === 'youtube' && selectedYtIdx === idx;
              const style = getTagStyle(track.tag);
              return (
                <div
                  key={`detail-yt-${track.videoId}-${idx}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '6px 9px',
                    borderRadius: '8px',
                    background: active ? 'rgba(236,72,153,0.12)' : 'rgba(255,255,255,0.03)',
                    border: active ? '1px solid rgba(244,114,182,0.4)' : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectYouTube(idx)}
                    style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', color: '#e2e8f0', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span style={{ color: style.color, fontWeight: 700, flexShrink: 0 }}>[{track.tag}]</span>
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</span>
                    {track.channel && <span style={{ color: '#94a3b8', fontSize: '11px', flexShrink: 0 }}>· {track.channel}</span>}
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                    {track.duration && <span style={{ fontSize: '11px', color: '#94a3b8' }}>{track.duration}</span>}
                    {isAdmin && track.isCustom && (
                      <button
                        type="button"
                        disabled={savingMedia}
                        onClick={() => handleRemoveCustomYouTube(track.videoId)}
                        style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', padding: '2px' }}
                        title="직접 등록 링크 삭제"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 관리자 전용: 유튜브 링크 & 자체 음원 추가 폼 */}
      {isAdmin && showManage && (
        <div
          style={{
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px dashed rgba(245, 158, 11, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <form onSubmit={handleAddYouTube} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#fca5a5' }}>유튜브 찬양 링크 추가</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <input
                type="text"
                value={newYtUrl}
                onChange={(e) => setNewYtUrl(e.target.value)}
                placeholder="유튜브 URL 또는 영상 ID 붙여넣기"
                style={{ flex: '1 1 200px', padding: '7px 10px', borderRadius: '8px', background: 'rgba(2,6,23,0.75)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: '12px' }}
              />
              <input
                type="text"
                value={newYtTitle}
                onChange={(e) => setNewYtTitle(e.target.value)}
                placeholder="표시 제목 (선택)"
                style={{ flex: '1 1 130px', padding: '7px 10px', borderRadius: '8px', background: 'rgba(2,6,23,0.75)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: '12px' }}
              />
              <select
                value={newYtTag}
                onChange={(e) => setNewYtTag(e.target.value)}
                style={{ padding: '7px 9px', borderRadius: '8px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: '12px' }}
              >
                {YOUTUBE_TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <button
                type="submit"
                disabled={savingMedia}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '7px 12px', borderRadius: '8px', border: 'none', background: '#ef4444', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
              >
                <Plus size={13} /> 추가
              </button>
            </div>
          </form>

          <form onSubmit={handleAddAudio} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#6ee7b7' }}>자체 음원 파일 URL 추가 (MP3/M4A · 무광고 재생)</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <input
                type="url"
                value={newAudioUrl}
                onChange={(e) => setNewAudioUrl(e.target.value)}
                placeholder="https://... (Cloudflare R2 등 직접 음원 URL)"
                style={{ flex: '1 1 200px', padding: '7px 10px', borderRadius: '8px', background: 'rgba(2,6,23,0.75)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: '12px' }}
              />
              <input
                type="text"
                value={newAudioTitle}
                onChange={(e) => setNewAudioTitle(e.target.value)}
                placeholder="음원 설명 (예: 본교회 반주 MR)"
                style={{ flex: '1 1 130px', padding: '7px 10px', borderRadius: '8px', background: 'rgba(2,6,23,0.75)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: '12px' }}
              />
              <select
                value={newAudioTag}
                onChange={(e) => setNewAudioTag(e.target.value)}
                style={{ padding: '7px 9px', borderRadius: '8px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: '12px' }}
              >
                {AUDIO_TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <button
                type="submit"
                disabled={savingMedia}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '7px 12px', borderRadius: '8px', border: 'none', background: '#10b981', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
              >
                <Plus size={13} /> 등록
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

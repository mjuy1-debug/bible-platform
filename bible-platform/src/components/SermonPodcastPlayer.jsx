import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, RotateCw, Headphones, CheckCircle2, Circle, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';

function resolvePodcastUrl(rawUrl) {
  if (!rawUrl) return '';
  const trimmed = String(rawUrl).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const base = (import.meta.env.BASE_URL || '/bible-platform/').replace(/\/?$/, '/');
  return `${base}${trimmed.replace(/^\/+/, '')}`;
}

function isDirectAudioUrl(url) {
  if (!url) return false;
  return /\.(mp3|m4a|wav|ogg|aac)(\?.*)?$/i.test(url) || url.includes('raw.githubusercontent.com');
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

const SPEED_OPTIONS = [1, 1.25, 1.5];

export default function SermonPodcastPlayer({ sermon, onOpenQuiz }) {
  const audioRef = useRef(null);
  const sermonKey = String(sermon?.id || sermon?.title || 'default');
  const resolvedUrl = useMemo(() => resolvePodcastUrl(sermon?.podcastUrl), [sermon?.podcastUrl]);
  const canStreamInline = useMemo(() => isDirectAudioUrl(resolvedUrl), [resolvedUrl]);

  const progressStorageKey = `podcast_pos_${sermonKey}`;
  const missionStorageKey = `podcast_missions_${sermonKey}`;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => {
    const saved = Number(localStorage.getItem(progressStorageKey) || '0');
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  });
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [audioError, setAudioError] = useState('');
  const [checkedMissions, setCheckedMissions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(missionStorageKey) || '{}') || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  if (!resolvedUrl) return null;

  const chapters = Array.isArray(sermon?.podcastChapters) ? sermon.podcastChapters : [];
  const missions = Array.isArray(sermon?.podcastMissions) ? sermon.podcastMissions : [];
  const questions = Array.isArray(sermon?.podcastQuestions) ? sermon.podcastQuestions : [];

  const handleTogglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        setAudioError('');
        await el.play();
      } catch {
        setAudioError('오디오를 재생할 수 없습니다. 외부 열기 버튼을 이용해 주세요.');
      }
    } else {
      el.pause();
    }
  };

  const handleSeek = (targetSec) => {
    const el = audioRef.current;
    const clamped = Math.max(0, Math.min(duration || 99999, Number(targetSec) || 0));
    setCurrentTime(clamped);
    if (el) {
      el.currentTime = clamped;
      if (el.paused && canStreamInline) {
        el.play().catch(() => {});
      }
    }
    try {
      localStorage.setItem(progressStorageKey, String(Math.floor(clamped)));
    } catch { /* ignore */ }
  };

  const handleSkip = (delta) => {
    handleSeek((audioRef.current?.currentTime ?? currentTime) + delta);
  };

  const handleCycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(speed);
    setSpeed(SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length]);
  };

  const toggleMission = (idx) => {
    const next = { ...checkedMissions, [idx]: !checkedMissions[idx] };
    setCheckedMissions(next);
    try {
      localStorage.setItem(missionStorageKey, JSON.stringify(next));
    } catch { /* ignore */ }
  };

  const doneCount = missions.filter((_, idx) => checkedMissions[idx]).length;

  return (
    <div
      style={{
        marginTop: '1.2rem',
        marginBottom: '1.4rem',
        padding: 'clamp(0.95rem, 3vw, 1.25rem)',
        borderRadius: '14px',
        background: 'linear-gradient(135deg, rgba(147,51,234,0.16), rgba(212,175,55,0.10))',
        border: '1.5px solid rgba(192,132,252,0.42)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <span
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #9333ea, #d4af37)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              flexShrink: 0,
            }}
          >
            <Headphones size={17} />
          </span>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#f3e8ff', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              {sermon?.podcastTitle || 'AI 말씀 팟캐스트'}
              <span
                style={{
                  fontSize: '0.66rem',
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: '999px',
                  background: 'rgba(212,175,55,0.22)',
                  color: 'var(--accent-gold)',
                }}
              >
                샘플/대화형
              </span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              출근길·산책하며 가볍게 듣는 2인 진행 설교 정리
            </div>
          </div>
        </div>

        <a
          href={resolvedUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 10px',
            borderRadius: '8px',
            fontSize: '0.74rem',
            color: '#e9d5ff',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(192,132,252,0.35)',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          <ExternalLink size={12} /> {canStreamInline ? '음원 열기' : '팟캐스트 열기'}
        </a>
      </div>

      {/* Inline Audio Player */}
      {canStreamInline && (
        <div
          style={{
            background: 'rgba(10,12,24,0.45)',
            borderRadius: '12px',
            padding: '0.85rem',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
          }}
        >
          <audio
            ref={audioRef}
            src={resolvedUrl}
            preload="metadata"
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration || 0;
              setDuration(d);
              const saved = Number(localStorage.getItem(progressStorageKey) || '0');
              if (saved > 2 && saved < d - 3) {
                e.currentTarget.currentTime = saved;
                setCurrentTime(saved);
              }
            }}
            onTimeUpdate={(e) => {
              const t = e.currentTarget.currentTime || 0;
              setCurrentTime(t);
              if (Math.floor(t) % 3 === 0) {
                try {
                  localStorage.setItem(progressStorageKey, String(Math.floor(t)));
                } catch { /* ignore */ }
              }
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              try {
                localStorage.removeItem(progressStorageKey);
              } catch { /* ignore */ }
            }}
            onError={() => setAudioError('오디오 파일을 불러오지 못했습니다.')}
          />

          {/* Seek bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <span style={{ fontSize: '0.73rem', color: '#e9d5ff', minWidth: '34px', fontVariantNumeric: 'tabular-nums' }}>
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.5}
              value={Math.min(currentTime, duration || 1)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="팟캐스트 재생 위치"
              style={{ flex: 1, accentColor: '#c084fc', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', minWidth: '34px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              {formatTime(duration)}
            </span>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => handleSkip(-15)}
              title="15초 뒤로"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '3px',
                padding: '6px 10px', borderRadius: '999px',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)',
                color: '#f3e8ff', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} /> 15초
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                padding: '9px 22px', borderRadius: '999px',
                background: 'linear-gradient(135deg, #a855f7, #d4af37)',
                border: 'none', color: '#111827', fontSize: '0.88rem', fontWeight: 800,
                cursor: 'pointer', boxShadow: '0 4px 14px rgba(168,85,247,0.35)',
              }}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
              {isPlaying ? '일시정지' : (currentTime > 2 ? '이어듣기' : '팟캐스트 재생')}
            </button>

            <button
              type="button"
              onClick={() => handleSkip(15)}
              title="15초 앞으로"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '3px',
                padding: '6px 10px', borderRadius: '999px',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)',
                color: '#f3e8ff', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer',
              }}
            >
              15초 <RotateCw size={14} />
            </button>

            <button
              type="button"
              onClick={handleCycleSpeed}
              title="재생 배속 변경"
              style={{
                padding: '6px 11px', borderRadius: '999px',
                background: 'rgba(212,175,55,0.14)', border: '1px solid rgba(212,175,55,0.4)',
                color: 'var(--accent-gold)', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer',
              }}
            >
              {speed.toFixed(speed === 1 ? 1 : 2)}x
            </button>
          </div>

          {audioError && (
            <div style={{ fontSize: '0.75rem', color: '#fca5a5', textAlign: 'center' }}>{audioError}</div>
          )}
        </div>
      )}

      {/* Chapters (Timestamp Jump) */}
      {canStreamInline && chapters.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {chapters.map((ch, idx) => {
            const nextSec = chapters[idx + 1]?.timeSec ?? Infinity;
            const active = currentTime >= (ch.timeSec || 0) && currentTime < nextSec;
            return (
              <button
                key={`${ch.label}-${idx}`}
                type="button"
                onClick={() => handleSeek(ch.timeSec || 0)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '999px',
                  fontSize: '0.74rem',
                  fontWeight: active ? 800 : 600,
                  cursor: 'pointer',
                  border: active ? '1px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.16)',
                  background: active ? 'rgba(212,175,55,0.22)' : 'rgba(255,255,255,0.05)',
                  color: active ? 'var(--accent-gold)' : '#e9d5ff',
                }}
              >
                {formatTime(ch.timeSec || 0)} {ch.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Weekly Missions Checklist */}
      {missions.length > 0 && (
        <div
          style={{
            background: 'rgba(16,185,129,0.08)',
            border: '1px solid rgba(16,185,129,0.28)',
            borderRadius: '10px',
            padding: '0.75rem 0.9rem',
          }}
        >
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#6ee7b7', marginBottom: '0.45rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>✅ 한 주 실천 미션</span>
            <span>{doneCount}/{missions.length} 완료</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {missions.map((m, idx) => {
              const checked = !!checkedMissions[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleMission(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    background: 'transparent',
                    border: 'none',
                    padding: '2px 0',
                    textAlign: 'left',
                    color: checked ? '#6ee7b7' : 'var(--text-primary)',
                    textDecoration: checked ? 'line-through' : 'none',
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    lineHeight: 1.45,
                  }}
                >
                  {checked ? <CheckCircle2 size={16} color="#34d399" /> : <Circle size={16} color="#9ca3af" />}
                  <span>{m}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Small-group Discussion Questions */}
      {questions.length > 0 && (
        <div
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '10px',
            padding: '0.75rem 0.9rem',
          }}
        >
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MessageCircle size={14} /> 구역·가정 나눔 질문
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.32rem', fontSize: '0.81rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
            {questions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Quiz CTA */}
      {onOpenQuiz && (
        <button
          type="button"
          onClick={onOpenQuiz}
          style={{
            alignSelf: 'flex-start',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 13px',
            borderRadius: '8px',
            background: 'rgba(212,175,55,0.15)',
            border: '1px solid rgba(212,175,55,0.4)',
            color: 'var(--accent-gold)',
            fontSize: '0.78rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <Sparkles size={13} /> 들은 내용으로 설교 퀴즈 도전하기
        </button>
      )}
    </div>
  );
}

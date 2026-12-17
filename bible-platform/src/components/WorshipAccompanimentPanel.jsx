import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Download,
  FileMusic,
  Info,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sliders,
  Square,
  Trash2,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { buildPerformanceFromTrack, transposeKeyName } from '../audio/chordArrangementEngine';
import {
  clearWorshipAudioCache,
  deleteOfflineWorshipTrack,
  getAudioCacheStats,
  loadOfflineWorshipTrack,
  loadWorshipPrefs,
  parseMidiArrayBufferToWorshipTrack,
  saveOfflineWorshipTrack,
  saveWorshipPrefs,
} from '../audio/offlineWorshipStorage';
import { loadHymnMidiTrack, preloadAllHymnMidisToCache } from '../audio/hymnMidiLoader';
import { TRACK_KEYS, TRACK_META, worshipEngine } from '../audio/worshipAccompanimentEngine';
import { resolveCcmWorshipTrack, resolveHymnWorshipTrack } from '../data/worshipTracksData';

const STYLE_OPTIONS = [
  { id: 'piano', label: '🎹 피아노 단독', desc: '자연스러운 교회 피아노 반주 (기본)' },
  { id: 'worship', label: '🎸 워십', desc: '피아노 · 기타 · 스트링 · 베이스 · 패드 · 드럼' },
  { id: 'meditation', label: '🕊️ 묵상형', desc: '느린 피아노 · 스트링 · 패드 · 공간 잔향' },
];

function formatTimeSec(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function WorshipAccompanimentPanel({
  kind = 'hymn', // 'hymn' | 'ccm'
  songItem,
  onPrevSong,
  onNextSong,
  hasPrev = false,
  hasNext = false,
  autoPlayOnLoad = false,
  onSectionChange,
  autoScrollLyrics = true,
  onToggleAutoScrollLyrics,
  showToast,
}) {
  const songKey = kind === 'hymn' ? `hymn:${songItem?.num}` : `ccm:${songItem?.code}`;
  const midiInputRef = useRef(null);
  const autoPlayedKeyRef = useRef(null);

  const [customOfflineTrack, setCustomOfflineTrack] = useState(null);
  const [loadedMidiState, setLoadedMidiState] = useState({ songKey: null, track: null, failed: false });
  const [snap, setSnap] = useState(() => worshipEngine.getSnapshot());
  const [showMixer, setShowMixer] = useState(false);
  const [showOfflineTools, setShowOfflineTools] = useState(false);
  const [showCustomChordEditor, setShowCustomChordEditor] = useState(false);
  const [showLicenseInfo, setShowLicenseInfo] = useState(false);
  const [continuousPlay, setContinuousPlay] = useState(() => Boolean(loadWorshipPrefs()?.continuousPlay));
  const [includeMelody, setIncludeMelody] = useState(() => loadWorshipPrefs()?.includeMelody !== false);
  const [cacheStats, setCacheStats] = useState({ supported: true, cachedCount: 0 });
  const [cachingAudio, setCachingAudio] = useState(false);
  const [loadProgressText, setLoadProgressText] = useState('');

  // 사용자 코드 진행 편집 상태
  const [customKeyInput, setCustomKeyInput] = useState('G');
  const [customBpmInput, setCustomBpmInput] = useState(72);
  const [customTsInput, setCustomTsInput] = useState('4/4');
  const [customChordsInput, setCustomChordsInput] = useState('G D/F# Em7 Bm7 C G/B Am7 D');

  const midiFailedForSong = loadedMidiState.songKey === songKey && loadedMidiState.failed;
  const baseResolvedTrack = useMemo(() => {
    return kind === 'hymn'
      ? resolveHymnWorshipTrack(songItem, customOfflineTrack, { skipManifestMidi: midiFailedForSong })
      : resolveCcmWorshipTrack(songItem, customOfflineTrack, { skipManifestMidi: midiFailedForSong });
  }, [kind, songItem, customOfflineTrack, midiFailedForSong]);

  const resolvedTrack = useMemo(() => {
    if (
      (baseResolvedTrack?.sourceType === 'hymn_midi' || baseResolvedTrack?.sourceType === 'ccm_midi') &&
      loadedMidiState.songKey === songKey &&
      loadedMidiState.track
    ) {
      return loadedMidiState.track;
    }
    return baseResolvedTrack;
  }, [baseResolvedTrack, loadedMidiState, songKey]);

  // IndexedDB 오프라인 트랙, 558곡 MIDI, CacheStorage 상태 불러오기
  useEffect(() => {
    let active = true;
    loadOfflineWorshipTrack(songKey).then((saved) => {
      if (active) setCustomOfflineTrack(saved || null);
    });
    getAudioCacheStats().then((st) => {
      if (active) setCacheStats(st);
    });
    return () => {
      active = false;
    };
  }, [songKey]);

  useEffect(() => {
    if (!baseResolvedTrack?.needsMidiLoad || !baseResolvedTrack?.midiUrl) return undefined;
    let active = true;
    loadHymnMidiTrack(baseResolvedTrack)
      .then((fullTrack) => {
        if (active) {
          setLoadedMidiState({ songKey, track: fullTrack, failed: false });
        }
      })
      .catch(() => {
        if (active) {
          setLoadedMidiState({ songKey, track: null, failed: true });
        }
      });
    return () => {
      active = false;
    };
  }, [baseResolvedTrack, songKey]);

  // 엔진 이벤트 구독
  useEffect(() => {
    const unsub = worshipEngine.subscribe((ev) => {
      setSnap(worshipEngine.getSnapshot());
      if (onSectionChange) {
        onSectionChange({
          sectionId: ev.activeSectionId,
          sectionLabel: ev.activeSectionLabel,
          lyricIndex: ev.activeSectionLyricIndex,
          currentBar: ev.currentBar,
          totalBars: ev.totalBars,
          state: ev.state,
        });
      }
      if (ev.type === 'ended' && continuousPlay && hasNext && onNextSong) {
        onNextSong({ autoPlay: true });
      }
      if (ev.type === 'cache_updated') {
        getAudioCacheStats().then(setCacheStats);
      }
    });
    return () => unsub();
  }, [continuousPlay, hasNext, onNextSong, onSectionChange]);

  // 곡 또는 스타일 변경 시 반주 퍼포먼스 빌드 후 엔진에 적재
  const currentStyle = snap.style;
  const hasMelodyGuide = useMemo(
    () => Boolean(resolvedTrack?.sections?.some((s) => Array.isArray(s.melodies) && s.melodies.some(Boolean))),
    [resolvedTrack],
  );
  useEffect(() => {
    if (!resolvedTrack || resolvedTrack.needsMidiLoad) return;
    const perf = buildPerformanceFromTrack(resolvedTrack, currentStyle, { includeMelody });
    const prevPlaying = worshipEngine.state === 'playing';
    const isNewSong = autoPlayedKeyRef.current !== songKey;

    if (isNewSong) {
      worshipEngine.setBpm(resolvedTrack.tempo || 72);
      worshipEngine.setTranspose(0);
    }
    worshipEngine.setPerformance(perf, { resetBeat: isNewSong });

    if (autoPlayOnLoad && isNewSong) {
      autoPlayedKeyRef.current = songKey;
      worshipEngine.play().catch(() => {});
    } else if (!isNewSong && prevPlaying) {
      // 같은 곡 안에서 스타일·멜로디 옵션 변경 시 이어서 재생
      worshipEngine.play().catch(() => {});
    } else {
      autoPlayedKeyRef.current = songKey;
    }
  }, [resolvedTrack, currentStyle, includeMelody, songKey, autoPlayOnLoad]);

  // 언마운트 시 재생 정지
  useEffect(() => {
    return () => {
      worshipEngine.stop();
    };
  }, []);

  const handleTogglePlay = async () => {
    if (snap.state === 'playing') {
      worshipEngine.pause();
      return;
    }
    try {
      let activeTrack = resolvedTrack;
      if (activeTrack?.needsMidiLoad && activeTrack?.midiUrl) {
        setLoadProgressText('원곡 MIDI 악보 불러오는 중...');
        activeTrack = await loadHymnMidiTrack(activeTrack);
        setLoadedMidiState({ songKey, track: activeTrack, failed: false });
        const perf = buildPerformanceFromTrack(activeTrack, currentStyle, { includeMelody });
        worshipEngine.setBpm(activeTrack.tempo || 72);
        worshipEngine.setPerformance(perf, { resetBeat: true });
      }
      await worshipEngine.play((prog) => {
        if (prog && prog.total) {
          setLoadProgressText(`악기 음원 불러오는 중 (${prog.loaded}/${prog.total})`);
        }
      });
      setLoadProgressText('');
      getAudioCacheStats().then(setCacheStats);
    } catch {
      setLoadProgressText('');
      if (showToast) {
        showToast('오프라인 상태이거나 음원 로딩에 실패했습니다. 인터넷 연결 시 오프라인 저장을 먼저 진행해 주세요.', 'error');
      }
    }
  };

  const handleJumpKind = (kindToFind) => {
    const sections = worshipEngine.performance?.sections || [];
    const found = sections.find((s) => s.kind === kindToFind);
    if (!found) {
      if (showToast) showToast(kindToFind === 'intro' ? '이 곡에는 전주 구간이 없습니다.' : '이 곡에는 간주 구간이 없습니다.');
      return;
    }
    worshipEngine.jumpToSection(found.id);
    if (snap.state !== 'playing') {
      handleTogglePlay();
    }
  };

  const handleCycleRepeat = () => {
    const order = ['off', 'all', 'verse'];
    const next = order[(order.indexOf(snap.repeatMode) + 1) % order.length];
    worshipEngine.setRepeatMode(next);
    if (showToast) {
      const msg = next === 'all' ? '🔁 전체 찬양 반복' : next === 'verse' ? '🔂 현재 절 반복' : '반복 끄기';
      showToast(msg);
    }
  };

  const handleToggleContinuous = () => {
    const next = !continuousPlay;
    setContinuousPlay(next);
    const prev = loadWorshipPrefs() || {};
    saveWorshipPrefs({ ...prev, continuousPlay: next });
  };

  const handleToggleMelodyGuide = () => {
    const next = !includeMelody;
    setIncludeMelody(next);
    const prev = loadWorshipPrefs() || {};
    saveWorshipPrefs({ ...prev, includeMelody: next });
    if (showToast) {
      showToast(next ? '🎵 피아노·스트링에 원곡 주선율(멜로디)이 함께 연주됩니다.' : '🎹 주선율을 끄고 순수 코드 반주만 연주합니다.');
    }
  };

  const handleImportMidiFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const parsed = parseMidiArrayBufferToWorshipTrack(buf, {
        songKey,
        title: songItem?.title || file.name,
        originalKey: resolvedTrack?.originalKey || 'C',
      });
      await saveOfflineWorshipTrack(songKey, parsed);
      setCustomOfflineTrack(parsed);
      if (showToast) showToast(`🎹 MIDI 파일(${file.name})이 이 곡에 연결·오프라인 저장되었습니다!`);
    } catch (err) {
      console.error('MIDI 파싱 오류:', err);
      if (showToast) showToast('유효한 MIDI(.mid) 파일이 아닙니다.', 'error');
    }
  };

  const handleSaveCustomChords = async (e) => {
    e.preventDefault();
    const bars = customChordsInput
      .trim()
      .split(/[\s,|]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (bars.length < 2) {
      if (showToast) showToast('최소 2마디 이상의 코드를 입력해 주세요 (예: G D/F# Em7 D).');
      return;
    }
    const track = {
      songKey,
      title: songItem?.title || '사용자 코드 반주',
      sourceType: 'user_chords',
      originalKey: customKeyInput.trim() || 'G',
      tempo: Math.max(40, Math.min(150, Number(customBpmInput) || 72)),
      timeSignature: customTsInput || '4/4',
      sections: [
        { id: 'intro', label: '전주', kind: 'intro', bars: bars.slice(0, Math.min(4, bars.length)) },
        { id: 'verse_1', label: '1절', kind: 'verse', lyricIndex: 0, bars },
        { id: 'chorus_1', label: '후렴', kind: 'chorus', lyricIndex: 1, bars },
      ],
    };
    await saveOfflineWorshipTrack(songKey, track);
    setCustomOfflineTrack(track);
    setShowCustomChordEditor(false);
    if (showToast) showToast('🎼 나만의 코드 반주가 저장되어 오프라인에서도 재생됩니다!');
  };

  const handleRemoveOfflineTrack = async () => {
    await deleteOfflineWorshipTrack(songKey);
    setCustomOfflineTrack(null);
    if (showToast) showToast('사용자 지정 반주가 삭제되고 기본 반주로 돌아갔습니다.');
  };

  const handleCacheOfflineAudio = async (includeWorship) => {
    if (cachingAudio) return;
    setCachingAudio(true);
    try {
      await worshipEngine.preloadOfflineBundle(includeWorship, (prog) => {
        if (prog && prog.total) {
          setLoadProgressText(`오프라인 음원 저장 중 (${prog.loaded}/${prog.total})`);
        }
      });
      const stats = await getAudioCacheStats();
      setCacheStats(stats);
      if (showToast) {
        showToast(
          includeWorship
            ? '✅ 피아노+워십 멀티악기 음원이 기기에 오프라인 저장되었습니다!'
            : '✅ 그랜드 피아노 음원이 기기에 오프라인 저장되었습니다!'
        );
      }
    } catch {
      if (showToast) showToast('음원 저장 중 네트워크 오류가 발생했습니다.', 'error');
    } finally {
      setCachingAudio(false);
      setLoadProgressText('');
    }
  };

  const handleCacheAllMidis = async () => {
    if (cachingAudio) return;
    setCachingAudio(true);
    try {
      await preloadAllHymnMidisToCache((prog) => {
        if (prog && prog.total) {
          setLoadProgressText(`558곡 찬송가 MIDI 저장 중 (${prog.loaded}/${prog.total})`);
        }
      });
      const stats = await getAudioCacheStats();
      setCacheStats(stats);
      if (showToast) {
        showToast('🎼 통일찬송가 558곡 전체 MIDI 반주가 기기에 오프라인 저장되었습니다!');
      }
    } catch {
      if (showToast) showToast('MIDI 오프라인 저장 중 오류가 발생했습니다.', 'error');
    } finally {
      setCachingAudio(false);
      setLoadProgressText('');
    }
  };

  const handleClearAudioCache = async () => {
    await clearWorshipAudioCache();
    const st = await getAudioCacheStats();
    setCacheStats(st);
    if (showToast) showToast('오프라인 음원 캐시가 비워졌습니다.');
  };

  const baseKey = resolvedTrack?.originalKey || 'G';
  const currentKey = transposeKeyName(baseKey, snap.transpose);
  const baseTempo = resolvedTrack?.tempo || 72;
  const sections = worshipEngine.performance?.sections || [];

  const sourceBadge =
    resolvedTrack?.sourceType === 'user_midi'
      ? { text: '🎹 내 MIDI 연결', bg: 'rgba(168,85,247,0.2)', color: '#d8b4fe' }
      : resolvedTrack?.sourceType === 'user_chords'
      ? { text: '🎼 내 코드 반주', bg: 'rgba(56,189,248,0.2)', color: '#7dd3fc' }
      : resolvedTrack?.sourceType === 'hymn_midi'
      ? { text: '🎼 전곡 원곡 MIDI', bg: 'rgba(74,222,128,0.2)', color: '#4ade80' }
      : resolvedTrack?.sourceType === 'ccm_midi'
      ? { text: '🎼 원곡 피아노 MIDI', bg: 'rgba(74,222,128,0.2)', color: '#4ade80' }
      : resolvedTrack?.sourceType === 'satb_score'
      ? { text: '🎼 4성부 원곡 반주', bg: 'rgba(74,222,128,0.2)', color: '#4ade80' }
      : resolvedTrack?.sourceType === 'curated'
      ? { text: hasMelodyGuide ? '🎼 원곡 멜로디+코드' : '🎹 원곡 코드 반주', bg: hasMelodyGuide ? 'rgba(74,222,128,0.18)' : 'rgba(56,189,248,0.18)', color: hasMelodyGuide ? '#4ade80' : '#7dd3fc' }
      : { text: kind === 'hymn' ? '🎹 기본 반주 (개인 MIDI 연결 가능)' : '🕊️ 묵상 반주 프리셋', bg: 'rgba(212,175,55,0.18)', color: 'var(--accent-gold)' };

  return (
    <div
      style={{
        background: 'linear-gradient(155deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.88))',
        border: '1px solid rgba(212, 175, 55, 0.35)',
        borderRadius: '14px',
        padding: '12px 14px',
        margin: '0 0 10px',
      }}
    >
      {/* 상단 메타: 제목 · 출처 배지 · 마디/시간 · 오프라인 상태 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', minWidth: 0 }}>
          <span style={{ padding: '2px 8px', borderRadius: '8px', background: sourceBadge.bg, color: sourceBadge.color, fontSize: '0.7rem', fontWeight: 800 }}>
            {sourceBadge.text}
          </span>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {kind === 'hymn' ? `${songItem?.num}장 ` : ''}{songItem?.title}
          </span>
          {snap.activeSectionLabel && (
            <span style={{ padding: '1px 7px', borderRadius: '8px', background: 'rgba(212,175,55,0.18)', color: 'var(--accent-gold)', fontSize: '0.7rem', fontWeight: 800 }}>
              {snap.activeSectionLabel} · {snap.currentBar}/{snap.totalBars}마디
            </span>
          )}
          {snap.activeChord && (
            <span style={{ padding: '1px 7px', borderRadius: '8px', background: 'rgba(168,85,247,0.2)', color: '#d8b4fe', fontSize: '0.72rem', fontWeight: 800 }}>
              코드 {snap.activeChord}
            </span>
          )}
          {(resolvedTrack?.satbData?.fermataBeats?.length > 0 || resolvedTrack?.hasFermata) ? (
            <span style={{ padding: '1px 7px', borderRadius: '8px', background: 'rgba(56,189,248,0.16)', color: '#7dd3fc', fontSize: '0.68rem', fontWeight: 700 }}>
              𝄐 늘임표 반영
            </span>
          ) : kind === 'hymn' ? (
            <span style={{ padding: '1px 7px', borderRadius: '8px', background: 'rgba(56,189,248,0.12)', color: '#93c5fd', fontSize: '0.68rem', fontWeight: 700 }}>
              𝄐 종지 호흡
            </span>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '0.7rem', color: cacheStats.cachedCount > 0 ? '#4ade80' : 'var(--text-secondary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <WifiOff size={11} />
            {cacheStats.cachedCount > 0 ? `오프라인 준비됨 (${cacheStats.cachedCount})` : '온라인/캐시 대기'}
          </span>
          <button
            type="button"
            onClick={() => setShowLicenseInfo((v) => !v)}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '2px', display: 'flex' }}
            title="오픈소스 음원 및 라이선스 정보"
          >
            <Info size={14} />
          </button>
        </div>
      </div>

      {loadProgressText && (
        <div style={{ fontSize: '0.73rem', color: 'var(--accent-gold)', marginBottom: '6px', fontWeight: 700 }}>
          ⏳ {loadProgressText}
        </div>
      )}

      {showLicenseInfo && (
        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.28)', padding: '8px 10px', borderRadius: '8px', marginBottom: '8px', lineHeight: 1.5 }}>
          • 반주 엔진: <strong>smplr</strong> (MIT) + <strong>@tonejs/midi</strong> (MIT) + Web Audio API (유료 API·유튜브 광고 없음)<br />
          • 피아노 음원: <strong>Splendid Grand Piano</strong> (CC / smpldsnds) · 워십 악기: <strong>FluidR3_GM</strong> (MIT) · 4성부 악보: <strong>OpenHymnal · freehymns</strong> (Public Domain)
        </div>
      )}

      {/* 재생 위치 탐색 슬라이더 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', minWidth: '36px', fontVariantNumeric: 'tabular-nums' }}>
          {formatTimeSec(snap.currentSeconds)}
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(1, snap.totalBeats || 1)}
          step={0.25}
          value={snap.currentBeat}
          onChange={(e) => worshipEngine.seekToBeat(Number(e.target.value))}
          style={{ flex: 1, accentColor: '#d4af37', cursor: 'pointer' }}
        />
        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', minWidth: '36px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
          {formatTimeSec(snap.totalSeconds)}
        </span>
      </div>

      {/* 핵심 트랜스포트 버튼: 이전곡 · 처음 · 재생/일시정지 · 정지 · 다음곡 · 반복 · 연속 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onPrevSong && onPrevSong({ autoPlay: snap.state === 'playing' })}
            title="이전 찬송가/곡"
            style={{ padding: '6px 8px', borderRadius: '9px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: hasPrev ? '#fff' : '#64748b', cursor: hasPrev ? 'pointer' : 'not-allowed', display: 'flex' }}
          >
            <SkipBack size={15} />
          </button>

          <button
            type="button"
            onClick={() => worshipEngine.seekToBeat(0)}
            title="처음부터"
            style={{ padding: '6px 8px', borderRadius: '9px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: '#fff', cursor: 'pointer', display: 'flex' }}
          >
            <RotateCcw size={15} />
          </button>

          <button
            type="button"
            disabled={snap.state === 'loading'}
            onClick={handleTogglePlay}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '7px 15px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--accent-gold)',
              color: '#111',
              fontWeight: 800,
              fontSize: '0.84rem',
              cursor: snap.state === 'loading' ? 'wait' : 'pointer',
            }}
          >
            {snap.state === 'playing' ? <Pause size={15} /> : <Play size={15} />}
            {snap.state === 'loading' ? '음원 로딩...' : snap.state === 'playing' ? '일시정지' : '반주 재생'}
          </button>

          <button
            type="button"
            onClick={() => worshipEngine.stop()}
            title="정지"
            style={{ padding: '6px 8px', borderRadius: '9px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: '#fff', cursor: 'pointer', display: 'flex' }}
          >
            <Square size={15} />
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onNextSong && onNextSong({ autoPlay: snap.state === 'playing' })}
            title="다음 찬송가/곡"
            style={{ padding: '6px 8px', borderRadius: '9px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: hasNext ? '#fff' : '#64748b', cursor: hasNext ? 'pointer' : 'not-allowed', display: 'flex' }}
          >
            <SkipForward size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => handleJumpKind('intro')}
            style={{ padding: '5px 9px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: snap.activeSectionId === 'intro' ? 'rgba(212,175,55,0.2)' : 'rgba(255,255,255,0.05)', color: snap.activeSectionId === 'intro' ? 'var(--accent-gold)' : 'var(--text-secondary)', fontSize: '0.73rem', fontWeight: 700, cursor: 'pointer' }}
          >
            전주
          </button>
          <button
            type="button"
            onClick={() => handleJumpKind('interlude')}
            style={{ padding: '5px 9px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: snap.activeSectionId === 'interlude' ? 'rgba(212,175,55,0.2)' : 'rgba(255,255,255,0.05)', color: snap.activeSectionId === 'interlude' ? 'var(--accent-gold)' : 'var(--text-secondary)', fontSize: '0.73rem', fontWeight: 700, cursor: 'pointer' }}
          >
            간주
          </button>
          <button
            type="button"
            onClick={handleCycleRepeat}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '5px 9px',
              borderRadius: '8px',
              border: `1px solid ${snap.repeatMode !== 'off' ? '#4ade80' : 'var(--glass-border)'}`,
              background: snap.repeatMode !== 'off' ? 'rgba(74,222,128,0.16)' : 'rgba(255,255,255,0.05)',
              color: snap.repeatMode !== 'off' ? '#4ade80' : 'var(--text-secondary)',
              fontSize: '0.73rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Repeat size={12} />
            {snap.repeatMode === 'all' ? '전체반복' : snap.repeatMode === 'verse' ? '절반복' : '반복끔'}
          </button>
          <button
            type="button"
            onClick={handleToggleContinuous}
            style={{
              padding: '5px 9px',
              borderRadius: '8px',
              border: `1px solid ${continuousPlay ? '#38bdf8' : 'var(--glass-border)'}`,
              background: continuousPlay ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.05)',
              color: continuousPlay ? '#7dd3fc' : 'var(--text-secondary)',
              fontSize: '0.73rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {continuousPlay ? '연속재생 ON' : '연속재생'}
          </button>
        </div>
      </div>

      {/* 구간 빠른 이동 칩 */}
      {sections.length > 1 && (
        <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '6px', marginBottom: '8px' }}>
          {sections.map((sec) => {
            const active = snap.activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => worshipEngine.jumpToSection(sec.id)}
                style={{
                  flexShrink: 0,
                  padding: '3px 9px',
                  borderRadius: '12px',
                  border: active ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                  background: active ? 'rgba(212,175,55,0.2)' : 'rgba(255,255,255,0.03)',
                  color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  fontSize: '0.71rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
      )}

      {/* 반주 스타일 · 키 변경 · 템포 조절 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '8px', marginBottom: '8px' }}>
        {/* 반주 스타일 */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '7px 9px' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '5px', fontWeight: 700 }}>
            반주 스타일
          </div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {STYLE_OPTIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                title={st.desc}
                onClick={() => worshipEngine.applyStylePreset(st.id)}
                style={{
                  flex: '1 1 auto',
                  padding: '4px 7px',
                  borderRadius: '8px',
                  border: snap.style === st.id ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                  background: snap.style === st.id ? 'rgba(212,175,55,0.2)' : 'transparent',
                  color: snap.style === st.id ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* 키 변경 (반음 단위) */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '7px 9px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '5px', fontWeight: 700 }}>
            <span>키 변경 (원곡 {baseKey})</span>
            <span style={{ color: 'var(--accent-gold)' }}>
              {currentKey} {snap.transpose === 0 ? '(원키)' : `(${snap.transpose > 0 ? `+${snap.transpose}` : snap.transpose})`}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <button type="button" onClick={() => worshipEngine.setTranspose(snap.transpose - 1)} style={{ flex: 1, padding: '4px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontWeight: 700, fontSize: '0.76rem', cursor: 'pointer' }}>
              ♭ -1
            </button>
            <button type="button" onClick={() => worshipEngine.setTranspose(0)} style={{ padding: '4px 9px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.72rem', cursor: 'pointer' }}>
              원키
            </button>
            <button type="button" onClick={() => worshipEngine.setTranspose(snap.transpose + 1)} style={{ flex: 1, padding: '4px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontWeight: 700, fontSize: '0.76rem', cursor: 'pointer' }}>
              ♯ +1
            </button>
          </div>
        </div>

        {/* 템포 변경 (BPM) */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '7px 9px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '5px', fontWeight: 700 }}>
            <span>템포 (원곡 {baseTempo} BPM)</span>
            <span style={{ color: '#4ade80' }}>{snap.bpm} BPM</span>
          </div>
          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            <button type="button" onClick={() => worshipEngine.setBpm(snap.bpm - 4)} style={{ padding: '3px 7px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontSize: '0.74rem', cursor: 'pointer' }}>
              -
            </button>
            <input
              type="range"
              min={45}
              max={135}
              value={snap.bpm}
              onChange={(e) => worshipEngine.setBpm(Number(e.target.value))}
              style={{ flex: 1, accentColor: '#4ade80', cursor: 'pointer' }}
            />
            <button type="button" onClick={() => worshipEngine.setBpm(snap.bpm + 4)} style={{ padding: '3px 7px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontSize: '0.74rem', cursor: 'pointer' }}>
              +
            </button>
            <button type="button" onClick={() => worshipEngine.setBpm(baseTempo)} style={{ padding: '3px 6px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'transparent', color: 'var(--text-secondary)', fontSize: '0.68rem', cursor: 'pointer' }}>
              원속
            </button>
          </div>
        </div>
      </div>

      {/* 피아노 기본 + 원하는 배경 악기 자유 선택 바 */}
      <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '7px 9px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
            반주 악기 레이어 <span style={{ color: '#94a3b8', fontWeight: 500 }}>(피아노 기본 · 원하는 악기 추가 선택)</span>
          </span>
          {TRACK_KEYS.some((k) => k !== 'piano' && snap.trackSettings[k]?.enabled) && (
            <button
              type="button"
              onClick={() => worshipEngine.applyStylePreset('piano')}
              style={{ padding: '2px 7px', borderRadius: '8px', border: '1px solid rgba(212,175,55,0.35)', background: 'rgba(212,175,55,0.1)', color: 'var(--accent-gold)', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer' }}
            >
              피아노만 남기기
            </button>
          )}
        </div>
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          {hasMelodyGuide && (
            <button
              type="button"
              onClick={handleToggleMelodyGuide}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 9px',
                borderRadius: '14px',
                border: `1px solid ${includeMelody ? '#4ade80' : 'var(--glass-border)'}`,
                background: includeMelody ? 'rgba(74, 222, 128, 0.18)' : 'rgba(255,255,255,0.03)',
                color: includeMelody ? '#4ade80' : 'var(--text-secondary)',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {includeMelody ? '🎵 멜로디 포함' : '🎹 반주만'}
            </button>
          )}
          {TRACK_KEYS.map((key) => {
            const meta = TRACK_META[key];
            const enabled = Boolean(snap.trackSettings[key]?.enabled);
            return (
              <button
                key={key}
                type="button"
                onClick={() => worshipEngine.setTrackEnabled(key, !enabled)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 9px',
                  borderRadius: '14px',
                  border: `1px solid ${enabled ? meta.color : 'var(--glass-border)'}`,
                  background: enabled ? `${meta.color}24` : 'rgba(255,255,255,0.03)',
                  color: enabled ? meta.color : 'var(--text-secondary)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <span>{meta.icon}</span>
                <span>{meta.label}</span>
                {key === 'piano' && <span style={{ fontSize: '0.64rem', opacity: 0.8 }}>(기본)</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* 하단 도구 줄: 악기 믹서 · 가사 자동스크롤 · MIDI/오프라인 관리 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowMixer((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 10px',
              borderRadius: '14px',
              border: `1px solid ${showMixer ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
              background: showMixer ? 'rgba(212,175,55,0.16)' : 'rgba(255,255,255,0.05)',
              color: showMixer ? 'var(--accent-gold)' : 'var(--text-secondary)',
              fontSize: '0.73rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Sliders size={12} /> 악기 · 음량 믹서 {showMixer ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>

          <button
            type="button"
            onClick={() => setShowOfflineTools((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 10px',
              borderRadius: '14px',
              border: `1px solid ${showOfflineTools ? '#4ade80' : 'var(--glass-border)'}`,
              background: showOfflineTools ? 'rgba(74,222,128,0.16)' : 'rgba(255,255,255,0.05)',
              color: showOfflineTools ? '#4ade80' : 'var(--text-secondary)',
              fontSize: '0.73rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <FileMusic size={12} /> MIDI · 오프라인 관리
          </button>
        </div>

        {onToggleAutoScrollLyrics && (
          <button
            type="button"
            onClick={onToggleAutoScrollLyrics}
            style={{
              padding: '4px 10px',
              borderRadius: '14px',
              border: `1px solid ${autoScrollLyrics ? '#38bdf8' : 'var(--glass-border)'}`,
              background: autoScrollLyrics ? 'rgba(56,189,248,0.14)' : 'transparent',
              color: autoScrollLyrics ? '#7dd3fc' : 'var(--text-secondary)',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {autoScrollLyrics ? '📜 가사 자동스크롤 ON' : '📜 가사 자동스크롤 OFF'}
          </button>
        )}
      </div>

      {/* 악기별 ON/OFF & 음량 믹서 */}
      {showMixer && (
        <div style={{ marginTop: '9px', padding: '10px', borderRadius: '10px', background: 'rgba(0,0,0,0.28)', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', paddingBottom: '7px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <Volume2 size={14} color="var(--accent-gold)" />
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-primary)', minWidth: '72px' }}>전체 음량</span>
            <input
              type="range"
              min={0}
              max={100}
              value={snap.masterVolume}
              onChange={(e) => worshipEngine.setMasterVolume(Number(e.target.value))}
              style={{ flex: 1, accentColor: '#d4af37', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '0.72rem', color: 'var(--accent-gold)', width: '32px', textAlign: 'right' }}>{snap.masterVolume}%</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '7px' }}>
            {TRACK_KEYS.map((key) => {
              const meta = TRACK_META[key];
              const cfg = snap.trackSettings[key];
              return (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 6px', borderRadius: '8px', background: cfg.enabled ? 'rgba(255,255,255,0.04)' : 'transparent' }}>
                  <button
                    type="button"
                    onClick={() => worshipEngine.setTrackEnabled(key, !cfg.enabled)}
                    style={{
                      padding: '3px 8px',
                      borderRadius: '8px',
                      border: `1px solid ${cfg.enabled ? meta.color : 'var(--glass-border)'}`,
                      background: cfg.enabled ? `${meta.color}28` : 'transparent',
                      color: cfg.enabled ? meta.color : 'var(--text-secondary)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      minWidth: '88px',
                      textAlign: 'left',
                    }}
                  >
                    {meta.icon} {meta.label}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    disabled={!cfg.enabled}
                    value={cfg.volume}
                    onChange={(e) => worshipEngine.setTrackVolume(key, Number(e.target.value))}
                    style={{ flex: 1, accentColor: meta.color, cursor: cfg.enabled ? 'pointer' : 'not-allowed', opacity: cfg.enabled ? 1 : 0.4 }}
                  />
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', width: '28px', textAlign: 'right' }}>
                    {cfg.enabled ? cfg.volume : 'OFF'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MIDI 연결 · 커스텀 코드 반주 · 오프라인 음원 저장 */}
      {showOfflineTools && (
        <div style={{ marginTop: '9px', padding: '10px', borderRadius: '10px', background: 'rgba(0,0,0,0.28)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <input
              ref={midiInputRef}
              type="file"
              accept=".mid,.midi"
              style={{ display: 'none' }}
              onChange={handleImportMidiFile}
            />
            <button
              type="button"
              onClick={() => midiInputRef.current?.click()}
              style={{ padding: '5px 11px', borderRadius: '9px', border: '1px solid rgba(168,85,247,0.45)', background: 'rgba(168,85,247,0.16)', color: '#d8b4fe', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <FileMusic size={13} /> 개인 MIDI(.mid) 연결
            </button>

            <button
              type="button"
              onClick={() => setShowCustomChordEditor((v) => !v)}
              style={{ padding: '5px 11px', borderRadius: '9px', border: '1px solid rgba(56,189,248,0.45)', background: 'rgba(56,189,248,0.14)', color: '#7dd3fc', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}
            >
              🎼 코드 반주 직접 만들기
            </button>

            {customOfflineTrack && (
              <button
                type="button"
                onClick={handleRemoveOfflineTrack}
                style={{ padding: '5px 10px', borderRadius: '9px', border: '1px solid rgba(239,68,68,0.4)', background: 'rgba(239,68,68,0.12)', color: '#fca5a5', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={12} /> 내 반주 삭제
              </button>
            )}
          </div>

          {showCustomChordEditor && (
            <form onSubmit={handleSaveCustomChords} style={{ padding: '9px', borderRadius: '9px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '7px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  value={customKeyInput}
                  onChange={(e) => setCustomKeyInput(e.target.value)}
                  placeholder="원곡 키 (예: G)"
                  style={{ width: '78px', padding: '5px 8px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.25)', color: '#fff', fontSize: '14px' }}
                />
                <input
                  type="number"
                  value={customBpmInput}
                  onChange={(e) => setCustomBpmInput(e.target.value)}
                  placeholder="BPM"
                  style={{ width: '78px', padding: '5px 8px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.25)', color: '#fff', fontSize: '14px' }}
                />
                <select
                  value={customTsInput}
                  onChange={(e) => setCustomTsInput(e.target.value)}
                  style={{ padding: '5px 8px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(15,23,42,0.9)', color: '#fff', fontSize: '14px' }}
                >
                  <option value="4/4">4/4박자</option>
                  <option value="3/4">3/4박자</option>
                  <option value="6/8">6/8박자</option>
                </select>
              </div>
              <input
                type="text"
                value={customChordsInput}
                onChange={(e) => setCustomChordsInput(e.target.value)}
                placeholder="마디별 코드 (공백 구분 · 예: G D/F# Em7 Bm7 C G/B Am7 D)"
                style={{ width: '100%', boxSizing: 'border-box', padding: '6px 9px', borderRadius: '7px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.25)', color: '#fff', fontSize: '14px' }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                <button type="button" onClick={() => setShowCustomChordEditor(false)} style={{ padding: '4px 10px', borderRadius: '7px', border: 'none', background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)', fontSize: '0.73rem', cursor: 'pointer' }}>
                  취소
                </button>
                <button type="submit" style={{ padding: '4px 12px', borderRadius: '7px', border: 'none', background: '#38bdf8', color: '#082f49', fontWeight: 800, fontSize: '0.74rem', cursor: 'pointer' }}>
                  저장하고 연주하기
                </button>
              </div>
            </form>
          )}

          {/* 오프라인 CacheStorage 음원 다운로드 관리 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', paddingTop: '6px', borderTop: '1px dashed rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                disabled={cachingAudio}
                onClick={() => handleCacheOfflineAudio(false)}
                style={{ padding: '5px 10px', borderRadius: '8px', border: '1px solid rgba(74,222,128,0.45)', background: 'rgba(74,222,128,0.14)', color: '#4ade80', fontSize: '0.73rem', fontWeight: 700, cursor: cachingAudio ? 'wait' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Download size={12} /> 피아노 오프라인 저장
              </button>
              <button
                type="button"
                disabled={cachingAudio}
                onClick={() => handleCacheOfflineAudio(true)}
                style={{ padding: '5px 10px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', fontSize: '0.73rem', fontWeight: 700, cursor: cachingAudio ? 'wait' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Download size={12} /> 워십 전체 악기 저장
              </button>
              {kind === 'hymn' && (
                <button
                  type="button"
                  disabled={cachingAudio}
                  onClick={handleCacheAllMidis}
                  style={{ padding: '5px 10px', borderRadius: '8px', border: '1px solid rgba(56,189,248,0.45)', background: 'rgba(56,189,248,0.12)', color: '#7dd3fc', fontSize: '0.73rem', fontWeight: 700, cursor: cachingAudio ? 'wait' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <Download size={12} /> 전곡 558 MIDI 저장 (3MB)
                </button>
              )}
            </div>
            {cacheStats.cachedCount > 0 && (
              <button
                type="button"
                onClick={handleClearAudioCache}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.7rem', cursor: 'pointer', textDecoration: 'underline' }}
              >
                음원 캐시 비우기
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

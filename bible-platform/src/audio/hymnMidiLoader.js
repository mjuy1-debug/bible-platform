import MidiPkg from '@tonejs/midi';
import { WORSHIP_AUDIO_CACHE_NAME } from './offlineWorshipStorage.js';
import { parseTimeSignature } from './chordArrangementEngine.js';

const Midi = MidiPkg?.Midi || MidiPkg;

const memoryTrackCache = new Map();
const inflightLoads = new Map();

function getBaseUrl() {
  try {
    return import.meta?.env?.BASE_URL || '/bible-platform/';
  } catch {
    return '/bible-platform/';
  }
}

export function getHymnMidiUrl(hymnNum) {
  const pad = String(Number(hymnNum) || 1).padStart(3, '0');
  const base = getBaseUrl().replace(/\/?$/, '/');
  return `${base}hymn-midi/hymn${pad}.mid`;
}

export function getHymnScoreImageUrl(hymnNum) {
  const pad = String(Number(hymnNum) || 1).padStart(3, '0');
  const base = getBaseUrl().replace(/\/?$/, '/');
  return `${base}hymn-scores/hymn${pad}.png`;
}

export function expandManifestSections(compactSections = [], beatsPerBar = 4, totalBeats = 32) {
  if (!Array.isArray(compactSections) || compactSections.length === 0) {
    const bars = Math.max(1, Math.ceil(totalBeats / Math.max(1, beatsPerBar)));
    return [{ id: 'all', label: '전체 연주', kind: 'verse', lyricIndex: 0, startBar: 1, endBar: bars, startBeat: 0, endBeat: totalBeats }];
  }
  let verseIdx = 0;
  return compactSections.map((tuple, idx) => {
    const [startBeat, endBeat, kindCode, lyricIndex] = tuple;
    const kind = kindCode === 0 ? 'intro' : kindCode === 1 ? 'verse' : 'interlude';
    if (kind === 'verse') verseIdx += 1;
    const label = kind === 'intro' ? '전주' : kind === 'verse' ? `${verseIdx}절` : '아멘';
    const id = kind === 'intro' ? 'intro' : kind === 'verse' ? `verse_${verseIdx}` : `amen_${idx}`;
    const startBar = Math.max(1, Math.floor(startBeat / Math.max(1, beatsPerBar)) + 1);
    const endBar = Math.max(startBar, Math.ceil(endBeat / Math.max(1, beatsPerBar)));
    return {
      id,
      label,
      kind,
      ...(lyricIndex >= 0 ? { lyricIndex } : {}),
      startBar,
      endBar,
      startBeat,
      endBeat,
    };
  });
}

export function buildMidiTrackStub(hymnItem, manifestEntry) {
  const num = Number(hymnItem?.num || manifestEntry?.n || 1);
  const tsInfo = parseTimeSignature(manifestEntry?.ts || '4/4');
  const totalBeats = Number(manifestEntry?.b) || 64;
  const totalBars = Math.max(1, Math.ceil(totalBeats / Math.max(1, tsInfo.beatsPerBar)));
  const sections = expandManifestSections(manifestEntry?.s, tsInfo.beatsPerBar, totalBeats);

  return {
    songKey: `hymn:${num}`,
    hymnId: num,
    num,
    title: hymnItem?.title || `찬송가 ${num}장`,
    sourceType: 'hymn_midi',
    midiUrl: getHymnMidiUrl(num),
    originalKey: manifestEntry?.k || 'C',
    tempo: Number(manifestEntry?.t) || 84,
    timeSignature: manifestEntry?.ts || '4/4',
    hasFermata: true,
    totalBeats,
    totalBars,
    instruments: ['piano', 'strings', 'pad', 'guitar', 'bass', 'drums'],
    sections,
    needsMidiLoad: true,
    midiData: null,
  };
}

function getSectionKindAtBeat(sections, beat) {
  for (const sec of sections) {
    if (beat >= sec.startBeat - 0.05 && beat < sec.endBeat - 0.05) {
      return sec.kind;
    }
  }
  return 'verse';
}

function normalizeBassMidi(midiPitch) {
  let m = midiPitch;
  while (m > 52) m -= 12;
  while (m < 36) m += 12;
  return m;
}

function buildUpperVoicing(pitches = []) {
  const sorted = [...new Set(pitches)].sort((a, b) => a - b);
  if (sorted.length === 0) return [60, 64, 67];
  const uniquePcs = [];
  for (const m of sorted) {
    const pc = ((m % 12) + 12) % 12;
    if (!uniquePcs.includes(pc)) uniquePcs.push(pc);
  }
  const chosen = uniquePcs.slice(0, 4);
  return chosen.map((pc, idx) => {
    let m = 60 + pc;
    if (idx === 0 && m > 67) m -= 12;
    while (m < 55) m += 12;
    while (m > 74) m -= 12;
    return m;
  }).sort((a, b) => a - b);
}

// MIDI 바이너리(.mid) -> 실제 피아노 연주 + 선택 가능한 5개 워십 레이어(strings/pad/guitar/bass/drums) 생성
export function parseHymnMidiBufferToWorshipTrack(arrayBuffer, baseStub) {
  const midi = new Midi(arrayBuffer);
  const tempos = midi.header.tempos || [];
  const rawBpm = tempos.length > 0 && tempos[0].bpm ? tempos[0].bpm : (baseStub?.tempo || 84);
  const scaleToBeat = rawBpm / 60;
  const tsArr = midi.header.timeSignatures?.[0]?.timeSignature || [4, 4];
  const tsStr = `${tsArr[0] || 4}/${tsArr[1] || 4}`;
  const { beatsPerBar, denominator, numerator } = parseTimeSignature(baseStub?.timeSignature || tsStr);

  const pianoEvents = [];
  let maxEndBeat = 0;

  midi.tracks.forEach((track, tIdx) => {
    if (!track.notes || track.notes.length === 0) return;
    if (track.channel === 9) return;
    track.notes.forEach((n) => {
      const startBeat = Math.max(0, Number((n.time * scaleToBeat).toFixed(4)));
      const durationBeats = Math.max(0.12, Number((n.duration * scaleToBeat).toFixed(4)));
      const endBeat = startBeat + durationBeats;
      if (endBeat > maxEndBeat) maxEndBeat = endBeat;

      // 오른손(track 0) 멜로디 성부는 약간 또렷하게, 왼손 화음은 부드럽게 밸런싱
      const baseVel = n.velocity || 0.65;
      const tunedVel = tIdx === 0
        ? Math.max(0.32, Math.min(0.92, baseVel * 0.96))
        : Math.max(0.26, Math.min(0.84, baseVel * 0.88));

      pianoEvents.push({
        track: 'piano',
        midi: n.midi,
        startBeat,
        durationBeats,
        velocity: tunedVel,
      });
    });
  });

  pianoEvents.sort((a, b) => a.startBeat - b.startBeat || a.midi - b.midi);

  const totalBeats = Math.max(baseStub?.totalBeats || 0, maxEndBeat || 16);
  const totalBars = Math.max(1, Math.ceil(totalBeats / Math.max(1, beatsPerBar)));
  const sections = baseStub?.sections || [
    { id: 'all', label: '전체 연주', kind: 'verse', lyricIndex: 0, startBar: 1, endBar: totalBars, startBeat: 0, endBeat: totalBeats },
  ];

  // 실제 MIDI 화음·베이스 추출하여 선택형 워십 백킹 트랙(strings, pad, guitar, bass, drums) 생성
  const auxEvents = [];
  const stepBeats = beatsPerBar >= 4 ? 2 : beatsPerBar;
  let lastStringsKey = '';
  let lastPadBar = -1;
  let lastBassKey = '';

  for (let b = 0; b < totalBeats - 0.1; b += stepBeats) {
    const sliceEnd = Math.min(totalBeats, b + stepBeats);
    const sliceDur = Math.max(0.4, sliceEnd - b);
    const active = pianoEvents.filter(
      (ev) => ev.startBeat < sliceEnd - 0.08 && (ev.startBeat + ev.durationBeats) > b + 0.08,
    );
    if (active.length === 0) continue;

    const pitches = active.map((ev) => ev.midi).sort((a, b2) => a - b2);
    const lowest = pitches[0];
    const bassMidi = normalizeBassMidi(lowest);
    const voicing = buildUpperVoicing(pitches);
    const chordKey = `${bassMidi % 12}:${voicing.map((m) => m % 12).join(',')}`;
    const secKind = getSectionKindAtBeat(sections, b + 0.1);
    const isNearEnd = b >= totalBeats - beatsPerBar * 1.5;
    const isAmen = secKind === 'interlude';

    // 1) 베이스: 코드 변화 또는 마디 첫박에 부드럽게 울림
    const barNum = Math.floor(b / Math.max(0.5, beatsPerBar));
    const isBarStart = Math.abs((b % Math.max(0.5, beatsPerBar))) < 0.12;
    if (isBarStart || chordKey !== lastBassKey) {
      auxEvents.push({
        track: 'bass',
        midi: bassMidi,
        startBeat: Number(b.toFixed(3)),
        durationBeats: Math.max(0.6, sliceDur - 0.08),
        velocity: isAmen || isNearEnd ? 0.56 : 0.68,
      });
      lastBassKey = chordKey;
    }

    // 2) 스트링: 화음 변화 지점 또는 마디 시작에서 부드러운 보우 서스테인
    if (isBarStart || chordKey !== lastStringsKey) {
      const strNotes = voicing.slice(0, 3);
      strNotes.forEach((m, idx) => {
        auxEvents.push({
          track: 'strings',
          midi: m + (idx === strNotes.length - 1 && m < 69 ? 12 : 0),
          startBeat: Number(b.toFixed(3)),
          durationBeats: Math.max(0.8, sliceDur - 0.05),
          velocity: secKind === 'intro' ? 0.28 : isNearEnd ? 0.30 : 0.36,
        });
      });
      lastStringsKey = chordKey;
    }

    // 3) 패드: 마디 단위 잔잔한 5도+근음 공간감 패드
    if (barNum !== lastPadBar) {
      const barRemBeats = Math.min(totalBeats - b, Math.max(1, beatsPerBar));
      const padRoot = bassMidi + 12;
      const padFifth = padRoot + 7 <= 72 ? padRoot + 7 : padRoot - 5;
      const padThird = voicing[1] || (padRoot + 4);
      [padRoot, padFifth, padThird].forEach((m) => {
        auxEvents.push({
          track: 'pad',
          midi: m,
          startBeat: Number(b.toFixed(3)),
          durationBeats: Math.max(1.0, barRemBeats - 0.06),
          velocity: isNearEnd ? 0.22 : 0.28,
        });
      });
      lastPadBar = barNum;
    }

    // 4) 어쿠스틱 기타: 절 구간에서 8분/4분 아르페지오 패턴
    if (!isAmen) {
      const pickOrder = [bassMidi + 12, voicing[0], voicing[1] ?? voicing[0], voicing[2] ?? voicing[1] ?? voicing[0]];
      const subStep = denominator === 8 ? 0.5 : 0.5;
      const maxSteps = isNearEnd ? 1 : Math.max(1, Math.floor(sliceDur / subStep));
      for (let s = 0; s < maxSteps; s += 1) {
        const gBeat = b + s * subStep;
        if (gBeat >= totalBeats - 0.25) break;
        const gPitch = pickOrder[s % pickOrder.length];
        auxEvents.push({
          track: 'guitar',
          midi: Math.max(45, Math.min(76, gPitch)),
          startBeat: Number(gBeat.toFixed(3)),
          durationBeats: isNearEnd ? Math.max(0.8, sliceDur - 0.1) : 0.72,
          velocity: secKind === 'intro' ? 0.34 : 0.44,
        });
      }
    }

    // 5) 절제된 워십 드럼: 전주 마지막·아멘·종지 제외하고 절에서만 절제된 펄스
    if (secKind === 'verse' && !isNearEnd) {
      const subBeat = 0.5;
      const numSub = Math.floor(sliceDur / subBeat);
      for (let s = 0; s < numSub; s += 1) {
        const dBeat = b + s * subBeat;
        if (dBeat >= totalBeats - beatsPerBar) break;
        const posInBar = dBeat % Math.max(0.5, beatsPerBar);
        if (Math.abs(posInBar) < 0.08) {
          auxEvents.push({ track: 'drums', note: 'kick', startBeat: Number(dBeat.toFixed(3)), durationBeats: 0.22, velocity: 0.48 });
        } else if (beatsPerBar >= 3.5 && Math.abs(posInBar - 2) < 0.08) {
          auxEvents.push({ track: 'drums', note: 'snare', startBeat: Number(dBeat.toFixed(3)), durationBeats: 0.18, velocity: 0.30 });
        } else if (denominator === 8 && numerator >= 6 && Math.abs(posInBar - 1.5) < 0.08) {
          auxEvents.push({ track: 'drums', note: 'snare', startBeat: Number(dBeat.toFixed(3)), durationBeats: 0.18, velocity: 0.26 });
        }
        auxEvents.push({
          track: 'drums',
          note: 'hihat',
          startBeat: Number(dBeat.toFixed(3)),
          durationBeats: 0.14,
          velocity: s % 2 === 0 ? 0.26 : 0.17,
        });
      }
    }
  }

  const midiData = [...pianoEvents, ...auxEvents].sort((a, b) => a.startBeat - b.startBeat);

  return {
    ...baseStub,
    needsMidiLoad: false,
    tempo: Math.max(36, Math.min(200, Math.round(rawBpm))),
    totalBeats,
    totalBars,
    sections,
    instruments: ['piano', 'strings', 'pad', 'guitar', 'bass', 'drums'],
    midiData,
  };
}

async function fetchMidiArrayBufferWithCache(midiUrl) {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(WORSHIP_AUDIO_CACHE_NAME);
      const cached = await cache.match(midiUrl);
      if (cached && cached.ok) {
        return cached.arrayBuffer();
      }
      const res = await fetch(midiUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await cache.put(midiUrl, res.clone());
      return res.arrayBuffer();
    } catch {
      // CacheStorage 실패 시 직접 fetch 폴백
    }
  }
  const res = await fetch(midiUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.arrayBuffer();
}

export async function loadHymnMidiTrack(stubTrack) {
  if (!stubTrack?.midiUrl) return stubTrack;
  const key = stubTrack.songKey || stubTrack.midiUrl;
  if (memoryTrackCache.has(key)) {
    return memoryTrackCache.get(key);
  }
  if (inflightLoads.has(key)) {
    return inflightLoads.get(key);
  }

  const promise = (async () => {
    const buf = await fetchMidiArrayBufferWithCache(stubTrack.midiUrl);
    const fullTrack = parseHymnMidiBufferToWorshipTrack(buf, stubTrack);
    memoryTrackCache.set(key, fullTrack);
    return fullTrack;
  })().finally(() => {
    inflightLoads.delete(key);
  });

  inflightLoads.set(key, promise);
  return promise;
}

// 558곡 찬송가 MIDI(총 ~3MB)를 CacheStorage에 오프라인 일괄 저장
export async function preloadAllHymnMidisToCache(onProgress) {
  if (typeof caches === 'undefined') return 0;
  const cache = await caches.open(WORSHIP_AUDIO_CACHE_NAME);
  const total = 558;
  let loaded = 0;
  const concurrency = 12;
  let nextNum = 1;

  async function worker() {
    while (nextNum <= total) {
      const num = nextNum;
      nextNum += 1;
      const url = getHymnMidiUrl(num);
      try {
        const hit = await cache.match(url);
        if (!hit) {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        }
      } catch {
        // 개별 실패 무시
      } finally {
        loaded += 1;
        if (onProgress && (loaded % 20 === 0 || loaded === total)) {
          onProgress({ loaded, total });
        }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return loaded;
}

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

export function getCcmMidiUrl(ccmCode, version = '') {
  const cleanCode = String(ccmCode || '').trim();
  const base = getBaseUrl().replace(/\/?$/, '/');
  const q = version ? `?v=${encodeURIComponent(String(version))}` : '';
  return `${base}ccm-midi/ccm_${cleanCode}.mid${q}`;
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
    instruments: ['melody', 'piano', 'strings', 'pad', 'guitar', 'bass', 'drums'],
    sections,
    needsMidiLoad: true,
    midiData: null,
  };
}

export function buildCcmMidiTrackStub(songItem, manifestEntry) {
  const code = String(songItem?.code || manifestEntry?.c || '').trim();
  const tsInfo = parseTimeSignature(manifestEntry?.ts || '4/4');
  const totalBeats = Number(manifestEntry?.b) || 128;
  const totalBars = Math.max(1, Math.ceil(totalBeats / Math.max(1, tsInfo.beatsPerBar)));
  const sections = [
    {
      id: 'all',
      label: '전곡 연주',
      kind: 'verse',
      lyricIndex: 0,
      startBar: 1,
      endBar: totalBars,
      startBeat: 0,
      endBeat: totalBeats,
    },
  ];

  return {
    songKey: `ccm:${code}`,
    ccmCode: code,
    title: songItem?.title || `복음성가 ${code}`,
    sourceType: 'ccm_midi',
    midiUrl: getCcmMidiUrl(code, manifestEntry?.v || ''),
    originalKey: manifestEntry?.k || 'E',
    tempo: Number(manifestEntry?.t) || 72,
    timeSignature: manifestEntry?.ts || '4/4',
    hasFermata: false,
    totalBeats,
    totalBars,
    instruments: ['melody', 'piano', 'strings', 'pad', 'guitar', 'bass', 'drums'],
    sections,
    needsMidiLoad: true,
    midiData: null,
  };
}

function getSectionIndexAtBeat(sections, beat) {
  for (let i = 0; i < sections.length; i += 1) {
    if (beat >= sections[i].startBeat - 0.05 && beat < sections[i].endBeat - 0.05) {
      return i;
    }
  }
  return Math.max(0, sections.length - 1);
}

function getSectionKindAtBeat(sections, beat) {
  return sections[getSectionIndexAtBeat(sections, beat)]?.kind || 'verse';
}

function normalizeBassMidi(midiPitch) {
  let m = midiPitch;
  while (m > 52) m -= 12;
  while (m < 36) m += 12;
  return m;
}

// 패드(3성부) / 기타 보이싱: 실제 울리는 음표에서 중음역(C3~A4) 밀집 화음 추출 (소프라노 위 침범 금지)
function buildPadVoicingFromActive(activeNotes) {
  if (!activeNotes || activeNotes.length === 0) return [48, 55, 60];
  const sorted = [...activeNotes].sort((a, b) => a.midi - b.midi);
  const bassMidi = sorted[0].midi;

  // 베이스를 따뜻한 중저역(C3~Eb4: 48..63)으로 배치
  let padRoot = bassMidi;
  while (padRoot < 48) padRoot += 12;
  while (padRoot > 63) padRoot -= 12;

  const picked = [padRoot];
  const seenPcs = new Set([padRoot % 12]);

  // 내성(테너/알토) 중심 화음음 최대 2개 추가 (C3~A4 범위, 반음 충돌 회피)
  for (let i = 1; i < sorted.length && picked.length < 3; i += 1) {
    let m = sorted[i].midi;
    while (m < 50) m += 12;
    while (m > 69) m -= 12;
    const pc = ((m % 12) + 12) % 12;
    if (seenPcs.has(pc)) continue;
    const clashesHalfStep = picked.some((p) => Math.abs((p % 12) - pc) === 1 || Math.abs((p % 12) - pc) === 11);
    if (clashesHalfStep && sorted.length > 3) continue;
    seenPcs.add(pc);
    picked.push(m);
  }

  return picked.sort((a, b) => a - b);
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
    let m = 55 + pc;
    if (idx === 0 && m > 62) m -= 12;
    while (m < 48) m += 12;
    while (m > 69) m -= 12;
    return m;
  }).sort((a, b) => a - b);
}

// 오른손 성부(또는 단일 트랙 피아노)에서 상단 주선율(melody)과 내성 반주(piano)를 분리
function separateLeadMelodyEvents(allNotes, rightHandNotes) {
  const rhSource = rightHandNotes.length > 0 ? rightHandNotes : allNotes;
  if (rhSource.length === 0) return allNotes;

  // 이미 명시적인 멜로디/보컬 트랙이 있다면 그대로 유지
  const hasExplicitMelody = allNotes.some((ev) => ev.track === 'melody');
  if (hasExplicitMelody) {
    return allNotes.map((ev) => ({
      ...ev,
      track: ev.track === 'melody' ? 'melody' : 'piano',
    }));
  }

  const rhSet = new Set(rhSource);
  const rhOnsets = new Map();
  for (const ev of rhSource) {
    const q = Math.round(ev.startBeat * 16) / 16;
    if (!rhOnsets.has(q)) rhOnsets.set(q, []);
    rhOnsets.get(q).push(ev);
  }

  const melodySet = new Set();
  const sortedBeats = [...rhOnsets.keys()].sort((a, b) => a - b);
  let activeMelEnd = -1;
  let activeMelPitch = 0;

  for (const qBeat of sortedBeats) {
    const group = rhOnsets.get(qBeat).sort((a, b) => b.midi - a.midi || b.velocity - a.velocity);
    const top = group[0];
    if (!top) continue;

    // 기존 주선율이 아직 울리는 도중에 훨씬 낮은 내성 경과음이 단독 진입하면 반주(piano)로 유지
    const isInnerPassingNote =
      group.length === 1 &&
      top.startBeat < activeMelEnd - 0.08 &&
      top.midi <= activeMelPitch - 3;

    if (!isInnerPassingNote && top.midi >= 55) {
      melodySet.add(top);
      activeMelPitch = top.midi;
      activeMelEnd = Math.max(activeMelEnd, top.startBeat + top.durationBeats);
    }
  }

  return allNotes.map((ev) => {
    if (rhSet.has(ev) && melodySet.has(ev)) {
      return {
        ...ev,
        track: 'melody',
        velocity: Math.max(0.38, Math.min(0.95, ev.velocity * 1.04)),
      };
    }
    return { ...ev, track: 'piano' };
  });
}

// MIDI 바이너리(.mid) -> 멜로디 + 피아노 반주 + 원곡 성부 기반 5개 선택형 레이어(strings/pad/guitar/bass/drums) 생성
export function parseHymnMidiBufferToWorshipTrack(arrayBuffer, baseStub) {
  const midi = new Midi(arrayBuffer);
  const tempos = midi.header.tempos || [];
  const rawBpm = tempos.length > 0 && tempos[0].bpm ? tempos[0].bpm : (baseStub?.tempo || 84);
  const scaleToBeat = rawBpm / 60;
  const tsArr = midi.header.timeSignatures?.[0]?.timeSignature || [4, 4];
  const tsStr = `${tsArr[0] || 4}/${tsArr[1] || 4}`;
  const { beatsPerBar, denominator, numerator } = parseTimeSignature(baseStub?.timeSignature || tsStr);

  const rawNotes = [];
  const rightHandEvents = [];
  let maxEndBeat = 0;

  midi.tracks.forEach((track, tIdx) => {
    if (!track.notes || track.notes.length === 0) return;
    if (track.channel === 9) return;
    const trName = String(track.name || '').trim().toLowerCase();
    const isExplicitMelTrack = /^(melody|melody lead|lead vocal|vocal|soprano)$/.test(trName);
    const isAccompTrack = /left|accomp|chord|bass/.test(trName);

    track.notes.forEach((n) => {
      const startBeat = Math.max(0, Number((n.time * scaleToBeat).toFixed(4)));
      const durationBeats = Math.max(0.12, Number((n.duration * scaleToBeat).toFixed(4)));
      const endBeat = startBeat + durationBeats;
      if (endBeat > maxEndBeat) maxEndBeat = endBeat;

      const baseVel = n.velocity || 0.65;
      const tunedVel = isExplicitMelTrack || tIdx === 0
        ? Math.max(0.32, Math.min(0.92, baseVel * 0.96))
        : Math.max(0.26, Math.min(0.84, baseVel * 0.88));

      const ev = {
        track: isExplicitMelTrack ? 'melody' : 'piano',
        midi: n.midi,
        startBeat,
        durationBeats,
        velocity: tunedVel,
      };
      rawNotes.push(ev);
      if (isExplicitMelTrack || (!isAccompTrack && tIdx === 0)) {
        rightHandEvents.push(ev);
      }
    });
  });

  const pianoEvents = separateLeadMelodyEvents(rawNotes, rightHandEvents);
  pianoEvents.sort((a, b) => a.startBeat - b.startBeat || a.midi - b.midi);

  const totalBeats = Math.max(baseStub?.totalBeats || 0, maxEndBeat || 16);
  const totalBars = Math.max(1, Math.ceil(totalBeats / Math.max(1, beatsPerBar)));
  const sections = baseStub?.sections || [
    { id: 'all', label: '전체 연주', kind: 'verse', lyricIndex: 0, startBar: 1, endBar: totalBars, startBeat: 0, endBeat: totalBeats },
  ];

  const auxEvents = [];

  // 1) 스트링(strings): 실제 악보 오른손(소프라노·알토) 원음과 정확한 음역·리듬으로 레가토 연주 (옥타브 점프/타박자 섞임 원천 차단)
  const rhSource = rightHandEvents.length > 0 ? rightHandEvents : pianoEvents;
  // 동시 온셋 그룹으로 묶어 가장 높은 소프라노와 내성 알토를 분리해 다이내믹·경과음 정리
  const rhOnsets = new Map();
  for (const ev of rhSource) {
    const q = Math.round(ev.startBeat * 12) / 12;
    if (!rhOnsets.has(q)) rhOnsets.set(q, []);
    rhOnsets.get(q).push(ev);
  }
  const sortedRhBeats = [...rhOnsets.keys()].sort((a, b) => a - b);
  for (let i = 0; i < sortedRhBeats.length; i += 1) {
    const b = sortedRhBeats[i];
    const group = rhOnsets.get(b).sort((x, y) => y.midi - x.midi);
    const secKind = getSectionKindAtBeat(sections, b + 0.05);
    const baseStrVel = secKind === 'intro' ? 0.36 : secKind === 'interlude' ? 0.40 : 0.46;

    group.forEach((ev, idx) => {
      // 짧은 경과 8분/16분음표 내성 장식음은 스트링에서 제외하고 주선율(idx===0)과 0.42박 이상 화음만 연주
      if (idx > 0 && ev.durationBeats < 0.42) return;
      if (idx > 1) return; // 소프라노 + 알토 2성부 집중으로 맑은 음색 유지
      auxEvents.push({
        track: 'strings',
        midi: ev.midi,
        startBeat: Number((ev.startBeat + 0.015).toFixed(4)),
        durationBeats: Number(Math.max(0.28, ev.durationBeats + 0.06).toFixed(4)),
        velocity: idx === 0 ? baseStrVel : Number((baseStrVel * 0.88).toFixed(3)),
      });
    });
  }

  // 2) 패드(pad): 0.5박 격자로 실제 울리는 화음을 추적해 화음이 바뀔 때마다 정확히 새 화음으로 전환 (박자 불일치 충돌 제거)
  const rawActiveSlices = [];
  const padStep = 0.5;
  for (let b = 0; b < totalBeats - 0.05; b += padStep) {
    const tProbe = b + 0.08;
    const activeAll = pianoEvents.filter(
      (ev) => ev.startBeat <= tProbe && (ev.startBeat + ev.durationBeats) > b + 0.12,
    );
    if (activeAll.length === 0) continue;

    // 0.42박 미만의 찰나 경과음을 제외해 본 화음 위주로 추출 (단, 전부 짧은 리듬이면 그대로 사용)
    const harmonicNotes = activeAll.filter((ev) => ev.durationBeats >= 0.42);
    const pool = harmonicNotes.length >= 2 ? harmonicNotes : activeAll;
    const voicing = buildPadVoicingFromActive(pool);
    const chordKey = voicing.join(',');
    const secIdx = getSectionIndexAtBeat(sections, tProbe);
    const secKind = sections[secIdx]?.kind || 'verse';
    const isNearEnd = b >= totalBeats - beatsPerBar * 1.25;
    rawActiveSlices.push({
      startBeat: Number(b.toFixed(3)),
      endBeat: Number(Math.min(totalBeats, b + padStep).toFixed(3)),
      voicing,
      chordKey,
      secIdx,
      secKind,
      isNearEnd,
    });
  }

  // 연속 동일 화음(같은 섹션 내)을 하나의 부드러운 패드 서스테인으로 병합
  const mergedPadSlices = [];
  for (const sl of rawActiveSlices) {
    const prev = mergedPadSlices[mergedPadSlices.length - 1];
    if (
      prev &&
      prev.chordKey === sl.chordKey &&
      prev.secIdx === sl.secIdx &&
      Math.abs(prev.endBeat - sl.startBeat) < 0.15
    ) {
      prev.endBeat = sl.endBeat;
    } else {
      mergedPadSlices.push({ ...sl });
    }
  }

  for (const sl of mergedPadSlices) {
    const padDur = Math.max(0.4, Number((sl.endBeat - sl.startBeat - 0.02).toFixed(3)));
    const padVel = sl.isNearEnd ? 0.52 : sl.secKind === 'intro' ? 0.54 : 0.62;
    sl.voicing.forEach((m) => {
      auxEvents.push({
        track: 'pad',
        midi: m,
        startBeat: sl.startBeat,
        durationBeats: padDur,
        velocity: padVel,
      });
    });
  }

  // 3) 베이스 · 어쿠스틱 기타 · 드럼 (마디·반마디 기준 정확한 화음 기반 백킹)
  const stepBeats = beatsPerBar >= 4 ? 2 : beatsPerBar;
  let lastBassKey = '';

  for (let b = 0; b < totalBeats - 0.1; b += stepBeats) {
    const sliceEnd = Math.min(totalBeats, b + stepBeats);
    const sliceDur = Math.max(0.4, sliceEnd - b);
    const tProbe = b + 0.08;
    const active = pianoEvents.filter(
      (ev) => ev.startBeat <= tProbe && (ev.startBeat + ev.durationBeats) > b + 0.12,
    );
    if (active.length === 0) continue;

    const pitches = active.map((ev) => ev.midi).sort((a, b2) => a - b2);
    const bassMidi = normalizeBassMidi(pitches[0]);
    const voicing = buildUpperVoicing(pitches);
    const chordKey = `${bassMidi % 12}:${voicing.map((m) => m % 12).join(',')}`;
    const secKind = getSectionKindAtBeat(sections, b + 0.1);
    const isNearEnd = b >= totalBeats - beatsPerBar * 1.5;
    const isAmen = secKind === 'interlude';
    const isBarStart = Math.abs(b % Math.max(0.5, beatsPerBar)) < 0.12;

    if (isBarStart || chordKey !== lastBassKey) {
      auxEvents.push({
        track: 'bass',
        midi: bassMidi,
        startBeat: Number(b.toFixed(3)),
        durationBeats: Math.max(0.6, sliceDur - 0.08),
        velocity: isAmen || isNearEnd ? 0.58 : 0.70,
      });
      lastBassKey = chordKey;
    }

    if (!isAmen) {
      const pickOrder = [bassMidi + 12, voicing[0], voicing[1] ?? voicing[0], voicing[2] ?? voicing[1] ?? voicing[0]];
      const subStep = 0.5;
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
          velocity: secKind === 'intro' ? 0.36 : 0.46,
        });
      }
    }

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
    instruments: ['melody', 'piano', 'strings', 'pad', 'guitar', 'bass', 'drums'],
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

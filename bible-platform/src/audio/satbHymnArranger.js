// 4성부(SATB) 실제 악보 데이터를 한국 교회 피아노 반주자 스타일로 편곡 (페르마타 늘임표 · 마디선 정렬 · 선택적 멀티트랙 레이어링)

const PC_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

function seededNoise(n) {
  const x = Math.sin(n * 17.13 + 91.7) * 43758.5453;
  return x - Math.floor(x);
}

function inferChordLabelFromVoices(voices, beat, fallbackKey = 'C') {
  const atBeat = (arr) => arr.find((n) => beat >= n[1] - 0.05 && beat < n[1] + n[2] - 0.02);
  const bNote = atBeat(voices.b);
  const tNote = atBeat(voices.t);
  const aNote = atBeat(voices.a);
  const sNote = atBeat(voices.s);
  const active = [bNote, tNote, aNote, sNote].filter(Boolean).map((n) => n[0] % 12);
  if (active.length === 0) return fallbackKey;

  const bassPc = bNote ? bNote[0] % 12 : active[0];
  const unique = Array.from(new Set(active));

  for (const root of unique) {
    const hasMaj3 = unique.includes((root + 4) % 12);
    const hasMin3 = unique.includes((root + 3) % 12);
    const has5 = unique.includes((root + 7) % 12);
    if (hasMaj3 && has5) {
      return bassPc === root ? PC_NAMES[root] : `${PC_NAMES[root]}/${PC_NAMES[bassPc]}`;
    }
    if (hasMin3 && has5) {
      return bassPc === root ? `${PC_NAMES[root]}m` : `${PC_NAMES[root]}m/${PC_NAMES[bassPc]}`;
    }
  }
  return PC_NAMES[bassPc];
}

function alignToNextBar(beats, beatsPerBar) {
  const bars = Math.max(1, Math.ceil((beats - 0.01) / beatsPerBar));
  return Number((bars * beatsPerBar).toFixed(4));
}

function buildSliceFermataMapper(satb, sliceStartBeat, sliceEndBeat, targetStartBeat, sectionKind) {
  const isIntroOrInterlude = sectionKind === 'intro' || sectionKind === 'interlude';
  const rawFermatas = Array.isArray(satb.fermataBeats) ? satb.fermataBeats : [];
  const sNotes = satb.voices?.s || [];

  const activeFermatas = rawFermatas
    .filter((fb) => fb >= sliceStartBeat - 0.02 && fb < sliceEndBeat - 0.02)
    .map((origBeat) => {
      const sNote = sNotes.find((n) => Math.abs(n[1] - origBeat) < 0.06);
      const writtenDur = sNote ? sNote[2] : 1;
      const isSliceEnding = origBeat + writtenDur >= sliceEndBeat - 0.15;

      let extraBeats;
      let breathBeats;
      if (isIntroOrInterlude) {
        extraBeats = isSliceEnding ? 1.0 : 0.75;
        breathBeats = isSliceEnding ? 0.25 : 0.15;
      } else {
        extraBeats = writtenDur <= 1.25
          ? 1.25
          : Math.min(2.0, Number((writtenDur * 0.75).toFixed(4)));
        breathBeats = isSliceEnding ? 0.0 : 0.22;
      }

      return { origBeat, writtenDur, extraBeats, breathBeats };
    });

  const shiftBefore = (origB) => {
    let sum = 0;
    for (const f of activeFermatas) {
      if (f.origBeat < origB - 0.01) sum += f.extraBeats;
    }
    return sum;
  };

  const shiftThrough = (origEnd) => {
    let sum = 0;
    for (const f of activeFermatas) {
      if (f.origBeat < origEnd - 0.01) sum += f.extraBeats;
    }
    return sum;
  };

  const mapBeat = (origB) =>
    Number((targetStartBeat + (origB - sliceStartBeat) + shiftBefore(origB)).toFixed(4));

  const mapSpan = (origStart, origDur, { applyBreath = true } = {}) => {
    const origEnd = Math.min(sliceEndBeat, origStart + origDur);
    const startBeat = targetStartBeat + (origStart - sliceStartBeat) + shiftBefore(origStart);
    let endBeat = targetStartBeat + (origEnd - sliceStartBeat) + shiftThrough(origEnd);

    if (applyBreath) {
      const startedFermata = activeFermatas.find((f) => Math.abs(origStart - f.origBeat) < 0.06);
      if (startedFermata && startedFermata.breathBeats > 0) {
        endBeat = Math.max(startBeat + 0.35, endBeat - startedFermata.breathBeats);
      }
    }

    return {
      startBeat: Number(startBeat.toFixed(4)),
      durationBeats: Number(Math.max(0.15, endBeat - startBeat).toFixed(4)),
    };
  };

  const totalExtra = activeFermatas.reduce((acc, f) => acc + f.extraBeats, 0);
  const warpedLen = Number(((sliceEndBeat - sliceStartBeat) + totalExtra).toFixed(4));

  return {
    activeFermatas,
    totalExtra,
    warpedLen,
    mapBeat,
    mapSpan,
  };
}

function buildSatbSliceEvents({
  satb,
  sliceStartBeat,
  sliceEndBeat,
  targetStartBeat,
  style,
  sectionKind,
  verseIndex = 1,
}) {
  const events = [];
  const { voices, beatsPerBar, pickupBeats = 0 } = satb;
  const isIntroOrInterlude = sectionKind === 'intro' || sectionKind === 'interlude';
  const dynScale =
    sectionKind === 'intro'
      ? 0.85
      : sectionKind === 'interlude'
      ? 0.82
      : style === 'meditation'
      ? 0.78
      : verseIndex >= 3
      ? 1.03
      : 0.94;

  const vel = (base, seed) => {
    const j = (seededNoise(seed) - 0.5) * 0.06;
    return Math.max(0.24, Math.min(0.94, base * dynScale + j));
  };

  const mapper = buildSliceFermataMapper(satb, sliceStartBeat, sliceEndBeat, targetStartBeat, sectionKind);

  const filterSlice = (arr) =>
    arr
      .filter((n) => n[1] >= sliceStartBeat - 0.02 && n[1] < sliceEndBeat - 0.02)
      .map((n) => {
        const clippedDur = Math.max(0.15, Math.min(n[2], sliceEndBeat - n[1]));
        const mapped = mapper.mapSpan(n[1], clippedDur, { applyBreath: true });
        return {
          midi: n[0],
          startBeat: mapped.startBeat,
          durationBeats: mapped.durationBeats,
          origStart: n[1],
          origDur: clippedDur,
        };
      });

  const sNotes = filterSlice(voices.s);
  const aNotes = filterSlice(voices.a);
  const tNotes = filterSlice(voices.t);
  const bNotes = filterSlice(voices.b);

  // 1) 소프라노(멜로디): 가장 선명하고 정확하게 노래하듯 연주 (페르마타 늘임 · 호흡 포함)
  sNotes.forEach((n, idx) => {
    const hasFermata = mapper.activeFermatas.some((f) => Math.abs(n.origStart - f.origBeat) < 0.06);
    events.push({
      track: 'piano',
      midi: n.midi,
      startBeat: Math.max(0, n.startBeat),
      durationBeats: hasFermata
        ? n.durationBeats
        : style === 'meditation'
        ? n.durationBeats * 1.04
        : n.durationBeats * 0.98,
      velocity: vel(hasFermata ? 0.88 : 0.85, idx + 10),
    });
  });

  // 2) 알토 · 테너: 부드러운 내성 키 롤 + 긴 쉼(2박 이상)에서만 연결 아르페지오
  aNotes.forEach((n, idx) => {
    events.push({
      track: 'piano',
      midi: n.midi,
      startBeat: n.startBeat + 0.008,
      durationBeats: n.durationBeats * 0.96,
      velocity: vel(0.58, idx + 100),
    });
  });

  tNotes.forEach((n, idx) => {
    events.push({
      track: 'piano',
      midi: n.midi,
      startBeat: n.startBeat + 0.012,
      durationBeats: n.durationBeats * 0.96,
      velocity: vel(0.56, idx + 200),
    });

    const isFermataNote = mapper.activeFermatas.some((f) => Math.abs(n.origStart - f.origBeat) < 0.06);
    if (!isFermataNote && n.origDur >= 2.0 && style !== 'meditation' && !isIntroOrInterlude) {
      const hasMovingMelody = sNotes.some(
        (sn) => sn.startBeat > n.startBeat + 0.1 && sn.startBeat < n.startBeat + n.durationBeats - 0.1
      );
      const matchingA = aNotes.find((an) => Math.abs(an.origStart - n.origStart) < 0.08);
      const maxEnd = targetStartBeat + mapper.warpedLen - 0.25;
      if (!hasMovingMelody && matchingA && n.startBeat + 1.0 < maxEnd) {
        events.push({
          track: 'piano',
          midi: n.midi,
          startBeat: n.startBeat + 1.0,
          durationBeats: Math.max(0.5, n.durationBeats - 1.0),
          velocity: vel(0.38, idx + 310),
        });
        events.push({
          track: 'piano',
          midi: matchingA.midi,
          startBeat: n.startBeat + 1.5,
          durationBeats: Math.max(0.45, n.durationBeats - 1.5),
          velocity: vel(0.40, idx + 320),
        });
      }
    }
  });

  // 3) 베이스: 왼손 기본 + 따뜻한 저음 옥타브 보강
  bNotes.forEach((n, idx) => {
    events.push({
      track: 'piano',
      midi: n.midi,
      startBeat: n.startBeat,
      durationBeats: Math.min(n.durationBeats * 1.02, n.durationBeats + 0.2),
      velocity: vel(0.73, idx + 400),
    });
    if (n.midi - 12 >= 31 && (n.durationBeats >= 1.4 || idx === 0)) {
      events.push({
        track: 'piano',
        midi: n.midi - 12,
        startBeat: n.startBeat + 0.005,
        durationBeats: Math.min(n.durationBeats * 1.04, n.durationBeats + 0.25),
        velocity: vel(0.55, idx + 450),
      });
    }
  });

  // 4) 선택 가능한 레이어 악기 (스트링 · 패드 · 베이스 · 기타 · 드럼) — 피아노 기본 상태에서도 사용자 ON/OFF 시 즉시 결합 가능하도록 항상 생성
  sNotes.forEach((n, idx) => {
    events.push({
      track: 'strings',
      midi: n.midi,
      startBeat: n.startBeat + 0.02,
      durationBeats: n.durationBeats + 0.04,
      velocity: vel(style === 'meditation' ? 0.42 : 0.48, idx + 500),
    });
  });
  aNotes.forEach((n, idx) => {
    events.push({
      track: 'strings',
      midi: n.midi,
      startBeat: n.startBeat + 0.02,
      durationBeats: n.durationBeats + 0.04,
      velocity: vel(style === 'meditation' ? 0.38 : 0.43, idx + 550),
    });
  });
  tNotes.forEach((n, idx) => {
    events.push({
      track: 'pad',
      midi: n.midi,
      startBeat: n.startBeat,
      durationBeats: n.durationBeats + 0.08,
      velocity: vel(0.40, idx + 600),
    });
  });
  bNotes.forEach((n, idx) => {
    events.push({
      track: 'pad',
      midi: n.midi + 12,
      startBeat: n.startBeat,
      durationBeats: n.durationBeats + 0.08,
      velocity: vel(0.36, idx + 650),
    });

    const ebMidi = n.midi < 28 ? n.midi + 12 : n.midi;
    events.push({
      track: 'bass',
      midi: ebMidi,
      startBeat: n.startBeat,
      durationBeats: n.durationBeats,
      velocity: vel(0.72, idx + 700),
    });
  });

  // 5) 마디 강박(pickupBeats 기준 정렬)에 맞춰 어쿠스틱 기타 & 드럼 배치 (페르마타 구간에서는 타악 멈춤)
  const firstDownbeatInOrig = sliceStartBeat === 0
    ? pickupBeats
    : pickupBeats + Math.ceil((sliceStartBeat - pickupBeats - 0.001) / beatsPerBar) * beatsPerBar;

  let barIdx = 0;
  for (let origDownbeat = firstDownbeatInOrig; origDownbeat < sliceEndBeat - 0.15; origDownbeat += beatsPerBar) {
    const mappedDown = mapper.mapSpan(origDownbeat, Math.min(beatsPerBar, 2.0), { applyBreath: true });
    const gChordNotes = [bNotes, tNotes, aNotes]
      .map((arr) => arr.find((n) => Math.abs(n.origStart - origDownbeat) < 0.35))
      .filter(Boolean)
      .map((n) => (n.midi < 40 ? n.midi + 12 : n.midi > 72 ? n.midi - 12 : n.midi));

    gChordNotes.forEach((m, idx) => {
      events.push({
        track: 'guitar',
        midi: m,
        startBeat: mappedDown.startBeat + idx * 0.02,
        durationBeats: mappedDown.durationBeats,
        velocity: vel(0.48, barIdx * 10 + idx + 800),
      });
    });

    if (!isIntroOrInterlude) {
      const steps = Math.floor(beatsPerBar * 2);
      for (let s = 0; s < steps; s += 1) {
        const beatOff = s * 0.5;
        const origSub = origDownbeat + beatOff;
        if (origSub >= sliceEndBeat - 0.05) break;

        // 페르마타가 걸린 음표 바로 다음 잔박자에서는 하이햇을 잠시 멈춰 회중 호흡 유지
        const insideFermataHold = mapper.activeFermatas.some(
          (f) => origSub > f.origBeat + 0.05 && origSub < f.origBeat + f.writtenDur - 0.02
        );
        if (insideFermataHold) continue;

        const targetSub = mapper.mapBeat(origSub);
        if (s === 0) {
          events.push({
            track: 'drums',
            note: 'kick',
            startBeat: targetSub,
            durationBeats: 0.25,
            velocity: vel(0.50, barIdx * 20 + 900),
          });
        }
        if (beatsPerBar >= 3.5 && s === 4) {
          events.push({
            track: 'drums',
            note: 'snare',
            startBeat: targetSub,
            durationBeats: 0.2,
            velocity: vel(0.34, barIdx * 20 + 901),
          });
        }
        events.push({
          track: 'drums',
          note: 'hihat',
          startBeat: targetSub,
          durationBeats: 0.15,
          velocity: vel(s % 2 === 0 ? 0.28 : 0.18, barIdx * 20 + 902 + s),
        });
      }
    }
    barIdx += 1;
  }

  return { events, mapper };
}

export function buildSatbHymnPerformance(track, style = 'piano') {
  const satb = track.satbData;
  const beatsPerBar = satb.beatsPerBar || 4;
  const pickupBeats = satb.pickupBeats || 0;
  const verseTotalBeats = satb.totalBeats;
  const verseCount = Math.max(1, Number(track.verseCount) || 3);
  const hasChorus = Boolean(track.hasChorus);
  const hasFermatas = Array.isArray(satb.fermataBeats) && satb.fermataBeats.length > 0;

  // 전주(Intro) 구간 결정
  let introStart = 0;
  let introEnd = verseTotalBeats;
  if (Array.isArray(satb.introRange) && satb.introRange.length === 2) {
    [introStart, introEnd] = satb.introRange;
  } else {
    const rawStart = verseTotalBeats * 0.72;
    introStart = Math.max(0, Math.floor(rawStart / beatsPerBar) * beatsPerBar);
    introEnd = verseTotalBeats;
  }
  const introLen = Math.max(beatsPerBar, introEnd - introStart);
  const introMapperPreview = buildSliceFermataMapper(satb, introStart, introEnd, 0, 'intro');
  const firstVerseAdvance =
    introMapperPreview.totalExtra > 0
      ? introMapperPreview.warpedLen
      : pickupBeats > 0 && Math.abs((introLen % beatsPerBar) + pickupBeats - beatsPerBar) < 0.15
      ? introLen
      : alignToNextBar(introLen, beatsPerBar);

  // 간주(Interlude) 구간
  const rawInterludeEnd = Math.min(
    verseTotalBeats,
    Math.max(beatsPerBar * 2, Math.floor((verseTotalBeats * 0.28) / beatsPerBar) * beatsPerBar || beatsPerBar * 2)
  );
  const interludePreview = buildSliceFermataMapper(satb, 0, rawInterludeEnd, 0, 'interlude');
  const interludeAdvance =
    interludePreview.totalExtra > 0
      ? Number((interludePreview.warpedLen + 0.5).toFixed(4))
      : pickupBeats > 0 && Math.abs((rawInterludeEnd % beatsPerBar) + pickupBeats - beatsPerBar) < 0.15
      ? rawInterludeEnd
      : alignToNextBar(rawInterludeEnd, beatsPerBar);

  // 각 절의 끝 이후 다음 절 진입 간격 (페르마타가 있는 곡은 과도한 무음 대신 자연스러운 호흡 0.75박 부여)
  const versePreview = buildSliceFermataMapper(satb, 0, verseTotalBeats, 0, 'verse');
  const verseSlotAdvance =
    hasFermatas && versePreview.totalExtra > 0
      ? Number((versePreview.warpedLen + 0.75).toFixed(4))
      : pickupBeats > 0 && Math.abs((verseTotalBeats % beatsPerBar) + pickupBeats - beatsPerBar) < 0.15
      ? verseTotalBeats
      : alignToNextBar(verseTotalBeats, beatsPerBar);

  const allEvents = [];
  const chordEvents = [];
  const sections = [];

  const pushChordEventsForSlice = (sliceStart, sliceEnd, mapper) => {
    const step = Math.max(1, beatsPerBar >= 4 ? 2 : beatsPerBar);
    for (let pos = sliceStart; pos < sliceEnd - 0.05; pos += step) {
      const dur = Math.min(step, sliceEnd - pos);
      const chord = inferChordLabelFromVoices(satb.voices, pos, satb.originalKey);
      const span = mapper.mapSpan(pos, dur, { applyBreath: false });
      chordEvents.push({
        chord,
        startBeat: span.startBeat,
        endBeat: Number((span.startBeat + span.durationBeats).toFixed(4)),
      });
    }
  };

  let cursor = 0;

  // 1. 전주
  const introRes = buildSatbSliceEvents({
    satb,
    sliceStartBeat: introStart,
    sliceEndBeat: introEnd,
    targetStartBeat: cursor,
    style,
    sectionKind: 'intro',
  });
  allEvents.push(...introRes.events);
  pushChordEventsForSlice(introStart, introEnd, introRes.mapper);
  sections.push({
    id: 'intro',
    label: '전주',
    kind: 'intro',
    lyricIndex: null,
    startBar: 1,
    endBar: Math.max(1, Math.round(firstVerseAdvance / beatsPerBar)),
    startBeat: cursor,
    endBeat: Number((cursor + firstVerseAdvance).toFixed(4)),
  });
  cursor = Number((cursor + firstVerseAdvance).toFixed(4));

  // 2. 절별 연주 (+ 중간 간주)
  let lyricPtr = 0;
  for (let v = 1; v <= verseCount; v += 1) {
    if (v === 3 && verseCount >= 3) {
      const interStartBar = Math.floor(cursor / beatsPerBar) + 1;
      const interRes = buildSatbSliceEvents({
        satb,
        sliceStartBeat: 0,
        sliceEndBeat: rawInterludeEnd,
        targetStartBeat: cursor,
        style,
        sectionKind: 'interlude',
      });
      allEvents.push(...interRes.events);
      pushChordEventsForSlice(0, rawInterludeEnd, interRes.mapper);
      sections.push({
        id: 'interlude',
        label: '간주',
        kind: 'interlude',
        lyricIndex: null,
        startBar: interStartBar,
        endBar: interStartBar + Math.max(1, Math.round(interludeAdvance / beatsPerBar)) - 1,
        startBeat: cursor,
        endBeat: Number((cursor + interludeAdvance).toFixed(4)),
      });
      cursor = Number((cursor + interludeAdvance).toFixed(4));
    }

    const vStartBeat = cursor;
    const vStartBar = Math.floor(cursor / beatsPerBar) + 1;
    const verseRes = buildSatbSliceEvents({
      satb,
      sliceStartBeat: 0,
      sliceEndBeat: verseTotalBeats,
      targetStartBeat: cursor,
      style,
      sectionKind: 'verse',
      verseIndex: v,
    });
    allEvents.push(...verseRes.events);
    pushChordEventsForSlice(0, verseTotalBeats, verseRes.mapper);

    const stepDur = v < verseCount ? verseSlotAdvance : verseRes.mapper.warpedLen;

    if (hasChorus) {
      const splitPoint = introStart > 0 && introStart < verseTotalBeats * 0.85
        ? introStart
        : Math.floor((verseTotalBeats * 0.55) / beatsPerBar) * beatsPerBar;

      const warpedSplitBeat = verseRes.mapper.mapBeat(splitPoint);
      const verseOnlyDur = Math.max(beatsPerBar, Number((warpedSplitBeat - vStartBeat).toFixed(4)));
      const chorusDur = Math.max(beatsPerBar, Number((stepDur - verseOnlyDur).toFixed(4)));

      sections.push({
        id: `verse_${v}`,
        label: `${v}절`,
        kind: 'verse',
        lyricIndex: lyricPtr,
        startBar: vStartBar,
        endBar: vStartBar + Math.max(1, Math.round(verseOnlyDur / beatsPerBar)) - 1,
        startBeat: vStartBeat,
        endBeat: Number((vStartBeat + verseOnlyDur).toFixed(4)),
      });
      lyricPtr += 1;

      sections.push({
        id: `chorus_${v}`,
        label: `${v}절 후렴`,
        kind: 'chorus',
        lyricIndex: lyricPtr,
        startBar: vStartBar + Math.max(1, Math.round(verseOnlyDur / beatsPerBar)),
        endBar: vStartBar + Math.max(1, Math.round(stepDur / beatsPerBar)) - 1,
        startBeat: Number((vStartBeat + verseOnlyDur).toFixed(4)),
        endBeat: Number((vStartBeat + verseOnlyDur + chorusDur).toFixed(4)),
      });
      lyricPtr += 1;
    } else {
      sections.push({
        id: `verse_${v}`,
        label: `${v}절`,
        kind: 'verse',
        lyricIndex: lyricPtr,
        startBar: vStartBar,
        endBar: vStartBar + Math.max(1, Math.round(stepDur / beatsPerBar)) - 1,
        startBeat: vStartBeat,
        endBeat: Number((vStartBeat + stepDur).toFixed(4)),
      });
      lyricPtr += 1;
    }

    cursor = Number((cursor + stepDur).toFixed(4));
  }

  allEvents.sort((a, b) => a.startBeat - b.startBeat);
  const totalBars = Math.max(1, Math.ceil(cursor / beatsPerBar));

  return {
    events: allEvents,
    chordEvents,
    totalBeats: cursor,
    totalBars,
    beatsPerBar,
    sections,
  };
}

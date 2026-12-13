// 4성부(SATB) 실제 악보 데이터를 한국 교회 피아노 반주자 스타일로 편곡 (박자 마디선 정렬 · 멜로디+내성 · 전주/간주/절 동기화)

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

  const shiftNote = ([midi, st, dur]) => ({
    midi,
    startBeat: targetStartBeat + (st - sliceStartBeat),
    durationBeats: dur,
    origStart: st,
  });

  const filterSlice = (arr) =>
    arr
      .filter((n) => n[1] >= sliceStartBeat - 0.02 && n[1] < sliceEndBeat - 0.02)
      .map((n) => {
        const clippedDur = Math.min(n[2], sliceEndBeat - n[1]);
        return shiftNote([n[0], n[1], Math.max(0.15, clippedDur)]);
      });

  const sNotes = filterSlice(voices.s);
  const aNotes = filterSlice(voices.a);
  const tNotes = filterSlice(voices.t);
  const bNotes = filterSlice(voices.b);

  // 1) 소프라노(멜로디): 가장 선명하고 정확하게 노래하듯 연주 (마이크로 오프셋 0으로 정박 유지)
  sNotes.forEach((n, idx) => {
    events.push({
      track: 'piano',
      midi: n.midi,
      startBeat: Math.max(0, n.startBeat),
      durationBeats: style === 'meditation' ? n.durationBeats * 1.04 : n.durationBeats * 0.98,
      velocity: vel(0.85, idx + 10),
    });
  });

  // 2) 알토 · 테너: 부드러운 내성 키 롤 + 멜로디도 함께 멈춘 프레이즈 끝(2박 이상)에서만 연결 아르페지오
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

    // 멜로디가 움직이는 중에는 불필요한 음을 넣지 않고, 멜로디도 길게 쉴 때만(>= 2.0박) 1박 뒤에 부드럽게 호흡
    if (n.durationBeats >= 2.0 && style !== 'meditation' && !isIntroOrInterlude) {
      const hasMovingMelody = sNotes.some(
        (sn) => sn.startBeat > n.startBeat + 0.1 && sn.startBeat < n.startBeat + n.durationBeats - 0.1
      );
      const matchingA = aNotes.find((an) => Math.abs(an.startBeat - n.startBeat) < 0.08);
      if (!hasMovingMelody && matchingA && n.startBeat + 1.0 < targetStartBeat + (sliceEndBeat - sliceStartBeat) - 0.25) {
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

  // 4) 워십 · 묵상 스타일 추가 악기 (SATB 실제 성부 기반)
  if (style === 'worship' || style === 'meditation') {
    sNotes.forEach((n, idx) => {
      events.push({
        track: 'strings',
        midi: n.midi,
        startBeat: n.startBeat + 0.02,
        durationBeats: n.durationBeats + 0.06,
        velocity: vel(style === 'meditation' ? 0.42 : 0.48, idx + 500),
      });
    });
    aNotes.forEach((n, idx) => {
      events.push({
        track: 'strings',
        midi: n.midi,
        startBeat: n.startBeat + 0.02,
        durationBeats: n.durationBeats + 0.06,
        velocity: vel(style === 'meditation' ? 0.38 : 0.43, idx + 550),
      });
    });
    tNotes.forEach((n, idx) => {
      events.push({
        track: 'pad',
        midi: n.midi,
        startBeat: n.startBeat,
        durationBeats: n.durationBeats + 0.1,
        velocity: vel(0.40, idx + 600),
      });
    });
    bNotes.forEach((n, idx) => {
      events.push({
        track: 'pad',
        midi: n.midi + 12,
        startBeat: n.startBeat,
        durationBeats: n.durationBeats + 0.1,
        velocity: vel(0.36, idx + 650),
      });
    });
  }

  bNotes.forEach((n, idx) => {
    const ebMidi = n.midi < 28 ? n.midi + 12 : n.midi;
    events.push({
      track: 'bass',
      midi: ebMidi,
      startBeat: n.startBeat,
      durationBeats: n.durationBeats,
      velocity: vel(0.72, idx + 700),
    });
  });

  // 5) 마디 강박(pickupBeats 기준 정렬)에 맞춰 어쿠스틱 기타 & 드럼 배치
  const firstDownbeatInOrig = sliceStartBeat === 0
    ? pickupBeats
    : pickupBeats + Math.ceil((sliceStartBeat - pickupBeats - 0.001) / beatsPerBar) * beatsPerBar;

  let barIdx = 0;
  for (let origDownbeat = firstDownbeatInOrig; origDownbeat < sliceEndBeat - 0.15; origDownbeat += beatsPerBar) {
    const targetDownbeat = targetStartBeat + (origDownbeat - sliceStartBeat);
    const gChordNotes = [bNotes, tNotes, aNotes]
      .map((arr) => arr.find((n) => Math.abs(n.origStart - origDownbeat) < 0.35))
      .filter(Boolean)
      .map((n) => (n.midi < 40 ? n.midi + 12 : n.midi > 72 ? n.midi - 12 : n.midi));

    gChordNotes.forEach((m, idx) => {
      events.push({
        track: 'guitar',
        midi: m,
        startBeat: targetDownbeat + idx * 0.02,
        durationBeats: Math.min(beatsPerBar, 2.0),
        velocity: vel(0.48, barIdx * 10 + idx + 800),
      });
    });

    if (!isIntroOrInterlude) {
      const steps = Math.floor(beatsPerBar * 2);
      for (let s = 0; s < steps; s += 1) {
        const beatOff = s * 0.5;
        if (origDownbeat + beatOff >= sliceEndBeat - 0.05) break;
        if (s === 0) {
          events.push({
            track: 'drums',
            note: 'kick',
            startBeat: targetDownbeat + beatOff,
            durationBeats: 0.25,
            velocity: vel(0.50, barIdx * 20 + 900),
          });
        }
        if (beatsPerBar >= 3.5 && s === 4) {
          events.push({
            track: 'drums',
            note: 'snare',
            startBeat: targetDownbeat + beatOff,
            durationBeats: 0.2,
            velocity: vel(0.34, barIdx * 20 + 901),
          });
        }
        events.push({
          track: 'drums',
          note: 'hihat',
          startBeat: targetDownbeat + beatOff,
          durationBeats: 0.15,
          velocity: vel(s % 2 === 0 ? 0.28 : 0.18, barIdx * 20 + 902 + s),
        });
      }
    }
    barIdx += 1;
  }

  return events;
}

export function buildSatbHymnPerformance(track, style = 'piano') {
  const satb = track.satbData;
  const beatsPerBar = satb.beatsPerBar || 4;
  const pickupBeats = satb.pickupBeats || 0;
  const verseTotalBeats = satb.totalBeats;
  const verseCount = Math.max(1, Number(track.verseCount) || 3);
  const hasChorus = Boolean(track.hasChorus);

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
  // 마디선 정렬: 여린내기 곡(pickupBeats > 0)이면 전주 끝 여유 박자가 곧바로 1절 pickup과 연결되거나 풀 마디로 정렬
  const introSlotBeats = alignToNextBar(introLen, beatsPerBar);
  const firstVerseAdvance =
    pickupBeats > 0 && Math.abs((introLen % beatsPerBar) + pickupBeats - beatsPerBar) < 0.15
      ? introLen
      : introSlotBeats;

  // 간주(Interlude) 구간
  const rawInterludeEnd = Math.min(
    verseTotalBeats,
    Math.max(beatsPerBar * 2, Math.floor((verseTotalBeats * 0.28) / beatsPerBar) * beatsPerBar || beatsPerBar * 2)
  );
  const interludeAdvance =
    pickupBeats > 0 && Math.abs((rawInterludeEnd % beatsPerBar) + pickupBeats - beatsPerBar) < 0.15
      ? rawInterludeEnd
      : alignToNextBar(rawInterludeEnd, beatsPerBar);

  // 각 절의 끝 이후 다음 절이 마디선에 정확히 맞도록 보정 (예: 63박 -> 64박, 여린내기 48박 -> 48박)
  const verseSlotAdvance =
    pickupBeats > 0 && Math.abs((verseTotalBeats % beatsPerBar) + pickupBeats - beatsPerBar) < 0.15
      ? verseTotalBeats
      : alignToNextBar(verseTotalBeats, beatsPerBar);

  const allEvents = [];
  const chordEvents = [];
  const sections = [];

  const pushChordEventsForSlice = (sliceStart, sliceEnd, targetStart) => {
    const step = Math.max(1, beatsPerBar >= 4 ? 2 : beatsPerBar);
    for (let pos = sliceStart; pos < sliceEnd - 0.05; pos += step) {
      const dur = Math.min(step, sliceEnd - pos);
      const chord = inferChordLabelFromVoices(satb.voices, pos, satb.originalKey);
      chordEvents.push({
        chord,
        startBeat: targetStart + (pos - sliceStart),
        endBeat: targetStart + (pos - sliceStart) + dur,
      });
    }
  };

  let cursor = 0;

  // 1. 전주 (임의의 +1박 쉼표 없이 마디선 기준으로 1절에 정확히 연결)
  allEvents.push(
    ...buildSatbSliceEvents({
      satb,
      sliceStartBeat: introStart,
      sliceEndBeat: introEnd,
      targetStartBeat: cursor,
      style,
      sectionKind: 'intro',
    })
  );
  pushChordEventsForSlice(introStart, introEnd, cursor);
  sections.push({
    id: 'intro',
    label: '전주',
    kind: 'intro',
    lyricIndex: null,
    startBar: 1,
    endBar: Math.max(1, Math.round(firstVerseAdvance / beatsPerBar)),
    startBeat: cursor,
    endBeat: cursor + firstVerseAdvance,
  });
  cursor += firstVerseAdvance;

  // 2. 절별 연주 (+ 중간 간주, +1.5박 어긋남 완전 제거)
  let lyricPtr = 0;
  for (let v = 1; v <= verseCount; v += 1) {
    if (v === 3 && verseCount >= 3) {
      const interStartBar = Math.floor(cursor / beatsPerBar) + 1;
      allEvents.push(
        ...buildSatbSliceEvents({
          satb,
          sliceStartBeat: 0,
          sliceEndBeat: rawInterludeEnd,
          targetStartBeat: cursor,
          style,
          sectionKind: 'interlude',
        })
      );
      pushChordEventsForSlice(0, rawInterludeEnd, cursor);
      sections.push({
        id: 'interlude',
        label: '간주',
        kind: 'interlude',
        lyricIndex: null,
        startBar: interStartBar,
        endBar: interStartBar + Math.max(1, Math.round(interludeAdvance / beatsPerBar)) - 1,
        startBeat: cursor,
        endBeat: cursor + interludeAdvance,
      });
      cursor += interludeAdvance;
    }

    const vStartBeat = cursor;
    const vStartBar = Math.floor(cursor / beatsPerBar) + 1;
    allEvents.push(
      ...buildSatbSliceEvents({
        satb,
        sliceStartBeat: 0,
        sliceEndBeat: verseTotalBeats,
        targetStartBeat: cursor,
        style,
        sectionKind: 'verse',
        verseIndex: v,
      })
    );
    pushChordEventsForSlice(0, verseTotalBeats, cursor);

    const stepDur = v < verseCount ? verseSlotAdvance : verseTotalBeats;

    if (hasChorus) {
      const splitPoint = introStart > 0 && introStart < verseTotalBeats * 0.85
        ? introStart
        : Math.floor((verseTotalBeats * 0.55) / beatsPerBar) * beatsPerBar;

      const verseOnlyDur = Math.max(beatsPerBar, splitPoint);
      const chorusDur = Math.max(beatsPerBar, stepDur - verseOnlyDur);

      sections.push({
        id: `verse_${v}`,
        label: `${v}절`,
        kind: 'verse',
        lyricIndex: lyricPtr,
        startBar: vStartBar,
        endBar: vStartBar + Math.max(1, Math.round(verseOnlyDur / beatsPerBar)) - 1,
        startBeat: vStartBeat,
        endBeat: vStartBeat + verseOnlyDur,
      });
      lyricPtr += 1;

      sections.push({
        id: `chorus_${v}`,
        label: `${v}절 후렴`,
        kind: 'chorus',
        lyricIndex: lyricPtr,
        startBar: vStartBar + Math.max(1, Math.round(verseOnlyDur / beatsPerBar)),
        endBar: vStartBar + Math.max(1, Math.round(stepDur / beatsPerBar)) - 1,
        startBeat: vStartBeat + verseOnlyDur,
        endBeat: vStartBeat + verseOnlyDur + chorusDur,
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
        endBeat: vStartBeat + stepDur,
      });
      lyricPtr += 1;
    }

    cursor += stepDur;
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

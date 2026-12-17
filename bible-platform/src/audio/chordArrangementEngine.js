// 코드 진행 파서 · 성부 연결(Voice Leading) · 피아노/워십/묵상 반주 생성 엔진
import { buildSatbHymnPerformance } from './satbHymnArranger.js';

const NOTE_NAME_TO_PC = {
  C: 0, 'B#': 0,
  'C#': 1, Db: 1,
  D: 2,
  'D#': 3, Eb: 3,
  E: 4, Fb: 4,
  F: 5, 'E#': 5,
  'F#': 6, Gb: 6,
  G: 7,
  'G#': 8, Ab: 8,
  A: 9,
  'A#': 10, Bb: 10,
  B: 11, Cb: 11,
};

const SHARP_KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

export function transposeKeyName(baseKey = 'C', semitones = 0) {
  const clean = String(baseKey || 'C').trim();
  const isMinor = clean.endsWith('m') && !clean.endsWith('maj');
  const rootPart = isMinor ? clean.slice(0, -1) : clean;
  const pc = NOTE_NAME_TO_PC[rootPart] ?? 0;
  const nextPc = ((pc + semitones) % 12 + 12) % 12;
  return `${SHARP_KEYS[nextPc]}${isMinor ? 'm' : ''}`;
}

export function transposeChordSymbol(symbol = 'C', semitones = 0) {
  if (!symbol || semitones === 0) return symbol;
  const raw = String(symbol).trim();
  const [mainPart, slashPart] = raw.split('/');
  const m = mainPart.match(/^([A-G][#b]?)(.*)$/);
  if (!m) return raw;
  const transposedRoot = transposeKeyName(m[1], semitones);
  if (slashPart && NOTE_NAME_TO_PC[slashPart.trim()] !== undefined) {
    const transposedBass = transposeKeyName(slashPart.trim(), semitones);
    return `${transposedRoot}${m[2]}/${transposedBass}`;
  }
  return `${transposedRoot}${m[2]}`;
}

export function parseChordSymbol(symbol) {
  const raw = String(symbol || 'C').trim();
  const [mainPart, slashPart] = raw.split('/');
  const match = mainPart.match(/^([A-G][#b]?)(.*)$/);
  if (!match) {
    return { rootPc: 0, bassPc: 0, intervals: [0, 4, 7] };
  }
  const [, rootStr, qualRaw] = match;
  const rootPc = NOTE_NAME_TO_PC[rootStr] ?? 0;
  const bassPc = slashPart && NOTE_NAME_TO_PC[slashPart.trim()] !== undefined
    ? NOTE_NAME_TO_PC[slashPart.trim()]
    : rootPc;

  const q = qualRaw.replace(/[()]/g, '').trim();
  let intervals = [0, 4, 7];

  if (q === 'm' || q === 'min') intervals = [0, 3, 7];
  else if (q === '5' || q === 'no3') intervals = [0, 7];
  else if (q === 'm7') intervals = [0, 3, 7, 10];
  else if (q === '7') intervals = [0, 4, 7, 10];
  else if (q === 'maj7' || q === 'M7') intervals = [0, 4, 7, 11];
  else if (q === 'mmaj7' || q === 'mM7') intervals = [0, 3, 7, 11];
  else if (q === 'sus4' || q === 'sus' || q === 'msus4') intervals = [0, 5, 7];
  else if (q === 'sus2') intervals = [0, 2, 7];
  else if (q === '7sus4' || q === '7sus' || q === 'sus7') intervals = [0, 5, 7, 10];
  else if (q === '9sus4' || q === '11') intervals = [0, 2, 5, 7, 10];
  else if (q === 'add9' || q === 'add2' || q === '2') intervals = [0, 2, 4, 7];
  else if (q === 'madd9' || q === 'madd2' || q === 'm2') intervals = [0, 2, 3, 7];
  else if (q === 'dim') intervals = [0, 3, 6];
  else if (q === 'dim7' || q === 'o7') intervals = [0, 3, 6, 9];
  else if (q === 'm7b5' || q === 'ø' || q === 'ø7') intervals = [0, 3, 6, 10];
  else if (q === 'aug' || q === '+') intervals = [0, 4, 8];
  else if (q === 'aug7' || q === '7#5' || q === '+7') intervals = [0, 4, 8, 10];
  else if (q === '6') intervals = [0, 4, 7, 9];
  else if (q === 'm6') intervals = [0, 3, 7, 9];
  else if (q === '9') intervals = [0, 2, 4, 7, 10];
  else if (q === 'm9') intervals = [0, 2, 3, 7, 10];
  else if (q === 'maj9' || q === 'M9') intervals = [0, 2, 4, 7, 11];
  else if (q === 'm11') intervals = [0, 3, 5, 7, 10];
  else if (q === '7b5') intervals = [0, 4, 6, 10];
  else if (q === '7b9') intervals = [0, 1, 4, 7, 10];
  else if (q === '7#9') intervals = [0, 3, 4, 7, 10];
  else if (q === '7#11') intervals = [0, 4, 6, 10];
  else if (q.startsWith('m')) intervals = [0, 3, 7];

  return { rootPc, bassPc, intervals };
}

const MELODY_NOTE_RE = /^([A-Ga-g])([#b]?)(-?\d):(\d+(?:\.\d+)?)$/;

export function parseMelodyBarString(barStr) {
  if (!barStr || typeof barStr !== 'string') return { notes: [], totalDur: 0 };
  const tokens = barStr.trim().split(/\s+/).filter(Boolean);
  const notes = [];
  let cursor = 0;

  for (const tok of tokens) {
    if (tok.startsWith('R:') || tok.startsWith('r:') || tok.startsWith('~')) {
      const dur = Number(tok.startsWith('~') ? tok.slice(1) : tok.slice(2)) || 0;
      cursor += dur;
      continue;
    }
    const m = tok.match(MELODY_NOTE_RE);
    if (!m) continue;
    const noteName = `${m[1].toUpperCase()}${m[2]}`;
    const oct = Number(m[3]);
    const dur = Math.max(0.125, Number(m[4]) || 0.5);
    const pc = NOTE_NAME_TO_PC[noteName];
    if (pc !== undefined && Number.isFinite(oct)) {
      const midi = Math.max(36, Math.min(96, (oct + 1) * 12 + pc));
      notes.push({ midi, offset: Number(cursor.toFixed(4)), dur: Number(dur.toFixed(4)) });
    }
    cursor += dur;
  }

  return { notes, totalDur: Number(cursor.toFixed(4)) };
}

// 결정론적 미세 휴머니제이션 (기계적 반복 느낌 제거)
function seededJitter(seedInt) {
  const x = Math.sin(seedInt * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x); // 0..1
}

function chooseSmoothVoicing(rootPc, intervals, prevCenter = 64, minPitch = 57, maxPitch = 74) {
  // 최대 4성부 오른손 보이싱 후보 생성 후 직전 성부와 중심이 가장 가까운 전위 선택
  const pcs = intervals.slice(0, 4).map((iv) => (rootPc + iv) % 12);
  let bestVoicing = null;
  let bestScore = Infinity;

  for (let oct = 3; oct <= 5; oct += 1) {
    const base = oct * 12;
    for (let inv = 0; inv < pcs.length; inv += 1) {
      const notes = [];
      let lastMidi = -1;
      for (let i = 0; i < pcs.length; i += 1) {
        const pc = pcs[(inv + i) % pcs.length];
        let midi = base + pc;
        while (midi <= lastMidi) midi += 12;
        notes.push(midi);
        lastMidi = midi;
      }
      if (notes[0] < minPitch - 3 || notes[notes.length - 1] > maxPitch + 3) continue;
      const center = notes.reduce((s, n) => s + n, 0) / notes.length;
      const dist = Math.abs(center - prevCenter) + Math.abs(center - 64) * 0.25;
      if (dist < bestScore) {
        bestScore = dist;
        bestVoicing = notes;
      }
    }
  }

  if (!bestVoicing) {
    bestVoicing = pcs.map((pc, i) => 60 + pc + (i > 0 && pc < pcs[0] ? 12 : 0));
  }
  const center = bestVoicing.reduce((s, n) => s + n, 0) / bestVoicing.length;
  return { notes: bestVoicing, center };
}

function getBassMidi(bassPc, minBass = 36, maxBass = 50) {
  let midi = 36 + bassPc;
  while (midi < minBass) midi += 12;
  while (midi > maxBass) midi -= 12;
  return midi;
}

export function parseTimeSignature(ts = '4/4') {
  const [numStr, denStr] = String(ts || '4/4').split('/');
  const numerator = Number(numStr) || 4;
  const denominator = Number(denStr) || 4;
  const beatsPerBar = denominator === 8 ? numerator / 2 : denominator === 2 ? numerator * 2 : numerator;
  return { numerator, denominator, beatsPerBar };
}

function getSectionDynamicScale(sectionKind = 'verse', barIdx = 0, totalBars = 1) {
  if (barIdx >= totalBars - 1) return 0.72; // 마지막 마디 부드러운 마무리
  if (sectionKind === 'intro') return 0.78;
  if (sectionKind === 'interlude') return 0.82;
  if (sectionKind === 'bridge') return 1.02;
  if (sectionKind === 'chorus') return 1.07;
  return 0.92;
}

function buildChordMeasureEvents({
  chordSymbol,
  startBeat,
  durationBeats,
  beatsPerBar,
  style,
  sectionKind,
  feel = 'ballad',
  barIndex = 0,
  isFinalMeasure,
  barSeed,
  prevCenterRef,
  melodyHint = null,
  hasBarMelody = false,
  barMinMelodyMidi = null,
}) {
  const events = [];
  const { rootPc, bassPc, intervals } = parseChordSymbol(chordSymbol);
  const bassMidi = getBassMidi(bassPc, 36, 48);
  const fifthMidi = bassMidi + 7 <= 55 ? bassMidi + 7 : bassMidi - 5;
  const upperBassMidi = bassMidi + 12 <= 57 ? bassMidi + 12 : bassMidi + 7;
  const maxSafeAccomp = hasBarMelody
    ? Math.max(52, Math.min(60, (barMinMelodyMidi || 63) - 2))
    : 73;

  const { notes: rawRhNotes, center } = chooseSmoothVoicing(
    rootPc,
    intervals,
    hasBarMelody ? Math.min(prevCenterRef.current, 56) : prevCenterRef.current,
    hasBarMelody ? 46 : 57,
    hasBarMelody ? Math.min(58, maxSafeAccomp) : 73
  );
  const rhNotes = hasBarMelody
    ? rawRhNotes.map((m) => {
        let safe = m;
        while (safe > maxSafeAccomp && safe >= 48) safe -= 12;
        return safe;
      })
    : rawRhNotes;
  prevCenterRef.current = center;

  const dyn = getSectionDynamicScale(sectionKind, isFinalMeasure ? 999 : 0, 100);
  const styleVelScale = style === 'meditation' ? 0.78 : style === 'worship' ? 0.96 : 0.92;
  const accompScale = hasBarMelody ? 0.62 : 1.0;
  const v = (base, jitterIdx) => {
    const j = (seededJitter(barSeed + jitterIdx) - 0.5) * 0.09;
    return Math.max(0.22, Math.min(0.95, (base * dyn * styleVelScale * accompScale) + j));
  };
  const t = (offset, jitterIdx) => {
    const j = (seededJitter(barSeed + 50 + jitterIdx) - 0.5) * 0.016;
    return Math.max(0, startBeat + offset + j);
  };

  // ── 1) 피아노 왼손 + 오른손 반주 (단독/워십/묵상 스타일별 자연스러운 반주 패턴) ──
  if (style === 'meditation') {
    // 묵상형: 여운 있는 넓은 아르페지오 & 왼손 베이스 롱 서스테인
    events.push({ track: 'piano', midi: bassMidi, startBeat: t(0, 1), durationBeats: Math.max(1.5, durationBeats * 0.95), velocity: v(0.62, 1) });
    if (durationBeats >= 2) {
      events.push({ track: 'piano', midi: fifthMidi, startBeat: t(0.5, 2), durationBeats: durationBeats - 0.45, velocity: v(0.50, 2) });
    }
    const arpSteps = Math.min(rhNotes.length, Math.max(2, Math.floor(durationBeats * 1.5)));
    for (let i = 0; i < arpSteps; i += 1) {
      const note = rhNotes[i % rhNotes.length];
      const beatOff = i * 0.5;
      if (beatOff < durationBeats) {
        events.push({
          track: 'piano',
          midi: note,
          startBeat: t(beatOff, 10 + i),
          durationBeats: Math.max(1.1, durationBeats - beatOff + 0.15),
          velocity: v(0.58 - i * 0.03, 10 + i),
        });
      }
    }
  } else {
    // 피아노 단독 / 워십 피아노 (곡 분위기 feel·구간·마디 흐름 반영)
    const isThreeFeel = Math.abs(beatsPerBar - 3) < 0.2 || feel === 'waltz';
    const isUpbeat = feel === 'worship_upbeat';
    const tenthMidi = bassMidi + (intervals.includes(3) ? 15 : 16);

    // 왼손 베이스 (후렴/브릿지에서는 깊은 옥타브 보강)
    events.push({
      track: 'piano',
      midi: bassMidi,
      startBeat: t(0, 1),
      durationBeats: isFinalMeasure ? durationBeats + 0.5 : Math.min(durationBeats, 2.2),
      velocity: v(sectionKind === 'chorus' || sectionKind === 'bridge' ? 0.80 : 0.74, 1),
    });

    // 오른손 부드러운 롤드 코드 (12~18ms 순차 터치로 생동감)
    rhNotes.forEach((midi, idx) => {
      events.push({
        track: 'piano',
        midi,
        startBeat: t(idx * 0.016, 3 + idx),
        durationBeats: isFinalMeasure ? durationBeats + 0.4 : Math.min(durationBeats * 0.88, 1.9),
        velocity: v(0.64 + (idx === rhNotes.length - 1 ? 0.06 : 0), 3 + idx),
      });
    });

    if (!isFinalMeasure) {
      if (isThreeFeel && durationBeats >= 2.5) {
        // 3/4 · 6/8 CCM/찬송가: 자연스러운 3박 아르페지오 물결
        events.push({ track: 'piano', midi: fifthMidi, startBeat: t(0.5, 20), durationBeats: 1.4, velocity: v(0.52, 20) });
        events.push({ track: 'piano', midi: rhNotes[1] || rhNotes[0], startBeat: t(1.0, 21), durationBeats: 1.1, velocity: v(0.54, 21) });
        events.push({ track: 'piano', midi: rhNotes[rhNotes.length - 1], startBeat: t(1.5, 22), durationBeats: 0.9, velocity: v(0.53, 22) });
        events.push({ track: 'piano', midi: rhNotes[0], startBeat: t(2.0, 23), durationBeats: 0.95, velocity: v(0.56, 23) });
        if (barIndex % 2 === 1) {
          events.push({ track: 'piano', midi: rhNotes[rhNotes.length - 1], startBeat: t(2.5, 24), durationBeats: 0.55, velocity: v(0.49, 24) });
        }
      } else if (isUpbeat && durationBeats >= 3.5) {
        // 경쾌한 4/4 찬양: 1·2.5·3·3.5박 리듬감 있는 교회 반주 컴핑
        events.push({ track: 'piano', midi: upperBassMidi, startBeat: t(1.0, 20), durationBeats: 0.65, velocity: v(0.58, 20) });
        rhNotes.forEach((midi, idx) => {
          events.push({ track: 'piano', midi, startBeat: t(1.5 + idx * 0.01, 21 + idx), durationBeats: 0.85, velocity: v(0.62, 21 + idx) });
        });
        events.push({ track: 'piano', midi: bassMidi + 12, startBeat: t(2.5, 26), durationBeats: 0.75, velocity: v(0.60, 26) });
        rhNotes.slice(0, 3).forEach((midi, idx) => {
          events.push({ track: 'piano', midi, startBeat: t(3.0 + idx * 0.01, 28 + idx), durationBeats: 0.85, velocity: v(0.59, 28 + idx) });
        });
      } else if (durationBeats >= 3.5) {
        if (hasBarMelody) {
          // 멜로디 가이드 동반 시: 주선율 리듬과 부딪히지 않는 잔잔한 교회 발라드 반주(베이스 + 부드러운 내성 아르페지오)
          events.push({ track: 'piano', midi: fifthMidi, startBeat: t(1.0, 20), durationBeats: 1.5, velocity: v(0.50, 20) });
          events.push({ track: 'piano', midi: rhNotes[0], startBeat: t(2.0, 21), durationBeats: 1.6, velocity: v(0.52, 21) });
          if (rhNotes.length > 1) {
            events.push({ track: 'piano', midi: rhNotes[1], startBeat: t(2.5, 22), durationBeats: 1.3, velocity: v(0.48, 22) });
          }
          events.push({ track: 'piano', midi: upperBassMidi, startBeat: t(3.0, 23), durationBeats: 0.95, velocity: v(0.46, 23) });
        } else if (sectionKind === 'intro' || barIndex % 2 === 0) {
          events.push({ track: 'piano', midi: fifthMidi, startBeat: t(0.5, 20), durationBeats: 1.35, velocity: v(0.54, 20) });
          events.push({ track: 'piano', midi: Math.min(64, tenthMidi), startBeat: t(1.0, 21), durationBeats: 1.25, velocity: v(0.56, 21) });
          events.push({ track: 'piano', midi: rhNotes[rhNotes.length - 1], startBeat: t(1.5, 22), durationBeats: 0.9, velocity: v(0.54, 22) });
          rhNotes.slice(0, 3).forEach((midi, idx) => {
            events.push({ track: 'piano', midi, startBeat: t(2.0 + idx * 0.015, 24 + idx), durationBeats: 1.45, velocity: v(0.58, 24 + idx) });
          });
          events.push({ track: 'piano', midi: fifthMidi, startBeat: t(2.5, 28), durationBeats: 1.15, velocity: v(0.51, 28) });
          events.push({ track: 'piano', midi: rhNotes[1] || rhNotes[0], startBeat: t(3.5, 29), durationBeats: 0.6, velocity: v(0.49, 29) });
        } else {
          // 홀수 마디: 2박째 여백을 주고 2.5~3.5박에 서정적 상행 패싱
          events.push({ track: 'piano', midi: fifthMidi, startBeat: t(1.0, 20), durationBeats: 1.25, velocity: v(0.55, 20) });
          events.push({ track: 'piano', midi: upperBassMidi, startBeat: t(1.5, 21), durationBeats: 1.0, velocity: v(0.51, 21) });
          events.push({ track: 'piano', midi: bassMidi, startBeat: t(2.0, 22), durationBeats: 1.5, velocity: v(0.62, 22) });
          rhNotes.slice(1).forEach((midi, idx) => {
            events.push({ track: 'piano', midi, startBeat: t(2.5 + idx * 0.016, 24 + idx), durationBeats: 1.3, velocity: v(0.57, 24 + idx) });
          });
          events.push({ track: 'piano', midi: fifthMidi, startBeat: t(3.5, 29), durationBeats: 0.65, velocity: v(0.48, 29) });
        }
      } else if (durationBeats >= 1.8) {
        // 2박 분할 코드: 부드러운 5도·내성 아르페지오 연결
        events.push({ track: 'piano', midi: fifthMidi, startBeat: t(0.5, 30), durationBeats: 1.25, velocity: v(0.53, 30) });
        events.push({ track: 'piano', midi: rhNotes[1] || rhNotes[0], startBeat: t(1.0, 31), durationBeats: 0.95, velocity: v(0.54, 31) });
      }
    }
  }

  // 선택적 멜로디 가이드 노트가 있으면 melody 레이어로 얹음
  if (Array.isArray(melodyHint)) {
    melodyHint.forEach((mNote, idx) => {
      if (!mNote || typeof mNote.midi !== 'number') return;
      events.push({
        track: 'melody',
        midi: mNote.midi,
        startBeat: t(mNote.offset || 0, 70 + idx),
        durationBeats: mNote.dur || 0.9,
        velocity: v(0.76, 70 + idx),
      });
    });
  }

  // ── 2) 스트링 & 패드 (피아노 기본 상태에서도 사용자 선택 시 즉시 결합 가능하도록 항상 생성) ──
  const padLow = 48 + rootPc;
  const padThird = padLow + (intervals.includes(3) ? 3 : 4);
  const padFifth = padLow + (intervals.includes(6) ? 6 : 7);
  const padDur = Math.max(0.4, durationBeats - 0.02);
  events.push(
    { track: 'pad', midi: padLow, startBeat, durationBeats: padDur, velocity: v(0.58, 40) },
    { track: 'pad', midi: padThird, startBeat, durationBeats: padDur, velocity: v(0.54, 41) },
    { track: 'pad', midi: padFifth, startBeat, durationBeats: padDur, velocity: v(0.54, 42) }
  );

  const strNotes = hasBarMelody ? rhNotes.slice(0, 2) : rhNotes.slice(0, 3);
  strNotes.forEach((m, idx) => {
    const safeMidi = m > 74 ? m - 12 : m;
    events.push({
      track: 'strings',
      midi: safeMidi,
      startBeat: startBeat + 0.02,
      durationBeats: Math.max(0.4, durationBeats - 0.02),
      velocity: v(style === 'meditation' ? (hasBarMelody ? 0.30 : 0.45) : (hasBarMelody ? 0.34 : 0.50), 45 + idx),
    });
  });

  // ── 3) 어쿠스틱 기타 & 베이스 & 워십 드럼 (워십 스타일 또는 트랙 활성화 시) ──
  const gBass = getBassMidi(bassPc, 40, 52);
  const guitarChord = [gBass, gBass + 7, ...rhNotes.slice(0, 3)];
  guitarChord.forEach((m, idx) => {
    events.push({
      track: 'guitar',
      midi: m,
      startBeat: t(idx * 0.025, 60 + idx),
      durationBeats: Math.min(durationBeats, 1.9),
      velocity: v(0.52, 60 + idx),
    });
  });
  if (durationBeats >= 2 && !isFinalMeasure) {
    guitarChord.slice(1).forEach((m, idx) => {
      events.push({
        track: 'guitar',
        midi: m,
        startBeat: t(1.5 + idx * 0.02, 66 + idx),
        durationBeats: Math.min(durationBeats - 1.5, 1.4),
        velocity: v(0.44, 66 + idx),
      });
    });
  }

  // 베이스
  const ebMidi = getBassMidi(bassPc, 28, 42);
  events.push({
    track: 'bass',
    midi: ebMidi,
    startBeat: t(0, 80),
    durationBeats: Math.max(0.9, durationBeats - 0.15),
    velocity: v(0.74, 80),
  });
  if (durationBeats >= 3 && !isFinalMeasure) {
    events.push({
      track: 'bass',
      midi: ebMidi + 7 <= 47 ? ebMidi + 7 : ebMidi - 5,
      startBeat: t(durationBeats - 1, 81),
      durationBeats: 0.9,
      velocity: v(0.62, 81),
    });
  }

  // 절제된 워십 드럼 (강한 노래방 비트가 아닌 부드러운 킥·림·하이햇)
  if (!isFinalMeasure) {
    const stepCount = Math.floor(durationBeats * 2);
    for (let s = 0; s < stepCount; s += 1) {
      const beatOff = s * 0.5;
      if (beatOff >= durationBeats) break;
      // 1박 킥
      if (s === 0) {
        events.push({ track: 'drums', note: 'kick', startBeat: startBeat + beatOff, durationBeats: 0.25, velocity: v(0.55, 90) });
      }
      // 3박(4/4 기준 s=4) 스네어/림 또는 부드러운 백비트
      if (beatsPerBar >= 3.5 && s === 4) {
        events.push({ track: 'drums', note: 'snare', startBeat: startBeat + beatOff, durationBeats: 0.2, velocity: v(0.36, 91) });
      }
      // 8분음표 아주 부드러운 하이햇 펄스
      events.push({
        track: 'drums',
        note: 'hihat',
        startBeat: startBeat + beatOff,
        durationBeats: 0.15,
        velocity: v(s % 2 === 0 ? 0.30 : 0.20, 92 + s),
      });
    }
  }

  return events;
}

export function buildPerformanceFromTrack(track, style = 'piano', options = {}) {
  if (track?.satbData && track.satbData.voices) {
    return buildSatbHymnPerformance(track, style);
  }
  const includeMelody = options.includeMelody !== false;

  const tsInfo = parseTimeSignature(track?.timeSignature || '4/4');
  const beatsPerBar = tsInfo.beatsPerBar;

  // 1) 직접 제작/불러온 MIDI 노트가 있는 경우 (모든 트랙 유지, 재생 시 활성 트랙만 출력)
  if (Array.isArray(track?.midiData) && track.midiData.length > 0) {
    const isHymnMidi = track.sourceType === 'hymn_midi' || track.sourceType === 'ccm_midi';
    const rawEvents = track.midiData.map((ev) => {
      const tr = ev.track || 'piano';
      let vel = ev.velocity || 0.72;
      if (style === 'meditation') {
        vel = tr === 'piano' ? vel * 0.82 : tr === 'strings' || tr === 'pad' ? vel * 0.92 : vel * 0.75;
      } else if (style === 'worship' && isHymnMidi) {
        vel = tr === 'piano' ? vel * 0.92 : vel;
      }
      return {
        ...ev,
        track: tr,
        velocity: Math.max(0.15, Math.min(0.96, vel)),
      };
    });

    const totalBeats = Number(track.totalBeats) || Math.max(1, ...rawEvents.map((e) => e.startBeat + e.durationBeats));
    const totalBars = Number(track.totalBars) || Math.max(1, Math.ceil(totalBeats / beatsPerBar));
    const sections = Array.isArray(track.sections) && track.sections.length > 0
      ? track.sections
      : [{ id: 'all', label: '전체 연주', kind: 'verse', startBar: 1, endBar: totalBars }];

    return {
      events: rawEvents,
      chordEvents: [],
      totalBeats,
      totalBars,
      beatsPerBar,
      sections: sections.map((sec) => {
        const hasExactBeats =
          Number.isFinite(Number(sec.startBeat)) && Number.isFinite(Number(sec.endBeat));
        return {
          ...sec,
          startBeat: hasExactBeats ? Number(sec.startBeat) : (Math.max(1, sec.startBar || 1) - 1) * beatsPerBar,
          endBeat: hasExactBeats ? Number(sec.endBeat) : Math.max(1, sec.endBar || totalBars) * beatsPerBar,
        };
      }),
    };
  }

  // 2) 섹션 & 코드 진행 기반 반주 편곡 생성
  const sections = Array.isArray(track?.sections) && track.sections.length > 0
    ? track.sections
    : [
        {
          id: 'intro',
          label: '전주',
          kind: 'intro',
          bars: [track?.originalKey || 'G', 'D/F#', 'Em7', 'D'],
        },
        {
          id: 'verse1',
          label: '1절',
          kind: 'verse',
          bars: ['G', 'C/G', 'G', 'D', 'G', 'C', 'G/D', 'G'],
        },
      ];

  const allEvents = [];
  const chordEvents = [];
  const mappedSections = [];
  let cursorBeat = 0;
  let barCounter = 0;
  const prevCenterRef = { current: 64 };
  const isHymnTrack = Boolean(track?.hymnId || String(track?.songKey || '').startsWith('hymn:'));
  let prevBarEndMelEvents = [];

  sections.forEach((sec, secIdx) => {
    const startBar = barCounter + 1;
    const startBeat = cursorBeat;
    const bars = Array.isArray(sec.bars) ? sec.bars : [];
    const nextSec = sections[secIdx + 1];
    const hasSectionFermata =
      (sec.kind === 'verse' || sec.kind === 'chorus') &&
      (isHymnTrack || sec.fermataTail) &&
      (!nextSec || nextSec.kind !== 'chorus');

    bars.forEach((barEntry, bIdx) => {
      barCounter += 1;
      const isLastBarOfSection = bIdx === bars.length - 1;
      const isFinalMeasure = (secIdx === sections.length - 1 && isLastBarOfSection) || (hasSectionFermata && isLastBarOfSection);
      const barStartBeat = cursorBeat;
      const rawMelodyEntry = includeMelody && Array.isArray(sec.melodies) ? sec.melodies[bIdx] : null;
      const parsedBarMelody = rawMelodyEntry ? parseMelodyBarString(rawMelodyEntry) : { notes: [] };
      const hasBarMelody = parsedBarMelody.notes.length > 0;
      const barMinMelodyMidi = hasBarMelody
        ? Math.min(...parsedBarMelody.notes.map((n) => n.midi))
        : null;

      // 한 마디에 1개 코드("G") 또는 분할 코드(["G", "D/F#"] / [{ chord, beats, melody }]) 지원
      const parts = Array.isArray(barEntry)
        ? barEntry.map((c) => (typeof c === 'string' ? { chord: c, beats: beatsPerBar / barEntry.length } : c))
        : typeof barEntry === 'object' && barEntry !== null && Array.isArray(barEntry.chords)
        ? barEntry.chords.map((c) => (typeof c === 'string' ? { chord: c, beats: beatsPerBar / barEntry.chords.length } : c))
        : [typeof barEntry === 'string' ? { chord: barEntry, beats: beatsPerBar } : barEntry];

      let innerBeatOffset = 0;
      let extraMeasureBeats = 0;
      parts.forEach((part, pIdx) => {
        const baseDur = Number(part?.beats) || beatsPerBar / parts.length;
        const applyFermata = hasSectionFermata && isLastBarOfSection && pIdx === parts.length - 1;
        const soundDur = applyFermata ? baseDur + 1.0 : baseDur;
        if (applyFermata) extraMeasureBeats = 1.25; // 1박 페르마타 지속 + 0.25박 회중 호흡

        const chordSymbol = part?.chord || 'C';
        chordEvents.push({
          chord: chordSymbol,
          startBeat: barStartBeat + innerBeatOffset,
          endBeat: barStartBeat + innerBeatOffset + soundDur,
        });
        const measureEvents = buildChordMeasureEvents({
          chordSymbol,
          startBeat: barStartBeat + innerBeatOffset,
          durationBeats: soundDur,
          beatsPerBar,
          style,
          sectionKind: sec.kind || 'verse',
          feel: track?.feel || 'ballad',
          barIndex: barCounter,
          isFinalMeasure: isFinalMeasure && pIdx === parts.length - 1,
          barSeed: barCounter * 100 + pIdx * 17,
          prevCenterRef,
          melodyHint: part?.melody || null,
          hasBarMelody,
          barMinMelodyMidi,
        });
        allEvents.push(...measureEvents);
        innerBeatOffset += baseDur;
      });

      // 마디 멜로디 가이드 노트를 피아노 주선율 + 스트링 멜로디 더블링으로 얹음
      if (hasBarMelody) {
        const leadingTieMatch = typeof rawMelodyEntry === 'string'
          ? rawMelodyEntry.trim().match(/^~(\d+(?:\.\d+)?)/)
          : null;
        if (leadingTieMatch && prevBarEndMelEvents.length > 0) {
          const tieBeats = Number(leadingTieMatch[1]) || 0;
          prevBarEndMelEvents.forEach((ev) => {
            ev.durationBeats = Number((ev.durationBeats + tieBeats).toFixed(4));
          });
        }
        prevBarEndMelEvents = [];

        const melDyn = getSectionDynamicScale(sec.kind || 'verse', isFinalMeasure ? 999 : 0, 100);
        const melPianoVel = Math.max(0.78, Math.min(0.96, 0.92 * melDyn));
        const melStrVel = Math.max(0.32, Math.min(0.54, (style === 'meditation' ? 0.42 : 0.48) * melDyn));
        parsedBarMelody.notes.forEach((mNote, mIdx) => {
          const noteStart = barStartBeat + mNote.offset;
          const noteDur = Math.max(0.2, mNote.dur);
          const pEv = {
            track: 'melody',
            midi: mNote.midi,
            startBeat: noteStart,
            durationBeats: noteDur,
            velocity: melPianoVel,
          };
          const sEv = {
            track: 'strings',
            midi: mNote.midi,
            startBeat: Number((noteStart + 0.01).toFixed(4)),
            durationBeats: noteDur + 0.04,
            velocity: melStrVel,
          };
          allEvents.push(pEv, sEv);
          if (mIdx === parsedBarMelody.notes.length - 1 && mNote.offset + mNote.dur >= beatsPerBar - 0.05) {
            prevBarEndMelEvents = [pEv, sEv];
          }
        });
      } else {
        prevBarEndMelEvents = [];
      }

      cursorBeat += beatsPerBar + extraMeasureBeats;
    });

    mappedSections.push({
      id: sec.id || `sec_${secIdx}`,
      label: sec.label || `구간 ${secIdx + 1}`,
      kind: sec.kind || 'verse',
      lyricIndex: typeof sec.lyricIndex === 'number' ? sec.lyricIndex : null,
      startBar,
      endBar: barCounter,
      startBeat,
      endBeat: cursorBeat,
    });
  });

  allEvents.sort((a, b) => a.startBeat - b.startBeat);

  return {
    events: allEvents,
    chordEvents,
    totalBeats: cursorBeat,
    totalBars: barCounter,
    beatsPerBar,
    sections: mappedSections,
  };
}

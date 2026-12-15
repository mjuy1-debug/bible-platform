// C:\Users\mjuy1\Downloads\Hymn_MidMusic 및 public/hymn-midi 558곡 메타데이터·구간 매니페스트 생성 스크립트
// 실행: node scripts/import-local-hymns.mjs
import fs from 'node:fs';
import path from 'node:path';
import MidiPkg from '@tonejs/midi';
import { TONGL_HYMNS } from '../src/data/hymnsData.js';

const { Midi } = MidiPkg;
const MIDI_DIR = path.resolve('public/hymn-midi');
const OUT_FILE = path.resolve('src/data/hymnMidiManifest.js');

function getQuarterPerBar(tsArr = [4, 4]) {
  const num = Number(tsArr[0]) || 4;
  const den = Number(tsArr[1]) || 4;
  return num * (4 / den);
}

function normalizeMidiKey(ks) {
  if (!ks || !ks.key) return null;
  const base = String(ks.key).trim();
  const isMinor = String(ks.scale || '').toLowerCase() === 'minor';
  if (isMinor && !base.endsWith('m')) return `${base}m`;
  return base;
}

function quantizeQuarter(val) {
  return Math.round(val * 4) / 4;
}

// 멜로디 반복 주기(P), 전주(Intro), 아멘(Amen) 구간 자동 분석
function analyzeHymnMidi(midi, hymnMeta) {
  const baseBpm = midi.header.tempos?.[0]?.bpm || 80;
  const tsArr = midi.header.timeSignatures?.[0]?.timeSignature || [4, 4];
  const ts = `${tsArr[0] || 4}/${tsArr[1] || 4}`;
  const qPerBar = getQuarterPerBar(tsArr);
  const key = normalizeMidiKey(midi.header.keySignatures?.[0]) || 'C';

  // 실재생 시간 기반 박자 환산 (템포 변화 곡 #237 포함 자연 반영)
  const scaleToBeat = baseBpm / 60;
  const onsetMelody = new Map();
  let maxEndBeat = 0;

  for (const t of midi.tracks) {
    for (const n of t.notes) {
      const startBeat = n.time * scaleToBeat;
      const endBeat = (n.time + n.duration) * scaleToBeat;
      if (endBeat > maxEndBeat) maxEndBeat = endBeat;
      const qb = Math.round(startBeat * 8) / 8;
      if (!onsetMelody.has(qb) || n.midi > onsetMelody.get(qb)) {
        onsetMelody.set(qb, n.midi);
      }
    }
  }

  const beats = [...onsetMelody.keys()].sort((a, b) => a - b);
  const totalBeats = Math.max(qPerBar, Math.ceil(maxEndBeat - 0.15));
  const lyricsArr = Array.isArray(hymnMeta?.lyrics) ? hymnMeta.lyrics : [];
  const lyricsCount = Math.max(1, lyricsArr.length);
  const hasAmen = lyricsArr.join('\n').includes('아멘') || Boolean(hymnMeta?.amen);

  // 1) 아멘 종지 탐색 (일곱 번 아멘 #558 제외)
  let amenStartBeat = null;
  if (hasAmen && hymnMeta?.num !== 558 && beats.length >= 6) {
    const prev2Beat = beats[beats.length - 2];
    const lastBeat = beats[beats.length - 1];
    const amenSpan = totalBeats - prev2Beat;
    // 아멘 2코드가 마지막 ~3..10박을 차지하는 일반 패턴 확인
    if (amenSpan >= 2.5 && amenSpan <= 10.5 && (lastBeat - prev2Beat) >= 1.25) {
      amenStartBeat = quantizeQuarter(prev2Beat);
    }
  }

  const bodyEndBeat = amenStartBeat ?? totalBeats;

  // 2) 다절 찬송가의 절 반복 주기 P 및 실제 반복 횟수 R 탐색
  let versePeriod = null;
  let repeatCount = 1;
  let introBeats = 0;

  if (lyricsCount > 1 && beats.length >= 24) {
    // 1절의 길이는 대략 bodyEndBeat / (lyricsCount + 0.35) 근처
    const estP = bodyEndBeat / (lyricsCount + 0.3);
    const minP = Math.max(12, estP * 0.65);
    const maxP = Math.min(bodyEndBeat * 0.72, estP * 1.45);

    let bestCandidate = null;
    for (const frac of [0.35, 0.5, 0.65, 0.8]) {
      const targetBeat = estP * frac;
      const idx = beats.findIndex((b) => b >= targetBeat);
      if (idx < 0 || idx + 8 >= beats.length) continue;
      const sig = beats.slice(idx, idx + 8).map((b) => onsetMelody.get(b));
      const hits = [];
      for (let i = 0; i <= beats.length - 8; i += 1) {
        if (sig.every((m, k) => onsetMelody.get(beats[i + k]) === m)) {
          hits.push(beats[i]);
        }
      }
      if (hits.length >= 2) {
        // 인접 hit 차이 중 estP 범위와 잘 맞는 주기 찾기 (내부 소반복 걸러내기)
        for (let a = 0; a < hits.length; a += 1) {
          for (let b = a + 1; b < hits.length; b += 1) {
            const p = quantizeQuarter(hits[b] - hits[a]);
            if (p < minP || p > maxP) continue;
            // 이 주기 p로 bodyEndBeat 안에 몇 번 들어가는지 확인
            const fitVerses = Math.floor((bodyEndBeat - 2) / p);
            const candIntro = quantizeQuarter(bodyEndBeat - fitVerses * p);
            if (fitVerses >= 2 && candIntro >= 0 && candIntro <= p * 0.75) {
              const score =
                Math.abs(fitVerses - lyricsCount) * 100 +
                Math.abs((candIntro / p) - 0.28) * 10 -
                p * 0.05;
              if (!bestCandidate || score < bestCandidate.score) {
                bestCandidate = { p, fitVerses, candIntro, score };
              }
            }
          }
        }
      }
    }

    if (bestCandidate) {
      versePeriod = bestCandidate.p;
      repeatCount = bestCandidate.fitVerses;
      introBeats = Math.max(0, bestCandidate.candIntro);
    }
  }

  // 3) 단절 찬송가 또는 주기 미탐지 곡의 전주 탐지: 첫 소절 에코가 곡 후반에 나타나는지 확인
  if (!versePeriod && beats.length >= 16) {
    const sig = beats.slice(0, 6).map((b) => onsetMelody.get(b));
    let echoIdx = -1;
    for (let i = 6; i <= beats.length - 6; i += 1) {
      if (sig.every((m, k) => onsetMelody.get(beats[i + k]) === m)) {
        echoIdx = i;
        break;
      }
    }
    if (echoIdx > 4) {
      let matchLen = 0;
      while (
        echoIdx + matchLen < beats.length &&
        onsetMelody.get(beats[matchLen]) === onsetMelody.get(beats[echoIdx + matchLen])
      ) {
        matchLen += 1;
      }
      if (matchLen >= 6 && beats[matchLen] < bodyEndBeat * 0.55) {
        introBeats = quantizeQuarter(beats[matchLen]);
      }
    }
    versePeriod = quantizeQuarter((bodyEndBeat - introBeats) / lyricsCount);
    repeatCount = lyricsCount;
  }

  // 4) 구간 배열 생성: [{ id, label, kind, lyricIndex?, startBeat, endBeat }]
  const sections = [];
  let cursor = 0;

  if (introBeats >= 3) {
    sections.push({
      id: 'intro',
      label: '전주',
      kind: 'intro',
      startBeat: 0,
      endBeat: introBeats,
    });
    cursor = introBeats;
  }

  const verseCount = Math.max(1, repeatCount);
  const vLen = versePeriod && versePeriod >= 8 ? versePeriod : (bodyEndBeat - cursor) / verseCount;
  for (let v = 0; v < verseCount; v += 1) {
    const vStart = quantizeQuarter(cursor + v * vLen);
    const vEnd = v === verseCount - 1
      ? bodyEndBeat
      : quantizeQuarter(cursor + (v + 1) * vLen);
    sections.push({
      id: `verse_${v + 1}`,
      label: `${v + 1}절`,
      kind: 'verse',
      lyricIndex: Math.min(v, lyricsCount - 1),
      startBeat: vStart,
      endBeat: Math.max(vStart + 1, vEnd),
    });
  }

  if (amenStartBeat !== null && amenStartBeat < totalBeats - 0.5) {
    sections.push({
      id: 'amen',
      label: '아멘',
      kind: 'interlude',
      startBeat: amenStartBeat,
      endBeat: totalBeats,
    });
  }

  return {
    n: hymnMeta.num,
    k: key,
    t: Math.max(36, Math.min(200, Math.round(baseBpm))),
    ts,
    b: Number(totalBeats.toFixed(2)),
    // 컴팩트 표현: [startBeat, endBeat, kindCode(0=intro,1=verse,2=amen), lyricIdx]
    s: sections.map((sec) => [
      Number(sec.startBeat.toFixed(2)),
      Number(sec.endBeat.toFixed(2)),
      sec.kind === 'intro' ? 0 : sec.kind === 'verse' ? 1 : 2,
      typeof sec.lyricIndex === 'number' ? sec.lyricIndex : -1,
    ]),
  };
}

const entries = {};
let withIntro = 0;
let withAmen = 0;
const keyCounts = {};

for (let num = 1; num <= 558; num += 1) {
  const pad = String(num).padStart(3, '0');
  const midiPath = path.join(MIDI_DIR, `hymn${pad}.mid`);
  if (!fs.existsSync(midiPath)) {
    throw new Error(`Missing MIDI file: ${midiPath}`);
  }
  const midi = new Midi(fs.readFileSync(midiPath));
  const hymnMeta = TONGL_HYMNS.find((h) => h.num === num) || { num, lyrics: [] };
  const rec = analyzeHymnMidi(midi, hymnMeta);
  entries[num] = rec;

  if (rec.s.some((x) => x[2] === 0)) withIntro += 1;
  if (rec.s.some((x) => x[2] === 2)) withAmen += 1;
  keyCounts[rec.k] = (keyCounts[rec.k] || 0) + 1;
}

const banner = `// 자동 생성 파일: public/hymn-midi/hymn001.mid ~ hymn558.mid 메타데이터 및 구간 인덱스 (558곡)\n// 생성 스크립트: node scripts/import-local-hymns.mjs\n`;
const outSrc = `${banner}export const HYMN_MIDI_MANIFEST = ${JSON.stringify(entries)};\n`;

fs.writeFileSync(OUT_FILE, outSrc, 'utf8');
console.log(
  `Generated ${OUT_FILE} (${(Buffer.byteLength(outSrc, 'utf8') / 1024).toFixed(1)} KB) | total=558 | withIntro=${withIntro} | withAmen=${withAmen}`,
);
console.log('Key counts:', keyCounts);

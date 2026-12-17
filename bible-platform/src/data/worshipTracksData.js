// 찬송가(통일찬송가 번호 기준) & 복음성가(CCM code 기준) 반주 데이터
// 기존 hymnsData.js 및 ccmScoresData.js를 전혀 변경하지 않고 songKey('hymn:405', 'ccm:72-2')로 독립 연결
import { HYMN_SATB_SCORES } from './hymnSatbData.js';
import { HYMN_MIDI_MANIFEST } from './hymnMidiManifest.js';
import { CCM_CURATED_TRACKS } from './ccmCuratedTracks.js';
import { CCM_MIDI_MANIFEST } from './ccmMidiManifest.js';
import { CCM_SECTION_MELODIES } from './ccmMelodiesData.js';
import { buildCcmMidiTrackStub, buildMidiTrackStub } from '../audio/hymnMidiLoader.js';

function expandHymnSections({
  introBars,
  verseBars,
  chorusBars = null,
  interludeBars = null,
  verseCount = 3,
  includeInterludeBeforeVerse = 3,
}) {
  const sections = [];
  if (Array.isArray(introBars) && introBars.length > 0) {
    sections.push({
      id: 'intro',
      label: '전주',
      kind: 'intro',
      lyricIndex: null,
      bars: introBars,
    });
  }

  const hasChorus = Array.isArray(chorusBars) && chorusBars.length > 0;
  let lyricPtr = 0;

  for (let v = 1; v <= verseCount; v += 1) {
    if (
      Array.isArray(interludeBars) &&
      interludeBars.length > 0 &&
      v === includeInterludeBeforeVerse &&
      v > 1
    ) {
      sections.push({
        id: 'interlude',
        label: '간주',
        kind: 'interlude',
        lyricIndex: null,
        bars: interludeBars,
      });
    }

    sections.push({
      id: `verse_${v}`,
      label: `${v}절`,
      kind: 'verse',
      lyricIndex: lyricPtr,
      bars: verseBars,
    });
    lyricPtr += 1;

    if (hasChorus) {
      sections.push({
        id: `chorus_${v}`,
        label: `${v}절 후렴`,
        kind: 'chorus',
        lyricIndex: lyricPtr,
        bars: chorusBars,
      });
      lyricPtr += 1;
    }
  }

  return sections;
}

export const HYMN_WORSHIP_TRACKS = {
  1: {
    hymnId: 1,
    title: '만복의 근원 하나님',
    originalKey: 'G',
    tempo: 72,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 1,
      introBars: ['G', 'D/F#', ['Em7', 'A7'], 'D'],
      verseBars: ['G', ['D/F#', 'Em'], ['C', 'G/B'], ['D7', 'G'], ['G', 'Em'], ['Am7', 'D'], ['G/B', 'C'], ['G/D', 'D7', ], 'G'],
    }),
  },
  9: {
    hymnId: 9,
    title: '거룩 거룩 거룩',
    originalKey: 'D',
    tempo: 74,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['D', 'A/C#', 'Bm7', 'A'],
      verseBars: ['D', 'Bm', ['A', 'A7'], 'D', 'G', ['D/F#', 'Bm'], ['E7', 'A'], 'A7', 'D', 'Bm', ['A', 'D'], ['G', 'D/F#'], ['Bm', 'G'], ['D/A', 'A7'], 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  28: {
    hymnId: 28,
    title: '복의 근원 강림하사',
    originalKey: 'D',
    tempo: 76,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['D', 'G/D', 'D/A', 'A7'],
      verseBars: ['D', 'A/C#', 'Bm', ['A7', 'D'], 'D', 'A/C#', ['G/B', 'A7'], 'D', 'G', 'D/F#', 'Em7', 'A', 'D', 'G', ['D/A', 'A7'], 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  31: {
    hymnId: 31,
    title: '영광의 왕께 다 경배하며',
    originalKey: 'G',
    tempo: 78,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'Em', 'C', 'D', 'G', 'D/F#', ['Em', 'A7'], 'D', 'G', 'C', 'Am7', 'D7', 'G', 'C', ['G/D', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  40: {
    hymnId: 40,
    title: '주 하나님 지으신 모든 세계',
    originalKey: 'Bb',
    tempo: 68,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Bb7', 'Eb', 'Cm7', 'Bb/F', ['F7', 'Bb'], 'F', 'F7', 'Bb', 'Bb7', 'Eb', 'Cm7', 'Bb/F', ['F7', 'Bb']],
      chorusBars: ['Bb', 'Eb', 'Bb', ['F7', 'Bb'], 'Bb', 'Eb', 'Gm7', 'F7', 'Bb', 'Eb', 'Bb', 'Gm7', 'Cm7', 'F7', 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  79: {
    hymnId: 79,
    title: '피난처 있으니',
    originalKey: 'F',
    tempo: 76,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', ['F/C', 'C7'], 'F', 'F', 'Dm7', ['G7', 'C'], 'C7', 'F', 'Bb', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  93: {
    hymnId: 93,
    title: '예수는 나의 힘이요',
    originalKey: 'Ab',
    tempo: 72,
    timeSignature: '6/8',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Fm7', ['Bb7', 'Eb'], 'Eb7', 'Ab', 'Db', 'Ab', 'Fm', 'Bbm7', 'Eb7', 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  102: {
    hymnId: 102,
    title: '주 예수보다 더 귀한 것은 없네',
    originalKey: 'C',
    tempo: 66,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['C', 'F/C', 'Dm7', 'G7'],
      verseBars: ['C', 'C7', 'F', 'Dm7', 'G7', 'C', 'Am7', ['D7', 'G'], 'C', 'C7', 'F', 'Fm', 'C/G', 'G7', 'C'],
      chorusBars: ['F', 'C', 'G7', 'C', 'F', 'C/E', ['Dm7', 'G7'], 'C'],
      interludeBars: ['F', 'C/E', 'Dm7', 'G7'],
    }),
  },
  135: {
    hymnId: 135,
    title: '갈보리산 위에',
    originalKey: 'Bb',
    tempo: 68,
    timeSignature: '6/8',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Eb', 'F7', 'Bb', 'Bb', 'Gm7', ['C7', 'F'], 'F7', 'Bb', 'Eb', 'Cm7', 'F7', 'Bb'],
      chorusBars: ['F7', 'Bb', 'Eb', 'Bb', 'Gm7', 'Cm7', 'F7', 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  151: {
    hymnId: 151,
    title: '다시 사신 구세주',
    originalKey: 'Ab',
    tempo: 80,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
      chorusBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Fm7', ['Bbm7', 'Eb7'], 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  184: {
    hymnId: 184,
    title: '나의 죄를 씻기는',
    originalKey: 'F',
    tempo: 78,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 5,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'C7', 'F', ['C7', 'F'], 'F', 'Bb', ['F/C', 'C7'], 'F'],
      chorusBars: ['F', 'Dm7', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  204: {
    hymnId: 204,
    title: '예수로 나의 구주 삼고',
    originalKey: 'D',
    tempo: 66,
    timeSignature: '9/8',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['D', 'G/D', 'Em7', 'A7'],
      verseBars: ['D', 'G', 'D', ['A7', 'D'], 'D', 'Bm7', ['E7', 'A'], 'D', 'G', 'D', 'A7', 'D'],
      chorusBars: ['D', 'G', 'D', 'A7', 'D', 'G', ['D/A', 'A7'], 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  305: {
    hymnId: 305,
    title: '사철에 봄바람 불어 잇고',
    originalKey: 'F',
    tempo: 72,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['G7', 'C'], 'C7', 'F', 'Bb', 'Gm7', 'C7', 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  384: {
    hymnId: 384,
    title: '내 주는 강한 성이요',
    originalKey: 'C',
    tempo: 74,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['C', 'G/B', 'Am7', 'G'],
      verseBars: ['C', 'G', ['Am', 'Em'], ['F', 'C'], 'C', 'G', ['Am', 'D7'], 'G', 'C', 'F', 'Dm7', 'G7', 'C', 'F', ['C/G', 'G7'], 'C'],
      interludeBars: ['F', 'C/E', 'Dm7', 'G7'],
    }),
  },
  405: {
    hymnId: 405,
    title: '나 같은 죄인 살리신',
    originalKey: 'G',
    tempo: 64,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'G7', 'C/G', 'G', 'G', 'Em7', 'A7', 'D7', 'G', 'G7', 'C', 'G', 'Em7', ['D7', 'G'], 'C/G', 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  410: {
    hymnId: 410,
    title: '아 하나님의 은혜로',
    originalKey: 'D',
    tempo: 72,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['D', 'G/D', 'Em7', 'A7'],
      verseBars: ['D', 'G', 'D', 'A7', 'D', 'G', ['D/A', 'A7'], 'D'],
      chorusBars: ['D', 'G', 'D', 'A7', 'D', 'Bm7', ['Em7', 'A7'], 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  434: {
    hymnId: 434,
    title: '나의 갈 길 다 가도록',
    originalKey: 'Ab',
    tempo: 68,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Fm', ['Bb7', 'Eb'], 'Eb7', 'Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  455: {
    hymnId: 455,
    title: '주 안에 있는 나에게',
    originalKey: 'F',
    tempo: 74,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['Gm7', 'C7'], 'F'],
      chorusBars: ['Bb', 'F', 'C7', 'F', 'Bb', 'F/A', ['Gm7', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  458: {
    hymnId: 458,
    title: '주의 친절한 팔에 안기세',
    originalKey: 'A',
    tempo: 78,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['A', 'D/A', 'Bm7', 'E7'],
      verseBars: ['A', 'D', 'A', 'E7', 'A', 'D', ['A/E', 'E7'], 'A'],
      chorusBars: ['A', 'D', 'A', 'E7', 'A', 'F#m7', ['Bm7', 'E7'], 'A'],
      interludeBars: ['D', 'A/C#', 'Bm7', 'E7'],
    }),
  },
  495: {
    hymnId: 495,
    title: '내 영혼이 은총 입어',
    originalKey: 'G',
    tempo: 74,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'C', 'G', 'D7', 'G', 'Em7', ['Am7', 'D7'], 'G'],
      chorusBars: ['C', 'G', 'D7', 'G', 'C', 'G/B', ['Am7', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  545: {
    hymnId: 545,
    title: '하늘 가는 밝은 길이',
    originalKey: 'Bb',
    tempo: 76,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Eb', 'Bb', 'F7', 'Bb', 'Gm7', ['Cm7', 'F7'], 'Bb', 'Eb', 'Bb', 'Gm7', 'F7', 'Bb', 'Eb', ['Bb/F', 'F7'], 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  21: {
    hymnId: 21,
    title: '다 찬양하여라',
    originalKey: 'G',
    tempo: 82,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['G', 'D/F#', 'Em7', 'D'],
      verseBars: ['G', 'D', 'G', 'D', 'G', ['Em', 'A7'], 'D', 'G', 'C', 'G/D', 'D7', 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  23: {
    hymnId: 23,
    title: '만 입이 내게 있으면',
    originalKey: 'A',
    tempo: 80,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['A', 'D/A', 'Bm7', 'E7'],
      verseBars: ['A', 'E7', 'A', 'D', 'A', ['Bm7', 'E7'], 'A', 'E', 'A', 'D', ['A/E', 'E7'], 'A'],
      interludeBars: ['D', 'A/C#', 'Bm7', 'E7'],
    }),
  },
  34: {
    hymnId: 34,
    title: '전능왕 오셔서',
    originalKey: 'G',
    tempo: 78,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'D7', 'G', 'C', ['G/D', 'D7'], 'G', 'D', 'G', 'C', ['G/D', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  36: {
    hymnId: 36,
    title: '주 예수 이름 높이어',
    originalKey: 'Ab',
    tempo: 80,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Eb7', 'Ab', 'Db', 'Ab/Eb', 'Eb7', 'Ab', 'Db', 'Ab', 'Bbm7', 'Eb7', 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  43: {
    hymnId: 43,
    title: '찬송으로 보답할 수 없는',
    originalKey: 'F',
    tempo: 70,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['Gm7', 'C7'], 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  71: {
    hymnId: 71,
    title: '내게 있는 모든 것을',
    originalKey: 'D',
    tempo: 68,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['D', 'G/D', 'Em7', 'A7'],
      verseBars: ['D', 'A7', 'D', 'G', 'D/A', 'A7', 'D'],
      chorusBars: ['D', 'G', 'A7', 'D', 'G', 'D/F#', ['Em7', 'A7'], 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  84: {
    hymnId: 84,
    title: '나 어느 날 꿈속을 헤매며',
    originalKey: 'Eb',
    tempo: 72,
    timeSignature: '6/8',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Eb', 'Ab/Eb', 'Fm7', 'Bb7'],
      verseBars: ['Eb', 'Ab', 'Eb', 'Bb7', 'Eb', 'Cm7', ['Fm7', 'Bb7'], 'Eb'],
      chorusBars: ['Ab', 'Eb', 'Bb7', 'Eb', 'Ab', 'Eb/G', ['Fm7', 'Bb7'], 'Eb'],
      interludeBars: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
    }),
  },
  88: {
    hymnId: 88,
    title: '내 진정 사모하는',
    originalKey: 'F',
    tempo: 74,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Dm7', ['Gm7', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  91: {
    hymnId: 91,
    title: '슬픈 마음 있는 사람',
    originalKey: 'Ab',
    tempo: 78,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
      chorusBars: ['Db', 'Ab', 'Eb7', 'Ab', 'Db', 'Ab/C', ['Bbm7', 'Eb7'], 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  115: {
    hymnId: 115,
    title: '기쁘다 구주 오셨네',
    originalKey: 'D',
    tempo: 84,
    timeSignature: '2/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['D', 'G', 'A7', 'D'],
      verseBars: ['D', 'G', 'A7', 'D', 'G', 'A7', 'D', 'D', 'A7', 'D', 'G', 'D/A', 'A7', 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  120: {
    hymnId: 120,
    title: '오 베들레헴 작은 골',
    originalKey: 'G',
    tempo: 72,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'Am7', 'D7', 'G', 'Em7', 'B7', 'Em', 'D7', 'G', 'C', 'Am7', 'D7', 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  122: {
    hymnId: 122,
    title: '참 반가운 신도여',
    originalKey: 'G',
    tempo: 78,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'D/F#', 'Em7', 'D'],
      verseBars: ['G', 'D', 'G', 'C', 'G/D', 'D', 'G', 'Em', 'D', 'A7', 'D'],
      chorusBars: ['G', 'C', 'G', 'D7', 'G', 'C', ['G/D', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  126: {
    hymnId: 126,
    title: '천사 찬송하기를',
    originalKey: 'G',
    tempo: 82,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'D', 'G', 'C', 'G/D', 'D7', 'G', 'Em', 'B7', 'Em', 'Am7', 'D7', 'G', 'C', ['G/D', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  144: {
    hymnId: 144,
    title: '예수 나를 위하여',
    originalKey: 'Eb',
    tempo: 64,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Eb', 'Ab/Eb', 'Fm7', 'Bb7'],
      verseBars: ['Eb', 'Ab', 'Eb', 'Bb7', 'Eb', 'Cm7', ['Fm7', 'Bb7'], 'Eb'],
      chorusBars: ['Ab', 'Eb', 'Bb7', 'Eb', 'Cm7', 'Fm7', 'Bb7', 'Eb'],
      interludeBars: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
    }),
  },
  147: {
    hymnId: 147,
    title: '주 달려 죽은 십자가',
    originalKey: 'F',
    tempo: 66,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['G7', 'C'], 'C7', 'F', 'Bb', 'Gm7', 'C7', 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  150: {
    hymnId: 150,
    title: '무덤에 머물러',
    originalKey: 'Bb',
    tempo: 78,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Eb', 'Bb', 'F7', 'Bb', 'Cm7', 'F7', 'Bb'],
      chorusBars: ['Bb', 'Eb', 'Bb', 'F7', 'Bb', 'Eb', ['Bb/F', 'F7'], 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  197: {
    hymnId: 197,
    title: '이 세상 험하고',
    originalKey: 'Eb',
    tempo: 74,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Eb', 'Ab/Eb', 'Fm7', 'Bb7'],
      verseBars: ['Eb', 'Ab', 'Eb', 'Bb7', 'Eb', 'Ab', ['Eb/Bb', 'Bb7'], 'Eb'],
      chorusBars: ['Eb', 'Ab', 'Eb', 'Bb7', 'Eb', 'Ab', ['Eb/Bb', 'Bb7'], 'Eb'],
      interludeBars: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
    }),
  },
  200: {
    hymnId: 200,
    title: '주의 피로 이룬 샘물',
    originalKey: 'Bb',
    tempo: 74,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Eb', 'Bb', 'F7', 'Bb', 'Eb', ['Bb/F', 'F7'], 'Bb'],
      chorusBars: ['Eb', 'Bb', 'Cm7', 'F7', 'Bb', 'Eb', ['Bb/F', 'F7'], 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  205: {
    hymnId: 205,
    title: '예수 앞에 나오면',
    originalKey: 'G',
    tempo: 76,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'D7', 'G', 'C', 'G/D', 'D7', 'G'],
      chorusBars: ['C', 'G', 'D7', 'G', 'C', 'G/B', ['Am7', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  210: {
    hymnId: 210,
    title: '내 죄 사함 받고서',
    originalKey: 'Bb',
    tempo: 76,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Eb', 'Bb', 'F7', 'Bb', 'Gm7', ['Cm7', 'F7'], 'Bb'],
      chorusBars: ['Eb', 'Bb', 'Cm7', 'F7', 'Bb', 'Eb', ['Bb/F', 'F7'], 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  270: {
    hymnId: 270,
    title: '우리가 지금은 나그네 되어도',
    originalKey: 'F',
    tempo: 74,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['Gm7', 'C7'], 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  331: {
    hymnId: 331,
    title: '나 주를 멀리 떠났다',
    originalKey: 'Ab',
    tempo: 70,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 5,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
      chorusBars: ['Db', 'Ab', 'Bbm7', 'Eb7', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  338: {
    hymnId: 338,
    title: '천부여 의지 없어서',
    originalKey: 'G',
    tempo: 68,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'C', 'G', 'D7', 'G', 'Em7', ['Am7', 'D7'], 'G'],
      chorusBars: ['G', 'C', 'G', 'D7', 'G', 'Em7', ['Am7', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  342: {
    hymnId: 342,
    title: '어려운 일 당할 때',
    originalKey: 'G',
    tempo: 72,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'C', 'G', 'D7', 'G', 'Em7', ['Am7', 'D7'], 'G'],
      chorusBars: ['D7', 'G', 'C', 'G', 'Em7', 'Am7', 'D7', 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  364: {
    hymnId: 364,
    title: '내 주를 가까이 하게 함은',
    originalKey: 'F',
    tempo: 64,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', 'Gm7', 'C7', 'F', 'Bb', 'F', 'C7', 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  404: {
    hymnId: 404,
    title: '그 크신 하나님의 사랑',
    originalKey: 'Eb',
    tempo: 68,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Eb', 'Ab/Eb', 'Fm7', 'Bb7'],
      verseBars: ['Eb', 'Ab', 'Eb', 'Bb7', 'Eb', 'Cm7', ['Fm7', 'Bb7'], 'Eb'],
      chorusBars: ['Ab', 'Eb', 'Bb7', 'Eb', 'Ab', 'Eb/G', ['Fm7', 'Bb7'], 'Eb'],
      interludeBars: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
    }),
  },
  446: {
    hymnId: 446,
    title: '오 놀라운 구세주',
    originalKey: 'F',
    tempo: 76,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['Gm7', 'C7'], 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  460: {
    hymnId: 460,
    title: '지금까지 지내 온 것',
    originalKey: 'Eb',
    tempo: 68,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Eb', 'Ab/Eb', 'Fm7', 'Bb7'],
      verseBars: ['Eb', 'Ab', 'Eb', 'Bb7', 'Eb', 'Cm7', ['Fm7', 'Bb7'], 'Eb', 'Ab', 'Eb/G', 'Fm7', 'Bb7', 'Eb'],
      interludeBars: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
    }),
  },
  470: {
    hymnId: 470,
    title: '내 평생에 가는길',
    originalKey: 'Db',
    tempo: 68,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Db', 'Gb/Db', 'Ebm7', 'Ab7'],
      verseBars: ['Db', 'Gb', 'Db', 'Ab7', 'Db', 'Bbm7', ['Ebm7', 'Ab7'], 'Db'],
      chorusBars: ['Ab7', 'Db', 'Gb', 'Db', 'Bbm7', 'Ebm7', 'Ab7', 'Db'],
      interludeBars: ['Gb', 'Db/F', 'Ebm7', 'Ab7'],
    }),
  },
  478: {
    hymnId: 478,
    title: '주 날개 밑 내가 편안히 쉬네',
    originalKey: 'Db',
    tempo: 68,
    timeSignature: '6/8',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Db', 'Gb/Db', 'Ebm7', 'Ab7'],
      verseBars: ['Db', 'Gb', 'Db', 'Ab7', 'Db', 'Gb', ['Db/Ab', 'Ab7'], 'Db'],
      chorusBars: ['Gb', 'Db', 'Ebm7', 'Ab7', 'Db', 'Gb', ['Db/Ab', 'Ab7'], 'Db'],
      interludeBars: ['Gb', 'Db/F', 'Ebm7', 'Ab7'],
    }),
  },
  482: {
    hymnId: 482,
    title: '내 기도하는 그 시간',
    originalKey: 'D',
    tempo: 68,
    timeSignature: '6/8',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['D', 'G/D', 'Em7', 'A7'],
      verseBars: ['D', 'G', 'D', 'A7', 'D', 'G', ['D/A', 'A7'], 'D', 'D', 'G', 'D', 'A7', 'D'],
      interludeBars: ['G', 'D/F#', 'Em7', 'A7'],
    }),
  },
  488: {
    hymnId: 488,
    title: '내 영혼에 햇빛 비치니',
    originalKey: 'Ab',
    tempo: 80,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['Ab', 'Db/Ab', 'Bbm7', 'Eb7'],
      verseBars: ['Ab', 'Db', 'Ab', 'Eb7', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
      chorusBars: ['Db', 'Ab', 'Eb7', 'Ab', 'Db', 'Ab/C', ['Bbm7', 'Eb7'], 'Ab'],
      interludeBars: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
    }),
  },
  492: {
    hymnId: 492,
    title: '나의 영원하신 기업',
    originalKey: 'G',
    tempo: 70,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'C', 'G', 'D7', 'G', 'Em7', ['Am7', 'D7'], 'G'],
      chorusBars: ['C', 'G', 'D7', 'G', 'C', 'G/B', ['Am7', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
  502: {
    hymnId: 502,
    title: '태산을 넘어 험곡에 가도',
    originalKey: 'F',
    tempo: 78,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['F', 'Bb/F', 'Gm7', 'C7'],
      verseBars: ['F', 'Bb', 'F', 'C7', 'F', 'Dm7', ['Gm7', 'C7'], 'F'],
      chorusBars: ['Bb', 'F', 'Gm7', 'C7', 'F', 'Bb', ['F/C', 'C7'], 'F'],
      interludeBars: ['Bb', 'F/A', 'Gm7', 'C7'],
    }),
  },
  505: {
    hymnId: 505,
    title: '내 모든 소원 기도의 제목',
    originalKey: 'Bb',
    tempo: 70,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 3,
      introBars: ['Bb', 'Eb/Bb', 'Cm7', 'F7'],
      verseBars: ['Bb', 'Eb', 'Bb', 'F7', 'Bb', 'Gm7', ['Cm7', 'F7'], 'Bb'],
      chorusBars: ['Eb', 'Bb', 'Cm7', 'F7', 'Bb', 'Eb', ['Bb/F', 'F7'], 'Bb'],
      interludeBars: ['Eb', 'Bb/D', 'Cm7', 'F7'],
    }),
  },
  539: {
    hymnId: 539,
    title: '이 몸의 소망 무엔가',
    originalKey: 'G',
    tempo: 74,
    timeSignature: '3/4',
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: 4,
      introBars: ['G', 'C/G', 'Am7', 'D7'],
      verseBars: ['G', 'D', 'G', 'C', 'G/D', 'D7', 'G'],
      chorusBars: ['G', 'C', 'G', 'D7', 'G', 'Em7', ['Am7', 'D7'], 'G'],
      interludeBars: ['C', 'G/B', 'Am7', 'D7'],
    }),
  },
};

export const CCM_WORSHIP_TRACKS = CCM_CURATED_TRACKS;

const HYMN_FALLBACK_PROFILES = [
  // 찬양·경배 / 전도 / 승리 (밝고 장엄한 4/4)
  {
    themes: ['찬양과 경배', '전도와 선교', '감사와 찬송'],
    variants: [
      {
        key: 'G',
        tempo: 86,
        ts: '4/4',
        intro: ['G', 'D/F#', ['Em', 'A7'], 'D'],
        verse: ['G', 'D/F#', 'Em', 'Bm', 'C', 'G/B', ['Am7', 'D7'], 'G', 'G', 'C/G', 'G', ['Em', 'A7'], ['G/D', 'D7'], 'G', ['C', 'D7'], 'G'],
        chorus: ['C', 'G/B', 'Am7', 'D7', 'G', 'Em', ['Am7', 'D7'], 'G'],
        interlude: ['C', 'G/B', 'Am7', 'D7'],
      },
      {
        key: 'F',
        tempo: 84,
        ts: '4/4',
        intro: ['F', 'C/E', ['Dm7', 'G7'], 'C'],
        verse: ['F', 'C/E', 'Dm', 'Am', 'Bb', 'F/A', ['Gm7', 'C7'], 'F', 'F', 'Bb', 'F/A', 'Dm', ['Bb', 'C7'], 'F', ['Bb', 'C7'], 'F'],
        chorus: ['Bb', 'F/A', 'Gm7', 'C7', 'F', 'Dm', ['Gm7', 'C7'], 'F'],
        interlude: ['Bb', 'F/A', 'Gm7', 'C7'],
      },
      {
        key: 'D',
        tempo: 88,
        ts: '3/4',
        intro: ['D', 'A/C#', 'Bm', 'A'],
        verse: ['D', 'G', 'D', 'A', 'D', 'G', ['D/A', 'A7'], 'D', 'D', 'Bm', 'Em', 'A', 'D', 'G', ['D/A', 'A7'], 'D'],
        chorus: ['G', 'D', 'Em', 'A', 'D', 'G', ['D/A', 'A7'], 'D'],
        interlude: ['G', 'D/F#', 'Em7', 'A7'],
      },
    ],
  },
  // 회개·고난·기도·성령 (서정적이고 경건한 호흡)
  {
    themes: ['회개와 용서', '기도와 간구', '성령 하나님'],
    variants: [
      {
        key: 'Eb',
        tempo: 74,
        ts: '4/4',
        intro: ['Eb', 'Bb/D', 'Cm7', 'Bb'],
        verse: ['Eb', 'Ab/Eb', 'Eb', 'Bb7', 'Eb', 'Ab', ['Fm7', 'Bb7'], 'Eb', 'Cm', 'Fm', 'Bb7', 'Eb', 'Ab', 'Eb/Bb', 'Bb7', 'Eb'],
        chorus: ['Ab', 'Eb/G', 'Fm7', 'Bb7', 'Eb', 'Cm', ['Fm7', 'Bb7'], 'Eb'],
        interlude: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
      },
      {
        key: 'Ab',
        tempo: 76,
        ts: '3/4',
        intro: ['Ab', 'Db/Ab', 'Ab/Eb', 'Eb7'],
        verse: ['Ab', 'Db', 'Ab', 'Eb', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab', 'Fm', 'Db', 'Ab', 'Eb', 'Ab', 'Db', ['Ab/Eb', 'Eb7'], 'Ab'],
        chorus: ['Db', 'Ab', 'Bbm7', 'Eb7', 'Ab', 'Fm', ['Bbm7', 'Eb7'], 'Ab'],
        interlude: ['Db', 'Ab/C', 'Bbm7', 'Eb7'],
      },
      {
        key: 'F',
        tempo: 74,
        ts: '4/4',
        intro: ['F', 'Bb/F', 'C/E', 'C7'],
        verse: ['F', 'Bb', 'F/A', 'C7', 'Dm', 'Bb', ['Gm7', 'C7'], 'F', 'Dm', 'Gm7', 'C7', 'F', 'Bb', 'F/C', 'C7', 'F'],
        chorus: ['Bb', 'F/A', 'Gm7', 'C7', 'F', 'Dm', ['Gm7', 'C7'], 'F'],
        interlude: ['Bb', 'F/A', 'Gm7', 'C7'],
      },
    ],
  },
  // 기본·인도·은혜·구원·천국·예수 그리스도 (따뜻하고 안정감 있는 찬송)
  {
    themes: ['인도와 돌보심', '은혜와 구원', '신앙과 결단', '천국과 영생', '예수 그리스도', '성부 하나님', '예식과 축복'],
    variants: [
      {
        key: 'Bb',
        tempo: 80,
        ts: '4/4',
        intro: ['Bb', 'Eb/Bb', 'F/A', 'F7'],
        verse: ['Bb', 'F/A', 'Gm', 'Dm', 'Eb', 'Bb/D', ['Cm7', 'F7'], 'Bb', 'Bb', 'Eb', 'Bb/D', 'Gm', ['Cm7', 'F7'], 'Bb', ['Eb', 'F7'], 'Bb'],
        chorus: ['Eb', 'Bb/D', 'Cm7', 'F7', 'Bb', 'Gm', ['Cm7', 'F7'], 'Bb'],
        interlude: ['Eb', 'Bb/D', 'Cm7', 'F7'],
      },
      {
        key: 'Eb',
        tempo: 78,
        ts: '3/4',
        intro: ['Eb', 'Ab', 'Eb/Bb', 'Bb7'],
        verse: ['Eb', 'Ab', 'Eb', 'Bb', 'Eb', 'Ab', ['Eb/Bb', 'Bb7'], 'Eb', 'Eb', 'Cm', 'Fm', 'Bb', 'Eb', 'Ab', ['Eb/Bb', 'Bb7'], 'Eb'],
        chorus: ['Ab', 'Eb', 'Fm7', 'Bb7', 'Eb', 'Cm', ['Fm7', 'Bb7'], 'Eb'],
        interlude: ['Ab', 'Eb/G', 'Fm7', 'Bb7'],
      },
      {
        key: 'C',
        tempo: 80,
        ts: '4/4',
        intro: ['C', 'G/B', 'Am7', 'G'],
        verse: ['C', 'G/B', 'Am', 'Em', 'F', 'C/E', ['Dm7', 'G7'], 'C', 'C', 'F', 'C/E', 'Am', ['Dm7', 'G7'], 'C', ['F', 'G7'], 'C'],
        chorus: ['F', 'C/E', 'Dm7', 'G7', 'C', 'Am', ['Dm7', 'G7'], 'C'],
        interlude: ['F', 'C/E', 'Dm7', 'G7'],
      },
      {
        key: 'G',
        tempo: 78,
        ts: '3/4',
        intro: ['G', 'C/G', 'Am7', 'D7'],
        verse: ['G', 'D/F#', 'Em', 'D', 'G', 'C', ['G/D', 'D7'], 'G', 'G', 'C', 'G', 'D', 'G', 'C', ['G/D', 'D7'], 'G'],
        chorus: ['C', 'G/B', 'Am7', 'D7', 'G', 'Em', ['Am7', 'D7'], 'G'],
        interlude: ['C', 'G/B', 'Am7', 'D7'],
      },
    ],
  },
];

function createLiturgicalResponseTrack(hymn) {
  const num = Number(hymn.num);
  let verseBars = ['Bb', 'F'];
  if (num === 551) verseBars = ['Bb', 'F'];
  else if (num >= 552 && num <= 554) verseBars = ['Bb', 'F', 'C7', 'F'];
  else if (num === 555 || num === 556) verseBars = ['F', 'Bb', 'C7', 'F'];
  else if (num === 557 || num === 558) verseBars = ['F', 'Bb', 'Gm7', 'C7', 'Bb', 'F/A', 'C7', 'F'];
  else verseBars = ['F', 'C/E', 'Dm7', 'Bb', 'F/C', 'C7', 'F', ['Bb', 'F']];

  return {
    songKey: `hymn:${num}`,
    hymnId: num,
    title: hymn.title,
    sourceType: 'curated',
    originalKey: 'F',
    tempo: 70,
    timeSignature: '4/4',
    arrangementStyle: 'piano',
    sections: [
      {
        id: 'verse_1',
        label: '송영·응답',
        kind: 'verse',
        lyricIndex: 0,
        fermataTail: true,
        bars: verseBars,
      },
    ],
  };
}

export function createMeditationFallbackTrack({
  songKey,
  hymnId = null,
  title,
  theme = '',
  verseCount = 3,
  hasChorus = false,
  keySignature = null,
  timeSignature = null,
}) {
  const safeVerses = Math.max(1, Math.min(6, verseCount || 3));
  const numSeed = Number(hymnId) || String(songKey || title || '')
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const profileGroup =
    HYMN_FALLBACK_PROFILES.find((g) => g.themes.includes(theme)) ||
    HYMN_FALLBACK_PROFILES[HYMN_FALLBACK_PROFILES.length - 1];
  const variant = profileGroup.variants[numSeed % profileGroup.variants.length];

  return {
    songKey,
    ...(hymnId ? { hymnId } : {}),
    title,
    sourceType: 'meditation_template',
    originalKey: keySignature || variant.key,
    tempo: variant.tempo,
    timeSignature: timeSignature || variant.ts,
    arrangementStyle: 'piano',
    sections: expandHymnSections({
      verseCount: safeVerses,
      introBars: variant.intro,
      verseBars: variant.verse,
      chorusBars: hasChorus ? variant.chorus : null,
      interludeBars: variant.interlude,
    }),
  };
}

export function hasSatbHymnTrack(hymnNum) {
  return Boolean(HYMN_MIDI_MANIFEST[Number(hymnNum)] || HYMN_SATB_SCORES[Number(hymnNum)]);
}

export function hasCuratedHymnTrack(hymnNum) {
  return Boolean(
    HYMN_MIDI_MANIFEST[Number(hymnNum)] ||
    HYMN_SATB_SCORES[Number(hymnNum)] ||
    HYMN_WORSHIP_TRACKS[Number(hymnNum)],
  );
}

export function hasCuratedCcmTrack(ccmCode) {
  return Boolean(CCM_WORSHIP_TRACKS[String(ccmCode || '')]);
}

export function hasMidiCcmTrack(ccmCode) {
  return Boolean(CCM_MIDI_MANIFEST[String(ccmCode || '')]);
}

export function hasMelodyCcmTrack(ccmCode) {
  return Boolean(CCM_SECTION_MELODIES[String(ccmCode || '')]);
}

export function resolveHymnWorshipTrack(hymn, customOfflineTrack = null, options = {}) {
  if (!hymn) return null;
  if (customOfflineTrack) {
    return {
      ...customOfflineTrack,
      sourceType: customOfflineTrack.sourceType || 'user_midi',
    };
  }
  const midiEntry = !options.skipManifestMidi ? HYMN_MIDI_MANIFEST[Number(hymn.num)] : null;
  if (midiEntry) {
    return buildMidiTrackStub(hymn, midiEntry);
  }
  const satb = HYMN_SATB_SCORES[Number(hymn.num)];
  if (satb) {
    return {
      songKey: `hymn:${hymn.num}`,
      hymnId: hymn.num,
      title: hymn.title,
      sourceType: 'satb_score',
      originalKey: satb.originalKey,
      tempo: satb.tempo,
      timeSignature: satb.timeSignature,
      verseCount: hymn.lyrics?.length || 3,
      hasChorus: Boolean(hymn.chorus),
      satbData: satb,
    };
  }
  const exact = HYMN_WORSHIP_TRACKS[Number(hymn.num)];
  if (exact) {
    return {
      ...exact,
      songKey: `hymn:${hymn.num}`,
      sourceType: 'curated',
    };
  }
  if (Number(hymn.num) >= 548 && Number(hymn.num) <= 558) {
    return createLiturgicalResponseTrack(hymn);
  }
  return createMeditationFallbackTrack({
    songKey: `hymn:${hymn.num}`,
    hymnId: hymn.num,
    title: hymn.title,
    theme: hymn.theme || '',
    verseCount: hymn.lyrics?.length || 3,
    hasChorus: Boolean(hymn.chorus),
  });
}

export function resolveCcmWorshipTrack(song, customOfflineTrack = null, options = {}) {
  if (!song) return null;
  if (customOfflineTrack) {
    return {
      ...customOfflineTrack,
      sourceType: customOfflineTrack.sourceType || 'user_midi',
    };
  }
  const ccmMidiEntry = !options.skipManifestMidi ? CCM_MIDI_MANIFEST[String(song.code || '')] : null;
  if (ccmMidiEntry) {
    return buildCcmMidiTrackStub(song, ccmMidiEntry);
  }
  const exact = CCM_WORSHIP_TRACKS[song.code];
  if (exact) {
    const melodyMap = CCM_SECTION_MELODIES[song.code];
    const sections = melodyMap && Array.isArray(exact.sections)
      ? exact.sections.map((sec) => (
          melodyMap[sec.id] ? { ...sec, melodies: melodyMap[sec.id] } : sec
        ))
      : exact.sections;
    return {
      ...exact,
      sections,
      hasMelodyGuide: Boolean(melodyMap),
      songKey: `ccm:${song.code}`,
      sourceType: 'curated',
    };
  }
  return createMeditationFallbackTrack({
    songKey: `ccm:${song.code}`,
    title: song.title,
    verseCount: 2,
    hasChorus: true,
  });
}

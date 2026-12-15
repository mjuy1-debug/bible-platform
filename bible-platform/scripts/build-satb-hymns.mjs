import fs from 'node:fs';
import path from 'node:path';

const HYMN_ABC_SOURCES = [
  { num: 1, keyOverride: 'Ab', isometric44Amen: true, tempo: 92, path: 'Complete/Praise_God_From_Whom_All_Blessings_Flow/Praise_God_From_Whom_All_Blessings_Flow-Old_100th.abc' },
  { num: 9, tempo: 84, path: 'Complete/Holy_Holy_Holy/Holy_Holy_Holy-Nicaea.abc' },
  { num: 13, tempo: 102, path: 'Complete/Joyful_Joyful_We_Adore_Thee/Joyful_Joyful_We_Adore_Thee-Ode_To_Joy.abc' },
  { num: 19, tempo: 94, path: 'Complete/Praise_My_Soul_The_King_Of_Heaven/Praise_My_Soul_The_King_Of_Heaven-Praise_My_Soul-Lauda_Anima.abc' },
  { num: 20, tempo: 86, path: 'Complete/Now_Thank_We_All_Our_God/Now_Thank_We_All_Our_God-Nun_Danket.abc' },
  { num: 21, tempo: 92, path: 'Complete/Praise_To_The_Lord_The_Almighty/Praise_To_The_Lord_The_Almighty-Lobe_Den_Herren.abc' },
  { num: 23, tempo: 108, path: 'Complete/O_For_A_Thousand_Tongues/O_For_A_Thousand_Tongues-Azmon.abc' },
  { num: 25, tempo: 92, path: 'Complete/Crown_Him_With_Many_Crowns/Crown_Him_With_Many_Crowns-Diademata.abc' },
  { num: 28, tempo: 88, path: 'Complete/Come_Thou_Fount/Come_Thou_Fount-Nettleton.abc' },
  { num: 31, source: 'freehymns', tempo: 92, path: 'music/l/Lyons.abc' },
  { num: 33, tempo: 94, path: 'Complete/All_Creatures_Of_Our_God_And_King/All_Creatures_Of_Our_God_And_King-Lasst_Uns_Erfreuen.abc' },
  { num: 34, tempo: 84, path: 'Complete/God_Whose_Almighty_Word/God_Whose_Almighty_Word-Italian_Hymn.abc' },
  { num: 36, tempo: 86, path: 'Complete/All_Hail_The_Power_Of_Jesus_Name/All_Hail_The_Power_Of_Jesus_Name-Coronation.abc' },
  { num: 41, tempo: 118, path: 'Complete/To_God_Be_the_Glory/To_God_Be_the_Glory-To_God_Be_the_Glory.abc' },
  { num: 67, tempo: 88, path: 'Complete/Holy_God_We_Praise_Thy_Name/Holy_God_We_Praise_Thy_Name-Te_Deum-Hursley.abc' },
  { num: 78, source: 'freehymns', tempo: 92, path: 'music/t/TerraBeata.abc' },
  { num: 88, tempo: 124, path: 'Complete/The_Lily_of_the_Valley/The_Lily_of_the_Valley-Salvation-The_Lily_of_the_Valley.abc' },
  { num: 91, source: 'freehymns', tempo: 96, path: 'music/p/PreciousName.abc' },
  { num: 93, tempo: 84, path: 'Complete/Jesus_Is_All_The_World_to_Me/Jesus_Is_All_The_World_to_Me-Jesus_Is_All_The_World_to_Me.abc' },
  { num: 104, tempo: 84, path: 'Complete/O_Come_O_Come_Emmanuel/O_Come_O_Come_Emmanuel-Veni_Emmanuel.abc' },
  { num: 106, tempo: 76, path: 'Complete/Lo_How_A_Rose_Eer_Blooming/Lo_How_A_Rose_Eer_Blooming-Es_Ist_Ein_Ros_Entsprungen.abc' },
  { num: 109, tempo: 74, path: 'Complete/Silent_Night/Silent_Night-Stille_Nacht.abc' },
  { num: 112, tempo: 88, path: 'Complete/It_Came_Upon_A_Midnight_Clear/It_Came_Upon_A_Midnight_Clear-Carol.abc' },
  { num: 113, tempo: 82, path: 'Complete/Away_In_A_Manger/Away_In_A_Manger-Mueller.abc' },
  { num: 115, tempo: 90, path: 'Complete/Joy_To_The_World/Joy_To_The_World-Antioch.abc' },
  { num: 116, source: 'freehymns', tempo: 92, path: 'music/w/WeThreeKings.abc' },
  { num: 118, tempo: 94, path: 'Complete/Angels_From_The_Realms_Of_Glory/Angels_From_The_Realms_Of_Glory-Regent_Square.abc' },
  { num: 119, source: 'freehymns', tempo: 88, path: 'music/i/Irby.abc' },
  { num: 120, tempo: 84, path: 'Complete/O_Little_Town_Of_Bethlehem/O_Little_Town_Of_Bethlehem-St_Louis.abc' },
  { num: 122, tempo: 92, path: 'Complete/O_Come_All_Ye_Faithful/O_Come_All_Ye_Faithful-Adeste_Fideles-Portugese_Hymn.abc' },
  { num: 123, tempo: 92, path: 'Complete/The_First_Noel/The_First_Noel-The_First_Noel.abc' },
  { num: 125, tempo: 96, path: 'Complete/Angels_We_Have_Heard_On_High/Angels_We_Have_Heard_On_High-Gloria.abc' },
  { num: 126, tempo: 96, path: 'Complete/Hark_The_Herald_Angels_Sing/Hark_The_Herald_Angels_Sing-Mendelssohn.abc' },
  { num: 135, tempo: 112, path: 'Complete/The_Old_Rugged_Cross/The_Old_Rugged_Cross-Old_Rugged_Cross.abc' },
  { num: 136, tempo: 72, path: 'Complete/Were_You_There/Were_You_There-Were_You_There.abc' },
  { num: 144, source: 'freehymns', tempo: 76, path: 'music/n/NearTheCross.abc' },
  { num: 145, tempo: 76, path: 'Complete/O_Sacred_Head_Now_Wounded/O_Sacred_Head_Now_Wounded-Passion_Chorale-Herzlich_Tut_Mich_Verlangen.abc' },
  { num: 147, tempo: 80, path: 'Complete/When_I_Survey_The_Wondrous_Cross/When_I_Survey_The_Wondrous_Cross-Hamburg.abc' },
  { num: 150, tempo: 94, path: 'Complete/Christ_Arose/Christ_Arose-Christ_Arose.abc' },
  { num: 154, tempo: 92, path: 'Complete/Jesus_Christ_Is_Risen_Today/Jesus_Christ_Is_Risen_Today-Easter_Hymn.abc' },
  { num: 155, source: 'freehymns', tempo: 96, path: 'music/j/JudasMaccabeus.abc' },
  { num: 156, tempo: 94, path: 'Complete/The_Strife_Is_Oer_The_Battle_Done/The_Strife_Is_Oer_The_Battle_Done-Victory-Palestrina.abc' },
  { num: 168, tempo: 102, path: 'Complete/When_the_Roll_is_Called_Up_Yonder/When_the_Roll_is_Called_Up_Yonder-When_the_Roll_is_Called_Up_Yonder.abc' },
  { num: 172, source: 'freehymns', tempo: 92, path: 'music/s/ShowersOfBlessing.abc' },
  { num: 179, tempo: 88, path: 'Complete/The_Comforter_Has_Come/The_Comforter_Has_Come-The_Comforter_Has_Come.abc' },
  { num: 182, source: 'freehymns', tempo: 88, path: 'music/d/DownAtTheCross.abc' },
  { num: 183, source: 'freehymns', tempo: 96, path: 'music/s/SinceIHaveBeenRedeemed.abc' },
  { num: 184, source: 'freehymns', tempo: 96, path: 'music/n/NothingButTheBlood.abc' },
  { num: 185, source: 'freehymns', tempo: 82, path: 'music/k/Kenosis.abc' },
  { num: 186, source: 'freehymns', tempo: 80, path: 'music/w/WelcomeVoice.abc' },
  { num: 188, tempo: 104, path: 'Complete/Rock_of_Ages/Rock_of_Ages-Toplady.abc' },
  { num: 190, source: 'freehymns', tempo: 84, path: 'music/c/CleansingFountain.abc' },
  { num: 191, source: 'freehymns', tempo: 84, path: 'music/the/TheNinetyAndNine.abc' },
  { num: 193, source: 'freehymns', tempo: 104, path: 'music/a/AreYouWashedInTheBlood.abc' },
  { num: 197, source: 'freehymns', tempo: 80, path: 'music/j/JesusPaidItAll.abc' },
  { num: 202, source: 'freehymns', tempo: 106, path: 'music/t/ThereIsPowerInTheBlood.abc' },
  { num: 204, tempo: 110, path: 'Complete/Blessed_Assurance/Blessed_Assurance-Blessed_Assurance-Assurance.abc' },
  { num: 208, source: 'freehymns', tempo: 104, path: 'music/s/SinceJesusCameIntoMyHeart.abc' },
  { num: 212, source: 'freehymns', tempo: 80, path: 'music/h/Holiness.abc' },
  { num: 213, tempo: 84, path: 'Complete/Whiter_Than_Snow/Whiter_Than_Snow-Whiter_Than_Snow.abc' },
  { num: 219, source: 'freehymns', tempo: 84, path: 'music/d/DrawMeNearer.abc' },
  { num: 235, source: 'freehymns', tempo: 96, path: 'music/w/WonderfulWordsOfLife.abc' },
  { num: 242, tempo: 90, path: 'Complete/The_Churchs_One_Foundation/The_Churchs_One_Foundation-Aurelia.abc' },
  { num: 245, tempo: 90, path: 'Complete/Glorious_Things_of_Thee_Are_Spoken/Glorious_Things_of_Thee_Are_Spoken-Austria_Haydn-Austrian_Hymn.abc' },
  { num: 246, source: 'freehymns', tempo: 88, path: 'music/s/StThomas.abc' },
  { num: 249, source: 'freehymns', tempo: 104, path: 'music/m/MarchingToZion.abc' },
  { num: 252, source: 'freehymns', tempo: 100, path: 'music/j/JesusSaves.abc' },
  { num: 258, source: 'freehymns', tempo: 100, path: 'music/t/ThrowOutTheLifeLine.abc' },
  { num: 266, source: 'freehymns', tempo: 92, path: 'music/n/NationalHymn.abc' },
  { num: 275, tempo: 92, path: 'Complete/Rescue_the_Perishing/Rescue_the_Perishing-Rescue_the_Perishing.abc' },
  { num: 291, source: 'freehymns', tempo: 92, path: 'music/s/SweetByAndBy.abc' },
  { num: 293, source: 'freehymns', tempo: 92, path: 'music/h/HansonPlace.abc' },
  { num: 306, tempo: 94, path: 'Complete/Songs_Of_Thankfulness_And_Praise/Songs_Of_Thankfulness_And_Praise-St_Georges_Windsor.abc' },
  { num: 318, source: 'freehymns', tempo: 76, path: 'music/s/SoftlyAndTenderlyJesusIsCalling.abc' },
  { num: 331, source: 'freehymns', tempo: 82, path: 'music/l/LordImComingHome.abc' },
  { num: 337, tempo: 82, path: 'Complete/Pass_Me_Not_O_Gentle_Savior/Pass_Me_Not_O_Gentle_Savior-Pass_Me_Not_O_Gentle_Savior.abc' },
  { num: 338, source: 'freehymns', tempo: 78, path: 'music/w/Woodworth.abc' },
  { num: 340, source: 'freehymns', tempo: 88, path: 'music/t/TisSoSweetToTrustInJesus.abc' },
  { num: 347, source: 'freehymns', tempo: 82, path: 'music/m/Maryton.abc' },
  { num: 348, tempo: 88, path: 'Complete/Take_My_Life_And_Let_It_Be/Take_My_Life_And_Let_It_Be-Mozart.abc' },
  { num: 349, tempo: 84, path: 'Complete/My_Faith_Looks_Up_To_Thee/My_Faith_Looks_Up_To_Thee-Olivet.abc' },
  { num: 360, tempo: 88, path: 'Complete/Where_He_Leads_Me/Where_He_Leads_Me-Where_He_Leads_Me.abc' },
  { num: 363, source: 'freehymns', tempo: 82, path: 'music/i_/IMustTellJesus.abc' },
  { num: 364, tempo: 108, path: 'Complete/Nearer_My_God_To_Thee/Nearer_My_God_To_Thee-Bethany.abc' },
  { num: 370, source: 'freehymns', tempo: 100, path: 'music/w/WorkSong.abc' },
  { num: 377, source: 'freehymns', tempo: 92, path: 'music/t/TrustAndObey.abc' },
  { num: 384, tempo: 84, path: 'Complete/A_Mighty_Fortress_Is_Our_God/A_Mighty_Fortress_Is_Our_God-Ein_Feste_Burg_Isorhythmic.abc' },
  { num: 389, source: 'freehymns', tempo: 104, path: 'music/s/StGertrude.abc' },
  { num: 390, source: 'freehymns', allowPre1928: true, tempo: 96, path: 'music/w/Webb.abc' },
  { num: 395, source: 'freehymns', tempo: 88, path: 'music/y/YieldNotToTemptation.abc' },
  { num: 397, source: 'freehymns', tempo: 96, path: 'music/f/FaithIsTheVictory.abc' },
  { num: 399, source: 'freehymns', tempo: 104, path: 'music/s/StandingOnThePromises.abc' },
  { num: 402, source: 'freehymns', tempo: 100, path: 'music/s/SoundTheBattleCry.abc' },
  { num: 404, tempo: 88, path: 'Complete/The_Love_Of_God/The_Love_Of_God-The_Love_Of_God.abc' },
  { num: 405, tempo: 72, path: 'Complete/Amazing_Grace/Amazing_Grace-New_Britain.abc' },
  { num: 410, tempo: 84, path: 'Complete/I_Know_Whom_I_Have_Believed/I_Know_Whom_I_Have_Believed-I_Know_Whom_I_Have_Believed.abc' },
  { num: 411, tempo: 92, path: 'Complete/Jesus_Loves_Me/Jesus_Loves_Me-untitled.abc' },
  { num: 419, source: 'freehymns', tempo: 84, path: 'music/p/PeaceBeStill.abc' },
  { num: 431, tempo: 80, path: 'Complete/My_Jesus_As_Thou_Wilt/My_Jesus_As_Thou_Wilt-Jewett-Weber.abc' },
  { num: 432, tempo: 80, path: 'Complete/God_Will_Take_Care_Of_You/God_Will_Take_Care_Of_You-Martin.abc' },
  { num: 434, source: 'freehymns', tempo: 86, path: 'music/a/AllTheWay.abc' },
  { num: 438, tempo: 86, path: 'Complete/Our_God_Our_Help_In_Ages_Past/Our_God_Our_Help_In_Ages_Past-St_Anne.abc' },
  { num: 442, tempo: 86, path: 'Complete/Savior_Like_A_Shepherd_Lead_Us/Savior_Like_A_Shepherd_Lead_Us-Bradbury.abc' },
  { num: 444, tempo: 84, path: 'Complete/He_Leadeth_Me/He_Leadeth_Me-He_Leadeth_Me.abc' },
  { num: 446, source: 'freehymns', tempo: 88, path: 'music/h/HeHidethMySoul.abc' },
  { num: 458, source: 'freehymns', tempo: 96, path: 'music/l/LeaningOnTheEverlastingArms.abc' },
  { num: 468, tempo: 96, path: 'Complete/He_Keeps_Me_Singing/He_Keeps_Me_Singing-He_Keeps_Me_Singing-Melody_of_Love.abc' },
  { num: 469, source: 'freehymns', tempo: 80, path: 'music/w/WonderfulPeace.abc' },
  { num: 470, tempo: 88, path: 'Complete/It_Is_Well_With_My_Soul/It_Is_Well_With_My_Soul-It_Is_Well-Ville_Du_Havre.abc' },
  { num: 471, tempo: 82, path: 'Complete/Beneath_The_Cross_Of_Jesus/Beneath_The_Cross_Of_Jesus-St_Christopher.abc' },
  { num: 473, source: 'freehymns', tempo: 84, path: 'music/c/ConstantlyAbiding.abc' },
  { num: 478, tempo: 112, path: 'Complete/Under_His_Wings/Under_His_Wings-Under_His_Wings.abc' },
  { num: 482, source: 'freehymns', tempo: 76, path: 'music/s/SweetHour.abc' },
  { num: 484, source: 'freehymns', tempo: 84, path: 'music/t/TellItToJesus.abc' },
  { num: 485, source: 'freehymns', tempo: 80, path: 'music/o/OpenMyEyes.abc' },
  { num: 487, tempo: 84, path: 'Complete/What_A_Friend_We_Have_In_Jesus/What_A_Friend_We_Have_In_Jesus-untitled.abc' },
  { num: 489, source: 'freehymns', tempo: 104, path: 'music/c/CountYourBlessings.abc' },
  { num: 492, source: 'freehymns', tempo: 86, path: 'music/c/CloseToThee.abc' },
  { num: 499, source: 'freehymns', tempo: 82, path: 'music/i/InTheGarden.abc' },
  { num: 500, tempo: 78, path: 'Complete/I_Need_Thee_Every_Hour/I_Need_Thee_Every_Hour-I_Need_Thee_Every_Hour.abc' },
  { num: 506, source: 'freehymns', tempo: 84, path: 'music/m/MoreAboutJesus.abc' },
  { num: 511, tempo: 80, path: 'Complete/More_Love_To_Thee/More_Love_To_Thee-More_Love_To_Thee.abc' },
  { num: 524, source: 'freehymns', tempo: 84, path: 'music/g/GodBeWithYou.abc' },
  { num: 531, tempo: 78, path: 'Complete/Abide_With_Me/Abide_With_Me-Eventide.abc' },
  { num: 533, tempo: 84, path: 'Complete/Be_Thou_My_Vision/Be_Thou_My_Vision-Slane.abc' },
  { num: 539, source: 'freehymns', tempo: 90, path: 'music/the/TheSolidRock.abc' },
  { num: 543, source: 'freehymns', tempo: 96, path: 'music/h/HigherGround.abc' },
];

const SHARP_ORDER = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
const FLAT_ORDER = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];

const KEY_ACCIDENTALS = {
  C: 0, Am: 0,
  G: 1, Em: 1,
  D: 2, Bm: 2,
  A: 3, 'F#m': 3,
  E: 4, 'C#m': 4,
  B: 5, 'G#m': 5,
  'F#': 6, 'D#m': 6,
  F: -1, Dm: -1,
  Bb: -2, Gm: -2,
  Eb: -3, Cm: -3,
  Ab: -4, Fm: -4,
  Db: -5, Bbm: -5,
  Gb: -6, Ebm: -6,
};

const BASE_LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function buildKeySigMap(keyStr) {
  let clean = String(keyStr || 'C').split(/\s+/)[0].replace(/maj/i, '').trim();
  if (!clean || /^none$/i.test(clean)) clean = 'C';
  const count = KEY_ACCIDENTALS[clean] ?? 0;
  const map = { C: 0, D: 0, E: 0, F: 0, G: 0, A: 0, B: 0 };
  if (count > 0) {
    for (let i = 0; i < count; i += 1) map[SHARP_ORDER[i]] = 1;
  } else if (count < 0) {
    for (let i = 0; i < -count; i += 1) map[FLAT_ORDER[i]] = -1;
  }
  return { keyName: clean, map };
}

function parseLengthFraction(lenStr) {
  const clean = String(lenStr || '1/4').trim();
  if (clean.includes('/')) {
    const [a, b] = clean.split('/').map(Number);
    return (a || 1) / (b || 4);
  }
  return Number(clean) || 0.25;
}

function parseDurationToken(durStr, unitBeats) {
  if (!durStr) return unitBeats;
  let mul = 1;
  if (durStr === '/') mul = 0.5;
  else if (durStr === '//') mul = 0.25;
  else if (durStr.startsWith('/')) {
    const denom = Number(durStr.slice(1)) || 2;
    mul = 1 / denom;
  } else if (durStr.includes('/')) {
    const [nStr, dStr] = durStr.split('/');
    const n = nStr === '' ? 1 : Number(nStr);
    const d = dStr === '' ? 2 : Number(dStr);
    mul = (n || 1) / (d || 2);
  } else {
    mul = Number(durStr) || 1;
  }
  return mul * unitBeats;
}

function cleanAbcLine(rawLine) {
  return rawLine
    .replace(/!sintro!/g, ' \uE000SINTRO\uE000 ')
    .replace(/!eintro!/g, ' \uE000EINTRO\uE000 ')
    .replace(/!(?:inverted)?fermata!|\+fermata\+/g, ' \uE000FERMATA\uE000 ')
    .replace(/\[(?:Q|M|L|K|r):[^\]]*\]/g, ' ')
    .replace(/![^!]*!/g, ' ')
    .replace(/\+[^+]+\+/g, ' ')
    .replace(/\{[^}]*\}/g, '')
    .replace(/"[^"]*"/g, ' ')
    .replace(/\((\d+(?::\d+){0,2})/g, ' \uE000TUP:$1\uE000 ')
    .replace(/[()]/g, ' ');
}

function parseAbcVoice(rawLine, keyMap, unitBeats) {
  const s = cleanAbcLine(rawLine);
  const notes = [];
  const fermatas = [];
  let beat = 0;
  let barAcc = {};
  let pendingBrokenMul = 1;
  let pendingFermata = false;
  let tupletRemaining = 0;
  let tupletScale = 1;
  let sintroBeat = null;
  let eintroBeat = null;
  let firstBarlineBeat = null;
  const tiedIndices = new Map();

  let i = 0;
  while (i < s.length) {
    if (s.startsWith('\uE000SINTRO\uE000', i)) {
      sintroBeat = Number(beat.toFixed(4));
      i += '\uE000SINTRO\uE000'.length;
      continue;
    }
    if (s.startsWith('\uE000EINTRO\uE000', i)) {
      eintroBeat = Number(beat.toFixed(4));
      i += '\uE000EINTRO\uE000'.length;
      continue;
    }
    if (s.startsWith('\uE000FERMATA\uE000', i)) {
      pendingFermata = true;
      i += '\uE000FERMATA\uE000'.length;
      continue;
    }
    if (s.startsWith('\uE000TUP:', i)) {
      const endTag = s.indexOf('\uE000', i + 5);
      if (endTag !== -1) {
        const spec = s.slice(i + 5, endTag).split(':').map(Number);
        const p = spec[0] || 3;
        const q = spec[1] || (p === 2 ? 3 : p === 4 ? 3 : 2);
        const r = spec[2] || p;
        tupletScale = q / p;
        tupletRemaining = r;
        i = endTag + 1;
        continue;
      }
    }

    const ch = s[i];
    if (ch === '|') {
      if (firstBarlineBeat === null && beat > 0) {
        firstBarlineBeat = Number(beat.toFixed(4));
      }
      barAcc = {};
      i += 1;
      continue;
    }
    if (/\s|:|\]|\[/.test(ch)) {
      if (ch === '[') {
        const closeIdx = s.indexOf(']', i + 1);
        if (closeIdx !== -1 && !s.slice(i + 1, closeIdx).includes(':')) {
          const inner = s.slice(i + 1, closeIdx);
          let j = closeIdx + 1;
          let durTail = '';
          while (j < s.length && /[0-9/]/.test(s[j])) {
            durTail += s[j];
            j += 1;
          }
          const parsedChordNotes = parseAbcVoice(inner, keyMap, unitBeats).notes;
          let groupDur = durTail
            ? parseDurationToken(durTail, unitBeats)
            : (parsedChordNotes[0]?.[2] || unitBeats);
          if (tupletRemaining > 0) {
            groupDur *= tupletScale;
            tupletRemaining -= 1;
          }
          if (pendingFermata && parsedChordNotes.length > 0) {
            fermatas.push(Number(beat.toFixed(4)));
            pendingFermata = false;
          }
          parsedChordNotes.forEach(([midi]) => {
            notes.push([midi, Number(beat.toFixed(4)), Number(groupDur.toFixed(4))]);
          });
          beat += groupDur;
          i = j;
          continue;
        }
      }
      i += 1;
      continue;
    }

    if (ch === 'z' || ch === 'x' || ch === 'Z') {
      i += 1;
      let durTail = '';
      while (i < s.length && /[0-9/]/.test(s[i])) {
        durTail += s[i];
        i += 1;
      }
      let dur = parseDurationToken(durTail, unitBeats) * pendingBrokenMul;
      if (tupletRemaining > 0) {
        dur *= tupletScale;
        tupletRemaining -= 1;
      }
      pendingBrokenMul = 1;
      pendingFermata = false;
      beat += dur;
      continue;
    }

    const sub = s.slice(i);
    const m = sub.match(/^(\^{1,2}|_{1,2}|=)?([A-Ga-g])([,']*)(\/[0-9]+|\/+|[0-9]+(?:\/[0-9]*)?)?([><])?(-)?/);
    if (!m) {
      i += 1;
      continue;
    }

    const [full, accStr, letter, octStr, durTail, broken, tie] = m;
    i += full.length;

    const upper = letter.toUpperCase();
    const pitchClass = BASE_LETTER_PC[upper];
    let octaveShift = letter === upper ? 0 : 12;
    for (const oc of octStr || '') {
      if (oc === "'") octaveShift += 12;
      else if (oc === ',') octaveShift -= 12;
    }

    const noteKey = `${upper}${octStr || ''}${letter === upper ? 'U' : 'L'}`;
    if (accStr) {
      if (accStr === '^') barAcc[noteKey] = 1;
      else if (accStr === '^^') barAcc[noteKey] = 2;
      else if (accStr === '_') barAcc[noteKey] = -1;
      else if (accStr === '__') barAcc[noteKey] = -2;
      else if (accStr === '=') barAcc[noteKey] = 0;
    }
    const accOffset = barAcc[noteKey] !== undefined ? barAcc[noteKey] : (keyMap[upper] || 0);
    const midi = 60 + pitchClass + octaveShift + accOffset;

    let dur = parseDurationToken(durTail, unitBeats) * pendingBrokenMul;
    if (tupletRemaining > 0) {
      dur *= tupletScale;
      tupletRemaining -= 1;
    }
    pendingBrokenMul = 1;

    if (broken === '>') {
      dur *= 1.5;
      pendingBrokenMul = 0.5;
    } else if (broken === '<') {
      dur *= 0.5;
      pendingBrokenMul = 1.5;
    }

    if (pendingFermata) {
      fermatas.push(Number(beat.toFixed(4)));
      pendingFermata = false;
    }

    if (tiedIndices.has(midi)) {
      const prevIdx = tiedIndices.get(midi);
      notes[prevIdx][2] = Number((notes[prevIdx][2] + dur).toFixed(4));
      if (!tie) tiedIndices.delete(midi);
    } else {
      const idx = notes.length;
      notes.push([midi, Number(beat.toFixed(4)), Number(dur.toFixed(4))]);
      if (tie) tiedIndices.set(midi, idx);
    }

    beat += dur;
  }

  return { notes, fermatas, sintroBeat, eintroBeat, firstBarlineBeat };
}

function splitStaffIntoUpperAndLower(parsed) {
  const byBeat = new Map();
  for (const [midi, startBeat, dur] of parsed.notes) {
    const key = String(startBeat);
    if (!byBeat.has(key)) byBeat.set(key, []);
    byBeat.get(key).push([midi, startBeat, dur]);
  }
  const upperNotes = [];
  const lowerNotes = [];
  for (const group of byBeat.values()) {
    group.sort((a, b) => b[0] - a[0]);
    upperNotes.push(group[0]);
    lowerNotes.push(group[group.length - 1]);
  }
  return {
    upperNotes,
    lowerNotes,
    fermatas: parsed.fermatas || [],
    sintroBeat: parsed.sintroBeat,
    eintroBeat: parsed.eintroBeat,
    firstBarlineBeat: parsed.firstBarlineBeat,
  };
}

function dedupeSortedBeats(beats = []) {
  const sorted = [...beats].filter(Number.isFinite).sort((a, b) => a - b);
  const out = [];
  for (const b of sorted) {
    if (out.length === 0 || b - out[out.length - 1] > 0.1) {
      out.push(Number(b.toFixed(4)));
    }
  }
  return out;
}

function parseAbcHymn(abcText, entry) {
  const lines = abcText.split(/\r?\n/);
  let meter = '4/4';
  let defaultLen = '1/4';
  let keyLine = 'C';
  const voiceBuffers = { s: [], a: [], t: [], b: [], s1: [], s2: [] };
  let activeVoice = null;

  for (const raw of lines) {
    const line = raw.split('%')[0].trim();
    if (!line) continue;
    if (line.startsWith('M:')) {
      const val = line.slice(2).trim();
      if (val && val !== 'none') meter = val === 'C' ? '4/4' : val === 'C|' ? '2/2' : val;
    } else if (line.startsWith('L:')) {
      defaultLen = line.slice(2).trim();
    } else if (line.startsWith('K:')) {
      keyLine = line.slice(2).trim();
    } else if (line.startsWith('[V:')) {
      const vm = line.match(/^\[V:\s*([^\]]+)\](.*)$/);
      if (vm) {
        const vName = vm[1].trim();
        const rest = vm[2].trim();
        if (vName === 'S1V1' || vName === '1') activeVoice = 's';
        else if (vName === 'S1V2' || vName === '2') activeVoice = 'a';
        else if (vName === 'S2V1' || vName === '3') activeVoice = 't';
        else if (vName === 'S2V2' || vName === '4') activeVoice = 'b';
        else if (vName === 'S1') activeVoice = 's1';
        else if (vName === 'S2') activeVoice = 's2';
        else activeVoice = null;
        if (activeVoice && rest) voiceBuffers[activeVoice].push(rest);
      }
    } else if (line.startsWith('V:')) {
      const vName = line.slice(2).trim().split(/\s+/)[0];
      if (vName === 'S1V1' || vName === '1') activeVoice = 's';
      else if (vName === 'S1V2' || vName === '2') activeVoice = 'a';
      else if (vName === 'S2V1' || vName === '3') activeVoice = 't';
      else if (vName === 'S2V2' || vName === '4') activeVoice = 'b';
      else if (vName === 'S1') activeVoice = 's1';
      else if (vName === 'S2') activeVoice = 's2';
    } else if (/^(w|W|T|C|S|X|I|Z|Q|%%|\+):/.test(line)) {
      continue;
    } else if (activeVoice) {
      const cleaned = line.replace(/\\$/, '').trim();
      if (cleaned) voiceBuffers[activeVoice].push(cleaned);
    }
  }

  const { keyName, map: keyMap } = buildKeySigMap(keyLine);
  const [mNum, mDen] = meter.includes('/') ? meter.split('/').map(Number) : [4, 4];
  const lenFrac = parseLengthFraction(defaultLen);
  const unitQuarterBeats = lenFrac * 4;
  const beatsPerBar = ((mNum || 4) / (mDen || 4)) * 4;

  let voices;
  let introRange = null;
  let firstBarlineBeat = null;
  let fermataBeats = [];
  if (voiceBuffers.s.length === 0 && voiceBuffers.s1.length > 0) {
    const p1 = splitStaffIntoUpperAndLower(parseAbcVoice(voiceBuffers.s1.join(' '), keyMap, unitQuarterBeats));
    const p2 = splitStaffIntoUpperAndLower(parseAbcVoice(voiceBuffers.s2.join(' '), keyMap, unitQuarterBeats));
    voices = {
      s: p1.upperNotes,
      a: p1.lowerNotes,
      t: p2.upperNotes,
      b: p2.lowerNotes,
    };
    firstBarlineBeat = p1.firstBarlineBeat;
    fermataBeats = dedupeSortedBeats([...p1.fermatas, ...p2.fermatas]);
    if (p1.sintroBeat !== null && p1.eintroBeat !== null && p1.eintroBeat > p1.sintroBeat) {
      introRange = [p1.sintroBeat, p1.eintroBeat];
    }
  } else {
    const ps = parseAbcVoice(voiceBuffers.s.join(' '), keyMap, unitQuarterBeats);
    const pa = parseAbcVoice(voiceBuffers.a.join(' '), keyMap, unitQuarterBeats);
    const pt = parseAbcVoice(voiceBuffers.t.join(' '), keyMap, unitQuarterBeats);
    const pb = parseAbcVoice(voiceBuffers.b.join(' '), keyMap, unitQuarterBeats);

    let sNotes = ps.notes;
    let aNotes = pa.notes;
    if (aNotes.length < sNotes.length * 0.5 && sNotes.length > 0) {
      const splitTreble = splitStaffIntoUpperAndLower({
        ...ps,
        notes: [...sNotes, ...aNotes],
      });
      sNotes = splitTreble.upperNotes;
      aNotes = splitTreble.lowerNotes;
    }

    let tNotes = pt.notes;
    let bNotes = pb.notes;
    if (bNotes.length < tNotes.length * 0.5 && tNotes.length > 0) {
      const splitBass = splitStaffIntoUpperAndLower({
        ...pt,
        notes: [...tNotes, ...bNotes],
      });
      tNotes = splitBass.upperNotes;
      bNotes = splitBass.lowerNotes;
    }

    voices = {
      s: sNotes,
      a: aNotes,
      t: tNotes,
      b: bNotes,
    };
    firstBarlineBeat = ps.firstBarlineBeat;
    fermataBeats = dedupeSortedBeats([...ps.fermatas, ...pa.fermatas, ...pt.fermatas, ...pb.fermatas]);
    if (ps.sintroBeat !== null && ps.eintroBeat !== null && ps.eintroBeat > ps.sintroBeat) {
      introRange = [ps.sintroBeat, ps.eintroBeat];
    }
  }

  const transposeFix = entry.keyOverride === 'Ab' && keyName === 'G' ? 1 : 0;
  if (transposeFix !== 0) {
    ['s', 'a', 't', 'b'].forEach((vk) => {
      voices[vk] = voices[vk].map(([m, st, dur]) => [m + transposeFix, st, dur]);
    });
  }

  // 통일찬송가 1장 (만복의 근원 하나님): 한국 찬송가 악보 기준 4/4(1박 못갖춘마디 · 4곳 페르마타[7,15,23,31] · 아멘 4박 = 36박)
  if (entry.isometric44Amen) {
    const origS = voices.s.slice(0, 32);
    const lookupVoiceAtBeat = (arr, origBeat, fallbackArr, bIdx) => {
      const exact = arr.find((n) => Math.abs(n[1] - origBeat) < 0.05);
      if (exact) return exact[0];
      const spanning = arr.find((n) => n[1] <= origBeat + 0.02 && n[1] + n[2] > origBeat + 0.02);
      if (spanning) return spanning[0];
      return (fallbackArr[bIdx] || fallbackArr[fallbackArr.length - 1])[0];
    };

    const isoS = [];
    const isoA = [];
    const isoT = [];
    const isoB = [];
    origS.forEach(([sMidi, origBeat], bIdx) => {
      isoS.push([sMidi, bIdx, 1]);
      isoA.push([lookupVoiceAtBeat(voices.a, origBeat, voices.a, bIdx), bIdx, 1]);
      isoT.push([lookupVoiceAtBeat(voices.t, origBeat, voices.t, bIdx), bIdx, 1]);
      isoB.push([lookupVoiceAtBeat(voices.b, origBeat, voices.b, bIdx), bIdx, 1]);
    });

    // 32음절 4성부 화음 정렬 + 33~36박 아멘 (Db -> Ab Plagal)
    voices.s = [...isoS, [68, 32, 2], [68, 34, 2]]; // 아-멘 (Ab4)
    voices.a = [...isoA, [65, 32, 2], [63, 34, 2]]; // F4 -> Eb4
    voices.t = [...isoT, [61, 32, 2], [60, 34, 2]]; // Db4 -> C4
    voices.b = [...isoB, [49, 32, 2], [44, 34, 2]]; // Db3 -> Ab2
    firstBarlineBeat = 1; // 통일찬송가 1장: 첫 마디 1박 못갖춘마디('만') 후 마디선 정렬
    introRange = [24, 32]; // 마지막 구절('찬송 성부 성자 성령')을 전주로 사용
    fermataBeats = [7, 15, 23, 31]; // 님(7), 고(15), 세(23), 령(31) 4곳 늘임표
  }

  const pickupBeats =
    firstBarlineBeat !== null && firstBarlineBeat < beatsPerBar - 0.01
      ? Number(firstBarlineBeat.toFixed(4))
      : 0;

  const allEnds = [...voices.s, ...voices.a, ...voices.t, ...voices.b].map((n) => n[1] + n[2]);
  const totalBeats = Number(Math.max(beatsPerBar, ...allEnds).toFixed(4));

  return {
    num: entry.num,
    originalKey: entry.keyOverride || keyName,
    timeSignature: meter,
    beatsPerBar: Number(beatsPerBar.toFixed(4)),
    pickupBeats,
    fermataBeats,
    totalBeats,
    introRange,
    tempo: entry.tempo || 72,
    voices,
  };
}

async function main() {
  const result = {};
  for (const entry of HYMN_ABC_SOURCES) {
    const url = entry.source === 'freehymns'
      ? `https://raw.githubusercontent.com/freehymns/hymns/main/${entry.path}`
      : `https://raw.githubusercontent.com/mzealey/openhymnal/master/${entry.path}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch ${entry.path}: ${res.status}`);
    }
    const abc = await res.text();
    if (entry.source === 'freehymns' && !entry.allowPre1928 && !/Z:(?:Terms:\s*)?Public Domain/i.test(abc)) {
      throw new Error(`License check failed (not Public Domain) for ${entry.path}`);
    }
    const parsed = parseAbcHymn(abc, entry);
    result[entry.num] = parsed;
    console.log(
      `#${entry.num} (${parsed.originalKey}, ${parsed.timeSignature}, ${parsed.totalBeats}b, intro=${JSON.stringify(parsed.introRange)}): S=${parsed.voices.s.length}, A=${parsed.voices.a.length}, T=${parsed.voices.t.length}, B=${parsed.voices.b.length}`
    );
  }

  const outPath = path.resolve('src/data/hymnSatbData.js');
  const content = `// Open Hymnal Project & freehymns (Public Domain) 기반 4성부(SATB) 정밀 찬송가 악보 데이터 (${Object.keys(result).length}곡)\n// 각 음표 형식: [midiNote, startBeat(사분음표=1), durationBeats]\nexport const HYMN_SATB_SCORES = ${JSON.stringify(result)};\n`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`Saved ${Object.keys(result).length} SATB hymns -> ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

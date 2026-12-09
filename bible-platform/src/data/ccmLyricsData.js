// 벧엘교회 주보 찬양 / 예배 전 준비찬양 / 파송의 노래 CCM 가사 + PPTX 악보 이미지 데이터베이스
// 사용자 추가/수정 CCM 가사는 Firestore bulletins/ccmLibrary/items 에 저장되어 자동 병합됩니다.
import { CCM_SCORES } from './ccmScoresData.js';
import { CCM_EXTRACTED_LYRICS } from './ccmExtractedLyrics.js';

export { CCM_SCORES, CCM_EXTRACTED_LYRICS };
export const CCM_COLLECTION_PATH = ['bulletins', 'ccmLibrary', 'items'];

const BASE_CCM_LYRICS = [
  {
    id: 'pasong',
    title: '파송의 노래',
    aliases: ['너의 가는 길에', '너의 가는 길에 주의 평강 있으리', '파송찬양'],
    author: '고형원',
    lyrics: `너의 가는 길에 주의 평강 있으리
평강의 왕 함께 하시니
너의 걸음 걸음 주 인도하시니
주의 강한 손 널 이끄시리

너의 가는 길에 주의 축복 있으리
영광의 왕 함께 가시리
네가 밟는 모든 땅 주님 다스리니
너는 주의 길 예비케 되리

주님 나라 위하여 길 떠나는 나의 형제여
주께서 가라시니 너는 가라 주의 이름으로

거칠은 광야 위에 꽃은 피어나고
세상은 네 안에서 주님의 영광 보리라

강하고 담대하라
세상 이기신 주 늘 함께
너와 동행하시며 네게 새 힘 늘 주시리`,
  },
  {
    id: 'eunhye',
    title: '은혜',
    aliases: ['내가 누려왔던 모든 것들이', '당연한 것 아니라 은혜였소'],
    author: '손경민',
    lyrics: `내가 누려왔던 모든 것들이
내가 지나왔던 모든 시간이
내가 걸어왔던 모든 순간이
당연한 것 아니라 은혜였소

아침 해가 뜨고 저녁의 노을
봄의 꽃 향기와 가을의 열매
변하는 계절의 모든 순간이
당연한 것 아니라 은혜였소

모든 것이 은혜 은혜 은혜
한 없는 은혜
내 삶에 당연한 건 하나도 없었던 것을
모든 것이 은혜 은혜였소

내가 이 땅에 태어나 사는 것
어린 아이 시절과 지금까지
숨을 쉬며 살며 꿈을 꾸는 삶
당연한 것 아니라 은혜였소

내가 하나님의 자녀로 살며
오늘 찬양하고 예배하는 삶
복음을 전할 수 있는 축복이
당연한 것 아니라 은혜였소

모든 것이 은혜 은혜 은혜
한 없는 은혜
내 삶에 당연한 건 하나도 없었던 것을
모든 것이 은혜 은혜였소`,
  },
  {
    id: 'juye_sone',
    title: '주의 손에 나의 손을 포개고',
    aliases: ['주 보혈 날 정결케 하고', '주의 발에 나의 발을 포개어'],
    author: '유은성',
    lyrics: `주 보혈 날 정결케 하고
주 보혈 날 자유케 하니
주 앞에 나 예배하는 이 시간
나의 모든 것을 주께 드리네

주의 손 날 위해 찢기셨고
주의 발 날 위해 박히셨으니
이제는 내가 사는 것이 아니요
오직 주를 위해 사는 것이라

주의 손에 나의 손을 포개고
또 주의 발에 나의 발을 포개어
나 주와 함께 죽고 또 주와 함께 살리라
영원토록 주 위해 살리라 주 위해 살리라`,
  },
  {
    id: 'juga_ilhasine',
    title: '주가 일하시네',
    aliases: ['날이 저물어 갈 때', '여호와 이레 주가 일하시네'],
    author: '이혁진',
    lyrics: `날이 저물어 갈 때 빈들에서 걸을 때
그때가 하나님의 때
내 힘으로 안 될 때 빈손으로 걸을 때
내가 고백해 여호와 이레

주가 일하시네 주가 일하시네
주께 아끼지 않는 자에게
주가 일하시네 주가 일하시네
신뢰하며 걷는 자에게

우리 모인 이곳에 주님 함께 계시네
누리네 아버지 은혜
적은 떡과 물고기 내 모든 걸 드릴 때
모두 고백해 여호와 이레

주가 일하시네 주가 일하시네
주께 아끼지 않는 자에게
주가 일하시네 주가 일하시네
신뢰하며 걷는 자에게`,
  },
  {
    id: 'yeogie_moin',
    title: '여기에 모인 우리',
    aliases: ['여기에 모인 우리 주의 은총 받은 자여라', '이 믿음 더욱 굳세라'],
    author: '새찬송가 620장 / 김석균',
    lyrics: `1절
여기에 모인 우리 주의 은총 받은 자여라
주께서 이 자리에 함께 계심을 아노라
언제나 주님만을 찬양하며 따라가리니
시험을 당할 때도 함께 계심을 믿노라

2절
주님이 뜻하신 일 헤아리기 어렵더라도
언제나 주 뜻 안에 내가 있음을 아노라
사랑의 말씀들이 나를 더욱 새롭게 하니
때로는 넘어져도 최후 승리를 믿노라

3절
여기에 모인 우리 사랑 받는 주의 자녀라
주께서 뜻하신 바 우리 통해 펼치신다
고통과 슬픔 중에 더욱 주님 의지하오니
어려움 이겨내고 주님 더욱 찬양하라

후렴
이 믿음 더욱 굳세라 주가 지켜 주신다
어둔 밤에도 주의 밝은 빛 인도하여 주신다`,
  },
  {
    id: 'na_mueotgwado',
    title: '나 무엇과도 주님을',
    aliases: ['나 무엇과도 주님을 바꾸지 않으리', '하나님의 신실한 친구'],
    author: 'Heart and Soul',
    lyrics: `나 무엇과도 주님을 바꾸지 않으리
다른 어떤 은혜 구하지 않으리
오직 주님만이 내 삶에 도움이시니
주의 얼굴 보기 원합니다

주님 사랑해요 온 맘과 정성 다해
하나님의 신실한 친구 되기 원합니다`,
  },
  {
    id: 'on_mam_dahae',
    title: '온 맘 다해',
    aliases: ['주님과 함께 하는 이 고요한 시간', '온 맘 다해 사랑합니다'],
    author: '어노인팅',
    lyrics: `1절
주님과 함께 하는 이 고요한 시간
주님의 보좌 앞에 내 마음을 쏟네
모든 것 아시는 주님께 감출 것 없네
내 맘과 정성 다해 주 바라나이다

후렴
온 맘 다해 사랑합니다 온 맘 다해 주 알기 원하네
내 모든 삶 당신 것이니 주만 섬기리 온 맘 다해

2절
나 염려하잖아도 내 쓸 것 아시니
나 오직 주의 얼굴 구하게 하소서
다 이해할 수 없을 때라도 감사하며
날마다 순종하며 주 따르오리다`,
  },
  {
    id: 'gamsahameuro',
    title: '감사함으로',
    aliases: ['여호와를 즐거이 불러', '감사함으로 주를 높이며'],
    author: '마커스 워십',
    lyrics: `여호와를 즐거이 불러 기쁨으로 주께 나아가리
여호와 하나님 난 주의 백성 기르시는 양이라 (x2)

감사함으로 주를 높이며 그 문에 들어가서
찬송함으로 그 이름을 송축할지어다 (x2)

주의 선함과 인자하심이 영원하고
주의 성실하심이 대대에 미치리로다`,
  },
  {
    id: 'kkotdeuldo',
    title: '꽃들도',
    aliases: ['이곳에 생명 샘 솟아나', '꽃들도 구름도 바람도'],
    author: '마커스 워십',
    lyrics: `이곳에 생명 샘 솟아나 눈물 골짝 지나갈 때에
머잖아 열매 맺히고 웃음 소리 넘쳐나리라
이곳에 생명 샘 솟아나 눈물 골짝 지나갈 때에
머잖아 열매 맺히고 웃음 소리 넘쳐나리라

꽃들도 구름도 바람도 넓은 바다도 찬양하라 찬양하라 예수를
하늘을 울리며 노래해 나의 영혼아 은혜의 주 은혜의 주 은혜의 주

그 날에 하늘이 열리고 모든 이가 보게 되리라
마침내 꽃들이 피고 영광의 주가 오시리라
그 날에 하늘이 열리고 모든 이가 보게 되리라
마침내 꽃들이 피고 영광의 주가 오시리라

꽃들도 구름도 바람도 넓은 바다도 찬양하라 찬양하라 예수를
하늘을 울리며 노래해 나의 영혼아 은혜의 주 은혜의 주 은혜의 주`,
  },
  {
    id: 'gwangyareul',
    title: '광야를 지나며',
    aliases: ['왜 나를 깊은 어둠 속에 홀로 두시는지', '광야 광야에 서 있네'],
    author: '히즈윌 (HisWill)',
    lyrics: `왜 나를 깊은 어둠 속에 홀로 두시는지
어두운 밤은 왜 그리 길었는지
나를 고독하게, 나를 낮아지게
세상 어디도 기댈 곳이 없게 하셨네

광야, 광야에 서 있네
주님만 내 도움이 되시고
주님만 내 빛이 되시는
주님만 내 친구 되시는 광야
주님 손 놓고는 단 하루도 살 수 없는 곳
광야, 광야에 서 있네

주께서 나를 사용하시려
나를 더 정결케 하시려
나를 택하여 보내신 그곳 광야
성령이 내 영을 다시 태어나게 하는 곳
광야, 광야에 서 있네

내 자아가 산산이 깨지고
높아지려 했던 내 꿈도
주님 앞에 내려놓고
오직 주님 뜻만 이루어지기를
나를 통해 주님만 드러나시기를
광야를 지나며`,
  },
  {
    id: 'dangshineun_sarang',
    title: '당신은 사랑받기 위해 태어난 사람',
    aliases: ['당신은 사랑받기 위해', '사랑받기 위해 태어난 사람'],
    author: '이민섭',
    lyrics: `당신은 사랑받기 위해 태어난 사람
당신의 삶 속에서 그 사랑받고 있지요 (x2)

태초부터 시작된 하나님의 사랑은
우리의 만남을 통해 열매를 맺고
당신이 이 세상에 존재함으로 인해
우리에게 얼마나 큰 기쁨이 되는지

당신은 사랑받기 위해 태어난 사람
지금도 그 사랑받고 있지요 (x2)`,
  },
  {
    id: 'nae_ireum_asijyo',
    title: '내 이름 아시죠',
    aliases: ['나를 지으신 주님 내 안에 계셔', 'He Knows My Name'],
    author: 'Tommy Walker',
    lyrics: `나를 지으신 주님 내 안에 계셔
처음부터 내 삶은 그의 손에 있었죠

내 이름 아시죠 내 모든 생각도
내 흐르는 눈물 그가 닦아 주셨죠
그는 내 아버지 난 그의 소유
내가 어딜 가든지 날 떠나지 않죠

내 이름 아시죠 내 모든 생각도
아바라 부를 때 그가 들으시죠`,
  },
  {
    id: 'hananimeun_neoreul',
    title: '하나님은 너를 지키시는 자',
    aliases: ['너의 우편에 그늘 되시니', '너의 출입을 지키시리라'],
    author: '정성실',
    lyrics: `하나님은 너를 지키시는 자 너의 우편에 그늘 되시니
낮의 해와 밤의 달도 너를 해치 못하리
하나님은 너를 지키시는 자 너의 환란을 면케 하시니
그가 너를 지키시리라 너의 출입을 지키시리라

눈을 들어 산을 보아라 너의 도움 어디서 오나
천지 지으신 너를 만드신 여호와께로라

하나님은 너를 지키시는 자 너의 출입을 지키시리라
그가 너를 지키시리라 너의 출입을 지키시리라`,
  },
  {
    id: 'isigan_neoui_mamsoge',
    title: '이 시간 너의 맘속에',
    aliases: ['이 시간 너의 맘속에 하나님 사랑이', '하나님 사랑 가득하기를'],
    author: '김수지',
    lyrics: `이 시간 너의 맘속에 하나님 사랑이 가득하기를
진심으로 기도해 간절히 소망해 하나님 사랑 가득하기를

하나님은 너를 사랑해 얼마나 너를 사랑하시는지
너를 위해 저 별을 만들고 세상을 만들고 아들을 보냈네

오래전부터 널 위해 준비된 하나님의 크신 사랑
너의 가는 길 주의 사랑 가득하기를 축복해`,
  },
  {
    id: 'seongnyeongi_osyeotne',
    title: '성령이 오셨네',
    aliases: ['허무한 시절 지날 때', '진리의 영이신 성령이 오셨네'],
    author: '김도현',
    lyrics: `허무한 시절 지날 때 깊은 한숨 내쉴 때
그런 풍경 보시며 탄식하는 분 있네
고아같이 너희를 버려두지 않으리
내가 너희와 영원히 함께 하리라

억눌린 자 갇힌 자 자유함이 없는 자
피난처가 되시는 성령님이 계시네
주의 영이 계신 곳에 참 자유가 있다네
진리의 영이신 성령이 오셨네

성령이 오셨네 성령이 오셨네 내 주의 보내신 성령이 오셨네
우리 인생 가운데 친히 찾아오셔서 그 나라 꿈꾸게 하시네`,
  },
  {
    id: 'junim_dasi_osil',
    title: '주님 다시 오실 때까지',
    aliases: ['나는 이 길을 가리라', '좁은 문 좁은 길 나의 십자가 지고'],
    author: '고형원',
    lyrics: `주님 다시 오실 때까지 나는 이 길을 가리라
좁은 문 좁은 길 나의 십자가 지고
나의 가는 이 길 끝에서 나는 주님을 보리라
영광의 내 주님 나를 맞아 주시리

주님 다시 오실 때까지 나는 일어나 달려가리라
주의 영광 온 땅 덮을 때 나는 일어나 노래하리

내 사모하는 주님 온 세상 구주시라
내 사모하는 주님 영광의 왕이시라`,
  },
  {
    id: 'yagobui_chukbok',
    title: '야곱의 축복',
    aliases: ['너는 담장 너머로 뻗은 나무', '너는 하나님의 사람'],
    author: '김인식',
    lyrics: `너는 담장 너머로 뻗은 나무 가지에 푸른 열매처럼
하나님의 귀한 축복이 삶에 가득히 넘쳐날 거야
너는 어떤 시련이 와도 능히 이겨낼 강한 팔이 있어
전능하신 하나님께서 너와 언제나 함께하시니

너는 하나님의 사람 아름다운 하나님의 사람
나는 널 위해 기도하며 네 길을 축복할 거야
너는 하나님의 선물 사랑스런 하나님의 열매
주의 품에 꽃피운 나무가 되어줘`,
  },
  {
    id: 'naui_banseokisin',
    title: '나의 반석이신 하나님',
    aliases: ['행하신 모든 것 완전하시니', '신실하신 하나님 실수가 없으신'],
    author: '이천',
    lyrics: `나의 반석이신 하나님 행하신 모든 것 완전하시니
나의 생명 되신 하나님 내게 행하신 일 찬양합니다
신실하신 하나님 실수가 없으신 좋으신 나의 주
신실하신 하나님 실수가 없으신 좋으신 나의 주`,
  },
  {
    id: 'modeun_sanghwang',
    title: '모든 상황 속에서',
    aliases: ['내 영혼이 확정되고 확정되었사오니', '믿음의 눈 들어 주를 바라봅니다'],
    author: '김영민',
    lyrics: `모든 상황 속에서 주를 찬양할지라
주는 너의 큰 상급 큰 도움이시라
주의 얼굴 구할 때 주의 영을 부으사
크신 사랑 안에서 주를 보게 하소서

내 영혼이 확정되고 확정되었사오니
믿음의 눈 들어 주를 바라봅니다
내 영혼이 확정되고 확정되었사오니
믿음의 눈 들어 주를 바라봅니다`,
  },
  {
    id: 'juye_eunhyera',
    title: '주의 은혜라',
    aliases: ['내가 지금까지 지내온 것은 주의 은혜라'],
    author: '최덕신',
    lyrics: `내가 지금까지 지내온 것은
주의 은혜라 주의 은혜라
지금까지 지내온 것은
주의 은혜라 주의 은혜라`,
  },
];

// 악보(.webp)에서 추출된 382곡 전체 가사·작곡가 풀과 기존 주보 찬양 가사 통합
export const CCM_LYRICS = (() => {
  const scoreEntries = CCM_SCORES.map((s) => {
    const ext = CCM_EXTRACTED_LYRICS[s.code];
    const baseMatch = BASE_CCM_LYRICS.find(
      (b) => normalizeCcmKey(b.title) === normalizeCcmKey(s.title) && b.id !== 'juye_eunhyera'
    );
    const aliases = [
      ...(baseMatch?.aliases || []),
      ext?.sheetTitle,
      ext?.firstLine,
    ].filter((a, idx, arr) => a && arr.indexOf(a) === idx);
    return {
      id: `score-${s.code}`,
      code: s.code,
      title: s.title,
      aliases,
      author: ext?.author || baseMatch?.author || '',
      lyrics: ext?.lyrics || baseMatch?.lyrics || '',
    };
  });

  // 기존 주보 전용 곡(예: 야곱의 축복, 주의 은혜라(최덕신) 등) 중 코드 매핑 외 항목 유지
  const extras = BASE_CCM_LYRICS.filter(
    (b) => !scoreEntries.some((e) => normalizeCcmKey(e.title) === normalizeCcmKey(b.title)) || b.id === 'juye_eunhyera'
  );
  return [...scoreEntries, ...extras];
})();

export function normalizeCcmKey(text) {
  return String(text || '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/^\s*\d+\s*[.)]\s*/, '')
    .replace(/[《》〈〉"'「」『』.,·!?~\-_/]/g, ' ')
    .replace(/\s+/g, '')
    .toLowerCase()
    .trim();
}

export function cleanCcmTitle(text) {
  return String(text || '')
    .replace(/^\s*(?:\d+\s*[.)]|[-•※])\s*/, '')
    .replace(/\s*\([^)]*(?:찬양팀|성가대|다같이|인도|특송|ccm|CCM)[^)]*\)\s*/gi, '')
    .replace(/^["'《〈「『]|["'》〉」』]$/g, '')
    .trim();
}

export function splitCcmTitles(contentStr) {
  const raw = String(contentStr || '').trim();
  if (!raw) return [];
  const parts = raw
    .split(/\s*(?:\n|,|\/|;|·(?=\s)|&)\s*/)
    .map(cleanCcmTitle)
    .filter(Boolean);
  const unique = [];
  parts.forEach((p) => {
    if (!unique.some((u) => normalizeCcmKey(u) === normalizeCcmKey(p))) {
      unique.push(p);
    }
  });
  return unique;
}

function findBestInPool(queryKey, rawCode, pool = []) {
  if (!queryKey && !rawCode) return null;

  // 0. 악보 번호 코드 직접 일치 (예: "5-4", "88-4", "41")
  if (rawCode) {
    const byCode = pool.find((s) => s.code && s.code.toLowerCase() === rawCode.toLowerCase());
    if (byCode) return byCode;
  }

  if (!queryKey) return null;

  // 1. 제목/별칭 완전 일치 우선
  for (const song of pool) {
    const titleKey = normalizeCcmKey(song.title);
    if (titleKey && titleKey === queryKey) return song;
    if (Array.isArray(song.aliases)) {
      for (const alias of song.aliases) {
        if (normalizeCcmKey(alias) === queryKey) return song;
      }
    }
  }

  // 2. 부분 일치 (3자 이상이고 충분히 겹치는 경우에만 허용해 오매칭 방지)
  if (queryKey.length < 3) return null;
  let best = null;
  let bestScore = 0;
  for (const song of pool) {
    const keys = [song.title, ...(song.aliases || [])]
      .map(normalizeCcmKey)
      .filter((k) => k.length >= 3);
    for (const k of keys) {
      if (queryKey.includes(k) || k.includes(queryKey)) {
        const minLen = Math.min(k.length, queryKey.length);
        const maxLen = Math.max(k.length, queryKey.length);
        if (minLen / maxLen >= 0.55 && minLen > bestScore) {
          bestScore = minLen;
          best = song;
        }
      }
    }
  }
  return best;
}

export function findCcmMatch(titleOrRaw, customList = []) {
  const cleaned = cleanCcmTitle(titleOrRaw);
  const codeMatch = String(titleOrRaw || '').trim().match(/^(\d+(?:-\d+)?)(?:\s+.*)?$/);
  const rawCode = codeMatch && CCM_SCORES.some((s) => s.code === codeMatch[1]) ? codeMatch[1] : '';
  const queryKey = normalizeCcmKey(rawCode ? cleaned.replace(new RegExp(`^${rawCode}\\s*`), '') : cleaned);

  const lyricsPool = [...(customList || []), ...CCM_LYRICS];
  let lyricsMatch = findBestInPool(queryKey, rawCode, lyricsPool);
  const scoreMatch = findBestInPool(queryKey, rawCode, CCM_SCORES);
  if (!lyricsMatch && scoreMatch) {
    lyricsMatch = findBestInPool(normalizeCcmKey(scoreMatch.title), scoreMatch.code, lyricsPool);
  }

  if (!lyricsMatch && !scoreMatch) return null;

  return {
    id: lyricsMatch?.id || (scoreMatch ? `score-${scoreMatch.code}` : ''),
    title: lyricsMatch?.title || scoreMatch?.title || cleaned,
    author: lyricsMatch?.author || '',
    lyrics: lyricsMatch?.lyrics || '',
    scoreCode: scoreMatch?.code || '',
    scoreImage: scoreMatch?.scoreImage || '',
  };
}

export function getAllCcmSuggestionTitles(customList = []) {
  const seen = new Set();
  const titles = [];
  for (const item of [...(customList || []), ...CCM_LYRICS, ...CCM_SCORES]) {
    const t = String(item?.title || '').trim();
    const k = normalizeCcmKey(t);
    if (t && k && !seen.has(k)) {
      seen.add(k);
      titles.push(t);
    }
  }
  return titles;
}

export function filterAndSortGospelSongs(songs = [], rawQuery = '') {
  const trimmed = String(rawQuery || '').trim();
  if (!trimmed) return songs;

  // 장 번호 / 곡 코드 검색 정규화 (예: "37", "37-1", "37.1", "37장", "37장 1")
  const codeQuery = trimmed
    .replace(/장/g, '-')
    .replace(/[.\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  const isCodeSearch = /^\d+(?:-\d+)?$/.test(codeQuery);
  const normQuery = normalizeCcmKey(trimmed);

  const scored = [];
  for (const song of songs) {
    const code = String(song.code || '');
    const chapter = code.split('-')[0] || '';
    const normTitle = normalizeCcmKey(song.title);
    const normLyrics = normalizeCcmKey(song.lyrics || '');
    let rank = 0;

    if (isCodeSearch) {
      if (code === codeQuery) rank = 1000;
      else if (!codeQuery.includes('-') && chapter === codeQuery) rank = 900;
      else if (code.startsWith(codeQuery)) rank = 700;
      else if (chapter.startsWith(codeQuery)) rank = 500;
      else if (normTitle.includes(normQuery)) rank = 300;
    } else {
      if (normTitle === normQuery) rank = 1000;
      else if (normTitle.startsWith(normQuery)) rank = 850;
      else if (normTitle.includes(normQuery)) rank = 700;
      else if (code.toLowerCase().includes(trimmed.toLowerCase())) rank = 600;
      else if (normLyrics && normLyrics.includes(normQuery)) rank = 400;
    }

    if (rank > 0) {
      scored.push({ song, rank });
    }
  }

  scored.sort((a, b) => b.rank - a.rank);
  return scored.map((entry) => entry.song);
}

export function resolveCcmSongs(input, customList = []) {
  const items = Array.isArray(input)
    ? input
    : splitCcmTitles(input).map((t) => ({ title: t, lyrics: '' }));

  return items
    .map((entry, idx) => {
      const rawTitle = typeof entry === 'string' ? entry : entry?.title;
      const cleanedTitle = cleanCcmTitle(rawTitle);
      if (!cleanedTitle) return null;
      const matched = findCcmMatch(cleanedTitle, customList);
      const customLyrics = typeof entry === 'object' ? String(entry?.lyrics || '').trim() : '';
      const resolvedLyrics = customLyrics || matched?.lyrics || '';
      const resolvedScore = (typeof entry === 'object' && entry?.scoreImage) ? entry.scoreImage : (matched?.scoreImage || '');
      return {
        id: matched?.id || `ccm-${idx}-${normalizeCcmKey(cleanedTitle)}`,
        title: matched?.title || cleanedTitle,
        displayTitle: cleanedTitle,
        author: matched?.author || (typeof entry === 'object' ? entry?.author : '') || '',
        lyrics: resolvedLyrics,
        scoreCode: matched?.scoreCode || '',
        scoreImage: resolvedScore,
        hasLyrics: Boolean(resolvedLyrics),
        hasScore: Boolean(resolvedScore),
        isMatched: Boolean(resolvedLyrics || resolvedScore),
      };
    })
    .filter(Boolean);
}

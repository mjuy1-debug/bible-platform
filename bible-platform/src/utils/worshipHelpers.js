import { resolveCcmSongs } from '../data/ccmLyricsData.js';

/**
 * 찬송가 가사 표시 리스트 구성 (절, 후렴, chorusByVerse, startsWithChorus, 도입부, 아멘 정리)
 * Hymns.jsx와 LivePlayerTabs.jsx에서 공용으로 사용
 */
export function getHymnDisplayList(hymn) {
  if (!hymn || !hymn.lyrics) return [];
  const list = [];
  const baseChorus = hymn.chorus ? hymn.chorus.trim() : null;

  // 420장 등 후렴으로 시작하는 찬송가
  if (hymn.startsWithChorus && baseChorus) {
    list.push({ type: 'chorus', text: baseChorus.replace(/\s*아멘\.?$/, '').trim() });
  }

  hymn.lyrics.forEach((verse, idx) => {
    const verseMatch = verse.match(/^\s*(\d+)\.\s*/);
    const isLast = idx === hymn.lyrics.length - 1;

    if (!verseMatch && hymn.lyrics.length > 1) {
      // 160장 등 번호 없는 도입 구절
      list.push({ type: 'intro', text: verse });
      return;
    }

    list.push({ type: 'verse', text: verse });

    const verseNum = verseMatch ? verseMatch[1] : String(idx + 1);
    const rawChorus = (hymn.chorusByVerse && hymn.chorusByVerse[verseNum])
      ? hymn.chorusByVerse[verseNum].trim()
      : baseChorus;

    if (rawChorus) {
      // 마지막 절이 아닐 때는 후렴 끝의 '아멘'을 반복 표기하지 않음
      const formattedChorus = isLast ? rawChorus : rawChorus.replace(/\s*아멘\.?$/, '').trim();
      list.push({ type: 'chorus', text: formattedChorus });
    }
  });

  return list;
}

/**
 * 주보 예배 순서 한 행을 분석해 찬송가/CCM/교독문/신앙고백/성경 본문 대상을 반환
 */
export function matchWorshipOrderTarget(item, { hymns = [], readings = [], creeds = [], books = [], ccmList = [] }) {
  const typeStr = String(item?.type || '').trim();
  const contentStr = String(item?.content || '').trim();
  const combined = `${typeStr} ${contentStr}`;

  // 1. 교독문 (성경 말씀으로 잘못 빠지지 않도록 최우선 분기 · 구 통일찬송가 체계 우선)
  if (typeStr.includes('교독') || contentStr.includes('교독문')) {
    const numMatch =
      contentStr.match(/(?:교독문?|제)\s*(\d+)\s*(?:번|문)?/) ||
      contentStr.match(/^\s*(\d+)(?!\.\s*1절)\s*(?:번|문|\.|[-\s]|$)/) ||
      contentStr.match(/(\d+)\s*(?:번|문)/);
    const requestedNum = numMatch ? Number(numMatch[1]) : null;
    const byNum = requestedNum ? readings.find(r => Number(r.num) === requestedNum) : null;

    const norm = (s) => String(s || '').replace(/[\s()[\].,·:;-]/g, '').toLowerCase();
    const normContent = norm(contentStr);

    const byScriptureOrTitle = readings.find(r => {
      const normSc = norm(r.scripture);
      const normTitle = norm(r.title);
      return (normSc && normContent.includes(normSc)) ||
        (normTitle && normContent.includes(normTitle));
    }) || readings.find(r => {
      // '시편 100편' vs '마태 16장' 처럼 책+장 포함 매칭
      const book = [...books].sort((a, b) => b.name.length - a.name.length).find(b => contentStr.includes(b.name));
      if (!book) return false;
      const ch = contentStr.split(book.name)[1]?.match(/(\d+)/)?.[1];
      if (!ch) return false;
      return norm(r.scripture).includes(norm(`${book.name}${ch}`));
    }) || null;

    const reading = byNum || byScriptureOrTitle || null;

    if (reading) {
      return {
        kind: 'reading',
        reading,
        label: `📖 교독문 ${reading.num}번`,
        color: '#d8b4fe',
        bg: 'rgba(168, 85, 247, 0.18)',
        border: 'rgba(168, 85, 247, 0.45)',
      };
    }

    // 교독문 목록에 없는 경우에도 절대 성경 말씀(kind: 'bible')으로 떨어지지 않고 교독문 안내로 반환
    return {
      kind: 'reading',
      isFallback: true,
      reading: {
        num: requestedNum || '',
        title: contentStr || '성시교독',
        scripture: contentStr || '교독문',
        parts: [],
        isFallback: true,
      },
      label: requestedNum ? `📖 교독문 ${requestedNum}번` : '📖 교독문 보기',
      color: '#d8b4fe',
      bg: 'rgba(168, 85, 247, 0.18)',
      border: 'rgba(168, 85, 247, 0.45)',
    };
  }

  // 2. 찬송가 / 송영 / 헌금(봉헌) 찬송 (1~645장 번호가 있는 경우 우선; CCM/준비찬양 행 제외)
  const isPrepOrCcmRow = /준비찬양|CCM|복음성가/i.test(typeStr) || /\bCCM\b|복음성가/i.test(contentStr);
  const isHymnOrOfferingRow = /찬송|송영|창송|헌금|봉헌/.test(typeStr) && !/기도/.test(typeStr);
  if (!isPrepOrCcmRow && isHymnOrOfferingRow && contentStr) {
    const cleanedHymnContent = contentStr.replace(/\d+\s*(?:부|일|월|년|시|분|명|원|층|호)/g, '');
    const explicitJang = cleanedHymnContent.match(/(\d+)\s*장/);
    const allNums = cleanedHymnContent.match(/\d+/g);
    const nums = explicitJang
      ? [explicitJang[1], ...(allNums || []).filter(n => n !== explicitJang[1])]
      : (!/^\s*\d+\s*\.\s*[^\d]/.test(cleanedHymnContent) ? allNums : null);
    if (nums && nums.length > 0) {
      const hymnNum = parseInt(nums[0], 10);
      const altNum = nums[1] ? parseInt(nums[1], 10) : null;
      if (hymnNum >= 1 && hymnNum <= 645) {
        const hymn =
          hymns.find(h => h.num === hymnNum) ||
          (altNum ? hymns.find(h => h.newNum === altNum || h.num === altNum) : null) ||
          hymns.find(h => h.newNum === hymnNum) ||
          null;
        return {
          kind: 'hymn',
          hymnNum,
          altNum,
          hymn,
          label: `🎵 ${hymnNum}장 보기`,
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.16)',
          border: 'rgba(245, 158, 11, 0.42)',
        };
      }
    }
  }

  // 3. CCM / 파송의 노래 / 준비찬양 / 찬양 / 결단찬양 / 봉헌송 / 특송
  const isPraiseRow = /찬양|찬송|송영|특송|봉헌|헌금송|결단|파송|경배|준비/.test(typeStr) || combined.includes('파송의 노래');
  if (isPraiseRow && contentStr) {
    const songs = resolveCcmSongs(contentStr, ccmList);
    const choirOnlyRe = /^(?:성가대|찬양대|찬양팀|중창단|합창단|솔리스트|특송|임마누엘|호산나|시온|할렐루야|갈릴리|샤론|글로리아|여호수아|청년부|학생부|유초등부|유치부|여선교회|남선교회|다같이)\s*(?:찬양대|성가대|찬양팀|중창단|합창단)?$/;
    const hasMatched = songs.some(s => s.isMatched);
    const hasLyrics = songs.some(s => s.hasLyrics);
    const hasScore = songs.some(s => s.hasScore);
    const hasSongTitleCandidate = songs.some(s => !choirOnlyRe.test(s.displayTitle));
    const explicitlySongType = /준비찬양|파송|결단|복음성가|CCM/i.test(typeStr) || combined.includes('파송');

    if (songs.length > 0 && (hasMatched || explicitlySongType || hasSongTitleCandidate)) {
      let label = songs.length > 1 ? `🎤 찬양 (${songs.length}곡)` : '🎤 가사 보기';
      if (hasLyrics && hasScore) {
        label = songs.length > 1 ? `🎼 악보·가사 (${songs.length}곡)` : '🎼 악보 · 가사';
      } else if (hasScore) {
        label = songs.length > 1 ? `🎼 악보 (${songs.length}곡)` : '🎼 악보 보기';
      } else if (hasLyrics) {
        label = songs.length > 1 ? `🎤 가사 (${songs.length}곡)` : '🎤 가사 보기';
      }
      return {
        kind: 'ccm',
        songs,
        primarySong: songs[0],
        hasLyrics,
        hasScore,
        title: typeStr.replace(/^※\s*/, '') || '찬양 가사 · 악보',
        label,
        color: '#f9a8d4',
        bg: 'rgba(236, 72, 153, 0.16)',
        border: 'rgba(236, 72, 153, 0.42)',
      };
    }
  }

  // 4. 신앙고백 / 주기도문 / 십계명
  const creedMatch =
    (combined.includes('사도신경') || combined.includes('신앙고백') || combined.includes('신앙 고백'))
      ? creeds.find(c => c.id === 'apostles_creed')
      : combined.includes('주기도문')
        ? creeds.find(c => c.id === 'lords_prayer')
        : combined.includes('십계명')
          ? creeds.find(c => c.id === 'ten_commandments')
          : null;

  if (creedMatch) {
    return {
      kind: 'creed',
      creed: creedMatch,
      label: `🙏 ${creedMatch.title}`,
      color: '#e9d5ff',
      bg: 'rgba(147, 51, 234, 0.18)',
      border: 'rgba(147, 51, 234, 0.45)',
    };
  }

  // 5. 성경 봉독 / 말씀 본문 (장 및 절/범위/복수 절까지 정교하게 추출)
  if ((/성경|봉독|말씀/.test(typeStr) || /[가-힣]+\s*\d+\s*[:장편]/.test(contentStr)) && contentStr) {
    const candidates = [...books].sort((a, b) => b.name.length - a.name.length);
    let matchedBook = candidates.find(b => contentStr.includes(b.name));
    if (!matchedBook) {
      const shortCandidates = [...books].sort((a, b) => (b.shortName || '').length - (a.shortName || '').length);
      matchedBook = shortCandidates.find(b => {
        if (!b.shortName) return false;
        const re = new RegExp(`(?:^|\\s|\\()${b.shortName}\\s*\\d+`);
        return re.test(contentStr);
      });
    }
    if (matchedBook) {
      const bookToken = contentStr.includes(matchedBook.name) ? matchedBook.name : matchedBook.shortName;
      const afterBook = contentStr.split(bookToken)[1] || contentStr;
      const refHeader = afterBook.match(/(\d+)\s*(?:([:장편])\s*(.+))?/);
      const rawCh = refHeader ? parseInt(refHeader[1], 10) : 1;
      const chapter = Math.min(Math.max(1, rawCh), matchedBook.chapters);

      let targetVerses = null;
      let startVerse = null;
      let endVerse = null;
      let verseBadge = '장';

      if (refHeader && refHeader[3]) {
        // 괄호/부연설명 및 다른 장(:) 표기 이전의 절 문자열만 추출
        let verseSpec = refHeader[3].split(/[()]/)[0].trim();
        verseSpec = verseSpec.replace(/[-~]\s*\d+\s*[:장편].*$/, '').trim();
        // 숫자와 구분자만 남기기 (예: "16절~21절, 25절" -> ["16-21", "25"])
        const rangeMatches = [...verseSpec.matchAll(/(\d+)\s*(?:절)?(?:\s*[-~]\s*(\d+)\s*(?:절)?)?/g)];
        // 한글 안내문구 숫자가 아닌 절 패턴인지 확인 (쉼표/물결/하이픈/절 구분)
        const collected = [];
        for (const rm of rangeMatches) {
          const s = parseInt(rm[1], 10);
          const e = rm[2] ? parseInt(rm[2], 10) : s;
          if (!isNaN(s) && s >= 1 && s <= 176) {
            const limitEnd = Math.min(Math.max(s, e), 176);
            for (let v = s; v <= limitEnd; v++) {
              if (!collected.includes(v)) collected.push(v);
            }
          }
          // 다음 토큰에 쉼표(,)가 없으면 절 표현 종료 (뒤에 오는 일반 문장 숫자 무시)
          const tail = verseSpec.slice(rm.index + rm[0].length).trim();
          if (!tail.startsWith(',')) break;
        }
        if (collected.length > 0) {
          targetVerses = collected;
          startVerse = collected[0];
          endVerse = collected[collected.length - 1];
          verseBadge = collected.length === 1
            ? `:${startVerse}`
            : (endVerse - startVerse + 1 === collected.length)
              ? `:${startVerse}-${endVerse}`
              : `:${collected.join(',')}`;
        }
      }

      return {
        kind: 'bible',
        book: matchedBook,
        chapter,
        startVerse,
        endVerse,
        targetVerses,
        label: `📖 ${matchedBook.shortName || matchedBook.name} ${chapter}${verseBadge}`,
        color: '#93c5fd',
        bg: 'rgba(59, 130, 246, 0.18)',
        border: 'rgba(59, 130, 246, 0.45)',
      };
    }
  }

  return null;
}

/**
 * 유튜브 URL에서 videoId 및 임베드 URL 추출
 */
export function toYouTubeEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/live\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const re of patterns) {
    const m = trimmed.match(re);
    if (m && m[1]) {
      return {
        videoId: m[1],
        embedId: `sermon-${m[1]}`,
        embedUrl: `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1`,
      };
    }
  }
  return null;
}

/**
 * 현재 읽고 있는 성경(책/장/선택 절)과 관련된 설교 목록 우선순위 매칭
 */
export function findRelatedSermons(sermonsList = [], book, chapter, selectedVerseNums = [], books = []) {
  if (!book || !Array.isArray(sermonsList)) return [];
  const selectedSet = new Set((selectedVerseNums || []).map(Number));
  const candidates = [];

  for (const sermon of sermonsList) {
    const scriptureText = String(sermon?.scripture || '').trim();
    if (!scriptureText) continue;

    // 쉼표나 슬래시로 여러 본문이 적힌 경우 각각 파싱 시도
    const parts = scriptureText.split(/[,/]+/).map(s => s.trim()).filter(Boolean);
    const parsedTargets = [];
    const wholeTarget = matchWorshipOrderTarget({ type: '성경 봉독', content: scriptureText }, { books });
    if (wholeTarget?.kind === 'bible') parsedTargets.push(wholeTarget);
    parts.forEach(p => {
      const t = matchWorshipOrderTarget({ type: '성경 봉독', content: p }, { books });
      if (t?.kind === 'bible') parsedTargets.push(t);
    });

    const bookMatchedTargets = parsedTargets.filter(t => t.book?.id === book.id);
    if (bookMatchedTargets.length === 0) continue;

    const rawVideoUrl = sermon.videoUrl || (sermon.externalLink && /youtu/.test(sermon.externalLink) ? sermon.externalLink : '');
    const videoInfo = toYouTubeEmbedUrl(rawVideoUrl);

    const sameChapterTargets = bookMatchedTargets.filter(t => Number(t.chapter) === Number(chapter));
    let score = 0;
    let matchBadge = '';

    if (sameChapterTargets.length > 0) {
      const overlapsSelected = selectedSet.size > 0 && sameChapterTargets.some(t => {
        if (Array.isArray(t.targetVerses) && t.targetVerses.length > 0) {
          return t.targetVerses.some(v => selectedSet.has(Number(v)));
        }
        return true;
      });

      if (overlapsSelected && videoInfo) {
        score = 5;
        matchBadge = '선택 구절 설교 영상';
      } else if (overlapsSelected) {
        score = 4;
        matchBadge = '선택 구절 설교';
      } else if (videoInfo) {
        score = 3;
        matchBadge = `${chapter}장 설교 영상`;
      } else {
        score = 2;
        matchBadge = `${chapter}장 설교`;
      }
    } else if (videoInfo) {
      score = 1;
      matchBadge = `${book.name} 관련 설교`;
    }

    if (score > 0) {
      candidates.push({
        sermon,
        score,
        matchBadge,
        videoInfo,
      });
    }
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return String(b.sermon?.date || '').localeCompare(String(a.sermon?.date || ''));
  });

  return candidates.slice(0, 8);
}

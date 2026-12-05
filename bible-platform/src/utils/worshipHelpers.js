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
 * 주보 예배 순서 한 행을 분석해 찬송가/교독문/신앙고백/성경 본문 대상을 반환
 */
export function matchWorshipOrderTarget(item, { hymns = [], readings = [], creeds = [], books = [] }) {
  const typeStr = String(item?.type || '').trim();
  const contentStr = String(item?.content || '').trim();
  const combined = `${typeStr} ${contentStr}`;

  // 1. 찬송가 / 송영
  if (/찬송|송영|창송/.test(typeStr) && contentStr) {
    const nums = contentStr.match(/\d+/g);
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

  // 2. 교독문
  if (typeStr.includes('교독')) {
    const numMatch = contentStr.match(/(\d+)/);
    const reading =
      (numMatch && readings.find(r => Number(r.num) === Number(numMatch[1]))) ||
      readings.find(r =>
        contentStr.replace(/\s+/g, '').includes(r.scripture.replace(/\s+/g, '')) ||
        contentStr.replace(/\s+/g, '').includes(r.title.replace(/\s+/g, ''))
      ) ||
      null;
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
  }

  // 3. 신앙고백 / 주기도문 / 십계명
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

  // 4. 성경 봉독 / 말씀 본문 (장 및 선택적 절 범위까지 추출)
  if ((/성경|봉독|말씀/.test(typeStr) || /[가-힣]+\s*\d+\s*[:장]/.test(contentStr)) && contentStr) {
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
      const afterBook = contentStr.split(matchedBook.name)[1] || contentStr.split(matchedBook.shortName)[1] || contentStr;
      const refMatch = afterBook.match(/(\d+)\s*(?:[:장]\s*(\d+)(?:\s*[-~]\s*(\d+))?)?/);
      const rawCh = refMatch ? parseInt(refMatch[1], 10) : 1;
      const chapter = Math.min(Math.max(1, rawCh), matchedBook.chapters);
      const startVerse = refMatch && refMatch[2] ? parseInt(refMatch[2], 10) : null;
      const endVerse = refMatch && refMatch[3] ? parseInt(refMatch[3], 10) : startVerse;
      const verseBadge = startVerse
        ? (endVerse && endVerse > startVerse ? `:${startVerse}-${endVerse}` : `:${startVerse}`)
        : '장';

      return {
        kind: 'bible',
        book: matchedBook,
        chapter,
        startVerse,
        endVerse,
        label: `📖 ${matchedBook.shortName || matchedBook.name} ${chapter}${verseBadge}`,
        color: '#93c5fd',
        bg: 'rgba(59, 130, 246, 0.18)',
        border: 'rgba(59, 130, 246, 0.45)',
      };
    }
  }

  return null;
}

const NEGATIVE_Q_RE = /(아닌|틀린|해당하지|거리가\s*먼|포함되지|지목하지\s*않|않은\s*것은|않는\s*것은|않은\s*사람|않는\s*자는|제외|잘못)/;

const BUILDER_CONTEXT_RE = /(집을\s*지은|반석|모래|모레|지혜로운\s*사람|미련한\s*사람|어리석은\s*사람|듣고\s*행하는|듣고도\s*행하지)/;

const cleanText = (s) =>
  String(s || '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^\w가-힣\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const compactText = (s) =>
  String(s || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+/g, '');

const fixMoreTypo = (text, hasBuilderContext) => {
  const s = String(text || '');
  if (!hasBuilderContext || !s.includes('모레')) return s;
  return s.replace(/모레(?!셋|\s*상수리)/g, '모래');
};

const isBuilderContext = (q) => {
  const blob = [q?.question, ...(q?.options || []), q?.hintText, q?.explanation].join(' ');
  return BUILDER_CONTEXT_RE.test(blob);
};

/**
 * Normalize and auto-correct high-confidence errors in a single quiz question.
 * Returns a sanitized copy with optional `autoFixedReasons` array when modified.
 */
export function sanitizeQuizQuestion(rawQ) {
  if (!rawQ || typeof rawQ !== 'object') return rawQ;

  const builderCtx = isBuilderContext(rawQ);
  const autoFixedReasons = [];

  const rawQuestion = String(rawQ.question || '');
  const question = fixMoreTypo(rawQuestion, builderCtx);
  if (question !== rawQuestion) {
    autoFixedReasons.push('질문 오탈자(모레→모래) 보정');
  }

  const rawOptions = Array.isArray(rawQ.options) ? rawQ.options : [];
  const options = rawOptions.map((opt) => {
    const fixed = fixMoreTypo(String(opt || '').trim(), builderCtx);
    if (fixed !== String(opt || '').trim()) {
      autoFixedReasons.push('보기 오탈자(모레→모래) 보정');
    }
    return fixed;
  });

  const hintText = fixMoreTypo(rawQ.hintText || '', builderCtx);
  const explanation = fixMoreTypo(rawQ.explanation || '', builderCtx);

  // 1. Normalize correct index (handle string numbers or out-of-range indices)
  let correct = typeof rawQ.correct === 'number' ? rawQ.correct : parseInt(String(rawQ.correct ?? '0'), 10);
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) {
    correct = 0;
    if (options.length > 0) {
      autoFixedReasons.push('정답 인덱스 범위 보정');
    }
  }

  // 2. Matthew 7:24-27 / Luke 6:47-49 wise vs. foolish builder consistency check
  if (builderCtx && options.length >= 2) {
    const rockIdx = options.findIndex((o) => o.includes('반석') && !o.includes('모래'));
    const sandIdx = options.findIndex((o) => o.includes('모래') && !o.includes('반석'));

    if (rockIdx !== -1 && sandIdx !== -1) {
      const asksWise =
        /(지혜로운\s*사람|듣고\s*행하는\s*자|행하는\s*자는|무너지지\s*않|견고한)/.test(question) &&
        !/(행하지\s*않|미련한|어리석은|무너져|무너짐)/.test(question);
      const asksFoolish =
        /(미련한\s*사람|어리석은\s*사람|행하지\s*않|무너져|무너짐)/.test(question) &&
        !/(지혜로운|무너지지\s*않)/.test(question);

      if (asksWise && correct === sandIdx) {
        correct = rockIdx;
        autoFixedReasons.push('마태복음 7:24 지혜로운 건축자 정답을 반석으로 교정');
      } else if (asksFoolish && correct === rockIdx) {
        correct = sandIdx;
        autoFixedReasons.push('마태복음 7:26 미련한 건축자 정답을 모래로 교정');
      }
    }
  }

  // 3. Guard for non-negative questions where hintText unambiguously confirms one option
  //    and explanation does NOT mention the currently selected option.
  if (!NEGATIVE_Q_RE.test(question) && options.length >= 2 && hintText) {
    const cHint = compactText(hintText);
    const cExp = compactText(explanation);
    const cQ = compactText(question);
    const curCompact = compactText(options[correct]);

    const curInRef =
      curCompact.length >= 2 && (cHint.includes(curCompact) || cExp.includes(curCompact));

    if (!curInRef) {
      const matchingIndices = options
        .map((opt, idx) => {
          if (idx === correct) return -1;
          const co = compactText(opt);
          if (co.length < 2 || cQ.includes(co)) return -1;
          if (!cHint.includes(co)) return -1;
          // Exclude negated phrasing right after the option in hintText (e.g. "바리새인이 아니고")
          const escaped = co.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const negatedRe = new RegExp(`${escaped}[이가을를은는도만]?\\s*아니`);
          if (negatedRe.test(hintText.replace(/\s+/g, ''))) return -1;
          return idx;
        })
        .filter((idx) => idx !== -1);

      // Only auto-switch if exactly one alternative matches unambiguously AND explanation also matches it (or has no conflict)
      if (matchingIndices.length === 1) {
        const candidateIdx = matchingIndices[0];
        const candCompact = compactText(options[candidateIdx]);
        const curWords = cleanText(options[correct]).split(' ').filter((w) => w.length >= 2);
        const curWordInHintOrExp = curWords.some((w) => hintText.includes(w) || explanation.includes(w));
        if (!curWordInHintOrExp && (cExp.includes(candCompact) || cExp === '')) {
          correct = candidateIdx;
          autoFixedReasons.push(`성경 힌트(${rawQ.hintRef || '본문'})와 일치하는 보기로 정답 교정`);
        }
      }
    }
  }

  return {
    ...rawQ,
    question,
    options,
    correct,
    hintText,
    explanation,
    ...(autoFixedReasons.length > 0 ? { _autoFixedReasons: Array.from(new Set(autoFixedReasons)) } : {}),
  };
}

/**
 * Inspect a question for admin audit UI (detects issues or auto-fixed fields).
 */
export function auditQuizQuestion(q) {
  const reasons = [];
  if (!q || !Array.isArray(q.options) || q.options.length < 2) {
    reasons.push('보기 목록이 비어 있거나 부족함');
    return { hasIssue: true, reasons };
  }
  if (typeof q.correct !== 'number' || q.correct < 0 || q.correct >= q.options.length) {
    reasons.push('정답 인덱스 오류');
  }
  const norm = q.options.map((o) => compactText(o));
  if (new Set(norm).size !== norm.length) {
    reasons.push('중복된 보기가 있음');
  }
  if (Array.isArray(q._autoFixedReasons) && q._autoFixedReasons.length > 0) {
    reasons.push(...q._autoFixedReasons);
  }
  return {
    hasIssue: reasons.length > 0,
    reasons,
  };
}

/**
 * Sanitize every question in a quiz object and track whether any auto-fixes applied.
 */
export function sanitizeQuiz(quiz) {
  if (!quiz || !Array.isArray(quiz.questions)) return quiz;
  let fixedCount = 0;
  const questions = quiz.questions.map((q) => {
    const cleaned = sanitizeQuizQuestion(q);
    if (cleaned?._autoFixedReasons?.length) fixedCount++;
    return cleaned;
  });
  return {
    ...quiz,
    questions,
    ...(fixedCount > 0 ? { _autoFixedCount: fixedCount } : {}),
  };
}

/**
 * Strip internal audit metadata before persisting back to Firestore.
 */
export function stripAuditMetaForSave(quiz) {
  if (!quiz || !Array.isArray(quiz.questions)) return quiz;
  const { _autoFixedCount: _unusedCount, ...rest } = quiz;
  return {
    ...rest,
    questions: quiz.questions.map((q) => {
      const { _autoFixedReasons: _unusedReasons, ...cleanQ } = q;
      return cleanQ;
    }),
  };
}

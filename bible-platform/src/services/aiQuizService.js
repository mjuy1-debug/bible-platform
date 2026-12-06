import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { sanitizeQuizQuestion, stripAuditMetaForSave } from '../utils/quizSanitizer';

export const GEMINI_STORAGE_KEY = 'joshua_gemini_api_key';

export const sanitizeGeminiKey = (key) => String(key || '').replace(/[\s'"]/g, '').trim();

const PREFERRED_MODEL_ORDER = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-pro',
  'gemini-1.5-flash',
  'gemini-1.5-pro',
];

const EXCLUDED_MODEL_KEYWORDS = [
  'image',
  'tts',
  'audio',
  'live',
  'veo',
  'imagen',
  'robotics',
  'computer-use',
  'embedding',
  'aqa',
  'bisect',
  'gemma',
];

const parseGeminiError = async (res) => {
  const errorJson = await res.json().catch(() => ({}));
  const message = String(errorJson?.error?.message || `HTTP ${res.status}`);
  const lower = message.toLowerCase();
  const details = Array.isArray(errorJson?.error?.details) ? errorJson.error.details : [];
  const reasons = details.map(d => String(d?.reason || '')).filter(Boolean);

  const isBillingOrQuota =
    res.status === 429 ||
    res.status === 402 ||
    lower.includes('prepayment') ||
    lower.includes('credits are depleted') ||
    lower.includes('billing') ||
    lower.includes('quota') ||
    lower.includes('exceeded') ||
    lower.includes('resource_exhausted');

  const isKeyInvalid =
    !isBillingOrQuota && (
      res.status === 401 ||
      reasons.includes('API_KEY_INVALID') ||
      reasons.includes('API_KEY_SERVICE_BLOCKED') ||
      reasons.includes('API_KEY_HTTP_REFERRER_BLOCKED') ||
      lower.includes('api key not valid') ||
      lower.includes('api_key_invalid') ||
      lower.includes('invalid api key') ||
      lower.includes('api key expired') ||
      lower.includes('api key is required') ||
      lower.includes('requests from referer')
    );

  return { message, isBillingOrQuota, isKeyInvalid, status: res.status };
};

// 1. API 키 가져오기 (localStorage 우선, 없으면 Firestore 전역 설정 확인)
export const getGeminiApiKey = async () => {
  // 로컬 스토리지 확인
  const localKey = sanitizeGeminiKey(localStorage.getItem(GEMINI_STORAGE_KEY));
  if (localKey) return localKey;

  // Firestore churchConfig 확인
  try {
    const configSnap = await getDoc(doc(db, 'churchConfig', 'aiSettings'));
    if (configSnap.exists()) {
      const remoteKey = sanitizeGeminiKey(configSnap.data()?.geminiApiKey);
      if (remoteKey) {
        localStorage.setItem(GEMINI_STORAGE_KEY, remoteKey);
        return remoteKey;
      }
    }
  } catch (err) {
    console.warn('Firestore AI 설정 조회 실패:', err);
  }
  return '';
};

// 2. API 키 저장하기 (로컬 + Firestore 동시 저장)
export const saveGeminiApiKey = async (key) => {
  const cleanKey = sanitizeGeminiKey(key);
  if (!cleanKey) return '';
  localStorage.setItem(GEMINI_STORAGE_KEY, cleanKey);
  try {
    await setDoc(doc(db, 'churchConfig', 'aiSettings'), {
      geminiApiKey: cleanKey,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (err) {
    console.warn('Firestore AI 키 저장 실패:', err);
  }
  return cleanKey;
};

// 사용 가능한 텍스트 생성 모델 목록을 API로부터 직접 조회하여 안정적인 Flash 모델 우선 선택
export const getAvailableGenerateModels = async (apiKey) => {
  const defaultFallback = [
    'gemini-2.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
    'gemini-2.5-pro',
    'gemini-1.5-flash',
  ];

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
    if (!res.ok) {
      const parsed = await parseGeminiError(res);
      if (parsed.isKeyInvalid) {
        throw new Error(`API_KEY_INVALID:${parsed.message}`);
      }
      if (parsed.isBillingOrQuota) {
        throw new Error(`CREDITS_DEPLETED:${parsed.message}`);
      }
      console.warn('Gemini 모델 목록 조회 실패, 기본 목록 사용:', parsed.message);
      return defaultFallback;
    }

    const data = await res.json();
    if (data && Array.isArray(data.models)) {
      // generateContent 지원 + 순수 텍스트/멀티모달 채팅 모델만 필터링 (이미지/TTS/오디오 전용 제외)
      const validModels = data.models
        .filter(m => m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent'))
        .map(m => m.name.replace(/^models\//, ''))
        .filter(name => {
          const lower = name.toLowerCase();
          if (!lower.startsWith('gemini')) return false;
          return !EXCLUDED_MODEL_KEYWORDS.some(kw => lower.includes(kw));
        });

      const scoreModel = (name) => {
        const idx = PREFERRED_MODEL_ORDER.indexOf(name);
        if (idx !== -1) return idx;
        if (name.includes('flash') && !name.includes('exp') && !name.includes('preview')) return 100;
        if (name.includes('flash')) return 200;
        if (name.includes('pro') && !name.includes('exp') && !name.includes('preview')) return 300;
        return 400;
      };

      const sorted = Array.from(new Set(validModels)).sort((a, b) => scoreModel(a) - scoreModel(b));

      if (sorted.length > 0) {
        console.log('실제 조회된 Gemini 텍스트 지원 모델 목록:', sorted);
        return sorted;
      }
    }
  } catch (err) {
    if (err.message?.startsWith('API_KEY_INVALID') || err.message?.startsWith('CREDITS_DEPLETED')) {
      throw err;
    }
    console.warn('Gemini 모델 목록 조회 실패, 기본 목록 사용:', err);
  }

  return defaultFallback;
};

// 3. 설교 기반 10문항 퀴즈 자동 생성 함수
export const generateSermonQuiz = async (sermonInfo, explicitApiKey = '') => {
  const apiKey = sanitizeGeminiKey(explicitApiKey) || await getGeminiApiKey();
  if (!apiKey) {
    throw new Error('NO_API_KEY');
  }

  const { title, scripture, preacher, date, summary } = sermonInfo;

  if (!title || !scripture) {
    throw new Error('설교 제목과 성경 본문은 필수 입력 사항입니다.');
  }

  const prompt = `당신은 성경 퀴즈 및 설교 복습 퀴즈 전문 출제 위원입니다.
다음 주일 설교 정보와 성경 본문을 깊이 분석하여 성도들의 은혜와 묵상을 돕는 4지선다형 성경 퀴즈 10문항을 출제해 주세요.

[설교 정보]
- 설교 제목: ${title}
- 설교 일자: ${date || new Date().toISOString().slice(0, 10)}
- 설교자: ${preacher || '김석주 목사님'}
- 성경 본문: ${scripture}
- 설교 요약/메시지:
${summary || '본문 말씀을 중심으로 설교 메시지와 연결하여 출제해주세요.'}

[출제 가이드라인]
1. 총 10문항을 출제하세요.
2. 성경 본문(${scripture})의 핵심 구절/사건/인물 내용과 설교 요약에 담긴 영적 교훈을 균형 있게 다루세요.
3. 난이도는 중급(성도들이 설교를 듣고 본문을 읽으면 기쁘게 풀 수 있는 수준)입니다.
4. 각 문제는 4개의 객관식 보기(options)를 가지며, 정답 인덱스(correct: 0, 1, 2, 3)가 한쪽으로 쏠리지 않고 0, 1, 2, 3번에 골고루 분산되도록 하세요. 특히 options[correct]가 실제 성경 본문 및 hintText의 내용과 100% 일치하는지 반드시 재검수하고, 맞춤법(예: '모래'를 '모레'로 오기하지 않도록)을 정확히 맞추세요.
5. 각 문제마다 성경 구절 근거(hintRef, hintText)와 따뜻하고 깊이 있는 복음적 해설(explanation)을 포함하세요.
6. 반드시 다른 설명 없이 오직 순수한 JSON 객체 하나만 출력하세요. 마크다운(\`\`\`json) 기호도 포함하지 마세요.

[출력 JSON 구조 규격]
{
  "bookName": "성경 책 이름 (예: 마태복음, 이사야 등)",
  "questions": [
    {
      "question": "문제 내용",
      "options": ["보기1", "보기2", "보기3", "보기4"],
      "correct": 0,
      "hintRef": "성경 구절 약칭 (예: 마 16:16)",
      "hintText": "힌트가 될 성경 구절 텍스트",
      "explanation": "정답 해설 및 영적 교훈 설명"
    }
  ]
}`;

  // 지원 모델 목록 확인 (API 실시간 조회 + 광범위 폴백 목록)
  const models = await getAvailableGenerateModels(apiKey);
  let lastError = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 8192,
            responseMimeType: "application/json"
          }
        })
      });

      if (!response.ok) {
        const parsed = await parseGeminiError(response);
        if (parsed.isBillingOrQuota) {
          throw new Error(`CREDITS_DEPLETED:${parsed.message}`);
        }
        if (parsed.isKeyInvalid) {
          throw new Error(`API_KEY_INVALID:${parsed.message}`);
        }
        throw new Error(parsed.message || `API 요청 실패 (HTTP ${parsed.status})`);
      }

      const resData = await response.json();
      const rawText = resData.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('AI 응답이 비어있습니다.');

      // JSON 파싱 (혹시 모를 마크다운 코드블록 제거)
      let cleaned = rawText.trim();
      if (cleaned.startsWith('```json')) cleaned = cleaned.replace(/^```json\s*/i, '');
      if (cleaned.startsWith('```')) cleaned = cleaned.replace(/^```\s*/, '');
      if (cleaned.endsWith('```')) cleaned = cleaned.replace(/```$/, '');
      cleaned = cleaned.trim();

      const parsed = JSON.parse(cleaned);
      if (!parsed.questions || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
        throw new Error('문항 생성 형식이 올바르지 않습니다.');
      }

      // 최종 퀴즈 세트 데이터 포맷 완성 (생성 결과 자동 검수·보정 적용)
      const sanitizedQuestions = parsed.questions.map((q, idx) => {
        const cleaned = sanitizeQuizQuestion({
          question: q.question || `문제 ${idx + 1}`,
          options: Array.isArray(q.options) && q.options.length === 4 ? q.options : ["선택지 1", "선택지 2", "선택지 3", "선택지 4"],
          correct: typeof q.correct === 'number' && q.correct >= 0 && q.correct <= 3 ? q.correct : 0,
          hintRef: q.hintRef || scripture,
          hintText: q.hintText || "성경 본문 말씀을 묵상해 보세요.",
          explanation: q.explanation || "설교 말씀을 기억하며 바른 신앙으로 승리합시다."
        });
        return cleaned;
      });
      return stripAuditMetaForSave({
        category: "🎤 주일 설교 퀴즈",
        roundTitle: `🎤 설교 퀴즈 ✦ ${title}`,
        description: `${date || new Date().toISOString().slice(0, 10)} 설교 | 본문: ${scripture} | 설교: ${preacher || '김석주 목사님'}`,
        difficulty: "중급",
        bookName: parsed.bookName || scripture.split(' ')[0] || "성경",
        range: scripture,
        title: title,
        date: date || new Date().toISOString().slice(0, 10),
        questions: sanitizedQuestions
      });
    } catch (err) {
      lastError = err;
      if (err.message?.startsWith('API_KEY_INVALID') || err.message?.startsWith('CREDITS_DEPLETED')) {
        throw err;
      }
      console.warn(`모델 ${model} 실패, 다음 시도:`, err);
    }
  }

  throw lastError || new Error('퀴즈 생성에 실패했습니다.');
};

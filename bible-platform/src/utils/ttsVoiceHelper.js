// 브라우저 Web Speech API 성우 자동 선별 · 성별/품질 분류 · 음색 프리셋 · 자연스러운 성경 낭독 텍스트 정리 유틸

export const TTS_STORAGE_KEYS = {
  voiceKo: 'bible_tts_voice_ko',
  voiceEn: 'bible_tts_voice_en',
  rate: 'bible_tts_rate',
  pitch: 'bible_tts_pitch',
  preset: 'bible_tts_preset',
};

export const TTS_PRESETS = [
  { id: 'natural', label: '🌿 기본 자연 톤', rate: 0.92, pitch: 1.0, preferredGender: 'any' },
  { id: 'male_calm', label: '👨 차분한 남성 톤', rate: 0.88, pitch: 0.84, preferredGender: 'male' },
  { id: 'female_warm', label: '👩 부드러운 여성 톤', rate: 0.94, pitch: 1.06, preferredGender: 'female' },
  { id: 'slow_clear', label: '📖 또박또박 묵상', rate: 0.80, pitch: 0.98, preferredGender: 'any' },
  { id: 'brisk', label: '⚡ 빠르고 또렷하게', rate: 1.12, pitch: 1.0, preferredGender: 'any' },
];

const MALE_RE = /injoon|hyunsu|bongjin|gookmin|minsu|eddy|reed|rocko|sandy|shelley|guy|andrew|brian|christopher|daniel|david|george|mark|eric|ryan|roger|steffan|liam|william|male|남성|남자|인준|현수|봉진|국민|민수/i;
const FEMALE_RE = /sunhi|soonbok|soobok|yujin|jimin|seohyeon|heami|yuna|sora|jian|sujin|google\s*한국의|aria|ava|emma|jenny|michelle|samantha|victoria|karen|zira|hazel|susan|female|여성|여자|선희|순복|유진|지민|서현|해미|유나|소라|지안/i;

export function inferVoiceGender(voice) {
  const name = String(voice?.name || '');
  if (MALE_RE.test(name)) return 'male';
  if (FEMALE_RE.test(name)) return 'female';
  return 'unknown';
}

export function scoreVoiceNaturalness(voice) {
  const name = String(voice?.name || '');
  let score = 0;
  if (/natural|neural|online/i.test(name)) score += 100;
  if (/enhanced|premium|siri/i.test(name)) score += 80;
  if (/google/i.test(name)) score += 60;
  if (/microsoft/i.test(name)) score += 45;
  if (/samsung|apple|yuna|sora|sunhi|injoon|hyunsu/i.test(name)) score += 30;
  if (voice?.localService === false) score += 10;
  return score;
}

export function formatVoiceLabel(voice) {
  if (!voice) return '기본 음성';
  const gender = inferVoiceGender(voice);
  const gIcon = gender === 'male' ? '👨' : gender === 'female' ? '👩' : '🎙️';
  const isNatural = /natural|neural|online|enhanced|premium/i.test(voice.name || '');
  const cleanName = String(voice.name || '')
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s*Online\s*\(Natural\)\s*-\s*Korean\s*\(Korea\)/i, ' (AI 자연)')
    .replace(/\s*Online\s*\(Natural\)\s*-\s*English\s*\([^)]+\)/i, ' (AI 자연)')
    .replace(/\s*-\s*Korean\s*\(South Korea\)/i, '')
    .replace(/\s*-\s*Korean\s*\(Korea\)/i, '')
    .replace(/\s*\(한국어\(대한민국\)\)/i, '')
    .trim();
  return `${gIcon} ${cleanName}${isNatural && !cleanName.includes('AI 자연') ? ' ✨' : ''}`;
}

export function getVoicesForLang(allVoices = [], langPrefix = 'ko') {
  const prefix = String(langPrefix || 'ko').toLowerCase().slice(0, 2);
  const matched = (allVoices || []).filter((v) =>
    String(v?.lang || '').toLowerCase().startsWith(prefix)
  );
  return [...matched].sort((a, b) => scoreVoiceNaturalness(b) - scoreVoiceNaturalness(a));
}

export function getSavedTtsSettings() {
  try {
    const rate = parseFloat(localStorage.getItem(TTS_STORAGE_KEYS.rate) || '0.92');
    const pitch = parseFloat(localStorage.getItem(TTS_STORAGE_KEYS.pitch) || '1.0');
    const preset = localStorage.getItem(TTS_STORAGE_KEYS.preset) || 'natural';
    const voiceKo = localStorage.getItem(TTS_STORAGE_KEYS.voiceKo) || '';
    const voiceEn = localStorage.getItem(TTS_STORAGE_KEYS.voiceEn) || '';
    return {
      rate: Number.isFinite(rate) ? Math.min(1.6, Math.max(0.6, rate)) : 0.92,
      pitch: Number.isFinite(pitch) ? Math.min(1.4, Math.max(0.65, pitch)) : 1.0,
      preset,
      voiceKo,
      voiceEn,
    };
  } catch {
    return { rate: 0.92, pitch: 1.0, preset: 'natural', voiceKo: '', voiceEn: '' };
  }
}

export function saveTtsSettings(patch = {}) {
  try {
    if (patch.voiceKo !== undefined) localStorage.setItem(TTS_STORAGE_KEYS.voiceKo, String(patch.voiceKo || ''));
    if (patch.voiceEn !== undefined) localStorage.setItem(TTS_STORAGE_KEYS.voiceEn, String(patch.voiceEn || ''));
    if (patch.rate !== undefined) localStorage.setItem(TTS_STORAGE_KEYS.rate, String(patch.rate));
    if (patch.pitch !== undefined) localStorage.setItem(TTS_STORAGE_KEYS.pitch, String(patch.pitch));
    if (patch.preset !== undefined) localStorage.setItem(TTS_STORAGE_KEYS.preset, String(patch.preset));
  } catch {
    // ignore storage quota errors
  }
}

export function pickBestVoice(allVoices = [], lang = 'ko', savedVoiceURI = '', preferredGender = 'any') {
  const list = getVoicesForLang(allVoices, lang);
  if (list.length === 0) return null;

  if (savedVoiceURI) {
    const exact = list.find((v) => v.voiceURI === savedVoiceURI || v.name === savedVoiceURI);
    if (exact) return exact;
  }

  if (preferredGender === 'male' || preferredGender === 'female') {
    const genderMatch = list.find((v) => inferVoiceGender(v) === preferredGender);
    if (genderMatch) return genderMatch;
  }

  return list[0];
}

/**
 * 구두점 및 괄호 주석을 정리해 성경 본문을 더욱 자연스러운 호흡으로 낭독하도록 다듬음
 */
export function prepareNaturalBibleSpeechText(rawText, lang = 'ko') {
  let cleaned = String(rawText || '')
    .replace(/^\[[^\]]*\]\s*/, '')
    .replace(/^\d+[\s.:]*\s*/, '')
    .replace(/\((?:셀라|힉가욘,?\s*셀라)\)/g, '')
    .trim();

  if (lang === 'ko') {
    // 긴 문장의 연결어미 뒤 가벼운 쉼표 호흡 보강 및 따옴표·기호 정리
    cleaned = cleaned
      .replace(/[·ㆍ]/g, ', ')
      .replace(/\s*;\s*/g, ', ')
      .replace(/[「」『』《》〈〉]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return cleaned || String(rawText || '').trim();
}

export function applySavedTtsToUtterance(utterance, lang = 'ko', overrides = {}) {
  if (!utterance || typeof window === 'undefined' || !window.speechSynthesis) return utterance;
  const saved = getSavedTtsSettings();
  const presetObj = TTS_PRESETS.find((p) => p.id === (overrides.preset ?? saved.preset));
  const voices = window.speechSynthesis.getVoices();
  const isEn = String(lang).toLowerCase().startsWith('en');
  const savedUri = overrides.voiceURI !== undefined
    ? overrides.voiceURI
    : (isEn ? saved.voiceEn : saved.voiceKo);

  const selectedVoice = pickBestVoice(
    voices,
    isEn ? 'en' : 'ko',
    savedUri,
    overrides.preferredGender || presetObj?.preferredGender || 'any'
  );

  utterance.lang = isEn ? 'en-US' : 'ko-KR';
  utterance.rate = overrides.rate ?? saved.rate ?? 0.92;
  utterance.pitch = overrides.pitch ?? saved.pitch ?? 1.0;

  if (selectedVoice) {
    utterance.voice = selectedVoice;
    // 실제 남성/여성 성우가 선택된 경우 과도한 pitch 왜곡을 살짝 완화해 더 자연스럽게 유지
    const actualGender = inferVoiceGender(selectedVoice);
    if (actualGender === 'male' && utterance.pitch < 0.92 && overrides.pitch === undefined) {
      utterance.pitch = 0.96;
    } else if (actualGender === 'female' && utterance.pitch > 1.02 && overrides.pitch === undefined) {
      utterance.pitch = 1.02;
    }
  }

  return utterance;
}

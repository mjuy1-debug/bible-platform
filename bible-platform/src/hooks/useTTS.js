import { useEffect, useRef, useState, useCallback } from 'react';
import {
  getSavedTtsSettings,
  saveTtsSettings,
  applySavedTtsToUtterance,
  prepareNaturalBibleSpeechText,
} from '../utils/ttsVoiceHelper';

/**
 * Web Speech API 기반 TTS 훅 (무료, 인증 불필요, 한국어/성우 선택 지원)
 */
export const useTTS = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentVerse, setCurrentVerse] = useState(null);
  const [rate, setRateState] = useState(() => getSavedTtsSettings().rate); // 읽기 속도 (0.6 ~ 1.6)
  const [supported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const utteranceRef = useRef(null);
  const verseQueueRef = useRef([]);
  const verseIndexRef = useRef(0);

  const setRate = useCallback((nextRate) => {
    setRateState(nextRate);
    saveTtsSettings({ rate: nextRate });
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakVerse = useCallback((verse, onEnd) => {
    window.speechSynthesis.cancel();

    const cleanBody = prepareNaturalBibleSpeechText(verse.text, 'ko');
    const utterance = new SpeechSynthesisUtterance(`${verse.verse}절. ${cleanBody}`);
    applySavedTtsToUtterance(utterance, 'ko', { rate });

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
      setCurrentVerse(verse.verse);
    };
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setCurrentVerse(null);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [rate]);

  /** 전체 장 읽기 */
  const playAll = useCallback((verses) => {
    if (!supported || !verses?.length) return;
    verseQueueRef.current = verses;
    verseIndexRef.current = 0;

    const playNext = () => {
      const idx = verseIndexRef.current;
      if (idx >= verseQueueRef.current.length) {
        setIsPlaying(false);
        setCurrentVerse(null);
        return;
      }
      speakVerse(verseQueueRef.current[idx], () => {
        verseIndexRef.current += 1;
        playNext();
      });
    };
    playNext();
  }, [supported, speakVerse]);

  /** 특정 절부터 읽기 */
  const playFrom = useCallback((verses, fromVerse) => {
    if (!supported || !verses?.length) return;
    const idx = verses.findIndex(v => v.verse === fromVerse);
    verseQueueRef.current = verses;
    verseIndexRef.current = idx >= 0 ? idx : 0;

    const playNext = () => {
      const i = verseIndexRef.current;
      if (i >= verseQueueRef.current.length) {
        setIsPlaying(false);
        setCurrentVerse(null);
        return;
      }
      speakVerse(verseQueueRef.current[i], () => {
        verseIndexRef.current += 1;
        playNext();
      });
    };
    playNext();
  }, [supported, speakVerse]);

  const pause = useCallback(() => {
    window.speechSynthesis.pause();
    setIsPaused(true);
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    window.speechSynthesis.resume();
    setIsPaused(false);
    setIsPlaying(true);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentVerse(null);
    verseIndexRef.current = 0;
  }, []);

  return {
    supported, isPlaying, isPaused, currentVerse, rate, setRate,
    playAll, playFrom, pause, resume, stop,
  };
};

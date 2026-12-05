import React, { useState, useEffect, useContext, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Search, X,
  AlertTriangle, RefreshCw, PlayCircle, Share2, Heart, Eraser, Edit3, Image, Brain,
  Globe, Volume2, VolumeX, BookMarked, Sparkles, HelpCircle, FileText, Video, Play, ExternalLink, Sliders
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { BIBLE_BOOKS } from '../data/bibleData';
import { SERMONS } from '../data/sermonData';
import { db } from '../services/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { fetchChapter, fetchEnglishChapter, ENGLISH_TRANSLATIONS } from '../services/bibleService';
import { lookupBibleWord, lookupWordSmart } from '../data/bibleDictionary';
import { getYouTubeUrl, PRS_CHANNEL } from '../data/youtubeLinks';
import { findRelatedSermons } from '../utils/worshipHelpers';
import {
  TTS_PRESETS,
  formatVoiceLabel,
  getVoicesForLang,
  getSavedTtsSettings,
  saveTtsSettings,
  pickBestVoice,
  prepareNaturalBibleSpeechText,
  applySavedTtsToUtterance,
} from '../utils/ttsVoiceHelper';
import BiblePlayer from '../components/BiblePlayer';

const HIGHLIGHT_COLORS = [
  { color: 'rgba(255,235,59,0.45)', name: '노랑' },
  { color: 'rgba(79,195,247,0.45)', name: '하늘' },
  { color: 'rgba(129,199,132,0.45)', name: '초록' },
  { color: 'rgba(240,98,146,0.45)', name: '분홍' },
];

const OLD_BOOKS = BIBLE_BOOKS.filter((b) => b.testament === 'old');
const NEW_BOOKS = BIBLE_BOOKS.filter((b) => b.testament === 'new');

const Read = () => {
  const { highlights, toggleHighlight, removeHighlight, toggleFavorite, isFavorite, memorized, toggleMemorized, showToast } = useContext(UserContext);
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Plan/Map/Search/Bulletin 페이지 등에서 location.state로 넘어온 경우
  let initBook = null;
  let initChapter = 1;
  let initSelectedVerses = {};
  let initTargetVerses = null;

  if (location.state?.bookId || location.state?.bookName) {
    initBook = BIBLE_BOOKS.find(b => 
      (location.state.bookId && b.id === location.state.bookId) || 
      (location.state.bookName && (b.name === location.state.bookName || b.shortName === location.state.bookName))
    );
    initChapter = location.state?.chapter || 1;
    if (Array.isArray(location.state?.targetVerses) && location.state.targetVerses.length > 0) {
      initTargetVerses = location.state.targetVerses.map(Number);
    } else if (location.state?.startVerse) {
      const s = Number(location.state.startVerse);
      const e = Number(location.state.endVerse || location.state.startVerse);
      initTargetVerses = [];
      for (let v = s; v <= e; v++) initTargetVerses.push(v);
    } else if (location.state?.verse) {
      initTargetVerses = [Number(location.state.verse)];
    }
  } else if (location.state?.verseRef) {
    const match = location.state.verseRef.match(/(.+)\s(\d+):(\d+)/);
    if (match) {
      const bName = match[1].trim();
      initChapter = parseInt(match[2], 10);
      initTargetVerses = [parseInt(match[3], 10)];
      initBook = BIBLE_BOOKS.find(b => b.name === bName || b.shortName === bName);
    }
  }

  const hasExplicitNavigation = Boolean(location.state?.bookId || location.state?.bookName || location.state?.verseRef);

  // 2. location.state가 없으면 sessionStorage / localStorage에서 이전에 읽던 책/장 복원
  if (!initBook) {
    const savedBookId = sessionStorage.getItem('last_read_book_id') || localStorage.getItem('last_read_book_id');
    const savedChapter = parseInt(sessionStorage.getItem('last_read_chapter') || localStorage.getItem('last_read_chapter'), 10);
    if (savedBookId) {
      initBook = BIBLE_BOOKS.find(b => b.id === savedBookId);
      if (initBook && !isNaN(savedChapter) && savedChapter > 0) {
        initChapter = savedChapter;
      }
    }
  }

  // 3. 둘 다 없으면 기본값 창세기 1장
  if (!initBook) {
    initBook = BIBLE_BOOKS[0];
    initChapter = 1;
  }

  // 저장된 선택 구절 복원 (외부에서 특정 장/절로 직접 이동한 경우에는 덮어쓰지 않음)
  if (!hasExplicitNavigation) {
    try {
      const savedVersesStr = sessionStorage.getItem('last_read_selected_verses');
      if (savedVersesStr) {
        const parsed = JSON.parse(savedVersesStr);
        if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
          const firstVal = Object.values(parsed)[0];
          if (firstVal && (firstVal.bookId === initBook.id || firstVal.book === initBook.name) && Number(firstVal.chapter) === Number(initChapter)) {
            initSelectedVerses = parsed;
          }
        }
      }
    } catch (e) {}
  }

  const pendingAutoSelectRef = useRef(
    initTargetVerses && initBook
      ? { bookId: initBook.id, chapter: initChapter, verses: initTargetVerses }
      : null
  );

  const [selectedBook, setSelectedBook] = useState(initBook);
  const [selectedChapter, setSelectedChapter] = useState(initChapter);
  const [selectedVerses, setSelectedVerses] = useState(initSelectedVerses);
  const [isSelectionMenuHidden, setIsSelectionMenuHidden] = useState(false);
  const [fontSize, setFontSize] = useState(1.15);
  const [showBookSelector, setShowBookSelector] = useState(false);
  const [bookSearch, setBookSearch] = useState('');
  const [activeTestament, setActiveTestament] = useState('old');
  
  // 성경 데이터 상태
  const [verses, setVerses] = useState([]);
  const [englishVerses, setEnglishVerses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);
  const [showRelatedModal, setShowRelatedModal] = useState(false);
  const [allSermons, setAllSermons] = useState(SERMONS);

  // Firestore 설교 목록 병합 로드 (관련 말씀 영상 추천용)
  useEffect(() => {
    const q = query(collection(db, 'sermons'));
    const unsub = onSnapshot(q, (snapshot) => {
      const remote = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      const map = new Map();
      SERMONS.forEach(s => map.set(String(s.id), s));
      remote.forEach(s => map.set(String(s.id), { ...map.get(String(s.id)), ...s }));
      setAllSermons(Array.from(map.values()));
    }, () => {});
    return () => unsub();
  }, []);

  // 🌐 영어 성경 학습 모드 상태
  // 'korean' (한글만), 'parallel' (한/영 나란히 대조), 'english' (영어만)
  const [languageMode, setLanguageMode] = useState('korean');
  const [englishTranslation, setEnglishTranslation] = useState('BSB');
  const [activeWordData, setActiveWordData] = useState(null);
  const [speakingVerse, setSpeakingVerse] = useState(null);

  // 현재 읽고 있는 책과 장을 스토리지에 자동 보존
  useEffect(() => {
    if (selectedBook?.id) {
      sessionStorage.setItem('last_read_book_id', selectedBook.id);
      sessionStorage.setItem('last_read_chapter', String(selectedChapter));
      localStorage.setItem('last_read_book_id', selectedBook.id);
      localStorage.setItem('last_read_chapter', String(selectedChapter));
    }
  }, [selectedBook?.id, selectedChapter]);

  // 선택된 구절이 변경될 때 세션에 저장
  useEffect(() => {
    try {
      if (selectedVerses && Object.keys(selectedVerses).length > 0) {
        sessionStorage.setItem('last_read_selected_verses', JSON.stringify(selectedVerses));
        const firstVerseNum = Math.min(...Object.values(selectedVerses).map(v => v.verse));
        sessionStorage.setItem('last_read_target_verse', String(firstVerseNum));
      }
    } catch (e) {}
  }, [selectedVerses]);

  const handleWriteDevotion = () => {
    const sortedVerses = Object.values(selectedVerses).sort((a, b) => a.verse - b.verse);
    if (sortedVerses.length === 0) return;

    const bookName = sortedVerses[0].book;
    const chapter = sortedVerses[0].chapter;
    const verseNumbers = sortedVerses.map(v => v.verse);

    let ranges = [];
    let start = verseNumbers[0];
    let prev = verseNumbers[0];
    for (let i = 1; i < verseNumbers.length; i++) {
      if (verseNumbers[i] === prev + 1) {
        prev = verseNumbers[i];
      } else {
        ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
        start = verseNumbers[i];
        prev = verseNumbers[i];
      }
    }
    ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
    const verseStr = `${bookName} ${chapter}:${ranges.join(', ')}`;
    const textStr = sortedVerses.map(v => `${v.verse} ${v.text}`).join('\n');
    
    sessionStorage.setItem('last_read_selected_verses', JSON.stringify(selectedVerses));
    sessionStorage.setItem('last_read_target_verse', String(verseNumbers[0]));

    navigate('/devotion', { state: { verse: verseStr, verseText: textStr, fromRead: true } });
  };

  const handleMakeCard = () => {
    const sortedVerses = Object.values(selectedVerses).sort((a, b) => a.verse - b.verse);
    if (sortedVerses.length === 0) return;
    const bookName = sortedVerses[0].book;
    const chapter = sortedVerses[0].chapter;
    const verseNumbers = sortedVerses.map(v => v.verse);
    let ranges = [];
    let start = verseNumbers[0], prev = verseNumbers[0];
    for (let i = 1; i < verseNumbers.length; i++) {
      if (verseNumbers[i] === prev + 1) { prev = verseNumbers[i]; }
      else { ranges.push(start === prev ? `${start}` : `${start}-${prev}`); start = verseNumbers[i]; prev = verseNumbers[i]; }
    }
    ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
    const refText = `${bookName} ${chapter}:${ranges.join(', ')}`;
    
    sessionStorage.setItem('last_read_selected_verses', JSON.stringify(selectedVerses));
    sessionStorage.setItem('last_read_target_verse', String(verseNumbers[0]));

    navigate('/verse-card', { state: { verses: sortedVerses, refText, fromRead: true } });
  };

  const handleMemorize = () => {
    const sortedVerses = Object.values(selectedVerses).sort((a, b) => a.verse - b.verse);
    if (sortedVerses.length === 0) return;
    const bookName = sortedVerses[0].book;
    const chapter = sortedVerses[0].chapter;
    const verseNumbers = sortedVerses.map(v => v.verse);
    let ranges = [];
    let start = verseNumbers[0], prev = verseNumbers[0];
    for (let i = 1; i < verseNumbers.length; i++) {
      if (verseNumbers[i] === prev + 1) { prev = verseNumbers[i]; }
      else { ranges.push(start === prev ? `${start}` : `${start}-${prev}`); start = verseNumbers[i]; prev = verseNumbers[i]; }
    }
    ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
    const refText = `${bookName} ${chapter}:${ranges.join(', ')}`;
    const textStr = sortedVerses.map(v => v.text).join(' ');
    
    // 영어 구절 텍스트 추출
    const engTextStr = sortedVerses
      .map(v => {
        const engItem = englishVerses.find(ev => ev.verse === v.verse);
        return engItem?.text || '';
      })
      .filter(Boolean)
      .join(' ');
    
    // 현재 읽기 화면이 영어 모드이면 암송도 영어 모드로 즉시 시작
    const initialMode = languageMode === 'english' ? 'en' : 'kr';

    sessionStorage.setItem('last_read_selected_verses', JSON.stringify(selectedVerses));
    sessionStorage.setItem('last_read_target_verse', String(verseNumbers[0]));

    navigate('/memorize', {
      state: {
        verse: textStr,
        engVerse: engTextStr || textStr,
        reference: refText,
        initialMode: initialMode,
        fromRead: true
      }
    });
  };

  const handleFavoriteSelected = () => {
    const sortedVerses = Object.values(selectedVerses).sort((a, b) => a.verse - b.verse);
    if (sortedVerses.length === 0) return;
    sortedVerses.forEach(v => {
      toggleFavorite({
        ref: `${selectedBook.shortName} ${selectedChapter}:${v.verse}`,
        text: v.text,
        book: selectedBook.name,
        chapter: selectedChapter,
        verse: v.verse
      });
    });
    setSelectedVerses({});
  };

  // 성경 데이터 로드 (한글 + 영어)
  const loadChapter = useCallback(async (bookId, chapter, engTrans = englishTranslation) => {
    setLoading(true);
    setError(null);
    setVerses([]);
    setEnglishVerses([]);
    setPlayingVideo(null);
    stopSpeaking();
    stopChapterTTS();

    try {
      const [korData, engData] = await Promise.all([
        fetchChapter(bookId, chapter),
        fetchEnglishChapter(bookId, chapter, engTrans)
      ]);
      setVerses(korData || []);
      setEnglishVerses(engData || []);

      // 주보/검색 등에서 특정 절 범위가 지정되어 진입한 경우 자동 선택 및 중앙 스크롤
      const pending = pendingAutoSelectRef.current;
      if (pending && pending.bookId === bookId && Number(pending.chapter) === Number(chapter) && Array.isArray(pending.verses) && pending.verses.length > 0 && korData?.length > 0) {
        const bookObj = BIBLE_BOOKS.find(b => b.id === bookId);
        const verseSet = new Set(pending.verses.map(Number));
        const autoSelected = {};
        let firstMatchedVerse = null;
        korData.forEach(v => {
          if (verseSet.has(Number(v.verse))) {
            if (firstMatchedVerse === null) firstMatchedVerse = Number(v.verse);
            const ref = `${bookObj?.shortName || bookObj?.name || bookId} ${chapter}:${v.verse}`;
            autoSelected[ref] = {
              ...v,
              ref,
              bookId,
              book: bookObj?.name || bookId,
              chapter,
            };
          }
        });
        pendingAutoSelectRef.current = null;
        if (Object.keys(autoSelected).length > 0) {
          setSelectedVerses(autoSelected);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              const el = document.getElementById(`verse-${firstMatchedVerse}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            });
          });
        }
      }
    } catch (err) {
      setError(err.message || '성경 데이터를 불러올 수 없습니다.');
    } finally {
      setLoading(false);
    }
  }, [englishTranslation]);

  useEffect(() => {
    loadChapter(selectedBook.id, selectedChapter, englishTranslation);
  }, [selectedBook.id, selectedChapter, englishTranslation]);

  // 언어 모드(한/영 대조, 영어) 전환 시 영어 성경이 비어있으면 즉시 자동 로드
  useEffect(() => {
    if (languageMode !== 'korean' && englishVerses.length === 0 && selectedBook?.id) {
      fetchEnglishChapter(selectedBook.id, selectedChapter, englishTranslation)
        .then(engData => {
          if (engData && engData.length > 0) {
            setEnglishVerses(engData);
          }
        })
        .catch(() => {});
    }
  }, [languageMode, englishTranslation, selectedBook?.id, selectedChapter, englishVerses.length]);


  const [isReadingChapter, setIsReadingChapter] = useState(false);
  const [ttsMode, setTtsMode] = useState(null); // 'chapter' | 'selected' | null
  const [readingVerseNum, setReadingVerseNum] = useState(null);
  const isSpeakingRef = useRef(false);
  const [availableVoices, setAvailableVoices] = useState(() =>
    typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis.getVoices() : []
  );
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [ttsSettings, setTtsSettings] = useState(() => getSavedTtsSettings());
  const ttsSettingsRef = useRef(ttsSettings);
  const [isPreviewingVoice, setIsPreviewingVoice] = useState(false);

  useEffect(() => {
    ttsSettingsRef.current = ttsSettings;
  }, [ttsSettings]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return undefined;
    const handleVoicesChanged = () => {
      setAvailableVoices(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
    };
  }, []);

  const updateTtsSetting = (patch) => {
    setTtsSettings((prev) => {
      const next = { ...prev, ...patch };
      ttsSettingsRef.current = next;
      saveTtsSettings(patch);
      return next;
    });
  };

  const handleSelectTtsPreset = (presetItem) => {
    const langKey = languageMode === 'english' ? 'en' : 'ko';
    const matchedVoice = pickBestVoice(availableVoices, langKey, '', presetItem.preferredGender);
    const patch = {
      preset: presetItem.id,
      rate: presetItem.rate,
      pitch: presetItem.pitch,
    };
    if (matchedVoice && presetItem.preferredGender !== 'any') {
      if (langKey === 'en') patch.voiceEn = matchedVoice.voiceURI;
      else patch.voiceKo = matchedVoice.voiceURI;
    }
    updateTtsSetting(patch);
  };

  const playVoiceSample = () => {
    if (!window.speechSynthesis) {
      if (showToast) showToast('이 브라우저는 음성 낭독을 지원하지 않습니다.');
      return;
    }
    if (isPreviewingVoice) {
      window.speechSynthesis.cancel();
      setIsPreviewingVoice(false);
      return;
    }
    stopChapterTTS();
    stopSpeaking();
    const lang = languageMode === 'english' ? 'en' : 'ko';
    const sampleText = lang === 'en'
      ? 'In the beginning, God created the heavens and the earth.'
      : '태초에 하나님이 천지를 창조하시니라.';
    const utterance = new SpeechSynthesisUtterance(sampleText);
    const cur = ttsSettingsRef.current;
    applySavedTtsToUtterance(utterance, lang, {
      rate: cur.rate,
      pitch: cur.pitch,
      preset: cur.preset,
      voiceURI: lang === 'en' ? cur.voiceEn : cur.voiceKo,
    });
    utterance.onend = () => setIsPreviewingVoice(false);
    utterance.onerror = () => setIsPreviewingVoice(false);
    setIsPreviewingVoice(true);
    window.speechSynthesis.speak(utterance);
  };

  // 영어 단일 구절 원어민 음성 낭독 (TTS)
  const speakEnglishVerse = (text, verseNum) => {
    if (!window.speechSynthesis) {
      if (showToast) showToast('이 브라우저는 음성 낭독을 지원하지 않습니다.');
      return;
    }

    if (speakingVerse === verseNum) {
      stopSpeaking();
      return;
    }

    stopChapterTTS();
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    const cur = ttsSettingsRef.current;
    applySavedTtsToUtterance(utterance, 'en', {
      rate: cur.rate,
      pitch: cur.pitch,
      preset: cur.preset,
      voiceURI: cur.voiceEn,
    });

    utterance.onend = () => setSpeakingVerse(null);
    utterance.onerror = () => setSpeakingVerse(null);

    setSpeakingVerse(verseNum);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeakingVerse(null);
    setIsPreviewingVoice(false);
  };

  // 낭독 중인 절이 변경될 때 화면 중앙으로 부드럽게 자동 스크롤 추적
  useEffect(() => {
    if (readingVerseNum) {
      const el = document.getElementById(`verse-${readingVerseNum}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [readingVerseNum]);

  // 📖 공통 연속 음성 낭독 (장 전체 / 선택 구절 공용 - 절 번호 제외하고 순수 본문만 매끄럽게 낭독)
  const speakVerseSequence = (targetList, lang = 'ko', mode = 'chapter') => {
    if (!window.speechSynthesis) {
      if (showToast) showToast('이 브라우저는 음성 낭독을 지원하지 않습니다.');
      return;
    }

    if (isReadingChapter && ttsMode === mode) {
      stopChapterTTS();
      return;
    }

    if (isReadingChapter) {
      stopChapterTTS();
    }

    setPlayingVideo(null);
    stopSpeaking();

    if (!targetList || targetList.length === 0) {
      if (showToast) showToast('낭독할 말씀 구절이 없습니다.');
      return;
    }

    setIsReadingChapter(true);
    setTtsMode(mode);
    isSpeakingRef.current = true;

    let index = 0;

    const speakNext = () => {
      if (!isSpeakingRef.current || index >= targetList.length) {
        setIsReadingChapter(false);
        setTtsMode(null);
        setReadingVerseNum(null);
        isSpeakingRef.current = false;
        return;
      }

      const item = targetList[index];
      setReadingVerseNum(item.verse);

      // 절 번호·괄호 주석 제거 및 호흡 쉼표 다듬어 자연스럽게 낭독
      const speechText = prepareNaturalBibleSpeechText(item.text, lang);

      const utterance = new SpeechSynthesisUtterance(speechText);
      const cur = ttsSettingsRef.current;
      applySavedTtsToUtterance(utterance, lang, {
        rate: cur.rate,
        pitch: cur.pitch,
        preset: cur.preset,
        voiceURI: lang === 'en' ? cur.voiceEn : cur.voiceKo,
      });

      utterance.onend = () => {
        if (isSpeakingRef.current) {
          index++;
          speakNext();
        }
      };

      utterance.onerror = () => {
        if (isSpeakingRef.current) {
          index++;
          speakNext();
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  };

  const startChapterTTS = (lang = 'ko') => {
    const targetList = lang === 'en'
      ? englishVerses.map(v => ({ verse: v.verse, text: v.text }))
      : verses.map(v => ({ verse: v.verse, text: v.text }));
    speakVerseSequence(targetList, lang, 'chapter');
  };

  const handleSpeakSelected = () => {
    const sorted = Object.values(selectedVerses).sort((a, b) => a.verse - b.verse);
    if (sorted.length === 0) return;

    const lang = languageMode === 'english' ? 'en' : 'ko';
    const targetList = sorted
      .map(v => {
        if (lang === 'en') {
          const engItem = englishVerses.find(ev => Number(ev.verse) === Number(v.verse));
          return { verse: v.verse, text: engItem?.text || v.text };
        }
        return { verse: v.verse, text: v.text };
      })
      .filter(item => item.text);

    speakVerseSequence(targetList, lang, 'selected');
  };

  const stopChapterTTS = () => {
    isSpeakingRef.current = false;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsReadingChapter(false);
    setTtsMode(null);
    setReadingVerseNum(null);
  };


  // 영어 단어 클릭 시 사전 조회 (오프라인 1,000+ 핵심 단어 즉시 조회 + 스마트 사전 폴백)
  const handleWordClick = async (e, rawWord) => {
    e.stopPropagation();
    const clean = rawWord.replace(/[^a-zA-Z]/g, '');
    if (!clean) return;

    // 1. 오프라인 성경 어휘 사전에서 0초 즉시 조회
    const instant = lookupBibleWord(clean);
    if (instant) {
      setActiveWordData(instant);
      return;
    }

    // 2. 미등록 단어는 기본 껍데기 먼저 띄운 후 스마트 번역으로 실시간 완성
    setActiveWordData({
      word: clean,
      mean: '단어 뜻 불러오는 중...',
      pos: '어휘',
      phon: `[${clean.toLowerCase()}]`,
      desc: `영어 성경 (${englishTranslation}) 본문 어휘입니다.`
    });

    const smartData = await lookupWordSmart(clean);
    if (smartData) {
      setActiveWordData(smartData);
    }
  };

  // Map / VerseCard / Memorize / Devotion 등에서 돌아오거나 특정 구절 클릭시 스크롤 및 하이라이트 효과
  useEffect(() => {
    if (verses.length > 0) {
      let targetVerse = null;
      if (location.state?.verseRef) {
        const match = location.state.verseRef.match(/(.+)\s(\d+):(\d+)/);
        if (match) targetVerse = parseInt(match[3], 10);
      } else if (location.state?.targetVerse) {
        targetVerse = parseInt(location.state.targetVerse, 10);
      } else {
        const savedTarget = sessionStorage.getItem('last_read_target_verse');
        if (savedTarget) {
          targetVerse = parseInt(savedTarget, 10);
        }
      }

      if (targetVerse && !isNaN(targetVerse)) {
        setTimeout(() => {
          const el = document.getElementById(`verse-${targetVerse}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.style.backgroundColor = 'rgba(212,175,55,0.4)';
            el.style.transition = 'background-color 2s ease';
            setTimeout(() => {
              el.style.backgroundColor = '';
            }, 2500);
          }
        }, 200);
      }
      if (location.state?.verseRef) {
        window.history.replaceState({}, document.title);
      }
    }
  }, [verses, location.state]);

  const handleBookSelect = (book) => {
    setSelectedBook(book);
    setSelectedChapter(1);
    setSelectedVerses({});
    sessionStorage.removeItem('last_read_selected_verses');
    sessionStorage.removeItem('last_read_target_verse');
    setShowBookSelector(false);
    setBookSearch('');
  };

  const handleVerseClick = (v) => {
    if (window.getSelection && window.getSelection().toString().trim().length > 0) {
      return;
    }

    const wasEmpty = Object.keys(selectedVerses).length === 0;
    const ref = `${selectedBook.shortName} ${selectedChapter}:${v.verse}`;
    setSelectedVerses(prev => {
      const next = { ...prev };
      if (next[ref]) {
        delete next[ref];
      } else {
        next[ref] = {
          ...v,
          ref,
          book: selectedBook.name,
          chapter: selectedChapter
        };
      }
      return next;
    });
    if (wasEmpty) {
      setIsSelectionMenuHidden(false);
    }
  };

  const clearSelectedVerses = () => {
    if (isReadingChapter && ttsMode === 'selected') stopChapterTTS();
    setSelectedVerses({});
    setIsSelectionMenuHidden(false);
    sessionStorage.removeItem('last_read_selected_verses');
    sessionStorage.removeItem('last_read_target_verse');
  };

  const goChapter = (dir) => {
    const next = selectedChapter + dir;
    if (next >= 1 && next <= selectedBook.chapters) {
      setSelectedChapter(next);
      setSelectedVerses({});
      sessionStorage.removeItem('last_read_selected_verses');
      sessionStorage.removeItem('last_read_target_verse');
    }
  };

  const filteredBooks = (activeTestament === 'old' ? OLD_BOOKS : NEW_BOOKS).filter(
    (b) => b.name.includes(bookSearch) || b.shortName.includes(bookSearch)
  );

  const selectedCount = Object.keys(selectedVerses).length;

  const navBtn = (disabled) => ({
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--glass-border)',
    background: 'var(--glass-bg)', color: 'var(--text-primary)', cursor: 'pointer',
    opacity: disabled ? 0.3 : 1, transition: 'opacity 0.2s',
  });

  // 영어 구절을 단어 단위로 분리하여 클릭 가능하게 렌더링 (단정하고 눈이 편안한 서적 타이포그래피)
  const renderEnglishText = (engText, verseNum) => {
    if (!engText) return null;
    const tokens = engText.split(/(\s+)/);

    return (
      <span style={{ fontSize: `${fontSize * 0.88}rem`, color: 'var(--text-secondary)', lineHeight: 1.85, fontFamily: 'var(--font-sans)' }}>
        {/* 인라인 미니멀 오디오 스피커 아이콘 */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            speakEnglishVerse(engText, verseNum);
          }}
          style={{
            background: speakingVerse === verseNum ? '#ef4444' : 'rgba(212, 175, 55, 0.12)',
            border: 'none',
            borderRadius: '5px',
            color: speakingVerse === verseNum ? '#fff' : 'var(--accent-gold)',
            padding: '2px 5px',
            marginRight: '6px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            verticalAlign: 'middle',
            fontSize: '0.7rem',
            fontWeight: 700,
            transition: 'all 0.15s'
          }}
          title="원어민 발음 듣기"
        >
          {speakingVerse === verseNum ? <VolumeX size={12} /> : <Volume2 size={12} />}
        </button>

        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) return token;
          const clean = token.replace(/[^a-zA-Z]/g, '');

          return (
            <span
              key={idx}
              onClick={(e) => handleWordClick(e, clean)}
              style={{
                cursor: 'pointer',
                borderRadius: '3px',
                padding: '0 1px',
                color: 'inherit',
                transition: 'color 0.15s, background 0.15s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-gold)';
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'inherit';
                e.currentTarget.style.textDecoration = 'none';
              }}
              title="클릭하여 단어 뜻 보기"
            >
              {token}
            </span>
          );
        })}
      </span>
    );
  };

  const bulletinContext = location.state?.fromBulletin
    ? { bulletinId: location.state.bulletinId || null, bulletinTitle: location.state.bulletinTitle || '주일 주보' }
    : null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '1040px', margin: '0 auto', paddingBottom: '3rem' }}>

      {/* 주보 예배 순서에서 본문 보기로 진입한 경우 원클릭 복귀 배너 */}
      {bulletinContext && (
        <button
          type="button"
          onClick={() => navigate('/bulletin', { state: { reopenBulletinId: bulletinContext.bulletinId } })}
          style={{
            width: '100%',
            marginBottom: '0.9rem',
            padding: '10px 14px',
            borderRadius: '14px',
            border: '1px solid rgba(212,175,55,0.45)',
            background: 'linear-gradient(135deg, rgba(212,175,55,0.16), rgba(212,175,55,0.06))',
            color: 'var(--accent-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.88rem',
            textAlign: 'left',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ChevronLeft size={18} />
            <span>방금 보던 주보로 돌아가기</span>
          </span>
          <span style={{ fontSize: '0.75rem', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <FileText size={13} /> 다음 예배 순서 보기
          </span>
        </button>
      )}

      {/* ── Top Nav Bar ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {/* 책 선택 버튼 */}
        <button onClick={() => setShowBookSelector(!showBookSelector)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem',
            borderRadius: '24px', border: '1.5px solid var(--accent-gold)', background: 'var(--glass-bg)',
            color: 'var(--accent-gold)', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer' }}>
          {selectedBook.name} <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>▼</span>
        </button>

        {/* 장 이동 컨트롤 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <button onClick={() => goChapter(-1)} disabled={selectedChapter === 1 || loading} style={navBtn(selectedChapter === 1 || loading)}>
            <ChevronLeft size={18} />
          </button>
          <select value={selectedChapter} onChange={(e) => setSelectedChapter(Number(e.target.value))} disabled={loading}
            style={{ padding: '0.45rem 0.8rem', borderRadius: '18px', border: '1px solid var(--glass-border)',
              background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, cursor: 'pointer', outline: 'none' }}>
            {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => (
              <option key={ch} value={ch}>{ch}장</option>
            ))}
          </select>
          <button onClick={() => goChapter(1)} disabled={selectedChapter === selectedBook.chapters || loading} style={navBtn(selectedChapter === selectedBook.chapters || loading)}>
            <ChevronRight size={18} />
          </button>
        </div>

        {/* 폰트 크기 */}
        <div style={{ display: 'flex', gap: '0.3rem' }}>
          {['A-', 'A+'].map((lbl, i) => (
            <button key={lbl} onClick={() => setFontSize((f) => Math.max(0.85, Math.min(2.0, +(f + (i === 0 ? -0.1 : 0.1)).toFixed(2))))}
              style={{ padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)',
                background: 'var(--glass-bg)', color: 'var(--text-secondary)', fontWeight: 800, cursor: 'pointer', fontSize: '0.82rem' }}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* ── 🌐 영어 성경 학습 툴바 (베스트 한/영 대조 모드) ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '1.2rem',
        padding: '10px 14px',
        borderRadius: '16px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--glass-border)'
      }}>
        {/* 언어 모드 탭 (한글 / 한·영 대조 / 영어만) */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {[
            { mode: 'korean', label: '🇰🇷 한글' },
            { mode: 'parallel', label: '🌐 한/영 대조' },
            { mode: 'english', label: '🇺🇸 영어' }
          ].map(tab => (
            <button
              key={tab.mode}
              onClick={() => setLanguageMode(tab.mode)}
              style={{
                padding: '6px 12px',
                borderRadius: '10px',
                border: 'none',
                background: languageMode === tab.mode ? 'var(--accent-gold)' : 'transparent',
                color: languageMode === tab.mode ? '#1a1a2e' : 'var(--text-secondary)',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 영어 번역본 선택기 (NIV / NLT / ESV / KJV) */}
        {languageMode !== 'korean' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>버전:</span>
            <select
              value={englishTranslation}
              onChange={(e) => setEnglishTranslation(e.target.value)}
              style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--glass-border)',
                color: 'var(--accent-gold)',
                borderRadius: '8px',
                padding: '4px 8px',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {ENGLISH_TRANSLATIONS.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* ── Book Selector ── */}
      <AnimatePresence>
        {showBookSelector && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="glass-card" style={{ marginBottom: '1.5rem', padding: '1.5rem', borderRadius: '20px' }}>
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input value={bookSearch} onChange={(e) => setBookSearch(e.target.value)} placeholder="책 이름 검색 (예: 창, 시편, 요한)"
                style={{ width: '100%', padding: '0.65rem 1rem 0.65rem 2.5rem', borderRadius: '20px',
                  border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)', outline: 'none', fontSize: '0.9rem' }} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              {[['old', '📜 구약 (39권)'], ['new', '✝️  신약 (27권)']].map(([val, lbl]) => (
                <button key={val} onClick={() => setActiveTestament(val)}
                  style={{ padding: '0.4rem 1.2rem', borderRadius: '20px', border: '1px solid var(--glass-border)',
                    background: activeTestament === val ? 'var(--accent-gold)' : 'var(--glass-bg)',
                    color: activeTestament === val ? '#1a1a2e' : 'var(--text-secondary)',
                    fontWeight: 700, cursor: 'pointer', fontSize: '0.88rem', transition: 'all 0.2s' }}>
                  {lbl}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))', gap: '0.45rem',
              maxHeight: '260px', overflowY: 'auto', paddingRight: '0.3rem' }}>
              {filteredBooks.map((book) => (
                <button key={book.id} onClick={() => handleBookSelect(book)}
                  style={{ padding: '0.5rem 0.2rem', borderRadius: '10px',
                    border: selectedBook.id === book.id ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)',
                    background: selectedBook.id === book.id ? 'rgba(196,164,132,0.18)' : 'var(--glass-bg)',
                    color: selectedBook.id === book.id ? 'var(--accent-gold)' : 'var(--text-primary)',
                    cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600, textAlign: 'center',
                    transition: 'all 0.2s', fontFamily: 'var(--font-serif)', lineHeight: 1.3 }}>
                  {book.shortName}<br />
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>{book.chapters}장</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bible Text Area (여백 최적화로 가로폭 넉넉하게 확장) ── */}
      <div className="glass-card" style={{ padding: 'clamp(0.85rem, 2.5vw, 1.8rem) clamp(0.6rem, 2vw, 1.5rem)', minHeight: '400px', borderRadius: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
          <h2 className="serif-font" style={{ color: 'var(--accent-gold)', fontSize: 'clamp(1.4rem, 3.5vw, 2rem)', marginBottom: '0.6rem' }}>
            {selectedBook.name} {selectedChapter}장
          </h2>

          {/* 🎧 성경 듣기 컨트롤 영역 (유튜브 PRS 통독 + AI 연속 낭독) */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
            {/* 1. 공동체성경읽기(PRS) 유튜브 듣기 */}
            {(() => {
              const yt = getYouTubeUrl(selectedBook.id, selectedBook.name, selectedChapter);
              const isEmbeddable = yt.type === 'video' || yt.type === 'playlist';
              const isActive = playingVideo?.embedId === yt.embedId;

              return isEmbeddable ? (
                <button
                  onClick={() => {
                    stopChapterTTS();
                    setPlayingVideo(isActive ? null : yt);
                  }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.45rem 1rem', borderRadius: '20px',
                    background: isActive ? '#cc0000' : 'linear-gradient(135deg, #FF0000, #cc0000)',
                    color: '#fff',
                    border: 'none', cursor: 'pointer',
                    fontSize: '0.82rem', fontWeight: 700,
                    boxShadow: isActive ? '0 0 12px rgba(255,0,0,0.5)' : 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  <PlayCircle size={15} />
                  {isActive ? '플레이어 닫기' : `🔴 PRS 통독 오디오`}
                </button>
              ) : (
                <a href={yt.url} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.45rem 1rem', borderRadius: '20px',
                    background: 'rgba(255,0,0,0.12)',
                    color: '#FF4444',
                    border: '1px solid rgba(255,0,0,0.3)',
                    fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none',
                  }}
                >
                  <PlayCircle size={15} /> PRS 영상 검색
                </a>
              );
            })()}

            {/* 2. AI 전체 장 연속 낭독 (한글 / 영어) */}
            <button
              onClick={() => startChapterTTS(languageMode === 'english' ? 'en' : 'ko')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.45rem 1rem', borderRadius: '20px',
                background: isReadingChapter 
                  ? 'rgba(239, 68, 68, 0.2)' 
                  : 'rgba(212, 175, 55, 0.15)',
                color: isReadingChapter ? '#ef4444' : 'var(--accent-gold)',
                border: isReadingChapter ? '1px solid #ef4444' : '1px solid rgba(212, 175, 55, 0.4)',
                cursor: 'pointer',
                fontSize: '0.82rem', fontWeight: 800,
                transition: 'all 0.2s'
              }}
            >
              {isReadingChapter ? (
                <>
                  <VolumeX size={15} /> 낭독 중지 ({readingVerseNum ? `${readingVerseNum}절` : '재생 중'})
                </>
              ) : (
                <>
                  <Volume2 size={15} /> 🔊 {languageMode === 'english' ? '영어 낭독' : '전체 낭독'}
                </>
              )}
            </button>

            {/* 3. 성우 · 속도 · 톤 선택 버튼 */}
            <button
              type="button"
              onClick={() => setShowVoiceSettings(s => !s)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.45rem 0.9rem', borderRadius: '20px',
                background: showVoiceSettings ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                color: showVoiceSettings ? '#7dd3fc' : 'var(--text-secondary)',
                border: showVoiceSettings ? '1px solid rgba(56, 189, 248, 0.45)' : '1px solid var(--glass-border)',
                cursor: 'pointer',
                fontSize: '0.8rem', fontWeight: 700,
                transition: 'all 0.2s'
              }}
            >
              <Sliders size={14} /> 성우 · 톤 ({ttsSettings.rate.toFixed(2)}x)
            </button>
          </div>

          {showVoiceSettings && (() => {
            const activeLang = languageMode === 'english' ? 'en' : 'ko';
            const langVoices = getVoicesForLang(availableVoices, activeLang);
            const activePresetObj = TTS_PRESETS.find((p) => p.id === ttsSettings.preset);
            const selectedUri = activeLang === 'en' ? ttsSettings.voiceEn : ttsSettings.voiceKo;
            const currentVoiceObj = pickBestVoice(
              availableVoices,
              activeLang,
              selectedUri,
              activePresetObj?.preferredGender || 'any'
            );
            return (
              <div
                style={{
                  textAlign: 'left',
                  margin: '0 auto 0.9rem',
                  maxWidth: '560px',
                  padding: '0.9rem 1rem',
                  borderRadius: '14px',
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: '1px solid rgba(125, 211, 252, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#e0f2fe' }}>
                    🎙️ {activeLang === 'en' ? '영어' : '한국어'} 성우 및 음색 설정
                  </span>
                  <button
                    type="button"
                    onClick={playVoiceSample}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      border: '1px solid rgba(52, 211, 153, 0.4)',
                      background: isPreviewingVoice ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.16)',
                      color: isPreviewingVoice ? '#f87171' : '#34d399',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {isPreviewingVoice ? <VolumeX size={12} /> : <Play size={12} />}
                    {isPreviewingVoice ? '미리듣기 중지' : '샘플 미리듣기'}
                  </button>
                </div>

                {/* 음색 프리셋 */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {TTS_PRESETS.map((p) => {
                    const active = ttsSettings.preset === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSelectTtsPreset(p)}
                        style={{
                          padding: '5px 10px',
                          borderRadius: '14px',
                          border: active ? '1px solid #38bdf8' : '1px solid var(--glass-border)',
                          background: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.04)',
                          color: active ? '#e0f2fe' : 'var(--text-secondary)',
                          fontSize: '0.74rem',
                          fontWeight: active ? 700 : 500,
                          cursor: 'pointer',
                        }}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>

                {/* 기기 성우 직접 선택 */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    성우 목소리 선택 ({langVoices.length}개 감지됨)
                  </label>
                  <select
                    value={currentVoiceObj?.voiceURI || ''}
                    onChange={(e) => {
                      const uri = e.target.value;
                      if (activeLang === 'en') updateTtsSetting({ voiceEn: uri });
                      else updateTtsSetting({ voiceKo: uri });
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--text-primary)',
                      fontSize: '0.8rem',
                    }}
                  >
                    {langVoices.length === 0 ? (
                      <option value="">브라우저 기본 {activeLang === 'en' ? '영어' : '한국어'} 음성</option>
                    ) : (
                      langVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {formatVoiceLabel(v)}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                {/* 속도 · 음높이 미세 조절 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                      <span>낭독 속도</span>
                      <strong style={{ color: '#e0f2fe' }}>{ttsSettings.rate.toFixed(2)}x</strong>
                    </div>
                    <input
                      type="range"
                      min="0.65"
                      max="1.40"
                      step="0.02"
                      value={ttsSettings.rate}
                      onChange={(e) => updateTtsSetting({ rate: parseFloat(e.target.value), preset: 'custom' })}
                      style={{ width: '100%', accentColor: '#38bdf8' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                      <span>목소리 톤 (높낮이)</span>
                      <strong style={{ color: '#e0f2fe' }}>{ttsSettings.pitch.toFixed(2)}</strong>
                    </div>
                    <input
                      type="range"
                      min="0.75"
                      max="1.25"
                      step="0.02"
                      value={ttsSettings.pitch}
                      onChange={(e) => updateTtsSetting({ pitch: parseFloat(e.target.value), preset: 'custom' })}
                      style={{ width: '100%', accentColor: '#38bdf8' }}
                    />
                  </div>
                </div>

                {langVoices.length <= 1 && (
                  <p style={{ margin: 0, fontSize: '0.72rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    💡 현재 브라우저에서는 기본 성우 1종만 제공됩니다. <strong>Microsoft Edge</strong>나 최신 스마트폰 브라우저로 접속하시면 남·여 AI(Natural) 성우 여러 명을 무료로 선택할 수 있으며, 지금 브라우저에서도 위의 <strong>남성/여성 톤 프리셋·높낮이</strong>로 목소리를 조절할 수 있습니다.
                  </p>
                )}
              </div>
            );
          })()}

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: 0 }}>
            {loading ? '말씀을 불러오는 중...' : verses.length > 0 
              ? `총 ${verses.length}절 · ${languageMode === 'korean' ? '개역한글판' : `${englishTranslation} 대조`} · 구절 클릭 시 하이라이트/즐겨찾기` 
              : ''}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '5rem 0', gap: '1.5rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent-gold)', animation: 'spin 0.9s linear infinite' }} />
            <p style={{ color: 'var(--text-secondary)' }}>{selectedBook.name} {selectedChapter}장 로딩 중...</p>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <AlertTriangle size={36} color="#e53e3e" style={{ margin: '0 auto 1rem' }} />
            <p style={{ color: '#e53e3e', fontWeight: 600, marginBottom: '0.5rem' }}>말씀을 불러올 수 없습니다</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>{error}</p>
            <button onClick={() => loadChapter(selectedBook.id, selectedChapter)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 2rem',
                borderRadius: '30px', border: '1px solid var(--accent-gold)', background: 'transparent',
                color: 'var(--accent-gold)', cursor: 'pointer', fontWeight: 600 }}>
              <RefreshCw size={16} /> 다시 시도
            </button>
          </div>
        )}

        {/* Verses 목록 */}
        {!loading && !error && verses.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: languageMode === 'parallel' ? '0.6rem' : '0.1rem' }}>
            {verses.map((v) => {
              const ref = `${selectedBook.shortName} ${selectedChapter}:${v.verse}`;
              const fullRef = `${selectedBook.name} ${selectedChapter}:${v.verse}`;
              const isSelected = !!selectedVerses[ref];
              const memorizedKey = memorized && (memorized[ref] ? ref : memorized[fullRef] ? fullRef : null);
              const engItem = englishVerses.find(ev => Number(ev.verse) === Number(v.verse));
              const engText = engItem?.text || '';
              const isCurrentReading = readingVerseNum === v.verse;

              return (
                <div
                  key={v.verse}
                  id={`verse-${v.verse}`}
                  onClick={() => handleVerseClick(v)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'clamp(1.6rem, 4vw, 2.0rem) 1fr',
                    alignItems: 'baseline',
                    gap: '0',
                    padding: languageMode === 'parallel' ? '0.65rem 0.25rem' : '0.45rem 0.2rem',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    background: isCurrentReading
                      ? 'rgba(212, 175, 55, 0.22)'
                      : highlights[ref] || (isSelected ? 'rgba(196,164,132,0.12)' : 'transparent'),
                    border: isCurrentReading
                      ? '1px solid var(--accent-gold)'
                      : `1px solid ${isSelected ? 'var(--accent-gold)' : 'transparent'}`,
                    boxShadow: isCurrentReading ? '0 0 12px rgba(212, 175, 55, 0.25)' : 'none',
                    transition: 'all 0.25s ease',
                  }}>
                  {/* 절 번호 */}
                  <span style={{
                    color: 'rgba(196,164,132,0.85)',
                    fontWeight: 800,
                    fontSize: `${fontSize * 0.75}rem`,
                    lineHeight: `${fontSize * 2.1}rem`,
                    textAlign: 'right',
                    paddingRight: '0.45rem',
                    fontStyle: 'normal',
                    userSelect: 'none',
                    flexShrink: 0,
                  }}>
                    {v.verse}
                  </span>

                  {/* 본문 (한글 & 영어가 화면 우측 끝까지 100% 가로폭을 시원하게 채움) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0, width: '100%' }}>
                    {/* 한글 본문 */}
                    {languageMode !== 'english' && (
                      <span
                        className="serif-font"
                        style={{
                          fontSize: `${fontSize}rem`,
                          lineHeight: 2.05,
                          wordBreak: 'keep-all',
                          overflowWrap: 'break-word',
                          letterSpacing: '0.01em',
                          color: 'var(--text-primary)',
                          userSelect: 'text',
                        }}>
                        {v.text}
                        {memorizedKey && (
                          <span style={{
                            fontSize: '0.68rem',
                            background: 'rgba(212,175,55,0.15)',
                            color: 'var(--accent-gold)',
                            borderRadius: '4px',
                            padding: '1px 5px',
                            marginLeft: '6px',
                            fontWeight: 700,
                            verticalAlign: 'middle'
                          }}>
                            ✓ 암송
                          </span>
                        )}
                      </span>
                    )}

                    {/* 영어 본문 (100% 온전한 가로폭 + 인라인 미니멀 스피커) */}
                    {languageMode !== 'korean' && (
                      <div style={{
                        width: '100%',
                        marginTop: languageMode === 'parallel' ? '4px' : '0',
                        lineHeight: 1.85,
                      }}>
                        {engText ? (
                          renderEnglishText(engText, v.verse)
                        ) : (
                          <div style={{ fontSize: '0.82rem', color: 'rgba(212,175,55,0.7)', fontStyle: 'italic', padding: '2px 0' }}>
                            {languageMode === 'english' ? (
                              <>
                                <span style={{ color: 'var(--text-secondary)', marginRight: '6px' }}>({v.text})</span>
                                <span style={{ fontSize: '0.74rem' }}>[영어 번역 불러오는 중...]</span>
                              </>
                            ) : (
                              <span>(영어 대역 번역 로딩 중...)</span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 영어 단어 사전 툴팁 팝업 모달 ── */}
      <AnimatePresence>
        {activeWordData && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            style={{
              position: 'fixed',
              bottom: 'calc(var(--bottomnav-height, 64px) + 24px)',
              left: '16px',
              right: '16px',
              margin: '0 auto',
              zIndex: 99999,
              maxWidth: '440px',
              width: 'auto',
              background: 'var(--bg-secondary)',
              border: '2px solid var(--accent-gold)',
              borderRadius: '20px',
              padding: '16px 18px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
              color: 'var(--text-primary)',
              boxSizing: 'border-box'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                  {activeWordData.word}
                </span>
                {activeWordData.phon && (
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {activeWordData.phon}
                  </span>
                )}
                {activeWordData.pos && (
                  <span style={{ fontSize: '0.7rem', background: 'rgba(212,175,55,0.15)', color: 'var(--accent-gold)', padding: '1px 6px', borderRadius: '4px' }}>
                    {activeWordData.pos}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {/* 단어 발음 듣기 */}
                <button
                  onClick={() => speakEnglishVerse(activeWordData.word, 'word')}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '6px',
                    color: 'var(--text-primary)',
                    padding: '4px 8px',
                    fontSize: '0.74rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <Volume2 size={13} /> 발음
                </button>

                <button
                  onClick={() => setActiveWordData(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
              💡 {activeWordData.mean}
            </div>

            {activeWordData.desc && (
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, wordBreak: 'keep-all' }}>
                {activeWordData.desc}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bottom Action Toolbar (선택된 구절 있을 때: 접기 시 선택은 유지, '선택 해제'로 완전 해제) ── */}
      <AnimatePresence>
        {selectedCount > 0 && !isSelectionMenuHidden && (
          <div
            key="selection-menu-full-wrap"
            style={{
              position: 'fixed',
              left: 0,
              right: 0,
              bottom: 'calc(var(--bottomnav-height, 64px) + 12px)',
              zIndex: 1000,
              display: 'flex',
              justifyContent: 'center',
              padding: '0 12px',
              pointerEvents: 'none',
            }}
          >
            <motion.div
              key="selection-menu-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              style={{
                pointerEvents: 'auto',
                background: 'color-mix(in srgb, var(--bg-secondary) 94%, transparent)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(212, 175, 55, 0.32)',
                borderRadius: '20px',
                padding: '11px 13px',
                boxShadow: '0 14px 36px rgba(0, 0, 0, 0.48)',
                width: '100%',
                maxWidth: '440px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
            {/* 1행: 선택 구절 배지 + 형광펜 + 선택 해제 + 메뉴 숨기기(X) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <span style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#1a1400',
                  background: 'var(--accent-gold)',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  whiteSpace: 'nowrap',
                }}>
                  {selectedCount}절 선택
                </span>

                {/* 하이라이트 색상 */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '3px 7px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)',
                }}>
                  {HIGHLIGHT_COLORS.map(hc => (
                    <button
                      key={hc.name}
                      onClick={() => {
                        Object.keys(selectedVerses).forEach(r => toggleHighlight(r, hc.color));
                        clearSelectedVerses();
                      }}
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: hc.color,
                        border: '1px solid rgba(255,255,255,0.28)',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                      title={`${hc.name} 하이라이트`}
                    />
                  ))}
                  <button
                    onClick={() => {
                      Object.keys(selectedVerses).forEach(r => removeHighlight(r));
                      clearSelectedVerses();
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-secondary)',
                      cursor: 'pointer',
                      padding: '1px 2px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    title="하이라이트 지우기"
                  >
                    <Eraser size={14} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                <button
                  type="button"
                  onClick={clearSelectedVerses}
                  style={{
                    padding: '4px 9px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  선택 해제
                </button>
                <button
                  type="button"
                  onClick={() => setIsSelectionMenuHidden(true)}
                  title="선택은 유지하고 메뉴만 숨기기"
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.06)',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* 2행: 정돈된 3x2 기능 버튼 그리드 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '6px',
            }}>
              <button
                type="button"
                onClick={handleFavoriteSelected}
                style={{
                  padding: '8px 6px',
                  borderRadius: '11px',
                  background: 'rgba(244,63,94,0.14)',
                  color: '#fb7185',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  border: '1px solid rgba(244,63,94,0.3)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                <Heart size={13} fill="#fb7185" /> 즐겨찾기
              </button>
              <button
                type="button"
                onClick={handleWriteDevotion}
                style={{
                  padding: '8px 6px',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, var(--accent-gold), #c99a1e)',
                  color: '#1a1400',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                <Edit3 size={13} /> 묵상 쓰기
              </button>
              <button
                type="button"
                onClick={handleMakeCard}
                style={{
                  padding: '8px 6px',
                  borderRadius: '11px',
                  background: 'rgba(255,255,255,0.07)',
                  color: 'var(--text-primary)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  border: '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                <Image size={13} /> 말씀 카드
              </button>
              <button
                type="button"
                onClick={handleMemorize}
                style={{
                  padding: '8px 6px',
                  borderRadius: '11px',
                  background: 'rgba(255,255,255,0.07)',
                  color: 'var(--text-primary)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  border: '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                <Brain size={13} /> 암송 훈련
              </button>
              <button
                type="button"
                onClick={handleSpeakSelected}
                style={{
                  padding: '8px 6px',
                  borderRadius: '11px',
                  background: isReadingChapter && ttsMode === 'selected'
                    ? 'rgba(239, 68, 68, 0.2)'
                    : 'rgba(16, 185, 129, 0.14)',
                  color: isReadingChapter && ttsMode === 'selected' ? '#f87171' : '#34d399',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  border: `1px solid ${isReadingChapter && ttsMode === 'selected' ? 'rgba(239, 68, 68, 0.42)' : 'rgba(16, 185, 129, 0.34)'}`,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                {isReadingChapter && ttsMode === 'selected' ? <VolumeX size={13} /> : <Volume2 size={13} />}
                {isReadingChapter && ttsMode === 'selected' ? '낭독 중지' : '말씀 듣기'}
              </button>
              <button
                type="button"
                onClick={() => setShowRelatedModal(true)}
                style={{
                  padding: '8px 6px',
                  borderRadius: '11px',
                  background: 'rgba(59, 130, 246, 0.14)',
                  color: '#60a5fa',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  border: '1px solid rgba(59, 130, 246, 0.34)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap',
                }}
              >
                <Video size={13} /> 관련 말씀
              </button>
            </div>
            </motion.div>
          </div>
        )}

        {/* ── 메뉴만 숨긴 상태일 때: 우측 하단 초소형 미니 칩 (구절 선택 유지 + 메뉴 재열기/해제) ── */}
        {selectedCount > 0 && isSelectionMenuHidden && (
          <motion.div
            key="selection-menu-mini"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{
              position: 'fixed',
              bottom: 'calc(var(--bottomnav-height, 64px) + 14px)',
              right: '14px',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              background: 'color-mix(in srgb, var(--bg-secondary) 94%, transparent)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '999px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.42)',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => setIsSelectionMenuHidden(false)}
              style={{
                padding: '7px 12px',
                background: 'none',
                border: 'none',
                color: 'var(--accent-gold)',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Sparkles size={13} /> {selectedCount}절 선택됨 · 메뉴
            </button>
            <button
              type="button"
              onClick={clearSelectedVerses}
              title="선택 구절 모두 해제"
              style={{
                padding: '7px 10px 7px 6px',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderLeft: '1px solid var(--glass-border)',
                color: 'var(--text-secondary)',
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              해제
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 관련 말씀 영상 모달 ── */}
      <AnimatePresence>
        {showRelatedModal && (() => {
          const selectedNums = Object.values(selectedVerses).map(v => Number(v.verse)).sort((a, b) => a - b);
          const relatedList = findRelatedSermons(allSermons, selectedBook, selectedChapter, selectedNums, BIBLE_BOOKS);
          const prsYt = getYouTubeUrl(selectedBook.id, selectedBook.name, selectedChapter);
          const prsEmbeddable = prsYt.type === 'video' || prsYt.type === 'playlist';
          const verseLabel = selectedNums.length > 0
            ? (selectedNums.length === 1 ? `${selectedNums[0]}절` : `${selectedNums[0]}~${selectedNums[selectedNums.length - 1]}절`)
            : '';

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRelatedModal(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 10000,
                background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
              }}
            >
              <motion.div
                initial={{ scale: 0.95, y: 18 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 18 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%', maxWidth: '520px', maxHeight: '85vh',
                  background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
                  borderRadius: '20px', display: 'flex', flexDirection: 'column', overflow: 'hidden',
                  boxShadow: '0 24px 48px rgba(0,0,0,0.5)'
                }}
              >
                <div style={{
                  padding: '16px 20px', borderBottom: '1px solid var(--glass-border)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px'
                }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                      📺 관련 말씀 영상
                    </span>
                    <h3 style={{ margin: '2px 0 0', fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {selectedBook.name} {selectedChapter}장 {verseLabel}
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowRelatedModal(false)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px' }}
                  >
                    <X size={20} />
                  </button>
                </div>

                <div style={{ padding: '16px 18px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* 1. 화도벧엘교회 관련 설교 */}
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '8px' }}>
                      ⛪ 화도벧엘교회 관련 설교
                    </div>
                    {relatedList.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {relatedList.map(({ sermon, matchBadge, videoInfo }) => (
                          <div
                            key={sermon.id}
                            style={{
                              padding: '12px 14px',
                              borderRadius: '14px',
                              background: 'rgba(255,255,255,0.03)',
                              border: '1px solid var(--glass-border)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' }}>
                              <span style={{
                                fontSize: '0.7rem', fontWeight: 800, padding: '2px 7px', borderRadius: '8px',
                                background: videoInfo ? 'rgba(239, 68, 68, 0.16)' : 'rgba(212, 175, 55, 0.14)',
                                color: videoInfo ? '#f87171' : 'var(--accent-gold)'
                              }}>
                                {matchBadge}
                              </span>
                              {sermon.date && (
                                <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{sermon.date}</span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                              {sermon.title}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                              {sermon.scripture}{sermon.preacher ? ` · ${sermon.preacher}` : ''}
                            </div>
                            <div style={{ display: 'flex', gap: '8px', marginTop: '4px', flexWrap: 'wrap' }}>
                              {videoInfo ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    stopChapterTTS();
                                    setPlayingVideo({
                                      embedId: videoInfo.embedId,
                                      embedUrl: videoInfo.embedUrl,
                                      label: `🎬 ${sermon.title} (${sermon.scripture})`,
                                    });
                                    setShowRelatedModal(false);
                                  }}
                                  style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                                    padding: '6px 12px', borderRadius: '10px', border: 'none',
                                    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                    color: '#fff', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer'
                                  }}
                                >
                                  <Play size={13} fill="#fff" /> 설교 영상 시청
                                </button>
                              ) : null}
                              <button
                                type="button"
                                onClick={() => {
                                  setShowRelatedModal(false);
                                  navigate(`/sermon?id=${sermon.id}`);
                                }}
                                style={{
                                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                                  padding: '6px 12px', borderRadius: '10px',
                                  background: 'rgba(255,255,255,0.07)',
                                  border: '1px solid var(--glass-border)',
                                  color: 'var(--text-primary)', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer'
                                }}
                              >
                                <FileText size={13} /> 설교 요약 보기
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{
                        padding: '12px 14px', borderRadius: '12px',
                        background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--glass-border)',
                        fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55
                      }}>
                        이 말씀과 직접 연결된 교회 등록 설교가 아직 없습니다. 아래 말씀 영상이나 유튜브 설교 검색으로 바로 시청하실 수 있습니다.
                      </div>
                    )}
                  </div>

                  {/* 2. 해당 장 말씀 영상 (PRS) 및 유튜브 설교 검색 */}
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#60a5fa', marginBottom: '8px' }}>
                      🎬 말씀 영상 바로 보기
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {prsEmbeddable ? (
                        <button
                          type="button"
                          onClick={() => {
                            stopChapterTTS();
                            setPlayingVideo(prsYt);
                            setShowRelatedModal(false);
                          }}
                          style={{
                            width: '100%', padding: '11px 14px', borderRadius: '12px',
                            background: 'rgba(239, 68, 68, 0.12)',
                            border: '1px solid rgba(239, 68, 68, 0.35)',
                            color: '#f87171', fontSize: '0.85rem', fontWeight: 800,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <PlayCircle size={16} /> {selectedBook.name} {selectedChapter}장 공동체성경읽기 (PRS) 영상 시청
                          </span>
                          <Play size={14} />
                        </button>
                      ) : null}

                      <a
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${selectedBook.name} ${selectedChapter}장 설교`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: '100%', padding: '10px 14px', borderRadius: '12px',
                          background: 'rgba(59, 130, 246, 0.1)',
                          border: '1px solid rgba(59, 130, 246, 0.3)',
                          color: '#60a5fa', fontSize: '0.84rem', fontWeight: 700,
                          textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          boxSizing: 'border-box'
                        }}
                      >
                        <span>🔍 유튜브에서 &lsquo;{selectedBook.name} {selectedChapter}장&rsquo; 설교 영상 찾기</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ── YouTube Player (PRS & 관련 말씀 영상) ── */}
      {playingVideo && (
        <BiblePlayer
          video={playingVideo}
          onClose={() => setPlayingVideo(null)}
          bookName={selectedBook.name}
          chapter={selectedChapter}
        />
      )}
    </motion.div>
  );
};

export default Read;

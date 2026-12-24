import React, { useState, useEffect, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation, useNavigationType } from 'react-router-dom';
import { Music, FileImage, Upload, Calendar, ZoomIn, ZoomOut, X, ChevronLeft, Edit, Plus, Trash2, Save, FileText, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { db } from '../services/firebase';
import { collection, addDoc, onSnapshot, orderBy, query, serverTimestamp, deleteDoc, doc, updateDoc, setDoc } from 'firebase/firestore';
import { uploadBulletinImageToGitHub } from '../services/githubUploadService';
import { UserContext } from '../context/UserContext';
import { BIBLE_BOOKS } from '../data/bibleData';
import { TONGL_HYMNS } from '../data/hymnsData';
import { WORSHIP_CREEDS, RESPONSIVE_READINGS } from '../data/worshipTextsData';
import { CCM_LYRICS, CCM_SCORES, CCM_COLLECTION_PATH, findCcmMatch, getAllCcmSuggestionTitles, resolveCcmSongs, normalizeCcmKey } from '../data/ccmLyricsData';
import { matchWorshipOrderTarget } from '../utils/worshipHelpers';

const STATIC_INFO = {
  basicLife: [
    "온전한 주일 성수 (출 20:8 ~ 11)",
    "온전한 십일조 (말 3:7 ~ 10)",
    "매일 성경읽기 (행 17:11)",
    "매일 기도하기 (살전 5:17)",
    "매일 전도하기 (행 5:42)"
  ],
  prayers: [
    "① 목사님을 위해 기도하자",
    "② 전교인 주일 성수하기 위해 기도하자",
    "③ 전교인 십일조 생활하기 위해 기도하자",
    "④ 교회부흥과 영,혼의 성장을 위해 기도하자",
    "⑤ 세계선교 및 나라와 민족을 위해 기도하자"
  ],
  branches: [
    { name: "비난고난벧엘교회", pastor: "June Pastor" },
    { name: "팔라완벧엘교회", pastor: "Kenniel Pastor" },
    { name: "나보타스벧엘교회", pastor: "Predley Pastor" }
  ],
  schedule: [
    { type: "예배", time: "매일오전 5시", name: "새벽 기도회", place: "본당 예배실" },
    { type: "예배", time: "주일오전 9/30", name: "유치부 예배", place: "주일학교 기관실" },
    { type: "예배", time: "주일오전 9, 1시", name: "유,초등부예배", place: "주일학교 기관실" },
    { type: "예배", time: "주일오전 11시", name: "주일 낮 예배", place: "본당 예배실" },
    { type: "예배", time: "주일오후 1시", name: "주일 오후 예배", place: "본당 예배실" },
    { type: "예배", time: "화요일오후 2시", name: "여호와닛시기도회", place: "김남숙권사님가정" },
    { type: "모임", time: "수요일오전11시", name: "수요 기도회", place: "본당 예배실" },
    { type: "모임", time: "셋째주오전예배후", name: "권사특별기도회", place: "4층 친교실" },
    { type: "모임", time: "금요일오후 9시", name: "철야 기도회", place: "본당 예배실" },
    { type: "모임", time: "주일오전예배후", name: "요셉청년부 예배", place: "요셉 기관실" },
    { type: "모임", time: "주일오전에 예배후", name: "에스겔학생부 예배", place: "에스겔 기관실" }
  ]
};

const DEFAULT_WORSHIP_ORDER = [
  { type: "※ 목도", content: "", leader: "다같이" },
  { type: "경시 묵상", content: "", leader: "사회자" },
  { type: "기원", content: "", leader: "사회자" },
  { type: "※ 찬송", content: "27(27)", leader: "다같이" },
  { type: "※ 교독문", content: "24. 시편 100편", leader: "사회와 회중" },
  { type: "※ 신앙 고백", content: "사도신경", leader: "다같이" },
  { type: "찬송", content: "319(129)", leader: "다같이" },
  { type: "기도", content: "", leader: "다같이" },
  { type: "성경 봉독", content: "요 3:1-2-4", leader: "사회자" },
  { type: "찬송", content: "458(405)", leader: "다같이" },
  { type: "말씀 선포", content: "\"하나님의 관심\"", leader: "김석주 목사" },
  { type: "찬송", content: "427(191)", leader: "다같이" },
  { type: "헌금", content: "376(595)", leader: "헌금 위원" },
  { type: "헌금 기도", content: "", leader: "김석주 목사" },
  { type: "광고", content: "", leader: "사회자" },
  { type: "환영식", content: "", leader: "사회자" },
  { type: "※ 송영", content: "\"1\"", leader: "다같이" },
  { type: "※ 축도", content: "", leader: "김석주 목사" }
];

const DEFAULT_NEWS = [
  "환영 | 우리 교회에 처음 나오신 분들을 진심으로 환영합니다.",
  "\"전도하고, 전도하는 전도하는 전도하는 기쁨이 됩시다.\"",
  "8월은 \"영적수련의 달\"입니다. 기도와말씀으로 뜨겁게 지키바랍니다.",
  "이번주 \"나보타스밴드\" 정기기도회가 있습니다. (월:9일,10일)"
];

const DEFAULT_AFTERNOON_ORDER = [
  { type: "속도믵기도", content: "", leader: "다같이" },
  { type: "사례", content: "", leader: "사회자" },
  { type: "창송", content: "", leader: "다같이" },
  { type: "기도", content: "", leader: "" },
  { type: "성경 봉독", content: "", leader: "사회자" },
  { type: "창송", content: "", leader: "다같이" },
  { type: "말씀 선포", content: "", leader: "김석주 목사" },
  { type: "헌금", content: "", leader: "헌금 위원" },
  { type: "광고", content: "", leader: "사회자" },
  { type: "※ 송영", content: "\"1\"", leader: "다같이" },
  { type: "※ 축도", content: "", leader: "김석주 목사" }
];

// 모바일 대용량 사진 업로드 최적화용 브라우저 내 리사이징 압축
async function compressImageFile(file, maxDim = 1440, quality = 0.85) {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      const objUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objUrl);
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => resolve(blob || file),
          'image/jpeg',
          quality
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(objUrl);
        resolve(file);
      };
      img.src = objUrl;
    } catch {
      resolve(file);
    }
  });
}

export default function Bulletin() {
  const { currentUser, isAdmin, showToast } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();
  const [bulletins, setBulletins] = useState([]);
  const bulletinModalRef = useRef(null);
  const pendingReopenIdRef = useRef(
    location.state?.reopenBulletinId ||
    (navigationType === 'POP' ? sessionStorage.getItem('active_bulletin_id') : null)
  );
  
  // UI State
  const [isUploadMode, setIsUploadMode] = useState(false);
  const [selectedBulletin, setSelectedBulletin] = useState(null); // Digital view
  const [selectedImage, setSelectedImage] = useState(null); // Legacy image view
  const [bulletinZoom, setBulletinZoom] = useState(0.4); // Zoom control (default: smallest = 0.4)
  
  // New Bulletin Form State
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [worshipOrder, setWorshipOrder] = useState([...DEFAULT_WORSHIP_ORDER]);
  const [news, setNews] = useState([...DEFAULT_NEWS]);
  const [newsSubtitle, setNewsSubtitle] = useState(''); // 교회 소식 부제목/공지 문구
  const [newsImageFile, setNewsImageFile] = useState(null); // 교회 소식 이미지 (새로 첨부한 파일)
  const [editingNewsImageUrl, setEditingNewsImageUrl] = useState(null); // 수정 시 기존 첨부 이미지 URL 유지
  const [includeAfternoon, setIncludeAfternoon] = useState(false); // 오후 예배 포함 여부
  const [afternoonOrder, setAfternoonOrder] = useState([...DEFAULT_AFTERNOON_ORDER]); // 주일 오후 예배 순서
  const [prepSongs, setPrepSongs] = useState([]); // 예배 전 준비찬양 리스트 [{ title, lyrics }]
  const [customCcms, setCustomCcms] = useState([]); // Firestore 저장 사용자 CCM 가사 목록
  const [ccmModal, setCcmModal] = useState(null); // CCM 가사/악보 뷰어 모달 { header, songs, activeIdx }
  const [ccmTab, setCcmTab] = useState('auto'); // 'auto' | 'score' | 'lyrics'
  const [ccmScoreZoom, setCcmScoreZoom] = useState(false);
  const [ccmFontSize, setCcmFontSize] = useState(17);
  const [isEditingCcm, setIsEditingCcm] = useState(false);
  const [editingCcmLyrics, setEditingCcmLyrics] = useState('');
  const [savingCcm, setSavingCcm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingBulletin, setEditingBulletin] = useState(null); // 수정 중인 주보 ID

  // 주보 실제 날짜(date) 파싱 헬퍼 함수
  const parseBulletinDate = (bulletin) => {
    if (bulletin.date) {
      const cleaned = String(bulletin.date).trim();
      let parsed = new Date(cleaned).getTime();
      if (!isNaN(parsed) && parsed > 0) {
        return parsed;
      }
      const match = cleaned.match(/(\d{4})[^\d]+(\d{1,2})[^\d]+(\d{1,2})/);
      if (match) {
        const year = parseInt(match[1], 10);
        const month = parseInt(match[2], 10) - 1;
        const day = parseInt(match[3], 10);
        parsed = new Date(year, month, day).getTime();
        if (!isNaN(parsed) && parsed > 0) return parsed;
      }
    }
    if (bulletin.createdAt?.seconds) {
      return bulletin.createdAt.seconds * 1000;
    }
    return 0;
  };

  useEffect(() => {
    const q = query(collection(db, 'bulletins'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(b => !b.isSermon && (b.isDigital || b.imageUrl || b.worshipOrder));

      // 실제 주보 날짜(date) 최신순(내림차순) 정렬, 동일할 경우 생성일시(createdAt) 최신순
      list.sort((a, b) => {
        const timeA = parseBulletinDate(a);
        const timeB = parseBulletinDate(b);
        if (timeB !== timeA) {
          return timeB - timeA;
        }
        const createdA = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0;
        const createdB = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0;
        return createdB - createdA;
      });

      setBulletins(list);

      if (pendingReopenIdRef.current) {
        const target = list.find(b => b.id === pendingReopenIdRef.current && b.isDigital);
        if (target) {
          pendingReopenIdRef.current = null;
          setSelectedBulletin(target);
          sessionStorage.setItem('active_bulletin_id', target.id);
          const savedScroll = parseInt(sessionStorage.getItem('active_bulletin_scroll') || '0', 10);
          if (savedScroll > 0) {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                if (bulletinModalRef.current) {
                  bulletinModalRef.current.scrollTop = savedScroll;
                }
              });
            });
          }
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // 사용자 정의 CCM 가사 구독
  useEffect(() => {
    const qCcm = query(collection(db, ...CCM_COLLECTION_PATH));
    const unsubscribe = onSnapshot(qCcm, (snapshot) => {
      setCustomCcms(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    }, () => {});
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const reopenId = location.state?.reopenBulletinId;
    if (!reopenId) {
      if (navigationType === 'PUSH') {
        sessionStorage.removeItem('active_bulletin_id');
        sessionStorage.removeItem('active_bulletin_scroll');
      }
      return;
    }
    const target = bulletins.find(b => b.id === reopenId && b.isDigital);
    if (target) {
      pendingReopenIdRef.current = null;
      setSelectedBulletin(target);
      sessionStorage.setItem('active_bulletin_id', target.id);
      const savedScroll = parseInt(sessionStorage.getItem('active_bulletin_scroll') || '0', 10);
      if (savedScroll > 0) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (bulletinModalRef.current) {
              bulletinModalRef.current.scrollTop = savedScroll;
            }
          });
        });
      }
    } else {
      pendingReopenIdRef.current = reopenId;
    }
  }, [location.state, navigationType, bulletins]);

  const handleOpenBulletin = (bulletin) => {
    if (bulletin.isDigital) {
      sessionStorage.setItem('active_bulletin_id', bulletin.id);
      sessionStorage.removeItem('active_bulletin_scroll');
      setSelectedBulletin(bulletin);
    } else {
      setSelectedImage(bulletin.imageUrl);
    }
  };

  const handleCloseBulletin = () => {
    pendingReopenIdRef.current = null;
    sessionStorage.removeItem('active_bulletin_id');
    sessionStorage.removeItem('active_bulletin_scroll');
    setSelectedBulletin(null);
  };

  const sanitizePrepSongs = (items = []) => (
    (items || [])
      .map((s) => ({
        title: String(s?.title || '').trim(),
        lyrics: String(s?.lyrics || '').trim(),
      }))
      .filter((s) => s.title !== '')
  );

  const persistCustomCcmLyrics = async (songs = []) => {
    const withLyrics = songs.filter((s) => s.title && s.lyrics);
    if (withLyrics.length === 0) return;
    await Promise.all(
      withLyrics.map((s) => {
        const docId = normalizeCcmKey(s.title) || `ccm-${Date.now()}`;
        return setDoc(
          doc(db, ...CCM_COLLECTION_PATH, docId),
          {
            title: s.title,
            lyrics: s.lyrics,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      })
    );
  };

  const handleCreateDigital = async (e) => {
    e.preventDefault();
    if (!title || !date) return;
    
    setIsUploading(true);
    try {
      let newsImageUrl = null;
      
      if (newsImageFile) {
        const compressed = await compressImageFile(newsImageFile, 1440, 0.85);
        const uploadRes = await uploadBulletinImageToGitHub(compressed, { title });
        newsImageUrl = uploadRes.url;
      }

      const cleanedPrep = sanitizePrepSongs(prepSongs);
      await persistCustomCcmLyrics(cleanedPrep);
      
      await addDoc(collection(db, 'bulletins'), {
        title,
        date,
        prepSongs: cleanedPrep,
        worshipOrder: worshipOrder.filter(w => w.type || w.content || w.leader),
        news: news.filter(n => n.trim() !== ''),
        newsSubtitle: newsSubtitle.trim(),
        newsImageUrl,
        includeAfternoon,
        afternoonOrder: includeAfternoon ? afternoonOrder.filter(w => w.type || w.content || w.leader) : [],
        isDigital: true,
        uploadedBy: currentUser.uid,
        createdAt: serverTimestamp()
      });
      
      setTitle('');
      setPrepSongs([]);
      setWorshipOrder([...DEFAULT_WORSHIP_ORDER]);
      setNews([...DEFAULT_NEWS]);
      setNewsSubtitle('');
      setIncludeAfternoon(false);
      setAfternoonOrder([...DEFAULT_AFTERNOON_ORDER]);
      setNewsImageFile(null);
      setEditingNewsImageUrl(null);
      setIsUploadMode(false);
      if (showToast) showToast('스마트 주보가 발행되었습니다.');
    } catch (error) {
      console.error(error);
      if (error?.message === 'NO_GITHUB_TOKEN' || error?.message === 'GITHUB_TOKEN_INVALID') {
        if (showToast) showToast('이미지 업로드용 GitHub 토큰 설정이 필요하거나 만료되었습니다. 갤러리/설교에서 토큰을 먼저 확인해주세요.');
      } else if (showToast) {
        showToast(`발행 실패: ${error?.message || '알 수 없는 오류'}`);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpdateDigital = async (e) => {
    e.preventDefault();
    if (!editingBulletin) return;
    setIsUploading(true);
    try {
      let newsImageUrl = editingNewsImageUrl || null;
      if (newsImageFile) {
        const compressed = await compressImageFile(newsImageFile, 1440, 0.85);
        const uploadRes = await uploadBulletinImageToGitHub(compressed, { title });
        newsImageUrl = uploadRes.url;
      }
      const cleanedPrep = sanitizePrepSongs(prepSongs);
      await persistCustomCcmLyrics(cleanedPrep);

      await updateDoc(doc(db, 'bulletins', editingBulletin), {
        title,
        date,
        prepSongs: cleanedPrep,
        worshipOrder: worshipOrder.filter(w => w.type || w.content || w.leader),
        news: news.filter(n => n.trim() !== ''),
        newsSubtitle: newsSubtitle.trim(),
        newsImageUrl,
        includeAfternoon,
        afternoonOrder: includeAfternoon ? afternoonOrder.filter(w => w.type || w.content || w.leader) : [],
      });
      setEditingBulletin(null);
      setEditingNewsImageUrl(null);
      setNewsImageFile(null);
      setPrepSongs([]);
      setIsUploadMode(false);
      if (showToast) showToast('주보가 수정되었습니다.');
    } catch (err) {
      console.error(err);
      if (err?.message === 'NO_GITHUB_TOKEN' || err?.message === 'GITHUB_TOKEN_INVALID') {
        if (showToast) showToast('이미지 업로드용 GitHub 토큰 설정이 필요하거나 만료되었습니다. 갤러리/설교에서 토큰을 먼저 확인해주세요.');
      } else if (showToast) {
        showToast(`수정 실패: ${err?.message || '알 수 없는 오류'}`);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleNewsChange = (index, value) => {
    const newNews = [...news];
    newNews[index] = value;
    setNews(newNews);
  };
  
  const addNews = () => setNews([...news, ""]);
  const removeNews = (index) => setNews(news.filter((_, i) => i !== index));

  const handleWorshipChange = (index, field, value) => {
    const newOrder = [...worshipOrder];
    newOrder[index][field] = value;
    setWorshipOrder(newOrder);
  };

  const addWorship = () => setWorshipOrder([...worshipOrder, { type: "", content: "", leader: "" }]);
  const removeWorship = (index) => setWorshipOrder(worshipOrder.filter((_, i) => i !== index));

  const loadLastBulletin = () => {
    const lastDigital = bulletins.find(b => b.isDigital);
    if (lastDigital) {
      setPrepSongs(Array.isArray(lastDigital.prepSongs) ? lastDigital.prepSongs.map(s => ({ title: s.title || '', lyrics: s.lyrics || '' })) : []);
      setWorshipOrder(lastDigital.worshipOrder || []);
      setNews(lastDigital.news || []);
      setNewsSubtitle(lastDigital.newsSubtitle || '');
      setIncludeAfternoon(lastDigital.includeAfternoon || false);
      setAfternoonOrder(lastDigital.afternoonOrder?.length ? lastDigital.afternoonOrder : [...DEFAULT_AFTERNOON_ORDER]);
      if (showToast) showToast('가장 최근 주보 내용을 불러왔습니다.');
    } else {
      if (showToast) showToast('불러올 스마트 주보가 없습니다.');
    }
  };

  const startEdit = (bulletin) => {
    setEditingBulletin(bulletin.id);
    setTitle(bulletin.title || '');
    setDate(bulletin.date || new Date().toISOString().split('T')[0]);
    setPrepSongs(Array.isArray(bulletin.prepSongs) ? bulletin.prepSongs.map(s => ({ title: s.title || '', lyrics: s.lyrics || '' })) : []);
    setWorshipOrder(bulletin.worshipOrder?.length ? bulletin.worshipOrder : [...DEFAULT_WORSHIP_ORDER]);
    setNews(bulletin.news?.length ? bulletin.news : [...DEFAULT_NEWS]);
    setNewsSubtitle(bulletin.newsSubtitle || '');
    setIncludeAfternoon(bulletin.includeAfternoon || false);
    setAfternoonOrder(bulletin.afternoonOrder?.length ? bulletin.afternoonOrder : [...DEFAULT_AFTERNOON_ORDER]);
    setNewsImageFile(null);
    setEditingNewsImageUrl(bulletin.newsImageUrl || null);
    setIsUploadMode(true);
  };

  const handleOpenCcmModal = (header, rawSongs, activeIdx = 0) => {
    const songs = resolveCcmSongs(rawSongs, customCcms);
    if (!songs.length) return;
    setIsEditingCcm(false);
    setCcmTab('auto');
    setCcmScoreZoom(false);
    setEditingCcmLyrics(songs[activeIdx]?.lyrics || '');
    setCcmModal({ header, songs, activeIdx });
  };

  const handleSaveCcmLyrics = async () => {
    if (!ccmModal) return;
    const activeSong = ccmModal.songs[ccmModal.activeIdx];
    if (!activeSong) return;
    const trimmed = editingCcmLyrics.trim();
    if (!trimmed) {
      if (showToast) showToast('가사를 입력해 주세요.');
      return;
    }
    setSavingCcm(true);
    try {
      const songTitle = activeSong.displayTitle || activeSong.title;
      await persistCustomCcmLyrics([{ title: songTitle, lyrics: trimmed }]);
      const updatedSongs = ccmModal.songs.map((s, idx) =>
        idx === ccmModal.activeIdx ? { ...s, lyrics: trimmed, isMatched: true } : s
      );
      setCcmModal({ ...ccmModal, songs: updatedSongs });
      setIsEditingCcm(false);
      if (showToast) showToast(`"${songTitle}" 가사가 저장되었습니다.`);
    } catch (err) {
      console.error(err);
      if (showToast) showToast('가사 저장에 실패했습니다.');
    } finally {
      setSavingCcm(false);
    }
  };

  // --- 예배 순서 원터치 연동 헬퍼 (찬송가 / 교독문 / 신앙고백 / 성경 본문) ---
  const navigateFromBulletin = (path, state, bulletin) => {
    if (bulletin?.id) {
      sessionStorage.setItem('active_bulletin_id', bulletin.id);
      sessionStorage.setItem('active_bulletin_scroll', String(bulletinModalRef.current?.scrollTop || 0));
    }
    navigate(path, {
      state: {
        ...state,
        fromBulletin: true,
        bulletinId: bulletin?.id,
        bulletinTitle: bulletin?.title,
      }
    });
  };

  const resolveWorshipAction = (item, bulletin) => {
    const target = matchWorshipOrderTarget(item, {
      hymns: TONGL_HYMNS,
      readings: RESPONSIVE_READINGS,
      creeds: WORSHIP_CREEDS,
      books: BIBLE_BOOKS,
      ccmList: customCcms,
    });

    if (!target) {
      if (String(item?.type || '').includes('교독')) {
        return {
          label: '📖 교독문 보기',
          color: '#6b21a8',
          bg: '#f3e8ff',
          onClick: () => navigateFromBulletin('/hymns', { tab: 'worship' }, bulletin),
        };
      }
      return null;
    }

    if (target.kind === 'hymn') {
      return {
        label: '🎵 찬송가 열기',
        color: '#b45309',
        bg: '#fef3c7',
        onClick: () => navigateFromBulletin('/hymns', { hymnNum: target.hymnNum, altNum: target.altNum }, bulletin),
      };
    }

    if (target.kind === 'ccm') {
      return {
        label: target.label,
        color: '#be185d',
        bg: '#fce7f3',
        onClick: () => handleOpenCcmModal(
          `${String(item.type || '찬양').replace(/^※\s*/, '')} · ${item.content}`,
          target.songs,
          0
        ),
      };
    }

    if (target.kind === 'reading') {
      return {
        label: target.label || '📖 교독문 보기',
        color: '#6b21a8',
        bg: '#f3e8ff',
        onClick: () => navigateFromBulletin('/hymns', {
          tab: 'worship',
          readingNum: target.reading?.num,
          readingTitle: target.reading?.title,
          readingScripture: target.reading?.scripture,
        }, bulletin),
      };
    }

    if (target.kind === 'creed') {
      return {
        label: target.creed.id === 'ten_commandments' ? '📜 십계명' : `🙏 ${target.creed.title}`,
        color: '#4a148c',
        bg: '#f3e8ff',
        onClick: () => navigateFromBulletin('/hymns', { tab: 'worship', creedId: target.creed.id }, bulletin),
      };
    }

    if (target.kind === 'bible') {
      return {
        label: target.label,
        color: '#1d4ed8',
        bg: '#dbeafe',
        onClick: () => navigateFromBulletin('/read', {
          bookId: target.book.id,
          bookName: target.book.name,
          chapter: target.chapter,
          startVerse: target.startVerse,
          endVerse: target.endVerse,
          targetVerses: target.targetVerses,
        }, bulletin),
      };
    }

    return null;
  };

  // --- Rendering Helpers ---
  const renderDigitalBulletin = (bulletin) => (
    <div style={{ margin: '0 auto', maxWidth: '800px', padding: '10px 0 30px' }}>
      <div style={{
        background: '#fff',
        color: '#333',
        padding: 'clamp(16px, 3.5vw, 28px) clamp(12px, 3vw, 24px)',
        borderRadius: '16px',
        boxShadow: 'var(--shadow-lg)',
        wordBreak: 'keep-all',
        overflowWrap: 'break-word'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#1a365d',
          fontSize: 'clamp(1.25rem, 4vw, 1.55rem)',
          borderBottom: '2px solid #1a365d',
          paddingBottom: '16px',
          marginBottom: '24px',
          fontFamily: 'var(--font-serif)',
          lineHeight: '1.4',
          wordBreak: 'keep-all',
          overflowWrap: 'break-word'
        }}>
          {bulletin.title} <span style={{ fontSize: 'clamp(0.85rem, 2.5vw, 1rem)', fontWeight: 'normal', color: '#666', display: 'block', marginTop: '6px' }}>{bulletin.date}</span>
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {/* 예배 전 준비찬양 리스트 */}
          {Array.isArray(bulletin.prepSongs) && bulletin.prepSongs.length > 0 && (() => {
            const resolvedPrep = resolveCcmSongs(bulletin.prepSongs, customCcms);
            return (
              <div style={{
                background: 'linear-gradient(135deg, #fff5f8 0%, #fffaf0 100%)',
                border: '1px solid #f5d0e2',
                borderRadius: '14px',
                padding: '16px 18px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <h2 style={{ fontSize: 'clamp(1rem, 2.8vw, 1.12rem)', color: '#9d174d', margin: 0, display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'keep-all' }}>
                    <span style={{ background: '#db2777', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', flexShrink: 0 }}>♪</span>
                    예배 전 준비찬양
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleOpenCcmModal('예배 전 준비찬양', resolvedPrep, 0)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '5px 12px',
                      borderRadius: '14px',
                      border: '1px solid #f472b6',
                      background: '#ffffff',
                      color: '#be185d',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    🎤 전체 가사 보기 ({resolvedPrep.length}곡)
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {resolvedPrep.map((song, sIdx) => (
                    <button
                      key={`${song.id}-${sIdx}`}
                      type="button"
                      onClick={() => handleOpenCcmModal('예배 전 준비찬양', resolvedPrep, sIdx)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '7px 12px',
                        borderRadius: '10px',
                        border: '1px solid #fbcfe8',
                        background: '#ffffff',
                        color: '#831843',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                      }}
                    >
                      <span style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: '#fce7f3',
                        color: '#be185d',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {sIdx + 1}
                      </span>
                      <span>{song.displayTitle || song.title}</span>
                      <span style={{ fontSize: '0.72rem', color: song.isMatched ? '#db2777' : '#9ca3af', fontWeight: 700 }}>
                        {song.hasScore && song.hasLyrics
                          ? '악보·가사 ›'
                          : song.hasScore
                            ? '악보 ›'
                            : song.hasLyrics
                              ? '가사 ›'
                              : '입력 ›'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Section 1: 주일 예배 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {/* 오전 예배 */}
            <div style={{ flex: '1 1 290px', minWidth: 0 }}>
              <h2 style={{ fontSize: 'clamp(1.05rem, 3vw, 1.2rem)', color: '#4a148c', borderBottom: '2px solid #4a148c', paddingBottom: '8px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'keep-all' }}>
                <span style={{ background: '#4a148c', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: 0 }}>✞</span>
                주일 오전 예배
              </h2>
              <div style={{ marginBottom: '12px' }}>
                <table style={{ width: '100%', fontSize: 'clamp(0.84rem, 2.3vw, 0.94rem)', borderCollapse: 'collapse' }}>
                  <tbody>
                    {bulletin.worshipOrder?.map((item, idx) => {
                      const action = resolveWorshipAction(item, bulletin);
                      return (
                        <tr key={idx} style={{ borderBottom: '1px dashed #eee' }}>
                          <td style={{ padding: '8px 4px', width: '28%', fontWeight: item.type.includes('※') ? 'bold' : 'normal', verticalAlign: 'top', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.type}</td>
                          <td style={{ padding: '8px 4px', width: '44%', textAlign: 'center', verticalAlign: 'top', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>
                            <div>{item.content}</div>
                            {action && (
                              <button
                                type="button"
                                onClick={action.onClick}
                                style={{
                                  marginTop: '4px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '3px',
                                  padding: '2px 8px',
                                  borderRadius: '10px',
                                  border: `1px solid ${action.color}33`,
                                  background: action.bg,
                                  color: action.color,
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  cursor: 'pointer'
                                }}
                              >
                                {action.label} <ExternalLink size={10} />
                              </button>
                            )}
                          </td>
                          <td style={{ padding: '8px 4px', width: '28%', textAlign: 'right', color: '#555', verticalAlign: 'top', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.leader}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#666' }}>※ 표는 일어나 주세요</div>
            </div>

            {/* 오후 예배 (선택적) */}
            {bulletin.includeAfternoon && bulletin.afternoonOrder?.length > 0 && (
              <div style={{ flex: '1 1 290px', minWidth: 0 }}>
                <h2 style={{ fontSize: 'clamp(1.05rem, 3vw, 1.2rem)', color: '#6b21a8', borderBottom: '2px solid #6b21a8', paddingBottom: '8px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'keep-all' }}>
                  <span style={{ background: '#6b21a8', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: 0 }}>✞</span>
                  주일 오후 예배
                </h2>
                <div style={{ marginBottom: '12px' }}>
                  <table style={{ width: '100%', fontSize: 'clamp(0.84rem, 2.3vw, 0.94rem)', borderCollapse: 'collapse' }}>
                    <tbody>
                      {bulletin.afternoonOrder.map((item, idx) => {
                        const action = resolveWorshipAction(item, bulletin);
                        return (
                          <tr key={idx} style={{ borderBottom: '1px dashed #eee' }}>
                            <td style={{ padding: '8px 4px', width: '28%', fontWeight: item.type.includes('※') ? 'bold' : 'normal', verticalAlign: 'top', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.type}</td>
                            <td style={{ padding: '8px 4px', width: '44%', textAlign: 'center', verticalAlign: 'top', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>
                              <div>{item.content}</div>
                              {action && (
                                <button
                                  type="button"
                                  onClick={action.onClick}
                                  style={{
                                    marginTop: '4px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '3px',
                                    padding: '2px 8px',
                                    borderRadius: '10px',
                                    border: `1px solid ${action.color}33`,
                                    background: action.bg,
                                    color: action.color,
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    cursor: 'pointer'
                                  }}
                                >
                                  {action.label} <ExternalLink size={10} />
                                </button>
                              )}
                            </td>
                            <td style={{ padding: '8px 4px', width: '28%', textAlign: 'right', color: '#555', verticalAlign: 'top', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.leader}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#666' }}>※ 표는 일어나 주세요</div>
              </div>
            )}
          </div>

          {/* Section 2: 교회 소식 */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.05rem, 3vw, 1.2rem)', color: '#2b6cb0', borderBottom: '2px solid #2b6cb0', paddingBottom: '8px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'keep-all' }}>
              <span style={{ background: '#2b6cb0', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: 0 }}>ℹ</span>
              교회 소식
            </h2>

            {bulletin.newsSubtitle && (
              <div style={{ background: '#eef6ff', border: '1px solid #bee3f8', borderRadius: '12px', padding: '14px 16px', marginBottom: '18px', whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordBreak: 'keep-all', fontSize: 'clamp(0.88rem, 2.4vw, 0.95rem)', color: '#2b4a70', lineHeight: 1.7 }}>
                {bulletin.newsSubtitle}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px', fontSize: 'clamp(0.9rem, 2.5vw, 0.98rem)', lineHeight: 1.7 }}>
              {bulletin.news?.map((newsItem, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#fff', background: '#2b6cb0', borderRadius: '50%', width: '22px', height: '22px', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', marginTop: '2px', fontWeight: 'bold' }}>{idx + 1}</span>
                  <span style={{ whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordBreak: 'keep-all', flex: 1, lineHeight: 1.65 }}>
                    {newsItem}
                  </span>
                </div>
              ))}
            </div>

            {bulletin.newsImageUrl && (
              <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <img src={bulletin.newsImageUrl} alt="교회 소식 첨부 이미지" style={{ maxWidth: '100%', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }} />
              </div>
            )}
          </div>

          {/* Section 3: 기타 정보 (3열 그리드) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
            <div style={{ background: '#f8f5ff', padding: '16px', borderRadius: '16px', border: '1px solid #e9d8fd', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
              <h3 style={{ textAlign: 'center', color: '#4a148c', marginBottom: '14px', fontSize: '0.95rem', fontWeight: 'bold' }}>✿ 성도의 기본생활 ✿</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: 'clamp(0.82rem, 2.2vw, 0.88rem)', color: '#444', lineHeight: 1.55 }}>
                {STATIC_INFO.basicLife.map((life, i) => (
                  <div key={i}>• {life}</div>
                ))}
              </div>
            </div>

            <div style={{ background: '#ebf8ff', padding: '16px', borderRadius: '16px', border: '1px solid #bee3f8', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
              <h3 style={{ textAlign: 'center', color: '#2b6cb0', marginBottom: '14px', fontSize: '0.95rem', fontWeight: 'bold' }}>벧엘교회 기도 제목</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: 'clamp(0.82rem, 2.2vw, 0.88rem)', color: '#444', lineHeight: 1.55 }}>
                {STATIC_INFO.prayers.map((prayer, i) => (
                  <div key={i}>{prayer}</div>
                ))}
              </div>
            </div>

            <div style={{ background: '#fffbeb', padding: '16px', borderRadius: '16px', border: '1px solid #fde68a', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
              <h3 style={{ textAlign: 'center', color: '#92400e', marginBottom: '14px', fontSize: '0.95rem', fontWeight: 'bold' }}>♥ 필리핀 지교회 ♥</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: 'clamp(0.85rem, 2.3vw, 0.92rem)', lineHeight: 1.55 }}>
                {STATIC_INFO.branches.map((branch, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#92400e', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
                    <span>👤</span> {branch.name} : {branch.pastor}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 예배 시간 안내 */}
          <div style={{ background: '#f0fdf4', padding: '18px 14px', borderRadius: '16px', border: '1px solid #bbf7d0', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
            <h3 style={{ textAlign: 'center', color: '#14532d', marginBottom: '14px', fontSize: 'clamp(1rem, 2.8vw, 1.1rem)', fontWeight: 'bold' }}>🕒 예배 시간 안내</h3>
            <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <table style={{ width: '100%', fontSize: 'clamp(0.76rem, 2.2vw, 0.84rem)', borderCollapse: 'collapse', textAlign: 'center', background: '#fff' }}>
                <colgroup>
                  <col style={{ width: '38%' }} />
                  <col style={{ width: '34%' }} />
                  <col style={{ width: '28%' }} />
                </colgroup>
                <thead>
                  <tr style={{ background: '#dcfce7', color: '#14532d' }}>
                    <th style={{ padding: '8px 4px', border: '1px solid #bbf7d0', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>일시</th>
                    <th style={{ padding: '8px 4px', border: '1px solid #bbf7d0', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>예배종류</th>
                    <th style={{ padding: '8px 4px', border: '1px solid #bbf7d0', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>장소</th>
                  </tr>
                </thead>
                <tbody>
                  {STATIC_INFO.schedule.map((item, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f9fefb' }}>
                      <td style={{ padding: '8px 4px', border: '1px solid #bbf7d0', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.time}</td>
                      <td style={{ padding: '8px 4px', border: '1px solid #bbf7d0', fontWeight: 'bold', color: '#166534', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.name}</td>
                      <td style={{ padding: '8px 4px', border: '1px solid #bbf7d0', wordBreak: 'keep-all', overflowWrap: 'break-word', lineHeight: 1.45 }}>{item.place}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ textAlign: 'center', background: '#166534', color: '#fff', padding: '10px 14px', borderRadius: '12px', marginTop: '14px', fontSize: 'clamp(0.8rem, 2.3vw, 0.88rem)', lineHeight: 1.55, wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
              날마다 마음을 같이하여 성전에 모이기를 힘쓰고... (행 2:46)
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  return (
    <div style={{ paddingBottom: '2rem', maxWidth: '820px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ flex: '1 1 280px', minWidth: 0 }}>
          <h1 style={{ fontSize: 'clamp(1.3rem, 4.5vw, 1.6rem)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', margin: 0, lineHeight: 1.2 }}>
            <FileText color="var(--accent-gold)" /> 교회 주보
          </h1>
          <p style={{ fontSize: 'clamp(0.82rem, 2.5vw, 0.88rem)', color: 'var(--text-secondary)', marginTop: '0.4rem', lineHeight: 1.55, wordBreak: 'keep-all', overflowWrap: 'break-word', margin: '6px 0 0 0' }}>
            벧엘교회의 주간 예배 순서, 교회 소식 및 나눔을 확인하실 수 있습니다.
          </p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsUploadMode(!isUploadMode)}
            style={{ background: isUploadMode ? 'transparent' : 'var(--accent-gold)', color: isUploadMode ? 'var(--text-primary)' : '#fff', border: isUploadMode ? '1px solid var(--glass-border)' : 'none', borderRadius: '20px', padding: '8px 18px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}
          >
            {isUploadMode ? '목록으로' : <><Edit size={18} /> 새 주보 작성</>}
          </button>
        )}
      </div>

      {isUploadMode && isAdmin ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>{editingBulletin ? '주보 수정' : '새 스마트 주보 작성'}</h2>
            <button type="button" onClick={loadLastBulletin} style={{ background: 'var(--glass-bg)', color: 'var(--text-primary)', border: '1px solid var(--glass-border)', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>
              지난주 주보 복사하기
            </button>
          </div>

          <form onSubmit={editingBulletin ? handleUpdateDigital : handleCreateDigital} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 300px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>주보 제목</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="예: 2026년 8월 2주차 주보" style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
              </div>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>날짜</label>
                <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px', color: 'var(--accent-gold)' }}>교회 소식</h3>

              {/* 교회 소식 부제목/공지 문구 */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '6px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                  📢 소식 부제목 / 환영 · 공지 문구 <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal' }}>(선택 · 줄바꿈 가능, 번호 항목 위에 표시됩니다)</span>
                </label>
                <textarea
                  value={newsSubtitle}
                  onChange={(e) => setNewsSubtitle(e.target.value)}
                  placeholder={'예)\n[환 영] 우리 교회에 처음 나오신 분들은 진심으로 환영합니다.\n* 전도하는 교회, 전도하는 성도, 전도하는 기관이 됩시다.\nP/s" 김애라님, 화도벧엘교회 교우 되심을 축하합니다. "'}
                  rows={5}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--accent-gold)', color: 'var(--text-primary)', resize: 'vertical', fontSize: '14px', lineHeight: 1.6 }}
                />
              </div>

              {news.map((n, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <textarea value={n} onChange={(e) => handleNewsChange(idx, e.target.value)} placeholder="소식을 입력하세요 (줄바꿈 가능)" rows={3} style={{ flex: 1, padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', resize: 'vertical' }} />
                  <button type="button" onClick={() => removeNews(idx)} style={{ background: 'rgba(255,0,0,0.1)', color: '#ff4d4f', border: 'none', borderRadius: '8px', padding: '0 12px', cursor: 'pointer' }}><Trash2 size={16} /></button>
                </div>
              ))}
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <button type="button" onClick={addNews} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--glass-bg)', border: '1px dashed var(--accent-gold)', color: 'var(--accent-gold)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
                  <Plus size={16} /> 텍스트 소식 추가
                </button>
                <label style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--glass-bg)', border: '1px dashed var(--accent-gold)', color: 'var(--accent-gold)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
                  <ImageIcon size={16} /> {newsImageFile ? '이미지 변경' : '소식 이미지 첨부'}
                  <input type="file" accept="image/*" onChange={(e) => setNewsImageFile(e.target.files[0])} style={{ display: 'none' }} />
                </label>
              </div>
              {(newsImageFile || editingNewsImageUrl) && (
                <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span>{newsImageFile ? `첨부된 이미지: ${newsImageFile.name}` : '기존 첨부 이미지 유지 중'}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (newsImageFile) setNewsImageFile(null);
                      else setEditingNewsImageUrl(null);
                    }}
                    style={{ background: 'none', border: 'none', color: '#ff4d4f', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    삭제
                  </button>
                </div>
              )}
            </div>

            {/* 예배 전 준비찬양 리스트 등록 (선택) */}
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', color: '#f472b6', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Music size={18} /> 예배 전 준비찬양 리스트 <span style={{ fontSize: '13px', fontWeight: 'normal', color: 'var(--text-secondary)' }}>(선택 · 성도들이 가사를 바로 볼 수 있어요)</span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPrepSongs([...prepSongs, { title: '', lyrics: '' }])}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(236,72,153,0.12)', border: '1px dashed #f472b6', color: '#f472b6', padding: '7px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}
                >
                  <Plus size={15} /> 찬양 곡 추가
                </button>
              </div>

              <datalist id="ccm-title-suggestions">
                {getAllCcmSuggestionTitles(customCcms).map((t, cIdx) => (
                  <option key={`${t}-${cIdx}`} value={t} />
                ))}
              </datalist>

              {prepSongs.length === 0 ? (
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', padding: '12px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--glass-border)' }}>
                  예배 전 함께 부를 준비찬양(CCM)이 있다면 &ldquo;찬양 곡 추가&rdquo;를 눌러 제목을 등록해 주세요. (복음성가 악보 {CCM_SCORES.length}곡 + 기본 가사 {CCM_LYRICS.length + customCcms.length}곡 자동 연동)
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {prepSongs.map((song, idx) => {
                    const matchedLib = findCcmMatch(song.title, customCcms);
                    const hasSavedLyrics = Boolean((song.lyrics || '').trim());
                    const hasScoreImg = Boolean(matchedLib?.scoreImage);
                    const hasTextLyrics = Boolean(hasSavedLyrics || matchedLib?.lyrics);
                    const badgeOk = hasSavedLyrics || Boolean(matchedLib);
                    return (
                      <div key={idx} style={{ padding: '12px', borderRadius: '10px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '13px', fontWeight: 700, color: '#f472b6', minWidth: '24px' }}>{idx + 1}.</span>
                          <input
                            type="text"
                            list="ccm-title-suggestions"
                            value={song.title}
                            onChange={(e) => {
                              const next = [...prepSongs];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setPrepSongs(next);
                            }}
                            placeholder="복음성가 제목 입력/선택 (예: 꽃들도, 광야를 지나며, 하나님의 은혜)"
                            style={{ flex: '1 1 220px', padding: '10px', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }}
                          />
                          {song.title.trim() && (
                            <span style={{
                              fontSize: '12px',
                              padding: '4px 8px',
                              borderRadius: '6px',
                              background: badgeOk ? 'rgba(16,185,129,0.14)' : 'rgba(245,158,11,0.14)',
                              color: badgeOk ? '#34d399' : '#fbbf24',
                              fontWeight: 600,
                            }}>
                              {hasSavedLyrics
                                ? (hasScoreImg ? '직접 가사 + 악보 연결' : '직접 가사 입력됨')
                                : hasScoreImg && hasTextLyrics
                                  ? `✓ "${matchedLib.title}" 악보·가사 연결`
                                  : hasScoreImg
                                    ? `✓ "${matchedLib.title}" 악보 이미지 연결`
                                    : matchedLib
                                      ? `✓ "${matchedLib.title}" 가사 자동 연결`
                                      : '미등록 곡 · 아래 가사 입력 권장'}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...prepSongs];
                              if (next[idx].showLyricsInput) {
                                next[idx] = { ...next[idx], showLyricsInput: false };
                              } else {
                                next[idx] = {
                                  ...next[idx],
                                  lyrics: next[idx].lyrics || matchedLib?.lyrics || '',
                                  showLyricsInput: true,
                                };
                              }
                              setPrepSongs(next);
                            }}
                            style={{
                              display: matchedLib && !hasSavedLyrics ? 'inline-flex' : 'none',
                              background: 'rgba(236,72,153,0.12)',
                              color: '#f472b6',
                              border: 'none',
                              borderRadius: '6px',
                              padding: '6px 10px',
                              fontSize: '12px',
                              cursor: 'pointer',
                            }}
                          >
                            {matchedLib?.lyrics ? '가사 불러와 편집' : '텍스트 가사 추가'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setPrepSongs(prepSongs.filter((_, i) => i !== idx))}
                            style={{ background: 'rgba(255,0,0,0.1)', color: '#ff4d4f', border: 'none', borderRadius: '8px', padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                        {(hasSavedLyrics || song.showLyricsInput || (song.title.trim() && !matchedLib)) && (
                          <textarea
                            rows={4}
                            value={song.lyrics}
                            onChange={(e) => {
                              const next = [...prepSongs];
                              next[idx] = { ...next[idx], lyrics: e.target.value };
                              setPrepSongs(next);
                            }}
                            placeholder="텍스트 가사가 필요하면 붙여넣어 주세요 (악보 이미지가 연결된 곡은 비워두셔도 악보가 자동으로 뜹니다)"
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', fontSize: '13px', lineHeight: 1.55, resize: 'vertical' }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px', color: 'var(--accent-gold)' }}>주일 오전 예배 순서</h3>
              <div style={{ overflowX: 'auto' }}>
                <div style={{ minWidth: '420px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 40px', gap: '8px', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                    <div>구분 (※기립)</div>
                    <div>내용 (찬송가, 성경 등)</div>
                    <div>담당자</div>
                    <div></div>
                  </div>
                  {worshipOrder.map((item, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 40px', gap: '8px', marginBottom: '8px' }}>
                      <input type="text" value={item.type} onChange={(e) => handleWorshipChange(idx, 'type', e.target.value)} placeholder="찬송, 기도..." style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
                      <input type="text" value={item.content} onChange={(e) => handleWorshipChange(idx, 'content', e.target.value)} placeholder="내용" style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
                      <input type="text" value={item.leader} onChange={(e) => handleWorshipChange(idx, 'leader', e.target.value)} placeholder="담당" style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
                      <button type="button" onClick={() => removeWorship(idx)} style={{ background: 'rgba(255,0,0,0.1)', color: '#ff4d4f', border: 'none', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><X size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>
              <button type="button" onClick={addWorship} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--glass-bg)', border: '1px dashed var(--accent-gold)', color: 'var(--accent-gold)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginTop: '8px' }}>
                <Plus size={16} /> 순서 추가
              </button>
            </div>

            {/* 주일 오후 예배 순서 (선택) */}
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' }}>
                  <input
                    type="checkbox"
                    checked={includeAfternoon}
                    onChange={(e) => setIncludeAfternoon(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#6b21a8', cursor: 'pointer' }}
                  />
                  <h3 style={{ fontSize: '18px', color: includeAfternoon ? '#6b21a8' : 'var(--text-secondary)', margin: 0, transition: 'color 0.2s' }}>
                    주일 오후 예배 순서 <span style={{ fontSize: '13px', fontWeight: 'normal' }}>(이번 주 오후 예배가 있을 경우 체크)</span>
                  </h3>
                </label>
              </div>

              {includeAfternoon && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 40px', gap: '8px', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                    <div>구분 (※기립)</div>
                    <div>내용 (찬송가, 성경 등)</div>
                    <div>담당자</div>
                    <div></div>
                  </div>
                  {afternoonOrder.map((item, idx) => (
                    <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 40px', gap: '8px', marginBottom: '8px' }}>
                      <input type="text" value={item.type} onChange={(e) => { const n = [...afternoonOrder]; n[idx].type = e.target.value; setAfternoonOrder(n); }} placeholder="찬송, 기도..." style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
                      <input type="text" value={item.content} onChange={(e) => { const n = [...afternoonOrder]; n[idx].content = e.target.value; setAfternoonOrder(n); }} placeholder="내용" style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
                      <input type="text" value={item.leader} onChange={(e) => { const n = [...afternoonOrder]; n[idx].leader = e.target.value; setAfternoonOrder(n); }} placeholder="담당" style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }} />
                      <button type="button" onClick={() => setAfternoonOrder(afternoonOrder.filter((_, i) => i !== idx))} style={{ background: 'rgba(255,0,0,0.1)', color: '#ff4d4f', border: 'none', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><X size={16} /></button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setAfternoonOrder([...afternoonOrder, { type: '', content: '', leader: '' }])} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--glass-bg)', border: '1px dashed #6b21a8', color: '#6b21a8', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginTop: '8px' }}>
                    <Plus size={16} /> 순서 추가
                  </button>
                </>
              )}
            </div>

            <button type="submit" disabled={isUploading} style={{ padding: '16px', background: 'var(--accent-gold)', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', cursor: isUploading ? 'not-allowed' : 'pointer', marginTop: '16px', opacity: isUploading ? 0.7 : 1 }}>
              {isUploading ? '저장 중...' : editingBulletin ? '주보 수정 저장' : '스마트 주보 발행하기'}
            </button>
          </form>
        </motion.div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '20px' }}>
          {bulletins.map(bulletin => (
            <motion.div 
              key={bulletin.id} 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
              onClick={() => handleOpenBulletin(bulletin)}
            >
              {bulletin.isDigital ? (
                <div style={{
                  height: '180px', width: '100%', position: 'relative', overflow: 'hidden',
                  background: 'linear-gradient(135deg, #0f1c3f 0%, #1a3a6e 50%, #0f2a5a 100%)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  borderBottom: '1px solid var(--glass-border)',
                }}>
                  {/* 배경 장식 원 */}
                  <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(212,175,55,0.08)' }} />
                  <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(212,175,55,0.06)' }} />
                  {/* 십자가 */}
                  <div style={{ position: 'relative', marginBottom: '8px' }}>
                    <div style={{ width: '4px', height: '36px', background: 'var(--accent-gold)', borderRadius: '2px', margin: '0 auto' }} />
                    <div style={{ width: '24px', height: '4px', background: 'var(--accent-gold)', borderRadius: '2px', position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)' }} />
                  </div>
                  {/* 교회명 */}
                  <div style={{ color: 'var(--accent-gold)', fontSize: '1rem', fontWeight: 800, letterSpacing: '0.08em', fontFamily: 'var(--font-serif)' }}>
                    BethelChurch
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem', letterSpacing: '0.15em', marginTop: '4px' }}>
                    WEEKLY BULLETIN
                  </div>
                  {/* 날짜 */}
                  <div style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', color: 'rgba(212,175,55,0.7)', fontSize: '0.7rem', whiteSpace: 'nowrap' }}>
                    {bulletin.date}
                  </div>
                  {/* 스마트 주보 뱃지 */}
                  <span style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--accent-gold)', color: '#0f1c3f', fontSize: '10px', padding: '3px 8px', borderRadius: '10px', fontWeight: 800, letterSpacing: '0.03em' }}>스마트 주보</span>
                </div>
              ) : (
                <div style={{ height: '180px', width: '100%', backgroundColor: 'rgba(0,0,0,0.2)', position: 'relative' }}>
                  <img src={bulletin.imageUrl} alt={bulletin.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                  <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: '11px', padding: '4px 8px', borderRadius: '12px' }}>이미지 주보</span>
                </div>
              )}
              <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>{bulletin.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                    <Calendar size={14} /> {bulletin.date}
                  </div>
                </div>
                {isAdmin && bulletin.isDigital && (
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      onClick={(e) => { e.stopPropagation(); startEdit(bulletin); }}
                      style={{ background: 'rgba(212,175,55,0.15)', border: 'none', color: 'var(--accent-gold)', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}
                      title="수정"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('주보를 정말 삭제하시겠습니까?')) {
                          deleteDoc(doc(db, 'bulletins', bulletin.id));
                          if (showToast) showToast('주보가 삭제되었습니다.');
                        }
                      }}
                      style={{ background: 'rgba(255,0,0,0.1)', border: 'none', color: '#ff4d4f', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}
                      title="삭제"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {bulletins.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
              등록된 주보가 없습니다.
            </div>
          )}
        </div>
      )}

      {/* Legacy Image Viewer Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 2000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          >
            <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', zIndex: 2001 }}>
              <button onClick={() => setSelectedImage(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '12px', borderRadius: '50%', cursor: 'pointer', display: 'flex' }}>
                <ChevronLeft /> 뒤로 가기
              </button>
            </div>
            <motion.img 
              src={selectedImage} 
              alt="주보 상세"
              style={{ maxHeight: '90vh', maxWidth: '100%', objectFit: 'contain', cursor: isZoomed ? 'zoom-out' : 'zoom-in' }}
              animate={{ scale: isZoomed ? 1.5 : 1 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={() => setIsZoomed(!isZoomed)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* New Digital Bulletin Modal */}
      <AnimatePresence>
        {selectedBulletin && (
          <motion.div 
            ref={bulletinModalRef}
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'var(--bg-primary)', zIndex: 2000, overflowY: 'auto' }}
          >
            <div style={{ position: 'sticky', top: 0, background: 'var(--glass-bg)', backdropFilter: 'blur(10px)', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', zIndex: 10 }}>
              <button onClick={handleCloseBulletin} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                <ChevronLeft /> 뒤로 가기
              </button>
            </div>
            <div style={{ padding: '20px' }}>
              {renderDigitalBulletin(selectedBulletin)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* CCM / 준비찬양 / 파송의 노래 악보 및 가사 뷰어 모달 */}
      <AnimatePresence>
        {ccmModal && (() => {
          const activeSong = ccmModal.songs[ccmModal.activeIdx] || ccmModal.songs[0];
          const showingScore = !isEditingCcm && Boolean(activeSong?.scoreImage) && (
            ccmTab === 'score' || (ccmTab === 'auto' && !activeSong?.lyrics)
          );
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(6, 11, 25, 0.94)',
                backdropFilter: 'blur(12px)',
                zIndex: 2500,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{
                position: 'sticky',
                top: 0,
                background: 'rgba(15, 23, 42, 0.92)',
                backdropFilter: 'blur(10px)',
                padding: '14px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                zIndex: 10,
                gap: '10px',
              }}>
                <button
                  type="button"
                  onClick={() => setCcmModal(null)}
                  style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '15px' }}
                >
                  <ChevronLeft size={20} /> 주보로 돌아가기
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {showingScore ? (
                    <button
                      type="button"
                      onClick={() => setCcmScoreZoom(z => !z)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                    >
                      {ccmScoreZoom ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                      {ccmScoreZoom ? '축소' : '악보 확대'}
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setCcmFontSize(s => Math.max(13, s - 2))}
                        style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        A-
                      </button>
                      <button
                        type="button"
                        onClick={() => setCcmFontSize(s => Math.min(28, s + 2))}
                        style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        A+
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div style={{ width: '100%', maxWidth: '720px', margin: '0 auto', padding: '22px 18px 48px', flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#f9a8d4', letterSpacing: '0.04em', marginBottom: '6px' }}>
                  {ccmModal.header}
                </div>

                {ccmModal.songs.length > 1 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                    {ccmModal.songs.map((s, idx) => {
                      const active = idx === ccmModal.activeIdx;
                      return (
                        <button
                          key={`${s.id}-${idx}`}
                          type="button"
                          onClick={() => {
                            setIsEditingCcm(false);
                            setCcmTab('auto');
                            setCcmScoreZoom(false);
                            setEditingCcmLyrics(s.lyrics || '');
                            setCcmModal({ ...ccmModal, activeIdx: idx });
                          }}
                          style={{
                            padding: '7px 12px',
                            borderRadius: '20px',
                            border: active ? '1px solid #f472b6' : '1px solid rgba(255,255,255,0.16)',
                            background: active ? 'rgba(236, 72, 153, 0.24)' : 'rgba(255,255,255,0.06)',
                            color: active ? '#fbcfe8' : '#cbd5e1',
                            fontSize: '13px',
                            fontWeight: active ? 700 : 500,
                            cursor: 'pointer',
                          }}
                        >
                          {idx + 1}. {s.displayTitle || s.title}
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeSong && (
                  <div style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '18px',
                    padding: '22px 18px',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
                      <div>
                        <h2 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.55rem)', fontWeight: 800, color: '#fff', margin: 0 }}>
                          {activeSong.displayTitle || activeSong.title}
                        </h2>
                        {(activeSong.author || activeSong.scoreCode) && (
                          <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>
                            {[activeSong.author, activeSong.scoreCode ? `복음성가집 ${activeSong.scoreCode}` : ''].filter(Boolean).join(' · ')}
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        {activeSong.scoreImage && (
                          <div style={{ display: 'inline-flex', background: 'rgba(15,23,42,0.8)', padding: '3px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.16)' }}>
                            <button
                              type="button"
                              onClick={() => { setIsEditingCcm(false); setCcmTab('score'); }}
                              style={{
                                padding: '5px 11px',
                                borderRadius: '11px',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: 700,
                                background: showingScore ? '#ec4899' : 'transparent',
                                color: showingScore ? '#fff' : '#cbd5e1',
                              }}
                            >
                              🎼 악보
                            </button>
                            <button
                              type="button"
                              onClick={() => { setIsEditingCcm(false); setCcmTab('lyrics'); }}
                              style={{
                                padding: '5px 11px',
                                borderRadius: '11px',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: 700,
                                background: !showingScore ? '#ec4899' : 'transparent',
                                color: !showingScore ? '#fff' : '#cbd5e1',
                              }}
                            >
                              📝 가사
                            </button>
                          </div>
                        )}
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCcmLyrics(activeSong.lyrics || '');
                              setIsEditingCcm(!isEditingCcm);
                            }}
                            style={{
                              background: 'rgba(236,72,153,0.16)',
                              border: '1px solid rgba(244,114,182,0.4)',
                              color: '#f9a8d4',
                              borderRadius: '10px',
                              padding: '6px 12px',
                              fontSize: '12px',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            {isEditingCcm ? '취소' : activeSong.lyrics ? '가사 수정' : '가사 등록'}
                          </button>
                        )}
                      </div>
                    </div>

                    {isEditingCcm && isAdmin ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <textarea
                          rows={12}
                          value={editingCcmLyrics}
                          onChange={(e) => setEditingCcmLyrics(e.target.value)}
                          placeholder="찬양 가사를 입력해 주세요. 저장하면 주보와 실시간 예배 화면에서 즉시 가사를 볼 수 있습니다."
                          style={{
                            width: '100%',
                            padding: '14px',
                            borderRadius: '12px',
                            background: 'rgba(15, 23, 42, 0.9)',
                            border: '1px solid rgba(244, 114, 182, 0.4)',
                            color: '#fff',
                            fontSize: '15px',
                            lineHeight: 1.7,
                            resize: 'vertical',
                          }}
                        />
                        <button
                          type="button"
                          disabled={savingCcm}
                          onClick={handleSaveCcmLyrics}
                          style={{
                            padding: '12px 18px',
                            borderRadius: '10px',
                            border: 'none',
                            background: '#db2777',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: '14px',
                            cursor: savingCcm ? 'not-allowed' : 'pointer',
                            opacity: savingCcm ? 0.7 : 1,
                          }}
                        >
                          {savingCcm ? '저장 중...' : '이 곡 가사 저장하기'}
                        </button>
                      </div>
                    ) : showingScore ? (
                      <div style={{ overflowX: ccmScoreZoom ? 'auto' : 'hidden', textAlign: 'center', background: '#fff', borderRadius: '12px', padding: '8px' }}>
                        <img
                          src={`${import.meta.env.BASE_URL}${activeSong.scoreImage}`}
                          alt={`${activeSong.displayTitle || activeSong.title} 악보`}
                          style={{
                            width: ccmScoreZoom ? '155%' : '100%',
                            maxWidth: ccmScoreZoom ? 'none' : '100%',
                            height: 'auto',
                            display: 'block',
                            margin: '0 auto',
                            borderRadius: '8px',
                          }}
                        />
                      </div>
                    ) : activeSong.lyrics ? (
                      <div style={{
                        whiteSpace: 'pre-wrap',
                        fontSize: `${ccmFontSize}px`,
                        lineHeight: 1.85,
                        color: '#f1f5f9',
                        wordBreak: 'keep-all',
                      }}>
                        {activeSong.lyrics}
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center', padding: '28px 12px', color: '#94a3b8', lineHeight: 1.7 }}>
                        <p style={{ margin: '0 0 10px' }}>
                          {activeSong.scoreImage
                            ? '텍스트 가사가 아직 별도로 입력되지 않았습니다. 위의 "🎼 악보" 탭에서 악보와 가사를 바로 보실 수 있습니다.'
                            : `“${activeSong.displayTitle || activeSong.title}”의 가사와 악보가 아직 등록되지 않았습니다.`}
                        </p>
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCcmLyrics('');
                              setIsEditingCcm(true);
                            }}
                            style={{
                              padding: '8px 16px',
                              borderRadius: '10px',
                              border: 'none',
                              background: '#db2777',
                              color: '#fff',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            지금 가사 직접 등록하기
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {ccmModal.songs.length > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={ccmModal.activeIdx === 0}
                      onClick={() => {
                        const prevIdx = Math.max(0, ccmModal.activeIdx - 1);
                        setIsEditingCcm(false);
                        setEditingCcmLyrics(ccmModal.songs[prevIdx]?.lyrics || '');
                        setCcmModal({ ...ccmModal, activeIdx: prevIdx });
                      }}
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: ccmModal.activeIdx === 0 ? '#64748b' : '#fff',
                        cursor: ccmModal.activeIdx === 0 ? 'default' : 'pointer',
                        fontWeight: 600,
                      }}
                    >
                      ‹ 이전 곡
                    </button>
                    <button
                      type="button"
                      disabled={ccmModal.activeIdx >= ccmModal.songs.length - 1}
                      onClick={() => {
                        const nextIdx = Math.min(ccmModal.songs.length - 1, ccmModal.activeIdx + 1);
                        setIsEditingCcm(false);
                        setEditingCcmLyrics(ccmModal.songs[nextIdx]?.lyrics || '');
                        setCcmModal({ ...ccmModal, activeIdx: nextIdx });
                      }}
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: ccmModal.activeIdx >= ccmModal.songs.length - 1 ? '#64748b' : '#fff',
                        cursor: ccmModal.activeIdx >= ccmModal.songs.length - 1 ? 'default' : 'pointer',
                        fontWeight: 600,
                      }}
                    >
                      다음 곡 ›
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

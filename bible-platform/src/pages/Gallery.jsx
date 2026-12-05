import React, { useState, useEffect, useContext, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Video, Plus, X, Heart, Share2, Trash2, Edit3, Play,
  Calendar, Search, ChevronLeft, ChevronRight, Image as ImageIcon, Loader, ExternalLink, FolderOpen
} from 'lucide-react';
import { UserContext } from '../context/UserContext';
import { db } from '../services/firebase';
import {
  collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, serverTimestamp, arrayUnion, arrayRemove
} from 'firebase/firestore';
import { uploadGalleryPhotosToGitHub, getGitHubToken, saveGitHubToken } from '../services/githubUploadService';
import { toYouTubeEmbedUrl } from '../utils/worshipHelpers';

const GALLERY_COLLECTION_PATH = ['bulletins', 'churchGallery', 'items'];

const CATEGORIES = [
  '전체',
  '수련회·야유회',
  '절기·행사',
  '특송·찬양제',
  '부서·기관',
  '선교·봉사',
  '일반 활동',
];

const getTodayDateStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// 모바일 업로드 속도/용량 최적화를 위한 브라우저 내 이미지 리사이징 압축
async function compressImageFile(file, maxDim = 1440, quality = 0.82) {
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

export default function Gallery() {
  const { currentUser, isAdmin, showToast } = useContext(UserContext);
  const location = useLocation();
  const pendingOpenIdRef = useRef(location.state?.openItemId || null);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'video' | 'photo'
  const [categoryFilter, setCategoryFilter] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);

  // 상세 뷰어 모달 상태
  const [activeItem, setActiveItem] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // 관리자 등록/수정 모달 상태
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formType, setFormType] = useState('video'); // 'video' | 'photo'
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(getTodayDateStr());
  const [category, setCategory] = useState('일반 활동');
  const [department, setDepartment] = useState('');
  const [description, setDescription] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [existingPhotos, setExistingPhotos] = useState([]);
  const [newPhotoItems, setNewPhotoItems] = useState([]); // [{ file, previewUrl }]
  const [externalPhotoUrlInput, setExternalPhotoUrlInput] = useState('');
  const [showGitHubTokenModal, setShowGitHubTokenModal] = useState(false);
  const [githubTokenInput, setGithubTokenInput] = useState('');
  const [isSavingGitHubToken, setIsSavingGitHubToken] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  useEffect(() => {
    const colRef = collection(db, ...GALLERY_COLLECTION_PATH);
    const q = query(colRef);
    const unsub = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => {
        const dA = String(a.date || '');
        const dB = String(b.date || '');
        if (dB !== dA) return dB.localeCompare(dA);
        const tA = a.createdAt?.seconds || 0;
        const tB = b.createdAt?.seconds || 0;
        return tB - tA;
      });
      setItems(list);
      setLoading(false);

      if (pendingOpenIdRef.current) {
        const target = list.find(it => it.id === pendingOpenIdRef.current);
        if (target) {
          pendingOpenIdRef.current = null;
          setActiveItem(target);
          setActivePhotoIdx(0);
        }
      }
    }, (err) => {
      console.warn('교회 앨범 로드 오류:', err);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const ytPreviewInfo = useMemo(() => toYouTubeEmbedUrl(youtubeUrl), [youtubeUrl]);

  const clearNewPhotoItems = (itemsToClear) => {
    itemsToClear.forEach(p => {
      if (p.previewUrl) URL.revokeObjectURL(p.previewUrl);
    });
  };

  const resetForm = () => {
    setEditingItem(null);
    setFormType('video');
    setTitle('');
    setDate(getTodayDateStr());
    setCategory('일반 활동');
    setDepartment('');
    setDescription('');
    setYoutubeUrl('');
    setExistingPhotos([]);
    setExternalPhotoUrlInput('');
    setNewPhotoItems(prev => {
      clearNewPhotoItems(prev);
      return [];
    });
    setUploadStatus('');
  };

  const handleAddExternalPhotoUrl = () => {
    const trimmed = externalPhotoUrlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\//i.test(trimmed)) {
      if (showToast) showToast('http:// 또는 https:// 로 시작하는 이미지 주소를 입력해주세요.');
      return;
    }
    setExistingPhotos(prev => [...prev, trimmed]);
    setExternalPhotoUrlInput('');
  };

  const openCreateModal = (defaultType = 'video') => {
    resetForm();
    setFormType(defaultType);
    setIsFormOpen(true);
  };

  const openEditModal = (item, e) => {
    if (e) e.stopPropagation();
    resetForm();
    setEditingItem(item);
    setFormType(item.mediaType || (item.videoUrl ? 'video' : 'photo'));
    setTitle(item.title || '');
    setDate(item.date || getTodayDateStr());
    setCategory(item.category || '일반 활동');
    setDepartment(item.department || '');
    setDescription(item.description || '');
    setYoutubeUrl(item.videoUrl || '');
    setExistingPhotos(Array.isArray(item.photos) ? item.photos : []);
    setIsFormOpen(true);
  };

  const handlePhotoFilesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const mapped = files.map(file => ({ file, previewUrl: URL.createObjectURL(file) }));
    setNewPhotoItems(prev => {
      const merged = [...prev, ...mapped];
      if (merged.length > 20) {
        clearNewPhotoItems(merged.slice(20));
        return merged.slice(0, 20);
      }
      return merged;
    });
    e.target.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      if (showToast) showToast('제목을 입력해주세요.');
      return;
    }

    if (formType === 'video') {
      const parsedYt = toYouTubeEmbedUrl(youtubeUrl);
      if (!parsedYt) {
        if (showToast) showToast('올바른 유튜브 영상 링크를 입력해주세요.');
        return;
      }

      setIsSubmitting(true);
      setUploadStatus('활동 영상 저장 중...');
      try {
        const payload = {
          mediaType: 'video',
          title: title.trim(),
          date: date || getTodayDateStr(),
          category,
          department: department.trim(),
          description: description.trim(),
          videoUrl: youtubeUrl.trim(),
          videoId: parsedYt.videoId,
          thumbnailUrl: `https://img.youtube.com/vi/${parsedYt.videoId}/hqdefault.jpg`,
          updatedAt: serverTimestamp(),
        };

        if (editingItem) {
          await updateDoc(doc(db, ...GALLERY_COLLECTION_PATH, editingItem.id), payload);
          if (showToast) showToast('✅ 활동 영상이 수정되었습니다.');
        } else {
          await addDoc(collection(db, ...GALLERY_COLLECTION_PATH), {
            ...payload,
            likes: [],
            authorUid: currentUser?.uid || 'admin',
            authorName: currentUser?.displayName || '관리자',
            createdAt: serverTimestamp(),
          });
          if (showToast) showToast('🎬 교회 활동 영상이 등록되었습니다!');
        }
        setIsFormOpen(false);
        resetForm();
      } catch (err) {
        console.error('활동 영상 저장 오류:', err);
        if (showToast) showToast(`저장 실패: ${err.message}`);
      } finally {
        setIsSubmitting(false);
        setUploadStatus('');
      }
      return;
    }

    // 사진 앨범 등록/수정 (무료 GitHub 저장소 단일 커밋 일괄 업로드)
    const totalCount = existingPhotos.length + newPhotoItems.length;
    if (totalCount === 0) {
      if (showToast) showToast('최소 1장 이상의 사진을 선택하거나 링크를 추가해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const uploadedUrls = [...existingPhotos];

      if (newPhotoItems.length > 0) {
        const token = await getGitHubToken();
        if (!token) {
          setIsSubmitting(false);
          setUploadStatus('');
          setGithubTokenInput('');
          setShowGitHubTokenModal(true);
          return;
        }

        const compressedBlobs = [];
        for (let i = 0; i < newPhotoItems.length; i++) {
          setUploadStatus(`사진 최적화 압축 중 (${i + 1}/${newPhotoItems.length})...`);
          const compressed = await compressImageFile(newPhotoItems[i].file, 1600, 0.84);
          compressedBlobs.push(compressed);
        }

        setUploadStatus(`무료 저장소(GitHub)에 ${compressedBlobs.length}장 업로드 중...`);
        const uploadResult = await uploadGalleryPhotosToGitHub(compressedBlobs, {
          albumTitle: title.trim(),
          explicitToken: token,
          onProgress: (done, total) => {
            setUploadStatus(`사진 전송 중 (${done}/${total})...`);
          },
        });
        uploadedUrls.push(...uploadResult.urls);
      }

      setUploadStatus('앨범 정보 저장 중...');
      const payload = {
        mediaType: 'photo',
        title: title.trim(),
        date: date || getTodayDateStr(),
        category,
        department: department.trim(),
        description: description.trim(),
        photos: uploadedUrls,
        thumbnailUrl: uploadedUrls[0] || '',
        updatedAt: serverTimestamp(),
      };

      if (editingItem) {
        await updateDoc(doc(db, ...GALLERY_COLLECTION_PATH, editingItem.id), payload);
        if (showToast) showToast('✅ 활동 사진 앨범이 수정되었습니다.');
      } else {
        await addDoc(collection(db, ...GALLERY_COLLECTION_PATH), {
          ...payload,
          likes: [],
          authorUid: currentUser?.uid || 'admin',
          authorName: currentUser?.displayName || '관리자',
          createdAt: serverTimestamp(),
        });
        if (showToast) showToast('📸 교회 활동 사진이 등록되었습니다!');
      }
      setIsFormOpen(false);
      resetForm();
    } catch (err) {
      console.error('사진 앨범 저장 오류:', err);
      if (err.message === 'NO_GITHUB_TOKEN' || err.message === 'GITHUB_TOKEN_INVALID') {
        if (showToast) showToast('GitHub 토큰 설정이 필요하거나 만료되었습니다. 토큰을 확인해주세요.');
        setGithubTokenInput('');
        setShowGitHubTokenModal(true);
      } else {
        if (showToast) showToast(`업로드 실패: ${err.message}`);
      }
    } finally {
      setIsSubmitting(false);
      setUploadStatus('');
    }
  };

  const handleSaveGitHubToken = async (e) => {
    e.preventDefault();
    if (!githubTokenInput.trim()) return;
    setIsSavingGitHubToken(true);
    try {
      await saveGitHubToken(githubTokenInput.trim());
      setShowGitHubTokenModal(false);
      if (showToast) showToast('✅ GitHub 토큰이 저장되었습니다! 다시 등록하기를 눌러주세요.');
    } catch (err) {
      if (showToast) showToast('토큰 저장 실패: ' + err.message);
    } finally {
      setIsSavingGitHubToken(false);
    }
  };

  const handleDelete = async (item, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm(`"${item.title}" 항목을 삭제하시겠습니까?`)) return;
    try {
      await deleteDoc(doc(db, ...GALLERY_COLLECTION_PATH, item.id));
      if (activeItem?.id === item.id) setActiveItem(null);
      if (showToast) showToast('삭제되었습니다.');
    } catch (err) {
      console.error(err);
      if (showToast) showToast('삭제 실패: ' + err.message);
    }
  };

  const handleToggleLike = async (item, e) => {
    if (e) e.stopPropagation();
    const userKey = currentUser?.uid || localStorage.getItem('fcm_device_id') || 'guest';
    const likesArr = Array.isArray(item.likes) ? item.likes : [];
    const alreadyLiked = likesArr.includes(userKey);
    try {
      await updateDoc(doc(db, ...GALLERY_COLLECTION_PATH, item.id), {
        likes: alreadyLiked ? arrayRemove(userKey) : arrayUnion(userKey),
      });
      if (activeItem?.id === item.id) {
        setActiveItem(prev => prev ? {
          ...prev,
          likes: alreadyLiked
            ? likesArr.filter(id => id !== userKey)
            : [...likesArr, userKey],
        } : null);
      }
    } catch (err) {
      console.warn('좋아요 처리 오류:', err);
    }
  };

  const handleShareItem = async (item) => {
    const url = item.mediaType === 'video' && item.videoUrl
      ? item.videoUrl
      : `${window.location.origin}${window.location.pathname}#/gallery`;
    const shareText = `[화도벧엘교회 활동앨범] ${item.title} (${item.date || ''})\n${item.description || ''}`.trim();

    if (navigator.share) {
      try {
        await navigator.share({ title: item.title, text: shareText, url });
        return;
      } catch {
        // user canceled or unsupported -> fallback copy
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      if (showToast) showToast('📋 활동 링크가 복사되었습니다!');
    } catch {
      if (showToast) showToast('복사에 실패했습니다.');
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter(item => {
      if (typeFilter !== 'all' && item.mediaType !== typeFilter) return false;
      if (categoryFilter !== '전체' && item.category !== categoryFilter) return false;
      if (q) {
        const hay = `${item.title || ''} ${item.department || ''} ${item.description || ''} ${item.category || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, typeFilter, categoryFilter, searchQuery]);

  const userLikeKey = currentUser?.uid || localStorage.getItem('fcm_device_id') || 'guest';

  return (
    <div style={{ paddingBottom: '3.5rem', maxWidth: '980px', margin: '0 auto' }}>
      {/* 1. 상단 타이틀 + 관리자 등록 버튼 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(1.4rem, 4.5vw, 1.85rem)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)', margin: 0 }}>
            <Camera color="var(--accent-gold)" /> 교회 앨범 · 활동영상
          </h1>
          <p style={{ fontSize: 'clamp(0.82rem, 2.5vw, 0.9rem)', color: 'var(--text-secondary)', margin: '6px 0 0', lineHeight: 1.5, wordBreak: 'keep-all' }}>
            화도벧엘교회의 은혜로운 행사, 수련회, 부서 활동 영상과 사진 기록을 함께 나눕니다.
          </p>
        </div>

        {isAdmin && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => openCreateModal('video')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '8px 14px', borderRadius: '20px',
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none', color: '#fff', fontWeight: 800, fontSize: '0.84rem',
                cursor: 'pointer', boxShadow: '0 4px 12px rgba(239,68,68,0.3)'
              }}
            >
              <Video size={15} /> 유튜브 영상 등록
            </button>
            <button
              type="button"
              onClick={() => openCreateModal('photo')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '8px 14px', borderRadius: '20px',
                background: 'var(--accent-gold)',
                border: 'none', color: '#111', fontWeight: 800, fontSize: '0.84rem',
                cursor: 'pointer', boxShadow: '0 4px 12px rgba(212,175,55,0.3)'
              }}
            >
              <Plus size={15} /> 사진 앨범 등록
            </button>
          </div>
        )}
      </div>

      {/* 2. 유형 탭 + 검색 + 행사 카테고리 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '6px', background: 'var(--bg-secondary)', padding: '4px', borderRadius: '22px', border: '1px solid var(--glass-border)' }}>
            {[
              { id: 'all', label: `전체 (${items.length})` },
              { id: 'video', label: `🎬 활동 영상 (${items.filter(i => i.mediaType === 'video').length})` },
              { id: 'photo', label: `📸 활동 사진 (${items.filter(i => i.mediaType === 'photo').length})` },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => { setTypeFilter(tab.id); setVisibleCount(12); }}
                style={{
                  padding: '6px 12px', borderRadius: '18px', border: 'none', cursor: 'pointer',
                  background: typeFilter === tab.id ? 'var(--accent-gold)' : 'transparent',
                  color: typeFilter === tab.id ? '#111' : 'var(--text-secondary)',
                  fontWeight: 700, fontSize: '0.8rem', whiteSpace: 'nowrap', transition: 'all 0.15s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: '300px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(12); }}
              placeholder="행사 제목, 부서 검색..."
              style={{
                width: '100%', padding: '8px 12px 8px 34px', borderRadius: '18px',
                border: '1px solid var(--glass-border)', background: 'var(--bg-secondary)',
                color: 'var(--text-primary)', fontSize: '0.84rem', outline: 'none', boxSizing: 'border-box'
              }}
            />
          </div>
        </div>

        {/* 카테고리 칩 */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => { setCategoryFilter(cat); setVisibleCount(12); }}
              style={{
                padding: '5px 12px', borderRadius: '14px', border: '1px solid var(--glass-border)', cursor: 'pointer',
                background: categoryFilter === cat ? 'rgba(212,175,55,0.2)' : 'var(--glass-bg)',
                borderColor: categoryFilter === cat ? 'var(--accent-gold)' : 'var(--glass-border)',
                color: categoryFilter === cat ? 'var(--accent-gold)' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: '0.76rem', whiteSpace: 'nowrap', flexShrink: 0
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. 콘텐츠 그리드 */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
          <Loader size={32} style={{ animation: 'spin 1s linear infinite' }} />
          <p style={{ marginTop: '0.8rem', fontSize: '0.9rem' }}>교회 활동 앨범을 불러오는 중...</p>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem', color: 'var(--text-secondary)' }}>
          <FolderOpen size={44} style={{ opacity: 0.35, marginBottom: '0.8rem', color: 'var(--accent-gold)' }} />
          <p style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            아직 등록된 활동 기록이 없습니다.
          </p>
          <p style={{ margin: '6px 0 0', fontSize: '0.84rem', lineHeight: 1.55 }}>
            {isAdmin
              ? '우측 상단의 [유튜브 영상 등록] 또는 [사진 앨범 등록] 버튼으로 첫 활동 기록을 올려보세요!'
              : '곧 교회의 은혜로운 행사 영상과 사진이 올라옵니다.'}
          </p>
        </div>
      ) : (
        <>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
          gap: '16px'
        }}>
          {filteredItems.slice(0, visibleCount).map(item => {
            const isVideo = item.mediaType === 'video';
            const thumb = item.thumbnailUrl || (item.videoId ? `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg` : item.photos?.[0]);
            const likesArr = Array.isArray(item.likes) ? item.likes : [];
            const liked = likesArr.includes(userLikeKey);
            const photoCount = Array.isArray(item.photos) ? item.photos.length : 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                onClick={() => { setActiveItem(item); setActivePhotoIdx(0); }}
                style={{
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* 16:9 썸네일 */}
                <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#111', overflow: 'hidden' }}>
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={item.title}
                      loading="lazy"
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.3)' }}>
                      <ImageIcon size={36} />
                    </div>
                  )}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }} />

                  {/* 좌상단 카테고리 배지 */}
                  <span style={{
                    position: 'absolute', top: '10px', left: '10px',
                    padding: '3px 9px', borderRadius: '10px',
                    background: 'rgba(0,0,0,0.68)', backdropFilter: 'blur(4px)',
                    color: 'var(--accent-gold)', fontSize: '0.7rem', fontWeight: 800,
                    border: '1px solid rgba(212,175,55,0.35)'
                  }}>
                    {item.category || '일반 활동'}
                  </span>

                  {/* 우상단 영상/사진 개수 배지 */}
                  <span style={{
                    position: 'absolute', top: '10px', right: '10px',
                    padding: '3px 9px', borderRadius: '10px',
                    background: isVideo ? 'rgba(220,38,38,0.9)' : 'rgba(15,23,42,0.8)',
                    color: '#fff', fontSize: '0.7rem', fontWeight: 800,
                    display: 'inline-flex', alignItems: 'center', gap: '4px'
                  }}>
                    {isVideo ? <><Video size={11} /> 영상</> : <><ImageIcon size={11} /> {photoCount}장</>}
                  </span>

                  {/* 영상 재생 아이콘 오버레이 */}
                  {isVideo && (
                    <div style={{
                      position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                      width: '48px', height: '48px', borderRadius: '50%',
                      background: 'rgba(220,38,38,0.88)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
                    }}>
                      <Play size={22} color="#fff" fill="#fff" style={{ marginLeft: '2px' }} />
                    </div>
                  )}

                  {/* 하단 날짜 & 부서 */}
                  <div style={{
                    position: 'absolute', bottom: '8px', left: '10px', right: '10px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600
                  }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={11} /> {item.date || ''}
                    </span>
                    {item.department && (
                      <span style={{ background: 'rgba(255,255,255,0.16)', padding: '1px 7px', borderRadius: '8px' }}>
                        {item.department}
                      </span>
                    )}
                  </div>
                </div>

                {/* 카드 본문 */}
                <div style={{ padding: '13px 14px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.38, wordBreak: 'keep-all' }}>
                    {item.title}
                  </h3>
                  {item.description && (
                    <p style={{
                      margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'keep-all'
                    }}>
                      {item.description}
                    </p>
                  )}

                  {/* 하단 좋아요 + 관리자 버튼 */}
                  <div style={{ marginTop: 'auto', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={(e) => handleToggleLike(item, e)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '5px',
                        padding: '4px 10px', borderRadius: '14px',
                        background: liked ? 'rgba(244,63,94,0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${liked ? 'rgba(244,63,94,0.35)' : 'var(--glass-border)'}`,
                        color: liked ? '#fb7185' : 'var(--text-secondary)',
                        fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer'
                      }}
                    >
                      <Heart size={13} fill={liked ? '#fb7185' : 'none'} />
                      은혜요 {likesArr.length > 0 ? likesArr.length : ''}
                    </button>

                    {isAdmin && (
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          type="button"
                          onClick={(e) => openEditModal(item, e)}
                          title="수정"
                          style={{ padding: '5px', borderRadius: '8px', background: 'rgba(212,175,55,0.15)', border: 'none', color: 'var(--accent-gold)', cursor: 'pointer' }}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(item, e)}
                          title="삭제"
                          style={{ padding: '5px', borderRadius: '8px', background: 'rgba(239,68,68,0.14)', border: 'none', color: '#f87171', cursor: 'pointer' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredItems.length > visibleCount && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
            <button
              type="button"
              onClick={() => setVisibleCount(c => c + 12)}
              style={{
                padding: '10px 24px',
                borderRadius: '22px',
                background: 'rgba(212,175,55,0.14)',
                border: '1px solid rgba(212,175,55,0.4)',
                color: 'var(--accent-gold)',
                fontSize: '0.88rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              더 보기 (+{filteredItems.length - visibleCount}개 남음)
            </button>
          </div>
        )}
        </>
      )}

      {/* 4. 상세 뷰어 모달 (유튜브 플레이어 / 사진 라이트박스) */}
      <AnimatePresence>
        {activeItem && (() => {
          const isVideo = activeItem.mediaType === 'video';
          const ytInfo = isVideo ? toYouTubeEmbedUrl(activeItem.videoUrl) : null;
          const photos = Array.isArray(activeItem.photos) ? activeItem.photos : [];
          const likesArr = Array.isArray(activeItem.likes) ? activeItem.likes : [];
          const liked = likesArr.includes(userLikeKey);

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '14px'
              }}
            >
              <motion.div
                initial={{ scale: 0.94, y: 16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 16 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%', maxWidth: '780px', maxHeight: '92vh',
                  background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
                  borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column',
                  boxShadow: '0 24px 54px rgba(0,0,0,0.65)'
                }}
              >
                {/* 헤더 */}
                <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#111', background: 'var(--accent-gold)', padding: '2px 8px', borderRadius: '8px' }}>
                        {activeItem.category || '일반 활동'}
                      </span>
                      {activeItem.date && (
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{activeItem.date}</span>
                      )}
                      {activeItem.department && (
                        <span style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 700 }}>· {activeItem.department}</span>
                      )}
                    </div>
                    <h3 style={{ margin: '5px 0 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', wordBreak: 'keep-all' }}>
                      {activeItem.title}
                    </h3>
                  </div>
                  <button onClick={() => setActiveItem(null)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px', flexShrink: 0 }}>
                    <X size={22} />
                  </button>
                </div>

                {/* 본문 스크롤 */}
                <div style={{ overflowY: 'auto', flex: 1 }}>
                  {isVideo ? (
                    <div>
                      {ytInfo ? (
                        <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#000' }}>
                          <iframe
                            src={ytInfo.embedUrl}
                            title={activeItem.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                          />
                        </div>
                      ) : (
                        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                          영상 주소를 열 수 없습니다.
                        </div>
                      )}
                      {activeItem.videoUrl && (
                        <div style={{ padding: '10px 18px 0', display: 'flex', justifyContent: 'flex-end' }}>
                          <a
                            href={activeItem.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#f87171', textDecoration: 'none', fontWeight: 700 }}
                          >
                            유튜브 앱에서 크게 보기 <ExternalLink size={12} />
                          </a>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div>
                      {photos.length > 0 && (
                        <div style={{ position: 'relative', background: '#0a0a0c', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '260px', maxHeight: '58vh' }}>
                          <img
                            src={photos[activePhotoIdx] || photos[0]}
                            alt={`${activeItem.title} (${activePhotoIdx + 1}/${photos.length})`}
                            style={{ maxWidth: '100%', maxHeight: '58vh', objectFit: 'contain', display: 'block' }}
                          />
                          {photos.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={() => setActivePhotoIdx(idx => (idx - 1 + photos.length) % photos.length)}
                                style={{
                                  position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)',
                                  width: '36px', height: '36px', borderRadius: '50%', border: 'none',
                                  background: 'rgba(0,0,0,0.65)', color: '#fff', cursor: 'pointer',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}
                              >
                                <ChevronLeft size={20} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setActivePhotoIdx(idx => (idx + 1) % photos.length)}
                                style={{
                                  position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
                                  width: '36px', height: '36px', borderRadius: '50%', border: 'none',
                                  background: 'rgba(0,0,0,0.65)', color: '#fff', cursor: 'pointer',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}
                              >
                                <ChevronRight size={20} />
                              </button>
                              <span style={{
                                position: 'absolute', bottom: '10px', right: '12px',
                                padding: '3px 10px', borderRadius: '12px',
                                background: 'rgba(0,0,0,0.72)', color: '#fff', fontSize: '0.75rem', fontWeight: 700
                              }}>
                                {activePhotoIdx + 1} / {photos.length}
                              </span>
                            </>
                          )}
                        </div>
                      )}

                      {/* 썸네일 스트립 */}
                      {photos.length > 1 && (
                        <div style={{ display: 'flex', gap: '6px', padding: '10px 16px', overflowX: 'auto', background: 'rgba(0,0,0,0.25)' }}>
                          {photos.map((url, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActivePhotoIdx(idx)}
                              style={{
                                padding: 0, borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', flexShrink: 0,
                                border: idx === activePhotoIdx ? '2px solid var(--accent-gold)' : '2px solid transparent',
                                opacity: idx === activePhotoIdx ? 1 : 0.6
                              }}
                            >
                              <img src={url} alt="" style={{ width: '56px', height: '44px', objectFit: 'cover', display: 'block' }} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeItem.description && (
                    <div style={{ padding: '16px 18px', fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'keep-all' }}>
                      {activeItem.description}
                    </div>
                  )}
                </div>

                {/* 하단 바 */}
                <div style={{ padding: '12px 18px', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={(e) => handleToggleLike(activeItem, e)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '5px',
                        padding: '7px 14px', borderRadius: '16px',
                        background: liked ? 'rgba(244,63,94,0.18)' : 'rgba(255,255,255,0.06)',
                        border: `1px solid ${liked ? 'rgba(244,63,94,0.4)' : 'var(--glass-border)'}`,
                        color: liked ? '#fb7185' : 'var(--text-primary)',
                        fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer'
                      }}
                    >
                      <Heart size={14} fill={liked ? '#fb7185' : 'none'} /> 은혜요 {likesArr.length > 0 ? likesArr.length : ''}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShareItem(activeItem)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '5px',
                        padding: '7px 14px', borderRadius: '16px',
                        background: 'rgba(255,255,255,0.06)', border: '1px solid var(--glass-border)',
                        color: 'var(--text-primary)', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer'
                      }}
                    >
                      <Share2 size={14} /> 공유
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    style={{ padding: '7px 18px', borderRadius: '16px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'var(--text-primary)', fontSize: '0.84rem', fontWeight: 700, cursor: 'pointer' }}
                  >
                    닫기
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* 5. 관리자 등록 / 수정 모달 */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isSubmitting && setIsFormOpen(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 10000,
              background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(6px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
            }}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%', maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto',
                background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
                borderRadius: '20px', padding: '20px', boxSizing: 'border-box',
                boxShadow: '0 24px 50px rgba(0,0,0,0.55)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                  {editingItem ? '활동 기록 수정' : '교회 활동 영상 · 사진 등록'}
                </h2>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setIsFormOpen(false)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* 등록 유형 선택 */}
              {!editingItem && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '14px' }}>
                  <button
                    type="button"
                    onClick={() => setFormType('video')}
                    style={{
                      padding: '10px', borderRadius: '12px', cursor: 'pointer',
                      border: `1.5px solid ${formType === 'video' ? '#ef4444' : 'var(--glass-border)'}`,
                      background: formType === 'video' ? 'rgba(239,68,68,0.14)' : 'var(--glass-bg)',
                      color: formType === 'video' ? '#f87171' : 'var(--text-secondary)',
                      fontWeight: 800, fontSize: '0.86rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                    }}
                  >
                    <Video size={16} /> 유튜브 영상 링크
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormType('photo')}
                    style={{
                      padding: '10px', borderRadius: '12px', cursor: 'pointer',
                      border: `1.5px solid ${formType === 'photo' ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
                      background: formType === 'photo' ? 'rgba(212,175,55,0.14)' : 'var(--glass-bg)',
                      color: formType === 'photo' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      fontWeight: 800, fontSize: '0.86rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                    }}
                  >
                    <Camera size={16} /> 사진 앨범 업로드
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {formType === 'video' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      유튜브 영상 링크 * (일반 영상 / 쇼츠 / 라이브 모두 지원)
                    </label>
                    <input
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://youtu.be/... 또는 https://www.youtube.com/watch?v=..."
                      required
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: '10px',
                        border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                        color: 'var(--text-primary)', fontSize: '0.88rem', boxSizing: 'border-box'
                      }}
                    />
                    {youtubeUrl && (
                      ytPreviewInfo ? (
                        <div style={{ marginTop: '8px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(34,197,94,0.4)', position: 'relative' }}>
                          <img
                            src={`https://img.youtube.com/vi/${ytPreviewInfo.videoId}/hqdefault.jpg`}
                            alt="유튜브 썸네일 미리보기"
                            style={{ width: '100%', maxHeight: '160px', objectFit: 'cover', display: 'block' }}
                          />
                          <span style={{ position: 'absolute', bottom: '6px', right: '8px', background: 'rgba(22,163,74,0.9)', color: '#fff', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '8px' }}>
                            ✅ 썸네일 자동 연결됨
                          </span>
                        </div>
                      ) : (
                        <p style={{ margin: '5px 0 0', fontSize: '0.76rem', color: '#f87171' }}>
                          유튜브 영상 주소를 인식하지 못했습니다. 링크를 다시 확인해주세요.
                        </p>
                      )
                    )}
                  </div>
                )}

                {formType === 'photo' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                        활동 사진 선택 * (무료 GitHub 저장 · 자동 압축 · 최대 20장)
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowGitHubTokenModal(true)}
                        style={{ background: 'none', border: 'none', color: 'var(--accent-gold)', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        토큰 설정
                      </button>
                    </div>
                    <label style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      padding: '14px', borderRadius: '12px', cursor: 'pointer',
                      border: '1.5px dashed rgba(212,175,55,0.5)', background: 'rgba(212,175,55,0.06)',
                      color: 'var(--accent-gold)', fontSize: '0.86rem', fontWeight: 700
                    }}>
                      <Plus size={18} /> 사진 파일 선택하기 ({existingPhotos.length + newPhotoItems.length}장 준비됨)
                      <input type="file" accept="image/*" multiple onChange={handlePhotoFilesChange} style={{ display: 'none' }} />
                    </label>

                    {/* 외부 이미지 URL 직접 추가 옵션 */}
                    <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                      <input
                        type="url"
                        value={externalPhotoUrlInput}
                        onChange={(e) => setExternalPhotoUrlInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddExternalPhotoUrl(); } }}
                        placeholder="또는 외부 사진 URL 붙여넣기 (https://...)"
                        style={{
                          flex: 1, padding: '8px 10px', borderRadius: '10px',
                          border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                          color: 'var(--text-primary)', fontSize: '0.8rem', boxSizing: 'border-box'
                        }}
                      />
                      <button
                        type="button"
                        onClick={handleAddExternalPhotoUrl}
                        style={{
                          padding: '8px 12px', borderRadius: '10px', border: '1px solid var(--glass-border)',
                          background: 'rgba(255,255,255,0.07)', color: 'var(--text-primary)', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer'
                        }}
                      >
                        추가
                      </button>
                    </div>

                    {(existingPhotos.length > 0 || newPhotoItems.length > 0) && (
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                        {existingPhotos.map((url, idx) => (
                          <div key={`ex-${idx}`} style={{ position: 'relative', width: '72px', height: '72px', borderRadius: '8px', overflow: 'hidden' }}>
                            <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button
                              type="button"
                              onClick={() => setExistingPhotos(prev => prev.filter((_, i) => i !== idx))}
                              style={{ position: 'absolute', top: '2px', right: '2px', width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(0,0,0,0.75)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                        {newPhotoItems.map((entry, idx) => (
                          <div key={`new-${idx}`} style={{ position: 'relative', width: '72px', height: '72px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--accent-gold)' }}>
                            <img src={entry.previewUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button
                              type="button"
                              onClick={() => {
                                if (entry.previewUrl) URL.revokeObjectURL(entry.previewUrl);
                                setNewPhotoItems(prev => prev.filter((_, i) => i !== idx));
                              }}
                              style={{ position: 'absolute', top: '2px', right: '2px', width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(0,0,0,0.75)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    행사 / 제목 *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="예: 2026 여름 전교인 수련회 하이라이트"
                    required
                    style={{
                      width: '100%', padding: '10px 12px', borderRadius: '10px',
                      border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                      color: 'var(--text-primary)', fontSize: '0.9rem', boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      날짜
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      style={{
                        width: '100%', padding: '9px 10px', borderRadius: '10px',
                        border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                        color: 'var(--text-primary)', fontSize: '0.86rem', boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      분류
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      style={{
                        width: '100%', padding: '9px 10px', borderRadius: '10px',
                        border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                        color: 'var(--text-primary)', fontSize: '0.86rem', boxSizing: 'border-box'
                      }}
                    >
                      {CATEGORIES.filter(c => c !== '전체').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    담당 부서 / 기관 (선택)
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="예: 전교인, 요셉청년부, 에스겔학생부, 찬양대"
                    style={{
                      width: '100%', padding: '9px 12px', borderRadius: '10px',
                      border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                      color: 'var(--text-primary)', fontSize: '0.88rem', boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    활동 소개 / 메모 (선택)
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="은혜로웠던 행사 내용이나 간단한 설명을 적어주세요."
                    style={{
                      width: '100%', padding: '9px 12px', borderRadius: '10px',
                      border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                      color: 'var(--text-primary)', fontSize: '0.88rem', resize: 'vertical', boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    marginTop: '4px', padding: '12px', borderRadius: '12px', border: 'none',
                    background: 'linear-gradient(135deg, var(--accent-gold), #c99a1e)',
                    color: '#111', fontWeight: 800, fontSize: '0.94rem', cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    opacity: isSubmitting ? 0.7 : 1
                  }}
                >
                  {isSubmitting ? (uploadStatus || '저장 중...') : editingItem ? '수정 저장하기' : '등록하기'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* 6. GitHub 토큰 설정 모달 (미등록/만료 시) */}
      <AnimatePresence>
        {showGitHubTokenModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isSavingGitHubToken && setShowGitHubTokenModal(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 10001,
              background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
            }}
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%', maxWidth: '420px',
                background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
                borderRadius: '18px', padding: '20px', boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                  🐙 무료 사진 업로드용 GitHub 토큰
                </h3>
                <button type="button" onClick={() => setShowGitHubTokenModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0 0 12px' }}>
                설교 PDF 업로드와 동일한 GitHub 토큰(repo 권한)을 한 번만 저장하면 PC·모바일 어디서나 무료로 대용량 활동 사진을 올릴 수 있습니다.
              </p>
              <form onSubmit={handleSaveGitHubToken} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                  type="password"
                  value={githubTokenInput}
                  onChange={(e) => setGithubTokenInput(e.target.value)}
                  placeholder="ghp_... 또는 github_pat_..."
                  required
                  style={{
                    width: '100%', padding: '10px 12px', borderRadius: '10px',
                    border: '1px solid var(--glass-border)', background: 'var(--bg-primary)',
                    color: 'var(--text-primary)', fontSize: '0.88rem', boxSizing: 'border-box'
                  }}
                />
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setShowGitHubTokenModal(false)} style={{ padding: '8px 14px', borderRadius: '10px', border: '1px solid var(--glass-border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.84rem' }}>
                    취소
                  </button>
                  <button type="submit" disabled={isSavingGitHubToken} style={{ padding: '8px 16px', borderRadius: '10px', border: 'none', background: 'var(--accent-gold)', color: '#111', fontWeight: 800, cursor: 'pointer', fontSize: '0.84rem' }}>
                    {isSavingGitHubToken ? '저장 중...' : '저장하기'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

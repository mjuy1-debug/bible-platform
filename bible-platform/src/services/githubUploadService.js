import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export const GITHUB_STORAGE_KEY = 'joshua_github_token';
export const GITHUB_OWNER = 'mjuy1-debug';
export const GITHUB_REPO = 'bible-platform';
export const GITHUB_PDF_FOLDER = 'bible-platform/public/pdfs';
export const GITHUB_GALLERY_FOLDER = 'bible-platform/public/gallery';
export const GITHUB_BULLETIN_FOLDER = 'bible-platform/public/bulletins';
export const GITHUB_PODCAST_FOLDER = 'bible-platform/public/podcasts';

// 1. GitHub 토큰 가져오기 (localStorage 우선, 없으면 Firestore 전역 설정 확인)
export const getGitHubToken = async () => {
  const localToken = localStorage.getItem(GITHUB_STORAGE_KEY);
  if (localToken && localToken.trim()) return localToken.trim();

  try {
    const docSnap = await getDoc(doc(db, 'churchConfig', 'githubSettings'));
    if (docSnap.exists()) {
      const remoteToken = docSnap.data()?.githubToken;
      if (remoteToken && remoteToken.trim()) {
        localStorage.setItem(GITHUB_STORAGE_KEY, remoteToken.trim());
        return remoteToken.trim();
      }
    }
  } catch (err) {
    console.warn('Firestore GitHub 설정 조회 실패:', err);
  }
  return '';
};

// 2. GitHub 토큰 저장하기 (로컬 + Firestore 동시 저장)
export const saveGitHubToken = async (token) => {
  if (!token) return;
  const cleanToken = token.trim();
  localStorage.setItem(GITHUB_STORAGE_KEY, cleanToken);
  try {
    await setDoc(doc(db, 'churchConfig', 'githubSettings'), {
      githubToken: cleanToken,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (err) {
    console.warn('Firestore GitHub 토큰 저장 실패:', err);
  }
};

// ArrayBuffer -> Base64 안전 변환 (대용량 파일 스택 오버플로우 방지)
function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  const chunkSize = 0x8000; // 32KB chunk
  for (let i = 0; i < len; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + chunkSize, len)));
  }
  return btoa(binary);
}

// 3. GitHub Contents API로 PDF 파일 직접 업로드 및 자동 커밋
export const uploadPdfToGitHub = async (file, explicitToken = '') => {
  const token = explicitToken || await getGitHubToken();
  if (!token) {
    throw new Error('NO_GITHUB_TOKEN');
  }

  if (!file) {
    throw new Error('업로드할 PDF 파일이 없습니다.');
  }

  // 1. 파일을 ArrayBuffer로 읽은 후 Base64 변환
  const arrayBuffer = await file.arrayBuffer();
  const base64Content = arrayBufferToBase64(arrayBuffer);

  const safeFileName = `sermon_${Date.now()}.pdf`;
  const apiPath = `${GITHUB_PDF_FOLDER}/${safeFileName}`;
  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${apiPath}`;

  const commitMessage = `docs(sermon): 설교 요약 PDF 자동 업로드 (${safeFileName})`;

  // 2. GitHub Contents API 호출 (PUT)
  const response = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch: 'main'
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 401 || response.status === 403) {
      throw new Error('GITHUB_TOKEN_INVALID');
    }
    throw new Error(errorData?.message || `GitHub 업로드 실패 (HTTP ${response.status})`);
  }

  const resultData = await response.json();
  console.log('✅ GitHub PDF 커밋 완료:', resultData);

  // 우리 플랫폼에서 사용할 정적 파일 경로 반환
  return {
    ok: true,
    fileName: safeFileName,
    fileUrl: `/pdfs/${safeFileName}`,
    downloadUrl: resultData.content?.download_url || '',
    commitSha: resultData.commit?.sha || ''
  };
};

// 4. GitHub Git Data API로 여러 장의 활동 사진을 단일 커밋으로 일괄 업로드 ($0 비용 / 즉시 노출)
export const uploadGalleryPhotosToGitHub = async (files = [], { albumTitle = '', explicitToken = '', onProgress = null } = {}) => {
  const token = explicitToken || await getGitHubToken();
  if (!token) {
    throw new Error('NO_GITHUB_TOKEN');
  }
  if (!Array.isArray(files) || files.length === 0) {
    throw new Error('업로드할 사진 파일이 없습니다.');
  }

  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
  };
  const baseApi = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`;

  const ghJson = async (url, init = {}) => {
    const res = await fetch(url, { ...init, headers });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      if (res.status === 401 || res.status === 403) {
        throw new Error('GITHUB_TOKEN_INVALID');
      }
      const err = new Error(errBody?.message || `GitHub 요청 실패 (HTTP ${res.status})`);
      err.status = res.status;
      throw err;
    }
    return res.json();
  };

  const albumSlug = `album_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const uploadedPaths = [];
  const treeEntries = [];

  // 1) 모든 사진을 Git Blob으로 생성 (3개씩 병렬 처리)
  for (let i = 0; i < files.length; i += 3) {
    const batch = files.slice(i, i + 3);
    const results = await Promise.all(
      batch.map(async (file, offset) => {
        const idx = i + offset;
        const arrayBuffer = await file.arrayBuffer();
        const base64Content = arrayBufferToBase64(arrayBuffer);
        const blobData = await ghJson(`${baseApi}/git/blobs`, {
          method: 'POST',
          body: JSON.stringify({ content: base64Content, encoding: 'base64' }),
        });
        const repoPath = `${GITHUB_GALLERY_FOLDER}/${albumSlug}/photo_${String(idx + 1).padStart(2, '0')}.jpg`;
        return { repoPath, sha: blobData.sha };
      })
    );

    results.forEach(({ repoPath, sha }) => {
      uploadedPaths.push(repoPath);
      treeEntries.push({ path: repoPath, mode: '100644', type: 'blob', sha });
    });

    if (onProgress) {
      onProgress(Math.min(i + batch.length, files.length), files.length);
    }
  }

  // 2) 최신 main 브랜치 트리에 단일 커밋으로 추가 (동시 푸시 충돌 시 1회 재시도)
  const commitMsg = `docs(gallery): 교회 활동 사진 등록 (${String(albumTitle || '앨범').slice(0, 40)}, ${files.length}장)`;

  for (let attempt = 0; attempt < 2; attempt++) {
    const refData = await ghJson(`${baseApi}/git/ref/heads/main`);
    const latestCommitSha = refData.object.sha;
    const commitData = await ghJson(`${baseApi}/git/commits/${latestCommitSha}`);
    const baseTreeSha = commitData.tree.sha;

    const newTreeData = await ghJson(`${baseApi}/git/trees`, {
      method: 'POST',
      body: JSON.stringify({ base_tree: baseTreeSha, tree: treeEntries }),
    });

    const newCommitData = await ghJson(`${baseApi}/git/commits`, {
      method: 'POST',
      body: JSON.stringify({
        message: commitMsg,
        tree: newTreeData.sha,
        parents: [latestCommitSha],
      }),
    });

    try {
      await ghJson(`${baseApi}/git/refs/heads/main`, {
        method: 'PATCH',
        body: JSON.stringify({ sha: newCommitData.sha, force: false }),
      });
      break;
    } catch (patchErr) {
      if (attempt === 0 && (patchErr.status === 422 || String(patchErr.message).includes('fast forward'))) {
        continue;
      }
      throw patchErr;
    }
  }

  // raw.githubusercontent.com 주소 반환 (배포 대기 없이 업로드 직후 즉시 이미지 표시)
  const urls = uploadedPaths.map(
    (repoPath) => `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/${repoPath}`
  );

  return {
    ok: true,
    urls,
    count: urls.length,
  };
};

// 5. GitHub Contents API로 스마트주보 소식 이미지 업로드 ($0 비용 / 즉시 노출)
export const uploadBulletinImageToGitHub = async (file, { title = '', explicitToken = '' } = {}) => {
  const token = explicitToken || await getGitHubToken();
  if (!token) {
    throw new Error('NO_GITHUB_TOKEN');
  }
  if (!file) {
    throw new Error('업로드할 이미지 파일이 없습니다.');
  }

  const arrayBuffer = await file.arrayBuffer();
  const base64Content = arrayBufferToBase64(arrayBuffer);

  const safeFileName = `news_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.jpg`;
  const apiPath = `${GITHUB_BULLETIN_FOLDER}/${safeFileName}`;
  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${apiPath}`;
  const commitMessage = `docs(bulletin): 스마트주보 소식 이미지 업로드 (${String(title || safeFileName).slice(0, 40)})`;

  const response = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch: 'main'
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 401 || response.status === 403) {
      throw new Error('GITHUB_TOKEN_INVALID');
    }
    throw new Error(errorData?.message || `GitHub 이미지 업로드 실패 (HTTP ${response.status})`);
  }

  // raw.githubusercontent.com 주소 반환 (배포 대기 없이 즉시 표시)
  return {
    ok: true,
    fileName: safeFileName,
    url: `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/${apiPath}`,
  };
};

// 6. GitHub Contents API로 설교 AI 팟캐스트 오디오 파일(m4a/mp3 등) 업로드 ($0 비용 / 즉시 스트리밍)
export const uploadPodcastToGitHub = async (file, { title = '', explicitToken = '' } = {}) => {
  const token = explicitToken || await getGitHubToken();
  if (!token) {
    throw new Error('NO_GITHUB_TOKEN');
  }
  if (!file) {
    throw new Error('업로드할 오디오 파일이 없습니다.');
  }
  // GitHub Contents API 안정 한도 체크 (~25MB 이하 권장)
  if (file.size > 25 * 1024 * 1024) {
    throw new Error('파일 크기가 25MB를 초과합니다. (NotebookLM 오디오는 보통 10~15MB 이하입니다)');
  }

  const extMatch = String(file.name || '').toLowerCase().match(/\.(mp3|m4a|wav|ogg|aac)$/);
  const ext = extMatch ? extMatch[1] : 'm4a';
  const safeFileName = `podcast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const apiPath = `${GITHUB_PODCAST_FOLDER}/${safeFileName}`;
  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${apiPath}`;

  const arrayBuffer = await file.arrayBuffer();
  const base64Content = arrayBufferToBase64(arrayBuffer);
  const commitMessage = `docs(podcast): 설교 AI 팟캐스트 오디오 자동 업로드 (${String(title || safeFileName).slice(0, 40)})`;

  const response = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch: 'main'
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 401 || response.status === 403) {
      throw new Error('GITHUB_TOKEN_INVALID');
    }
    throw new Error(errorData?.message || `GitHub 오디오 업로드 실패 (HTTP ${response.status})`);
  }

  // raw.githubusercontent.com 주소 반환 (배포 대기 없이 업로드 직후 즉시 재생)
  return {
    ok: true,
    fileName: safeFileName,
    fileUrl: `/podcasts/${safeFileName}`,
    url: `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/${apiPath}`,
  };
};

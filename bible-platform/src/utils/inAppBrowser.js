// 카카오톡 등 인앱 브라우저 감지 및 외부 브라우저(Safari / Chrome) 전환 유틸리티

export function detectInAppBrowser() {
  if (typeof navigator === 'undefined') {
    return { isKakao: false, isInApp: false, isIOS: false, isAndroid: false };
  }
  const ua = navigator.userAgent || '';
  const isKakao = /KAKAOTALK/i.test(ua);
  const isInApp = isKakao || /NAVER|Line|FBAN|FBAV|Instagram|SamsungBrowser.*CrossApp/i.test(ua);
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  return { isKakao, isInApp, isIOS, isAndroid };
}

export function openInExternalBrowser(targetUrl) {
  if (typeof window === 'undefined') return false;
  const url = targetUrl || window.location.href;
  const { isKakao, isAndroid } = detectInAppBrowser();

  try {
    if (isKakao) {
      window.location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}`;
      return true;
    }
    if (isAndroid) {
      const noScheme = url.replace(/^https?:\/\//i, '');
      window.location.href = `intent://${noScheme}#Intent;scheme=https;package=com.android.chrome;end`;
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export async function copyUrlSafely(targetUrl) {
  const url = targetUrl || (typeof window !== 'undefined' ? window.location.href : '');
  if (!url) return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fallback below for restricted iOS WKWebView
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, url.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return Boolean(ok);
  } catch {
    return false;
  }
}

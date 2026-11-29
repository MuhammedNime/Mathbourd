interface AndroidNativeSaveBridge {
  beginSaveFile: (fileName: string) => string;
  appendFileChunk: (token: string, base64Chunk: string) => boolean;
  finishSaveToDownloads: (token: string, fileName: string, mimeType: string) => string;
  finishShareFile: (token: string, fileName: string, mimeType: string) => boolean;
}

declare global {
  interface Window {
    AndroidNativeSave?: AndroidNativeSaveBridge;
  }
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const sliceSize = 0x1000; // Safe on older Android Chrome/WebView call stacks
  for (let i = 0; i < bytes.length; i += sliceSize) {
    const end = Math.min(bytes.length, i + sliceSize);
    let chunkStr = '';
    for (let j = i; j < end; j++) {
      chunkStr += String.fromCharCode(bytes[j]);
    }
    binary += chunkStr;
  }
  return btoa(binary);
}

async function streamBlobToAndroidBridge(
  bridge: AndroidNativeSaveBridge,
  blob: Blob,
  fileName: string
): Promise<string> {
  const token = bridge.beginSaveFile(fileName);
  if (!token) throw new Error('تعذر تهيئة حفظ الملف على الجهاز');

  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const chunkBytes = 192 * 1024; // 192 KB per Binder call (< 300 KB base64)
  for (let offset = 0; offset < bytes.length; offset += chunkBytes) {
    const chunk = bytes.subarray(offset, Math.min(bytes.length, offset + chunkBytes));
    const ok = bridge.appendFileChunk(token, uint8ToBase64(chunk));
    if (!ok) throw new Error('تعذر كتابة جزء من الملف على الجهاز');
  }
  return token;
}

export function isAndroidNativeApp(): boolean {
  return typeof window !== 'undefined' && Boolean(window.AndroidNativeSave);
}

export interface SaveBlobResult {
  native: boolean;
  shared?: boolean;
  path?: string;
}

export async function saveBlobSmart(
  blob: Blob,
  fileName: string,
  mimeType: string
): Promise<SaveBlobResult> {
  if (!blob || blob.size === 0) {
    throw new Error('الملف الناتج فارغ ولا يمكن حفظه');
  }

  const bridge = typeof window !== 'undefined' ? window.AndroidNativeSave : undefined;
  if (bridge) {
    const token = await streamBlobToAndroidBridge(bridge, blob, fileName);
    const savedPath = bridge.finishSaveToDownloads(token, fileName, mimeType);
    if (!savedPath) throw new Error('فشل حفظ الملف في ذاكرة الجهاز');
    if (savedPath === 'shared') {
      return { native: true, shared: true, path: fileName };
    }
    return { native: true, path: savedPath };
  }

  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try {
        a.remove();
      } catch {
        // ignore
      }
    }, 500);
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return { native: false, path: fileName };
  } catch (err) {
    URL.revokeObjectURL(url);
    throw err;
  }
}

export async function shareBlobSmart(
  blob: Blob,
  fileName: string,
  mimeType: string,
  shareTitle?: string
): Promise<SaveBlobResult> {
  if (!blob || blob.size === 0) {
    throw new Error('الملف فارغ ولا يمكن مشاركته');
  }

  const bridge = typeof window !== 'undefined' ? window.AndroidNativeSave : undefined;
  if (bridge) {
    const token = await streamBlobToAndroidBridge(bridge, blob, fileName);
    const ok = bridge.finishShareFile(token, fileName, mimeType);
    if (!ok) throw new Error('تعذر فتح نافذة المشاركة على الجهاز');
    return { native: true, shared: true, path: fileName };
  }

  const file = new File([blob], fileName, { type: mimeType });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: shareTitle || fileName,
        text: 'درس رياضيات مسجل عبر Math Board Studio',
        files: [file],
      });
      return { native: false, shared: true, path: fileName };
    } catch {
      // User cancelled or share unsupported -> fallback to download
    }
  }
  return saveBlobSmart(blob, fileName, mimeType);
}

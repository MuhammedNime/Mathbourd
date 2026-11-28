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
  const sliceSize = 0x8000;
  for (let i = 0; i < bytes.length; i += sliceSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + sliceSize));
  }
  return btoa(binary);
}

async function streamBlobToAndroidBridge(
  bridge: AndroidNativeSaveBridge,
  blob: Blob,
  fileName: string
): Promise<string> {
  const token = bridge.beginSaveFile(fileName);
  if (!token) throw new Error('Failed to start native save');

  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const chunkBytes = 192 * 1024; // 192 KB per Binder call (< 300 KB base64)
  for (let offset = 0; offset < bytes.length; offset += chunkBytes) {
    const chunk = bytes.subarray(offset, Math.min(bytes.length, offset + chunkBytes));
    const ok = bridge.appendFileChunk(token, uint8ToBase64(chunk));
    if (!ok) throw new Error('Failed writing chunk to Android');
  }
  return token;
}

export function isAndroidNativeApp(): boolean {
  return typeof window !== 'undefined' && Boolean(window.AndroidNativeSave);
}

export async function saveBlobSmart(
  blob: Blob,
  fileName: string,
  mimeType: string
): Promise<{ native: boolean; path?: string }> {
  const bridge = typeof window !== 'undefined' ? window.AndroidNativeSave : undefined;
  if (bridge) {
    const token = await streamBlobToAndroidBridge(bridge, blob, fileName);
    const savedPath = bridge.finishSaveToDownloads(token, fileName, mimeType);
    if (!savedPath) throw new Error('Failed saving file on Android');
    return { native: true, path: savedPath };
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
  return { native: false };
}

export async function shareBlobSmart(
  blob: Blob,
  fileName: string,
  mimeType: string,
  shareTitle?: string
): Promise<void> {
  const bridge = typeof window !== 'undefined' ? window.AndroidNativeSave : undefined;
  if (bridge) {
    const token = await streamBlobToAndroidBridge(bridge, blob, fileName);
    bridge.finishShareFile(token, fileName, mimeType);
    return;
  }

  const file = new File([blob], fileName, { type: mimeType });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: shareTitle || fileName,
        text: 'درس رياضيات مسجل عبر Math Board Studio',
        files: [file],
      });
      return;
    } catch {
      // User cancelled or share unsupported -> fallback to download
    }
  }
  await saveBlobSmart(blob, fileName, mimeType);
}

package com.mathboard.studio;

import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

public class MainActivity extends BridgeActivity {
    private static final int STORAGE_REQ_CODE = 1042;
    private static final int MEDIA_REQ_CODE = 1043;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Keep screen awake during live teaching & lesson recording
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Request legacy storage write permission on Android 6 - 9 (including Android 7 tablets)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            List<String> needed = new ArrayList<>();
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.WRITE_EXTERNAL_STORAGE)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.WRITE_EXTERNAL_STORAGE);
            }
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.READ_EXTERNAL_STORAGE);
            }
            if (!needed.isEmpty()) {
                ActivityCompat.requestPermissions(this, needed.toArray(new String[0]), STORAGE_REQ_CODE);
            }
        }

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.setBackgroundColor(0xFF090E1A);
            WebSettings settings = webView.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setAllowFileAccess(true);
            settings.setAllowContentAccess(true);
            settings.setCacheMode(WebSettings.LOAD_DEFAULT);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
            webView.addJavascriptInterface(new AndroidSaveBridge(), "AndroidNativeSave");

            webView.setDownloadListener(new DownloadListener() {
                @Override
                public void onDownloadStart(String url, String userAgent, String contentDisposition, String mimetype, long contentLength) {
                    if (url != null && !url.startsWith("blob:")) {
                        try {
                            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                            startActivity(i);
                        } catch (Exception ignored) {
                        }
                    }
                }
            });
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == MEDIA_REQ_CODE && getBridge() != null && getBridge().getWebView() != null) {
            final boolean hasCam = ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA)
                    == PackageManager.PERMISSION_GRANTED;
            final boolean hasMic = ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
                    == PackageManager.PERMISSION_GRANTED;
            WebView webView = getBridge().getWebView();
            webView.post(() -> webView.evaluateJavascript(
                    "window.__mbsOnAndroidMediaPerm && window.__mbsOnAndroidMediaPerm({cam:" + hasCam + ",mic:" + hasMic + "});",
                    null
            ));
        }
    }

    private class AndroidSaveBridge {
        private final Map<String, File> pendingFiles = new ConcurrentHashMap<>();

        @JavascriptInterface
        public boolean hasCameraPermission() {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
            return ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.CAMERA)
                    == PackageManager.PERMISSION_GRANTED;
        }

        @JavascriptInterface
        public boolean hasAudioPermission() {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
            return ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                    == PackageManager.PERMISSION_GRANTED;
        }

        @JavascriptInterface
        public boolean hasMediaPermissions() {
            return hasCameraPermission() && hasAudioPermission();
        }

        @JavascriptInterface
        public boolean ensureMediaPermissions() {
            return ensureMediaPermissionsFor(true, true);
        }

        @JavascriptInterface
        public boolean ensureMediaPermissionsFor(boolean needCamera, boolean needAudio) {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
            List<String> needed = new ArrayList<>();
            if (needCamera && ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.CAMERA)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.CAMERA);
            }
            if (needAudio && ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.RECORD_AUDIO);
            }
            if (needed.isEmpty()) return true;
            runOnUiThread(() -> ActivityCompat.requestPermissions(
                    MainActivity.this,
                    needed.toArray(new String[0]),
                    MEDIA_REQ_CODE
            ));
            return false;
        }

        @JavascriptInterface
        public String beginSaveFile(String fileName) {
            try {
                File dir = new File(getCacheDir(), "exports");
                if (!dir.exists()) {
                    dir.mkdirs();
                }
                String safeName = sanitizeName(fileName, "export");
                String token = UUID.randomUUID().toString();
                File temp = new File(dir, token + "_" + safeName);
                if (temp.exists()) {
                    temp.delete();
                }
                temp.createNewFile();
                pendingFiles.put(token, temp);
                return token;
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public boolean appendFileChunk(String token, String base64Chunk) {
            File temp = pendingFiles.get(token);
            if (temp == null) return false;
            try (FileOutputStream fos = new FileOutputStream(temp, true)) {
                byte[] bytes = Base64.decode(base64Chunk, Base64.DEFAULT);
                fos.write(bytes);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String finishSaveToDownloads(String token, String fileName, String mimeType) {
            File temp = pendingFiles.remove(token);
            if (temp == null || !temp.exists() || temp.length() == 0) return "";
            String safeName = sanitizeName(fileName, "math_board_file");
            String mime = (mimeType == null || mimeType.isEmpty()) ? "application/octet-stream" : mimeType;

            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, mime);
                    values.put(
                            MediaStore.Downloads.RELATIVE_PATH,
                            Environment.DIRECTORY_DOWNLOADS + "/MathBoardStudio"
                    );
                    ContentResolver resolver = getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri != null) {
                        try (OutputStream out = resolver.openOutputStream(uri);
                             FileInputStream in = new FileInputStream(temp)) {
                            if (out != null) {
                                copyStream(in, out);
                                temp.delete();
                                return "Downloads/MathBoardStudio/" + safeName;
                            }
                        }
                    }
                } else {
                    // Try public Downloads folder first (Android 6 - 9)
                    try {
                        File downloads = Environment.getExternalStoragePublicDirectory(
                                Environment.DIRECTORY_DOWNLOADS
                        );
                        File outDir = new File(downloads, "MathBoardStudio");
                        if (!outDir.exists()) outDir.mkdirs();
                        File dest = uniqueFile(outDir, safeName);
                        try (FileOutputStream out = new FileOutputStream(dest);
                             FileInputStream in = new FileInputStream(temp)) {
                            copyStream(in, out);
                        }
                        MediaScannerConnection.scanFile(
                                MainActivity.this,
                                new String[]{dest.getAbsolutePath()},
                                new String[]{mime},
                                null
                        );
                        temp.delete();
                        return dest.getAbsolutePath();
                    } catch (Exception publicErr) {
                        // Fallback 1: app-specific external Downloads (always writable without runtime permission)
                        File appDl = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                        if (appDl != null) {
                            File outDir = new File(appDl, "MathBoardStudio");
                            if (!outDir.exists()) outDir.mkdirs();
                            File dest = uniqueFile(outDir, safeName);
                            try (FileOutputStream out = new FileOutputStream(dest);
                                 FileInputStream in = new FileInputStream(temp)) {
                                copyStream(in, out);
                            }
                            temp.delete();
                            // Also open system share/save chooser so user can immediately move/open it
                            launchShareForFile(dest, mime);
                            return dest.getAbsolutePath();
                        }
                    }
                }
            } catch (Exception ignored) {
            }

            // Final fallback: keep file in cache & open Android share/save sheet
            try {
                File shareDir = new File(getCacheDir(), "exports");
                File namedFile = new File(shareDir, safeName);
                if (!namedFile.equals(temp)) {
                    if (namedFile.exists()) namedFile.delete();
                    temp.renameTo(namedFile);
                }
                if (launchShareForFile(namedFile, mime)) {
                    return "shared";
                }
            } catch (Exception ignored) {
            }
            if (temp.exists()) {
                temp.delete();
            }
            return "";
        }

        @JavascriptInterface
        public boolean finishShareFile(String token, String fileName, String mimeType) {
            File temp = pendingFiles.remove(token);
            if (temp == null || !temp.exists()) return false;
            String safeName = sanitizeName(fileName, temp.getName());
            String mime = (mimeType == null || mimeType.isEmpty()) ? "*/*" : mimeType;
            try {
                File shareDir = new File(getCacheDir(), "exports");
                File namedFile = new File(shareDir, safeName);
                if (!namedFile.equals(temp)) {
                    if (namedFile.exists()) namedFile.delete();
                    temp.renameTo(namedFile);
                }
                return launchShareForFile(namedFile, mime);
            } catch (Exception e) {
                return false;
            }
        }

        private boolean launchShareForFile(File file, String mime) {
            try {
                Uri contentUri = FileProvider.getUriForFile(
                        MainActivity.this,
                        getPackageName() + ".fileprovider",
                        file
                );
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(mime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() ->
                        startActivity(Intent.createChooser(shareIntent, "حفظ / مشاركة الملف"))
                );
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        private void copyStream(FileInputStream in, OutputStream out) throws Exception {
            byte[] buf = new byte[16384];
            int len;
            while ((len = in.read(buf)) > 0) {
                out.write(buf, 0, len);
            }
            out.flush();
        }

        private String sanitizeName(String raw, String fallback) {
            String base = (raw == null || raw.trim().isEmpty()) ? fallback : raw.trim();
            return base.replaceAll("[^a-zA-Z0-9._\\-\\u0600-\\u06FF]", "_");
        }

        private File uniqueFile(File dir, String name) {
            File candidate = new File(dir, name);
            if (!candidate.exists()) return candidate;
            int dot = name.lastIndexOf('.');
            String stem = dot > 0 ? name.substring(0, dot) : name;
            String ext = dot > 0 ? name.substring(dot) : "";
            return new File(dir, stem + "_" + System.currentTimeMillis() + ext);
        }
    }
}

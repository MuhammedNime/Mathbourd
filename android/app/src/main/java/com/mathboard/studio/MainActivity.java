package com.mathboard.studio;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Keep screen awake during live teaching & lesson recording
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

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
        }
    }

    private class AndroidSaveBridge {
        private final Map<String, File> pendingFiles = new ConcurrentHashMap<>();

        @JavascriptInterface
        public String beginSaveFile(String fileName) {
            try {
                File dir = new File(getCacheDir(), "exports");
                if (!dir.exists()) {
                    dir.mkdirs();
                }
                String safeName = (fileName == null ? "export" : fileName)
                        .replaceAll("[^a-zA-Z0-9._\\-\\u0600-\\u06FF]", "_");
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
            if (temp == null || !temp.exists()) return "";
            String safeName = (fileName == null || fileName.isEmpty()) ? "math_board_file" : fileName;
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
                    if (uri == null) return "";
                    try (OutputStream out = resolver.openOutputStream(uri);
                         FileInputStream in = new FileInputStream(temp)) {
                        if (out == null) return "";
                        byte[] buf = new byte[16384];
                        int len;
                        while ((len = in.read(buf)) > 0) {
                            out.write(buf, 0, len);
                        }
                    }
                    temp.delete();
                    return "Downloads/MathBoardStudio/" + safeName;
                } else {
                    File downloads = Environment.getExternalStoragePublicDirectory(
                            Environment.DIRECTORY_DOWNLOADS
                    );
                    File outDir = new File(downloads, "MathBoardStudio");
                    if (!outDir.exists()) outDir.mkdirs();
                    File dest = new File(outDir, safeName);
                    try (FileOutputStream out = new FileOutputStream(dest);
                         FileInputStream in = new FileInputStream(temp)) {
                        byte[] buf = new byte[16384];
                        int len;
                        while ((len = in.read(buf)) > 0) {
                            out.write(buf, 0, len);
                        }
                    }
                    temp.delete();
                    return dest.getAbsolutePath();
                }
            } catch (Exception e) {
                temp.delete();
                return "";
            }
        }

        @JavascriptInterface
        public boolean finishShareFile(String token, String fileName, String mimeType) {
            File temp = pendingFiles.remove(token);
            if (temp == null || !temp.exists()) return false;
            String mime = (mimeType == null || mimeType.isEmpty()) ? "*/*" : mimeType;
            try {
                File shareDir = new File(getCacheDir(), "exports");
                File namedFile = new File(shareDir, fileName != null && !fileName.isEmpty() ? fileName : temp.getName());
                if (!namedFile.equals(temp)) {
                    if (namedFile.exists()) namedFile.delete();
                    temp.renameTo(namedFile);
                }
                Uri contentUri = FileProvider.getUriForFile(
                        MainActivity.this,
                        getPackageName() + ".fileprovider",
                        namedFile
                );
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(mime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() ->
                        startActivity(Intent.createChooser(shareIntent, "مشاركة / حفظ الملف"))
                );
                return true;
            } catch (Exception e) {
                return false;
            }
        }
    }
}

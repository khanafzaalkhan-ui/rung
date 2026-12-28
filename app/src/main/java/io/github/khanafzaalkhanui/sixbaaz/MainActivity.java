package io.github.khanafzaalkhanui.sixbaaz;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.FrameLayout;
import java.util.Locale;

/** Shows the Online Baithak tables and gives it a microphone, a speaking voice and the clipboard. */
public class MainActivity extends Activity {
  private static final String HOST = "khanafzaalkhan-ui.github.io", HOME = "https://" + HOST + "/rung/";
  private WebView web;
  private TextToSpeech tts;
  private volatile boolean ttsReady;
  private PermissionRequest waiting;
  private ValueCallback<Uri[]> picking;

  private static boolean ours(Uri u) {
    return u != null && "https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/rung");
  }

  @SuppressWarnings("deprecation")
  @Override protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    FrameLayout root = new FrameLayout(this);
    root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (android.os.Build.VERSION.SDK_INT >= 26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0));
    root.setBackgroundColor(0xFFFBF3E4);
    web = new WebView(this);
    web.setBackgroundColor(0xFFFBF3E4);
    root.addView(web, new FrameLayout.LayoutParams(-1, -1));
    root.setOnApplyWindowInsetsListener((v, in) -> {
      v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
      return in.consumeSystemWindowInsets();
    });
    setContentView(root);

    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.addJavascriptInterface(new Bridge(), "BaazApp");

    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (!r.isForMainFrame() || ours(r.getUrl())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception ignored) { }
        return true;
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (!r.isForMainFrame()) return;
        String back = r.getUrl().toString().replace("'", "").replace("\"", "").replace("<", "");
        v.loadDataWithBaseURL(null, "<meta name=viewport content='width=device-width'><body style='margin:0;height:100vh;display:grid;place-content:center;text-align:center;background:#fbf3e4;color:#2b2118;font:18px sans-serif'><h1>Online Baithak</h1><p>No internet connection.</p><p><a style='background:#17696a;color:#ffffff;padding:12px 24px;border-radius:12px;text-decoration:none;font-weight:700' href='" + back + "'>Try again</a></p>", "text/html", "utf-8", null);
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      /** Choosing a player photo. */
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
        if (picking != null) picking.onReceiveValue(null);
        picking = cb;
        try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), 2); }
        catch (Exception e) { picking = null; return false; }
        return true;
      }
      @Override public void onPermissionRequest(PermissionRequest r) {
        runOnUiThread(() -> {
          boolean mic = false;
          for (String x : r.getResources()) if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(x)) mic = true;
          if (!mic || !HOST.equals(r.getOrigin().getHost())) { r.deny(); return; }
          if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) allow(r);
          else { if (waiting != null) waiting.deny(); waiting = r; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 1); }
        });
      }
    });
    tts = new TextToSpeech(this, status -> ttsReady = status == TextToSpeech.SUCCESS);

    /* an invite link opens its table; otherwise the app always starts at the main menu */
    Uri link = getIntent().getData();
    boolean again = (getIntent().getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0;
    web.loadUrl(ours(link) && !again ? link.toString() : HOME + "home.html");
  }

  private void allow(PermissionRequest r) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); }

  @Override public void onRequestPermissionsResult(int code, String[] p, int[] g) {
    PermissionRequest r = waiting; waiting = null;
    if (r == null) return;
    if (g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED) allow(r); else r.deny();
  }

  @SuppressWarnings("deprecation")
  @Override protected void onActivityResult(int code, int result, Intent data) {
    super.onActivityResult(code, result, data);
    if (code != 2 || picking == null) return;
    picking.onReceiveValue(result == RESULT_OK && data != null && data.getData() != null ? new Uri[]{data.getData()} : null);
    picking = null;
  }

  /** An invite link opened while the app is already running. */
  @Override protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    if (ours(i.getData())) web.loadUrl(i.getData().toString());
  }

  /** Back goes from a table to the main menu, and from the main menu out of the app. */
  @SuppressWarnings("deprecation")
  @Override public void onBackPressed() {
    String u = web.getUrl();
    if (u != null && ours(Uri.parse(u)) && !u.contains("/home.html")) web.loadUrl(HOME + "home.html"); else moveTaskToBack(true);
  }

  @Override protected void onDestroy() {
    if (tts != null) tts.shutdown();
    web.destroy();
    super.onDestroy();
  }

  private class Bridge {
    @JavascriptInterface public int version() { return 5; }
    /** Which of the languages the bots know this phone can speak, e.g. "ur-PK,en-IN". */
    @JavascriptInterface public String voices() {
      if (!ttsReady) return "";
      StringBuilder b = new StringBuilder();
      for (String l : new String[]{"ur-PK", "hi-IN", "en-IN", "en-US"})
        try { if (tts.isLanguageAvailable(Locale.forLanguageTag(l)) >= TextToSpeech.LANG_AVAILABLE) b.append(b.length() > 0 ? "," : "").append(l); } catch (Exception ignored) { }
      return b.toString();
    }
    @JavascriptInterface public void speak(String text, String lang, float pitch, float rate, float volume) {
      if (!ttsReady || text == null || text.length() > 200) return;
      tts.setLanguage(Locale.forLanguageTag(lang));
      tts.setPitch(pitch);
      tts.setSpeechRate(rate);
      Bundle o = new Bundle();
      o.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, volume);
      tts.speak(text, TextToSpeech.QUEUE_ADD, o, "bot");
    }
    @JavascriptInterface public void hush() { if (ttsReady) tts.stop(); }
    /** Only an invite link is ever handed to the page, never other copied text. */
    @JavascriptInterface public String invite() {
      try {
        ClipData c = ((ClipboardManager) getSystemService(CLIPBOARD_SERVICE)).getPrimaryClip();
        if (c == null || c.getItemCount() == 0) return "";
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("https://" + java.util.regex.Pattern.quote(HOST) + "/rung/?#([a-z0-9]{10,40})").matcher(String.valueOf(c.getItemAt(0).coerceToText(MainActivity.this)));
        return m.find() ? m.group(1) : "";
      } catch (Exception e) { return ""; }
    }
  }
}

package com.yakthung.pan;

import android.os.Bundle;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.content.pm.PackageManager;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.view.HapticFeedbackConstants;
import java.util.Locale;
import android.view.inputmethod.InputMethodInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.PermissionRequest;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.util.Log;
import android.view.Window;
import android.view.WindowManager;
import android.view.View;
import android.view.Gravity;
import android.widget.LinearLayout;
import android.widget.Toast;
import android.graphics.Color;
import androidx.appcompat.app.AppCompatActivity;

import java.io.InputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import com.google.android.gms.auth.api.signin.GoogleSignIn;
import com.google.android.gms.auth.api.signin.GoogleSignInAccount;
import com.google.android.gms.auth.api.signin.GoogleSignInClient;
import com.google.android.gms.auth.api.signin.GoogleSignInOptions;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.tasks.Task;
import com.google.android.gms.tasks.OnCompleteListener;
import androidx.annotation.NonNull;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.OnUserEarnedRewardListener;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardItem;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

public class MainActivity extends AppCompatActivity {
    private WebView webView;
    private AdView bannerAdView;
    private InterstitialAd interstitialAd;
    private RewardedAd rewardedAd;
    private boolean loadingInterstitial = false;
    private boolean loadingRewarded = false;
    private boolean bannerLoaded = false;
    private boolean bannerLoading = false;
    private String lastBannerStatus = "init";
    private String lastInterstitialStatus = "init";
    private String lastRewardedStatus = "init";

    // Live Google AdMob Ad Unit IDs for Yakthung Pan (Android)
    private static final String ADMOB_BANNER_UNIT_ID = "ca-app-pub-7398061499833657/4051827898";
    private static final String ADMOB_INTERSTITIAL_UNIT_ID = "ca-app-pub-7398061499833657/1425664557";
    private static final String ADMOB_REWARDED_UNIT_ID = "ca-app-pub-7398061499833657/6402979864";

    private static final int PERMISSION_REQ_CODE = 2001;
    private static final int RC_GOOGLE_SIGN_IN = 9001;
    private GoogleSignInClient mGoogleSignInClient;
    private TextToSpeech nativeTts;
    private boolean ttsReady = false;
    private long lastBackPressTime = 0L;

    public class TtsBridge {
        @JavascriptInterface
        public void speak(final String text, final String lang) {
            if (text == null || text.trim().isEmpty()) return;
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (nativeTts != null && ttsReady) {
                            if (lang != null && !lang.isEmpty()) {
                                String[] parts = lang.replace('_', '-').split("-");
                                Locale loc = parts.length >= 2 ? new Locale(parts[0], parts[1]) : new Locale(parts[0]);
                                int res = nativeTts.isLanguageAvailable(loc);
                                if (res >= TextToSpeech.LANG_AVAILABLE) {
                                    nativeTts.setLanguage(loc);
                                }
                            }
                            nativeTts.setSpeechRate(0.92f);
                            nativeTts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "yp_tts_" + System.currentTimeMillis());
                        }
                    } catch (Exception e) {
                        Log.w("YakthungPanTTS", "TTS speak error: " + e.getMessage());
                    }
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (nativeTts != null) nativeTts.stop();
                    } catch (Exception ignored) {}
                }
            });
        }
    }

    public class WebAppInterface {
        @JavascriptInterface
        public void promptNativeGoogleSignIn() {
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (mGoogleSignInClient != null) {
                            mGoogleSignInClient.signOut().addOnCompleteListener(MainActivity.this, new OnCompleteListener<Void>() {
                                @Override
                                public void onComplete(@NonNull Task<Void> task) {
                                    try {
                                        Intent signInIntent = mGoogleSignInClient.getSignInIntent();
                                        startActivityForResult(signInIntent, RC_GOOGLE_SIGN_IN);
                                    } catch (Exception e) {
                                        Log.e("YakthungPan", "Native Google Sign-In intent error: " + e.getMessage(), e);
                                    }
                                }
                            });
                        }
                    } catch (Exception e) {
                        Log.e("YakthungPan", "Native Google Sign-In intent error: " + e.getMessage(), e);
                    }
                }
            });
        }

        @JavascriptInterface
        public void vibrate(final String style) {
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (webView != null) {
                            int feedbackConst = HapticFeedbackConstants.KEYBOARD_TAP;
                            if ("celebration".equals(style) || "success".equals(style)) {
                                feedbackConst = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.LONG_PRESS;
                            } else if ("error".equals(style)) {
                                feedbackConst = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.REJECT : HapticFeedbackConstants.LONG_PRESS;
                            }
                            webView.performHapticFeedback(feedbackConst, HapticFeedbackConstants.FLAG_IGNORE_GLOBAL_SETTING);
                        }

                        Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                        if (v != null && v.hasVibrator()) {
                            long ms = 12;
                            int amp = 75;
                            if ("medium".equals(style)) { ms = 18; amp = 120; }
                            else if ("success".equals(style)) { ms = 26; amp = 160; }
                            else if ("error".equals(style)) { ms = 42; amp = 210; }
                            else if ("celebration".equals(style)) { ms = 55; amp = 240; }

                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                                v.vibrate(VibrationEffect.createOneShot(ms, amp));
                            } else {
                                v.vibrate(ms);
                            }
                        }
                    } catch (Exception ignored) {}
                }
            });
        }
    }

    public class KeyboardBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            return true;
        }

        @JavascriptInterface
        public boolean isKeyboardEnabled() {
            try {
                InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                if (imm == null) return false;
                List<InputMethodInfo> list = imm.getEnabledInputMethodList();
                for (InputMethodInfo imi : list) {
                    if (imi.getPackageName() != null && imi.getPackageName().equals(getPackageName())) {
                        return true;
                    }
                }
            } catch (Exception ignored) {}
            return false;
        }

        @JavascriptInterface
        public void openKeyboardSettings() {
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Intent intent = new Intent(Settings.ACTION_INPUT_METHOD_SETTINGS);
                        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(intent);
                    } catch (Exception e) {
                        Log.e("YakthungPan", "Failed to open IME settings: " + e.getMessage());
                    }
                }
            });
        }

        @JavascriptInterface
        public void showKeyboardPicker() {
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                        if (imm != null) {
                            imm.showInputMethodPicker();
                        }
                    } catch (Exception e) {
                        Log.e("YakthungPan", "Failed to show IME picker: " + e.getMessage());
                    }
                }
            });
        }
    }

    public class NotifyBridge {
        @JavascriptInterface
        public void scheduleDailyReminder(final String title, final String body, final int hour, final int minute) {
            try {
                DailyWordReminderReceiver.scheduleDaily(MainActivity.this, title, body, hour, minute);
            } catch (Exception e) {
                Log.w("YakthungPanNotify", "Schedule reminder error: " + e.getMessage());
            }
        }

        @JavascriptInterface
        public void cancelDailyReminder() {
            try {
                DailyWordReminderReceiver.cancelDaily(MainActivity.this);
            } catch (Exception e) {
                Log.w("YakthungPanNotify", "Cancel reminder error: " + e.getMessage());
            }
        }

        @JavascriptInterface
        public void sendTestNotification(final String title, final String body) {
            MainActivity.this.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        DailyWordReminderReceiver.showNotificationNow(MainActivity.this, title, body);
                    } catch (Exception e) {
                        Log.w("YakthungPanNotify", "Test notification error: " + e.getMessage());
                    }
                }
            });
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        supportRequestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);

        // Official Google Play Services Sign-In with Firebase Web Client ID token for Cloud Auth & Firestore Sync
        try {
            GoogleSignInOptions gso = new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
                    .requestIdToken("923150025349-92q8j8447cedud48e68pp2ungs0b82b9.apps.googleusercontent.com")
                    .requestEmail()
                    .requestProfile()
                    .build();
            mGoogleSignInClient = GoogleSignIn.getClient(this, gso);
        } catch (Exception e) {
            Log.e("YakthungPan", "GoogleSignInClient init error: " + e.getMessage());
        }

        webView = new WebView(this);

        // Container layout: WebView fills screen above an optional bottom AdMob Banner (zero overlap with UI!)
        LinearLayout rootLayout = new LinearLayout(this);
        rootLayout.setOrientation(LinearLayout.VERTICAL);
        rootLayout.setBackgroundColor(Color.parseColor("#0b0f19"));

        LinearLayout.LayoutParams webParams = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1.0f);
        rootLayout.addView(webView, webParams);

        bannerAdView = new AdView(this);
        bannerAdView.setAdSize(AdSize.BANNER);
        bannerAdView.setAdUnitId(ADMOB_BANNER_UNIT_ID);
        bannerAdView.setVisibility(View.GONE);
        bannerAdView.setAdListener(new AdListener() {
            @Override
            public void onAdLoaded() {
                bannerLoading = false;
                bannerLoaded = true;
                lastBannerStatus = "loaded";
                Log.i("YakthungPanAds", "Banner loaded");
            }

            @Override
            public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                bannerLoading = false;
                bannerLoaded = false;
                lastBannerStatus = "err_" + loadAdError.getCode() + ":" + loadAdError.getMessage();
                Log.w("YakthungPanAds", "Banner load failed: " + lastBannerStatus);
            }
        });
        LinearLayout.LayoutParams bannerParams = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        bannerParams.gravity = Gravity.CENTER_HORIZONTAL;
        rootLayout.addView(bannerAdView, bannerParams);

        setContentView(rootLayout);

        // Native Google Sign-In, Haptics, TTS, Notifications & AdMob JavaScript Bridges
        WebAppInterface bridge = new WebAppInterface();
        webView.addJavascriptInterface(bridge, "AndroidNativeGoogleAuth");
        webView.addJavascriptInterface(bridge, "AndroidNativeHaptics");
        webView.addJavascriptInterface(new KeyboardBridge(), "AndroidNativeKeyboard");
        webView.addJavascriptInterface(new TtsBridge(), "AndroidNativeTTS");
        webView.addJavascriptInterface(new NotifyBridge(), "AndroidNotify");
        webView.addJavascriptInterface(new AdsBridge(), "AndroidAds");
        webView.addJavascriptInterface(new ExternalLinkBridge(), "AndroidExternal");

        initAdMob();

        try {
            nativeTts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
                @Override
                public void onInit(int status) {
                    if (status == TextToSpeech.SUCCESS && nativeTts != null) {
                        Locale neLoc = new Locale("ne", "NP");
                        Locale hiLoc = new Locale("hi", "IN");
                        if (nativeTts.isLanguageAvailable(neLoc) >= TextToSpeech.LANG_AVAILABLE) {
                            nativeTts.setLanguage(neLoc);
                        } else if (nativeTts.isLanguageAvailable(hiLoc) >= TextToSpeech.LANG_AVAILABLE) {
                            nativeTts.setLanguage(hiLoc);
                        } else {
                            nativeTts.setLanguage(Locale.ENGLISH);
                        }
                        ttsReady = true;
                    }
                }
            });
        } catch (Exception e) {
            Log.w("YakthungPanTTS", "TTS init skipped: " + e.getMessage());
        }

        android.webkit.CookieManager cookieManager = android.webkit.CookieManager.getInstance();
        cookieManager.setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            cookieManager.setAcceptThirdPartyCookies(webView, true);
        }

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setSupportMultipleWindows(true);

        String defaultUa = settings.getUserAgentString();
        String chromeUa = defaultUa.replace("; wv", "");
        settings.setUserAgentString(chromeUa);

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                request.grant(request.getResources());
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                Log.d("YakthungPanJS", consoleMessage.message() + " -- Line " +
                        consoleMessage.lineNumber() + " of " + consoleMessage.sourceId());
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onReceivedSslError(WebView view, android.webkit.SslErrorHandler handler, android.net.http.SslError error) {
                Log.w("YakthungPan", "SSL error encountered; cancelling unsafe connection: " + (error != null ? error.toString() : "unknown"));
                handler.cancel();
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url != null && (url.contains("facebook.com") || url.contains("fb.com")
                        || url.contains("instagram.com") || url.contains("youtube.com") || url.contains("youtu.be"))) {
                    openExternalBrowser(url);
                    return true;
                }
                return false;
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String url = request.getUrl().toString();
                String path = request.getUrl().getPath();
                if (url.contains("/__/auth/") || url.contains("accounts.google.com") || url.contains("apis.google.com")) {
                    return super.shouldInterceptRequest(view, request);
                }
                if (url.startsWith("https://yakthung-pan.firebaseapp.com/") || url.startsWith("https://localhost/") || url.startsWith("http://localhost/") || url.startsWith("file:///android_asset/")) {
                    if (path == null || path.equals("/") || path.isEmpty()) {
                        path = "/index.html";
                    }
                    try {
                        String assetPath = path;
                        if (assetPath.startsWith("/android_asset/")) {
                            assetPath = assetPath.substring("/android_asset/".length());
                        } else if (assetPath.startsWith("/")) {
                            assetPath = assetPath.substring(1);
                        }
                        if (assetPath.isEmpty() || assetPath.equals("index.html")) {
                            assetPath = "index.html";
                        }
                        InputStream is = null;
                        try {
                            is = getAssets().open(assetPath);
                        } catch (IOException e1) {
                            try {
                                is = getAssets().open(assetPath.replace('\\', '/'));
                            } catch (IOException e2) {
                                is = null;
                            }
                        }
                        if (is == null) {
                            Log.e("YakthungPanAsset", "Asset not found: " + assetPath);
                            return null;
                        }
                        String mimeType = getMimeType(assetPath);
                        String encoding = isBinary(assetPath) ? null : "UTF-8";
                        return new WebResourceResponse(mimeType, encoding, is);
                    } catch (Exception e) {
                        return null;
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            private boolean isBinary(String path) {
                return path.endsWith(".png") || path.endsWith(".jpg") || path.endsWith(".jpeg") ||
                       path.endsWith(".mp3") || path.endsWith(".wav") || path.endsWith(".ogg") ||
                       path.endsWith(".ico") || path.endsWith(".ttf") || path.endsWith(".woff2");
            }

            private String getMimeType(String path) {
                if (path.endsWith(".html")) return "text/html";
                if (path.endsWith(".js")) return "application/javascript";
                if (path.endsWith(".css")) return "text/css";
                if (path.endsWith(".json")) return "application/json";
                if (path.endsWith(".png")) return "image/png";
                if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
                if (path.endsWith(".svg")) return "image/svg+xml";
                if (path.endsWith(".ico")) return "image/x-icon";
                if (path.endsWith(".ttf")) return "font/ttf";
                if (path.endsWith(".woff2")) return "font/woff2";
                if (path.endsWith(".mp3")) return "audio/mpeg";
                if (path.endsWith(".wav")) return "audio/wav";
                return "application/octet-stream";
            }
        });

        requestAppPermissions();
        webView.loadUrl("https://yakthung-pan.firebaseapp.com/index.html");
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);

        if (requestCode == RC_GOOGLE_SIGN_IN) {
            Task<GoogleSignInAccount> task = GoogleSignIn.getSignedInAccountFromIntent(data);
            try {
                GoogleSignInAccount account = task.getResult(ApiException.class);
                if (account != null) {
                    handleGoogleSignInAccount(account);
                }
            } catch (ApiException e) {
                Log.w("YakthungPan", "Google Sign-In failed, status code: " + e.getStatusCode());
                notifySignInError(e.getStatusCode());
            }
        }
    }

    private void handleGoogleSignInAccount(GoogleSignInAccount account) {
        try {
            final String email = account.getEmail() != null ? account.getEmail() : "";
            final String name = account.getDisplayName() != null ? account.getDisplayName() : "";
            final String photoUrl = account.getPhotoUrl() != null ? account.getPhotoUrl().toString() : "";
            final String idToken = account.getIdToken() != null ? account.getIdToken() : "";
            final String googleId = account.getId() != null ? account.getId() : "";

            org.json.JSONObject obj = new org.json.JSONObject();
            obj.put("email", email);
            obj.put("name", name);
            obj.put("photoUrl", photoUrl);
            obj.put("idToken", idToken);
            obj.put("googleId", googleId);
            final String jsonString = obj.toString();

            if (webView != null) {
                webView.post(new Runnable() {
                    @Override
                    public void run() {
                        String js = "if (typeof onNativeGoogleSignInSuccess === 'function') { " +
                                    "onNativeGoogleSignInSuccess(" + jsonString + "); }";
                        webView.evaluateJavascript(js, null);
                    }
                });
            }
        } catch (Exception e) {
            Log.e("YakthungPan", "Error building account JSON: " + e.getMessage());
        }
    }

    private void notifySignInError(final int code) {
        if (webView != null) {
            webView.post(new Runnable() {
                @Override
                public void run() {
                    webView.evaluateJavascript("if (typeof onNativeGoogleSignInError === 'function') { onNativeGoogleSignInError(" + code + "); }", null);
                }
            });
        }
    }

    private void requestAppPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            List<String> permissions = new ArrayList<String>();
            if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                permissions.add(android.Manifest.permission.RECORD_AUDIO);
            }
            if (Build.VERSION.SDK_INT >= 33) {
                if (checkSelfPermission("android.permission.READ_MEDIA_AUDIO") != PackageManager.PERMISSION_GRANTED) {
                    permissions.add("android.permission.READ_MEDIA_AUDIO");
                }
                if (checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                    permissions.add("android.permission.POST_NOTIFICATIONS");
                }
            } else {
                if (checkSelfPermission(android.Manifest.permission.READ_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                    permissions.add(android.Manifest.permission.READ_EXTERNAL_STORAGE);
                }
                if (checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                    permissions.add(android.Manifest.permission.WRITE_EXTERNAL_STORAGE);
                }
            }
            if (!permissions.isEmpty()) {
                requestPermissions(permissions.toArray(new String[0]), PERMISSION_REQ_CODE);
            }
        }
    }

    private void loadBannerAd() {
        if (bannerAdView == null || bannerLoading) return;
        bannerLoading = true;
        lastBannerStatus = "loading";
        try {
            bannerAdView.loadAd(new AdRequest.Builder().build());
        } catch (Exception e) {
            bannerLoading = false;
            lastBannerStatus = "exc:" + e.getMessage();
            Log.w("YakthungPanAds", "Banner load err: " + e.getMessage());
        }
    }

    private void initAdMob() {
        try {
            MobileAds.initialize(this, initializationStatus -> {
                Log.i("YakthungPanAds", "AdMob initialized");
                runOnUiThread(() -> {
                    loadBannerAd();
                    loadInterstitialAd();
                    loadRewardedAd();
                });
            });
        } catch (Exception e) {
            Log.w("YakthungPanAds", "AdMob init skipped: " + e.getMessage());
        }
    }

    private void loadInterstitialAd() {
        if (loadingInterstitial || interstitialAd != null) return;
        loadingInterstitial = true;
        InterstitialAd.load(this, ADMOB_INTERSTITIAL_UNIT_ID, new AdRequest.Builder().build(),
                new InterstitialAdLoadCallback() {
                    @Override
                    public void onAdLoaded(@NonNull InterstitialAd ad) {
                        loadingInterstitial = false;
                        interstitialAd = ad;
                        lastInterstitialStatus = "loaded";
                        interstitialAd.setFullScreenContentCallback(new FullScreenContentCallback() {
                            @Override
                            public void onAdDismissedFullScreenContent() {
                                interstitialAd = null;
                                loadInterstitialAd();
                            }

                            @Override
                            public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                                interstitialAd = null;
                                lastInterstitialStatus = "show_err_" + adError.getCode();
                                loadInterstitialAd();
                            }
                        });
                    }

                    @Override
                    public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                        loadingInterstitial = false;
                        interstitialAd = null;
                        lastInterstitialStatus = "err_" + loadAdError.getCode() + ":" + loadAdError.getMessage();
                        Log.w("YakthungPanAds", "Interstitial load failed: " + lastInterstitialStatus);
                    }
                });
    }

    private void loadRewardedAd() {
        if (loadingRewarded || rewardedAd != null) return;
        loadingRewarded = true;
        RewardedAd.load(this, ADMOB_REWARDED_UNIT_ID, new AdRequest.Builder().build(),
                new RewardedAdLoadCallback() {
                    @Override
                    public void onAdLoaded(@NonNull RewardedAd ad) {
                        loadingRewarded = false;
                        rewardedAd = ad;
                        lastRewardedStatus = "loaded";
                    }

                    @Override
                    public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                        loadingRewarded = false;
                        rewardedAd = null;
                        lastRewardedStatus = "err_" + loadAdError.getCode() + ":" + loadAdError.getMessage();
                        Log.w("YakthungPanAds", "Rewarded load failed: " + lastRewardedStatus);
                    }
                });
    }

    private void openExternalBrowser(final String url) {
        if (url == null || url.trim().isEmpty()) return;
        runOnUiThread(() -> {
            try {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url.trim()));
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
            } catch (Exception e) {
                Log.w("YakthungPan", "Failed opening external URL: " + e.getMessage());
            }
        });
    }

    public class ExternalLinkBridge {
        @JavascriptInterface
        public void openUrl(final String url) {
            openExternalBrowser(url);
        }
    }

    public class AdsBridge {
        @JavascriptInterface
        public boolean isRewardedReady() {
            return rewardedAd != null;
        }

        @JavascriptInterface
        public boolean isInterstitialReady() {
            return interstitialAd != null;
        }

        @JavascriptInterface
        public String getAdDebugStatus() {
            return "banner=" + lastBannerStatus + " | int=" + lastInterstitialStatus + " | rew=" + lastRewardedStatus;
        }

        @JavascriptInterface
        public void setBannerVisible(final boolean visible) {
            runOnUiThread(() -> {
                if (bannerAdView != null) {
                    bannerAdView.setVisibility(visible ? View.VISIBLE : View.GONE);
                    if (visible && !bannerLoaded && !bannerLoading) {
                        loadBannerAd();
                    }
                }
            });
        }

        @JavascriptInterface
        public boolean showInterstitialAd() {
            if (interstitialAd == null) {
                runOnUiThread(() -> loadInterstitialAd());
                return false;
            }
            runOnUiThread(() -> {
                if (interstitialAd != null) {
                    interstitialAd.show(MainActivity.this);
                } else {
                    loadInterstitialAd();
                }
            });
            return true;
        }

        @JavascriptInterface
        public boolean showRewardedAd(final String rewardTag) {
            if (rewardedAd == null) {
                runOnUiThread(() -> loadRewardedAd());
                return false;
            }
            final String safeTag = (rewardTag == null ? "quiz_hint" : rewardTag).replace("'", "");
            runOnUiThread(() -> {
                final RewardedAd ad = rewardedAd;
                if (ad == null) {
                    loadRewardedAd();
                    return;
                }
                ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                    @Override
                    public void onAdDismissedFullScreenContent() {
                        rewardedAd = null;
                        loadRewardedAd();
                    }

                    @Override
                    public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                        rewardedAd = null;
                        loadRewardedAd();
                    }
                });
                ad.show(MainActivity.this, new OnUserEarnedRewardListener() {
                    @Override
                    public void onUserEarnedReward(@NonNull RewardItem rewardItem) {
                        if (webView != null) {
                            webView.post(() -> webView.evaluateJavascript(
                                    "if (typeof onNativeRewardedAdComplete === 'function') { onNativeRewardedAdComplete('" + safeTag + "'); }",
                                    null));
                        }
                    }
                });
            });
            return true;
        }
    }

    @Override
    protected void onPause() {
        if (bannerAdView != null) bannerAdView.pause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (bannerAdView != null) bannerAdView.resume();
    }

    @Override
    protected void onDestroy() {
        try {
            if (bannerAdView != null) {
                bannerAdView.destroy();
                bannerAdView = null;
            }
            if (nativeTts != null) {
                nativeTts.stop();
                nativeTts.shutdown();
                nativeTts = null;
            }
        } catch (Exception ignored) {}
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript(
            "(function(){ try { return (typeof window.handleAndroidBackPress === 'function') ? window.handleAndroidBackPress() : 'exit'; } catch(e) { return 'exit'; } })()",
            result -> {
                String res = result == null ? "" : result.replace("\"", "").trim();
                if ("handled".equals(res)) {
                    return;
                }
                if (webView.canGoBack()) {
                    webView.goBack();
                    return;
                }
                long now = System.currentTimeMillis();
                if (now - lastBackPressTime < 2000L) {
                    finish();
                } else {
                    lastBackPressTime = now;
                    Toast.makeText(MainActivity.this, "Press back again to exit", Toast.LENGTH_SHORT).show();
                }
            }
        );
    }
}

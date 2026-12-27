package com.yakthung.pan;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.StateListDrawable;
import android.inputmethodservice.InputMethodService;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.text.TextUtils;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.HapticFeedbackConstants;
import android.view.MotionEvent;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.widget.HorizontalScrollView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/**
 * Yakthung Pan Global Android Keyboard (Hamro Keyboard-style Multi-Language IME)
 * Emblem: Silam Sakma (ᤛᤡᤗᤠᤶ ᤛᤠᤰᤔᤠ)
 * Modes:
 *   0 = Sirijonga Limbu (ᤁ)
 *   1 = English -> Limbu phonetic (EN→ᤁ)
 *   2 = Nepali Devanagari (ने)
 *   3 = English -> Nepali phonetic (EN→ने)
 *   4 = English QWERTY (EN)
 * Features:
 *   - Live word & transliteration suggestions strip
 *   - Built-in Android SpeechRecognizer voice-to-text (English & Nepali)
 *   - Sirijonga matras / finals / subjoined quick strip
 *   - Nepali vowel matras quick strip
 *   - Symbols & localized numerals (?123) layer
 *   - Quick emoji bar
 *   - Shift + double-tap Caps Lock
 *   - Long-press repeating Backspace
 *   - Globe key (tap to cycle modes, long-press to switch system keyboard)
 */
public class YakthungKeyboardService extends InputMethodService {

    private static final int MODE_LIMBU = 0;
    private static final int MODE_EN_LIMBU = 1;
    private static final int MODE_NEPALI = 2;
    private static final int MODE_EN_NEPALI = 3;
    private static final int MODE_ENGLISH = 4;

    private static final int LAYER_ALPHA = 0;
    private static final int LAYER_SYMBOLS = 1;
    private static final int LAYER_EMOJI = 2;

    private int currentMode = MODE_LIMBU;
    private int currentLayer = LAYER_ALPHA;
    private int limbuStripPage = 0; // 0 = matras, 1 = finals, 2 = subjoined
    private boolean shiftActive = false;
    private boolean capsLockActive = false;
    private long lastShiftTapMs = 0L;

    private Typeface limbuTypeface;
    private LinearLayout rootLayout;
    private LinearLayout modeBarContainer;
    private LinearLayout suggestionStripContainer;
    private LinearLayout extraStripContainer;
    private LinearLayout keyRowsContainer;
    private TextView micBtnView;

    private SpeechRecognizer speechRecognizer;
    private boolean isListening = false;

    private final StringBuilder composingText = new StringBuilder();
    private final Handler repeatHandler = new Handler(Looper.getMainLooper());
    private final Runnable repeatDeleteRunnable = new Runnable() {
        @Override
        public void run() {
            performBackspace();
            repeatHandler.postDelayed(this, 60);
        }
    };

    // --- SIRIJONGA (LIMBU) DATA ---
    private static final String[][] LIMBU_MATRAS = {
        {"\u1920", "aa"}, {"\u1921", "i"}, {"\u1922", "u"},
        {"\u1923", "e"}, {"\u1924", "ai"}, {"\u1925", "o"},
        {"\u1926", "au"}, {"\u1927", "ae"}, {"\u1928", "oo"},
        {"\u1900", "a"}
    };

    private static final String[][] LIMBU_FINALS = {
        {"\u1930", "-k"}, {"\u1931", "-ng"}, {"\u1933", "-t"},
        {"\u1934", "-n"}, {"\u1935", "-p"}, {"\u1936", "-m"},
        {"\u1937", "-r"}, {"\u1938", "-l"}, {"\u1939", "ʔ"},
        {"\u193A", ":"}, {"\u193B", "hal"}
    };

    private static final String[][] LIMBU_SUBJOINED = {
        {"\u1929", "-ya"}, {"\u192A", "-ra"}, {"\u192B", "-wa"},
        {"\u1944", "!"}, {"\u1945", "?"}, {"\u0964", "|"},
        {"\u1932", "ṃ"}, {"\u1939", "ʔ"}
    };

    // Authentic 5-row Sirijonga script layout (pixel-verified against Noto Sans Limbu)
    private static final String[][][] SIRIJONGA_ROWS = {
        {
            {"\u1920", "aa"}, {"\u1921", "i"}, {"\u1922", "u"}, {"\u1923", "e"}, {"\u1924", "ai"},
            {"\u1925", "o"}, {"\u1926", "au"}, {"\u1927", "ae"}, {"\u193B", "sa-i"}, {"\u1928", "oo"}
        },
        {
            {"\u1900", "a"}, {"\u1901", "ka"}, {"\u1902", "kha"}, {"\u1903", "ga"}, {"\u1904", "gha"},
            {"\u1905", "nga"}, {"\u1906", "cha"}, {"\u1907", "chha"}, {"\u1908", "ja"}, {"\u191C", "ha"}
        },
        {
            {"\u190B", "ta"}, {"\u190C", "tha"}, {"\u190D", "da"}, {"\u190E", "dha"}, {"\u190F", "na"},
            {"\u1910", "pa"}, {"\u1911", "pha"}, {"\u1912", "ba"}, {"\u1913", "bha"}, {"\u1914", "ma"}
        },
        {
            {"\u1915", "ya"}, {"\u1916", "ra"}, {"\u1917", "la"}, {"\u1918", "wa"},
            {"\u1919", "sha"}, {"\u191B", "sa"}, {"\u1936", "-m"}, {"\u1934", "-n"}
        },
        {
            {"\u1938", "-l"}, {"\u1939", "ʔ"}, {"\u1935", "-p"}, {"\u192B", "-wa"},
            {"\u1930", "-k"}, {"\u1931", "-ng"}, {"\u0965", "||"}, {"\u1945", "?"}
        }
    };

    // --- NEPALI (DEVANAGARI) DATA ---
    private static final String[][] NEPALI_MATRAS = {
        {"ा", "aa"}, {"ि", "i"}, {"ी", "ii"}, {"ु", "u"}, {"ू", "uu"},
        {"े", "e"}, {"ै", "ai"}, {"ो", "o"}, {"ौ", "au"}, {"ं", "m"},
        {"ँ", "ñ"}, {"्", "hal"}, {"अ", "a"}, {"आ", "aa"}, {"इ", "i"},
        {"उ", "u"}, {"ए", "e"}, {"ओ", "o"}
    };

    private static final String[][][] NEPALI_ROWS = {
        {
            {"क", "ka"}, {"ख", "kha"}, {"ग", "ga"}, {"घ", "gha"}, {"ङ", "nga"},
            {"च", "cha"}, {"छ", "chha"}, {"ज", "ja"}, {"झ", "jha"}, {"ञ", "nya"}
        },
        {
            {"ट", "ta"}, {"ठ", "tha"}, {"ड", "da"}, {"ढ", "dha"}, {"ण", "na"},
            {"त", "ta"}, {"थ", "tha"}, {"द", "da"}, {"ध", "dha"}, {"न", "na"}
        },
        {
            {"प", "pa"}, {"फ", "pha"}, {"ब", "ba"}, {"भ", "bha"}, {"म", "ma"},
            {"य", "ya"}, {"र", "ra"}, {"ल", "la"}, {"व", "wa"}, {"स", "sa"}
        },
        {
            {"श", "sha"}, {"ष", "ssa"}, {"ह", "ha"}, {"क्ष", "ksha"}, {"त्र", "tra"},
            {"ज्ञ", "gya"}, {"।", "|"}, {",", ","}, {".", "."}
        }
    };

    private static final String[][] QWERTY_ROWS = {
        {"q", "w", "e", "r", "t", "y", "u", "i", "o", "p"},
        {"a", "s", "d", "f", "g", "h", "j", "k", "l"},
        {"z", "x", "c", "v", "b", "n", "m"}
    };

    private static final String[][][] SYMBOL_ROWS_EN = {
        {{"1",""}, {"2",""}, {"3",""}, {"4",""}, {"5",""}, {"6",""}, {"7",""}, {"8",""}, {"9",""}, {"0",""}},
        {{"@",""}, {"#",""}, {"₹",""}, {"_",""}, {"&",""}, {"-",""}, {"+",""}, {"(",""}, {")",""}, {"/",""}},
        {{"*",""}, {"\"",""}, {"'",""}, {":",""}, {";",""}, {"!",""}, {"?",""}, {",",""}, {".",""}}
    };

    private static final String[][][] SYMBOL_ROWS_LIMBU = {
        {{"\u1944","!"}, {"@",""}, {"#",""}, {"_",""}, {"%",""}, {"₹",""}, {"&",""}, {"*",""}, {"(",""}, {")",""}},
        {{"\u1946","0"}, {"\u1947","1"}, {"\u1948","2"}, {"\u1949","3"}, {"\u194A","4"}, {"\u194B","5"}, {"\u194C","6"}, {"\u194D","7"}, {"\u194E","8"}, {"\u194F","9"}},
        {{"\u192A","-ra"}, {"\u1929","-ya"}, {"\u1932","ṃ"}, {"\u1933","-t"}, {"\u1937","-r"}, {"\u193A","̈"}, {":",""}, {"~",""}, {"!",""}, {"|",""}},
        {{"^",""}, {"$",""}, {"\"",""}, {"'",""}, {",",""}, {"=",""}, {"+",""}, {"-",""}},
        {{"/",""}, {"\\",""}, {"[",""}, {"]",""}, {"{",""}, {"}",""}, {"<",""}, {">",""}}
    };

    private static final String[][][] SYMBOL_ROWS_NEPALI = {
        {{"०","0"}, {"१","1"}, {"२","2"}, {"३","3"}, {"४","4"}, {"५","5"}, {"६","6"}, {"७","7"}, {"८","8"}, {"९","9"}},
        {{"अ","a"}, {"आ","aa"}, {"इ","i"}, {"ई","ii"}, {"उ","u"}, {"ऊ","uu"}, {"ए","e"}, {"ऐ","ai"}, {"ओ","o"}, {"औ","au"}},
        {{"।","|"}, {"?",""}, {"!",""}, {",",""}, {".",""}, {"-",""}, {":",""}, {"₹",""}, {"(",""}, {")",""}}
    };

    private static final String[] QUICK_EMOJIS = {
        "🙏", "❤️", "😊", "🔥", "🎉", "👏", "👍", "✨", "😄", "😍",
        "🤝", "🇳🇵", "🌾", "🎵", "📚", "💪", "😂", "🥰", "🌟", "💯",
        "👌", "🙌", "😎", "🤩", "🫶", "🌺", "🏔️", "⭐"
    };

    // --- DICTIONARIES & PHONETIC MAPS ---
    private static final Map<String, String> LIMBU_WORDS = new HashMap<>();
    private static final Map<String, String> NEPALI_WORDS = new HashMap<>();
    private static final Map<String, String> LIMBU_ONSET = new HashMap<>();
    private static final Map<String, String> LIMBU_VOWEL = new HashMap<>();
    private static final Map<String, String> LIMBU_CODA = new HashMap<>();
    private static final Map<String, String> DEVA_CONSONANT = new HashMap<>();
    private static final Map<String, String> DEVA_VOWEL_IND = new HashMap<>();
    private static final Map<String, String> DEVA_MATRA = new HashMap<>();

    private static final String[] DEFAULT_LIMBU_SUGGESTIONS = {
        "ᤛᤣᤘᤠᤖᤥ", "ᤏᤥᤃᤣᤴ", "ᤆᤫᤠ", "ᤕᤰᤌᤢᤱ", "ᤐᤠᤴ", "ᤁᤠᤶ", "ᤜᤡᤶ", "ᤑᤢᤱ"
    };
    private static final String[] DEFAULT_NEPALI_SUGGESTIONS = {
        "नमस्ते", "सेवारो", "नोगेंन्", "तपाई", "सन्चै", "धन्यवाद", "नेपाल", "पानी"
    };
    private static final String[] DEFAULT_ENGLISH_SUGGESTIONS = {
        "Hello", "Sewaro", "Nogen", "Thank you", "Yakthung", "Phedape", "Limbu", "Nepal"
    };
    private static final String[] ENGLISH_DICTIONARY = {
        "hello", "hi", "hey", "how", "are", "you", "good", "morning", "evening", "night",
        "thank", "thanks", "please", "welcome", "friend", "family", "brother", "sister",
        "mother", "father", "water", "food", "home", "house", "flower", "language",
        "learning", "learn", "write", "read", "speak", "listen", "happy", "love", "great",
        "nice", "today", "tomorrow", "yes", "no", "sorry", "help", "what", "where", "when",
        "why", "name", "nepal", "limbu", "yakthung", "phedape", "sewaro", "nogen",
        "sirijonga", "chasok", "tangnam", "udhauli", "ubhauli", "kathmandu", "taplejung",
        "terhathum", "panchthar", "ilam", "dhankuta", "sunsari", "morang", "jhapa"
    };

    static {
        // Common Phedape Limbu quick transliteration words
        LIMBU_WORDS.put("sewaro", "\u191B\u1923\u1918\u1920\u1916\u1925");
        LIMBU_WORDS.put("nogen", "\u190F\u1925\u1903\u1923\u1934");
        LIMBU_WORDS.put("chwa", "\u1906\u192B\u1920");
        LIMBU_WORDS.put("water", "\u1906\u192B\u1920");
        LIMBU_WORDS.put("wa", "\u1918\u1920");
        LIMBU_WORDS.put("nam", "\u190F\u1920\u1936");
        LIMBU_WORDS.put("kam", "\u1901\u1920\u1936");
        LIMBU_WORDS.put("kham", "\u1902\u1920\u1936");
        LIMBU_WORDS.put("him", "\u191C\u1921\u1936");
        LIMBU_WORDS.put("phung", "\u1911\u1922\u1931");
        LIMBU_WORDS.put("phedap", "\u1911\u1923\u190D\u1920\u1935");
        LIMBU_WORDS.put("phedape", "\u1911\u1923\u190D\u1920\u1910\u1923");
        LIMBU_WORDS.put("yakthung", "\u1915\u1930\u190C\u1922\u1931");
        LIMBU_WORDS.put("pan", "\u1910\u1920\u1934");
        LIMBU_WORDS.put("nubaro", "\u190F\u1922\u1912\u1920\u1916\u1925");
        LIMBU_WORDS.put("kene", "\u1901\u1923\u190F\u1923");
        LIMBU_WORDS.put("ang", "\u1900\u1931");
        LIMBU_WORDS.put("inga", "\u1900\u1921\u1905\u1920");
        LIMBU_WORDS.put("silam", "\u191B\u1921\u1917\u1920\u1936");
        LIMBU_WORDS.put("sakma", "\u191B\u1930\u1914\u1920");
        LIMBU_WORDS.put("chasok", "\u1906\u1920\u191B\u1925\u1930");
        LIMBU_WORDS.put("tangnam", "\u190B\u1931\u190F\u1920\u1936");
        LIMBU_WORDS.put("chyabrung", "\u1906\u1929\u1920\u1912\u192A\u1922\u1931");
        LIMBU_WORDS.put("sirijonga", "\u191B\u1921\u1916\u1921\u1908\u1925\u1905\u1920");
        LIMBU_WORDS.put("nepal", "\u190F\u1923\u1910\u1920\u1938");
        LIMBU_WORDS.put("kathmandu", "\u1901\u1920\u190C\u193B\u1914\u1920\u1934\u190D\u1922");

        // Common Nepali Romanized -> Devanagari dictionary
        NEPALI_WORDS.put("namaste", "नमस्ते");
        NEPALI_WORDS.put("namaskar", "नमस्कार");
        NEPALI_WORDS.put("sewaro", "सेवारो");
        NEPALI_WORDS.put("nogen", "नोगेंन्");
        NEPALI_WORDS.put("dhanyabad", "धन्यवाद");
        NEPALI_WORDS.put("dhanyavad", "धन्यवाद");
        NEPALI_WORDS.put("tapai", "तपाईं");
        NEPALI_WORDS.put("timro", "तिम्रो");
        NEPALI_WORDS.put("timi", "तिमी");
        NEPALI_WORDS.put("mero", "मेरो");
        NEPALI_WORDS.put("ma", "म");
        NEPALI_WORDS.put("hamro", "हाम्रो");
        NEPALI_WORDS.put("hami", "हामी");
        NEPALI_WORDS.put("sanchai", "सन्चै");
        NEPALI_WORDS.put("kasto", "कस्तो");
        NEPALI_WORDS.put("cha", "छ");
        NEPALI_WORDS.put("chha", "छ");
        NEPALI_WORDS.put("ho", "हो");
        NEPALI_WORDS.put("hoina", "होइन");
        NEPALI_WORDS.put("huncha", "हुन्छ");
        NEPALI_WORDS.put("ramro", "राम्रो");
        NEPALI_WORDS.put("pani", "पानी");
        NEPALI_WORDS.put("khana", "खाना");
        NEPALI_WORDS.put("ghar", "घर");
        NEPALI_WORDS.put("sathi", "साथी");
        NEPALI_WORDS.put("aama", "आमा");
        NEPALI_WORDS.put("buwa", "बुवा");
        NEPALI_WORDS.put("didi", "दिदी");
        NEPALI_WORDS.put("dai", "दाई");
        NEPALI_WORDS.put("bhai", "भाई");
        NEPALI_WORDS.put("bahini", "बहिनी");
        NEPALI_WORDS.put("nepal", "नेपाल");
        NEPALI_WORDS.put("nepali", "नेपाली");
        NEPALI_WORDS.put("limbu", "लिम्बू");
        NEPALI_WORDS.put("yakthung", "याक्थुङ");
        NEPALI_WORDS.put("phedap", "फेदाप");
        NEPALI_WORDS.put("phedape", "फेदापे");
        NEPALI_WORDS.put("bhasha", "भाषा");
        NEPALI_WORDS.put("lipi", "लिपि");
        NEPALI_WORDS.put("sirijonga", "सिरीजङ्गा");
        NEPALI_WORDS.put("maya", "माया");
        NEPALI_WORDS.put("phool", "फूल");
        NEPALI_WORDS.put("kura", "कुरा");
        NEPALI_WORDS.put("kam", "काम");
        NEPALI_WORDS.put("naam", "नाम");
        NEPALI_WORDS.put("aaja", "आज");
        NEPALI_WORDS.put("bholi", "भोलि");
        NEPALI_WORDS.put("hijo", "हिजो");
        NEPALI_WORDS.put("kahan", "कहाँ");
        NEPALI_WORDS.put("kina", "किन");
        NEPALI_WORDS.put("k", "के");
        NEPALI_WORDS.put("ke", "के");
        NEPALI_WORDS.put("subha", "शुभ");
        NEPALI_WORDS.put("prabhat", "प्रभात");
        NEPALI_WORDS.put("ratri", "रात्री");
        NEPALI_WORDS.put("kathmandu", "काठमाडौँ");
        NEPALI_WORDS.put("taplejung", "ताप्लेजुङ");
        NEPALI_WORDS.put("terhathum", "तेह्रथुम");
        NEPALI_WORDS.put("panchthar", "पाँचथर");
        NEPALI_WORDS.put("ilam", "इलाम");
        NEPALI_WORDS.put("dhankuta", "धनकुटा");

        // Limbu phonetic maps
        LIMBU_ONSET.put("k", "\u1901"); LIMBU_ONSET.put("kh", "\u1902"); LIMBU_ONSET.put("g", "\u1903");
        LIMBU_ONSET.put("gh", "\u1904"); LIMBU_ONSET.put("ng", "\u1905"); LIMBU_ONSET.put("c", "\u1906");
        LIMBU_ONSET.put("ch", "\u1906"); LIMBU_ONSET.put("chh", "\u1907"); LIMBU_ONSET.put("j", "\u1908");
        LIMBU_ONSET.put("jh", "\u1909"); LIMBU_ONSET.put("ny", "\u190A"); LIMBU_ONSET.put("t", "\u190B");
        LIMBU_ONSET.put("th", "\u190C"); LIMBU_ONSET.put("d", "\u190D"); LIMBU_ONSET.put("dh", "\u190E");
        LIMBU_ONSET.put("n", "\u190F"); LIMBU_ONSET.put("p", "\u1910"); LIMBU_ONSET.put("ph", "\u1911");
        LIMBU_ONSET.put("f", "\u1911"); LIMBU_ONSET.put("b", "\u1912"); LIMBU_ONSET.put("bh", "\u1913");
        LIMBU_ONSET.put("m", "\u1914"); LIMBU_ONSET.put("y", "\u1915"); LIMBU_ONSET.put("r", "\u1916");
        LIMBU_ONSET.put("l", "\u1917"); LIMBU_ONSET.put("w", "\u1918"); LIMBU_ONSET.put("v", "\u1918");
        LIMBU_ONSET.put("sh", "\u1919"); LIMBU_ONSET.put("s", "\u191B"); LIMBU_ONSET.put("h", "\u191C");

        LIMBU_VOWEL.put("a", ""); LIMBU_VOWEL.put("aa", "\u1920");
        LIMBU_VOWEL.put("i", "\u1921"); LIMBU_VOWEL.put("ee", "\u1921");
        LIMBU_VOWEL.put("u", "\u1922"); LIMBU_VOWEL.put("oo", "\u1922");
        LIMBU_VOWEL.put("e", "\u1923"); LIMBU_VOWEL.put("ai", "\u1924");
        LIMBU_VOWEL.put("o", "\u1925"); LIMBU_VOWEL.put("au", "\u1926");
        LIMBU_VOWEL.put("ae", "\u1927");

        LIMBU_CODA.put("k", "\u1930"); LIMBU_CODA.put("ng", "\u1931");
        LIMBU_CODA.put("t", "\u1933"); LIMBU_CODA.put("n", "\u1934");
        LIMBU_CODA.put("p", "\u1935"); LIMBU_CODA.put("m", "\u1936");
        LIMBU_CODA.put("r", "\u1937"); LIMBU_CODA.put("l", "\u1938");

        // Devanagari phonetic maps
        DEVA_CONSONANT.put("k", "क"); DEVA_CONSONANT.put("kh", "ख"); DEVA_CONSONANT.put("g", "ग");
        DEVA_CONSONANT.put("gh", "घ"); DEVA_CONSONANT.put("ng", "ङ"); DEVA_CONSONANT.put("ch", "च");
        DEVA_CONSONANT.put("c", "च"); DEVA_CONSONANT.put("chh", "छ"); DEVA_CONSONANT.put("j", "ज");
        DEVA_CONSONANT.put("jh", "झ"); DEVA_CONSONANT.put("ny", "ञ"); DEVA_CONSONANT.put("t", "त");
        DEVA_CONSONANT.put("th", "थ"); DEVA_CONSONANT.put("d", "द"); DEVA_CONSONANT.put("dh", "ध");
        DEVA_CONSONANT.put("n", "न"); DEVA_CONSONANT.put("p", "प"); DEVA_CONSONANT.put("ph", "फ");
        DEVA_CONSONANT.put("f", "फ"); DEVA_CONSONANT.put("b", "ब"); DEVA_CONSONANT.put("bh", "भ");
        DEVA_CONSONANT.put("m", "म"); DEVA_CONSONANT.put("y", "य"); DEVA_CONSONANT.put("r", "र");
        DEVA_CONSONANT.put("l", "ल"); DEVA_CONSONANT.put("w", "व"); DEVA_CONSONANT.put("v", "व");
        DEVA_CONSONANT.put("sh", "श"); DEVA_CONSONANT.put("s", "स"); DEVA_CONSONANT.put("h", "ह");
        DEVA_CONSONANT.put("ksh", "क्ष"); DEVA_CONSONANT.put("tr", "त्र"); DEVA_CONSONANT.put("gy", "ज्ञ");

        DEVA_VOWEL_IND.put("a", "अ"); DEVA_VOWEL_IND.put("aa", "आ"); DEVA_VOWEL_IND.put("i", "इ");
        DEVA_VOWEL_IND.put("ii", "ई"); DEVA_VOWEL_IND.put("ee", "ई"); DEVA_VOWEL_IND.put("u", "उ");
        DEVA_VOWEL_IND.put("uu", "ऊ"); DEVA_VOWEL_IND.put("oo", "ऊ"); DEVA_VOWEL_IND.put("e", "ए");
        DEVA_VOWEL_IND.put("ai", "ऐ"); DEVA_VOWEL_IND.put("o", "ओ"); DEVA_VOWEL_IND.put("au", "औ");

        DEVA_MATRA.put("a", ""); DEVA_MATRA.put("aa", "ा"); DEVA_MATRA.put("i", "ि");
        DEVA_MATRA.put("ii", "ी"); DEVA_MATRA.put("ee", "ी"); DEVA_MATRA.put("u", "ु");
        DEVA_MATRA.put("uu", "ू"); DEVA_MATRA.put("oo", "ू"); DEVA_MATRA.put("e", "े");
        DEVA_MATRA.put("ai", "ै"); DEVA_MATRA.put("o", "ो"); DEVA_MATRA.put("au", "ौ");
    }

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            limbuTypeface = Typeface.createFromAsset(getAssets(), "fonts/NotoSansLimbu-Regular.ttf");
        } catch (Exception e) {
            limbuTypeface = Typeface.DEFAULT;
        }
    }

    @Override
    public void onDestroy() {
        stopVoiceRecognition();
        if (speechRecognizer != null) {
            try { speechRecognizer.destroy(); } catch (Exception ignored) {}
            speechRecognizer = null;
        }
        super.onDestroy();
    }

    @Override
    public View onCreateInputView() {
        rootLayout = new LinearLayout(this);
        rootLayout.setOrientation(LinearLayout.VERTICAL);
        rootLayout.setBackgroundColor(Color.parseColor("#090D1D"));
        rootLayout.setPadding(dp(4), dp(5), dp(4), dp(8));

        // 1. Hamro-style Top Bar (Silam Sakma emblem + 5 language tabs + Mic + Emoji)
        modeBarContainer = new LinearLayout(this);
        modeBarContainer.setOrientation(LinearLayout.HORIZONTAL);
        modeBarContainer.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams mbLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(36));
        mbLp.bottomMargin = dp(4);
        rootLayout.addView(modeBarContainer, mbLp);

        // 2. Dynamic Word Suggestions Strip
        suggestionStripContainer = new LinearLayout(this);
        suggestionStripContainer.setOrientation(LinearLayout.HORIZONTAL);
        suggestionStripContainer.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams sgLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(34));
        sgLp.bottomMargin = dp(4);
        rootLayout.addView(suggestionStripContainer, sgLp);

        // 3. Script Quick Strip (Matras / Finals / Subjoined for Limbu & Nepali)
        extraStripContainer = new LinearLayout(this);
        extraStripContainer.setOrientation(LinearLayout.HORIZONTAL);
        extraStripContainer.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams exLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(36));
        exLp.bottomMargin = dp(4);
        rootLayout.addView(extraStripContainer, exLp);

        // 4. Main Keys Area
        keyRowsContainer = new LinearLayout(this);
        keyRowsContainer.setOrientation(LinearLayout.VERTICAL);
        rootLayout.addView(keyRowsContainer, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT));

        rebuildKeyboardUi();
        return rootLayout;
    }

    @Override
    public void onStartInputView(EditorInfo info, boolean restarting) {
        super.onStartInputView(info, restarting);
        composingText.setLength(0);
        if (rootLayout != null) {
            rebuildKeyboardUi();
        }
    }

    @Override
    public void onFinishInput() {
        super.onFinishInput();
        composingText.setLength(0);
        repeatHandler.removeCallbacks(repeatDeleteRunnable);
        stopVoiceRecognition();
    }

    // ==================== UI BUILDERS ====================

    private void rebuildKeyboardUi() {
        if (modeBarContainer == null || suggestionStripContainer == null || extraStripContainer == null || keyRowsContainer == null) {
            return;
        }
        modeBarContainer.removeAllViews();
        suggestionStripContainer.removeAllViews();
        extraStripContainer.removeAllViews();
        keyRowsContainer.removeAllViews();

        buildModeBar();
        refreshSuggestions();
        buildExtraStrip();

        if (currentLayer == LAYER_EMOJI) {
            buildEmojiLayer();
        } else if (currentLayer == LAYER_SYMBOLS) {
            if (currentMode == MODE_LIMBU || currentMode == MODE_EN_LIMBU) {
                buildLimbuFiveRowLayout(SYMBOL_ROWS_LIMBU, true, dp(42));
            } else if (currentMode == MODE_NEPALI || currentMode == MODE_EN_NEPALI) {
                buildScriptRows(SYMBOL_ROWS_NEPALI, dp(48));
            } else {
                buildScriptRows(SYMBOL_ROWS_EN, dp(48));
            }
        } else {
            if (currentMode == MODE_LIMBU) {
                buildLimbuFiveRowLayout(SIRIJONGA_ROWS, false, dp(42));
            } else if (currentMode == MODE_NEPALI) {
                buildScriptRows(NEPALI_ROWS, dp(40));
            } else {
                buildQwertyRows();
            }
        }

        buildBottomActionRow();
    }

    private void buildModeBar() {
        // Silam Sakma Emblem (Logo)
        ImageView logo = new ImageView(this);
        logo.setImageResource(R.drawable.silam_sakma);
        logo.setScaleType(ImageView.ScaleType.FIT_CENTER);
        logo.setPadding(dp(2), dp(2), dp(2), dp(2));
        logo.setOnClickListener(v -> {
            hapticTap(v);
            Toast.makeText(this, "Yakthung Pan Keyboard • ᤛᤡᤗᤠᤶ ᤛᤠᤰᤔᤠ", Toast.LENGTH_SHORT).show();
        });
        LinearLayout.LayoutParams lLp = new LinearLayout.LayoutParams(dp(32), dp(32));
        lLp.rightMargin = dp(4);
        modeBarContainer.addView(logo, lLp);

        // Scrollable 5-mode switcher bar (Hamro Keyboard style)
        HorizontalScrollView hsv = new HorizontalScrollView(this);
        hsv.setHorizontalScrollBarEnabled(false);
        LinearLayout tabs = new LinearLayout(this);
        tabs.setOrientation(LinearLayout.HORIZONTAL);
        tabs.setGravity(Gravity.CENTER_VERTICAL);

        String[] labels = {"ᤁ", "EN→ᤁ", "ने", "EN→ने", "EN"};
        int[] modes = {MODE_LIMBU, MODE_EN_LIMBU, MODE_NEPALI, MODE_EN_NEPALI, MODE_ENGLISH};
        for (int i = 0; i < labels.length; i++) {
            final int targetMode = modes[i];
            boolean active = (currentMode == targetMode);
            TextView tab = makePillButton(
                    labels[i],
                    active ? "#4F46E5" : "#161E35",
                    active ? "#FFFFFF" : "#CBD5E1",
                    active,
                    active ? "#818CF8" : "#2D3A5C",
                    11.5f);
            tab.setOnClickListener(v -> {
                hapticTap(v);
                commitComposingOnSwitch();
                currentMode = targetMode;
                currentLayer = LAYER_ALPHA;
                rebuildKeyboardUi();
            });
            LinearLayout.LayoutParams tLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, dp(30));
            tLp.rightMargin = dp(4);
            tabs.addView(tab, tLp);
        }
        hsv.addView(tabs);
        modeBarContainer.addView(hsv, new LinearLayout.LayoutParams(
                0, LinearLayout.LayoutParams.MATCH_PARENT, 1f));

        // Emoji button
        TextView emojiBtn = makePillButton(
                currentLayer == LAYER_EMOJI ? "ABC" : "😀",
                currentLayer == LAYER_EMOJI ? "#7C3AED" : "#161E35",
                "#FFFFFF",
                false,
                "#334155",
                13f);
        emojiBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitComposingOnSwitch();
            currentLayer = (currentLayer == LAYER_EMOJI) ? LAYER_ALPHA : LAYER_EMOJI;
            rebuildKeyboardUi();
        });
        LinearLayout.LayoutParams eLp = new LinearLayout.LayoutParams(dp(36), dp(30));
        eLp.leftMargin = dp(3);
        modeBarContainer.addView(emojiBtn, eLp);

        // Voice-to-Text Mic button
        micBtnView = makePillButton(
                isListening ? "🔴" : "🎤",
                isListening ? "#B91C1C" : "#161E35",
                "#FFFFFF",
                false,
                isListening ? "#F87171" : "#334155",
                13f);
        micBtnView.setOnClickListener(v -> {
            hapticTap(v);
            toggleVoiceInput();
        });
        LinearLayout.LayoutParams mLp = new LinearLayout.LayoutParams(dp(36), dp(30));
        mLp.leftMargin = dp(3);
        modeBarContainer.addView(micBtnView, mLp);
    }

    private void buildExtraStrip() {
        boolean showNepali = (currentLayer == LAYER_ALPHA && currentMode == MODE_NEPALI);
        if (!showNepali) {
            extraStripContainer.setVisibility(View.GONE);
            return;
        }
        extraStripContainer.setVisibility(View.VISIBLE);

        if (false) {
            String[] stripLabels = {"Matra ⇄", "Final ⇄", "Sub ⇄"};
            TextView switchBtn = makePillButton(stripLabels[limbuStripPage], "#312E81", "#E0E7FF", true, "#6366F1", 10.5f);
            switchBtn.setOnClickListener(v -> {
                hapticTap(v);
                limbuStripPage = (limbuStripPage + 1) % 3;
                rebuildKeyboardUi();
            });
            LinearLayout.LayoutParams swLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, dp(32));
            swLp.rightMargin = dp(4);
            extraStripContainer.addView(switchBtn, swLp);

            String[][] items = limbuStripPage == 0 ? LIMBU_MATRAS : (limbuStripPage == 1 ? LIMBU_FINALS : LIMBU_SUBJOINED);
            HorizontalScrollView hsv = new HorizontalScrollView(this);
            hsv.setHorizontalScrollBarEnabled(false);
            LinearLayout inner = new LinearLayout(this);
            inner.setOrientation(LinearLayout.HORIZONTAL);
            for (final String[] pair : items) {
                View chip = createDualKey(pair[0], pair[1], "#151D33", "#FBBF24", "#94A3B8");
                chip.setOnClickListener(v -> {
                    hapticTap(v);
                    commitTextDirect(pair[0]);
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(40), dp(34));
                lp.rightMargin = dp(3);
                inner.addView(chip, lp);
            }
            hsv.addView(inner);
            extraStripContainer.addView(hsv, new LinearLayout.LayoutParams(
                    0, LinearLayout.LayoutParams.MATCH_PARENT, 1f));
        } else {
            HorizontalScrollView hsv = new HorizontalScrollView(this);
            hsv.setHorizontalScrollBarEnabled(false);
            LinearLayout inner = new LinearLayout(this);
            inner.setOrientation(LinearLayout.HORIZONTAL);
            for (final String[] pair : NEPALI_MATRAS) {
                View chip = createDualKey(pair[0], pair[1], "#151D33", "#60A5FA", "#94A3B8");
                chip.setOnClickListener(v -> {
                    hapticTap(v);
                    commitTextDirect(pair[0]);
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(38), dp(34));
                lp.rightMargin = dp(3);
                inner.addView(chip, lp);
            }
            hsv.addView(inner);
            extraStripContainer.addView(hsv, new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.MATCH_PARENT));
        }
    }

    private void refreshSuggestions() {
        if (suggestionStripContainer == null) return;
        suggestionStripContainer.removeAllViews();

        List<String> suggestions = buildSuggestionList();
        HorizontalScrollView hsv = new HorizontalScrollView(this);
        hsv.setHorizontalScrollBarEnabled(false);
        LinearLayout inner = new LinearLayout(this);
        inner.setOrientation(LinearLayout.HORIZONTAL);
        inner.setGravity(Gravity.CENTER_VERTICAL);

        for (int i = 0; i < suggestions.size(); i++) {
            final String sug = suggestions.get(i);
            boolean primary = (i == 0 && composingText.length() > 0);
            TextView tv = makePillButton(
                    sug,
                    primary ? "#1E293B" : "#11182C",
                    primary ? "#FBBF24" : "#E2E8F0",
                    primary,
                    primary ? "#F59E0B" : "#25314F",
                    12.5f);
            tv.setOnClickListener(v -> {
                hapticTap(v);
                applySuggestion(sug);
            });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, dp(30));
            lp.rightMargin = dp(5);
            inner.addView(tv, lp);
        }

        hsv.addView(inner);
        suggestionStripContainer.addView(hsv, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.MATCH_PARENT));
    }

    private List<String> buildSuggestionList() {
        Set<String> out = new LinkedHashSet<>();
        String q = composingText.toString().toLowerCase(Locale.US);

        if (currentMode == MODE_EN_LIMBU) {
            if (!q.isEmpty()) {
                if (LIMBU_WORDS.containsKey(q)) out.add(LIMBU_WORDS.get(q));
                out.add(transliterateLimbu(q));
                for (Map.Entry<String, String> e : LIMBU_WORDS.entrySet()) {
                    if (e.getKey().startsWith(q)) out.add(e.getValue());
                    if (out.size() >= 6) break;
                }
                out.add(composingText.toString());
            } else {
                out.addAll(Arrays.asList(DEFAULT_LIMBU_SUGGESTIONS));
            }
        } else if (currentMode == MODE_EN_NEPALI) {
            if (!q.isEmpty()) {
                if (NEPALI_WORDS.containsKey(q)) out.add(NEPALI_WORDS.get(q));
                out.add(transliterateDevanagari(q));
                for (Map.Entry<String, String> e : NEPALI_WORDS.entrySet()) {
                    if (e.getKey().startsWith(q)) out.add(e.getValue());
                    if (out.size() >= 6) break;
                }
                out.add(composingText.toString());
            } else {
                out.addAll(Arrays.asList(DEFAULT_NEPALI_SUGGESTIONS));
            }
        } else if (currentMode == MODE_ENGLISH) {
            if (!q.isEmpty()) {
                String typed = composingText.toString();
                for (String w : ENGLISH_DICTIONARY) {
                    if (w.startsWith(q)) {
                        String cand = (shiftActive || capsLockActive || Character.isUpperCase(typed.charAt(0)))
                                ? Character.toUpperCase(w.charAt(0)) + w.substring(1)
                                : w;
                        out.add(cand);
                    }
                    if (out.size() >= 5) break;
                }
                out.add(typed);
            } else {
                out.addAll(Arrays.asList(DEFAULT_ENGLISH_SUGGESTIONS));
            }
        } else if (currentMode == MODE_NEPALI) {
            out.addAll(Arrays.asList(DEFAULT_NEPALI_SUGGESTIONS));
        } else {
            out.addAll(Arrays.asList(DEFAULT_LIMBU_SUGGESTIONS));
        }
        return new ArrayList<>(out);
    }

    private void applySuggestion(String text) {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        if (composingText.length() > 0) {
            ic.commitText(text + " ", 1);
            composingText.setLength(0);
            if (shiftActive && !capsLockActive) {
                shiftActive = false;
                rebuildKeyboardUi();
                return;
            }
            refreshSuggestions();
        } else {
            ic.commitText(text + " ", 1);
        }
    }

    private void buildScriptRows(String[][][] rows, int rowHeightPx) {
        for (String[][] rowKeys : rows) {
            LinearLayout rowLayout = new LinearLayout(this);
            rowLayout.setOrientation(LinearLayout.HORIZONTAL);
            rowLayout.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, rowHeightPx);
            rowLp.bottomMargin = dp(4);

            for (final String[] pair : rowKeys) {
                View keyBtn = createDualKey(pair[0], pair[1], "#19223A", "#F8FAFC", "#7DD3FC");
                keyBtn.setOnClickListener(v -> {
                    hapticTap(v);
                    commitTextDirect(pair[0]);
                });
                LinearLayout.LayoutParams klp = new LinearLayout.LayoutParams(0, rowHeightPx, 1f);
                klp.leftMargin = dp(1.5f);
                klp.rightMargin = dp(1.5f);
                rowLayout.addView(keyBtn, klp);
            }
            keyRowsContainer.addView(rowLayout, rowLp);
        }
    }

    private void buildLimbuFiveRowLayout(String[][][] rows, boolean isShiftLayer, int rowHeightPx) {
        for (int r = 0; r < rows.length; r++) {
            String[][] rowKeys = rows[r];
            LinearLayout rowLayout = new LinearLayout(this);
            rowLayout.setOrientation(LinearLayout.HORIZONTAL);
            rowLayout.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, rowHeightPx);
            rowLp.bottomMargin = dp(4);

            // Row 5 (index 4): Shift toggle button on the left (green when on Shift/Symbols layer)
            if (r == rows.length - 1) {
                String shiftBg = isShiftLayer ? "#4CAF50" : "#1E293B";
                TextView shiftBtn = makeActionKey("⇧", shiftBg, "#FFFFFF");
                shiftBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
                shiftBtn.setOnClickListener(v -> {
                    hapticTap(v);
                    commitComposingOnSwitch();
                    currentLayer = isShiftLayer ? LAYER_ALPHA : LAYER_SYMBOLS;
                    rebuildKeyboardUi();
                });
                addWeightedKey(rowLayout, shiftBtn, 1.25f, rowHeightPx);
            }

            for (final String[] pair : rowKeys) {
                View keyBtn = createDualKey(pair[0], pair[1], "#19223A", "#F8FAFC", "#7DD3FC");
                keyBtn.setOnClickListener(v -> {
                    hapticTap(v);
                    commitTextDirect(pair[0]);
                });
                LinearLayout.LayoutParams klp = new LinearLayout.LayoutParams(0, rowHeightPx, 1f);
                klp.leftMargin = dp(1.5f);
                klp.rightMargin = dp(1.5f);
                rowLayout.addView(keyBtn, klp);
            }

            // Row 5 (index 4): repeating Backspace on the right
            if (r == rows.length - 1) {
                addWeightedKey(rowLayout, createRepeatBackspaceButton(), 1.25f, rowHeightPx);
            }

            keyRowsContainer.addView(rowLayout, rowLp);
        }
    }

    private void buildQwertyRows() {
        for (int r = 0; r < QWERTY_ROWS.length; r++) {
            LinearLayout rowLayout = new LinearLayout(this);
            rowLayout.setOrientation(LinearLayout.HORIZONTAL);
            rowLayout.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, dp(48));
            rowLp.bottomMargin = dp(4);

            if (r == 2) {
                String sLabel = capsLockActive ? "⇪" : (shiftActive ? "⬆" : "⇧");
                String sBg = capsLockActive ? "#F59E0B" : (shiftActive ? "#4F46E5" : "#1E293B");
                TextView shiftBtn = makeActionKey(sLabel, sBg, capsLockActive ? "#0F172A" : "#FFFFFF");
                shiftBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
                shiftBtn.setOnClickListener(v -> {
                    hapticTap(v);
                    long now = System.currentTimeMillis();
                    if (now - lastShiftTapMs < 320L) {
                        capsLockActive = !capsLockActive;
                        shiftActive = capsLockActive;
                    } else {
                        capsLockActive = false;
                        shiftActive = !shiftActive;
                    }
                    lastShiftTapMs = now;
                    rebuildKeyboardUi();
                });
                addWeightedKey(rowLayout, shiftBtn, 1.35f, dp(48));
            }

            boolean upper = shiftActive || capsLockActive;
            for (final String ch : QWERTY_ROWS[r]) {
                final String disp = upper ? ch.toUpperCase(Locale.US) : ch;
                TextView key = makeActionKey(disp, "#19223A", "#F8FAFC");
                key.setTextSize(TypedValue.COMPLEX_UNIT_SP, 17);
                key.setOnClickListener(v -> {
                    hapticTap(v);
                    handleRomanKey(disp);
                });
                addWeightedKey(rowLayout, key, 1f, dp(48));
            }

            if (r == 2) {
                addWeightedKey(rowLayout, createRepeatBackspaceButton(), 1.35f, dp(48));
            }

            keyRowsContainer.addView(rowLayout, rowLp);
        }
    }

    private void buildEmojiLayer() {
        int cols = 7;
        for (int i = 0; i < QUICK_EMOJIS.length; i += cols) {
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, dp(46));
            rlp.bottomMargin = dp(4);
            for (int c = 0; c < cols; c++) {
                int idx = i + c;
                if (idx < QUICK_EMOJIS.length) {
                    final String emo = QUICK_EMOJIS[idx];
                    TextView tv = makeActionKey(emo, "#151D33", "#FFFFFF");
                    tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
                    tv.setOnClickListener(v -> {
                        hapticTap(v);
                        commitTextDirect(emo);
                    });
                    addWeightedKey(row, tv, 1f, dp(46));
                }
            }
            keyRowsContainer.addView(row, rlp);
        }
    }

    private void buildBottomActionRow() {
        LinearLayout bottomRow = new LinearLayout(this);
        bottomRow.setOrientation(LinearLayout.HORIZONTAL);
        bottomRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(45));

        // ?123 / ABC toggle
        String layerLabel = (currentLayer == LAYER_SYMBOLS)
                ? (currentMode == MODE_LIMBU ? "ᤁᤂ" : (currentMode == MODE_NEPALI ? "कख" : "ABC"))
                : "?123";
        TextView symBtn = makeActionKey(layerLabel, "#1E293B", "#FBBF24");
        symBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitComposingOnSwitch();
            currentLayer = (currentLayer == LAYER_SYMBOLS) ? LAYER_ALPHA : LAYER_SYMBOLS;
            rebuildKeyboardUi();
        });
        addWeightedKey(bottomRow, symBtn, 1.3f, dp(45));

        // Globe: tap cycles language mode, long-press switches system keyboard
        TextView globeBtn = makeActionKey("🌐", "#1E293B", "#E2E8F0");
        globeBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        globeBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitComposingOnSwitch();
            currentMode = (currentMode + 1) % 5;
            currentLayer = LAYER_ALPHA;
            rebuildKeyboardUi();
        });
        globeBtn.setOnLongClickListener(v -> {
            hapticTap(v);
            switchSystemKeyboard();
            return true;
        });
        addWeightedKey(bottomRow, globeBtn, 1.0f, dp(45));

        // Spacebar showing active mode clearly
        String[] spaceLabels = {"Sirijonga Limbu", "English → ᤁ", "नेपाली", "English → ने", "English"};
        TextView spaceBtn = makeActionKey(spaceLabels[currentMode], "#24314E", "#E2E8F0");
        spaceBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        spaceBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitComposingOnSpace();
            commitTextDirect(" ");
        });
        addWeightedKey(bottomRow, spaceBtn, 3.6f, dp(45));

        // Backspace on layouts without an inline Backspace key
        boolean hasQwertyRowDel = (currentLayer == LAYER_ALPHA && (currentMode == MODE_ENGLISH || currentMode == MODE_EN_LIMBU || currentMode == MODE_EN_NEPALI));
        boolean hasLimbuInlineDel = (currentMode == MODE_LIMBU && (currentLayer == LAYER_ALPHA || currentLayer == LAYER_SYMBOLS))
                || (currentMode == MODE_EN_LIMBU && currentLayer == LAYER_SYMBOLS);
        if (!hasQwertyRowDel && !hasLimbuInlineDel) {
            addWeightedKey(bottomRow, createRepeatBackspaceButton(), 1.25f, dp(45));
        }

        // Enter / Send
        TextView enterBtn = makeActionKey("↵", "#4F46E5", "#FFFFFF");
        enterBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        enterBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitComposingOnSpace();
            performEnterAction();
        });
        addWeightedKey(bottomRow, enterBtn, 1.45f, dp(45));

        keyRowsContainer.addView(bottomRow, rowLp);
    }

    // ==================== VOICE TO TEXT ====================

    private void toggleVoiceInput() {
        if (isListening) {
            stopVoiceRecognition();
            return;
        }
        if (Build.VERSION.SDK_INT >= 23 &&
                checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            Toast.makeText(this, "Enable Microphone permission for Yakthung Pan in Settings", Toast.LENGTH_LONG).show();
            return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            Toast.makeText(this, "Voice typing is not available on this device", Toast.LENGTH_SHORT).show();
            return;
        }
        try {
            if (speechRecognizer == null) {
                speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this);
                speechRecognizer.setRecognitionListener(new RecognitionListener() {
                    @Override public void onReadyForSpeech(Bundle params) {}
                    @Override public void onBeginningOfSpeech() {}
                    @Override public void onRmsChanged(float rmsdB) {}
                    @Override public void onBufferReceived(byte[] buffer) {}
                    @Override public void onEndOfSpeech() {
                        setListeningState(false);
                    }
                    @Override public void onError(int error) {
                        setListeningState(false);
                        Toast.makeText(YakthungKeyboardService.this, "Didn't catch that — tap mic to try again", Toast.LENGTH_SHORT).show();
                    }
                    @Override public void onResults(Bundle results) {
                        setListeningState(false);
                        ArrayList<String> matches = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        if (matches != null && !matches.isEmpty()) {
                            String spoken = matches.get(0);
                            if (currentMode == MODE_EN_LIMBU) {
                                commitTextDirect(transliterateLimbu(spoken) + " ");
                            } else {
                                commitTextDirect(spoken + " ");
                            }
                        }
                    }
                    @Override public void onPartialResults(Bundle partialResults) {}
                    @Override public void onEvent(int eventType, Bundle params) {}
                });
            }
            Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            String lang = (currentMode == MODE_NEPALI || currentMode == MODE_EN_NEPALI) ? "ne-NP" : "en-US";
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
            intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
            setListeningState(true);
            speechRecognizer.startListening(intent);
        } catch (Exception e) {
            setListeningState(false);
            Toast.makeText(this, "Voice input error: " + e.getMessage(), Toast.LENGTH_SHORT).show();
        }
    }

    private void stopVoiceRecognition() {
        if (speechRecognizer != null && isListening) {
            try { speechRecognizer.stopListening(); } catch (Exception ignored) {}
        }
        setListeningState(false);
    }

    private void setListeningState(boolean listening) {
        isListening = listening;
        if (micBtnView != null) {
            micBtnView.post(() -> {
                micBtnView.setText(isListening ? "🔴" : "🎤");
                micBtnView.setBackground(makeKeyDrawable(isListening ? "#B91C1C" : "#161E35", isListening ? "#F87171" : "#334155"));
            });
        }
    }

    // ==================== INPUT & TRANSLITERATION ====================

    private void handleRomanKey(String ch) {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        composingText.append(ch);
        ic.setComposingText(composingText.toString(), 1);
        if (shiftActive && !capsLockActive) {
            shiftActive = false;
            rebuildKeyboardUi();
            return;
        }
        refreshSuggestions();
    }

    private void commitComposingOnSpace() {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null || composingText.length() == 0) return;
        String raw = composingText.toString();
        String lower = raw.toLowerCase(Locale.US);
        if (currentMode == MODE_EN_LIMBU) {
            String out = LIMBU_WORDS.containsKey(lower) ? LIMBU_WORDS.get(lower) : transliterateLimbu(lower);
            ic.commitText(out, 1);
        } else if (currentMode == MODE_EN_NEPALI) {
            String out = NEPALI_WORDS.containsKey(lower) ? NEPALI_WORDS.get(lower) : transliterateDevanagari(lower);
            ic.commitText(out, 1);
        } else {
            ic.commitText(raw, 1);
        }
        composingText.setLength(0);
        refreshSuggestions();
    }

    private void commitComposingOnSwitch() {
        InputConnection ic = getCurrentInputConnection();
        if (ic != null && composingText.length() > 0) {
            ic.commitText(composingText.toString(), 1);
        }
        composingText.setLength(0);
    }

    private void commitTextDirect(String text) {
        InputConnection ic = getCurrentInputConnection();
        if (ic != null) {
            ic.commitText(text, 1);
        }
    }

    private void performBackspace() {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        if (composingText.length() > 0) {
            composingText.deleteCharAt(composingText.length() - 1);
            ic.setComposingText(composingText.toString(), 1);
            refreshSuggestions();
        } else {
            CharSequence selected = ic.getSelectedText(0);
            if (TextUtils.isEmpty(selected)) {
                ic.deleteSurroundingText(1, 0);
            } else {
                ic.commitText("", 1);
            }
        }
    }

    private void performEnterAction() {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        EditorInfo ei = getCurrentInputEditorInfo();
        int action = (ei != null) ? (ei.imeOptions & EditorInfo.IME_MASK_ACTION) : EditorInfo.IME_ACTION_NONE;
        if (action != EditorInfo.IME_ACTION_NONE && action != EditorInfo.IME_ACTION_UNSPECIFIED) {
            ic.performEditorAction(action);
        } else {
            ic.commitText("\n", 1);
        }
    }

    private void switchSystemKeyboard() {
        try {
            InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
            if (imm != null) imm.showInputMethodPicker();
        } catch (Exception ignored) {}
    }

    private String transliterateLimbu(String input) {
        String s = input.toLowerCase(Locale.US).trim();
        if (s.isEmpty()) return "";
        if (LIMBU_WORDS.containsKey(s)) return LIMBU_WORDS.get(s);

        StringBuilder out = new StringBuilder();
        int i = 0;
        int len = s.length();
        while (i < len) {
            if (s.charAt(i) == ' ') { out.append(' '); i++; continue; }
            // Try longest onset (3 -> 2 -> 1)
            String onset = null;
            int oLen = 0;
            for (int k = 3; k >= 1; k--) {
                if (i + k <= len) {
                    String sub = s.substring(i, i + k);
                    if (LIMBU_ONSET.containsKey(sub)) {
                        onset = LIMBU_ONSET.get(sub);
                        oLen = k;
                        break;
                    }
                }
            }
            if (onset != null) {
                // Check if coda at word end
                boolean atEnd = (i + oLen == len || s.charAt(i + oLen) == ' ');
                String subC = s.substring(i, i + oLen);
                if (atEnd && LIMBU_CODA.containsKey(subC)) {
                    out.append(LIMBU_CODA.get(subC));
                    i += oLen;
                    continue;
                }
                out.append(onset);
                i += oLen;
                // Optional vowel
                for (int vk = 2; vk >= 1; vk--) {
                    if (i + vk <= len) {
                        String vSub = s.substring(i, i + vk);
                        if (LIMBU_VOWEL.containsKey(vSub)) {
                            out.append(LIMBU_VOWEL.get(vSub));
                            i += vk;
                            break;
                        }
                    }
                }
                continue;
            }
            // Independent vowel
            boolean vMatched = false;
            for (int vk = 2; vk >= 1; vk--) {
                if (i + vk <= len) {
                    String vSub = s.substring(i, i + vk);
                    if (LIMBU_VOWEL.containsKey(vSub)) {
                        out.append("\u1900").append(LIMBU_VOWEL.get(vSub));
                        i += vk;
                        vMatched = true;
                        break;
                    }
                }
            }
            if (!vMatched) {
                out.append(s.charAt(i));
                i++;
            }
        }
        return out.toString();
    }

    private String transliterateDevanagari(String input) {
        String s = input.toLowerCase(Locale.US).trim();
        if (s.isEmpty()) return "";
        if (NEPALI_WORDS.containsKey(s)) return NEPALI_WORDS.get(s);

        StringBuilder out = new StringBuilder();
        int i = 0;
        int len = s.length();
        while (i < len) {
            if (s.charAt(i) == ' ') { out.append(' '); i++; continue; }
            String cons = null;
            int cLen = 0;
            for (int k = 3; k >= 1; k--) {
                if (i + k <= len) {
                    String sub = s.substring(i, i + k);
                    if (DEVA_CONSONANT.containsKey(sub)) {
                        cons = DEVA_CONSONANT.get(sub);
                        cLen = k;
                        break;
                    }
                }
            }
            if (cons != null) {
                out.append(cons);
                i += cLen;
                boolean hasVowel = false;
                for (int vk = 2; vk >= 1; vk--) {
                    if (i + vk <= len) {
                        String vSub = s.substring(i, i + vk);
                        if (DEVA_MATRA.containsKey(vSub)) {
                            out.append(DEVA_MATRA.get(vSub));
                            i += vk;
                            hasVowel = true;
                            break;
                        }
                    }
                }
                if (!hasVowel && i < len && s.charAt(i) != ' ') {
                    // Check if next is another consonant -> halanta
                    boolean nextIsCons = false;
                    for (int k = 2; k >= 1; k--) {
                        if (i + k <= len && DEVA_CONSONANT.containsKey(s.substring(i, i + k))) {
                            nextIsCons = true;
                            break;
                        }
                    }
                    if (nextIsCons) out.append("्");
                }
                continue;
            }
            boolean vMatched = false;
            for (int vk = 2; vk >= 1; vk--) {
                if (i + vk <= len) {
                    String vSub = s.substring(i, i + vk);
                    if (DEVA_VOWEL_IND.containsKey(vSub)) {
                        out.append(DEVA_VOWEL_IND.get(vSub));
                        i += vk;
                        vMatched = true;
                        break;
                    }
                }
            }
            if (!vMatched) {
                out.append(s.charAt(i));
                i++;
            }
        }
        return out.toString();
    }

    // ==================== VIEW HELPERS ====================

    private void addWeightedKey(LinearLayout row, View view, float weight, int heightPx) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, heightPx, weight);
        lp.leftMargin = dp(1.5f);
        lp.rightMargin = dp(1.5f);
        row.addView(view, lp);
    }

    private View createDualKey(String mainGlyph, String subHint, String bgHex, String fgHex, String hintHex) {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackground(makeKeyDrawable(bgHex, "#2F3D5E"));
        box.setClickable(true);
        box.setFocusable(false);

        TextView top = new TextView(this);
        top.setText(mainGlyph);
        if (limbuTypeface != null) top.setTypeface(limbuTypeface, Typeface.BOLD);
        top.setTextColor(Color.parseColor(fgHex));
        top.setTextSize(TypedValue.COMPLEX_UNIT_SP, mainGlyph.length() > 1 ? 15 : 17);
        top.setGravity(Gravity.CENTER);
        top.setIncludeFontPadding(false);
        box.addView(top);

        if (subHint != null && !subHint.isEmpty()) {
            TextView sub = new TextView(this);
            sub.setText(subHint);
            sub.setTextColor(Color.parseColor(hintHex));
            sub.setTextSize(TypedValue.COMPLEX_UNIT_SP, 7.5f);
            sub.setGravity(Gravity.CENTER);
            sub.setIncludeFontPadding(false);
            box.addView(sub);
        }
        return box;
    }

    private TextView makeActionKey(String label, String bgHex, String fgHex) {
        TextView tv = new TextView(this);
        tv.setText(label);
        if (limbuTypeface != null) tv.setTypeface(limbuTypeface, Typeface.BOLD);
        tv.setTextColor(Color.parseColor(fgHex));
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12.5f);
        tv.setGravity(Gravity.CENTER);
        tv.setBackground(makeKeyDrawable(bgHex, "#3B4968"));
        tv.setClickable(true);
        tv.setFocusable(false);
        return tv;
    }

    private TextView makePillButton(String label, String bgHex, String fgHex, boolean bold, String strokeHex, float spSize) {
        TextView tv = new TextView(this);
        tv.setText(label);
        if (limbuTypeface != null) tv.setTypeface(limbuTypeface, bold ? Typeface.BOLD : Typeface.NORMAL);
        tv.setTextColor(Color.parseColor(fgHex));
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, spSize);
        tv.setGravity(Gravity.CENTER);
        tv.setPadding(dp(10), dp(2), dp(10), dp(2));
        tv.setBackground(makeKeyDrawable(bgHex, strokeHex));
        tv.setClickable(true);
        tv.setFocusable(false);
        return tv;
    }

    private TextView createRepeatBackspaceButton() {
        TextView delBtn = makeActionKey("⌫", "#1E293B", "#FDA4AF");
        delBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        delBtn.setOnTouchListener((v, event) -> {
            int action = event.getActionMasked();
            if (action == MotionEvent.ACTION_DOWN) {
                hapticTap(v);
                performBackspace();
                repeatHandler.removeCallbacks(repeatDeleteRunnable);
                repeatHandler.postDelayed(repeatDeleteRunnable, 340);
            } else if (action == MotionEvent.ACTION_UP || action == MotionEvent.ACTION_CANCEL) {
                repeatHandler.removeCallbacks(repeatDeleteRunnable);
            }
            return true;
        });
        return delBtn;
    }

    private StateListDrawable makeKeyDrawable(String normalHex, String strokeHex) {
        GradientDrawable pressed = new GradientDrawable();
        pressed.setColor(Color.parseColor("#4F46E5"));
        pressed.setCornerRadius(dp(8));
        pressed.setStroke(dp(1), Color.parseColor("#A5B4FC"));

        GradientDrawable normal = new GradientDrawable();
        normal.setColor(Color.parseColor(normalHex));
        normal.setCornerRadius(dp(8));
        normal.setStroke(dp(1), Color.parseColor(strokeHex));

        StateListDrawable sld = new StateListDrawable();
        sld.addState(new int[]{android.R.attr.state_pressed}, pressed);
        sld.addState(new int[]{}, normal);
        return sld;
    }

    private void hapticTap(View v) {
        try {
            v.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP,
                    HapticFeedbackConstants.FLAG_IGNORE_GLOBAL_SETTING);
        } catch (Exception ignored) {}
    }

    private int dp(float val) {
        return Math.round(TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, val, getResources().getDisplayMetrics()));
    }
}

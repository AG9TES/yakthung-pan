package com.yakthung.pan;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.StateListDrawable;
import android.inputmethodservice.InputMethodService;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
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
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * System-wide Android Keyboard (InputMethodService) for Sirijonga Limbu & Yakthung Phonetic typing.
 * Renders cleanly using bundled NotoSansLimbu-Regular.ttf across WhatsApp, Messages, Browsers, etc.
 */
public class YakthungKeyboardService extends InputMethodService {

    private static final int MODE_LIMBU = 0;
    private static final int MODE_NUMBERS = 1;
    private static final int MODE_ENGLISH = 2;

    private int currentMode = MODE_LIMBU;
    private boolean showFinalsInStrip = false;
    private boolean shiftActive = false;
    private boolean phoneticAutoLimbu = true;

    private Typeface limbuTypeface;
    private LinearLayout rootLayout;
    private LinearLayout topStripContainer;
    private LinearLayout keyRowsContainer;
    private TextView phoneticSuggestionView;

    private final StringBuilder composingRoman = new StringBuilder();
    private final Handler repeatHandler = new Handler(Looper.getMainLooper());
    private final Runnable repeatDeleteRunnable = new Runnable() {
        @Override
        public void run() {
            performBackspace();
            repeatHandler.postDelayed(this, 65);
        }
    };

    private static final String[][] MATRA_KEYS = {
        {"\u1920", "aa"}, {"\u1921", "i"}, {"\u1922", "u"},
        {"\u1923", "e"}, {"\u1924", "ai"}, {"\u1925", "o"},
        {"\u1926", "au"}, {"\u1927", "ae"}, {"\u1928", "oo"}
    };

    private static final String[][] FINAL_KEYS = {
        {"\u1930", "-k"}, {"\u1931", "-ng"}, {"\u1933", "-t"},
        {"\u1934", "-n"}, {"\u1935", "-p"}, {"\u1936", "-m"},
        {"\u1937", "-r"}, {"\u1938", "-l"}, {"\u1939", "ʔ"},
        {"\u193A", ":"}, {"\u193B", "hal"}
    };

    private static final String[][][] LIMBU_CONSONANT_ROWS = {
        {
            {"\u1901", "ka"}, {"\u1902", "kha"}, {"\u1903", "ga"}, {"\u1904", "gha"}, {"\u1905", "nga"},
            {"\u1906", "cha"}, {"\u1907", "chha"}, {"\u1908", "ja"}, {"\u1909", "jha"}, {"\u190A", "nya"}
        },
        {
            {"\u190B", "ta"}, {"\u190C", "tha"}, {"\u190D", "da"}, {"\u190E", "dha"}, {"\u190F", "na"},
            {"\u1910", "pa"}, {"\u1911", "pha"}, {"\u1912", "ba"}, {"\u1913", "bha"}, {"\u1914", "ma"}
        },
        {
            {"\u1915", "ya"}, {"\u1916", "ra"}, {"\u1917", "la"}, {"\u1918", "wa"}, {"\u1919", "sha"},
            {"\u191A", "ssa"}, {"\u191B", "sa"}, {"\u191C", "ha"}, {"\u1900", "a"}
        }
    };

    private static final String[][][] LIMBU_NUMBER_ROWS = {
        {
            {"\u1946", "0"}, {"\u1947", "1"}, {"\u1948", "2"}, {"\u1949", "3"}, {"\u194A", "4"},
            {"\u194B", "5"}, {"\u194C", "6"}, {"\u194D", "7"}, {"\u194E", "8"}, {"\u194F", "9"}
        },
        {
            {"\u1900", "a"}, {"\u1900\u1920", "aa"}, {"\u1900\u1921", "i"}, {"\u1900\u1922", "u"},
            {"\u1900\u1923", "e"}, {"\u1900\u1924", "ai"}, {"\u1900\u1925", "o"}, {"\u1900\u1926", "au"},
            {"\u1900\u1927", "ae"}
        },
        {
            {"\u1929", "-ya"}, {"\u192A", "-ra"}, {"\u192B", "-wa"}, {"\u1944", "!"},
            {"\u1945", "?"}, {"\u0964", "|"}, {",", ","}, {".", "."}, {"-", "-"}
        }
    };

    private static final String[][] QWERTY_ROWS = {
        {"q", "w", "e", "r", "t", "y", "u", "i", "o", "p"},
        {"a", "s", "d", "f", "g", "h", "j", "k", "l"},
        {"z", "x", "c", "v", "b", "n", "m"}
    };

    private static final Map<String, String> QUICK_PHONETIC_WORDS = new HashMap<String, String>();
    private static final Map<String, String> ONSET_MAP = new HashMap<String, String>();
    private static final Map<String, String> VOWEL_SIGN_MAP = new HashMap<String, String>();
    private static final Map<String, String> FINAL_CODA_MAP = new HashMap<String, String>();

    static {
        QUICK_PHONETIC_WORDS.put("sewaro", "\u191B\u1923\u1918\u1920\u1916\u1925");
        QUICK_PHONETIC_WORDS.put("wa", "\u1918\u1920");
        QUICK_PHONETIC_WORDS.put("water", "\u1918\u1920");
        QUICK_PHONETIC_WORDS.put("nogen", "\u190F\u1925\u1903\u1923\u1934");
        QUICK_PHONETIC_WORDS.put("nam", "\u190F\u1920\u1936");
        QUICK_PHONETIC_WORDS.put("kam", "\u1901\u1920\u1936");
        QUICK_PHONETIC_WORDS.put("kham", "\u1902\u1920\u1936");
        QUICK_PHONETIC_WORDS.put("him", "\u191C\u1921\u1936");
        QUICK_PHONETIC_WORDS.put("phedap", "\u1911\u1923\u190D\u1920\u1935");
        QUICK_PHONETIC_WORDS.put("yakthung", "\u1915\u1930\u190C\u1922\u1931");
        QUICK_PHONETIC_WORDS.put("pan", "\u1910\u1920\u1934");
        QUICK_PHONETIC_WORDS.put("kathmandu", "\u1901\u1920\u190C\u193B\u1914\u1920\u1934\u190D\u1922");

        ONSET_MAP.put("k", "\u1901"); ONSET_MAP.put("kh", "\u1902"); ONSET_MAP.put("g", "\u1903");
        ONSET_MAP.put("gh", "\u1904"); ONSET_MAP.put("ng", "\u1905"); ONSET_MAP.put("c", "\u1906");
        ONSET_MAP.put("ch", "\u1906"); ONSET_MAP.put("chh", "\u1907"); ONSET_MAP.put("j", "\u1908");
        ONSET_MAP.put("jh", "\u1909"); ONSET_MAP.put("ny", "\u190A"); ONSET_MAP.put("t", "\u190B");
        ONSET_MAP.put("th", "\u190C"); ONSET_MAP.put("d", "\u190D"); ONSET_MAP.put("dh", "\u190E");
        ONSET_MAP.put("n", "\u190F"); ONSET_MAP.put("p", "\u1910"); ONSET_MAP.put("ph", "\u1911");
        ONSET_MAP.put("f", "\u1911"); ONSET_MAP.put("b", "\u1912"); ONSET_MAP.put("bh", "\u1913");
        ONSET_MAP.put("m", "\u1914"); ONSET_MAP.put("y", "\u1915"); ONSET_MAP.put("r", "\u1916");
        ONSET_MAP.put("l", "\u1917"); ONSET_MAP.put("w", "\u1918"); ONSET_MAP.put("v", "\u1918");
        ONSET_MAP.put("sh", "\u1919"); ONSET_MAP.put("s", "\u191B"); ONSET_MAP.put("h", "\u191C");

        VOWEL_SIGN_MAP.put("a", ""); VOWEL_SIGN_MAP.put("aa", "\u1920");
        VOWEL_SIGN_MAP.put("i", "\u1921"); VOWEL_SIGN_MAP.put("ee", "\u1921");
        VOWEL_SIGN_MAP.put("u", "\u1922"); VOWEL_SIGN_MAP.put("oo", "\u1922");
        VOWEL_SIGN_MAP.put("e", "\u1923"); VOWEL_SIGN_MAP.put("ai", "\u1924");
        VOWEL_SIGN_MAP.put("o", "\u1925"); VOWEL_SIGN_MAP.put("au", "\u1926");
        VOWEL_SIGN_MAP.put("ae", "\u1927");

        FINAL_CODA_MAP.put("k", "\u1930"); FINAL_CODA_MAP.put("ng", "\u1931");
        FINAL_CODA_MAP.put("t", "\u1933"); FINAL_CODA_MAP.put("n", "\u1934");
        FINAL_CODA_MAP.put("p", "\u1935"); FINAL_CODA_MAP.put("m", "\u1936");
        FINAL_CODA_MAP.put("r", "\u1937"); FINAL_CODA_MAP.put("l", "\u1938");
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
    public View onCreateInputView() {
        rootLayout = new LinearLayout(this);
        rootLayout.setOrientation(LinearLayout.VERTICAL);
        rootLayout.setBackgroundColor(Color.parseColor("#0A1020"));
        int padH = dp(5);
        int padV = dp(6);
        rootLayout.setPadding(padH, padV, padH, dp(10));

        topStripContainer = new LinearLayout(this);
        topStripContainer.setOrientation(LinearLayout.HORIZONTAL);
        topStripContainer.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams stripLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(42));
        stripLp.bottomMargin = dp(5);
        rootLayout.addView(topStripContainer, stripLp);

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
        composingRoman.setLength(0);
        if (rootLayout != null) {
            rebuildKeyboardUi();
        }
    }

    @Override
    public void onFinishInput() {
        super.onFinishInput();
        composingRoman.setLength(0);
        repeatHandler.removeCallbacks(repeatDeleteRunnable);
    }

    private void rebuildKeyboardUi() {
        if (topStripContainer == null || keyRowsContainer == null) return;
        topStripContainer.removeAllViews();
        keyRowsContainer.removeAllViews();

        buildTopStrip();

        if (currentMode == MODE_ENGLISH) {
            buildEnglishRows();
        } else {
            String[][][] rows = (currentMode == MODE_NUMBERS) ? LIMBU_NUMBER_ROWS : LIMBU_CONSONANT_ROWS;
            buildSirijongaRows(rows);
        }

        buildBottomActionRow();
    }

    private void buildTopStrip() {
        if (currentMode == MODE_ENGLISH) {
            LinearLayout bar = new LinearLayout(this);
            bar.setOrientation(LinearLayout.HORIZONTAL);
            bar.setGravity(Gravity.CENTER_VERTICAL);

            TextView modePill = makePillButton(
                    phoneticAutoLimbu ? "Aa → ᤁ ON" : "English Only",
                    phoneticAutoLimbu ? "#10B981" : "#334155",
                    "#FFFFFF",
                    true);
            modePill.setOnClickListener(v -> {
                hapticTap(v);
                commitComposingAsIs();
                phoneticAutoLimbu = !phoneticAutoLimbu;
                rebuildKeyboardUi();
            });
            LinearLayout.LayoutParams modeLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, dp(34));
            modeLp.rightMargin = dp(6);
            bar.addView(modePill, modeLp);

            phoneticSuggestionView = makePillButton("ᤛᤣᤘᤠᤖᤥ • Sewaro", "#1E293B", "#FBBF24", false);
            phoneticSuggestionView.setOnClickListener(v -> {
                hapticTap(v);
                commitPhoneticLimbu();
            });
            LinearLayout.LayoutParams sugLp = new LinearLayout.LayoutParams(
                    0, dp(34), 1f);
            bar.addView(phoneticSuggestionView, sugLp);

            topStripContainer.addView(bar, new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, dp(36)));
            refreshPhoneticSuggestion();
            return;
        }

        TextView switchStripBtn = makePillButton(
                showFinalsInStrip ? "Finals ⇄" : "Matras ⇄",
                "#312E81",
                "#C7D2FE",
                false);
        switchStripBtn.setOnClickListener(v -> {
            hapticTap(v);
            showFinalsInStrip = !showFinalsInStrip;
            rebuildKeyboardUi();
        });
        LinearLayout.LayoutParams swLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT, dp(36));
        swLp.rightMargin = dp(5);
        topStripContainer.addView(switchStripBtn, swLp);

        HorizontalScrollView hsv = new HorizontalScrollView(this);
        hsv.setHorizontalScrollBarEnabled(false);
        LinearLayout inner = new LinearLayout(this);
        inner.setOrientation(LinearLayout.HORIZONTAL);
        inner.setGravity(Gravity.CENTER_VERTICAL);

        String[][] stripItems = showFinalsInStrip ? FINAL_KEYS : MATRA_KEYS;
        for (final String[] pair : stripItems) {
            View chip = createDualKey(pair[0], pair[1], "#172036", "#FBBF24", "#94A3B8", dp(40), dp(36));
            chip.setOnClickListener(v -> {
                hapticTap(v);
                commitTextDirect(pair[0]);
            });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(40), dp(36));
            lp.rightMargin = dp(4);
            inner.addView(chip, lp);
        }

        TextView sewaroQuick = makePillButton("\u191B\u1923\u1918\u1920\u1916\u1925", "#1F2937", "#34D399", false);
        sewaroQuick.setOnClickListener(v -> {
            hapticTap(v);
            commitTextDirect("\u191B\u1923\u1918\u1920\u1916\u1925 ");
        });
        LinearLayout.LayoutParams qLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT, dp(36));
        qLp.leftMargin = dp(2);
        inner.addView(sewaroQuick, qLp);

        hsv.addView(inner);
        topStripContainer.addView(hsv, new LinearLayout.LayoutParams(
                0, LinearLayout.LayoutParams.MATCH_PARENT, 1f));
    }

    private void buildSirijongaRows(String[][][] rows) {
        for (int r = 0; r < rows.length; r++) {
            LinearLayout rowLayout = new LinearLayout(this);
            rowLayout.setOrientation(LinearLayout.HORIZONTAL);
            rowLayout.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, dp(48));
            rowLp.bottomMargin = dp(5);

            String[][] rowKeys = rows[r];
            for (final String[] pair : rowKeys) {
                View keyBtn = createDualKey(pair[0], pair[1], "#1B243B", "#F8FAFC", "#7DD3FC", 0, dp(48));
                keyBtn.setOnClickListener(v -> {
                    hapticTap(v);
                    commitTextDirect(pair[0]);
                });
                LinearLayout.LayoutParams klp = new LinearLayout.LayoutParams(0, dp(48), 1f);
                klp.leftMargin = dp(2);
                klp.rightMargin = dp(2);
                rowLayout.addView(keyBtn, klp);
            }
            keyRowsContainer.addView(rowLayout, rowLp);
        }
    }

    private void buildEnglishRows() {
        for (int r = 0; r < QWERTY_ROWS.length; r++) {
            LinearLayout rowLayout = new LinearLayout(this);
            rowLayout.setOrientation(LinearLayout.HORIZONTAL);
            rowLayout.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, dp(48));
            rowLp.bottomMargin = dp(5);

            if (r == 2) {
                TextView shiftBtn = makeActionKey(shiftActive ? "⬆ CAPS" : "⇧", shiftActive ? "#F59E0B" : "#1E293B", shiftActive ? "#0F172A" : "#E2E8F0");
                shiftBtn.setOnClickListener(v -> {
                    hapticTap(v);
                    shiftActive = !shiftActive;
                    rebuildKeyboardUi();
                });
                LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(0, dp(48), 1.4f);
                slp.leftMargin = dp(2);
                slp.rightMargin = dp(2);
                rowLayout.addView(shiftBtn, slp);
            }

            String[] row = QWERTY_ROWS[r];
            for (final String ch : row) {
                final String disp = shiftActive ? ch.toUpperCase(Locale.US) : ch;
                TextView key = makeActionKey(disp, "#1B243B", "#F8FAFC");
                key.setTextSize(TypedValue.COMPLEX_UNIT_SP, 17);
                key.setOnClickListener(v -> {
                    hapticTap(v);
                    handleRomanKey(disp);
                });
                LinearLayout.LayoutParams klp = new LinearLayout.LayoutParams(0, dp(48), 1f);
                klp.leftMargin = dp(2);
                klp.rightMargin = dp(2);
                rowLayout.addView(key, klp);
            }

            if (r == 2) {
                TextView delBtn = createRepeatBackspaceButton();
                LinearLayout.LayoutParams dlp = new LinearLayout.LayoutParams(0, dp(48), 1.4f);
                dlp.leftMargin = dp(2);
                dlp.rightMargin = dp(2);
                rowLayout.addView(delBtn, dlp);
            }

            keyRowsContainer.addView(rowLayout, rowLp);
        }
    }

    private void buildBottomActionRow() {
        LinearLayout bottomRow = new LinearLayout(this);
        bottomRow.setOrientation(LinearLayout.HORIZONTAL);
        bottomRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(46));

        TextView layerBtn = makeActionKey(
                currentMode == MODE_NUMBERS ? "ᤁᤂᤃ" : "123/ᤀ",
                "#1E293B", "#FBBF24");
        layerBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitPhoneticLimbuIfComposing();
            currentMode = (currentMode == MODE_NUMBERS) ? MODE_LIMBU : MODE_NUMBERS;
            rebuildKeyboardUi();
        });
        addWeightedKey(bottomRow, layerBtn, 1.35f);

        TextView globeBtn = makeActionKey("🌐", "#1E293B", "#E2E8F0");
        globeBtn.setOnClickListener(v -> {
            hapticTap(v);
            switchSystemKeyboard();
        });
        addWeightedKey(bottomRow, globeBtn, 1.0f);

        TextView langToggleBtn = makeActionKey(
                currentMode == MODE_ENGLISH ? "ᤁ" : "ABC",
                currentMode == MODE_ENGLISH ? "#312E81" : "#1E293B",
                "#7DD3FC");
        langToggleBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitPhoneticLimbuIfComposing();
            currentMode = (currentMode == MODE_ENGLISH) ? MODE_LIMBU : MODE_ENGLISH;
            rebuildKeyboardUi();
        });
        addWeightedKey(bottomRow, langToggleBtn, 1.2f);

        TextView spaceBtn = makeActionKey(
                currentMode == MODE_ENGLISH ? "English Space" : "Yakthung Space",
                "#24314E", "#E2E8F0");
        spaceBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        spaceBtn.setOnClickListener(v -> {
            hapticTap(v);
            if (currentMode == MODE_ENGLISH && composingRoman.length() > 0) {
                if (phoneticAutoLimbu) {
                    commitPhoneticLimbu();
                } else {
                    commitComposingAsIs();
                }
            }
            commitTextDirect(" ");
        });
        addWeightedKey(bottomRow, spaceBtn, 3.3f);

        if (currentMode != MODE_ENGLISH) {
            TextView delBtn = createRepeatBackspaceButton();
            addWeightedKey(bottomRow, delBtn, 1.3f);
        }

        TextView enterBtn = makeActionKey("↵", "#4F46E5", "#FFFFFF");
        enterBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        enterBtn.setOnClickListener(v -> {
            hapticTap(v);
            commitPhoneticLimbuIfComposing();
            performEnterAction();
        });
        addWeightedKey(bottomRow, enterBtn, 1.55f);

        keyRowsContainer.addView(bottomRow, rowLp);
    }

    private void addWeightedKey(LinearLayout row, View view, float weight) {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, dp(46), weight);
        lp.leftMargin = dp(2);
        lp.rightMargin = dp(2);
        row.addView(view, lp);
    }

    private View createDualKey(String mainGlyph, String subHint, String bgHex, String fgHex, String hintHex, int widthPx, int heightPx) {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackground(makeKeyDrawable(bgHex, "#334155"));
        box.setClickable(true);
        box.setFocusable(false);

        TextView top = new TextView(this);
        top.setText(mainGlyph);
        if (limbuTypeface != null) top.setTypeface(limbuTypeface, Typeface.BOLD);
        top.setTextColor(Color.parseColor(fgHex));
        top.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        top.setGravity(Gravity.CENTER);
        top.setIncludeFontPadding(false);
        box.addView(top);

        TextView sub = new TextView(this);
        sub.setText(subHint);
        sub.setTextColor(Color.parseColor(hintHex));
        sub.setTextSize(TypedValue.COMPLEX_UNIT_SP, 8.5f);
        sub.setGravity(Gravity.CENTER);
        sub.setIncludeFontPadding(false);
        box.addView(sub);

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

    private TextView makePillButton(String label, String bgHex, String fgHex, boolean bold) {
        TextView tv = new TextView(this);
        tv.setText(label);
        if (limbuTypeface != null) tv.setTypeface(limbuTypeface, bold ? Typeface.BOLD : Typeface.NORMAL);
        tv.setTextColor(Color.parseColor(fgHex));
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        tv.setGravity(Gravity.CENTER);
        tv.setPadding(dp(10), dp(4), dp(10), dp(4));
        tv.setBackground(makeKeyDrawable(bgHex, "#F59E0B"));
        tv.setClickable(true);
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
                repeatHandler.postDelayed(repeatDeleteRunnable, 360);
            } else if (action == MotionEvent.ACTION_UP || action == MotionEvent.ACTION_CANCEL) {
                repeatHandler.removeCallbacks(repeatDeleteRunnable);
            }
            return true;
        });
        return delBtn;
    }

    private StateListDrawable makeKeyDrawable(String normalHex, String strokeHex) {
        GradientDrawable pressed = new GradientDrawable();
        pressed.setColor(Color.parseColor("#B45309"));
        pressed.setCornerRadius(dp(9));
        pressed.setStroke(dp(1), Color.parseColor("#FBBF24"));

        GradientDrawable normal = new GradientDrawable();
        normal.setColor(Color.parseColor(normalHex));
        normal.setCornerRadius(dp(9));
        normal.setStroke(dp(1), Color.parseColor(strokeHex));

        StateListDrawable sld = new StateListDrawable();
        sld.addState(new int[]{android.R.attr.state_pressed}, pressed);
        sld.addState(new int[]{}, normal);
        return sld;
    }

    private void handleRomanKey(String ch) {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        if (phoneticAutoLimbu) {
            composingRoman.append(ch);
            ic.setComposingText(composingRoman.toString(), 1);
            refreshPhoneticSuggestion();
        } else {
            ic.commitText(ch, 1);
        }
    }

    private void refreshPhoneticSuggestion() {
        if (phoneticSuggestionView == null) return;
        String src = composingRoman.toString().trim();
        if (src.isEmpty()) {
            phoneticSuggestionView.setText("ᤛᤣᤘᤠᤖᤥ • Sewaro");
        } else {
            String conv = transliterateRomanWord(src);
            phoneticSuggestionView.setText(conv + " (" + src + ")");
        }
    }

    private void commitPhoneticLimbu() {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        String src = composingRoman.toString().trim();
        if (src.isEmpty()) {
            ic.commitText("\u191B\u1923\u1918\u1920\u1916\u1925", 1);
        } else {
            ic.commitText(transliterateRomanWord(src), 1);
            composingRoman.setLength(0);
            refreshPhoneticSuggestion();
        }
    }

    private void commitPhoneticLimbuIfComposing() {
        if (composingRoman.length() > 0) {
            if (phoneticAutoLimbu) commitPhoneticLimbu();
            else commitComposingAsIs();
        }
    }

    private void commitComposingAsIs() {
        InputConnection ic = getCurrentInputConnection();
        if (ic != null && composingRoman.length() > 0) {
            ic.commitText(composingRoman.toString(), 1);
            composingRoman.setLength(0);
            refreshPhoneticSuggestion();
        }
    }

    private void commitTextDirect(String text) {
        InputConnection ic = getCurrentInputConnection();
        if (ic != null && text != null) {
            ic.commitText(text, 1);
        }
    }

    private void performBackspace() {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        if (composingRoman.length() > 0) {
            composingRoman.deleteCharAt(composingRoman.length() - 1);
            if (composingRoman.length() > 0) {
                ic.setComposingText(composingRoman.toString(), 1);
            } else {
                ic.commitText("", 1);
            }
            refreshPhoneticSuggestion();
            return;
        }
        CharSequence selected = ic.getSelectedText(0);
        if (!TextUtils.isEmpty(selected)) {
            ic.commitText("", 1);
        } else {
            ic.deleteSurroundingText(1, 0);
        }
    }

    private void performEnterAction() {
        InputConnection ic = getCurrentInputConnection();
        if (ic == null) return;
        EditorInfo ei = getCurrentInputEditorInfo();
        int action = (ei != null) ? (ei.imeOptions & EditorInfo.IME_MASK_ACTION) : EditorInfo.IME_ACTION_NONE;
        boolean singleLine = ei != null && (ei.inputType & EditorInfo.TYPE_TEXT_FLAG_MULTI_LINE) == 0;
        if (singleLine && action != EditorInfo.IME_ACTION_NONE && action != EditorInfo.IME_ACTION_UNSPECIFIED) {
            ic.performEditorAction(action);
        } else {
            ic.commitText("\n", 1);
        }
    }

    private void switchSystemKeyboard() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                if (switchToNextInputMethod(false)) return;
            }
            InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
            if (imm != null) imm.showInputMethodPicker();
        } catch (Exception ignored) {
            try {
                InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                if (imm != null) imm.showInputMethodPicker();
            } catch (Exception ignored2) {}
        }
    }

    private String transliterateRomanWord(String raw) {
        if (raw == null || raw.isEmpty()) return "";
        String lower = raw.toLowerCase(Locale.US).replaceAll("[^a-z]", "");
        if (lower.isEmpty()) return raw;
        if (QUICK_PHONETIC_WORDS.containsKey(lower)) {
            return QUICK_PHONETIC_WORDS.get(lower);
        }

        StringBuilder out = new StringBuilder();
        int i = 0;
        int len = lower.length();

        while (i < len) {
            String onset = null;
            int oLen = 0;
            for (int tryLen = Math.min(3, len - i); tryLen >= 1; tryLen--) {
                String sub = lower.substring(i, i + tryLen);
                if (ONSET_MAP.containsKey(sub)) {
                    onset = ONSET_MAP.get(sub);
                    oLen = tryLen;
                    break;
                }
            }

            if (onset != null) {
                i += oLen;
                String vowelSign = null;
                int vLen = 0;
                for (int tryLen = Math.min(2, len - i); tryLen >= 1; tryLen--) {
                    String sub = lower.substring(i, i + tryLen);
                    if (VOWEL_SIGN_MAP.containsKey(sub)) {
                        vowelSign = VOWEL_SIGN_MAP.get(sub);
                        vLen = tryLen;
                        break;
                    }
                }
                if (vowelSign != null) {
                    out.append(onset).append(vowelSign);
                    i += vLen;
                    // Check syllable-closing final consonant
                    if (i < len) {
                        String rem2 = (i + 2 <= len) ? lower.substring(i, i + 2) : "";
                        boolean isNextNg = rem2.equals("ng") && (i + 2 == len || !isRomanVowel(lower.charAt(i + 2)));
                        if (isNextNg) {
                            out.append("\u1931");
                            i += 2;
                        } else {
                            String c1 = lower.substring(i, i + 1);
                            boolean nextIsVowel = (i + 1 < len) && isRomanVowel(lower.charAt(i + 1));
                            if (FINAL_CODA_MAP.containsKey(c1) && !nextIsVowel) {
                                out.append(FINAL_CODA_MAP.get(c1));
                                i += 1;
                            }
                        }
                    }
                } else {
                    String backCh = lower.substring(i - oLen, i);
                    boolean nextIsCons = (i < len) && !isRomanVowel(lower.charAt(i));
                    if (i == len || nextIsCons) {
                        if (FINAL_CODA_MAP.containsKey(backCh)) {
                            out.append(FINAL_CODA_MAP.get(backCh));
                        } else {
                            out.append(onset).append("\u193B");
                        }
                    } else {
                        out.append(onset);
                    }
                }
            } else {
                String vSign = null;
                int vLen = 0;
                for (int tryLen = Math.min(2, len - i); tryLen >= 1; tryLen--) {
                    String sub = lower.substring(i, i + tryLen);
                    if (VOWEL_SIGN_MAP.containsKey(sub)) {
                        vSign = VOWEL_SIGN_MAP.get(sub);
                        vLen = tryLen;
                        break;
                    }
                }
                if (vSign != null) {
                    out.append("\u1900").append(vSign);
                    i += vLen;
                } else {
                    i++;
                }
            }
        }
        return out.toString();
    }

    private boolean isRomanVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    private void hapticTap(View v) {
        try {
            v.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP, HapticFeedbackConstants.FLAG_IGNORE_GLOBAL_SETTING);
        } catch (Exception ignored) {}
    }

    private int dp(int val) {
        return Math.round(val * getResources().getDisplayMetrics().density);
    }
}

/**
 * Yakthung Pan • In-App Sirijonga Keyboard, Phonetic Helper, Handwriting Pad & Android IME Bridge
 * Works 100% offline in Web, PWA, and Android APK.
 */

const YAKTHUNG_KB_MATRAS = [
    { ch: '\u1920', hint: 'aa', name: 'Amma' },
    { ch: '\u1921', hint: 'i', name: 'Iksu' },
    { ch: '\u1922', hint: 'u', name: 'Uksu' },
    { ch: '\u1923', hint: 'e', name: 'Ettu' },
    { ch: '\u1924', hint: 'ai', name: 'Ainu' },
    { ch: '\u1925', hint: 'o', name: 'Tumo' },
    { ch: '\u1926', hint: 'au', name: 'Tumbo' },
    { ch: '\u1927', hint: 'ae', name: 'Pechwa' },
    { ch: '\u1928', hint: 'oo', name: 'Oo' }
];

const YAKTHUNG_KB_FINALS = [
    { ch: '\u1930', hint: '-k', name: 'Chuk-k' },
    { ch: '\u1931', hint: '-ng', name: 'Chuk-ng' },
    { ch: '\u1933', hint: '-t', name: 'Chuk-t' },
    { ch: '\u1934', hint: '-n', name: 'Chuk-n' },
    { ch: '\u1935', hint: '-p', name: 'Chuk-p' },
    { ch: '\u1936', hint: '-m', name: 'Chuk-m' },
    { ch: '\u1937', hint: '-r', name: 'Chuk-r' },
    { ch: '\u1938', hint: '-l', name: 'Chuk-l' },
    { ch: '\u1939', hint: 'ʔ', name: 'Mukphreng' },
    { ch: '\u193A', hint: ':', name: 'Kemphreng' },
    { ch: '\u193B', hint: 'hal', name: 'Sa-i' }
];

const YAKTHUNG_KB_CONSONANT_ROWS = [
    [
        { ch: '\u1920', hint: 'aa' }, { ch: '\u1921', hint: 'i' }, { ch: '\u1922', hint: 'u' },
        { ch: '\u1923', hint: 'e' }, { ch: '\u1924', hint: 'ai' }, { ch: '\u1925', hint: 'o' },
        { ch: '\u1926', hint: 'au' }, { ch: '\u1927', hint: 'ae' }, { ch: '\u193B', hint: 'sa-i' },
        { ch: '\u1928', hint: 'oo' }
    ],
    [
        { ch: '\u1900', hint: 'a' }, { ch: '\u1901', hint: 'ka' }, { ch: '\u1902', hint: 'kha' },
        { ch: '\u1903', hint: 'ga' }, { ch: '\u1904', hint: 'gha' }, { ch: '\u1905', hint: 'nga' },
        { ch: '\u1906', hint: 'cha' }, { ch: '\u1907', hint: 'chha' }, { ch: '\u1908', hint: 'ja' },
        { ch: '\u191C', hint: 'ha' }
    ],
    [
        { ch: '\u190B', hint: 'ta' }, { ch: '\u190C', hint: 'tha' }, { ch: '\u190D', hint: 'da' },
        { ch: '\u190E', hint: 'dha' }, { ch: '\u190F', hint: 'na' }, { ch: '\u1910', hint: 'pa' },
        { ch: '\u1911', hint: 'pha' }, { ch: '\u1912', hint: 'ba' }, { ch: '\u1913', hint: 'bha' },
        { ch: '\u1914', hint: 'ma' }
    ],
    [
        { ch: '\u1915', hint: 'ya' }, { ch: '\u1916', hint: 'ra' }, { ch: '\u1917', hint: 'la' },
        { ch: '\u1918', hint: 'wa' }, { ch: '\u1919', hint: 'sha' }, { ch: '\u191B', hint: 'sa' },
        { ch: '\u1936', hint: '-m' }, { ch: '\u1934', hint: '-n' }
    ],
    [
        { ch: '\u1938', hint: '-l' }, { ch: '\u1939', hint: 'ʔ' }, { ch: '\u1935', hint: '-p' },
        { ch: '\u192B', hint: '-wa' }, { ch: '\u1930', hint: '-k' }, { ch: '\u1931', hint: '-ng' },
        { ch: '\u0965', hint: '||' }, { ch: '\u1945', hint: '?' }
    ]
];

const YAKTHUNG_KB_NUM_VOWEL_ROWS = [
    [
        { ch: '\u1944', hint: '!' }, { ch: '@', hint: '' }, { ch: '#', hint: '' },
        { ch: '_', hint: '' }, { ch: '%', hint: '' }, { ch: '₹', hint: '' },
        { ch: '&', hint: '' }, { ch: '*', hint: '' }, { ch: '(', hint: '' },
        { ch: ')', hint: '' }
    ],
    [
        { ch: '\u1946', hint: '0' }, { ch: '\u1947', hint: '1' }, { ch: '\u1948', hint: '2' },
        { ch: '\u1949', hint: '3' }, { ch: '\u194A', hint: '4' }, { ch: '\u194B', hint: '5' },
        { ch: '\u194C', hint: '6' }, { ch: '\u194D', hint: '7' }, { ch: '\u194E', hint: '8' },
        { ch: '\u194F', hint: '9' }
    ],
    [
        { ch: '\u192A', hint: '-ra' }, { ch: '\u1929', hint: '-ya' }, { ch: '\u1932', hint: 'ṃ' },
        { ch: '\u1933', hint: '-t' }, { ch: '\u1937', hint: '-r' }, { ch: '\u193A', hint: '̈' },
        { ch: ':', hint: '' }, { ch: '~', hint: '' }, { ch: '!', hint: '' },
        { ch: '|', hint: '' }
    ],
    [
        { ch: '^', hint: '' }, { ch: '$', hint: '' }, { ch: '"', hint: '' },
        { ch: "'", hint: '' }, { ch: ',', hint: '' }, { ch: '=', hint: '' },
        { ch: '+', hint: '' }, { ch: '-', hint: '' }
    ],
    [
        { ch: '/', hint: '' }, { ch: '\\', hint: '' }, { ch: '[', hint: '' },
        { ch: ']', hint: '' }, { ch: '{', hint: '' }, { ch: '}', hint: '' },
        { ch: '<', hint: '' }, { ch: '>', hint: '' }
    ]
];

const YAKTHUNG_KB_QUICK_WORDS = [
    { limbu: '\u191B\u1923\u1918\u1920\u1916\u1925', hint: 'Sewaro' },
    { limbu: '\u190F\u1925\u1903\u1923\u1934', hint: 'Nogen' },
    { limbu: '\u1906\u192B\u1920', hint: 'Chwa' },
    { limbu: '\u190F\u1920\u1936', hint: 'Nam' },
    { limbu: '\u1901\u1920\u1936', hint: 'Kam' },
    { limbu: '\u190C\u1923\u1912\u1920', hint: 'Theba' },
    { limbu: '\u1911\u1923\u190D\u1920\u1935', hint: 'Phedap' }
];

const kbState = {
    isDrawerOpen: false,
    isPracticeModalOpen: false,
    mode: 'script',          // 'script' | 'phonetic' | 'draw'
    scriptLayer: 'letters',  // 'letters' | 'numbers'
    topStrip: 'matras',      // 'matras' | 'finals'
    targetInputId: 'aiChatInput',
    phoneticDraft: '',
    practiceText: '\u191B\u1923\u1918\u1920\u1916\u1925',
    strokes: [],
    currentStroke: null,
    isDrawing: false,
    padMatches: []
};

let kbAtlasCache = null;

function kbEscapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getActiveKeyboardInput() {
    if (kbState.isPracticeModalOpen) {
        const padEl = document.getElementById('kbPracticeTextarea');
        if (padEl) return padEl;
    }
    if (kbState.targetInputId) {
        const targetEl = document.getElementById(kbState.targetInputId);
        if (targetEl) return targetEl;
    }
    return document.getElementById('aiChatInput') || document.getElementById('aiTranslateInput');
}

function setKeyboardTarget(inputId) {
    if (inputId && document.getElementById(inputId)) {
        kbState.targetInputId = inputId;
    }
}

function openYakthungKeyboardForInput(inputId) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    setKeyboardTarget(inputId);
    kbState.isDrawerOpen = true;
    renderYakthungKeyboardRoot();
}

function toggleYakthungKeyboardDrawer(inputId) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (inputId && inputId !== kbState.targetInputId && !kbState.isDrawerOpen) {
        setKeyboardTarget(inputId);
    } else if (inputId) {
        setKeyboardTarget(inputId);
    }
    kbState.isDrawerOpen = !kbState.isDrawerOpen;
    renderYakthungKeyboardRoot();
}

function closeYakthungKeyboardDrawer() {
    kbState.isDrawerOpen = false;
    renderYakthungKeyboardRoot();
}

function openYakthungKeyboardPractice() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    kbState.isPracticeModalOpen = true;
    kbState.isDrawerOpen = false;
    kbState.targetInputId = 'kbPracticeTextarea';
    renderYakthungKeyboardRoot();
}

function closeYakthungKeyboardPractice() {
    kbState.isPracticeModalOpen = false;
    kbState.targetInputId = (typeof aiState !== 'undefined' && aiState.mode === 'translate') ? 'aiTranslateInput' : 'aiChatInput';
    renderYakthungKeyboardRoot();
}

function setKeyboardMode(mode) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    kbState.mode = mode;
    renderYakthungKeyboardRoot();
}

function toggleKeyboardLayer() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    kbState.scriptLayer = (kbState.scriptLayer === 'letters') ? 'numbers' : 'letters';
    renderYakthungKeyboardRoot();
}

function setKeyboardTopStrip(strip) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    kbState.topStrip = strip;
    renderYakthungKeyboardRoot();
}

function insertTextAtCursor(textToInsert) {
    if (!textToInsert) return;
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const el = getActiveKeyboardInput();
    if (!el) return;

    const start = (typeof el.selectionStart === 'number') ? el.selectionStart : el.value.length;
    const end = (typeof el.selectionEnd === 'number') ? el.selectionEnd : el.value.length;
    const before = el.value.slice(0, start);
    const after = el.value.slice(end);
    el.value = before + textToInsert + after;
    const newPos = start + textToInsert.length;
    try {
        el.focus();
        el.setSelectionRange(newPos, newPos);
    } catch (e) {}

    if (el.id === 'kbPracticeTextarea') kbState.practiceText = el.value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    updateKeyboardPreviewBar();
}

function backspaceAtCursor() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const el = getActiveKeyboardInput();
    if (!el || !el.value) return;

    const start = (typeof el.selectionStart === 'number') ? el.selectionStart : el.value.length;
    const end = (typeof el.selectionEnd === 'number') ? el.selectionEnd : el.value.length;

    if (end > start) {
        el.value = el.value.slice(0, start) + el.value.slice(end);
        try { el.setSelectionRange(start, start); } catch (e) {}
    } else if (start > 0) {
        const chars = Array.from(el.value.slice(0, start));
        chars.pop();
        const newBefore = chars.join('');
        el.value = newBefore + el.value.slice(end);
        const pos = newBefore.length;
        try { el.setSelectionRange(pos, pos); } catch (e) {}
    }

    if (el.id === 'kbPracticeTextarea') kbState.practiceText = el.value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    updateKeyboardPreviewBar();
}

function triggerKeyboardEnterAction() {
    if (typeof triggerHaptic === 'function') triggerHaptic('medium');
    const el = getActiveKeyboardInput();
    if (!el) return;
    if (el.id === 'aiChatInput' && typeof sendAiChatMessage === 'function') {
        if (el.value.trim()) sendAiChatMessage();
    } else if (el.id === 'kbPracticeTextarea' || el.id === 'aiTranslateInput') {
        insertTextAtCursor('\n');
    }
}

function convertPhoneticDraftToLimbu(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    if (typeof translateYakthungOffline === 'function') {
        const res = translateYakthungOffline(trimmed, 'en-to-lim');
        if (res && res.limbu) return res.limbu;
    }
    if (typeof transliterateRomanToLimbu === 'function') {
        return transliterateRomanToLimbu(trimmed);
    }
    return trimmed;
}

function handlePhoneticInputChange(val) {
    kbState.phoneticDraft = String(val || '');
    const previewEl = document.getElementById('kbPhoneticPreviewLimbu');
    if (!previewEl) return;
    const converted = convertPhoneticDraftToLimbu(kbState.phoneticDraft);
    previewEl.textContent = converted || 'ᤛᤣᤘᤠᤖᤥ';
}

function commitPhoneticDraft() {
    const draft = kbState.phoneticDraft.trim();
    if (!draft) return;
    const converted = convertPhoneticDraftToLimbu(draft);
    insertTextAtCursor(converted + ' ');
    kbState.phoneticDraft = '';
    const inp = document.getElementById('kbPhoneticInput');
    if (inp) inp.value = '';
    handlePhoneticInputChange('');
}

function updateKeyboardPreviewBar() {
    const el = getActiveKeyboardInput();
    const preview = document.getElementById('kbActiveLatinPreview');
    const drawerLive = document.getElementById('kbDrawerLiveText');
    const rawVal = el ? (el.value || '') : '';
    const trimmed = rawVal.trim();

    if (drawerLive) {
        drawerLive.textContent = trimmed ? rawVal.slice(-34) : 'Tap keys or draw to type Sirijonga...';
        drawerLive.classList.toggle('text-amber-300', Boolean(trimmed));
        drawerLive.classList.toggle('text-slate-400', !trimmed);
    }

    if (!el || !preview) return;
    if (!trimmed) {
        preview.textContent = 'Ready to type Sirijonga';
        return;
    }
    if (typeof transliterateLimbuToRoman === 'function') {
        const rom = transliterateLimbuToRoman(trimmed.slice(-28));
        preview.textContent = rom ? `Sound: ${rom}` : trimmed.slice(-24);
    } else {
        preview.textContent = trimmed.slice(-24);
    }
}

// =========================================================
// HANDWRITING RECOGNIZER FOR YAKTHUNG WRITING PAD
// =========================================================
function buildHandwritingAtlas() {
    if (kbAtlasCache) return kbAtlasCache;
    const gridSize = 28;
    const renderCanvas = document.createElement('canvas');
    renderCanvas.width = 96;
    renderCanvas.height = 96;
    const rCtx = renderCanvas.getContext('2d', { willReadFrequently: true });

    const candidates = [];
    if (typeof SIRIJONGA_25 !== 'undefined' && Array.isArray(SIRIJONGA_25)) {
        SIRIJONGA_25.forEach(item => candidates.push({ ch: item.char, label: item.latin }));
    } else {
        YAKTHUNG_KB_CONSONANT_ROWS.flat().forEach(item => candidates.push({ ch: item.ch, label: item.hint }));
    }
    YAKTHUNG_KB_NUM_VOWEL_ROWS[0].forEach(item => candidates.push({ ch: item.ch, label: item.hint }));

    const seen = new Set();
    const atlas = [];

    for (const item of candidates) {
        if (!item.ch || seen.has(item.ch)) continue;
        seen.add(item.ch);

        rCtx.clearRect(0, 0, 96, 96);
        rCtx.fillStyle = '#ffffff';
        rCtx.textAlign = 'center';
        rCtx.textBaseline = 'middle';
        rCtx.font = 'bold 64px "Noto Sans Limbu Local", "Noto Sans Limbu", sans-serif';
        rCtx.fillText(item.ch, 48, 50);

        const feat = extractNormalizedGrid(rCtx, 96, 96, gridSize);
        if (feat) {
            atlas.push({ ch: item.ch, label: item.label, grid: feat.grid, aspect: feat.aspect });
        }
    }

    kbAtlasCache = atlas;
    return atlas;
}

function extractNormalizedGrid(srcCtx, w, h, gridSize = 28) {
    const imgData = srcCtx.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const alpha = imgData[(y * w + x) * 4 + 3];
            if (alpha > 45) {
                if (x < minX) minX = x;
                if (y < minY) minY = y;
                if (x > maxX) maxX = x;
                if (y > maxY) maxY = y;
            }
        }
    }
    if (maxX < minX || maxY < minY) return null;

    const bw = Math.max(4, maxX - minX + 1);
    const bh = Math.max(4, maxY - minY + 1);

    const normCanvas = document.createElement('canvas');
    normCanvas.width = gridSize;
    normCanvas.height = gridSize;
    const nCtx = normCanvas.getContext('2d', { willReadFrequently: true });
    nCtx.clearRect(0, 0, gridSize, gridSize);

    const pad = 2;
    const targetBox = gridSize - pad * 2;
    const scale = Math.min(targetBox / bw, targetBox / bh);
    const dw = bw * scale;
    const dh = bh * scale;
    const dx = (gridSize - dw) / 2;
    const dy = (gridSize - dh) / 2;

    nCtx.drawImage(srcCtx.canvas, minX, minY, bw, bh, dx, dy, dw, dh);
    const nd = nCtx.getImageData(0, 0, gridSize, gridSize).data;
    const grid = new Float32Array(gridSize * gridSize);
    let normSq = 0;

    // Slight 3x3 blur tolerance so thin vs thick finger strokes overlap nicely
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            let sum = 0;
            for (let ky = -1; ky <= 1; ky++) {
                for (let kx = -1; kx <= 1; kx++) {
                    const nx = x + kx;
                    const ny = y + ky;
                    if (nx >= 0 && nx < gridSize && ny >= 0 && ny < gridSize) {
                        const a = nd[(ny * gridSize + nx) * 4 + 3] / 255;
                        sum += (kx === 0 && ky === 0) ? a * 1.4 : a * 0.45;
                    }
                }
            }
            const v = Math.min(1, sum);
            grid[y * gridSize + x] = v;
            normSq += v * v;
        }
    }

    const invMag = normSq > 0 ? 1 / Math.sqrt(normSq) : 1;
    for (let i = 0; i < grid.length; i++) grid[i] *= invMag;

    return { grid, aspect: bw / bh };
}

function recognizeWritingPadCanvas() {
    const padCanvas = document.getElementById('yakthungWritingPadCanvas');
    if (!padCanvas || !kbState.strokes.length) {
        kbState.padMatches = [];
        renderWritingPadCandidates();
        return;
    }

    // Draw clean ink-only offscreen layer (without dashed guidelines)
    const inkCanvas = document.createElement('canvas');
    inkCanvas.width = padCanvas.width;
    inkCanvas.height = padCanvas.height;
    const iCtx = inkCanvas.getContext('2d', { willReadFrequently: true });
    iCtx.strokeStyle = '#ffffff';
    iCtx.lineWidth = Math.max(8, padCanvas.width * 0.042);
    iCtx.lineCap = 'round';
    iCtx.lineJoin = 'round';

    for (const stroke of kbState.strokes) {
        if (!stroke || stroke.length < 2) continue;
        iCtx.beginPath();
        iCtx.moveTo(stroke[0].x, stroke[0].y);
        for (let i = 1; i < stroke.length; i++) {
            iCtx.lineTo(stroke[i].x, stroke[i].y);
        }
        iCtx.stroke();
    }

    const feat = extractNormalizedGrid(iCtx, inkCanvas.width, inkCanvas.height, 28);
    if (!feat) {
        kbState.padMatches = [];
        renderWritingPadCandidates();
        return;
    }

    const atlas = buildHandwritingAtlas();
    const scored = [];
    for (const entry of atlas) {
        let dot = 0;
        for (let i = 0; i < feat.grid.length; i++) {
            dot += feat.grid[i] * entry.grid[i];
        }
        const aspectPenalty = Math.abs(Math.log(Math.max(0.25, feat.aspect) / Math.max(0.25, entry.aspect))) * 0.08;
        scored.push({ ch: entry.ch, label: entry.label, score: dot - aspectPenalty });
    }

    scored.sort((a, b) => b.score - a.score);
    kbState.padMatches = scored.slice(0, 5);
    renderWritingPadCandidates();
}

function redrawWritingPadCanvas() {
    const padCanvas = document.getElementById('yakthungWritingPadCanvas');
    if (!padCanvas) return;
    const pCtx = padCanvas.getContext('2d');
    const w = padCanvas.width;
    const h = padCanvas.height;

    pCtx.clearRect(0, 0, w, h);

    // Subtle crosshair guide lines
    pCtx.save();
    pCtx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    pCtx.setLineDash([5, 5]);
    pCtx.lineWidth = 1;
    pCtx.beginPath();
    pCtx.moveTo(w / 2, 10);
    pCtx.lineTo(w / 2, h - 10);
    pCtx.moveTo(14, h / 2);
    pCtx.lineTo(w - 14, h / 2);
    pCtx.stroke();
    pCtx.restore();

    if (!kbState.strokes.length) {
        pCtx.save();
        pCtx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        pCtx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        pCtx.textAlign = 'center';
        pCtx.textBaseline = 'middle';
        pCtx.fillText('Draw any Sirijonga letter here (e.g. ᤁ, ᤀ, ᤘ)', w / 2, h / 2);
        pCtx.restore();
        return;
    }

    pCtx.save();
    pCtx.strokeStyle = '#fbbf24';
    pCtx.lineWidth = Math.max(6, w * 0.032);
    pCtx.lineCap = 'round';
    pCtx.lineJoin = 'round';
    pCtx.shadowColor = 'rgba(251, 191, 36, 0.35)';
    pCtx.shadowBlur = 6;

    for (const stroke of kbState.strokes) {
        if (!stroke || stroke.length === 0) continue;
        pCtx.beginPath();
        pCtx.moveTo(stroke[0].x, stroke[0].y);
        if (stroke.length === 1) {
            pCtx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
        } else {
            for (let i = 1; i < stroke.length; i++) {
                pCtx.lineTo(stroke[i].x, stroke[i].y);
            }
        }
        pCtx.stroke();
    }
    pCtx.restore();
}

function clearWritingPad() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    kbState.strokes = [];
    kbState.currentStroke = null;
    kbState.isDrawing = false;
    kbState.padMatches = [];
    redrawWritingPadCanvas();
    renderWritingPadCandidates();
}

function undoWritingPadStroke() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (kbState.strokes.length > 0) {
        kbState.strokes.pop();
        redrawWritingPadCanvas();
        recognizeWritingPadCanvas();
    }
}

function pickWritingPadMatch(ch) {
    if (!ch) return;
    insertTextAtCursor(ch);
    clearWritingPad();
}

function renderWritingPadCandidates() {
    const bar = document.getElementById('kbPadMatchesBar');
    if (!bar) return;
    if (!kbState.padMatches.length) {
        bar.innerHTML = `<span class="text-[11px] text-slate-400">Draw a letter above to see Sirijonga suggestions</span>`;
        return;
    }
    bar.innerHTML = kbState.padMatches.map((m, idx) => `
        <button type="button" onclick="pickWritingPadMatch('${kbEscapeHtml(m.ch)}')" class="tactile-btn px-3 py-1.5 rounded-xl ${idx === 0 ? 'bg-amber-400 text-slate-950 font-black' : 'bg-white/10 text-white border border-white/15 font-bold'} flex items-center gap-1.5 text-xs shadow cursor-pointer">
            <span class="font-limbu text-lg leading-none">${kbEscapeHtml(m.ch)}</span>
            <span class="text-[10px] opacity-80">${kbEscapeHtml(m.label)}</span>
        </button>
    `).join('');
}

function bindWritingPadEvents() {
    const padCanvas = document.getElementById('yakthungWritingPadCanvas');
    if (!padCanvas || padCanvas.dataset.padBound === '1') return;
    padCanvas.dataset.padBound = '1';

    const getPos = (e) => {
        const rect = padCanvas.getBoundingClientRect();
        const scaleX = padCanvas.width / rect.width;
        const scaleY = padCanvas.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    };

    padCanvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        padCanvas.setPointerCapture(e.pointerId);
        kbState.isDrawing = true;
        kbState.currentStroke = [getPos(e)];
        kbState.strokes.push(kbState.currentStroke);
        redrawWritingPadCanvas();
    });

    padCanvas.addEventListener('pointermove', (e) => {
        if (!kbState.isDrawing || !kbState.currentStroke) return;
        e.preventDefault();
        kbState.currentStroke.push(getPos(e));
        redrawWritingPadCanvas();
    });

    const endStroke = () => {
        if (!kbState.isDrawing) return;
        kbState.isDrawing = false;
        kbState.currentStroke = null;
        recognizeWritingPadCanvas();
    };

    padCanvas.addEventListener('pointerup', endStroke);
    padCanvas.addEventListener('pointercancel', endStroke);
}

// =========================================================
// ANDROID SYSTEM-WIDE IME BRIDGE HELPERS
// =========================================================
function getAndroidKeyboardBridgeStatus() {
    const bridge = (typeof window !== 'undefined') ? window.AndroidNativeKeyboard : null;
    if (!bridge) return { available: false, enabled: false };
    let enabled = false;
    try {
        if (typeof bridge.isKeyboardEnabled === 'function') {
            enabled = Boolean(bridge.isKeyboardEnabled());
        }
    } catch (e) {}
    return { available: true, enabled };
}

function openAndroidKeyboardSettings() {
    if (typeof triggerHaptic === 'function') triggerHaptic('medium');
    const bridge = window.AndroidNativeKeyboard;
    if (bridge && typeof bridge.openKeyboardSettings === 'function') {
        bridge.openKeyboardSettings();
    } else if (typeof showToast === 'function') {
        showToast('Install YakthungPan.apk on Android to enable the system-wide keyboard!', '📱');
    }
}

function showAndroidKeyboardPicker() {
    if (typeof triggerHaptic === 'function') triggerHaptic('medium');
    const bridge = window.AndroidNativeKeyboard;
    if (bridge && typeof bridge.showKeyboardPicker === 'function') {
        bridge.showKeyboardPicker();
    } else if (typeof showToast === 'function') {
        showToast('System keyboard picker is available inside the Android APK.', '📱');
    }
}

function sendPracticeTextToAiTutor() {
    const padEl = document.getElementById('kbPracticeTextarea');
    const txt = (padEl ? padEl.value : kbState.practiceText || '').trim();
    closeYakthungKeyboardPractice();
    if (typeof goToMainPage === 'function') goToMainPage('ai');
    if (txt && typeof aiState !== 'undefined') {
        aiState.mode = 'translate';
        aiState.direction = 'lim-to-en';
        aiState.translateInput = txt;
        if (typeof renderAiWorkspace === 'function') renderAiWorkspace();
        if (typeof runInstantTranslator === 'function') runInstantTranslator();
    }
}

function speakPracticeText() {
    const padEl = document.getElementById('kbPracticeTextarea');
    const txt = (padEl ? padEl.value : kbState.practiceText || '').trim();
    if (!txt) return;
    const roman = (typeof transliterateLimbuToRoman === 'function') ? transliterateLimbuToRoman(txt) : txt;
    if (typeof speakAiPhrase === 'function') speakAiPhrase(roman || txt);
    else if (typeof speakText === 'function') speakText(roman || txt, 'hi-IN', 420);
}

// =========================================================
// RENDER SHARED KEYBOARD PANEL HTML (DRAWER & MODAL)
// =========================================================
function buildYakthungKeyboardInnerHtml(compact = true) {
    const modeTabs = `
        <div class="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-white/10">
            <button type="button" onclick="setKeyboardMode('script')" class="py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${kbState.mode === 'script' ? 'bg-amber-400 text-slate-950 shadow' : 'text-slate-300 hover:bg-white/5'}">
                ᤁ Sirijonga
            </button>
            <button type="button" onclick="setKeyboardMode('phonetic')" class="py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${kbState.mode === 'phonetic' ? 'bg-indigo-500 text-white shadow' : 'text-slate-300 hover:bg-white/5'}">
                Aa → ᤁ
            </button>
            <button type="button" onclick="setKeyboardMode('draw')" class="py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${kbState.mode === 'draw' ? 'bg-emerald-500 text-white shadow' : 'text-slate-300 hover:bg-white/5'}">
                ✍️ Draw Pad
            </button>
        </div>
    `;

    let bodyHtml = '';

    if (kbState.mode === 'draw') {
        bodyHtml = `
            <div class="space-y-2">
                <div class="rounded-2xl bg-[#0b1324] border border-amber-400/30 p-2 relative overflow-hidden">
                    <canvas id="yakthungWritingPadCanvas" width="380" height="${compact ? 150 : 185}" class="w-full ${compact ? 'h-[145px]' : 'h-[180px]'} rounded-xl bg-[#070d1b]"></canvas>
                    <div class="mt-2 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="undoWritingPadStroke()" class="tactile-btn px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-bold text-slate-200 cursor-pointer">↩ Undo</button>
                            <button type="button" onclick="clearWritingPad()" class="tactile-btn px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-[11px] font-bold text-rose-200 cursor-pointer">✕ Clear</button>
                        </div>
                        <button type="button" onclick="backspaceAtCursor()" class="tactile-btn px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-bold text-white cursor-pointer">⌫ Backspace</button>
                    </div>
                </div>
                <div id="kbPadMatchesBar" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1"></div>
            </div>
        `;
    } else if (kbState.mode === 'phonetic') {
        const previewConverted = convertPhoneticDraftToLimbu(kbState.phoneticDraft);
        bodyHtml = `
            <div class="space-y-2.5 p-2.5 rounded-2xl bg-slate-950/60 border border-white/10">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Type English Phonetics → Live Sirijonga</span>
                    <span id="kbPhoneticPreviewLimbu" class="font-limbu text-xl text-amber-300 font-bold">${kbEscapeHtml(previewConverted || 'ᤛᤣᤘᤠᤖᤥ')}</span>
                </div>
                <div class="flex items-center gap-2">
                    <input id="kbPhoneticInput" type="text" value="${kbEscapeHtml(kbState.phoneticDraft)}" oninput="handlePhoneticInputChange(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault(); commitPhoneticDraft();}" placeholder="Type sewaro, wa, phedap, nam..." class="no-swipe-capture flex-1 px-3 py-2 rounded-xl bg-[#0e172a] border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400">
                    <button type="button" onclick="commitPhoneticDraft()" class="tactile-btn px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs cursor-pointer">Insert</button>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    ${YAKTHUNG_KB_QUICK_WORDS.map(w => `
                        <button type="button" onclick="insertTextAtCursor('${kbEscapeHtml(w.limbu)} ')" class="yakthung-kb-key px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-[11px] flex items-center gap-1.5 cursor-pointer">
                            <span class="font-limbu text-amber-300 font-bold text-sm">${kbEscapeHtml(w.limbu)}</span>
                            <span class="text-slate-300 text-[10px]">${kbEscapeHtml(w.hint)}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        const isSymLayer = kbState.scriptLayer === 'numbers';
        const mainRows = isSymLayer ? YAKTHUNG_KB_NUM_VOWEL_ROWS : YAKTHUNG_KB_CONSONANT_ROWS;

        bodyHtml = `
            <div class="space-y-1.5">
                <!-- Quick Words Strip -->
                <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                    ${YAKTHUNG_KB_QUICK_WORDS.map(w => `
                        <button type="button" onclick="insertTextAtCursor('${kbEscapeHtml(w.limbu)} ')" class="yakthung-kb-key shrink-0 px-2.5 py-1 rounded-xl bg-white/8 hover:bg-white/15 flex items-center gap-1 cursor-pointer" style="border:1px solid rgba(148,163,184,0.18);">
                            <span class="font-limbu text-amber-300 text-xs font-bold">${kbEscapeHtml(w.limbu)}</span>
                            <span class="text-[9px] text-slate-400 font-bold">${kbEscapeHtml(w.hint)}</span>
                        </button>
                    `).join('')}
                </div>

                <!-- Authentic 5-Row Sirijonga Key Grid (matches Shift/Symbols screenshots) -->
                <div class="space-y-1">
                    ${mainRows.map((row, rIdx) => {
                        const isLastRow = (rIdx === mainRows.length - 1);
                        if (isLastRow) {
                            const shiftStyle = isSymLayer
                                ? 'background:#4CAF50;border:1px solid #4CAF50;color:#ffffff;'
                                : 'background:#1e293b;border:1px solid rgba(148,163,184,0.22);color:#ffffff;';
                            return `
                                <div class="grid gap-1" style="grid-template-columns: 1.25fr repeat(${row.length}, minmax(0, 1fr)) 1.25fr;">
                                    <button type="button" onclick="toggleKeyboardLayer()" class="yakthung-kb-key py-1.5 rounded-xl text-sm font-black flex items-center justify-center shadow-sm cursor-pointer" style="${shiftStyle}" title="Toggle Sirijonga / Numbers &amp; Symbols">⇧</button>
                                    ${row.map((k, kIdx) => `
                                        <button type="button" onclick="insertKbGridKey(${isSymLayer ? 1 : 0}, ${rIdx}, ${kIdx})" class="yakthung-kb-key py-1.5 px-0.5 rounded-xl bg-[#1b243b] hover:bg-[#233050] flex flex-col items-center justify-center shadow-sm cursor-pointer" style="border:1px solid rgba(148,163,184,0.18);">
                                            <span class="font-limbu text-[15px] sm:text-base leading-tight text-white font-bold">${kbEscapeHtml(k.ch)}</span>
                                            ${k.hint ? `<span class="text-[7px] text-sky-300 font-bold leading-none mt-0.5">${kbEscapeHtml(k.hint)}</span>` : ''}
                                        </button>
                                    `).join('')}
                                    <button type="button" onclick="backspaceAtCursor()" class="yakthung-kb-key py-1.5 rounded-xl bg-slate-800 text-xs font-black text-rose-300 flex items-center justify-center shadow-sm cursor-pointer" style="border:1px solid rgba(148,163,184,0.22);" title="Backspace">⌫</button>
                                </div>
                            `;
                        }
                        return `
                            <div class="grid gap-1" style="grid-template-columns: repeat(${row.length}, minmax(0, 1fr));">
                                ${row.map((k, kIdx) => `
                                    <button type="button" onclick="insertKbGridKey(${isSymLayer ? 1 : 0}, ${rIdx}, ${kIdx})" class="yakthung-kb-key py-1.5 px-0.5 rounded-xl bg-[#1b243b] hover:bg-[#233050] flex flex-col items-center justify-center shadow-sm cursor-pointer" style="border:1px solid rgba(148,163,184,0.18);">
                                        <span class="font-limbu text-[15px] sm:text-base leading-tight text-white font-bold">${kbEscapeHtml(k.ch)}</span>
                                        ${k.hint ? `<span class="text-[7px] text-sky-300 font-bold leading-none mt-0.5">${kbEscapeHtml(k.hint)}</span>` : ''}
                                    </button>
                                `).join('')}
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Bottom Action Row: Layer Toggle / Space / Enter -->
                <div class="grid grid-cols-12 gap-1 pt-0.5">
                    <button type="button" onclick="toggleKeyboardLayer()" class="yakthung-kb-key col-span-3 py-2 rounded-xl bg-slate-800 text-[10px] font-black text-amber-300 cursor-pointer" style="border:1px solid rgba(148,163,184,0.22);">
                        ${isSymLayer ? 'ᤁᤂᤃ' : '123 / ?'}
                    </button>
                    <button type="button" onclick="insertTextAtCursor(' ')" class="yakthung-kb-key col-span-6 py-2 rounded-xl bg-[#1e293b] text-[11px] font-bold text-slate-200 cursor-pointer" style="border:1px solid rgba(148,163,184,0.22);">
                        Yakthung Space
                    </button>
                    <button type="button" onclick="triggerKeyboardEnterAction()" class="yakthung-kb-key col-span-3 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 text-xs font-black text-white shadow cursor-pointer">
                        ↵
                    </button>
                </div>
            </div>
        `;
    }

    const liveMirrorBar = compact ? `
        <div class="rounded-2xl bg-slate-950/85 border border-white/15 px-3 py-2 flex items-center justify-between gap-2">
            <div id="kbDrawerLiveText" class="font-limbu text-base text-slate-400 font-bold truncate flex-1">Tap keys or draw to type Sirijonga...</div>
            ${kbState.targetInputId === 'aiChatInput'
                ? `<button type="button" onclick="triggerKeyboardEnterAction()" class="tactile-btn px-3 py-1 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-[11px] font-black shrink-0 cursor-pointer">Send →</button>`
                : `<button type="button" onclick="closeYakthungKeyboardDrawer()" class="tactile-btn px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 text-[11px] font-black shrink-0 cursor-pointer">Done ✓</button>`
            }
        </div>
    ` : '';

    return `
        <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
                <span id="kbActiveLatinPreview" class="text-[10px] font-bold text-sky-300 truncate">Ready to type Sirijonga</span>
                <div class="flex items-center gap-1.5 shrink-0">
                    ${compact ? `<button type="button" onclick="openYakthungKeyboardPractice()" class="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/15 text-[10px] font-bold text-amber-200 cursor-pointer">📱 Phone KB</button>` : ''}
                    ${compact ? `<button type="button" onclick="closeYakthungKeyboardDrawer()" class="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/15 text-[10px] font-black text-slate-300 cursor-pointer">✕ Hide</button>` : ''}
                </div>
            </div>
            ${liveMirrorBar}
            ${modeTabs}
            ${bodyHtml}
        </div>
    `;
}

function renderYakthungKeyboardRoot() {
    const root = document.getElementById('yakthungKeyboardRoot');
    if (!root) return;

    let html = '';

    // 1. Floating In-App Keyboard Drawer (above Bottom Dock)
    if (kbState.isDrawerOpen && !kbState.isPracticeModalOpen) {
        html += `
            <div class="fixed bottom-20 inset-x-0 z-40 flex justify-center px-2 pointer-events-none">
                <div id="yakthungKeyboardDrawer" class="pointer-events-auto no-swipe-capture w-full max-w-[445px] rounded-3xl bg-[#0c1324]/98 backdrop-blur-xl border border-amber-400/35 p-3 shadow-[0_-12px_40px_rgba(0,0,0,0.75)] animate-card-in">
                    ${buildYakthungKeyboardInnerHtml(true)}
                </div>
            </div>
        `;
    }

    // 2. Standalone Keyboard Practice Studio & System-Wide Android Keyboard Setup Modal
    if (kbState.isPracticeModalOpen) {
        const androidKb = getAndroidKeyboardBridgeStatus();
        const androidCard = androidKb.available
            ? `
                <div class="rounded-2xl bg-emerald-500/12 border border-emerald-400/35 p-3 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                        <div class="text-xs font-black text-emerald-200 flex items-center gap-1.5">
                            <span>📱</span><span>System-Wide Android Keyboard</span>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${androidKb.enabled ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40' : 'bg-amber-400/20 text-amber-200 border border-amber-400/40'}">
                            ${androidKb.enabled ? 'Enabled ✓' : 'Setup Needed'}
                        </span>
                    </div>
                    <p class="text-[11px] text-slate-300 leading-snug">
                        Use the Yakthung Pan Sirijonga Keyboard in WhatsApp, Messages, Notes &amp; every app on your phone.
                    </p>
                    <div class="grid grid-cols-2 gap-2">
                        <button type="button" onclick="openAndroidKeyboardSettings()" class="tactile-btn py-2 px-2.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[11px] cursor-pointer">
                            1. Enable in Settings
                        </button>
                        <button type="button" onclick="showAndroidKeyboardPicker()" class="tactile-btn py-2 px-2.5 rounded-xl bg-indigo-500 text-white font-black text-[11px] cursor-pointer">
                            2. Switch Keyboard
                        </button>
                    </div>
                </div>
            `
            : `
                <div class="rounded-2xl bg-indigo-500/12 border border-indigo-400/30 p-3 space-y-1.5">
                    <div class="text-xs font-black text-indigo-200 flex items-center gap-1.5">
                        <span>📱</span><span>Phone-Wide Android Keyboard Included in APK</span>
                    </div>
                    <p class="text-[11px] text-slate-300 leading-snug">
                        Install <strong>YakthungPan.apk</strong> on Android, then go to <em>Settings → System → Languages &amp; Input → On-screen Keyboard</em> and turn on <strong>Yakthung Pan Sirijonga Keyboard</strong> to type Limbu in WhatsApp &amp; any app!
                    </p>
                </div>
            `;

        html += `
            <div id="yakthungKeyboardModal" class="fixed inset-0 z-50 flex justify-center bg-[#050811]/92 overflow-y-auto p-3">
                <div class="theme-shell w-full max-w-[445px] my-auto rounded-3xl bg-[#10182b] border border-white/15 p-4 shadow-2xl space-y-3 animate-card-in">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2.5">
                            <div class="w-9 h-9 rounded-xl overflow-hidden border border-amber-400/45 bg-[#070b24] shrink-0">
                                <img src="img/new-logo.png" alt="Yakthung Pan" class="w-full h-full object-cover">
                            </div>
                            <div>
                                <h3 class="text-sm font-black text-white leading-none">Yakthung Keyboard &amp; Writing Pad</h3>
                                <p class="text-[10px] text-sky-300 mt-0.5">Type Sirijonga, draw letters, or enable Phone Keyboard</p>
                            </div>
                        </div>
                        <button type="button" onclick="closeYakthungKeyboardPractice()" class="tactile-btn w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black cursor-pointer">✕</button>
                    </div>

                    ${androidCard}

                    <div class="space-y-1.5">
                        <textarea id="kbPracticeTextarea" rows="3" oninput="kbState.practiceText = this.value; updateKeyboardPreviewBar();" placeholder="Tap keys below or draw letters to write Sirijonga Limbu..." class="no-swipe-capture w-full p-3 rounded-2xl bg-slate-950/75 border border-white/15 text-lg text-amber-300 font-limbu placeholder-slate-500 focus:outline-none focus:border-amber-400">${kbEscapeHtml(kbState.practiceText)}</textarea>
                        <div class="flex items-center justify-between gap-1.5">
                            <div class="flex items-center gap-1.5">
                                <button type="button" onclick="speakPracticeText()" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-indigo-500/25 border border-indigo-400/35 text-indigo-200 text-[11px] font-bold cursor-pointer">🔊 Speak</button>
                                <button type="button" onclick="if(typeof copyAiText==='function') copyAiText(document.getElementById('kbPracticeTextarea').value)" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-200 text-[11px] font-bold cursor-pointer">📋 Copy</button>
                                <button type="button" onclick="kbState.practiceText=''; document.getElementById('kbPracticeTextarea').value=''; updateKeyboardPreviewBar();" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-300 text-[11px] font-bold cursor-pointer">🧹 Clear</button>
                            </div>
                            <button type="button" onclick="sendPracticeTextToAiTutor()" class="tactile-btn px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 text-[11px] font-extrabold cursor-pointer">Translate →</button>
                        </div>
                    </div>

                    <div class="pt-1 border-t border-white/10">
                        ${buildYakthungKeyboardInnerHtml(false)}
                    </div>
                </div>
            </div>
        `;
    }

    root.innerHTML = html;

    if (kbState.mode === 'draw' && (kbState.isDrawerOpen || kbState.isPracticeModalOpen)) {
        bindWritingPadEvents();
        redrawWritingPadCanvas();
        renderWritingPadCandidates();
    }
    updateKeyboardPreviewBar();
}

function insertKbGridKey(isSym, rowIdx, colIdx) {
    const rows = isSym ? YAKTHUNG_KB_NUM_VOWEL_ROWS : YAKTHUNG_KB_CONSONANT_ROWS;
    const item = rows[rowIdx] && rows[rowIdx][colIdx];
    if (item && item.ch) insertTextAtCursor(item.ch);
}

function renderDedicatedKeyboardHub() {
    const container = document.getElementById('keyboardHubContainer');
    if (!container) return;

    const androidKb = getAndroidKeyboardBridgeStatus();
    const isEnabled = Boolean(androidKb.enabled);
    const statusPill = androidKb.available
        ? (isEnabled
            ? `<span class="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300" style="border:1px solid rgba(52,211,153,0.4);">Enabled ✓</span>`
            : `<span class="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-amber-400/20 text-amber-200" style="border:1px solid rgba(251,191,36,0.4);">Not Enabled</span>`)
        : `<span class="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-indigo-500/20 text-indigo-200" style="border:1px solid rgba(129,140,248,0.4);">Android APK</span>`;

    const actionButtons = androidKb.available
        ? `
            <div class="grid grid-cols-1 gap-2.5">
                <button type="button" onclick="triggerHaptic('medium'); openAndroidKeyboardSettings();"
                    class="tactile-btn w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-sm shadow-lg flex items-center justify-between cursor-pointer">
                    <span class="flex items-center gap-2.5">
                        <span class="w-6 h-6 rounded-full bg-slate-950/15 flex items-center justify-center text-xs font-black">1</span>
                        <span>${isEnabled ? 'Keyboard Settings (Enabled ✓)' : 'Enable Yakthung Keyboard'}</span>
                    </span>
                    <span class="text-base">→</span>
                </button>
                <button type="button" onclick="triggerHaptic('medium'); showAndroidKeyboardPicker();"
                    class="tactile-btn w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-black text-sm shadow-lg flex items-center justify-between cursor-pointer">
                    <span class="flex items-center gap-2.5">
                        <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-black">2</span>
                        <span>Switch Active Keyboard</span>
                    </span>
                    <span class="text-base">⇄</span>
                </button>
            </div>
        `
        : `
            <div class="rounded-2xl bg-indigo-500/12 p-3.5 space-y-1.5" style="border:1px solid rgba(129,140,248,0.3);">
                <div class="text-xs font-black text-indigo-200">📱 System-Wide Android Keyboard</div>
                <p class="text-[11px] text-slate-300 leading-relaxed">
                    Open Yakthung Pan on Android to enable &amp; switch the 5-mode Sirijonga keyboard system-wide in WhatsApp, Messenger, Notes, and every app.
                </p>
            </div>
        `;

    container.innerHTML = `
        <div class="rounded-3xl bg-gradient-to-r from-[#131c35] via-[#151e38] to-[#111a30] p-4 shadow-lg space-y-3" style="border:1px solid rgba(148,163,184,0.18);">
            <div class="flex items-center justify-between gap-2.5">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-11 h-11 rounded-2xl bg-amber-400/15 flex items-center justify-center text-2xl shrink-0" style="border:1px solid rgba(251,191,36,0.35);">⌨️</div>
                    <div class="min-w-0">
                        <h2 class="text-base font-black text-white leading-tight truncate">Yakthung Keyboard</h2>
                        <p class="text-[11px] text-slate-300 truncate">Enable &amp; switch in 2 taps</p>
                    </div>
                </div>
                ${statusPill}
            </div>

            ${actionButtons}

            <div class="flex flex-wrap gap-1.5 pt-1">
                ${['ᤁ Sirijonga', 'EN→ᤁ', 'ने Nepali', 'EN→ने', 'EN', '🎤 Voice'].map(tag => `
                    <span class="px-2.5 py-1 rounded-full bg-slate-950/60 text-[10px] font-bold text-slate-200 font-limbu" style="border:1px solid rgba(148,163,184,0.18);">${tag}</span>
                `).join('')}
            </div>
        </div>

        <div class="rounded-3xl bg-[#11182c] p-4 shadow-lg space-y-3" style="border:1px solid rgba(148,163,184,0.18);">
            <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-black text-sky-300">✍️ Test Typing Box</span>
                <button type="button" onclick="triggerHaptic('light'); openYakthungKeyboardPractice();"
                    class="tactile-btn px-3 py-1 rounded-full bg-amber-400/15 hover:bg-amber-400/25 text-[10px] font-extrabold text-amber-200 cursor-pointer" style="border:1px solid rgba(251,191,36,0.35);">
                    In-App Pad &amp; Draw →
                </button>
            </div>
            <textarea id="kbHubTestInput" rows="3" placeholder="Tap here to test your active keyboard (e.g. ᤛᤣᤘᤠᤖᤥ)..."
                oninput="kbState.practiceText = this.value;"
                class="no-swipe-capture w-full p-3.5 rounded-2xl bg-slate-950/75 text-lg text-amber-300 font-limbu placeholder-slate-500 focus:outline-none resize-none" style="border:1px solid rgba(148,163,184,0.2);">${kbEscapeHtml(kbState.practiceText)}</textarea>
            <div class="flex items-center gap-2">
                <button type="button" onclick="const el=document.getElementById('kbHubTestInput'); if(el && el.value.trim() && typeof speakAiPhrase==='function') speakAiPhrase(el.value);"
                    class="tactile-btn flex-1 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 text-xs font-bold cursor-pointer" style="border:1px solid rgba(129,140,248,0.35);">🔊 Speak</button>
                <button type="button" onclick="const el=document.getElementById('kbHubTestInput'); if(el && typeof copyAiText==='function') copyAiText(el.value);"
                    class="tactile-btn flex-1 py-2 rounded-xl bg-white/8 hover:bg-white/15 text-slate-200 text-xs font-bold cursor-pointer" style="border:1px solid rgba(148,163,184,0.2);">📋 Copy</button>
                <button type="button" onclick="const el=document.getElementById('kbHubTestInput'); if(el){ el.value=''; kbState.practiceText=''; }"
                    class="tactile-btn flex-1 py-2 rounded-xl bg-white/8 hover:bg-white/15 text-slate-300 text-xs font-bold cursor-pointer" style="border:1px solid rgba(148,163,184,0.2);">🧹 Clear</button>
            </div>
        </div>
    `;
}

function initYakthungKeyboard() {
    renderYakthungKeyboardRoot();
    renderDedicatedKeyboardHub();
    if (typeof window !== 'undefined' && !window.__kbHubFocusBound) {
        window.__kbHubFocusBound = true;
        window.addEventListener('focus', () => {
            if (document.getElementById('keyboardHubContainer')) renderDedicatedKeyboardHub();
        });
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && document.getElementById('keyboardHubContainer')) renderDedicatedKeyboardHub();
        });
    }
}

if (typeof window !== 'undefined') {
    window.initYakthungKeyboard = initYakthungKeyboard;
    window.renderDedicatedKeyboardHub = renderDedicatedKeyboardHub;
    window.insertKbGridKey = insertKbGridKey;
    window.openYakthungKeyboardForInput = openYakthungKeyboardForInput;
    window.toggleYakthungKeyboardDrawer = toggleYakthungKeyboardDrawer;
    window.closeYakthungKeyboardDrawer = closeYakthungKeyboardDrawer;
    window.openYakthungKeyboardPractice = openYakthungKeyboardPractice;
    window.closeYakthungKeyboardPractice = closeYakthungKeyboardPractice;
    window.setKeyboardMode = setKeyboardMode;
    window.toggleKeyboardLayer = toggleKeyboardLayer;
    window.setKeyboardTopStrip = setKeyboardTopStrip;
    window.insertTextAtCursor = insertTextAtCursor;
    window.backspaceAtCursor = backspaceAtCursor;
    window.triggerKeyboardEnterAction = triggerKeyboardEnterAction;
    window.handlePhoneticInputChange = handlePhoneticInputChange;
    window.commitPhoneticDraft = commitPhoneticDraft;
    window.clearWritingPad = clearWritingPad;
    window.undoWritingPadStroke = undoWritingPadStroke;
    window.pickWritingPadMatch = pickWritingPadMatch;
    window.openAndroidKeyboardSettings = openAndroidKeyboardSettings;
    window.showAndroidKeyboardPicker = showAndroidKeyboardPicker;
    window.sendPracticeTextToAiTutor = sendPracticeTextToAiTutor;
    window.speakPracticeText = speakPracticeText;
    window.setKeyboardTarget = setKeyboardTarget;
}

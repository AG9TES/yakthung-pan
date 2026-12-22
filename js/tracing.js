/**
 * Yakthung Pan • Mode A: Finger-Tracing Pad Engine
 * Restored 1:1 from old.html baseline:
 * - Terracotta reddish-orange dashed guide outline (rgba(200, 75, 49, 0.45), fill rgba(200, 75, 49, 0.09))
 * - Notebook parchment alignment guidelines (#ece3d0 and #dfd0b3)
 * - 14px thick hit-zone mask with 4px shadowBlur for natural finger/pen stroke matching
 * - Real-time 60% accuracy threshold gating, matchMeterBar & matchMeterText updates, and Next unlock
 */

// Canvas & Offscreen Dual-Mask Buffers (Core Shape + Finger-Friendly Tolerance Zone)
let canvas = null, ctx = null;
let targetMaskCanvas = null, targetMaskCtx = null;
let targetCoreCanvas = null, targetCoreCtx = null;
let userStrokeCanvas = null, userStrokeCtx = null;
let targetPixelSet = new Uint8Array(0);
let targetCoreSet = new Uint8Array(0);
let totalCorePixels = 0;
let totalTargetPixels = 0;
let isDrawing = false;
let lastX = 0, lastY = 0;
let lastEvalTime = 0;

// Authentic Vector Paths for 8 Limbu Matras (eliminates fallback dotted circles)
const MATRA_SVG_PATHS = {
    "m_aa": {
        "id": "m_aa",
        "name": "Amma",
        "width": 465,
        "height": 221,
        "d": "M0 111Q0 80 15.5 55.0Q31 30 57.0 15.0Q83 0 114 0Q161 0 192.0 28.5Q223 57 223 102Q223 132 213 153H465L441 221H109Q63 221 31.5 189.0Q0 157 0 111ZM72 100Q72 124 84.5 138.5Q97 153 122 153Q144 153 157.5 139.0Q171 125 171 101Q171 79 156.5 65.5Q142 52 118 52Q99 52 85.5 66.0Q72 80 72 100Z"
    },
    "m_i": {
        "id": "m_i",
        "name": "Iksu",
        "width": 509,
        "height": 334,
        "d": "M312 334Q338 288 352.5 245.0Q367 202 367 164Q367 152 364.0 136.5Q361 121 347.0 106.5Q333 92 300.0 82.0Q267 72 208 72Q144 72 109.5 84.0Q75 96 62.5 113.5Q50 131 50 149Q50 183 74 210L24 223Q0 186 0 147Q0 110 19.5 76.5Q39 43 84.5 21.5Q130 0 208 0Q302 0 359.5 38.5Q417 77 417 154Q417 191 410.0 221.0Q403 251 396 262H509L484 334Z"
    },
    "m_u": {
        "id": "m_u",
        "name": "Uksu",
        "width": 521,
        "height": 251,
        "d": "M151 251Q119 251 84.0 242.5Q49 234 24.5 211.0Q0 188 0 145Q0 104 27.5 79.0Q55 54 93 54Q128 54 154.0 78.5Q180 103 180 141Q180 160 173 179Q220 175 273.5 157.5Q327 140 380.5 103.0Q434 66 482 5L521 0Q453 118 355.5 184.5Q258 251 151 251ZM90 181Q106 181 116.5 170.0Q127 159 127 144Q127 128 116.5 117.0Q106 106 90 106Q75 106 64.0 117.0Q53 128 53 144Q53 159 64.0 170.0Q75 181 90 181Z"
    },
    "m_e": {
        "id": "m_e",
        "name": "Ettu",
        "width": 257,
        "height": 590,
        "d": "M29 590 0 573Q76 472 116.0 378.5Q156 285 162 212Q140 220 116 220Q85 220 60.5 205.0Q36 190 22.0 165.5Q8 141 8 113Q8 66 39.5 33.0Q71 0 120 0Q174 0 203.5 23.5Q233 47 245.0 83.5Q257 120 257 160Q257 221 227.0 292.0Q197 363 145.5 438.5Q94 514 29 590ZM118 167Q142 167 159.0 150.5Q176 134 176 110Q176 86 159.0 69.0Q142 52 118 52Q94 52 77.0 69.0Q60 86 60 110Q60 134 77.0 150.5Q94 167 118 167Z"
    },
    "m_ai": {
        "id": "m_ai",
        "name": "Ainu",
        "width": 532,
        "height": 590,
        "d": "M192 590 168 565Q239 508 298.5 445.5Q358 383 395.5 323.0Q433 263 436 214Q415 222 391 222Q345 222 314.0 190.5Q283 159 283 113Q283 66 314.0 33.0Q345 0 395 0Q449 0 478.5 23.5Q508 47 520.0 83.5Q532 120 532 160Q532 233 488.5 305.5Q445 378 368.5 449.0Q292 520 192 590ZM29 590 0 573Q76 472 116.0 379.5Q156 287 162 214Q140 222 116 222Q70 222 39.0 190.5Q8 159 8 113Q8 66 39.5 33.0Q71 0 120 0Q174 0 203.5 23.5Q233 47 245.0 83.5Q257 120 257 160Q257 221 227.0 292.0Q197 363 145.5 438.5Q94 514 29 590ZM116 174Q143 174 159.0 155.5Q175 137 175 112Q175 86 159.5 66.5Q144 47 117 47Q90 47 74.0 66.5Q58 86 58 111Q58 136 73.5 155.0Q89 174 116 174ZM391 174Q418 174 434.0 155.5Q450 137 450 112Q450 86 434.5 66.5Q419 47 392 47Q365 47 349.0 66.5Q333 86 333 111Q333 136 348.5 155.0Q364 174 391 174Z"
    },
    "m_o": {
        "id": "m_o",
        "name": "Tumo",
        "width": 751,
        "height": 882,
        "d": "M109 221Q63 221 31.5 189.0Q0 157 0 111Q0 80 16.0 55.0Q32 30 58.0 15.0Q84 0 114 0Q160 0 191.0 27.5Q222 55 222 102Q222 113 219.5 128.5Q217 144 213 153H465L441 221ZM122 153Q144 153 157.0 139.0Q170 125 170 101Q170 76 153.5 64.0Q137 52 117 52Q95 52 83.0 68.5Q71 85 71 100Q71 124 84.5 138.5Q98 153 122 153ZM523 882 494 865Q570 764 610.0 671.5Q650 579 656 506Q634 514 610 514Q564 514 533.0 482.5Q502 451 502 405Q502 358 533.5 325.0Q565 292 614 292Q668 292 697.5 315.5Q727 339 739.0 375.5Q751 412 751 452Q751 513 721.0 584.0Q691 655 639.5 730.5Q588 806 523 882ZM610 466Q637 466 653.0 447.5Q669 429 669 404Q669 378 653.5 358.5Q638 339 611 339Q584 339 568.0 358.5Q552 378 552 403Q552 428 567.5 447.0Q583 466 610 466Z"
    },
    "m_au": {
        "id": "m_au",
        "name": "Tumbo",
        "width": 1026,
        "height": 882,
        "d": "M109 221Q63 221 31.5 189.0Q0 157 0 111Q0 80 16.0 55.0Q32 30 58.0 15.0Q84 0 114 0Q160 0 191.0 27.5Q222 55 222 102Q222 113 219.5 128.5Q217 144 213 153H465L441 221ZM122 153Q144 153 157.0 139.0Q170 125 170 101Q170 76 153.5 64.0Q137 52 117 52Q95 52 83.0 68.5Q71 85 71 100Q71 124 84.5 138.5Q98 153 122 153ZM686 882 662 857Q733 800 792.5 737.5Q852 675 889.5 615.0Q927 555 930 506Q909 514 885 514Q839 514 808.0 482.5Q777 451 777 405Q777 358 808.0 325.0Q839 292 889 292Q943 292 972.5 315.5Q1002 339 1014.0 375.5Q1026 412 1026 452Q1026 525 982.5 597.5Q939 670 862.5 741.0Q786 812 686 882ZM523 882 494 865Q570 764 610.0 671.5Q650 579 656 506Q634 514 610 514Q564 514 533.0 482.5Q502 451 502 405Q502 358 533.5 325.0Q565 292 614 292Q668 292 697.5 315.5Q727 339 739.0 375.5Q751 412 751 452Q751 513 721.0 584.0Q691 655 639.5 730.5Q588 806 523 882ZM610 466Q637 466 653.0 447.5Q669 429 669 404Q669 378 653.5 358.5Q638 339 611 339Q584 339 568.0 358.5Q552 378 552 403Q552 428 567.5 447.0Q583 466 610 466ZM885 466Q912 466 928.0 447.5Q944 429 944 404Q944 378 928.5 358.5Q913 339 886 339Q859 339 843.0 358.5Q827 378 827 403Q827 428 842.5 447.0Q858 466 885 466Z"
    },
    "m_ae": {
        "id": "m_ae",
        "name": "Pechwa",
        "width": 331,
        "height": 222,
        "d": "M298 222 0 48 27 0 331 163Z"
    }
};

// Authentic Vector Paths for 7 Limbu Chuk-sak Half Letters (eliminates dotted circles & tofu)
const CHUK_SVG_PATHS = {
    "c_k": {
        "id": "c_k",
        "name": "Chuk-k",
        "deva": "\u0915\u094d",
        "width": 478,
        "height": 362,
        "d": "M224 362Q189 362 152.5 353.5Q116 345 85.5 327.0Q55 309 36.0 278.5Q17 248 17 205Q17 162 47.0 128.0Q77 94 117 72H0L24 0H478L454 72H186Q139 100 119.0 129.5Q99 159 99 185Q99 228 120.5 250.5Q142 273 174.0 281.0Q206 289 236 289Q290 289 343.5 275.5Q397 262 435 243L454 268Q440 280 406.0 302.5Q372 325 325.5 343.5Q279 362 224 362Z"
    },
    "c_ng": {
        "id": "c_ng",
        "name": "Chuk-ng",
        "deva": "\u0919\u094d",
        "width": 240,
        "height": 239,
        "d": "M119 239Q64 239 32.0 204.0Q0 169 0 120Q0 70 34.0 35.0Q68 0 125 0Q179 0 209.5 31.5Q240 63 240 113Q240 145 226.0 174.0Q212 203 185.0 221.0Q158 239 119 239ZM129 177Q158 177 172.5 157.5Q187 138 187 110Q187 81 169.0 65.0Q151 49 125 49Q97 49 81.0 67.5Q65 86 65 116Q65 144 83.0 160.5Q101 177 129 177Z"
    },
    "c_t": {
        "id": "c_t",
        "name": "Chuk-t",
        "deva": "\u0924\u094d",
        "width": 368,
        "height": 163,
        "d": "M23 163 0 139Q12 122 31.5 98.5Q51 75 78.0 52.5Q105 30 139.5 15.0Q174 0 216 0Q264 0 303.5 21.0Q343 42 368 84L305 148Q288 107 258.5 90.0Q229 73 191 73Q130 73 89.0 102.0Q48 131 23 163Z"
    },
    "c_n": {
        "id": "c_n",
        "name": "Chuk-n",
        "deva": "\u0928\u094d",
        "width": 487,
        "height": 375,
        "d": "M309 375Q235 375 185.0 354.0Q135 333 104.0 300.0Q73 267 55.5 228.0Q38 189 29.0 152.0Q20 115 14.5 87.0Q9 59 0 48L26 0Q43 26 53.5 62.0Q64 98 76.5 137.5Q89 177 110.5 212.0Q132 247 169.0 271.5Q206 296 267 302Q246 268 246 229Q246 184 278.0 151.0Q310 118 371 118Q419 118 453.0 149.0Q487 180 487 233Q487 280 463.0 311.5Q439 343 399.0 359.0Q359 375 309 375ZM359 292Q385 292 404.0 273.5Q423 255 423 229Q423 203 404.0 184.5Q385 166 359 166Q333 166 314.5 184.5Q296 203 296 229Q296 255 314.5 273.5Q333 292 359 292Z"
    },
    "c_p": {
        "id": "c_p",
        "name": "Chuk-p",
        "deva": "\u092a\u094d",
        "width": 480,
        "height": 586,
        "d": "M399 586V353Q383 365 355.5 376.5Q328 388 295.0 395.0Q262 402 231 402Q149 402 116.0 361.5Q83 321 83 256V154Q83 107 69.5 92.0Q56 77 39 77H0L24 5H47Q97 5 122.0 22.0Q147 39 156.0 76.5Q165 114 165 174V246Q165 302 188.0 328.0Q211 354 255 354Q285 354 324.5 345.0Q364 336 399 311V24L480 0V561Z"
    },
    "c_m": {
        "id": "c_m",
        "name": "Chuk-m",
        "deva": "\u092e\u094d",
        "width": 493,
        "height": 589,
        "d": "M235 589V324Q163 319 123.0 285.5Q83 252 83 167V144Q83 105 69.5 92.5Q56 80 39 80H0L24 8H47Q102 8 116.5 44.5Q131 81 131 149V168Q131 211 158.0 229.0Q185 247 235 251V208Q235 149 258.5 102.0Q282 55 317.5 27.5Q353 0 389 0Q413 0 437.0 10.5Q461 21 477.0 49.5Q493 78 493 131Q493 192 465.0 232.5Q437 273 395.5 294.5Q354 316 315 323V564ZM315 251Q352 244 381.5 218.0Q411 192 411 136Q411 104 395.5 88.0Q380 72 362 72Q348 72 331.5 87.5Q315 103 315 153Z"
    },
    "c_r": {
        "id": "c_r",
        "name": "Chuk-r",
        "deva": "\u0930\u094d",
        "width": 209,
        "height": 245,
        "d": "M166 245 0 47 61 0 209 213Z"
    },
    "c_l": {
        "id": "c_l",
        "name": "Chuk-l",
        "deva": "\u0932\u094d",
        "width": 299,
        "height": 329,
        "d": "M134 329Q71 329 35.5 299.0Q0 269 0 199V24L80 0V166Q80 234 95.5 257.5Q111 281 143 281Q176 281 197.5 258.0Q219 235 219 167V24L299 0V127Q299 186 275.5 231.5Q252 277 214.5 303.0Q177 329 134 329Z"
    }
};

function getGlyphSvgPath(letter) {
    if (!letter) return null;
    if (letter.id && MATRA_SVG_PATHS[letter.id]) return MATRA_SVG_PATHS[letter.id];
    if (letter.id && CHUK_SVG_PATHS[letter.id]) return CHUK_SVG_PATHS[letter.id];
    return null;
}

function setupCanvasEvents() {
    canvas = document.getElementById('tracingCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    targetMaskCanvas = document.createElement('canvas');
    targetMaskCtx = targetMaskCanvas.getContext('2d', { willReadFrequently: true });

    targetCoreCanvas = document.createElement('canvas');
    targetCoreCtx = targetCoreCanvas.getContext('2d', { willReadFrequently: true });

    userStrokeCanvas = document.createElement('canvas');
    userStrokeCtx = userStrokeCanvas.getContext('2d', { willReadFrequently: true });

    // Desktop Mouse Listeners
    canvas.addEventListener('mousedown', onPointerDown);
    canvas.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    // Mobile / Tablet Touch Listeners (touch-action: none with passive: false)
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        if (e.touches && e.touches.length > 0) {
            onPointerDown(e.touches[0]);
        }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (e.touches && e.touches.length > 0) {
            onPointerMove(e.touches[0]);
        }
    }, { passive: false });

    canvas.addEventListener('touchend', onPointerUp);
    window.addEventListener('touchend', onPointerUp);

    // If webfonts finish loading later, recalculate the mask once
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            const box = document.getElementById('canvasBox');
            if (box && canvas && canvas.width > 0 && !session.stepPassed && session.currentAccuracy === 0) {
                initTracingBuffers();
            }
        });
    }
}

function initTracingBuffers() {
    const box = document.getElementById('canvasBox');
    if (!box) return;
    if (!canvas || !targetMaskCanvas || !targetCoreCanvas || !userStrokeCanvas) {
        setupCanvasEvents();
    }
    if (!canvas) return;

    const rect = box.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(180, Math.floor(rect.height));

    canvas.width = w;
    canvas.height = h;
    targetMaskCanvas.width = w;
    targetMaskCanvas.height = h;
    targetCoreCanvas.width = w;
    targetCoreCanvas.height = h;
    userStrokeCanvas.width = w;
    userStrokeCanvas.height = h;

    buildTargetGlyphMask(w, h);
    resetTracingCanvas();
}

function getGlyphDrawPos(context, text, w, h) {
    try {
        const metrics = context.measureText(text);
        if (typeof metrics.actualBoundingBoxRight === 'number' && typeof metrics.actualBoundingBoxLeft === 'number' &&
            typeof metrics.actualBoundingBoxAscent === 'number' && typeof metrics.actualBoundingBoxDescent === 'number') {
            const visualCenterX = (metrics.actualBoundingBoxRight - metrics.actualBoundingBoxLeft) / 2;
            const visualCenterY = (metrics.actualBoundingBoxDescent - metrics.actualBoundingBoxAscent) / 2;
            return {
                x: (w / 2) - visualCenterX,
                y: (h / 2 + 20) - visualCenterY
            };
        }
    } catch (e) { }
    return { x: w / 2, y: h / 2 + 20 };
}

function getTracingFontSize(context, text, w, h) {
    const len = text ? text.length : 1;
    const isLargeDraw = Boolean(typeof session !== 'undefined' && session && session.activeLevel && session.activeLevel.largeDraw);
    let fontSize;
    if (isLargeDraw) {
        if (len <= 2) fontSize = Math.min(w * 0.72, h * 0.78, 280);
        else if (len <= 5) fontSize = Math.min(w * 0.56, h * 0.66, 225);
        else fontSize = Math.min(w * 0.44, h * 0.56, 185);
    } else if (len <= 1) {
        fontSize = Math.min(w * 0.72, h * 0.76, 265);
    } else if (len === 2) {
        fontSize = Math.min(w * 0.56, h * 0.64, 220);
    } else if (len <= 5) {
        fontSize = Math.min(w * 0.40, h * 0.52, 165);
    } else {
        fontSize = Math.min(w * 0.30, h * 0.42, 128);
    }
    const maxW = isLargeDraw ? w * 0.90 : w * 0.80;
    try {
        context.font = `${fontSize}px "Noto Sans Limbu", "Noto Sans Limbu Local", sans-serif`;
        const measured = context.measureText(text || '');
        if (measured && measured.width > maxW) {
            fontSize = Math.max(40, Math.floor(fontSize * ((maxW * 0.97) / measured.width)));
        }
    } catch (e) { }
    return fontSize;
}

function buildTargetGlyphMask(w, h) {
    const letter = getCurrentLetterObj();
    if (!letter || !targetMaskCtx || !targetCoreCtx) return;
    const fontSize = getTracingFontSize(targetMaskCtx, letter.char, w, h);

    const glyphSvg = getGlyphSvgPath(letter);

    // 1. Generous 26px fingertip tolerance zone (for on-target ink & anti-stray check)
    targetMaskCtx.clearRect(0, 0, w, h);
    targetMaskCtx.save();
    if (glyphSvg && typeof Path2D !== 'undefined') {
        const path = new Path2D(glyphSvg.d);
        const scale = Math.min((w * 0.36) / glyphSvg.width, (h * 0.32) / glyphSvg.height, 0.28);
        const offsetX = (w - glyphSvg.width * scale) / 2;
        const offsetY = (h - glyphSvg.height * scale) / 2;
        targetMaskCtx.translate(offsetX, offsetY);
        targetMaskCtx.scale(scale, scale);
        targetMaskCtx.lineJoin = 'round';
        targetMaskCtx.lineCap = 'round';
        targetMaskCtx.lineWidth = 22 / scale;
        targetMaskCtx.strokeStyle = '#000000';
        targetMaskCtx.fillStyle = '#000000';
        targetMaskCtx.stroke(path);
        targetMaskCtx.fill(path);
    } else {
        targetMaskCtx.font = `${fontSize}px "Noto Sans Limbu", "Noto Sans Limbu Local", sans-serif`;
        targetMaskCtx.textAlign = 'center';
        targetMaskCtx.textBaseline = 'middle';
        const pos = getGlyphDrawPos(targetMaskCtx, letter.char, w, h);
        targetMaskCtx.lineJoin = 'round';
        targetMaskCtx.lineCap = 'round';
        targetMaskCtx.lineWidth = 20;
        targetMaskCtx.shadowColor = '#000000';
        targetMaskCtx.shadowBlur = 4;
        targetMaskCtx.strokeStyle = '#000000';
        targetMaskCtx.fillStyle = '#000000';
        targetMaskCtx.strokeText(letter.char, pos.x, pos.y);
        targetMaskCtx.fillText(letter.char, pos.x, pos.y);
    }
    targetMaskCtx.restore();

    // 2. Core letter shape (tight skeleton/fill so clean 1-pass tracing reaches 100%)
    targetCoreCtx.clearRect(0, 0, w, h);
    targetCoreCtx.save();
    if (glyphSvg && typeof Path2D !== 'undefined') {
        const path = new Path2D(glyphSvg.d);
        const scale = Math.min((w * 0.36) / glyphSvg.width, (h * 0.32) / glyphSvg.height, 0.28);
        const offsetX = (w - glyphSvg.width * scale) / 2;
        const offsetY = (h - glyphSvg.height * scale) / 2;
        targetCoreCtx.translate(offsetX, offsetY);
        targetCoreCtx.scale(scale, scale);
        targetCoreCtx.lineJoin = 'round';
        targetCoreCtx.lineCap = 'round';
        targetCoreCtx.lineWidth = 10 / scale;
        targetCoreCtx.strokeStyle = '#000000';
        targetCoreCtx.fillStyle = '#000000';
        targetCoreCtx.stroke(path);
        targetCoreCtx.fill(path);
    } else {
        targetCoreCtx.font = `${fontSize}px "Noto Sans Limbu", "Noto Sans Limbu Local", sans-serif`;
        targetCoreCtx.textAlign = 'center';
        targetCoreCtx.textBaseline = 'middle';
        const pos = getGlyphDrawPos(targetCoreCtx, letter.char, w, h);
        targetCoreCtx.fillStyle = '#000000';
        targetCoreCtx.fillText(letter.char, pos.x, pos.y);
    }
    targetCoreCtx.restore();

    const hitData = targetMaskCtx.getImageData(0, 0, w, h).data;
    const coreData = targetCoreCtx.getImageData(0, 0, w, h).data;
    const totalSamples = Math.ceil((w * h) / 4);
    targetPixelSet = new Uint8Array(totalSamples);
    targetCoreSet = new Uint8Array(totalSamples);
    let hitCount = 0;
    let coreCount = 0;
    let sampleIdx = 0;

    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const pxOffset = (y * w + x) * 4 + 3;
            if (hitData[pxOffset] > 20) {
                targetPixelSet[sampleIdx] = 1;
                hitCount++;
            }
            if (coreData[pxOffset] > 25) {
                targetCoreSet[sampleIdx] = 1;
                coreCount++;
            }
            sampleIdx++;
        }
    }
    totalTargetPixels = Math.max(1, hitCount);
    totalCorePixels = Math.max(1, coreCount);
}

function drawVisualGuide(w, h) {
    const letter = getCurrentLetterObj();
    if (!letter || !ctx) return;
    const fontSize = getTracingFontSize(ctx, letter.char, w, h);

    ctx.clearRect(0, 0, w, h);

    const theme = (typeof getActiveAppTheme === 'function') ? getActiveAppTheme() : null;
    const linePrimary = theme ? theme.canvasGridA : 'rgba(148, 163, 184, 0.16)';
    const lineMid = theme ? theme.canvasGridB : 'rgba(251, 191, 36, 0.14)';
    const guideFill = theme ? theme.guideFill : 'rgba(251, 191, 36, 0.12)';
    const guideGhostFill = theme ? theme.guideGhostFill : 'rgba(251, 191, 36, 0.05)';
    const guideStroke = theme ? theme.guideStroke : 'rgba(251, 191, 36, 0.72)';

    // Notebook Alignment Lines
    ctx.save();
    ctx.strokeStyle = linePrimary;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(18, h * 0.16);
    ctx.lineTo(w - 18, h * 0.16);
    ctx.moveTo(18, h * 0.84);
    ctx.lineTo(w - 18, h * 0.84);
    ctx.stroke();

    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = lineMid;
    ctx.beginPath();
    ctx.moveTo(18, h * 0.5);
    ctx.lineTo(w - 18, h * 0.5);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    const glyphSvg = getGlyphSvgPath(letter);
    if (glyphSvg && typeof Path2D !== 'undefined') {
        const path = new Path2D(glyphSvg.d);
        const scale = Math.min((w * 0.36) / glyphSvg.width, (h * 0.32) / glyphSvg.height, 0.28);
        const offsetX = (w - glyphSvg.width * scale) / 2;
        const offsetY = (h - glyphSvg.height * scale) / 2;

        ctx.translate(offsetX, offsetY);
        ctx.scale(scale, scale);

        if (session.ghostMode) {
            ctx.fillStyle = guideGhostFill;
            ctx.fill(path);
        } else {
            ctx.fillStyle = guideFill;
            ctx.fill(path);
            ctx.setLineDash([4 / scale, 4 / scale]);
            ctx.lineWidth = 1.8 / scale;
            ctx.strokeStyle = guideStroke;
            ctx.stroke(path);
        }
    } else {
        ctx.font = `${fontSize}px "Noto Sans Limbu", "Noto Sans Limbu Local", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const pos = getGlyphDrawPos(ctx, letter.char, w, h);

        if (session.ghostMode) {
            ctx.fillStyle = guideGhostFill;
            ctx.fillText(letter.char, pos.x, pos.y);
        } else {
            ctx.fillStyle = guideFill;
            ctx.fillText(letter.char, pos.x, pos.y);
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = guideStroke;
            ctx.strokeText(letter.char, pos.x, pos.y);
        }
    }
    ctx.restore();

    // Textbook contour stroke guide arrows for consonants (kudhak-sak), vowels (kubung-sak), and Khanin digits (0-9)
    const activeLvlNum = Number(session && session.activeLevel && session.activeLevel.levelNum) || 0;
    const isIntroTopic = (activeLvlNum >= 1 && activeLvlNum <= 8)
        || (activeLvlNum >= 11 && activeLvlNum <= 12)
        || (activeLvlNum >= 29 && activeLvlNum <= 30);
    if (!session.ghostMode && isIntroTopic && letter && STROKE_GUIDES[letter.id]) {
        drawStrokeDirectionArrows(ctx, w, h, fontSize, letter);
    }
}

// Per-character normalized stroke-order polylines ([-1, 1] exact tight glyph bbox)
const STROKE_GUIDES = {
    // --- Consonants (kudhak-sak) ---
    ka:   [[[-0.85,-0.84],[0.88,-0.84]], [[0.78,-0.76],[-0.80,0.80]], [[-0.82,0.86],[0.88,0.86]]],
    kha:  [[[0.62,-0.84],[-0.45,-0.84],[-0.80,-0.25],[-0.62,0.58],[-0.02,0.88],[0.48,0.45]], [[0.52,-0.78],[0.52,0.45],[0.72,0.82],[0.90,0.70]]],
    ga:   [[[-0.80,-0.82],[0.82,-0.82]], [[-0.46,-0.70],[-0.05,-0.08],[0.42,0.46],[0.02,0.86],[-0.42,0.52],[-0.08,-0.06],[0.72,-0.78]]],
    gha:  [[[-0.80,-0.84],[0.78,-0.84]], [[-0.56,-0.74],[-0.54,0.12],[0.00,0.40],[0.56,0.14]], [[0.62,-0.78],[0.62,0.86]]],
    nga:  [[[-0.62,-0.64],[0.36,-0.64],[-0.28,-0.06]], [[-0.88,-0.40],[-0.80,0.38],[-0.05,0.86],[0.55,0.38],[0.18,-0.08],[-0.26,-0.08]], [[0.70,-0.74],[0.92,-0.52],[0.76,-0.14],[0.48,-0.32],[0.66,-0.72]]],
    cha:  [[[-0.78,-0.82],[-0.20,-0.62],[-0.08,0.08],[-0.35,0.76],[-0.75,0.52],[-0.45,0.18]], [[0.62,-0.84],[0.62,0.86]]],
    chha: [[[0.68,-0.82],[-0.15,-0.86],[-0.78,-0.32],[-0.76,0.46],[-0.08,0.86],[0.72,0.68]], [[-0.38,-0.22],[0.26,-0.22],[-0.26,0.22],[0.32,0.22]]],
    ja:   [[[-0.86,-0.82],[0.80,-0.82]], [[-0.70,-0.34],[0.02,-0.34],[0.08,0.35],[-0.28,0.75],[-0.62,0.45],[-0.32,0.15]], [[0.64,-0.78],[0.64,0.86]]],
    na:   [[[-0.80,-0.84],[0.82,-0.84]], [[0.76,-0.78],[-0.80,0.84]], [[-0.38,0.02],[0.68,0.02]], [[-0.82,0.86],[0.84,0.86]]],
    ta:   [[[-0.68,-0.62],[0.02,-0.88],[0.66,-0.45],[0.22,-0.02],[-0.22,-0.02]], [[-0.20,-0.02],[0.45,0.08],[0.72,0.48],[0.22,0.88],[-0.72,0.78]]],
    tha:  [[[-0.78,-0.82],[0.52,-0.82]], [[0.02,-0.76],[-0.08,0.35],[-0.45,0.82],[-0.78,0.42],[-0.35,-0.08],[0.42,-0.05],[0.78,0.38],[0.55,0.84]]],
    da:   [[[-0.86,-0.82],[0.80,-0.82]], [[0.22,-0.76],[-0.26,-0.08],[0.48,-0.02],[0.72,0.45],[0.18,0.88],[-0.55,0.72],[-0.78,0.18]]],
    dha:  [[[-0.80,-0.82],[0.74,-0.82]], [[-0.32,-0.76],[-0.72,-0.25],[-0.25,0.12],[-0.62,0.68],[0.05,0.84],[0.58,0.28],[0.68,-0.74]]],
    pa:   [[[-0.32,-0.82],[-0.75,-0.25],[-0.70,0.52],[-0.18,0.84],[0.02,0.32]], [[0.02,0.02],[0.08,0.55],[0.48,0.84],[0.78,0.28],[0.62,-0.62]]],
    pha:  [[[-0.72,-0.62],[-0.22,-0.82],[0.12,-0.22],[0.42,0.48],[0.75,0.22],[0.68,-0.48],[0.25,-0.48],[-0.08,0.22],[-0.42,0.78],[-0.76,0.42],[-0.72,-0.45]]],
    ba:   [[[-0.84,-0.58],[0.68,-0.86]], [[0.02,-0.70],[-0.62,0.05],[-0.38,0.72],[0.38,0.78],[0.78,0.32],[0.48,-0.20],[-0.05,-0.12]]],
    bha:  [[[-0.35,-0.82],[-0.78,-0.12],[-0.55,0.58],[0.02,0.58],[0.12,0.02],[-0.18,-0.24],[-0.32,0.18],[0.02,0.62],[0.58,0.58]], [[0.62,-0.80],[0.62,0.86]]],
    ma:   [[[-0.82,-0.82],[0.78,-0.82]], [[0.60,-0.74],[-0.75,0.28],[0.58,0.68]], [[0.62,-0.78],[0.62,0.86]]],
    ya:   [[[-0.68,-0.78],[0.08,-0.84],[0.52,-0.55],[0.02,-0.12],[-0.28,-0.12]], [[-0.28,-0.12],[0.48,0.08],[0.68,0.55],[0.15,0.86],[-0.55,0.78],[-0.62,0.35],[0.02,0.42],[0.72,0.84]]],
    ra:   [[[-0.80,-0.82],[0.80,-0.82]], [[0.62,-0.74],[-0.75,0.84]], [[0.02,-0.02],[0.68,0.84]]],
    la:   [[[-0.78,-0.78],[0.68,-0.62]], [[-0.72,-0.72],[-0.58,0.05],[0.05,0.18],[0.58,0.02]], [[0.64,-0.62],[0.64,0.86]]],
    wa:   [[[-0.84,0.32],[-0.22,-0.78],[-0.08,0.08],[0.58,0.12]], [[0.64,-0.78],[0.64,0.86]]],
    sha:  [[[-0.58,-0.80],[-0.58,0.32],[-0.18,0.84],[0.38,0.62],[0.48,-0.78]], [[0.22,-0.80],[0.84,-0.80]]],
    sa:   [[[0.62,-0.80],[-0.22,-0.80],[-0.75,-0.22],[-0.55,0.42],[0.15,0.42],[0.58,-0.15]], [[0.62,-0.78],[0.62,0.86]]],
    ha:   [[[0.38,-0.82],[-0.25,-0.78],[-0.78,-0.20],[-0.72,0.48],[-0.02,0.86],[0.78,0.58]], [[-0.18,-0.45],[0.38,-0.18],[-0.18,0.12]]],

    // --- Vowels (kubung-sak: base ᤀ + matra) ---
    v_a:  [[[-0.82,-0.82],[0.84,-0.82]], [[-0.36,-0.74],[-0.76,-0.18],[0.02,-0.18],[-0.78,0.78],[0.05,0.52],[0.78,0.78]], [[0.82,-0.80],[0.82,0.82]]],
    v_aa: [[[-0.75,-0.26],[0.72,-0.26]], [[-0.32,-0.18],[-0.72,0.22],[0.00,0.22],[-0.74,0.86],[0.02,0.68],[0.70,0.86]], [[-0.45,-0.56],[0.72,-0.56]], [[0.02,-0.92],[-0.28,-0.78],[0.02,-0.62],[0.32,-0.78],[0.04,-0.92]]],
    v_i:  [[[-0.82,-0.32],[0.36,-0.32]], [[-0.42,-0.24],[-0.78,0.18],[-0.12,0.18],[-0.78,0.86],[-0.12,0.66],[0.32,0.86]], [[-0.18,-0.42],[0.02,-0.90],[0.62,-0.84],[0.78,-0.38],[0.52,-0.38]]],
    v_u:  [[[-0.72,-0.84],[0.68,-0.84]], [[-0.30,-0.74],[-0.70,-0.32],[-0.02,-0.32],[-0.74,0.28],[0.00,0.12],[0.64,0.28]], [[0.68,0.36],[0.20,0.78],[-0.45,0.86],[-0.48,0.54],[-0.12,0.62]]],
    v_e:  [[[-0.84,-0.72],[0.22,-0.72]], [[-0.44,-0.64],[-0.78,-0.12],[-0.12,-0.12],[-0.78,0.72],[-0.12,0.52],[0.20,0.72]], [[0.52,-0.52],[0.80,-0.66],[0.80,-0.08],[0.52,0.76]]],
    v_ai: [[[-0.86,-0.68],[0.04,-0.68]], [[-0.48,-0.60],[-0.82,-0.10],[-0.20,-0.10],[-0.82,0.70],[-0.20,0.50],[0.04,0.70]], [[0.26,-0.48],[0.48,-0.62],[0.48,-0.08],[0.22,0.70]], [[0.64,-0.48],[0.86,-0.62],[0.86,-0.08],[0.60,0.70]]],
    v_o:  [[[-0.86,-0.22],[0.18,-0.22]], [[-0.48,-0.14],[-0.82,0.26],[-0.18,0.26],[-0.84,0.86],[-0.20,0.68],[0.16,0.86]], [[-0.58,-0.52],[0.36,-0.52]], [[0.58,-0.46],[0.86,-0.60],[0.86,-0.04],[0.54,0.84]]],
    v_au: [[[-0.86,-0.22],[0.02,-0.22]], [[-0.48,-0.14],[-0.82,0.24],[-0.22,0.24],[-0.84,0.78],[-0.22,0.62],[0.02,0.78]], [[-0.60,-0.48],[0.22,-0.48]], [[0.30,-0.32],[0.52,-0.46],[0.52,0.04],[0.26,0.72]], [[0.66,-0.32],[0.88,-0.46],[0.88,0.04],[0.62,0.72]]],
    v_ae: [[[-0.78,-0.26],[0.76,-0.26]], [[-0.36,-0.18],[-0.76,0.24],[0.00,0.24],[-0.78,0.86],[0.02,0.68],[0.74,0.86]], [[-0.30,-0.92],[0.50,-0.52]]],

    // --- Khanin Numbers (0-9) ---
    num_0: [[[0.00,-0.84],[-0.55,-0.58],[-0.74,0.00],[-0.55,0.60],[0.00,0.86],[0.55,0.60],[0.74,0.00],[0.55,-0.58],[0.02,-0.84]]],
    num_1: [[[-0.68,-0.82],[-0.68,0.24],[-0.36,0.78],[0.28,0.86],[0.70,0.44],[0.45,-0.02],[-0.02,0.14],[0.06,0.62]]],
    num_2: [[[-0.82,0.84],[0.02,-0.82]], [[0.02,-0.82],[0.82,0.84]]],
    num_3: [[[0.58,-0.68],[0.02,-0.86],[-0.58,-0.54],[-0.38,-0.08],[0.38,0.08],[0.66,0.48],[0.12,0.86],[-0.62,0.72]]],
    num_4: [[[-0.78,-0.82],[0.76,0.84]], [[0.76,-0.82],[-0.78,0.84]]],
    num_5: [[[0.22,-0.45],[0.42,-0.78],[-0.15,-0.84],[-0.68,-0.25],[-0.52,0.58],[0.18,0.86],[0.62,0.55],[0.35,0.18],[0.08,0.42]]],
    num_6: [[[0.55,-0.82],[-0.18,-0.82],[-0.68,-0.22],[-0.45,0.48],[0.28,0.55],[0.68,0.18],[0.22,-0.12],[-0.05,0.32],[0.25,0.84]]],
    num_7: [[[0.58,-0.62],[0.18,-0.15],[-0.45,0.28],[-0.55,0.72],[0.05,0.86],[0.62,0.58],[0.45,0.12],[-0.28,-0.22],[-0.35,-0.72],[0.12,-0.84]]],
    num_8: [[[-0.82,-0.84],[-0.02,0.82]], [[-0.02,0.82],[0.82,-0.84]]],
    num_9: [[[-0.82,-0.82],[0.82,-0.82]], [[-0.78,-0.74],[-0.36,0.18],[0.26,-0.74]], [[0.76,-0.78],[0.14,0.84]]]
};

const STROKE_GUIDE_COLORS = ['#38bdf8', '#fbbf24', '#34d399', '#f472b6', '#a78bfa'];

function smoothStrokePoints(pts, steps) {
    if (!pts || pts.length < 2) return pts || [];
    if (pts.length === 2) {
        const out = [];
        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            out.push([
                pts[0][0] + (pts[1][0] - pts[0][0]) * t,
                pts[0][1] + (pts[1][1] - pts[0][1]) * t
            ]);
        }
        return out;
    }
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
        const p0 = i > 1 ? [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2] : pts[0];
        const p1 = pts[i];
        const p2 = i < pts.length - 2 ? [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2] : pts[pts.length - 1];
        for (let s = 1; s <= steps; s++) {
            const t = s / steps;
            const mt = 1 - t;
            out.push([
                mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
                mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
            ]);
        }
    }
    out.push(pts[pts.length - 1]);
    return out;
}

function computeOuterOffsetPts(pts, cx, cy, offsetPx, maskData, maskW, maskH) {
    const dense = smoothStrokePoints(pts, 10);
    const n = dense.length;
    if (n < 2) return dense;

    const normals = [];
    for (let i = 0; i < n; i++) {
        const pPrev = dense[Math.max(0, i - 1)];
        const pNext = dense[Math.min(n - 1, i + 1)];
        const dx = pNext[0] - pPrev[0];
        const dy = pNext[1] - pPrev[1];
        const len = Math.hypot(dx, dy) || 1;
        normals.push([-dy / len, dx / len]);
    }

    const maskHits = (x, y) => {
        if (!maskData || maskW <= 0 || maskH <= 0) return false;
        const ix = Math.round(x);
        const iy = Math.round(y);
        if (ix < 0 || iy < 0 || ix >= maskW || iy >= maskH) return false;
        return maskData[(iy * maskW + ix) * 4 + 3] > 20;
    };

    // Smooth neighbor normals first so tight bends don't spike
    const smNormals = [];
    for (let i = 0; i < n; i++) {
        let nx = 0, ny = 0;
        for (let k = -2; k <= 2; k++) {
            const j = Math.max(0, Math.min(n - 1, i + k));
            const weight = 3 - Math.abs(k);
            nx += normals[j][0] * weight;
            ny += normals[j][1] * weight;
        }
        const nl = Math.hypot(nx, ny) || 1;
        smNormals.push([nx / nl, ny / nl]);
    }

    // Automatically pick the OUTER side: fewer mask hits wins; break ties by farther from glyph center
    let distPos = 0, distNeg = 0, hitPos = 0, hitNeg = 0;
    for (let i = 0; i < n; i++) {
        const [x, y] = dense[i];
        const [nx, ny] = smNormals[i];
        const px = x + nx * offsetPx, py = y + ny * offsetPx;
        const qx = x - nx * offsetPx, qy = y - ny * offsetPx;
        if (maskHits(px, py)) hitPos++;
        if (maskHits(qx, qy)) hitNeg++;
        distPos += Math.hypot(px - cx, py - cy);
        distNeg += Math.hypot(qx - cx, qy - cy);
    }
    const sign = (hitPos !== hitNeg) ? (hitPos < hitNeg ? 1 : -1) : (distPos >= distNeg ? 1 : -1);

    // Push every point past the glyph drawing hit-zone mask + clean gap
    const dists = [];
    for (let i = 0; i < n; i++) {
        const [x, y] = dense[i];
        const nx = smNormals[i][0] * sign;
        const ny = smNormals[i][1] * sign;
        let d = offsetPx;
        if (maskData) {
            while (d < offsetPx + 30 && maskHits(x + nx * d, y + ny * d)) {
                d += 2;
            }
            d += 4;
        }
        dists.push(d);
    }

    // Smooth distances across neighbors so the outer line stays silky smooth
    const out = [];
    for (let i = 0; i < n; i++) {
        let ds = 0, ws = 0;
        for (let k = -3; k <= 3; k++) {
            const j = Math.max(0, Math.min(n - 1, i + k));
            const weight = 4 - Math.abs(k);
            ds += dists[j] * weight;
            ws += weight;
        }
        const dFinal = ds / ws;
        const nx = smNormals[i][0] * sign;
        const ny = smNormals[i][1] * sign;
        out.push([dense[i][0] + nx * dFinal, dense[i][1] + ny * dFinal]);
    }
    return out;
}

function drawArrowhead(c, pPrev, pEnd, color, headLen) {
    const angle = Math.atan2(pEnd[1] - pPrev[1], pEnd[0] - pPrev[0]);
    c.beginPath();
    c.moveTo(pEnd[0], pEnd[1]);
    c.lineTo(pEnd[0] - headLen * Math.cos(angle - Math.PI / 6), pEnd[1] - headLen * Math.sin(angle - Math.PI / 6));
    c.lineTo(pEnd[0] - headLen * Math.cos(angle + Math.PI / 6), pEnd[1] - headLen * Math.sin(angle + Math.PI / 6));
    c.closePath();
    c.fill();
}

function drawStrokePolyline(c, pts, color) {
    if (!pts || pts.length < 2) return;
    c.save();
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = 1.9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.setLineDash([]);
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
        c.lineTo(pts[i][0], pts[i][1]);
    }
    c.stroke();

    // Crisp textbook arrowhead at the end
    const pEnd = pts[pts.length - 1];
    const pPrev = pts.length >= 3 ? pts[pts.length - 3] : pts[pts.length - 2];
    drawArrowhead(c, pPrev, pEnd, color, 8.5);

    // Mid-way directional arrow on long curved strokes (like 0, 1, loops)
    let totalLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
        totalLen += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    }
    if (totalLen > 160 && pts.length >= 12) {
        const mid = Math.floor(pts.length * 0.48);
        drawArrowhead(c, pts[Math.max(0, mid - 2)], pts[mid], color, 7.5);
    }
    c.restore();
}

function drawStrokeDirectionArrows(c, w, h, fontSize, letter) {
    const strokes = letter && STROKE_GUIDES[letter.id];
    if (!strokes || !strokes.length) return;

    // Match the EXACT tight bounding box where fillText draws the glyph
    c.save();
    c.font = `${fontSize}px "Noto Sans Limbu", "Noto Sans Limbu Local", sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const pos = getGlyphDrawPos(c, letter.char, w, h);
    let left, top, bw, bh;
    try {
        const m = c.measureText(letter.char);
        if (typeof m.actualBoundingBoxLeft === 'number' && typeof m.actualBoundingBoxRight === 'number' &&
            typeof m.actualBoundingBoxAscent === 'number' && typeof m.actualBoundingBoxDescent === 'number' &&
            (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) > 0 &&
            (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) > 0) {
            left = pos.x - m.actualBoundingBoxLeft;
            top = pos.y - m.actualBoundingBoxAscent;
            bw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
            bh = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
        }
    } catch (e) { }
    c.restore();

    if (typeof left !== 'number') {
        const rx = Math.max(42, Math.min(fontSize * 0.42, w * 0.28));
        const ry = Math.max(42, Math.min(fontSize * 0.42, h * 0.30));
        left = pos.x - rx;
        top = pos.y - ry;
        bw = rx * 2;
        bh = ry * 2;
    }

    const cx = left + bw / 2;
    const cy = top + bh / 2;
    const offsetPx = Math.max(18, Math.min(34, Math.max(bw, bh) * 0.19));

    // Read the exact pixel mask of the drawable letter zone so arrows NEVER touch it
    let maskData = null;
    try {
        if (targetMaskCtx && targetMaskCanvas && targetMaskCanvas.width === w && targetMaskCanvas.height === h) {
            maskData = targetMaskCtx.getImageData(0, 0, w, h).data;
        }
    } catch (e) { }

    strokes.forEach((normPts, idx) => {
        const color = STROKE_GUIDE_COLORS[idx % STROKE_GUIDE_COLORS.length];
        const basePts = normPts.map(([nx, ny]) => [left + (nx + 1) * 0.5 * bw, top + (ny + 1) * 0.5 * bh]);
        const outerPts = computeOuterOffsetPts(basePts, cx, cy, offsetPx, maskData, w, h);
        drawStrokePolyline(c, outerPts, color);

        // Start dot with stroke order number on the outer arrow
        c.save();
        c.fillStyle = color;
        c.beginPath();
        c.arc(outerPts[0][0], outerPts[0][1], 7.5, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#0b0f19';
        c.font = 'bold 9.5px sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String(idx + 1), outerPts[0][0], outerPts[0][1] + 0.4);
        c.restore();
    });
}

function resetTracingCanvas() {
    session.currentAccuracy = 0;
    session.stepPassed = false;

    if (userStrokeCanvas && userStrokeCtx) {
        userStrokeCtx.clearRect(0, 0, userStrokeCanvas.width, userStrokeCanvas.height);
    }
    if (canvas) {
        drawVisualGuide(canvas.width, canvas.height);
    }
    updateAccuracyUI(0, false);
}

function getPointerXY(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: (ev.clientX - rect.left) * (canvas.width / rect.width),
        y: (ev.clientY - rect.top) * (canvas.height / rect.height)
    };
}

function onPointerDown(ev) {
    if (!canvas || !ctx || !targetMaskCtx || !userStrokeCtx) return;
    isDrawing = true;
    const pt = getPointerXY(ev);
    lastX = pt.x;
    lastY = pt.y;

    const sx = Math.min(canvas.width - 1, Math.max(0, Math.round(pt.x)));
    const sy = Math.min(canvas.height - 1, Math.max(0, Math.round(pt.y)));
    const isNearLetter = targetMaskCtx.getImageData(sx, sy, 1, 1).data[3] > 20;
    const penColor = (typeof getActiveAppTheme === 'function') ? getActiveAppTheme().penInk : '#38bdf8';

    // Stamp an initial dot so taps & marks register immediately
    ctx.save();
    ctx.fillStyle = isNearLetter ? penColor : '#fb7185';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    userStrokeCtx.save();
    userStrokeCtx.fillStyle = '#000000';
    userStrokeCtx.beginPath();
    userStrokeCtx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
    userStrokeCtx.fill();
    userStrokeCtx.restore();
}

function onPointerMove(ev) {
    if (!isDrawing || !canvas || !ctx || !targetMaskCtx || !userStrokeCtx) return;
    const pt = getPointerXY(ev);

    const sx = Math.min(canvas.width - 1, Math.max(0, Math.round(pt.x)));
    const sy = Math.min(canvas.height - 1, Math.max(0, Math.round(pt.y)));
    const isNearLetter = targetMaskCtx.getImageData(sx, sy, 1, 1).data[3] > 20;
    const penColor = (typeof getActiveAppTheme === 'function') ? getActiveAppTheme().penInk : '#38bdf8';

    // 16px visual pen ink on-target, coral-rose (#fb7185) stray warning
    ctx.save();
    ctx.strokeStyle = isNearLetter ? penColor : '#fb7185';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();

    // 18px evaluation stroke width (prevents incomplete outlines from getting inflated 100%)
    userStrokeCtx.save();
    userStrokeCtx.strokeStyle = '#000000';
    userStrokeCtx.lineWidth = 18;
    userStrokeCtx.lineCap = 'round';
    userStrokeCtx.lineJoin = 'round';
    userStrokeCtx.beginPath();
    userStrokeCtx.moveTo(lastX, lastY);
    userStrokeCtx.lineTo(pt.x, pt.y);
    userStrokeCtx.stroke();
    userStrokeCtx.restore();

    lastX = pt.x;
    lastY = pt.y;

    const now = Date.now();
    if (now - lastEvalTime > 120) {
        lastEvalTime = now;
        evaluateShapeSimilarity();
    }
}

function onPointerUp() {
    if (!isDrawing) return;
    isDrawing = false;
    evaluateShapeSimilarity();
}

function evaluateShapeSimilarity() {
    if (!userStrokeCanvas || !userStrokeCtx || !targetPixelSet || !targetCoreSet || totalCorePixels === 0) return;
    const w = userStrokeCanvas.width;
    const h = userStrokeCanvas.height;
    const userData = userStrokeCtx.getImageData(0, 0, w, h).data;

    let matchedCorePixels = 0;
    let strayUserPixels = 0;
    let totalUserPixels = 0;
    let sampleIdx = 0;

    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const userAlpha = userData[(y * w + x) * 4 + 3];
            const isUserInk = userAlpha > 30;
            const isCore = targetCoreSet[sampleIdx] === 1;
            const isInHitZone = targetPixelSet[sampleIdx] === 1;

            if (isUserInk) {
                totalUserPixels++;
                if (isCore) matchedCorePixels++;
                if (!isInHitZone) strayUserPixels++;
            }
            sampleIdx++;
        }
    }

    if (totalUserPixels < 8) {
        updateAccuracyUI(0, false);
        return;
    }

    // Honest coverage: requires >= 90% true core glyph coverage + low stray to earn 100%
    const rawCoreCoverage = matchedCorePixels / Math.max(1, totalCorePixels);
    const linearCoverage = Math.min(1, rawCoreCoverage / 0.90);
    const strayRatio = strayUserPixels / Math.max(1, totalUserPixels);

    // 18% natural corner grace, then linear penalty for lines outside pattern
    const strayPenalty = strayRatio > 0.18 ? (strayRatio - 0.18) * 1.25 : 0;
    let score = Math.round(Math.max(0, Math.min(100, (linearCoverage - strayPenalty) * 100)));

    // Only allow 100% when almost the full pattern is traced cleanly
    if (score === 100 && (rawCoreCoverage < 0.88 || strayRatio > 0.16)) {
        score = 96;
    }

    if (strayRatio > 0.50) {
        score = Math.min(score, 34);
    }

    session.currentAccuracy = score;
    const wasPassed = !!session.stepPassed;
    const passed = score >= 60 && strayRatio <= 0.46 && rawCoreCoverage >= 0.50;
    session.stepPassed = passed;
    if (passed && !wasPassed && typeof triggerHaptic === 'function') {
        triggerHaptic('success');
    }

    updateAccuracyUI(score, passed, strayRatio > 0.46);
}

function updateAccuracyUI(score, passed, tooMessy = false) {
    const badge = document.getElementById('accuracyBadge');
    const bar = document.getElementById('matchMeterBar');
    const txt = document.getElementById('matchMeterText');
    const nextBtn = document.getElementById('nextLetterBtn');
    const nextLbl = document.getElementById('nextLetterLabel');

    if (bar) bar.style.width = `${score}%`;
    if (txt) txt.textContent = `${score}%`;

    if (passed) {
        if (badge) {
            badge.textContent = `Great Match: ${score}% ✓`;
            badge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30';
        }
        if (bar) bar.className = 'h-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] transition-all duration-150';

        const total = session.isSinglePractice ? 1 : (session.activeLevel && session.activeLevel.letterIds ? session.activeLevel.letterIds.length : 1);
        const isLast = session.stepIdx >= total - 1;

        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.className = 'tactile-btn flex-1 py-3 px-4 rounded-xl font-extrabold text-xs bg-gradient-to-r from-indigo-500 to-sky-500 hover:brightness-110 active:scale-95 text-white shadow-lg transition-all flex items-center justify-center gap-1.5';
        }
        if (nextLbl) {
            nextLbl.textContent = session.isSinglePractice
                ? 'Done Practicing'
                : (isLast ? 'Complete Level' : 'Next Letter');
        }
    } else {
        if (badge) {
            badge.textContent = tooMessy
                ? `Off-Target (${score}%) • Stay on Lines`
                : `Accuracy: ${score}% (Goal: 60%)`;
            badge.className = tooMessy
                ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30'
                : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30';
        }
        if (bar) {
            bar.className = tooMessy
                ? 'h-full bg-rose-400 transition-all duration-150'
                : 'h-full bg-amber-400 transition-all duration-150';
        }
        if (nextBtn) {
            nextBtn.disabled = true;
            nextBtn.className = 'flex-1 py-3 px-4 rounded-xl font-extrabold text-xs bg-white/10 text-slate-400 border border-white/10 cursor-not-allowed transition-all flex items-center justify-center gap-1.5';
        }
        if (nextLbl) {
            nextLbl.textContent = 'Trace 60% to Unlock';
        }
    }
}

function toggleGhostMode() {
    session.ghostMode = !session.ghostMode;
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const btn = document.getElementById('ghostToggleBtn');
    const txt = document.getElementById('ghostText');
    const ico = document.getElementById('ghostIcon');

    if (session.ghostMode) {
        if (btn) btn.className = 'tactile-btn text-[11px] font-bold px-2.5 py-1 rounded-xl border bg-amber-500/20 border-amber-400/50 text-amber-300 flex items-center gap-1 transition';
        if (txt) txt.textContent = 'Ghost: On';
        if (ico) ico.textContent = '👻';
    } else {
        if (btn) btn.className = 'tactile-btn text-[11px] font-bold px-2.5 py-1 rounded-xl border bg-white/10 border-white/15 text-slate-200 flex items-center gap-1 transition';
        if (txt) txt.textContent = 'Ghost: Off';
        if (ico) ico.textContent = '👁️';
    }
    resetTracingCanvas();
}

function loadCurrentTraceCard() {
    const total = session.isSinglePractice ? 1 : (session.activeLevel && session.activeLevel.letterIds ? session.activeLevel.letterIds.length : 1);
    const letter = getCurrentLetterObj();
    if (!letter) return;

    const titleEl = document.getElementById('lessonHeaderTitle');
    if (titleEl) {
        titleEl.textContent = session.isSinglePractice
            ? session.activeLevel.title
            : `Level ${session.activeLevel.levelNum} • ${session.activeLevel.title}`;
    }
    const counterEl = document.getElementById('lessonStepCounter');
    if (counterEl) counterEl.textContent = `${session.stepIdx + 1} / ${total}`;

    const progressEl = document.getElementById('lessonProgressBar');
    if (progressEl) progressEl.style.width = `${Math.round(((session.stepIdx + 1) / total) * 100)}%`;

    const glyphEl = document.getElementById('cardLimbuGlyph');
    const glyphBoxEl = document.getElementById('cardLimbuGlyphBox');
    const glyphSvg = getGlyphSvgPath(letter);
    const charLen = letter.char ? letter.char.length : 1;
    if (glyphBoxEl) {
        glyphBoxEl.className = charLen > 2
            ? 'h-11 sm:h-13 min-w-[2.75rem] max-w-[7.5rem] px-2 rounded-2xl bg-slate-950/70 border border-white/15 flex items-center justify-center shrink-0 shadow-inner'
            : 'w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-slate-950/70 border border-white/15 flex items-center justify-center shrink-0 shadow-inner';
    }
    if (glyphEl) {
        if (glyphSvg) {
            glyphEl.className = 'font-limbu text-3xl sm:text-4xl text-amber-300 leading-none';
            glyphEl.innerHTML = `<svg viewBox="0 0 ${glyphSvg.width} ${glyphSvg.height}" class="w-9 h-9 fill-amber-300 inline-block"><path d="${glyphSvg.d}" /></svg>`;
        } else {
            glyphEl.className = charLen >= 5
                ? 'font-limbu text-base sm:text-lg text-amber-300 leading-none whitespace-nowrap'
                : (charLen >= 3
                    ? 'font-limbu text-xl sm:text-2xl text-amber-300 leading-none whitespace-nowrap'
                    : 'font-limbu text-3xl sm:text-4xl text-amber-300 leading-none');
            glyphEl.textContent = letter.char;
        }
    }

    // Top Equivalence Header (Combos for Level 15, Matras for Level 14, Chuk-sak if single practice)
    const matraBar = document.getElementById('traceMatraRelationBar');
    const matraNepali = document.getElementById('matraNepaliText');
    const matraLimbu = document.getElementById('matraLimbuText');
    const isChuk = letter.id && (letter.id.startsWith('c_') || letter.category === 'Chuk-sak Half Letter');
    const curLvlNum = Number(session && session.activeLevel && session.activeLevel.levelNum) || 0;

    if (curLvlNum === 23) {
        // User requested removing the green equivalence bar right below accuracy on Level 23
        if (matraBar) matraBar.classList.add('hidden');
    } else if (letter.comboFormula) {
        if (matraBar) matraBar.classList.remove('hidden');
        if (matraNepali) {
            matraNepali.className = 'font-limbu font-deva text-base sm:text-lg font-extrabold text-amber-200 bg-amber-500/20 px-4 py-1 rounded-xl border border-amber-400/35 whitespace-nowrap inline-flex items-center gap-1.5';
            const chukSvg = (letter.chukId && typeof CHUK_SVG_PATHS !== 'undefined') ? CHUK_SVG_PATHS[letter.chukId] : null;
            if (chukSvg) {
                matraNepali.innerHTML = `<span>${letter.baseChar || ''} +</span><svg viewBox="0 0 ${chukSvg.width} ${chukSvg.height}" class="w-4 h-4 fill-amber-200 inline-block"><path d="${chukSvg.d}" /></svg><span>=</span>`;
            } else {
                matraNepali.textContent = letter.comboFormula;
            }
        }
        if (matraLimbu) {
            matraLimbu.textContent = letter.limbuMatra || `${letter.char} (${letter.deva || ''})`;
        }
    } else if (isChuk) {
        if (matraBar) matraBar.classList.remove('hidden');
        if (matraNepali) {
            matraNepali.className = 'font-limbu font-deva text-sm sm:text-base font-extrabold text-amber-200 bg-amber-500/20 px-4 py-1 rounded-xl border border-amber-400/35 whitespace-nowrap';
            matraNepali.textContent = `${letter.fullLetter || ''} (${letter.fullDeva || ''}) ➔ ${letter.char} (${letter.deva || ''})`;
        }
        if (matraLimbu) {
            matraLimbu.textContent = `चुक्-साक् (${letter.matraName || letter.latin})`;
        }
    } else if (letter.nepaliMatra || letter.limbuMatra) {
        if (matraBar) matraBar.classList.remove('hidden');
        if (matraNepali) {
            matraNepali.className = 'font-deva text-sm sm:text-base font-extrabold text-amber-200 bg-amber-500/20 px-4 py-1 rounded-xl border border-amber-400/35 whitespace-nowrap';
            matraNepali.textContent = letter.nepaliMatra || letter.deva || '';
        }
        if (matraLimbu) matraLimbu.textContent = letter.limbuMatra || '';
    } else {
        if (matraBar) matraBar.classList.add('hidden');
    }

    const latinEl = document.getElementById('cardLatinSound');
    if (latinEl) latinEl.textContent = letter.latin;

    const devaEl = document.getElementById('cardDevaSound');
    if (devaEl) devaEl.textContent = letter.deva;

    const hintEl = document.getElementById('cardPhoneticHint');
    if (hintEl) {
        if (letter.comboFormula) {
            const cleanFormula = letter.comboFormula.replace(/\s*=\s*$/, '');
            hintEl.textContent = `${cleanFormula} • Trace ${letter.char} (${letter.latin})`;
        } else if (isChuk) {
            hintEl.textContent = `Chuk-sak • 8 Half Letters (${letter.matraName || letter.latin})`;
        } else if (letter.nepaliMatra) {
            hintEl.textContent = `Saknam • 8 Matras (${letter.matraName || letter.latin})`;
        } else if (letter.category && (letter.category.startsWith('Speaking') || letter.category.includes('Conversation') || letter.category.includes('Language'))) {
            hintEl.textContent = `🗣️ Say Aloud: "${letter.latin}" (${letter.deva || ''})`;
        } else if (letter.category && (letter.category.startsWith('Full Words') || letter.category.includes('Nepali → Sirijonga'))) {
            hintEl.textContent = `${letter.category} • Trace ${letter.deva || ''}`;
        } else {
            hintEl.textContent = `${letter.row ? 'Row ' + letter.row + ' • ' : ''}${letter.category || 'Consonant'}`;
        }
    }

    const chartBtn = document.getElementById('traceChukChartToggleBtn');
    if (chartBtn) {
        if (isChuk) {
            chartBtn.classList.remove('hidden');
            chartBtn.classList.add('inline-flex');
        } else {
            chartBtn.classList.add('hidden');
            chartBtn.classList.remove('inline-flex');
            const chartBox = document.getElementById('traceChukChartBox');
            if (chartBox) chartBox.classList.add('hidden');
        }
    }

    const emojiEl = document.getElementById('cardPictureEmoji');
    if (emojiEl) emojiEl.textContent = letter.emoji || '✦';

    const anchorLimbuEl = document.getElementById('cardAnchorLimbu');
    if (anchorLimbuEl) anchorLimbuEl.textContent = letter.wordLimbu || letter.char;

    const anchorLatinEl = document.getElementById('cardAnchorLatin');
    if (anchorLatinEl) anchorLatinEl.textContent = letter.wordLatin || letter.latin;

    const anchorMeaningEl = document.getElementById('cardAnchorMeaning');
    if (anchorMeaningEl) {
        anchorMeaningEl.textContent = letter.matraName ? `Limbu: ${letter.matraName}` : (letter.meaning || '');
    }

    setTimeout(() => {
        if (session && (session.isSinglePractice || (session.activeLevel && session.activeLevel.type === 'trace'))) {
            initTracingBuffers();
        }
    }, 25);

    if (typeof scheduleAutoPronounceItem === 'function') {
        scheduleAutoPronounceItem(letter, 140);
    }
}

function advanceTraceStep() {
    if (!session.stepPassed) return;
    if (typeof triggerHaptic === 'function') triggerHaptic('light');

    const currentLetter = getCurrentLetterObj();
    if (currentLetter && !progress.masteredChars.includes(currentLetter.id)) {
        progress.masteredChars.push(currentLetter.id);
    }
    session.stepAccuracies.push(session.currentAccuracy);
    saveProgress();

    if (session.isSinglePractice) {
        playTone(523.25, 'success');
        showToast(`Practiced ${currentLetter.latin} (${currentLetter.char})!`, '✓');
        closeLessonModal();
        return;
    }

    const total = session.activeLevel.letterIds.length;
    if (session.stepIdx < total - 1) {
        session.stepIdx++;
        const stepPct = Math.round((session.stepIdx / total) * 100);
        const lvlNum = Number(session.activeLevel && session.activeLevel.levelNum) || 1;
        const levelKey = 'level_' + lvlNum;
        if (!progress.levelCompletionMap) progress.levelCompletionMap = {};
        const nextLevelPct = Math.max(Number(progress.levelCompletionMap[levelKey]) || 0, stepPct);
        progress.levelCompletionMap[levelKey] = nextLevelPct;
        progress.levelProgress = stepPct;
        try {
            const authUid = (typeof window !== 'undefined' && window.firebase && window.firebase.auth && window.firebase.auth().currentUser && window.firebase.auth().currentUser.uid) || null;
            if (authUid && typeof recordUserProgress === 'function') {
                recordUserProgress(authUid, {
                    progressPct: stepPct,
                    levelKey: levelKey,
                    levelPct: nextLevelPct
                });
            }
        } catch (e) { }
        loadCurrentTraceCard();
    } else {
        const avgAcc = session.stepAccuracies.reduce((a, b) => a + b, 0) / Math.max(1, session.stepAccuracies.length);
        const stars = avgAcc >= 85 ? 3 : (avgAcc >= 72 ? 2 : 1);
        completeLevelWithStars(stars, 40, `Average tracing accuracy: ${Math.round(avgAcc)}%`);
    }
}

function startSingleLetterPractice(item) {
    session.activeLevel = {
        type: 'trace',
        title: `${item.latin} (${item.deva}) Practice`,
        singleItem: item
    };
    session.isSinglePractice = true;
    session.stepIdx = 0;
    session.stepAccuracies = [];

    const chartModal = document.getElementById('chartModal');
    if (chartModal) chartModal.classList.add('hidden');

    const modal = document.getElementById('lessonModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.setProperty('display', 'flex', 'important');
    }
    showLessonWorkspace('tracingWorkspace');
    loadCurrentTraceCard();
}

function toggleTraceChukChart() {
    const box = document.getElementById('traceChukChartBox');
    if (!box) return;
    box.classList.toggle('hidden');
}
if (typeof window !== 'undefined') window.toggleTraceChukChart = toggleTraceChukChart;

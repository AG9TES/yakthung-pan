/**
 * Yakthung Pan • Audio Engine & Sound Orchestrator
 * Checks audio/<id>.mp3 for authentic voice recording;
 * Falls back to built-in harmonic Web Audio chimes & SpeechSynthesis.
 */

let audioCtx = null;

function playTone(freq = 330, mode = 'note') {
    try {
        if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) audioCtx = new AC();
        }
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;
        if (mode === 'note') {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.24, now + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.44);
        } else if (mode === 'success') {
            [523.25, 659.25, 783.99].forEach((f, i) => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.type = 'sine';
                o.frequency.setValueAtTime(f, now + i * 0.08);
                g.gain.setValueAtTime(0.001, now + i * 0.08);
                g.gain.linearRampToValueAtTime(0.18, now + i * 0.08 + 0.02);
                g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
                o.connect(g);
                g.connect(audioCtx.destination);
                o.start(now + i * 0.08);
                o.stop(now + i * 0.08 + 0.32);
            });
        } else if (mode === 'error') {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sawtooth';
            o.frequency.setValueAtTime(165, now);
            o.frequency.linearRampToValueAtTime(125, now + 0.22);
            g.gain.setValueAtTime(0.14, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
            o.connect(g);
            g.connect(audioCtx.destination);
            o.start(now);
            o.stop(now + 0.25);
        }
    } catch (e) {
        console.warn('Audio tone error:', e);
    }
}

function audioSlugify(str) {
    return String(str || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 60);
}

const SPEAK_PHRASE_MP3_MAP = {
    'sewaro': 'speak_sewaro',
    'nogen': 'speak_nogen',
    'nubaro, nogen': 'speak_nubaro_nogen',
    'nubaro nogen': 'speak_nubaro_nogen',
    'yakthung pan': 'speak_yakthung_pan',
    'chwa': 'speak_chwa',
    'chwa thung-e': 'speak_chwa_thung_e',
    'chwa thung e': 'speak_chwa_thung_e',
    'chwa pi-e': 'speak_chwa_pi_e',
    'chyabrung': 'speak_chyabrung',
    'kusang nuba': 'speak_kusang_nuba',
    'kusang nuba?': 'speak_kusang_nuba',
    'sewaro! kusang nuba?': 'speak_sewaro_kusang_nuba',
    'sewaro, kusang nuba': 'speak_sewaro_kusang_nuba',
    'nuba!': 'speak_nuba',
    'nuba': 'speak_nuba',
    'anga ming yakthung ai. khene ming the?': 'speak_anga_ming_yakthung_ai'
};

function speakViaNativeOrBrowser(text, lang = 'ne-NP', freq = 380, skipChime = false) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
        if (!skipChime) playTone(freq, 'note');
        return;
    }

    // Native Android TextToSpeech bridge (works reliably inside Android APK WebView!)
    if (typeof window !== 'undefined' && window.AndroidNativeTTS && typeof window.AndroidNativeTTS.speak === 'function') {
        try {
            window.AndroidNativeTTS.speak(cleanText, lang || 'ne-NP');
            return;
        } catch (e) {}
    }

    if (!skipChime) playTone(freq, 'note');
    try {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(cleanText);
            const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
            const preferred = voices.find(v => /ne[-_]NP/i.test(v.lang))
                || voices.find(v => /hi[-_]IN/i.test(v.lang))
                || null;
            if (preferred) utter.voice = preferred;
            utter.lang = preferred ? preferred.lang : (lang || 'ne-NP');
            utter.rate = 0.88;
            window.speechSynthesis.speak(utter);
        }
    } catch (e) {}
}

function speakText(text, lang = 'ne-NP', freq = 380) {
    const raw = String(text || '').trim();
    const mappedId = SPEAK_PHRASE_MP3_MAP[raw.toLowerCase()];
    if (mappedId && typeof AudioSystem !== 'undefined' && !AudioSystem.missingSet.has(mappedId)) {
        AudioSystem.playAudioFileId(mappedId, () => speakViaNativeOrBrowser(raw, lang, freq, false));
        return;
    }
    speakViaNativeOrBrowser(raw, lang, freq, false);
}

var AudioSystem = {
    audioFolder: 'audio/',
    activeAudio: null,
    audioCache: new Map(),
    missingSet: new Set(),
    playTone: playTone,

    resolveAudioId(item) {
        if (!item || typeof item !== 'object') return '';
        if (item.id) return String(item.id);
        if (item.targetLatin || item.targetDeva || (item.ruleTitle && item.answer)) {
            return 'sak_' + audioSlugify(item.targetLatin || item.targetDeva || item.answer);
        }
        if (item.pronounce || item.wordLatin || item.latin || item.english) {
            return 'phrase_' + audioSlugify(item.pronounce || item.wordLatin || item.latin || item.english);
        }
        return '';
    },

    playAudioFileId(id, onFailure) {
        if (!id || this.missingSet.has(id)) {
            if (onFailure) onFailure();
            return;
        }
        if (this.activeAudio) {
            try {
                this.activeAudio.pause();
                this.activeAudio.currentTime = 0;
            } catch (e) {}
        }
        let audio = this.audioCache.get(id);
        if (!audio) {
            audio = new Audio(`${this.audioFolder}${id}.mp3`);
            this.audioCache.set(id, audio);
        }
        this.activeAudio = audio;
        try { audio.currentTime = 0; } catch (e) {}

        let handled = false;
        const triggerFail = () => {
            if (handled) return;
            handled = true;
            this.missingSet.add(id);
            this.audioCache.delete(id);
            if (onFailure) onFailure();
        };

        audio.onerror = triggerFail;
        const p = audio.play();
        if (p !== undefined) {
            p.catch(() => triggerFail());
        }
    },

    playItem(itemOrId, fallbackFreq) {
        let id = '';
        let freq = fallbackFreq || 330;
        let textFallback = '';
        let item = null;

        if (typeof itemOrId === 'string') {
            id = itemOrId;
            item = (typeof getLetterById === 'function') ? getLetterById(id) : null;
            if (item) {
                freq = item.freq || freq;
                textFallback = item.devaBase || item.deva || item.latin || '';
            }
        } else if (itemOrId && typeof itemOrId === 'object') {
            item = itemOrId;
            id = this.resolveAudioId(item);
            freq = item.freq || freq;
            textFallback = item.devaBase || item.deva || item.pronounce || item.targetDeva || item.latin || '';
        }

        const fallbackChime = () => {
            speakViaNativeOrBrowser(textFallback, 'ne-NP', freq, false);
        };

        if (!id) {
            fallbackChime();
            return;
        }

        // 1. HIGHEST PRIORITY: Authentic user-recorded custom voice from Voice Studio
        if (typeof CustomAudioStore !== 'undefined' && CustomAudioStore.has(id)) {
            const customUrl = CustomAudioStore.getUrl(id);
            if (customUrl) {
                if (this.activeAudio) {
                    try {
                        this.activeAudio.pause();
                        this.activeAudio.currentTime = 0;
                    } catch (e) {}
                }
                const customAudio = new Audio(customUrl);
                this.activeAudio = customAudio;
                customAudio.currentTime = 0;
                const p = customAudio.play();
                if (p !== undefined) {
                    p.catch(err => {
                        console.warn('[AudioSystem] Error playing custom voice, using fallback:', err);
                        fallbackChime();
                    });
                }
                return;
            }
        }

        // 2. SECOND PRIORITY: Neural Voice MP3 file from audio/<id>.mp3
        this.playAudioFileId(id, fallbackChime);
    }
};

function speakCurrentCharacter() {
    const letter = getCurrentLetterObj();
    if (letter) {
        AudioSystem.playItem(letter);
    }
}

function cancelAutoPronounceItem() {
    if (typeof session !== 'undefined' && session && session.autoSpeakTimer) {
        clearTimeout(session.autoSpeakTimer);
        session.autoSpeakTimer = null;
    }
}

function scheduleAutoPronounceItem(item, delayMs = 140) {
    cancelAutoPronounceItem();
    if (!item || typeof AudioSystem === 'undefined' || typeof AudioSystem.playItem !== 'function') return;
    if (typeof session === 'undefined' || !session) return;
    session.autoSpeakTimer = setTimeout(() => {
        session.autoSpeakTimer = null;
        try {
            const modal = typeof document !== 'undefined' ? document.getElementById('lessonModal') : null;
            if (modal && modal.classList && modal.classList.contains('hidden')) return;
        } catch (e) {}
        AudioSystem.playItem(item, 440);
    }, delayMs);
}
if (typeof window !== 'undefined') {
    window.cancelAutoPronounceItem = cancelAutoPronounceItem;
    window.scheduleAutoPronounceItem = scheduleAutoPronounceItem;
}


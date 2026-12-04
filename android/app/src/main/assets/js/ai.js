/**
 * Yakthung Pan • Hybrid AI Tutor & Phedape Limbu Translator (js/ai.js)
 * Features:
 * 1. Offline-first Phedape Limbu Lexicon & Curriculum Knowledge Engine (Zero API key needed).
 * 2. Bidirectional Romanized Phonetic <-> Sirijonga Script Transliterator + Syllable Analyzer.
 * 3. Conversational Tutor (teaches script rules, translates phrases, breaks down letters, quizzes).
 * 4. Optional Live Gemini AI Mode (uses user/admin-configured Gemini API key, with offline fallback).
 */

const AI_SETTINGS_KEY = 'yakthung_ai_settings_v1';
const AI_HISTORY_KEY = 'yakthung_ai_history_v1';

// Core phonetic mappings for Sirijonga Transliteration
const ROMAN_ONSETS = [
    ['chh', '\u1907', 'छ', 'Chha'],
    ['kh',  '\u1902', 'ख', 'Kha'],
    ['gh',  '\u1904', 'घ', 'Gha'],
    ['ng',  '\u1905', 'ङ', 'Nga'],
    ['ch',  '\u1906', 'च', 'Cha'],
    ['th',  '\u190c', 'थ', 'Tha'],
    ['dh',  '\u190e', 'ध', 'Dha'],
    ['ph',  '\u1911', 'फ', 'Pha'],
    ['bh',  '\u1913', 'भ', 'Bha'],
    ['sh',  '\u1919', 'श', 'Sha'],
    ['k',   '\u1901', 'क', 'Ka'],
    ['g',   '\u1903', 'ग', 'Ga'],
    ['j',   '\u1908', 'ज', 'Ja'],
    ['t',   '\u190b', 'त', 'Ta'],
    ['d',   '\u190d', 'द', 'Da'],
    ['n',   '\u190f', 'न', 'Na'],
    ['p',   '\u1910', 'प', 'Pa'],
    ['b',   '\u1912', 'ब', 'Ba'],
    ['m',   '\u1914', 'म', 'Ma'],
    ['y',   '\u1915', 'य', 'Ya'],
    ['r',   '\u1916', 'र', 'Ra'],
    ['l',   '\u1917', 'ल', 'La'],
    ['w',   '\u1918', 'व', 'Wa'],
    ['v',   '\u1918', 'व', 'Wa'],
    ['s',   '\u191b', 'स', 'Sa'],
    ['h',   '\u191c', 'ह', 'Ha']
];

const ROMAN_MATRAS = [
    ['aa', '\u1920', 'ा', 'Amma'],
    ['ai', '\u1924', 'ै', 'Ainu'],
    ['au', '\u1926', 'ौ', 'Tumbo'],
    ['ae', '\u1927', 'े़', 'Pechwa'],
    ['i',  '\u1921', 'ि', 'Iksu'],
    ['u',  '\u1922', 'ु', 'Uksu'],
    ['e',  '\u1923', 'े', 'Ettu'],
    ['o',  '\u1925', 'ो', 'Tumo'],
    ['a',  '',       '',  'Inherent a']
];

const ROMAN_CODAS = [
    ['ng', '\u1931', 'ङ्', 'Chuk-ng'],
    ['k',  '\u1930', 'क्', 'Chuk-k'],
    ['t',  '\u1933', 'त्', 'Chuk-t'],
    ['n',  '\u1934', 'न्', 'Chuk-n'],
    ['p',  '\u1935', 'प्', 'Chuk-p'],
    ['m',  '\u1936', 'म्', 'Chuk-m'],
    ['r',  '\u1937', 'र्', 'Chuk-r'],
    ['l',  '\u1938', 'ल्', 'Chuk-l']
];

const LIMBU_CHAR_TO_LATIN = {
    '\u1900': 'a', '\u1901': 'ka', '\u1902': 'kha', '\u1903': 'ga', '\u1904': 'gha',
    '\u1905': 'nga', '\u1906': 'cha', '\u1907': 'chha', '\u1908': 'ja', '\u1909': 'jha',
    '\u190b': 'ta', '\u190c': 'tha', '\u190d': 'da', '\u190e': 'dha', '\u190f': 'na',
    '\u1910': 'pa', '\u1911': 'pha', '\u1912': 'ba', '\u1913': 'bha', '\u1914': 'ma',
    '\u1915': 'ya', '\u1916': 'ra', '\u1917': 'la', '\u1918': 'wa', '\u1919': 'sha',
    '\u191a': 'ssa', '\u191b': 'sa', '\u191c': 'ha',
    '\u1920': 'aa', '\u1921': 'i', '\u1922': 'u', '\u1923': 'e',
    '\u1924': 'ai', '\u1925': 'o', '\u1926': 'au', '\u1927': 'ae',
    '\u1929': 'ya', '\u192a': 'ra', '\u192b': 'wa',
    '\u1930': 'k', '\u1931': 'ng', '\u1933': 't', '\u1934': 'n',
    '\u1935': 'p', '\u1936': 'm', '\u1937': 'r', '\u1938': 'l',
    '\u1939': "'", '\u193a': ':', '\u193b': '',
    '\u1946': '0', '\u1947': '1', '\u1948': '2', '\u1949': '3', '\u194a': '4',
    '\u194b': '5', '\u194c': '6', '\u194d': '7', '\u194e': '8', '\u194f': '9'
};

const LIMBU_MATRA_SIGNS = new Set(['\u1920', '\u1921', '\u1922', '\u1923', '\u1924', '\u1925', '\u1926', '\u1927']);
const LIMBU_CONSONANTS_SET = new Set([
    '\u1900', '\u1901', '\u1902', '\u1903', '\u1904', '\u1905', '\u1906', '\u1907',
    '\u1908', '\u190b', '\u190c', '\u190d', '\u190e', '\u190f', '\u1910', '\u1911',
    '\u1912', '\u1913', '\u1914', '\u1915', '\u1916', '\u1917', '\u1918', '\u1919',
    '\u191b', '\u191c'
]);
const KHANIN_DIGITS = ['\u1946', '\u1947', '\u1948', '\u1949', '\u194a', '\u194b', '\u194c', '\u194d', '\u194e', '\u194f'];

// Built-in Phedape Limbu Phrasebook & Dictionary (anchors both offline AI and Gemini RAG context)
const AI_PHRASEBOOK = [
    { english: 'hello', aliases: ['hi', 'greetings', 'namaste', 'namaskar', 'good morning', 'sewaro'], limbu: '\u191b\u1923\u1918\u1920\u1916\u1925', latin: 'Sewaro', deva: 'सेवारो / नमस्कार', nepali: 'नमस्कार / सेवारो', note: 'Traditional respectful Limbu greeting used anytime of day.' },
    { english: 'thank you', aliases: ['thanks', 'gratitude', 'dhanyabad', 'nogen'], limbu: '\u190f\u1925\u1903\u1923\u1934', latin: 'Nogen', deva: 'नोगेन / धन्यवाद', nepali: 'धन्यवाद', note: 'Polite expression of gratitude.' },
    { english: 'how are you', aliases: ['how are you?', 'sanchai hunuhuncha', 'kusang nuba'], limbu: '\u1901\u1922\u191b\u1931 \u190f\u1922\u1912\u1920?', latin: 'Kusang nuba?', deva: 'कुसाङ नुबा?', nepali: 'सन्चै हुनुहुन्छ?', note: 'Common Phedape well-being greeting.' },
    { english: 'i am fine', aliases: ['i am well', 'fine', 'good', 'well', 'sanchai chhu', 'nubaro'], limbu: '\u190f\u1922\u1912\u1920\u1916\u1925', latin: 'Nubaro', deva: 'नुबारो', nepali: 'मलाई सन्चै छ', note: 'Natural reply when someone asks "Kusang nuba?".' },
    { english: 'limbu language', aliases: ['yakthung language', 'yakthung pan', 'limbu'], limbu: '\u1915\u1930\u190c\u1922\u1931 \u1910\u1920\u1934', latin: 'Yakthung Pan', deva: 'याक्थुङ पान', nepali: 'लिम्बु भाषा', note: 'Literally the speech/language of the Yakthung (Limbu) people.' },
    { english: 'my friend', aliases: ['friend', 'companion', 'sathi', 'kam', 'anga kam'], limbu: '\u1900\u1931\u1903\u1920 \u1901\u1920\u1936', latin: 'Anga Kam', deva: 'आङगा काम', nepali: 'मेरो साथी', note: 'Anga = I/My, Kam = Friend.' },
    { english: 'drink water', aliases: ['water', 'pani', 'wa', 'wa thung-e'], limbu: '\u1918\u1920 \u190c\u1922\u1931\u1900\u1923', latin: 'Wa Thung-e', deva: 'वा थुङए', nepali: 'पानी पिउनुहोस्', note: 'Wa = Water, Thung-e = Drink.' },
    { english: 'eat food', aliases: ['eat rice', 'food', 'rice', 'meal', 'khana', 'cha cho-e'], limbu: '\u1906\u1920 \u1906\u1925\u1900\u1923', latin: 'Cha Cho-e', deva: 'चा चोए', nepali: 'खाना खानुहोस्', note: 'Cha = Cooked rice/food, Cho-e = Eat.' },
    { english: 'speak limbu', aliases: ['speak yakthung', 'talk', 'pan pa-e'], limbu: '\u1915\u1930\u190c\u1922\u1931 \u1910\u1920\u1934 \u1910\u1920\u1900\u1923', latin: 'Yakthung Pan Pa-e', deva: 'याक्थुङ पान पाए', nepali: 'लिम्बु भाषा बोल्नुहोस्', note: 'Pan = Language, Pa-e = Speak.' },
    { english: 'mother', aliases: ['mom', 'aama', 'ama', 'amma'], limbu: '\u1900\u1920\u1936\u1914\u1920', latin: 'Amma', deva: 'आम्मा', nepali: 'आमा', note: 'Warm family word for mother.' },
    { english: 'father', aliases: ['dad', 'baba', 'buwa', 'amba'], limbu: '\u1900\u1920\u1936\u1912\u1920', latin: 'Amba', deva: 'आम्बा', nepali: 'बुबा', note: 'Respectful word for father.' },
    { english: 'child', aliases: ['kid', 'son', 'daughter', 'chhang'], limbu: '\u1907\u1920\u1931', latin: 'Chhang', deva: 'छाङ', nepali: 'बच्चा / सन्तान', note: 'Means child or offspring.' },
    { english: 'house', aliases: ['home', 'ghar', 'him', 'my home', 'anga him'], limbu: '\u191c\u1921\u1936', latin: 'Him', deva: 'हिम', nepali: 'घर', note: 'Anga Him = My house.' },
    { english: 'sun', aliases: ['sunshine', 'day', 'gham', 'nam'], limbu: '\u190f\u1920\u1936', latin: 'Nam', deva: 'नाम', nepali: 'घाम / सूर्य', note: 'Sun or sunlight.' },
    { english: 'moon', aliases: ['chandrama', 'laba'], limbu: '\u1917\u1920\u1912\u1920', latin: 'Laba', deva: 'लाबा', nepali: 'चन्द्रमा', note: 'Means Moon.' },
    { english: 'flower', aliases: ['blossom', 'phul', 'phung'], limbu: '\u1911\u1922\u1931', latin: 'Phung', deva: 'फुङ', nepali: 'फूल', note: 'Flower or blossom.' },
    { english: 'soil', aliases: ['earth', 'land', 'mato', 'kham'], limbu: '\u1902\u1920\u1936', latin: 'Kham', deva: 'खाम', nepali: 'माटो', note: 'Soil, ground, or earth.' },
    { english: 'fish', aliases: ['machha', 'nga'], limbu: '\u1905\u1920', latin: 'Nga', deva: 'ङा', nepali: 'माछा', note: 'Means fish.' },
    { english: 'meat', aliases: ['feast', 'masu', 'sha'], limbu: '\u1919\u1920', latin: 'Sha', deva: 'शा', nepali: 'मासु', note: 'Meat.' },
    { english: 'king', aliases: ['sovereign', 'leader', 'raja', 'hang'], limbu: '\u191c\u1920\u1931', latin: 'Hang', deva: 'हाङ', nepali: 'राजा / शासक', note: 'Historical honorific meaning King or Ruler.' },
    { english: 'spirit', aliases: ['deity', 'god', 'divine', 'mang'], limbu: '\u1914\u1920\u1931', latin: 'Mang', deva: 'माङ', nepali: 'देवता / शक्ति', note: 'Sacred Limbu term for deity/spirit (e.g. Tagera Ningwaphuma).' },
    { english: 'harvest', aliases: ['paddy', 'rice crop', 'dhan'], limbu: '\u190e\u1920\u190f', latin: 'Dhan', deva: 'धान', nepali: 'धान', note: 'Harvest / paddy grain.' },
    { english: 'horn', aliases: ['peak', 'hilltop', 'tang'], limbu: '\u190b\u1920\u1931', latin: 'Tang', deva: 'ताङ', nepali: 'सिङ / चुचुरो', note: 'Horn or mountain peak.' },
    { english: 'drum', aliases: ['chyabrung', 'ke', 'music'], limbu: '\u1906\u1929\u1920\u1912\u192a\u1922\u1931', latin: 'Chyabrung', deva: 'च्याब्रुङ', nepali: 'च्याब्रुङ', note: 'Sacred two-headed Phedape traditional drum (Ke).' },
    { english: 'mundhum', aliases: ['scripture', 'oral tradition', 'wisdom'], limbu: '\u1914\u1922\u1934\u190e\u1922\u1936', latin: 'Mundhum', deva: 'मुन्धुम', nepali: 'मुन्धुम', note: 'Ancient Limbu oral scripture and spiritual tradition.' },
    { english: 'sirijonga', aliases: ['script', 'alphabet', 'pioneer'], limbu: '\u191b\u1921\u1916\u1921\u1908\u1931\u1903\u1920', latin: 'Sirijonga', deva: 'सिरिजङ्गा', nepali: 'सिरिजङ्गा लिपि', note: 'The traditional script revived and taught by Te-ongsi Sirijonga Xin Thebe.' },
    { english: 'i', aliases: ['me', 'my', 'ma', 'mero', 'anga'], limbu: '\u1900\u1931\u1903\u1920', latin: 'Anga', deva: 'आङगा', nepali: 'म / मेरो', note: 'First-person pronoun (I / me).' },
    { english: 'you', aliases: ['timi', 'tapai', 'khene'], limbu: '\u1902\u1923\u190f\u1923', latin: 'Khene', deva: 'खेने', nepali: 'तिमी / तपाईं', note: 'Second-person singular pronoun (you).' },
    { english: 'one', aliases: ['1', 'ek', 'thik'], limbu: '\u1947 (\u190c\u1921\u1930)', latin: 'Thik (1)', deva: 'थिक् (१)', nepali: 'एक', note: 'Khanin numeral 1.' },
    { english: 'two', aliases: ['2', 'dui', 'net'], limbu: '\u1948 (\u190f\u1923\u1933)', latin: 'Net (2)', deva: 'नेत् (२)', nepali: 'दुई', note: 'Khanin numeral 2.' },
    { english: 'three', aliases: ['3', 'tin', 'sum'], limbu: '\u1949 (\u191b\u1922\u1936)', latin: 'Sum (3)', deva: 'सुम् (३)', nepali: 'तीन', note: 'Khanin numeral 3.' },
    { english: 'four', aliases: ['4', 'char', 'li'], limbu: '\u194a (\u1917\u1921)', latin: 'Li (4)', deva: 'लि (४)', nepali: 'चार', note: 'Khanin numeral 4.' },
    { english: 'five', aliases: ['5', 'pach', 'nga'], limbu: '\u194b (\u1905\u1920)', latin: 'Nga (5)', deva: 'ङा (५)', nepali: 'पाँच', note: 'Khanin numeral 5.' },
    { english: 'ten', aliases: ['10', 'das', 'thiboong'], limbu: '\u1947\u1946 (\u190c\u1921\u1912\u1922\u1931)', latin: 'Thiboong (10)', deva: 'थिबुङ (१०)', nepali: 'दस', note: 'Khanin numeral 10.' },
    { english: 'hundred', aliases: ['100', 'say', 'ek saya', 'thibongpha'], limbu: '\u1947\u1946\u1946', latin: 'Thibong-pha (100)', deva: '१००', nepali: 'एक सय', note: 'Khanin numeral 100.' }
];

let aiState = {
    initialized: false,
    mode: 'chat', // 'chat' | 'translate'
    direction: 'en-to-lim', // 'en-to-lim' | 'lim-to-en'
    translateInput: '',
    messages: [],
    isBusy: false,
    showSettings: false,
    apiKey: '',
    proxyUrl: '',
    model: 'gemini-2.5-flash',
    lastLiveError: ''
};

function escapeAiHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function loadAiSettings() {
    if (aiState.initialized) return;
    aiState.initialized = true;
    try {
        const raw = localStorage.getItem(AI_SETTINGS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            aiState.apiKey = String(parsed.apiKey || '').trim();
            aiState.proxyUrl = String(parsed.proxyUrl || '').trim();
            aiState.model = parsed.model || 'gemini-2.5-flash';
        }
        const histRaw = localStorage.getItem(AI_HISTORY_KEY);
        if (histRaw) {
            const msgs = JSON.parse(histRaw);
            if (Array.isArray(msgs) && msgs.length) {
                aiState.messages = msgs.slice(-30);
            }
        }
    } catch (e) {}
}

function saveAiSettingsLocal() {
    try {
        localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify({
            apiKey: aiState.apiKey,
            proxyUrl: aiState.proxyUrl,
            model: aiState.model
        }));
    } catch (e) {}
}

function saveAiHistory() {
    try {
        localStorage.setItem(AI_HISTORY_KEY, JSON.stringify(aiState.messages.slice(-30)));
    } catch (e) {}
}

/**
 * Converts a single Romanized syllable word (e.g. "sewaro", "yakthung", "kaa") into Sirijonga Limbu script.
 */
function transliterateWordToLimbu(word) {
    if (!word) return '';
    if (/^\d+$/.test(word)) {
        return word.split('').map(d => KHANIN_DIGITS[Number(d)] || d).join('');
    }
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    if (!clean) return word;

    let i = 0;
    let out = '';

    while (i < clean.length) {
        // 1. Check Consonant Onset
        let onset = null;
        for (const entry of ROMAN_ONSETS) {
            if (clean.startsWith(entry[0], i)) {
                onset = entry;
                break;
            }
        }

        if (onset) {
            i += onset[0].length;
            // Check trailing vowel/matra after consonant
            let matra = null;
            for (const m of ROMAN_MATRAS) {
                if (clean.startsWith(m[0], i)) {
                    matra = m;
                    break;
                }
            }
            if (matra) {
                out += onset[1] + matra[1];
                i += matra[0].length;
                // Check if next consonant is a coda (either at end of word OR followed directly by another consonant)
                if (i < clean.length) {
                    for (const coda of ROMAN_CODAS) {
                        if (clean.startsWith(coda[0], i)) {
                            const afterIdx = i + coda[0].length;
                            const nextIsVowel = afterIdx < clean.length && 'aeiou'.includes(clean[afterIdx]);
                            if (!nextIsVowel) {
                                out += coda[1];
                                i = afterIdx;
                            }
                            break;
                        }
                    }
                }
            } else {
                // Consonant at end of word or before another consonant without vowel -> Chuk-sak final if available, else consonant + Sa-i
                let matchedCoda = false;
                for (const coda of ROMAN_CODAS) {
                    if (coda[0] === onset[0]) {
                        out += coda[1];
                        matchedCoda = true;
                        break;
                    }
                }
                if (!matchedCoda) {
                    out += onset[1];
                }
            }
            continue;
        }

        // 2. Standalone Vowel (\u1900 + optional matra)
        let vowelMatched = null;
        for (const m of ROMAN_MATRAS) {
            if (clean.startsWith(m[0], i)) {
                vowelMatched = m;
                break;
            }
        }
        if (vowelMatched) {
            out += '\u1900' + vowelMatched[1];
            i += vowelMatched[0].length;
            if (i < clean.length) {
                for (const coda of ROMAN_CODAS) {
                    if (clean.startsWith(coda[0], i)) {
                        const afterIdx = i + coda[0].length;
                        const nextIsVowel = afterIdx < clean.length && 'aeiou'.includes(clean[afterIdx]);
                        if (!nextIsVowel) {
                            out += coda[1];
                            i = afterIdx;
                        }
                        break;
                    }
                }
            }
            continue;
        }

        // Fallback single character
        out += clean[i];
        i += 1;
    }

    return out;
}

function transliterateRomanToLimbu(text) {
    if (!text) return '';
    return String(text).split(/(\s+|[.,!?;:\-]+)/).map(tok => {
        if (!tok || /^\s+$/.test(tok) || /^[.,!?;:\-]+$/.test(tok)) return tok;
        return transliterateWordToLimbu(tok);
    }).join('');
}

function transliterateLimbuToRoman(text) {
    if (!text) return '';
    const chars = Array.from(text);
    let out = '';
    for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const next = chars[i + 1];
        if (LIMBU_CONSONANTS_SET.has(ch)) {
            const base = LIMBU_CHAR_TO_LATIN[ch] || '';
            if (next && LIMBU_MATRA_SIGNS.has(next)) {
                const stem = (ch === '\u1900') ? '' : (base.endsWith('a') ? base.slice(0, -1) : base);
                out += stem + (LIMBU_CHAR_TO_LATIN[next] || '');
                i++;
            } else if (next === '\u193b') {
                // Sa-i halanta kills inherent vowel
                out += base.endsWith('a') ? base.slice(0, -1) : base;
                i++;
            } else {
                out += base;
            }
        } else if (LIMBU_CHAR_TO_LATIN[ch] !== undefined) {
            out += LIMBU_CHAR_TO_LATIN[ch];
        } else {
            out += ch;
        }
    }
    return out;
}

function containsLimbuScript(text) {
    return /[\u1900-\u194f]/.test(String(text || ''));
}

/**
 * Searches AI_PHRASEBOOK + all curriculum arrays for matching translations or items.
 */
function searchYakthungKnowledge(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    const results = [];
    const seen = new Set();

    const addMatch = (score, obj) => {
        const key = `${obj.limbu}|${obj.latin}`.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        results.push({ score, ...obj });
    };

    // 1. Check curated phrasebook
    for (const entry of AI_PHRASEBOOK) {
        const eng = entry.english.toLowerCase();
        const lat = entry.latin.toLowerCase();
        const nep = (entry.nepali || '').toLowerCase();
        const aliases = (entry.aliases || []).map(a => a.toLowerCase());
        let score = 0;
        if (q === eng || q === lat || q === entry.limbu || aliases.includes(q)) score = 100;
        else if (eng.includes(q) || lat.includes(q) || aliases.some(a => a.includes(q) || (q.length >= 3 && q.includes(a)))) score = 75;
        else if (nep.includes(q)) score = 70;
        if (score > 0) {
            addMatch(score, {
                limbu: entry.limbu,
                latin: entry.latin,
                deva: entry.deva,
                meaning: `${entry.english[0].toUpperCase() + entry.english.slice(1)} (${entry.nepali})`,
                note: entry.note
            });
        }
    }

    // 2. Check curriculum traceable items & village phrases
    const allItems = (typeof ALL_TRACEABLE_ITEMS !== 'undefined' && Array.isArray(ALL_TRACEABLE_ITEMS)) ? ALL_TRACEABLE_ITEMS : [];
    for (const it of allItems) {
        const ch = (it.char || '').toLowerCase();
        const lat = (it.latin || '').toLowerCase();
        const wLat = (it.wordLatin || '').toLowerCase();
        const mng = (it.meaning || '').toLowerCase();
        const deva = (it.deva || '').toLowerCase();
        let score = 0;
        if (q === ch || q === lat || (wLat && q === wLat)) score = 95;
        else if ((q.length >= 2 && (lat === q || mng.includes(q) || wLat.includes(q) || deva === q))) score = 60;
        if (score > 0) {
            addMatch(score, {
                limbu: it.wordLimbu && mng.includes(q) && q.length > 2 ? it.wordLimbu : it.char,
                latin: it.wordLimbu && mng.includes(q) && q.length > 2 ? (it.wordLatin || it.latin) : it.latin,
                deva: it.deva || '',
                meaning: it.meaning || it.category || '',
                note: `${it.category || 'Sirijonga'} • ${it.comboFormula ? it.comboFormula.replace(/\s*=\s*$/, '') + ' → ' + it.char : (it.matraName || '')}`.replace(/\s*•\s*$/, '')
            });
        }
    }

    const phrases = (typeof VILLAGE_PHRASES !== 'undefined' && Array.isArray(VILLAGE_PHRASES)) ? VILLAGE_PHRASES : [];
    for (const p of phrases) {
        const eng = (p.english || '').toLowerCase();
        const pro = (p.pronounce || '').toLowerCase();
        const nep = (p.nepali || '').toLowerCase();
        const lim = (p.tiles || []).map(t => t.limbu).join(' ');
        if (eng.includes(q) || pro.includes(q) || nep.includes(q) || lim.includes(q)) {
            addMatch(80, {
                limbu: lim,
                latin: p.pronounce,
                deva: p.nepali,
                meaning: p.english,
                note: 'Phedape Conversation Phrase'
            });
        }
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 6);
}

function breakdownLimbuSyllables(limbuText) {
    const chars = Array.from(String(limbuText || '').trim());
    const breakdown = [];
    for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (/\s/.test(ch)) continue;
        const label = LIMBU_CHAR_TO_LATIN[ch];
        let role = 'Mark';
        if (ch === '\u1900') role = 'Vowel carrier (A)';
        else if (LIMBU_CONSONANTS_SET.has(ch)) role = 'Consonant';
        else if (LIMBU_MATRA_SIGNS.has(ch)) role = 'Saknam Matra';
        else if (ch >= '\u1930' && ch <= '\u1938') role = 'Chuk-sak Final';
        else if (ch >= '\u1946' && ch <= '\u194f') role = 'Khanin Numeral';
        else if (ch === '\u1939') role = 'Muphreng Glottal';
        else if (ch === '\u193a') role = 'Kemphreng Lengthener';
        else if (ch === '\u193b') role = 'Sa-i Halanta';
        breakdown.push({ char: ch, roman: label || ch, role });
    }
    return breakdown;
}

/**
 * Translates text cleanly in offline/hybrid mode, returning structured metadata.
 */
function translateYakthungOffline(rawInput, direction = 'auto') {
    const input = String(rawInput || '').trim();
    if (!input) return null;

    const isLimbu = containsLimbuScript(input);
    const effectiveDir = direction === 'auto' ? (isLimbu ? 'lim-to-en' : 'en-to-lim') : direction;

    if (effectiveDir === 'lim-to-en' || isLimbu) {
        const matches = searchYakthungKnowledge(input);
        const roman = transliterateLimbuToRoman(input);
        const parts = breakdownLimbuSyllables(input);
        if (matches.length > 0 && matches[0].score >= 70) {
            return {
                input,
                limbu: input,
                latin: roman || matches[0].latin,
                translation: matches[0].meaning,
                deva: matches[0].deva || '',
                note: matches[0].note || '',
                breakdown: parts,
                isExact: true
            };
        }
        return {
            input,
            limbu: input,
            latin: roman,
            translation: `Phonetic reading: "${roman}"`,
            deva: '',
            note: 'Syllable-by-syllable Sirijonga reading.',
            breakdown: parts,
            isExact: false
        };
    }

    // English / Nepali / Romanized -> Limbu
    // Check clean normalized phrases first (stripping emojis, quotes, and filler like "how to say", "translate", etc.)
    const cleaned = input
        .replace(/^[^\p{L}\p{N}\u1900-\u194f]+/u, '')
        .toLowerCase()
        .replace(/^(please\s+)?(how\s+(do\s+(you|i)\s+|to\s+)?say|translate|what\s+(is|does)|mean\s+of|meaning\s+of|write|convert|spell)\s+/i, '')
        .replace(/\s+(in\s+(yakthung|limbu|sirijonga))[\?\!.]*$/i, '')
        .replace(/["'“”‘’\?\!]+/g, '')
        .trim();

    const matches = searchYakthungKnowledge(cleaned);
    if (matches.length > 0 && matches[0].score >= 70) {
        return {
            input,
            limbu: matches[0].limbu,
            latin: matches[0].latin,
            translation: matches[0].meaning,
            deva: matches[0].deva,
            note: matches[0].note,
            breakdown: breakdownLimbuSyllables(matches[0].limbu),
            isExact: true
        };
    }

    // Word-by-word phrase match + phonetic Sirijonga transliteration fallback
    const words = cleaned.split(/\s+/).filter(Boolean);
    const mappedLimbu = [];
    const mappedLatin = [];
    let anyDictHit = false;
    for (const w of words) {
        const wMatches = searchYakthungKnowledge(w);
        if (wMatches.length > 0 && wMatches[0].score >= 75) {
            mappedLimbu.push(wMatches[0].limbu.split(/\s+/)[0]);
            mappedLatin.push(wMatches[0].latin);
            anyDictHit = true;
        } else {
            mappedLimbu.push(transliterateWordToLimbu(w));
            mappedLatin.push(w);
        }
    }

    const combinedLimbu = mappedLimbu.join(' ');
    const combinedLatin = mappedLatin.join(' ');
    return {
        input,
        limbu: combinedLimbu,
        latin: combinedLatin,
        translation: anyDictHit
            ? `Dictionary + phonetic Sirijonga transliteration for "${cleaned}"`
            : `Phonetic Sirijonga transliteration of "${cleaned}"`,
        deva: '',
        note: anyDictHit
            ? 'Built from Yakthung dictionary words + phonetic spelling.'
            : 'Written phonetically in Sirijonga script (best for Limbu/Nepali words or names).',
        breakdown: breakdownLimbuSyllables(combinedLimbu),
        isExact: false
    };
}

/**
 * Generates an intelligent, structured Offline Tutor reply.
 */
function buildOfflineAiReply(userPrompt) {
    const raw = String(userPrompt || '').trim();
    const q = raw.toLowerCase();

    // 1. Greeting or Greeting practice check
    if (/^[^\p{L}\p{N}]*(hi|hello|hey|sewaro|namaste|good morning|good evening)[\s!?.]*$/iu.test(q) || q.includes('practice greeting')) {
        return {
            title: 'Sewaro! Phedape Greeting Practice',
            text: 'Try this natural Limbu conversation:\n• Greeting: ᤛᤣᤘᤠᤖᤥ (Sewaro — Respectful Hello)\n• Ask: ᤁᤢᤛᤱ ᤏᤢᤒᤠ? (Kusang nuba? — How are you?)\n• Reply: ᤏᤢᤒᤠᤖᤥ (Nubaro — I am well)\n• Thanks: ᤏᤥᤃᤣᤴ (Nogen — Thank you)',
            limbu: '\u191b\u1923\u1918\u1920\u1916\u1925 • \u1901\u1922\u191b\u1931 \u190f\u1922\u1912\u1920?',
            latin: 'Sewaro! Kusang nuba?',
            speakText: 'Sewaro! Kusang nuba?',
            chips: ['🙏 Translate "Thank you"', '✍️ Write "Yakthung Pan"', '📖 Explain Chuk-sak']
        };
    }

    // 2. Grammar / Script topic explanations
    if (q.includes('chuk') || q.includes('half letter') || q.includes('final')) {
        return {
            title: 'Chuk-sak (Subjoined Half Consonants)',
            text: 'Chuk-sak are 8 small subjoined final consonants placed at the end of a syllable without a vowel:\n• ᤁ ➔ ᤰ (-k) as in ᤕᤰ (Yak)\n• ᤅ ➔ ᤱ (-ng) as in ᤌᤢᤱ (Thung)\n• ᤋ ➔ ᤳ (-t) as in ᤕᤳ (Yat)\n• ᤏ ➔ ᤴ (-n) as in ᤐᤠᤴ (Pan)\n• ᤐ ➔ ᤵ (-p), ᤔ ➔ ᤶ (-m), ᤖ ➔ ᤷ (-r), ᤗ ➔ ᤸ (-l).',
            limbu: '\u1930  \u1931  \u1933  \u1934  \u1935  \u1936  \u1937  \u1938',
            latin: 'k, ng, t, n, p, m, r, l',
            speakText: 'Yakthung Pan',
            chips: ['📖 Explain Matras', '📖 Explain Kusek Marks']
        };
    }

    if (q.includes('matra') || q.includes('saknam') || q.includes('amma') || q.includes('pechwa')) {
        return {
            title: 'Saknam-sak (8 Vowel Matras)',
            text: 'Saknam-sak attach to any of the 25 base consonants (example with ᤁ Ka):\n• ᤁ + ᤠ = ᤁᤠ (Kaa / Amma)\n• ᤁ + ᤡ = ᤁᤡ (Ki / Iksu)\n• ᤁ + ᤢ = ᤁᤢ (Ku / Uksu)\n• ᤁ + ᤣ = ᤁᤣ (Ke / Ettu)\n• ᤁ + ᤤ = ᤁᤤ (Kai / Ainu)\n• ᤁ + ᤥ = ᤁᤥ (Ko / Tumo)\n• ᤁ + ᤦ = ᤁᤦ (Kau / Tumbo)\n• ᤁ + ᤧ = ᤁᤧ (Kae / Pechwa)',
            limbu: '\u1901\u1920  \u1901\u1921  \u1901\u1922  \u1901\u1923  \u1901\u1924  \u1901\u1925  \u1901\u1926  \u1901\u1927',
            latin: 'Kaa, Ki, Ku, Ke, Kai, Ko, Kau, Kae',
            speakText: 'Kaa, Ki, Ku, Ke, Kai, Ko, Kau, Kae',
            chips: ['📖 Explain Chuk-sak', '✍️ Write "Sewaro"']
        };
    }

    if (q.includes('kusek') || q.includes('ektum') || q.includes('muphreng') || q.includes('kemphreng') || q.includes('sa-i')) {
        return {
            title: 'Ektum Conjuncts & Kusek Sound Marks',
            text: '• Ektum-sak adds subjoined medial glides: -ya (ᤩ) as in ᤆᤩᤠ (Chya), -ra (ᤪ) as in ᤒᤪᤢ (Bru), -wa (ᤫ) as in ᤁᤫᤠ (Kwa).\n• Muphreng (᤹) marks an abrupt glottal stop.\n• Kemphreng (᤺) sustains/lengthens the vowel tone.\n• Sa-i (᤻) cancels the inherent "a" sound (like Halanta).',
            limbu: '\u1906\u1929\u1920\u1912\u192a\u1922\u1931',
            latin: 'Chyabrung',
            speakText: 'Chyabrung',
            chips: ['📖 Explain Chuk-sak', '❓ Quiz me']
        };
    }

    if (q.includes('count') || q.includes('number') || q.includes('khanin')) {
        return {
            title: 'Khanin Numbers 0–10',
            text: '0 Thip (᥆), 1 Thik (᥇), 2 Net (᥈), 3 Sum (᥉), 4 Li (᥊), 5 Nga (᥋), 6 Tuk (᥌), 7 Nut (᥍), 8 Yet (᥎), 9 Phang (᥏), 10 Thiboong (᥇᥆).',
            limbu: '\u1946 \u1947 \u1948 \u1949 \u194a \u194b \u194c \u194d \u194e \u194f \u1947\u1946',
            latin: 'Thik, Net, Sum, Li, Nga, Tuk, Nut, Yet, Phang, Thiboong',
            speakText: 'Thik, Net, Sum, Li, Nga, Tuk, Nut, Yet, Phang, Thiboong',
            chips: ['💬 Practice Greeting', '❓ Quiz me']
        };
    }

    if (q.includes('quiz') || q.includes('test me') || q.includes('practice')) {
        const pool = [...(typeof SIRIJONGA_25 !== 'undefined' ? SIRIJONGA_25 : []), ...(typeof KUBUNG_VOWELS_9 !== 'undefined' ? KUBUNG_VOWELS_9 : [])];
        const sample = pool.length ? pool[Math.floor(Math.random() * pool.length)] : { char: '\u1901', latin: 'Ka', deva: 'क', wordLimbu: '\u1901\u1920\u1936', wordLatin: 'Kam', meaning: 'Friend' };
        return {
            title: 'Quick AI Script Challenge!',
            text: `Can you identify this character? It is "${sample.latin}" (${sample.deva}), as in ${sample.wordLimbu} (${sample.wordLatin} — ${sample.meaning}). Ask me another or jump to the Trail to trace it!`,
            limbu: sample.char,
            latin: `${sample.latin} (${sample.deva})`,
            speakText: sample.latin,
            chips: ['❓ Quiz me again', '🔢 Count 1 to 10']
        };
    }

    // 3. Limbu Script Input -> Decode + Meaning + Breakdown
    if (containsLimbuScript(raw)) {
        const tr = translateYakthungOffline(raw, 'lim-to-en');
        const breakdownStr = (tr.breakdown || []).map(b => `${b.char} (${b.roman})`).join(' · ');
        return {
            title: 'Sirijonga Script Analysis',
            text: `${tr.translation}\nPronunciation: ${tr.latin}${tr.note ? '\n' + tr.note : ''}${breakdownStr ? '\nLetters: ' + breakdownStr : ''}`,
            limbu: tr.limbu,
            latin: tr.latin,
            speakText: tr.latin,
            chips: ['📖 Explain Matras', '🙏 How to say Hello?']
        };
    }

    // 4. Default -> Translate / Knowledge Lookup / Transliterate
    const tr = translateYakthungOffline(raw, 'en-to-lim');
    const breakdownStr = (tr && tr.breakdown ? tr.breakdown : []).slice(0, 8).map(b => `${b.char} (${b.roman})`).join(' · ');
    return {
        title: tr && tr.isExact ? 'Phedape Limbu Translation' : 'Phonetic Sirijonga Conversion',
        text: `${tr ? tr.translation : ''}${tr && tr.deva ? `\nDevanagari: ${tr.deva}` : ''}${tr && tr.note ? `\nNote: ${tr.note}` : ''}${breakdownStr ? `\nBreakdown: ${breakdownStr}` : ''}`,
        limbu: tr ? tr.limbu : '',
        latin: tr ? tr.latin : raw,
        speakText: tr ? tr.latin : raw,
        chips: ['🙏 Translate "Thank you"', '💬 Practice Greeting', '❓ Quiz me']
    };
}

/**
 * Optional Live Gemini AI Call (via Firebase-authenticated Proxy URL or direct Gemini API Key).
 * Always grounded with local lexicon matches so Sirijonga script stays accurate.
 */
async function callGeminiTutor(userPrompt) {
    if (!aiState.proxyUrl && !aiState.apiKey) throw new Error('NO_AI_BACKEND');
    const lexiconHints = searchYakthungKnowledge(userPrompt)
        .map(m => `- "${m.meaning}": Sirijonga=${m.limbu}, Roman=${m.latin}`)
        .join('\n');

    const systemPrompt = [
        'You are the Yakthung Pan AI Tutor specializing in the Phedape Limbu language and authentic Unicode Sirijonga script (U+1900 to U+194F).',
        'Be concise, friendly, accurate, and encouraging.',
        'Always provide: (1) Sirijonga Unicode script when showing Limbu words, (2) Romanized pronunciation, (3) English/Nepali meaning.',
        'Use 8 Saknam matras (Amma, Iksu, Uksu, Ettu, Ainu, Tumo, Tumbo, Pechwa) and 8 Chuk-sak finals (k, ng, t, n, p, m, r, l).',
        lexiconHints ? `Verified dictionary references for this query:\n${lexiconHints}` : ''
    ].filter(Boolean).join('\n');

    let replyText = '';
    if (aiState.proxyUrl) {
        let idToken = '';
        try {
            const fbUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
            if (fbUser && typeof fbUser.getIdToken === 'function') {
                idToken = await fbUser.getIdToken();
            }
        } catch (e) {}
        const headers = { 'Content-Type': 'application/json' };
        if (idToken) headers['Authorization'] = `Bearer ${idToken}`;
        const res = await fetch(aiState.proxyUrl, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                prompt: userPrompt,
                systemPrompt,
                model: aiState.model || 'gemini-2.5-flash'
            })
        });
        if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
        const payload = await res.json();
        replyText = payload?.text || payload?.reply || payload?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
    } else {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(aiState.model || 'gemini-2.5-flash')}:generateContent?key=${encodeURIComponent(aiState.apiKey)}`;
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
                generationConfig: { temperature: 0.4, maxOutputTokens: 350 }
            })
        });
        if (!res.ok) {
            throw new Error(`Gemini HTTP ${res.status}`);
        }
        const payload = await res.json();
        replyText = payload?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
    }

    if (!replyText) throw new Error('Empty Gemini response');

    const offlineFallback = translateYakthungOffline(userPrompt, 'auto');
    return {
        title: 'Gemini AI Tutor (Live)',
        text: replyText.trim(),
        limbu: containsLimbuScript(replyText) ? '' : (offlineFallback ? offlineFallback.limbu : ''),
        latin: offlineFallback ? offlineFallback.latin : '',
        speakText: (offlineFallback && offlineFallback.latin) || replyText.slice(0, 80),
        isLive: true
    };
}

function ensureInitialAiGreeting() {
    if (aiState.messages.length === 0) {
        aiState.messages.push({
            role: 'ai',
            title: 'Sewaro! I am your Yakthung AI Tutor',
            text: 'Ask me to translate English or Nepali into Phedape Limbu, convert words to Sirijonga script, explain Matras & Chuk-sak finals, or quiz you!',
            limbu: '\u191b\u1923\u1918\u1920\u1916\u1925 • \u1915\u1930\u190c\u1922\u1931 \u1910\u1920\u1934',
            latin: 'Sewaro • Yakthung Pan',
            speakText: 'Sewaro, Yakthung Pan',
            chips: ['🙏 How to say Hello?', '✍️ Write "Yakthung Pan"', '📖 Explain Chuk-sak', '🔢 Count 1 to 10']
        });
    }
}

function setAiMode(mode) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    aiState.mode = mode === 'translate' ? 'translate' : 'chat';
    renderAiWorkspace();
}

function toggleAiSettingsPanel() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    aiState.showSettings = !aiState.showSettings;
    renderAiWorkspace();
}

function saveAiApiKeyFromUI() {
    const keyInput = document.getElementById('aiGeminiKeyInput');
    const proxyInput = document.getElementById('aiProxyUrlInput');
    const modelSelect = document.getElementById('aiGeminiModelSelect');
    if (keyInput) aiState.apiKey = keyInput.value.trim();
    if (proxyInput) aiState.proxyUrl = proxyInput.value.trim();
    if (modelSelect) aiState.model = modelSelect.value || 'gemini-2.5-flash';
    aiState.lastLiveError = '';
    saveAiSettingsLocal();
    aiState.showSettings = false;
    renderAiWorkspace();
    if (typeof showToast === 'function') {
        showToast((aiState.proxyUrl || aiState.apiKey) ? 'Live Gemini AI enabled!' : 'Using Built-in Offline AI Engine.', '🤖');
    }
}

function clearAiChatHistory() {
    aiState.messages = [];
    ensureInitialAiGreeting();
    saveAiHistory();
    renderAiWorkspace();
    if (typeof showToast === 'function') showToast('Chat cleared', '🧹');
}

function speakAiPhrase(text) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (!text) return;
    if (typeof speakText === 'function') {
        speakText(text, 'hi-IN', 440);
    } else if (typeof AudioSystem !== 'undefined' && AudioSystem.playTone) {
        AudioSystem.playTone(440, 'triangle', 0.25);
    }
}

function copyAiText(text) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (!text) return;
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
        } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        if (typeof showToast === 'function') showToast(`Copied: ${text}`, '📋');
    } catch (e) {}
}

function handleAiTranslateInput(val) {
    aiState.translateInput = String(val ?? '');
    runInstantTranslator();
}

function runInstantTranslator() {
    const inputEl = document.getElementById('aiTranslateInput');
    const outBox = document.getElementById('aiTranslateOutputBox');
    if (!inputEl || !outBox) return;

    aiState.translateInput = inputEl.value;
    const val = inputEl.value.trim();
    if (!val) {
        outBox.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Type an English phrase (e.g. "Thank you"), Romanized Limbu ("Sewaro"), or Limbu script above.</p>`;
        return;
    }

    const res = translateYakthungOffline(val, aiState.direction);
    if (!res) return;

    const pillsHtml = (res.breakdown || []).slice(0, 12).map(b => `
        <span class="px-2 py-1 rounded-lg bg-slate-950/60 border border-white/10 text-[10px] font-bold flex items-center gap-1">
            <span class="font-limbu text-amber-300 text-sm">${escapeAiHtml(b.char)}</span>
            <span class="text-sky-300">${escapeAiHtml(b.roman)}</span>
        </span>
    `).join('');

    outBox.innerHTML = `
        <div class="space-y-3 animate-card-in">
            <div class="flex items-start justify-between gap-2">
                <div>
                    <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">Sirijonga Limbu</div>
                    <div class="font-limbu text-2xl sm:text-3xl text-amber-300 font-bold leading-snug mt-0.5">${escapeAiHtml(res.limbu)}</div>
                    <div class="text-xs font-extrabold text-white mt-1">${escapeAiHtml(res.latin)}</div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-ai-action="speak" data-ai-text="${escapeAiHtml(res.latin)}" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-indigo-500/25 border border-indigo-400/40 text-indigo-200 text-xs font-bold cursor-pointer">🔊</button>
                    <button type="button" data-ai-action="copy" data-ai-text="${escapeAiHtml(res.limbu)}" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-200 text-xs font-bold cursor-pointer">📋</button>
                </div>
            </div>

            <div class="p-2.5 rounded-xl bg-slate-950/50 border border-white/10 space-y-1 text-xs">
                <div class="font-semibold text-slate-200">${escapeAiHtml(res.translation)}</div>
                ${res.deva ? `<div class="font-deva text-sky-300 text-[11px]">${escapeAiHtml(res.deva)}</div>` : ''}
                ${res.note ? `<div class="text-[11px] text-slate-400">${escapeAiHtml(res.note)}</div>` : ''}
            </div>

            ${pillsHtml ? `
                <div>
                    <div class="text-[10px] font-bold text-slate-400 mb-1.5">Character Breakdown:</div>
                    <div class="flex flex-wrap gap-1.5">${pillsHtml}</div>
                </div>
            ` : ''}
        </div>
    `;
}

function swapAiTranslateDirection() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const prevInput = (aiState.translateInput || '').trim();
    if (prevInput) {
        const res = translateYakthungOffline(prevInput, aiState.direction);
        if (aiState.direction === 'en-to-lim' && res && res.limbu) {
            aiState.translateInput = res.limbu;
        } else if (aiState.direction === 'lim-to-en' && res && res.latin) {
            aiState.translateInput = res.latin;
        }
    }
    aiState.direction = (aiState.direction === 'en-to-lim') ? 'lim-to-en' : 'en-to-lim';
    renderAiWorkspace();
    runInstantTranslator();
}

async function sendAiChatMessage(presetText = null) {
    if (aiState.isBusy) return;
    const inputEl = document.getElementById('aiChatInput');
    const text = (presetText !== null ? String(presetText) : (inputEl ? inputEl.value : '')).trim();
    if (!text) return;

    if (inputEl && presetText === null) inputEl.value = '';
    if (typeof triggerHaptic === 'function') triggerHaptic('light');

    aiState.messages.push({ role: 'user', text });
    aiState.isBusy = true;
    aiState.lastLiveError = '';
    renderAiWorkspace();

    let reply = null;
    if ((aiState.proxyUrl || aiState.apiKey) && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        try {
            reply = await callGeminiTutor(text);
        } catch (err) {
            aiState.lastLiveError = err && err.message ? err.message : 'Connection failed';
            console.warn('[AI Tutor] Live Gemini fallback to offline engine:', err);
        }
    }

    if (!reply) {
        reply = buildOfflineAiReply(text);
    }

    aiState.messages.push({ role: 'ai', ...reply });
    aiState.isBusy = false;
    saveAiHistory();
    renderAiWorkspace();
}

function bindAiDelegatedEvents(container) {
    if (!container || container.dataset.aiBound === '1') return;
    container.dataset.aiBound = '1';
    container.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('[data-ai-action]') : null;
        if (!btn) return;
        const action = btn.getAttribute('data-ai-action');
        const val = btn.getAttribute('data-ai-text') || '';
        if (action === 'speak') {
            speakAiPhrase(val);
        } else if (action === 'copy') {
            copyAiText(val);
        } else if (action === 'chip') {
            sendAiChatMessage(val);
        } else if (action === 'fill-translate') {
            aiState.translateInput = val;
            const inp = document.getElementById('aiTranslateInput');
            if (inp) inp.value = val;
            runInstantTranslator();
        }
    });
}

function renderAiWorkspace() {
    loadAiSettings();
    const container = document.getElementById('aiTutorContainer');
    if (!container) return;
    bindAiDelegatedEvents(container);

    ensureInitialAiGreeting();
    const isLive = Boolean(aiState.proxyUrl || aiState.apiKey);
    const liveBadgeLabel = aiState.proxyUrl ? 'Google + Gemini' : (aiState.apiKey ? 'Gemini Live' : 'Offline Smart');

    const settingsHtml = aiState.showSettings ? `
        <div class="bg-[#151d30] rounded-2xl p-3.5 border border-indigo-400/35 space-y-2.5 shadow-lg animate-card-in">
            <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-white">⚙️ Optional Live Gemini AI Upgrade</span>
                <button type="button" onclick="toggleAiSettingsPanel()" class="text-xs text-slate-400 hover:text-white cursor-pointer">✕</button>
            </div>
            <p class="text-[11px] text-slate-300 leading-snug">
                Yakthung AI works <strong>100% offline</strong> out-of-the-box. For live Gemini AI across signed-in Google users without individual API keys, connect a Firebase/Cloud AI proxy URL or set a Gemini API key below.
            </p>
            <input type="url" id="aiProxyUrlInput" value="${escapeAiHtml(aiState.proxyUrl)}" placeholder="Firebase/Cloud AI Proxy URL (optional, uses Google Sign-In)..." class="w-full px-3 py-2 rounded-xl bg-slate-950/70 border border-white/15 text-xs text-white focus:outline-none focus:border-emerald-400" />
            <input type="password" id="aiGeminiKeyInput" value="${escapeAiHtml(aiState.apiKey)}" placeholder="Or paste Gemini API Key (saved locally)..." class="w-full px-3 py-2 rounded-xl bg-slate-950/70 border border-white/15 text-xs text-white focus:outline-none focus:border-indigo-400" />
            <div class="flex items-center gap-2">
                <select id="aiGeminiModelSelect" class="flex-1 px-2.5 py-2 rounded-xl bg-slate-950/70 border border-white/15 text-xs text-white">
                    <option value="gemini-2.5-flash" ${aiState.model === 'gemini-2.5-flash' ? 'selected' : ''}>gemini-2.5-flash (Fast)</option>
                    <option value="gemini-2.5-pro" ${aiState.model === 'gemini-2.5-pro' ? 'selected' : ''}>gemini-2.5-pro (Detailed)</option>
                </select>
                <button type="button" onclick="saveAiApiKeyFromUI()" class="tactile-btn px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-extrabold cursor-pointer">Save</button>
            </div>
        </div>
    ` : '';

    const liveWarningHtml = aiState.lastLiveError ? `
        <div class="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/35 text-[11px] text-amber-200 flex items-center justify-between gap-2">
            <span>⚠️ Live Gemini unavailable (${escapeAiHtml(aiState.lastLiveError)}) — answered with Offline Smart Tutor.</span>
            <button type="button" onclick="aiState.lastLiveError=''; renderAiWorkspace();" class="text-xs font-bold cursor-pointer">✕</button>
        </div>
    ` : '';

    let bodyHtml = '';
    if (aiState.mode === 'translate') {
        const dirLabel = aiState.direction === 'en-to-lim'
            ? 'English / Romanized → Sirijonga Limbu'
            : 'Sirijonga Limbu → Pronunciation & Meaning';
        bodyHtml = `
            <div class="bg-[#151d30] rounded-3xl p-4 border border-white/15 space-y-3 shadow-lg">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-sky-300">${dirLabel}</span>
                    <button type="button" onclick="swapAiTranslateDirection()" class="tactile-btn px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-bold text-amber-300 cursor-pointer">⇄ Swap</button>
                </div>

                <textarea id="aiTranslateInput" rows="3" oninput="handleAiTranslateInput(this.value)" placeholder="${aiState.direction === 'en-to-lim' ? 'Type English ("Thank you", "water") or Romanized ("sewaro", "yakthung pan")...' : 'Paste Sirijonga script (e.g. ᤛᤣᤘᤠᤖᤥ)...'}" class="no-swipe-capture w-full p-3 rounded-2xl bg-slate-950/60 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 font-limbu">${escapeAiHtml(aiState.translateInput)}</textarea>

                <div class="flex flex-wrap gap-1.5">
                    ${['Sewaro', 'Thank you', 'How are you', 'Yakthung Pan', 'Chyabrung', 'I am fine'].map(w => `
                        <button type="button" data-ai-action="fill-translate" data-ai-text="${escapeAiHtml(w)}" class="tactile-btn px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-bold text-slate-300 cursor-pointer">${escapeAiHtml(w)}</button>
                    `).join('')}
                </div>

                <div id="aiTranslateOutputBox" class="p-3 rounded-2xl bg-slate-950/45 border border-white/10 min-h-[110px]">
                    <p class="text-xs text-slate-400 text-center py-4">Tap a suggestion or start typing to translate instantly.</p>
                </div>
            </div>
        `;
    } else {
        const msgsHtml = aiState.messages.map(m => {
            if (m.role === 'user') {
                return `
                    <div class="flex justify-end animate-card-in">
                        <div class="max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 bg-gradient-to-br from-indigo-500 to-blue-600 text-white text-xs sm:text-sm font-semibold shadow-md">
                            ${escapeAiHtml(m.text)}
                        </div>
                    </div>
                `;
            }
            const limbuBlock = m.limbu ? `
                <div class="mt-2 p-2.5 rounded-xl bg-slate-950/60 border border-amber-400/25 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="font-limbu text-xl sm:text-2xl text-amber-300 font-bold leading-snug break-words">${escapeAiHtml(m.limbu)}</div>
                        ${m.latin ? `<div class="text-[11px] font-extrabold text-sky-300 mt-0.5">${escapeAiHtml(m.latin)}</div>` : ''}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" data-ai-action="speak" data-ai-text="${escapeAiHtml(m.speakText || m.latin || '')}" class="tactile-btn w-8 h-8 rounded-xl bg-indigo-500/25 border border-indigo-400/40 text-xs cursor-pointer" title="Listen">🔊</button>
                        <button type="button" data-ai-action="copy" data-ai-text="${escapeAiHtml(m.limbu)}" class="tactile-btn w-8 h-8 rounded-xl bg-white/10 border border-white/15 text-xs cursor-pointer" title="Copy">📋</button>
                    </div>
                </div>
            ` : '';
            const chipsHtml = (m.chips && m.chips.length) ? `
                <div class="mt-2.5 flex flex-wrap gap-1.5">
                    ${m.chips.map(ch => `
                        <button type="button" data-ai-action="chip" data-ai-text="${escapeAiHtml(ch)}" class="tactile-btn px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/12 text-[10px] font-bold text-amber-200 cursor-pointer">${escapeAiHtml(ch)}</button>
                    `).join('')}
                </div>
            ` : '';
            return `
                <div class="flex justify-start animate-card-in">
                    <div class="max-w-[92%] rounded-2xl rounded-tl-sm p-3.5 bg-[#151d30] border border-white/15 shadow-md space-y-1">
                        ${m.title ? `<div class="text-[11px] font-black text-emerald-300 flex items-center gap-1.5"><span>🤖</span><span>${escapeAiHtml(m.title)}</span></div>` : ''}
                        <div class="text-xs sm:text-sm text-slate-200 whitespace-pre-line leading-relaxed font-limbu">${escapeAiHtml(m.text)}</div>
                        ${limbuBlock}
                        ${chipsHtml}
                    </div>
                </div>
            `;
        }).join('');

        const typingHtml = aiState.isBusy ? `
            <div class="flex justify-start">
                <div class="px-3.5 py-2 rounded-2xl bg-[#151d30] border border-white/10 text-xs text-sky-300 font-bold animate-pulse">
                    Thinking in Phedape Limbu...
                </div>
            </div>
        ` : '';

        bodyHtml = `
            <div class="flex flex-col gap-2.5">
                <div id="aiChatMessages" class="no-swipe-capture space-y-3 max-h-[46vh] overflow-y-auto pr-1">
                    ${msgsHtml}
                    ${typingHtml}
                </div>

                <form onsubmit="event.preventDefault(); sendAiChatMessage();" class="bg-[#151d30] rounded-2xl p-2 border border-white/15 flex items-center gap-2 shadow-lg">
                    <input id="aiChatInput" type="text" autocomplete="off" placeholder="Ask anything or type to translate..." class="no-swipe-capture flex-1 px-3 py-2 rounded-xl bg-slate-950/60 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 font-limbu" />
                    <button type="submit" class="tactile-btn px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:brightness-110 text-white text-xs font-extrabold shadow cursor-pointer shrink-0">
                        Send →
                    </button>
                </form>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="rounded-3xl bg-[#151d30] border border-white/15 px-4 py-3 flex items-center justify-between gap-2 shadow-lg">
            <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center text-lg shadow-md shrink-0">🤖</div>
                <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                        <h2 class="text-sm font-black text-white truncate">Yakthung AI Tutor</h2>
                        <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${isLive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-amber-400/15 text-amber-300 border border-amber-400/30'}">${liveBadgeLabel}</span>
                    </div>
                    <p class="text-[10px] text-slate-300 truncate">Translate, learn grammar &amp; convert to Sirijonga</p>
                </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="clearAiChatHistory()" class="tactile-btn w-8 h-8 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs cursor-pointer" title="Clear Chat">🧹</button>
                <button type="button" onclick="toggleAiSettingsPanel()" class="tactile-btn w-8 h-8 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs cursor-pointer" title="AI Settings">⚙️</button>
            </div>
        </div>

        ${settingsHtml}
        ${liveWarningHtml}

        <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#151d30] border border-white/15">
            <button type="button" onclick="setAiMode('chat')" class="tactile-btn py-2 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${aiState.mode === 'chat' ? 'bg-indigo-500 text-white shadow' : 'text-slate-300 hover:bg-white/5'}">
                💬 AI Chat Tutor
            </button>
            <button type="button" onclick="setAiMode('translate')" class="tactile-btn py-2 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${aiState.mode === 'translate' ? 'bg-indigo-500 text-white shadow' : 'text-slate-300 hover:bg-white/5'}">
                🔄 Instant Translator
            </button>
        </div>

        ${bodyHtml}
    `;

    if (aiState.mode === 'translate') {
        const inp = document.getElementById('aiTranslateInput');
        if (inp) inp.value = aiState.translateInput || '';
        if (aiState.translateInput.trim()) runInstantTranslator();
    } else if (aiState.mode === 'chat') {
        const feed = document.getElementById('aiChatMessages');
        if (feed) feed.scrollTop = feed.scrollHeight;
    }
}

if (typeof window !== 'undefined') {
    window.initAiTutor = () => { loadAiSettings(); renderAiWorkspace(); };
    window.setAiMode = setAiMode;
    window.toggleAiSettingsPanel = toggleAiSettingsPanel;
    window.saveAiApiKeyFromUI = saveAiApiKeyFromUI;
    window.clearAiChatHistory = clearAiChatHistory;
    window.speakAiPhrase = speakAiPhrase;
    window.copyAiText = copyAiText;
    window.handleAiTranslateInput = handleAiTranslateInput;
    window.runInstantTranslator = runInstantTranslator;
    window.swapAiTranslateDirection = swapAiTranslateDirection;
    window.sendAiChatMessage = sendAiChatMessage;
    window.renderAiWorkspace = renderAiWorkspace;
    window.transliterateRomanToLimbu = transliterateRomanToLimbu;
    window.transliterateLimbuToRoman = transliterateLimbuToRoman;
    window.translateYakthungOffline = translateYakthungOffline;
    window.buildOfflineAiReply = buildOfflineAiReply;
}

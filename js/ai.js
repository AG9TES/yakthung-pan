/**
 * Yakthung Pan • Built-in Smart Yakthung Mini-AI & Phedape Limbu Translator (js/ai.js)
 * Features:
 * 1. Zero-quota, 100% offline Yakthung Mini-AI brain with intent understanding, multi-turn memory,
 *    conversational roleplay, daily word coaching, learner progress tips, and graded quizzes.
 * 2. Accurate Phedape Limbu Lexicon + Compositional SOV Sentence Builder (~120+ core words & phrases).
 * 3. Full Latin-to-Sirijonga Name/Place/Word Transliterator (handles c, f, q, x, z & clusters cleanly)
 *    plus Verified Yakthung Places & Names Gazetteer.
 * 4. Optional Live Gemini Upgrade (via user API key or Firebase-auth Proxy URL).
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
    ['jh',  '\u1909', 'झ', 'Jha'],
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
    ['ee', '\u1921', 'ि', 'Iksu'],
    ['oo', '\u1922', 'ु', 'Uksu'],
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
    '\u1908', '\u1909', '\u190b', '\u190c', '\u190d', '\u190e', '\u190f', '\u1910',
    '\u1911', '\u1912', '\u1913', '\u1914', '\u1915', '\u1916', '\u1917', '\u1918',
    '\u1919', '\u191b', '\u191c'
]);
const KHANIN_DIGITS = ['\u1946', '\u1947', '\u1948', '\u1949', '\u194a', '\u194b', '\u194c', '\u194d', '\u194e', '\u194f'];

// Gazetteer for popular Limbuwan / Nepal regions & traditional names so proper nouns spell authentically
const AI_PLACES_AND_NAMES = {
    'phedap':         { limbu: '\u1911\u1923\u190d\u1920\u1935', latin: 'Phedap', deva: 'फेदाप', kind: 'Place (Limbuwan region)' },
    'phedape':        { limbu: '\u1911\u1923\u190d\u1920\u1910\u1923', latin: 'Phedape', deva: 'फेदापे', kind: 'Dialect / Region' },
    'limbuwan':       { limbu: '\u1917\u1921\u1936\u1912\u1922\u1918\u1920\u1934', latin: 'Limbuwan', deva: 'लिम्बुवान', kind: 'Historical Yakthung Homeland' },
    'yakthung laje':  { limbu: '\u1915\u1930\u190c\u1922\u1931 \u1917\u1920\u1908\u1923', latin: 'Yakthung Laje', deva: 'याक्थुङ लाजे', kind: 'Yakthung Land' },
    'terhathum':      { limbu: '\u190b\u1923\u1916\u191c\u190c\u1922\u1936', latin: 'Terhathum', deva: 'तेह्रथुम', kind: 'Place (District)' },
    'taplejung':      { limbu: '\u190b\u1935\u1917\u1923\u1908\u1922\u1931', latin: 'Taplejung', deva: 'ताप्लेजुङ', kind: 'Place (District)' },
    'panchthar':      { limbu: '\u1910\u1934\u1906\u193b\u190c\u1920\u1937', latin: 'Panchthar', deva: 'पाँचथर', kind: 'Place (District)' },
    'ilam':           { limbu: '\u1900\u1921\u1917\u1920\u1936', latin: 'Ilam', deva: 'इलाम', kind: 'Place (District)' },
    'dhankuta':       { limbu: '\u190e\u1934\u1901\u1922\u190b\u1920', latin: 'Dhankuta', deva: 'धनकुटा', kind: 'Place (District)' },
    'sankhuwasabha':  { limbu: '\u191b\u1931\u1902\u1922\u1918\u1920\u191b\u1913\u1920', latin: 'Sankhuwasabha', deva: 'संखुवासभा', kind: 'Place (District)' },
    'bhojpur':        { limbu: '\u1913\u1925\u1908\u1910\u1922\u1937', latin: 'Bhojpur', deva: 'भोजपुर', kind: 'Place (District)' },
    'jhapa':          { limbu: '\u1909\u1920\u1910\u1920', latin: 'Jhapa', deva: 'झापा', kind: 'Place (District)' },
    'morang':         { limbu: '\u1914\u1925\u1916\u1920\u1931', latin: 'Morang', deva: 'मोरङ', kind: 'Place (District)' },
    'sunsari':        { limbu: '\u191b\u1922\u1934\u191b\u1920\u1916\u1921', latin: 'Sunsari', deva: 'सुनसरी', kind: 'Place (District)' },
    'dharan':         { limbu: '\u190e\u1916\u1920\u1934', latin: 'Dharan', deva: 'धरान', kind: 'Place (City)' },
    'kathmandu':      { limbu: '\u1901\u1920\u190c\u193b\u1914\u1920\u1934\u190d\u1922', latin: 'Kathmandu', deva: 'काठमाडौं', kind: 'Place (Capital of Nepal)' },
    'pokhara':        { limbu: '\u1910\u1925\u1902\u1916\u1920', latin: 'Pokhara', deva: 'पोखरा', kind: 'Place (City)' },
    'nepal':          { limbu: '\u190f\u1923\u1910\u1920\u1938', latin: 'Nepal', deva: 'नेपाल', kind: 'Country' },
    'sikkim':         { limbu: '\u191b\u1921\u1930\u1901\u1921\u1936', latin: 'Sikkim', deva: 'सिक्किम', kind: 'Place (State)' },
    'darjeeling':     { limbu: '\u190d\u1920\u1937\u1908\u1921\u1917\u1921\u1931', latin: 'Darjeeling', deva: 'दार्जिलिङ', kind: 'Place (Hills)' },
    'kanchenjunga':   { limbu: '\u191b\u1923\u1918\u1920\u1917\u1922\u1931\u1914\u1920', latin: 'Sewalungma (Kanchenjunga)', deva: 'सेवालुङमा / कञ्चनजङ्घा', kind: 'Sacred Peak' },
    'sewalungma':     { limbu: '\u191b\u1923\u1918\u1920\u1917\u1922\u1931\u1914\u1920', latin: 'Sewalungma', deva: 'सेवालुङमा', kind: 'Sacred Peak (Mt. Kanchenjunga)' },
    'pathibhara':     { limbu: '\u1914\u1922\u1901\u1922\u1936\u1917\u1922\u1931', latin: 'Mukumlung (Pathibhara)', deva: 'मुकुमलुङ / पाथीभरा', kind: 'Sacred Shrine' },
    'mukumlung':      { limbu: '\u1914\u1922\u1901\u1922\u1936\u1917\u1922\u1931', latin: 'Mukumlung', deva: 'मुकुमलुङ', kind: 'Sacred Limbu Heritage Site' },
    'sumnima':        { limbu: '\u191b\u1922\u1936\u190f\u1921\u1914\u1920', latin: 'Sumnima', deva: 'सुम्निमा', kind: 'Name' },
    'sita':           { limbu: '\u191b\u1921\u190b\u1920', latin: 'Sita', deva: 'सीता', kind: 'Name' },
    'ram':            { limbu: '\u1916\u1920\u1936', latin: 'Ram', deva: 'राम', kind: 'Name' },
    'kiran':          { limbu: '\u1901\u1921\u1916\u1934', latin: 'Kiran', deva: 'किरण', kind: 'Name' },
    'srijana':        { limbu: '\u191b\u192a\u1921\u1908\u190f\u1920', latin: 'Srijana', deva: 'सिर्जना', kind: 'Name' },
    'sirijonga':      { limbu: '\u191b\u1921\u1916\u1921\u1908\u1931\u1903\u1920', latin: 'Sirijonga', deva: 'सिरिजङ्गा', kind: 'Historical Pioneer Name' }
};

// Built-in Phedape Limbu Phrasebook & Vocabulary (~100 authentic entries)
const AI_PHRASEBOOK = [
    { english: 'hello', aliases: ['hi', 'hey', 'greetings', 'namaste', 'namaskar', 'good morning', 'good evening', 'sewaro'], limbu: '\u191b\u1923\u1918\u1920\u1916\u1925', latin: 'Sewaro', deva: 'सेवारो / नमस्कार', nepali: 'नमस्कार / सेवारो', cat: 'greeting', note: 'Traditional respectful Limbu greeting used anytime of day.' },
    { english: 'thank you', aliases: ['thanks', 'thank u', 'thx', 'thank you very much', 'gratitude', 'dhanyabad', 'nogen'], limbu: '\u190f\u1925\u1903\u1923\u1934', latin: 'Nogen', deva: 'नोगेन / धन्यवाद', nepali: 'धन्यवाद', cat: 'greeting', note: 'Polite expression of gratitude.' },
    { english: 'how are you', aliases: ['how are you?', 'how r u', 'how are you doing', 'sanchai hunuhuncha', 'ke chha', 'kusang nuba'], limbu: '\u1901\u1922\u191b\u1931 \u190f\u1922\u1912\u1920?', latin: 'Kusang nuba?', deva: 'कुसाङ नुबा?', nepali: 'सन्चै हुनुहुन्छ?', cat: 'greeting', note: 'Common Phedape well-being greeting.' },
    { english: 'i am fine', aliases: ['i am well', 'im fine', 'im good', 'doing well', 'fine', 'all good', 'sanchai chhu', 'nubaro'], limbu: '\u190f\u1922\u1912\u1920\u1916\u1925', latin: 'Nubaro', deva: 'नुबारो', nepali: 'मलाई सन्चै छ', cat: 'greeting', note: 'Natural reply when someone asks "Kusang nuba?".' },
    { english: 'what is your name', aliases: ['your name', 'khene ming the'], limbu: '\u1902\u1923\u190f\u1923 \u1914\u1921\u1931 \u190c\u1923?', latin: 'Khene ming the?', deva: 'खेने मिङ थे?', nepali: 'तपाईंको नाम के हो?', cat: 'greeting', note: 'Khene = you, Ming = name, The = what.' },
    { english: 'my name is', aliases: ['i am called', 'anga ming'], limbu: '\u1900\u1931\u1903\u1920 \u1914\u1921\u1931', latin: 'Anga ming', deva: 'आङगा मिङ', nepali: 'मेरो नाम', cat: 'greeting', note: 'Follow with your name (e.g. Anga ming Kiran).' },
    { english: 'goodbye', aliases: ['bye', 'bye bye', 'see you', 'see you again', 'good night', 'yam tumsi'], limbu: '\u191b\u1923\u1918\u1920\u1916\u1925 • \u1915\u1920\u1936 \u190b\u1922\u1936\u191b\u1921', latin: 'Sewaro • Yam tumsi', deva: 'सेवारो • याम तुम्सि', nepali: 'फेरि भेटौंला', cat: 'greeting', note: 'Sewaro followed by Yam tumsi (until we meet again).' },
    { english: 'welcome', aliases: ['please sit', 'sit down', 'yung-e'], limbu: '\u1915\u1922\u1931\u1900\u1923', latin: 'Yung-e', deva: 'युङए', nepali: 'बस्नुहोस् / स्वागतम्', cat: 'greeting', note: 'Warm invitation to sit and relax.' },
    { english: 'please', aliases: ['kindly', 'kripaya'], limbu: '\u190f\u1922\u1912\u1920\u1916\u1925', latin: 'Nubaro', deva: 'नुबारो', nepali: 'कृपया', cat: 'greeting', role: 'particle', note: 'Polite courteous marker; verbs also end in -e for politeness.' },
    { english: 'sorry', aliases: ['excuse me', 'forgive me', 'maaf garnuhos'], limbu: '\u1914\u1920\u1931\u1903\u1923\u1934', latin: 'Manggen', deva: 'माङ्गेन', nepali: 'माफ गर्नुहोस्', cat: 'greeting', note: 'Humble apology / asking forgiveness.' },
    { english: 'yes', aliases: ['yeah', 'yep', 'okay', 'ok', 'ho'], limbu: '\u1900\u1925', latin: 'O', deva: 'ओ', nepali: 'हो', cat: 'grammar', role: 'particle', note: 'Affirmative "Yes".' },
    { english: 'no', aliases: ['not', 'nope', 'hoina', 'men'], limbu: '\u1914\u1923\u1934', latin: 'Men', deva: 'मेन', nepali: 'होइन', cat: 'grammar', role: 'particle', note: 'Negative "No / Not".' },
    { english: 'what', aliases: ['ke', 'the'], limbu: '\u190c\u1923', latin: 'The', deva: 'थे', nepali: 'के', cat: 'grammar', role: 'question', note: 'Question word "What?".' },
    { english: 'how', aliases: ['kasari', 'kusang'], limbu: '\u1901\u1922\u191b\u1931', latin: 'Kusang', deva: 'कुसाङ', nepali: 'कस्तो / कसरी', cat: 'grammar', role: 'question', note: 'Question word "How?".' },
    { english: 'where', aliases: ['kaha', 'aten'], limbu: '\u1900\u1920\u190b\u1923\u1934', latin: 'Aten', deva: 'आतेन', nepali: 'कहाँ', cat: 'grammar', role: 'question', note: 'Question word "Where?".' },
    { english: 'who', aliases: ['ko', 'ase'], limbu: '\u1900\u1920\u191b\u1923', latin: 'Ase', deva: 'आसे', nepali: 'को', cat: 'grammar', role: 'question', note: 'Question word "Who?".' },
    { english: 'when', aliases: ['kahile', 'athen'], limbu: '\u1900\u1920\u190c\u1923\u1934', latin: 'Athen', deva: 'आथेन', nepali: 'कहिले', cat: 'grammar', role: 'question', note: 'Question word "When?".' },
    { english: 'limbu language', aliases: ['yakthung language', 'yakthung pan', 'limbu'], limbu: '\u1915\u1930\u190c\u1922\u1931 \u1910\u1920\u1934', latin: 'Yakthung Pan', deva: 'याक्थुङ पान', nepali: 'लिम्बु भाषा', cat: 'culture', role: 'noun', note: 'Literally the speech/language of the Yakthung (Limbu) people.' },
    { english: 'language', aliases: ['speech', 'word', 'bhasha', 'pan'], limbu: '\u1910\u1920\u1934', latin: 'Pan', deva: 'पान', nepali: 'भाषा / बोली', cat: 'culture', role: 'noun', note: 'Language or spoken word.' },
    { english: 'my friend', aliases: ['anga kam'], limbu: '\u1900\u1931\u1903\u1920 \u1901\u1920\u1936', latin: 'Anga Kam', deva: 'आङगा काम', nepali: 'मेरो साथी', cat: 'family', role: 'noun', note: 'Anga = I/My, Kam = Friend.' },
    { english: 'drink water', aliases: ['chwa thung-e', 'cwa thung-e', 'wa thung-e'], limbu: '\u1906\u192b\u1920 \u190c\u1922\u1931\u1900\u1923', latin: 'Chwa Thung-e', deva: 'च्वा थुङए', nepali: 'पानी पिउनुहोस्', cat: 'food', note: 'Phedape: Chwa = Water, Thung-e = Drink.' },
    { english: 'eat food', aliases: ['eat rice', 'eat meal', 'cha cho-e'], limbu: '\u1906\u1920 \u1906\u1925\u1900\u1923', latin: 'Cha Cho-e', deva: 'चा चोए', nepali: 'खाना खानुहोस्', cat: 'food', note: 'Cha = Cooked rice/food, Cho-e = Eat.' },
    { english: 'speak limbu', aliases: ['speak yakthung', 'pan pa-e'], limbu: '\u1915\u1930\u190c\u1922\u1931 \u1910\u1920\u1934 \u1910\u1920\u1900\u1923', latin: 'Yakthung Pan Pa-e', deva: 'याक्थुङ पान पाए', nepali: 'लिम्बु भाषा बोल्नुहोस्', cat: 'culture', note: 'Pan = Language, Pa-e = Speak.' },
    { english: 'water', aliases: ['pani', 'chwa', 'cwa', 'cwat', 'chwat', 'drinking water', 'phedape water'], limbu: '\u1906\u192b\u1920', latin: 'Chwa', deva: 'च्वा', nepali: 'पानी', cat: 'nature', role: 'noun', note: 'Authentic Phedape Limbu word for water (Chwa — final -t dropped in everyday speech).' },
    { english: 'water root', aliases: ['wa'], limbu: '\u1918\u1920', latin: 'Wa', deva: 'वा', nepali: 'जल मूल (वा)', cat: 'nature', role: 'noun', note: 'Bound morpheme for fluid/water in compounds (e.g. Wahong = river, Wahit = rain); standalone Phedape water is Chwa (ᤆᤫᤠ).' },
    { english: 'river', aliases: ['khola', 'nadi', 'wahong'], limbu: '\u1918\u1920\u191c\u1925\u1931', latin: 'Wahong', deva: 'वाहोङ', nepali: 'नदी / खोला', cat: 'nature', role: 'noun', note: 'Built from Wa (water) + Hong (channel/river).' },
    { english: 'rain', aliases: ['varsha', 'jharee', 'wahit'], limbu: '\u1918\u1920\u191c\u1921\u1933', latin: 'Wahit', deva: 'वाहित्', nepali: 'वर्षा / पानी पर्नु', cat: 'nature', role: 'noun', note: 'Wa (water) + Hit = Rain.' },
    { english: 'fire', aliases: ['aago', 'flame', 'me'], limbu: '\u1914\u1923', latin: 'Me', deva: 'मे', nepali: 'आगो', cat: 'nature', role: 'noun', note: 'Limbu word for fire / hearth flame.' },
    { english: 'food', aliases: ['rice', 'meal', 'khana', 'bhat', 'cha'], limbu: '\u1906\u1920', latin: 'Cha', deva: 'चा', nepali: 'खाना / भात', cat: 'food', role: 'noun', note: 'Cooked grain / rice / meal.' },
    { english: 'tea', aliases: ['chiya', 'chai'], limbu: '\u1906\u1921\u1915\u1920', latin: 'Chiya', deva: 'चिया', nepali: 'चिया', cat: 'food', role: 'noun', note: 'Hot tea.' },
    { english: 'drink', aliases: ['piunu', 'thung', 'thung-e'], limbu: '\u190c\u1922\u1931\u1900\u1923', latin: 'Thung-e', deva: 'थुङए', nepali: 'पिउनुहोस्', cat: 'verb', role: 'verb', note: 'Polite verb "drink".' },
    { english: 'eat', aliases: ['khanu', 'cho', 'cho-e'], limbu: '\u1906\u1925\u1900\u1923', latin: 'Cho-e', deva: 'चोए', nepali: 'खानुहोस्', cat: 'verb', role: 'verb', note: 'Polite verb "eat".' },
    { english: 'give', aliases: ['dinu', 'pi-e'], limbu: '\u1910\u1921\u1900\u1923', latin: 'Pi-e', deva: 'पिए', nepali: 'दिनुहोस्', cat: 'verb', role: 'verb', note: 'Polite verb "give" (e.g. Chwa pi-e = Give water).' },
    { english: 'speak', aliases: ['talk', 'say', 'bolnu', 'pa-e'], limbu: '\u1910\u1920\u1900\u1923', latin: 'Pa-e', deva: 'पाए', nepali: 'बोल्नुहोस्', cat: 'verb', role: 'verb', note: 'Polite verb "speak / talk".' },
    { english: 'go', aliases: ['janu', 'walk', 'pege'], limbu: '\u1910\u1923\u1903\u1923', latin: 'Pege', deva: 'पेगे', nepali: 'जानुहोस्', cat: 'verb', role: 'verb', note: 'Polite verb "go".' },
    { english: 'come', aliases: ['aunu', 'phe-e'], limbu: '\u1911\u1923\u1900\u1923', latin: 'Phe-e', deva: 'फेए', nepali: 'आउनुहोस्', cat: 'verb', role: 'verb', note: 'Polite verb "come".' },
    { english: 'love', aliases: ['like', 'maya', 'mimjira'], limbu: '\u1914\u1921\u1936\u1908\u1921\u1916\u1920', latin: 'Mimjira', deva: 'मिम्जिरा', nepali: 'माया / मन पराउनु', cat: 'verb', role: 'verb', note: 'Affection / love.' },
    { english: 'learn', aliases: ['read', 'study', 'padhnu', 'nire'], limbu: '\u190f\u1921\u1916\u1923', latin: 'Nire', deva: 'निरे', nepali: 'पढ्नु / सिक्नु', cat: 'verb', role: 'verb', note: 'Read / learn.' },
    { english: 'write', aliases: ['lekhnu', 'sakte'], limbu: '\u191b\u1930\u190b\u1923', latin: 'Sakte', deva: 'साक्ते', nepali: 'लेख्नुहोस्', cat: 'verb', role: 'verb', note: 'Write / inscribe.' },
    { english: 'want', aliases: ['need', 'chahanu', 'mit'], limbu: '\u1914\u1921\u1933', latin: 'Mit', deva: 'मित्', nepali: 'चाहनु / इच्छा', cat: 'verb', role: 'verb', note: 'Wish / want.' },
    { english: 'mother', aliases: ['mom', 'mommy', 'aama', 'ama', 'amma'], limbu: '\u1900\u1920\u1936\u1914\u1920', latin: 'Amma', deva: 'आम्मा', nepali: 'आमा', cat: 'family', role: 'noun', note: 'Warm family word for mother.' },
    { english: 'father', aliases: ['dad', 'daddy', 'baba', 'buwa', 'amba'], limbu: '\u1900\u1920\u1936\u1912\u1920', latin: 'Amba', deva: 'आम्बा', nepali: 'बुबा', cat: 'family', role: 'noun', note: 'Respectful word for father.' },
    { english: 'brother', aliases: ['elder brother', 'dai', 'daju', 'aphu'], limbu: '\u1900\u1920\u1911\u1922', latin: 'Aphu', deva: 'आफु', nepali: 'दाजु / दाई', cat: 'family', role: 'noun', note: 'Elder brother in Phedape Limbu.' },
    { english: 'sister', aliases: ['elder sister', 'didi', 'ane'], limbu: '\u1900\u1920\u190f\u1923', latin: 'Ane', deva: 'आने', nepali: 'दिदी / बहिनी', cat: 'family', role: 'noun', note: 'Elder sister.' },
    { english: 'grandmother', aliases: ['grandma', 'hajurama', 'yuma'], limbu: '\u1915\u1922\u1914\u1920', latin: 'Yuma', deva: 'युमा', nepali: 'हजुरआमा', cat: 'family', role: 'noun', note: 'Revered word for Grandmother (also Tagera Yuma).' },
    { english: 'grandfather', aliases: ['grandpa', 'hajurba', 'theba'], limbu: '\u190c\u1923\u1912\u1920', latin: 'Theba', deva: 'थेबा', nepali: 'हजुरबुबा', cat: 'family', role: 'noun', note: 'Elder / Grandfather.' },
    { english: 'child', aliases: ['kid', 'son', 'daughter', 'baby', 'chhang'], limbu: '\u1907\u1920\u1931', latin: 'Chhang', deva: 'छाङ', nepali: 'बच्चा / सन्तान', cat: 'family', role: 'noun', note: 'Means child or offspring.' },
    { english: 'friend', aliases: ['kam', 'sathi', 'companion', 'buddy'], limbu: '\u1901\u1920\u1936', latin: 'Kam', deva: 'काम', nepali: 'साथी', cat: 'family', role: 'noun', note: 'Friend or companion.' },
    { english: 'house', aliases: ['home', 'ghar', 'him', 'my home', 'anga him'], limbu: '\u191c\u1921\u1936', latin: 'Him', deva: 'हिम', nepali: 'घर', cat: 'home', role: 'noun', note: 'Anga Him = My house.' },
    { english: 'place', aliases: ['village', 'town', 'thau', 'gau', 'ten'], limbu: '\u190b\u1923\u1934', latin: 'Ten', deva: 'तेन्', nepali: 'ठाउँ / गाउँ', cat: 'home', role: 'noun', note: 'Traditional Limbu word for place, settlement, or village.' },
    { english: 'country', aliases: ['land', 'nation', 'desh', 'laje'], limbu: '\u1917\u1920\u1908\u1923', latin: 'Laje', deva: 'लाजे', nepali: 'देश / भूमि', cat: 'home', role: 'noun', note: 'Means land, country, or homeland.' },
    { english: 'school', aliases: ['vidyalaya', 'nisamhim'], limbu: '\u190f\u1921\u191b\u1920\u1936\u191c\u1921\u1936', latin: 'Nisam-him', deva: 'निसामहिम', nepali: 'विद्यालय / स्कुल', cat: 'home', role: 'noun', note: 'Literally House (Him) of Learning (Nisam).' },
    { english: 'teacher', aliases: ['guru', 'sir', 'madam', 'samba'], limbu: '\u191b\u1920\u1936\u1912\u1920', latin: 'Samba', deva: 'साम्बा', nepali: 'शिक्षक / गुरु', cat: 'culture', role: 'noun', note: 'Scholar, teacher, or oral mentor.' },
    { english: 'book', aliases: ['kitab', 'saksak'], limbu: '\u191b\u1930\u191b\u1930', latin: 'Saksak', deva: 'साक्साक्', nepali: 'किताब / अक्षर', cat: 'home', role: 'noun', note: 'Script, letter, or book.' },
    { english: 'name', aliases: ['naam', 'ming'], limbu: '\u1914\u1921\u1931', latin: 'Ming', deva: 'मिङ', nepali: 'नाम', cat: 'identity', role: 'noun', note: 'Personal name.' },
    { english: 'sun', aliases: ['sunshine', 'day', 'gham', 'surya', 'nam'], limbu: '\u190f\u1920\u1936', latin: 'Nam', deva: 'नाम', nepali: 'घाम / सूर्य', cat: 'nature', role: 'noun', note: 'Sun or sunlight.' },
    { english: 'moon', aliases: ['chandrama', 'laba'], limbu: '\u1917\u1920\u1912\u1920', latin: 'Laba', deva: 'लाबा', nepali: 'चन्द्रमा', cat: 'nature', role: 'noun', note: 'Means Moon.' },
    { english: 'flower', aliases: ['blossom', 'phul', 'phung'], limbu: '\u1911\u1922\u1931', latin: 'Phung', deva: 'फुङ', nepali: 'फूल', cat: 'nature', role: 'noun', note: 'Flower or blossom.' },
    { english: 'soil', aliases: ['earth', 'mato', 'kham'], limbu: '\u1902\u1920\u1936', latin: 'Kham', deva: 'खाम', nepali: 'माटो', cat: 'nature', role: 'noun', note: 'Soil or earth.' },
    { english: 'tree', aliases: ['wood', 'forest', 'rukh', 'sing'], limbu: '\u191b\u1921\u1931', latin: 'Sing', deva: 'सिङ', nepali: 'रूख / काठ', cat: 'nature', role: 'noun', note: 'Tree or wood.' },
    { english: 'mountain', aliases: ['hill', 'pahaad', 'himal', 'yak'], limbu: '\u1915\u1930', latin: 'Yak', deva: 'याक', nepali: 'पहाड / डाँडा', cat: 'nature', role: 'noun', note: 'Hill / ridge (root of Yakthung!).' },
    { english: 'fish', aliases: ['machha', 'nga'], limbu: '\u1905\u1920', latin: 'Nga', deva: 'ङा', nepali: 'माछा', cat: 'nature', role: 'noun', note: 'Means fish.' },
    { english: 'meat', aliases: ['feast', 'masu', 'sha'], limbu: '\u1919\u1920', latin: 'Sha', deva: 'शा', nepali: 'मासु', cat: 'food', role: 'noun', note: 'Meat.' },
    { english: 'good', aliases: ['nice', 'happy', 'ramro', 'nuba', 'clean', 'fresh'], limbu: '\u190f\u1922\u1912\u1920', latin: 'Nuba', deva: 'नुबा', nepali: 'राम्रो', cat: 'adjective', role: 'adj', note: 'Good / fine / clean / kind.' },
    { english: 'cold', aliases: ['cool', 'chiso', 'chung'], limbu: '\u1906\u1922\u1931', latin: 'Chung', deva: 'चुङ', nepali: 'चिसो', cat: 'adjective', role: 'adj', note: 'Cold / cool (e.g. Chung Chwa = Cold water).' },
    { english: 'small', aliases: ['little', 'sano', 'chukpa'], limbu: '\u1906\u1922\u1930\u1910\u1920', latin: 'Chukpa', deva: 'चुक्पा', nepali: 'सानो', cat: 'adjective', role: 'adj', note: 'Small / little (root of Chuk-sak half letters!).' },
    { english: 'big', aliases: ['large', 'great', 'thulo', 'yumba'], limbu: '\u1915\u1922\u1936\u1912\u1920', latin: 'Yumba', deva: 'युम्बा', nepali: 'ठूलो', cat: 'adjective', role: 'adj', note: 'Big / large / elder.' },
    { english: 'king', aliases: ['sovereign', 'leader', 'raja', 'hang'], limbu: '\u191c\u1920\u1931', latin: 'Hang', deva: 'हाङ', nepali: 'राजा / शासक', cat: 'culture', role: 'noun', note: 'Historical honorific meaning King or Ruler.' },
    { english: 'spirit', aliases: ['deity', 'god', 'divine', 'mang'], limbu: '\u1914\u1920\u1931', latin: 'Mang', deva: 'माङ', nepali: 'देवता / शक्ति', cat: 'culture', role: 'noun', note: 'Sacred Limbu term for deity/spirit.' },
    { english: 'harvest', aliases: ['paddy', 'rice crop', 'ya', 'dhan'], limbu: '\u1915\u1920', latin: 'Ya', deva: 'या', nepali: 'धान', cat: 'culture', role: 'noun', note: 'Authentic Phedape Limbu for paddy / rice crop (Dhan in Nepali).' },
    { english: 'horn', aliases: ['peak', 'hilltop', 'tang'], limbu: '\u190b\u1920\u1931', latin: 'Tang', deva: 'ताङ', nepali: 'सिङ / चुचुरो', cat: 'nature', role: 'noun', note: 'Horn or mountain peak.' },
    { english: 'drum', aliases: ['chyabrung', 'ke', 'music'], limbu: '\u1906\u1929\u1920\u1912\u192a\u1922\u1931', latin: 'Chyabrung', deva: 'च्याब्रुङ', nepali: 'च्याब्रुङ', cat: 'culture', role: 'noun', note: 'Sacred two-headed Phedape traditional drum (Ke).' },
    { english: 'mundhum', aliases: ['scripture', 'oral tradition', 'wisdom'], limbu: '\u1914\u1922\u1934\u190e\u1922\u1936', latin: 'Mundhum', deva: 'मुन्धुम', nepali: 'मुन्धुम', cat: 'culture', role: 'noun', note: 'Ancient Limbu oral scripture and spiritual tradition.' },
    { english: 'sirijonga', aliases: ['script', 'alphabet', 'pioneer'], limbu: '\u191b\u1921\u1916\u1921\u1908\u1931\u1903\u1920', latin: 'Sirijonga', deva: 'सिरिजङ्गा', nepali: 'सिरिजङ्गा लिपि', cat: 'culture', role: 'noun', note: 'Traditional Limbu script revived by Te-ongsi Sirijonga Xin Thebe.' },
    { english: 'i', aliases: ['me', 'my', 'ma', 'mero', 'anga'], limbu: '\u1900\u1931\u1903\u1920', latin: 'Anga', deva: 'आङगा', nepali: 'म / मेरो', cat: 'pronoun', role: 'subject', note: 'First-person pronoun (I / me).' },
    { english: 'you', aliases: ['your', 'timi', 'tapai', 'khene'], limbu: '\u1902\u1923\u190f\u1923', latin: 'Khene', deva: 'खेने', nepali: 'तिमी / तपाईं', cat: 'pronoun', role: 'subject', note: 'Second-person singular pronoun (you).' },
    { english: 'we', aliases: ['us', 'our', 'hami', 'ani'], limbu: '\u1900\u1920\u190f\u1921', latin: 'Ani', deva: 'आनि', nepali: 'हामी', cat: 'pronoun', role: 'subject', note: 'First-person plural (we / us).' },
    { english: 'one', aliases: ['1', 'ek', 'thik'], limbu: '\u1947 (\u190c\u1921\u1930)', latin: 'Thik (1)', deva: 'थिक् (१)', nepali: 'एक', cat: 'number', note: 'Khanin numeral 1.' },
    { english: 'two', aliases: ['2', 'dui', 'net', 'netchi'], limbu: '\u1948 (\u190f\u1923\u1933)', latin: 'Net / Netchi (2)', deva: 'नेत् / नेत्छि (२)', nepali: 'दुई', cat: 'number', note: 'Khanin numeral 2 (Phedape: Netchi).' },
    { english: 'three', aliases: ['3', 'tin', 'sum', 'sumsi'], limbu: '\u1949 (\u191b\u1922\u1936)', latin: 'Sum / Sumsi (3)', deva: 'सुम् / सुम्सि (३)', nepali: 'तीन', cat: 'number', note: 'Khanin numeral 3 (Phedape: Sumsi).' },
    { english: 'four', aliases: ['4', 'char', 'li', 'lisi'], limbu: '\u194a (\u1917\u1921)', latin: 'Li / Lisi (4)', deva: 'लि / लिसि (४)', nepali: 'चार', cat: 'number', note: 'Khanin numeral 4 (Phedape: Lisi).' },
    { english: 'five', aliases: ['5', 'pach', 'nga', 'ngasi'], limbu: '\u194b (\u1905\u1920)', latin: 'Nga / Ngasi (5)', deva: 'ङा / ङासि (५)', nepali: 'पाँच', cat: 'number', note: 'Khanin numeral 5 (Phedape: Ngasi).' },
    { english: 'six', aliases: ['6', 'chha', 'tuk', 'tuksi'], limbu: '\u194c (\u190b\u1922\u1930)', latin: 'Tuk / Tuksi (6)', deva: 'तुक् / तुक्सि (६)', nepali: 'छ', cat: 'number', note: 'Khanin numeral 6 (Phedape: Tuksi).' },
    { english: 'seven', aliases: ['7', 'saat', 'nut', 'nusi'], limbu: '\u194d (\u190f\u1922\u1933)', latin: 'Nut / Nusi (7)', deva: 'नुत् / नुसि (७)', nepali: 'सात', cat: 'number', note: 'Khanin numeral 7 (Phedape: Nusi).' },
    { english: 'eight', aliases: ['8', 'aath', 'yet', 'yetchi'], limbu: '\u194e (\u1915\u1923\u1933)', latin: 'Yet / Yetchi (8)', deva: 'येत् / येत्छि (८)', nepali: 'आठ', cat: 'number', note: 'Khanin numeral 8 (Phedape: Yetchi).' },
    { english: 'nine', aliases: ['9', 'nau', 'phang', 'phangsi'], limbu: '\u194f (\u1911\u1920\u1931)', latin: 'Phang / Phangsi (9)', deva: 'फाङ / फाङसि (९)', nepali: 'नौ', cat: 'number', note: 'Khanin numeral 9 (Phedape: Phangsi).' },
    { english: 'ten', aliases: ['10', 'das', 'thiboong'], limbu: '\u1947\u1946 (\u190c\u1921\u1912\u1922\u1931)', latin: 'Thiboong (10)', deva: 'थिबुङ (१०)', nepali: 'दस', cat: 'number', note: 'Khanin numeral 10.' },
    { english: 'hundred', aliases: ['100', 'say', 'ek saya', 'thibongpha'], limbu: '\u1947\u1946\u1946', latin: 'Thibong-pha (100)', deva: '१००', nepali: 'एक सय', cat: 'number', note: 'Khanin numeral 100.' }
];

let aiState = {
    initialized: false,
    mode: 'chat', // 'chat' | 'translate'
    direction: 'en-to-lim', // 'en-to-lim' | 'lim-to-en'
    translateInput: '',
    messages: [],
    isBusy: false,
    showSettings: false,
    showUpgradeCard: false,
    apiKey: '',
    proxyUrl: '',
    model: '',
    lastLiveError: '',
    pendingQuiz: null,
    lessonCursor: 0,
    context: {
        lastTopic: '',
        lastWord: null,
        askedName: false,
        askedWellBeing: false
    }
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
            const savedModel = String(parsed.model || '').trim();
            aiState.model = (savedModel === 'gemini-2.5-flash' || !savedModel)
                ? ''
                : (savedModel === 'gemini-2.5-pro' ? 'gemini-3-flash-preview' : savedModel);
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

function normalizeRomanForSirijonga(rawWord) {
    let w = String(rawWord || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!w) return '';
    // Map English/borrowed consonants cleanly onto phonetic Sirijonga sounds so no raw ASCII survives
    w = w
        .replace(/tion$/g, 'shan')
        .replace(/ph/g, 'ph')
        .replace(/f/g, 'ph')
        .replace(/qu/g, 'kw')
        .replace(/q/g, 'k')
        .replace(/x/g, 'ks')
        .replace(/z/g, 'j')
        .replace(/c([eiy])/g, 's$1')
        .replace(/ch/g, 'ch')
        .replace(/c/g, 'k');
    return w;
}

/**
 * Converts a Romanized word, Name, or Place (e.g. "sewaaro", "phedap", "alex", "kathmandu")
 * cleanly into Sirijonga Limbu Unicode script with zero stray ASCII characters.
 */
function transliterateWordToLimbu(word, options = {}) {
    if (!word) return '';
    if (/^\d+$/.test(word)) {
        return word.split('').map(d => KHANIN_DIGITS[Number(d)] || d).join('');
    }
    const lowerRaw = String(word).trim().toLowerCase().replace(/[^a-z]/g, '');
    if (!lowerRaw) return word;

    // Check gazetteer first for famous Yakthung/Nepal places & names
    if (AI_PLACES_AND_NAMES[lowerRaw]) {
        return AI_PLACES_AND_NAMES[lowerRaw].limbu;
    }

    const clean = normalizeRomanForSirijonga(lowerRaw);
    if (!clean) return word;

    const isProperNoun = Boolean(options.isProperNoun);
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
                let matraChar = matra[1];
                // For multi-syllable names/places ending in single '-a' (e.g. Sita, Pokhara, Subba), use Amma (\u1920)
                if (isProperNoun && matra[0] === 'a' && i + 1 === clean.length && out.length > 0) {
                    matraChar = '\u1920';
                }
                out += onset[1] + matraChar;
                i += matra[0].length;
                // Check if next consonant is a coda (at end of word OR followed directly by another consonant)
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
                // Bare consonant (at end or inside cluster without vowel): use Chuk-sak final, or consonant + Sa-i halanta (\u193b)
                let matchedCoda = false;
                for (const coda of ROMAN_CODAS) {
                    if (coda[0] === onset[0]) {
                        out += coda[1];
                        matchedCoda = true;
                        break;
                    }
                }
                if (!matchedCoda) {
                    out += onset[1] + (i < clean.length || isProperNoun ? '\u193b' : '');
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

        // Skip unrecognized char safely instead of leaking ASCII
        i += 1;
    }

    return out;
}

function transliterateRomanToLimbu(text, options = {}) {
    if (!text) return '';
    return String(text).split(/(\s+|[.,!?;:\-]+)/).map(tok => {
        if (!tok || /^\s+$/.test(tok) || /^[.,!?;:\-]+$/.test(tok)) return tok;
        return transliterateWordToLimbu(tok, options);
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
            const stem = (ch === '\u1900') ? '' : (base.endsWith('a') ? base.slice(0, -1) : base);
            const isSubjoined = next === '\u1929' || next === '\u192a' || next === '\u192b';
            if (isSubjoined) {
                const subLatin = LIMBU_CHAR_TO_LATIN[next] || '';
                const subStem = subLatin.endsWith('a') ? subLatin.slice(0, -1) : subLatin;
                const afterSub = chars[i + 2];
                if (afterSub && LIMBU_MATRA_SIGNS.has(afterSub)) {
                    out += stem + subStem + (LIMBU_CHAR_TO_LATIN[afterSub] || '');
                    i += 2;
                } else {
                    out += stem + subLatin;
                    i += 1;
                }
            } else if (next && LIMBU_MATRA_SIGNS.has(next)) {
                out += stem + (LIMBU_CHAR_TO_LATIN[next] || '');
                i++;
            } else if (next === '\u193b') {
                out += stem;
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

function aiEditDistance(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
        let prev = i - 1;
        dp[0] = i;
        for (let j = 1; j <= n; j++) {
            const temp = dp[j];
            dp[j] = (a[i - 1] === b[j - 1])
                ? prev
                : 1 + Math.min(prev, dp[j], dp[j - 1]);
            prev = temp;
        }
    }
    return dp[n];
}

function aiSimilarity(a, b) {
    const maxLen = Math.max(a.length, b.length);
    if (!maxLen) return 1;
    return 1 - (aiEditDistance(a, b) / maxLen);
}

function hasWholeWord(haystack, needle) {
    if (!haystack || !needle) return false;
    const esc = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|\\b)${esc}(?:\\b|$)`, 'i').test(haystack);
}

/**
 * Searches Gazeteer, AI_PHRASEBOOK, and Curriculum items cleanly (without spurious substring collisions).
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

    // 0. Named Places & Names Gazetteer (Exact match -> high priority)
    if (AI_PLACES_AND_NAMES[q]) {
        const pn = AI_PLACES_AND_NAMES[q];
        addMatch(100, {
            english: pn.latin,
            limbu: pn.limbu,
            latin: pn.latin,
            deva: pn.deva,
            isProperNoun: true,
            meaning: `${pn.latin} (${pn.kind})`,
            note: `Proper noun in Sirijonga script (${pn.kind}).`
        });
    }

    // 1. Curated phrasebook (exact, whole-word, and typo-tolerant fuzzy match)
    for (const entry of AI_PHRASEBOOK) {
        const eng = entry.english.toLowerCase();
        const lat = entry.latin.toLowerCase();
        const nep = (entry.nepali || '').toLowerCase();
        const aliases = (entry.aliases || []).map(a => a.toLowerCase());
        let score = 0;
        if (q === eng || q === lat || q === entry.limbu || aliases.includes(q)) {
            score = 100;
        } else if (hasWholeWord(eng, q) || hasWholeWord(lat, q) || aliases.some(a => hasWholeWord(a, q))) {
            score = 82;
        } else if (nep.includes(q) && q.length >= 2) {
            score = 76;
        } else if (q.length >= 4) {
            const candidates = [eng, lat, ...aliases.filter(a => a.length >= 4)];
            const bestFuzzy = Math.max(...candidates.map(c => aiSimilarity(q, c)));
            const threshold = q.length >= 5 ? 0.65 : 0.74;
            if (bestFuzzy >= threshold) score = Math.round(bestFuzzy * 95);
        }
        if (score > 0) {
            addMatch(score, {
                english: entry.english,
                limbu: entry.limbu,
                latin: entry.latin,
                deva: entry.deva,
                role: entry.role || '',
                cat: entry.cat || '',
                meaning: `${entry.english[0].toUpperCase() + entry.english.slice(1)} (${entry.nepali})`,
                note: entry.note
            });
        }
    }

    // 2. Check curriculum traceable items (exact or exact whole-word meaning only — avoids collisions!)
    const allItems = (typeof ALL_TRACEABLE_ITEMS !== 'undefined' && Array.isArray(ALL_TRACEABLE_ITEMS)) ? ALL_TRACEABLE_ITEMS : [];
    for (const it of allItems) {
        const ch = (it.char || '').toLowerCase();
        const lat = (it.latin || '').toLowerCase();
        const wLat = (it.wordLatin || '').toLowerCase();
        const mng = (it.meaning || '').toLowerCase();
        const deva = (it.deva || '').toLowerCase();
        let score = 0;
        if (q === ch || q === lat || (wLat && q === wLat)) score = 92;
        else if (q.length >= 3 && (hasWholeWord(mng, q) || deva === q)) score = 68;
        if (score > 0) {
            addMatch(score, {
                english: it.meaning || it.latin,
                limbu: (it.wordLimbu && hasWholeWord(mng, q)) ? it.wordLimbu : it.char,
                latin: (it.wordLimbu && hasWholeWord(mng, q)) ? (it.wordLatin || it.latin) : it.latin,
                deva: it.deva || '',
                meaning: it.meaning || it.category || '',
                note: `${it.category || 'Sirijonga'} • ${it.comboFormula ? it.comboFormula.replace(/\s*=\s*$/, '') + ' → ' + it.char : (it.matraName || '')}`.replace(/\s*•\s*$/, '')
            });
        }
    }

    // 3. Village phrases (only match Limbu text or full pronounce or clean English phrase, NOT parenthetical "(Phedape)" notes)
    const phrases = (typeof VILLAGE_PHRASES !== 'undefined' && Array.isArray(VILLAGE_PHRASES)) ? VILLAGE_PHRASES : [];
    for (const p of phrases) {
        const engClean = (p.english || '').replace(/\(.*?\)/g, '').toLowerCase().trim();
        const pro = (p.pronounce || '').toLowerCase();
        const lim = (p.tiles || []).map(t => t.limbu).join(' ');
        if (q === pro || q === engClean || q === lim || (q.length >= 4 && hasWholeWord(engClean, q))) {
            addMatch(80, {
                english: engClean,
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

/**
 * Compositional SOV sentence builder for natural English multi-word inputs & names/places.
 */
function composeLimbuSentence(rawWordsInput) {
    const rawWords = String(rawWordsInput || '').split(/\s+/).filter(Boolean);
    const stopWords = new Set(['a', 'an', 'the', 'is', 'am', 'are', 'to', 'please', 'do', 'does', 'for', 'of']);
    const words = rawWords.filter(w => !stopWords.has(w.toLowerCase()));
    if (!words.length) return null;

    const subjects = [];
    const modifiers = [];
    const objects = [];
    const verbs = [];
    const questions = [];
    let matchedCount = 0;

    for (const rawW of words) {
        const wLower = rawW.toLowerCase();
        const hit = searchYakthungKnowledge(wLower)[0];
        if (hit && hit.score >= 68) {
            matchedCount++;
            const cleanLim = hit.limbu.split(/\s+/)[0].replace(/[()]/g, '');
            const tok = { limbu: cleanLim, latin: hit.latin.replace(/\s*\(.*?\)/g, ''), src: rawW };
            if (hit.role === 'subject') subjects.push(tok);
            else if (hit.role === 'verb') verbs.push(tok);
            else if (hit.role === 'question') questions.push(tok);
            else if (hit.role === 'adj') modifiers.push(tok);
            else objects.push(tok);
        } else {
            const capitalized = /^[A-Z]/.test(rawW);
            const script = transliterateWordToLimbu(rawW, { isProperNoun: capitalized || words.length <= 2 });
            objects.push({ limbu: script, latin: rawW, src: rawW, phonetic: true });
        }
    }

    const ordered = [...subjects, ...modifiers, ...objects, ...questions, ...verbs];
    return {
        limbu: ordered.map(t => t.limbu).join(' '),
        latin: ordered.map(t => t.latin).join(' '),
        matchedCount,
        totalWords: words.length
    };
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
 * Strips conversational filler questions to isolate the phrase/name/place being translated.
 */
function extractTranslationTarget(rawInput) {
    let s = String(rawInput || '').trim()
        .replace(/^[^\p{L}\p{N}\u1900-\u194f]+/u, '');
    s = s
        .replace(/^(please\s+|can you\s+|could you\s+|tell me\s+|help me\s+)*((how\s+(do\s+(you|we|i)\s+|to\s+)?say)|translate|what\s+(does|is\s+the\s+limbu\s+(word\s+)?for|is)|meaning\s+of|mean\s+of|write|convert|spell)\s+/i, '')
        .replace(/^(the\s+)?(word|name|place|city|village|phrase)\s+(for\s+|called\s+|of\s+|is\s+)?/i, '')
        .replace(/\s+(mean|means)(\s+in\s+(yakthung|limbu|sirijonga|english|nepali))?[\?\!.]*$/i, '')
        .replace(/\s+(in|into|to)\s+(yakthung|limbu|sirijonga)(\s+language|\s+script|\s+please)?[\?\!.]*$/i, '')
        .replace(/["'“”‘’\?\!]+/g, '')
        .trim();
    return s;
}

/**
 * Translates text cleanly in offline/Mini-AI mode, handling phrases, SOV sentences, AND Names/Places.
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

    const cleanedRaw = extractTranslationTarget(input);
    const cleaned = cleanedRaw.toLowerCase();
    if (!cleaned) return null;

    // 1. Explicit Name / Place patterns ("my name is Kiran", "place Dharan", "name Alex")
    const nameIntro = input.match(/(?:my name is|i am called|name is|this is|call me)\s+([a-zA-Z][a-zA-Z\s'-]{1,28})/i);
    if (nameIntro && nameIntro[1]) {
        const person = nameIntro[1].trim().replace(/[?.!]+$/, '');
        const script = transliterateRomanToLimbu(person, { isProperNoun: true });
        return {
            input,
            limbu: `\u1900\u1931\u1903\u1920 \u1914\u1921\u1931 ${script}`,
            latin: `Anga ming ${person}`,
            translation: `My name is ${person}`,
            deva: `आङगा मिङ ${person}`,
            note: `Name "${person}" converted into Sirijonga script.`,
            breakdown: breakdownLimbuSyllables(script),
            isExact: true
        };
    }

    // 2. Direct Dictionary or Gazetteer match (preserve pronoun when sentence starts with I/My/You/We)
    const matches = searchYakthungKnowledge(cleaned);
    const startsWithPronoun = /^(i|my|you|your|we|our)\s+/.test(cleaned);
    const bestEng = (matches[0] && matches[0].english || '').toLowerCase();
    const pronounLost = startsWithPronoun && !/^(i|my|you|your|we|our)\b/.test(bestEng);

    if (matches.length > 0 && matches[0].score >= 62 && !pronounLost) {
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

    // 3. Word-by-word SOV phrase builder + proper-noun/phonetic Sirijonga transliteration
    const composed = composeLimbuSentence(cleanedRaw);
    const anyDictHit = Boolean(composed && composed.matchedCount > 0);
    const singleProper = !anyDictHit && cleanedRaw.split(/\s+/).length <= 3;
    const finalLimbu = composed ? composed.limbu : transliterateRomanToLimbu(cleanedRaw, { isProperNoun: singleProper });
    const finalLatin = composed ? composed.latin : cleanedRaw;

    return {
        input,
        limbu: finalLimbu,
        latin: finalLatin,
        translation: anyDictHit
            ? `Phedape Limbu translation for "${cleanedRaw}"`
            : `Sirijonga phonetic spelling for "${cleanedRaw}" (Name / Place / Phonetic)`,
        deva: '',
        note: anyDictHit
            ? `Composed using Limbu SOV grammar (${composed.matchedCount}/${composed.totalWords} dictionary words matched).`
            : 'Names and places are written phonetically in authentic Sirijonga script using Saknam matras & Chuk-sak finals.',
        breakdown: breakdownLimbuSyllables(finalLimbu),
        isExact: false
    };
}

function getLearnerProgressSummary() {
    const lvlNum = (typeof progress !== 'undefined' && progress) ? (Number(progress.unlockedLevel) || 1) : 1;
    const xp = (typeof progress !== 'undefined' && progress) ? (Number(progress.xp) || 0) : 0;
    const mastered = (typeof progress !== 'undefined' && progress && Array.isArray(progress.masteredChars)) ? progress.masteredChars.length : 0;
    const totalLvls = (typeof ADVENTURE_LEVELS !== 'undefined' && Array.isArray(ADVENTURE_LEVELS) && ADVENTURE_LEVELS.length) ? ADVENTURE_LEVELS.length : 100;
    const curLvlObj = (typeof ADVENTURE_LEVELS !== 'undefined' && Array.isArray(ADVENTURE_LEVELS))
        ? ADVENTURE_LEVELS.find(l => Number(l.levelNum) === lvlNum)
        : null;
    return { lvlNum, xp, mastered, totalLvls, curTitle: curLvlObj ? curLvlObj.title : `Level ${lvlNum}` };
}

function getLiveAiRuntimeStatus() {
    const quota = getEffectiveAiQuota();
    const backend = resolveRankAiBackend(quota);
    const isOnline = typeof navigator === 'undefined' || navigator.onLine !== false;
    const hasEndpoint = Boolean(backend.proxyUrl || backend.apiKey);
    return {
        quota,
        backend,
        isOnline,
        hasEndpoint,
        isLiveReady: Boolean(quota.canUseAi && hasEndpoint && isOnline),
        modeName: backend.proxyUrl ? 'Rank Cloudflare Proxy + Gemini API' : (backend.apiKey ? 'Direct Gemini API (Rank Vault)' : 'Offline Mini-AI')
    };
}

function isExplicitTranslationRequest(rawInput) {
    const q = String(rawInput || '').trim().toLowerCase();
    if (!q) return false;
    if (containsLimbuScript(rawInput)) return true;
    return /\b(translate|convert|transliterate|spell|write my name|write the name|how do (?:you|i|we) say|how (?:do|can) (?:i|you) write|how to say|how to write|what is .* in (?:limbu|yakthung|sirijonga)|in limbu|into limbu|in yakthung|in sirijonga|to sirijonga|sirijonga for)\b/i.test(q);
}

function isExplainOrMeaningRequest(rawInput) {
    const q = String(rawInput || '').trim().toLowerCase();
    if (!q) return false;
    return /\b(what is the meaning|what's the meaning|whats the meaning|meaning of|what does .+ mean|what do .+ mean|explain|tell me about|difference between|why is|why does|how does .+ work|define)\b/i.test(q);
}

function extractExplainTarget(rawInput) {
    return String(rawInput || '')
        .trim()
        .replace(/^[^\p{L}\p{N}\u1900-\u194f]+/u, '')
        .replace(/^(?:please\s+|can you\s+|could you\s+|tell me\s+|help me\s+)*/i, '')
        .replace(/^(?:what\s+is\s+the\s+meaning\s+of|what(?:'s|s)?\s+the\s+meaning\s+of|meaning\s+of|what\s+does|what\s+do|explain\s+(?:the\s+(?:word|meaning\s+of|term)\s+)?|tell\s+me\s+about|define)\s+/i, '')
        .replace(/\s+(?:mean|means|meaning)(?:\s+in\s+(?:english|nepali|yakthung|limbu|sirijonga))?[\?\!.]*$/i, '')
        .replace(/\s+(?:in\s+(?:english|nepali|yakthung|limbu|sirijonga))[\?\!.]*$/i, '')
        .replace(/["'“”‘’\?\!\.]+/g, '')
        .trim();
}

/**
 * Yakthung Mini-AI Conversational Brain (100% Built-in, Intent-Aware, Zero Quota).
 * Replies naturally in Chat Tutor mode instead of mechanically translating every English sentence.
 */
function buildOfflineAiReply(userPrompt) {
    const raw = String(userPrompt || '').trim();
    const cleanedIcon = raw.replace(/^[^\p{L}\p{N}\u1900-\u194f]+/u, '').trim();
    const q = cleanedIcon.toLowerCase();
    const qNoLeadGreeting = q.replace(/^(?:hi|hii+|hello|helo|hey|heyy+|sewaro|namaste|namaskar)[,\s!]+(?=\S)/i, '').trim();
    const qActive = qNoLeadGreeting || q;

    // 0. Check if user is answering an active mini-quiz in chat!
    if (aiState.pendingQuiz && !qActive.includes('quiz') && !qActive.includes('explain')) {
        if (/^(skip|stop|cancel|exit|quit|pass)$/i.test(qActive)) {
            aiState.pendingQuiz = null;
            return {
                title: 'Quiz Ended',
                text: 'No problem! Ask me any question, word meaning, or type "quiz me" anytime.',
                chips: ['💬 Practice Greeting', '🎓 Teach me a word']
            };
        }
        const target = aiState.pendingQuiz;
        aiState.pendingQuiz = null;
        const cleanAns = qActive.replace(/["'?!.]/g, '').trim();
        const isCorrect =
            cleanAns === target.latin.toLowerCase() ||
            cleanAns === target.char.toLowerCase() ||
            (target.deva && cleanAns === target.deva.toLowerCase()) ||
            aiSimilarity(cleanAns, target.latin.toLowerCase()) >= 0.8;

        if (isCorrect) {
            return {
                title: '🎉 Correct! Nuba!',
                text: `Spot on! ${target.char} is "${target.latin}" (${target.deva}), used in ${target.wordLimbu} (${target.wordLatin} — ${target.meaning}). Want another question?`,
                limbu: target.char,
                latin: `${target.latin} (${target.deva})`,
                speakText: target.latin,
                chips: ['❓ Quiz me again', '💬 Practice Greeting']
            };
        }
        return {
            title: 'Almost there! Good try',
            text: `That character (${target.char}) is read as "${target.latin}" (${target.deva}), as in ${target.wordLimbu} (${target.wordLatin} — ${target.meaning}). Let's try another!`,
            limbu: target.char,
            latin: `${target.latin} (${target.deva})`,
            speakText: target.latin,
            chips: ['❓ Quiz me again', '📖 Explain Matras']
        };
    }

    // 1. Contextual replies when Mini-AI asked learner's name or well-being
    const nameMatch = raw.match(/(?:my name is|i am called|name's)\s+([a-zA-Z][a-zA-Z\s'-]{1,24})/i)
        || (aiState.context.askedName && /^[a-zA-Z]{2,18}$/.test(cleanedIcon) && !searchYakthungKnowledge(q).length ? [null, cleanedIcon] : null);
    if (nameMatch && nameMatch[1]) {
        aiState.context.askedName = false;
        const rawPerson = nameMatch[1].trim().replace(/[?.!]+$/, '');
        const userName = rawPerson.split(/\s+/).map(p => p[0].toUpperCase() + p.slice(1)).join(' ');
        const nameLimbu = transliterateRomanToLimbu(rawPerson, { isProperNoun: true });
        return {
            title: `Sewaro, ${userName}!`,
            text: `Nice to meet you! Here is your name in Sirijonga script and how to introduce yourself in Phedape Limbu:`,
            limbu: `\u1900\u1931\u1903\u1920 \u1914\u1921\u1931 ${nameLimbu}`,
            latin: `Anga ming ${userName} ("My name is ${userName}")`,
            speakText: `Sewaro ${userName}`,
            chips: ['💬 Practice Greeting', '❓ Quiz me', '📖 Explain Chuk-sak']
        };
    }

    if (aiState.context.askedWellBeing && /^(good|fine|great|ok|okay|well|i'?m good|i'?m fine|doing great|doing well|nuba|nubaro)[\s!?.]*$/i.test(qActive)) {
        aiState.context.askedWellBeing = false;
        return {
            title: 'Wonderful to hear! (Nubaro)',
            text: 'Glad you are doing well! In Limbu you can reply "ᤏᤢᤒᤠᤖᤥ" (Nubaro — I am well!), and "ᤏᤥᤃᤣᤴ" (Nogen — Thank you). What would you like to ask or learn next?',
            limbu: '\u190f\u1922\u1912\u1920\u1916\u1925 • \u190f\u1925\u1903\u1923\u1934',
            latin: 'Nubaro • Nogen',
            speakText: 'Nubaro, Nogen',
            chips: ['🎓 Teach me a word', '❓ Quiz me', '🙏 Meaning of Sewaro']
        };
    }

    // 2. API / Model / Connection / Quota Status Questions (e.g. "are you working on API?")
    if (/\b(api|gemini|live ai|offline|online|working on|connected|powered by|which model|what model|proxy|vault|credits? left|how many credits)\b/i.test(qActive)) {
        const st = getLiveAiRuntimeStatus();
        const tierLine = st.quota.isAdminBypass ? 'Admin Unlimited' : `${st.quota.label} (${st.quota.remaining}/${st.quota.limit} credits left)`;
        if (st.isLiveReady) {
            return {
                title: 'Live Gemini API Status ✅',
                text: `Yes! I am connected to live Google Gemini API (${st.backend.model}) via ${st.modeName}.\n• Active Rank: ${tierLine}\n• Ask me anything naturally — meanings, grammar, conversation, or cultural context!`,
                chips: ['💬 Practice Greeting', '🎓 Teach me a word', '❓ Quiz me']
            };
        }
        const reason = !st.quota.canUseAi
            ? 'Your account does not have active Rank AI credits yet.'
            : (!st.isOnline
                ? 'Your device appears to be offline right now.'
                : (aiState.lastLiveError
                    ? `Live Gemini call fell back due to: ${aiState.lastLiveError}`
                    : 'No Live Gemini API key or proxy URL is saved for this session yet.'));
        return {
            title: 'AI Engine Status: Built-in Mini-AI 🤖',
            text: `Right now I am replying using the built-in Offline Yakthung Mini-AI engine (not live Gemini API).\n• Why: ${reason}\n• Rank Status: ${tierLine}\n• To enable live Gemini API (${st.backend.model}): save your key in Admin → Rank AI Key Vault (and publish Firestore rules) or paste a key in ⚙️ Settings.`,
            chips: ['🎓 Teach me a word', '📖 Explain Chuk-sak', '❓ Quiz me']
        };
    }

    // 3. Identity Questions ("Who are you?", "What are you?")
    if (/\b(your name|who are you|what are you|who made you|tell me about yourself|are you (?:a |an )?(?:ai|bot|robot|real|human))\b/i.test(qActive)) {
        const st = getLiveAiRuntimeStatus();
        aiState.context.askedName = true;
        const engineDesc = st.isLiveReady
            ? `I'm powered live by Gemini API (${st.backend.model}) and grounded in authentic Phedape Limbu script rules.`
            : `Right now I'm running on the built-in Offline Yakthung Mini-AI brain (always available without using external API calls).`;
        return {
            title: 'Sewaro! I am Yakthung Pan AI 🤖',
            text: `Hello! I am your Yakthung Pan AI Companion and Phedape Limbu Tutor.\n${engineDesc}\n\nYou can chat with me naturally, ask what Limbu words mean, practice greetings, or ask me to quiz you. What is your name?`,
            chips: ['💬 Practice Greeting', '❓ Quiz me', '🎓 Teach me a word']
        };
    }

    // 4. Casual Small-Talk ("How are you?", "What's up?", "Bye", "Nice to meet you")
    if (/^(?:how are (?:you|u)|how's it going|hows it going|how r u|what'?s up|whats up|are you ok(?:ay)?|nice to meet you|good night|bye|goodbye|see you|have a good day|how do you do)[\s!?.]*$/i.test(qActive)) {
        if (/bye|goodbye|see you|good night/i.test(qActive)) {
            return {
                title: 'Khema! See you soon 👋',
                text: 'Goodbye and happy learning! Come back anytime to practice Yakthung Pan and Sirijonga script.',
                limbu: '\u190f\u1925\u1903\u1923\u1934',
                latin: 'Nogen! (Thank you)',
                speakText: 'Nogen',
                chips: ['💬 Practice Greeting', '🎓 Teach me a word']
            };
        }
        aiState.context.askedWellBeing = true;
        return {
            title: 'Nubaro! Doing great, thank you 😊',
            text: 'Hello! I am doing well ("ᤏᤢᤒᤠᤖᤥ" Nubaro) and ready to help you learn Phedape Limbu! How are you doing today, or what would you like to explore?',
            chips: ['💚 Nubaro (I am fine)', '🎓 Teach me a word', '❓ Quiz me']
        };
    }

    // 5. Greetings ("Hi", "Hello", "Hey there", "Sewaro", "Good morning", etc.)
    const pureGreetingPattern = /^(?:hi|hii+|hello|helo|hey|heyy+|sewaro|sewaroo|namaste|namaskar|good morning|good afternoon|good evening|good day|greetings|yo)[\s,!.]*(?:there|friend|ai|tutor|bot|buddy|bro|sir|ma'am|everyone)?[\s!?.]*$/i;
    if (pureGreetingPattern.test(q) || (!isExplicitTranslationRequest(q) && !isExplainOrMeaningRequest(q) && /^(?:hi|hello|hey|sewaro|namaste)\b/i.test(q) && q.split(/\s+/).length <= 4 && !searchYakthungKnowledge(q).some(m => m.score >= 85 && q !== 'sewaro' && q !== 'namaste'))) {
        aiState.context.askedWellBeing = true;
        return {
            title: 'Sewaro! Hello & Greetings 🙏',
            text: 'Hello! Warm Yakthung greetings — "Sewaro!" (ᤛᤣᤘᤠᤖᤥ).\nHow can I help you today? You can ask me what a word means, chat with me, practice conversation, or take a quick quiz!',
            limbu: '\u191b\u1923\u1918\u1920\u1916\u1925',
            latin: 'Sewaro! (Hello / Greetings)',
            speakText: 'Sewaro',
            chips: ['🗣️ Who are you?', '🎓 Teach me a word', '❓ Quiz me', '💚 I am fine']
        };
    }

    // 6. Place / Origin recognition ("I am from Dharan", "my village is Phedap")
    const placeMatch = raw.match(/(?:i am from|i'm from|im from|i live in|come from|my village is|my city is)\s+([a-zA-Z][a-zA-Z\s'-]{1,28})/i);
    if (placeMatch && placeMatch[1]) {
        const placeName = placeMatch[1].trim().replace(/[?.!]+$/, '');
        const nicePlace = placeName.split(/\s+/).map(p => p[0].toUpperCase() + p.slice(1)).join(' ');
        const placeLimbu = transliterateRomanToLimbu(placeName, { isProperNoun: true });
        return {
            title: `Beautiful place: ${nicePlace}!`,
            text: `How nice! Here is how to write "${nicePlace}" in Sirijonga script and say "My home/place is ${nicePlace}":`,
            limbu: `\u1900\u1931\u1903\u1920 \u191c\u1921\u1936 ${placeLimbu}`,
            latin: `Anga him ${nicePlace} (${placeLimbu})`,
            speakText: nicePlace,
            chips: ['💬 Practice Greeting', '🎓 Teach me a word', '❓ Quiz me']
        };
    }

    // 7. Follow-up context ("break it down", "spell it", "what about <word>")
    if ((qActive.includes('break it down') || qActive.includes('spell it') || qActive.includes('which letters')) && aiState.context.lastWord) {
        const lw = aiState.context.lastWord;
        const parts = breakdownLimbuSyllables(lw.limbu).map(b => `${b.char} → ${b.roman} (${b.role})`).join('\n• ');
        return {
            title: `Letter-by-Letter Breakdown: ${lw.latin}`,
            text: `Here is how "${lw.limbu}" is built:\n• ${parts || lw.limbu}`,
            limbu: lw.limbu,
            latin: lw.latin,
            speakText: lw.latin,
            chips: ['📖 Explain Matras', '❓ Quiz me']
        };
    }

    const followUpMatch = qActive.match(/^(?:what about|how about)\s+([a-zA-Z\s]{1,28})[\?\!.]*$/i);
    if (followUpMatch && followUpMatch[1]) {
        const targetQuery = followUpMatch[1].trim();
        const hits = searchYakthungKnowledge(targetQuery);
        if (hits.length && hits[0].score >= 65) {
            const tr = translateYakthungOffline(targetQuery, 'en-to-lim');
            aiState.context.lastWord = tr;
            return {
                title: `Yakthung Mini-AI • "${targetQuery}"`,
                text: `${tr.translation}${tr.deva ? `\nDevanagari: ${tr.deva}` : ''}${tr.note ? `\nNote: ${tr.note}` : ''}`,
                limbu: tr.limbu,
                latin: tr.latin,
                speakText: tr.latin,
                chips: ['🔊 Break it down', '❓ Quiz me', '🙏 Meaning of Nogen']
            };
        }
    }

    // 8. Conversational appreciation, help, motivation, & daily lesson intents
    if (/^(thanks|thank you|thank u|nogen|dhanyabad|nice|awesome|cool|great|wow|ok|okay)[\s!.]*$/i.test(qActive) || (qActive.includes('thank you') && !isExplicitTranslationRequest(qActive) && !isExplainOrMeaningRequest(qActive))) {
        return {
            title: 'Nogen! You are very welcome 🙏',
            text: 'Happy to help! In Phedape Limbu, "Thank you" is ᤏᤥᤃᤣᤴ (Nogen). Ask me any meaning, grammar rule, or word whenever you want.',
            limbu: '\u190f\u1925\u1903\u1923\u1934',
            latin: 'Nogen (Thank you)',
            speakText: 'Nogen',
            chips: ['🎓 Teach me a word', '❓ Quiz me', '💬 Practice Greeting']
        };
    }

    if (qActive.includes('help me') || qActive.includes('what can you do') || qActive.includes('how do i use') || qActive.includes('teach me') || qActive.includes('new word')) {
        if (qActive.includes('word') || qActive.includes('something new') || qActive.includes('sentence')) {
            const starterWords = AI_PHRASEBOOK.filter(p => p.cat !== 'number').slice(0, 28);
            const item = starterWords[aiState.lessonCursor % starterWords.length];
            aiState.lessonCursor++;
            aiState.context.lastWord = item;
            return {
                title: `Word of the Moment: "${item.english[0].toUpperCase() + item.english.slice(1)}"`,
                text: `• Meaning: ${item.english[0].toUpperCase() + item.english.slice(1)} (${item.nepali})\n• Sirijonga: ${item.limbu}\n• Sound: ${item.latin} (${item.deva})\n• Tip: ${item.note}`,
                limbu: item.limbu,
                latin: item.latin,
                speakText: item.latin,
                chips: ['🎓 Teach me another word', '🔊 Break it down', '❓ Quiz me']
            };
        }
        return {
            title: 'How I Can Help You Learn 🤖',
            text: 'Chat with me just like a tutor! You can ask:\n• "What is the meaning of Sewaro?" or "Explain Chuk-sak"\n• "Translate water in Limbu" or "How do you say Thank you?"\n• "Are you working on API?" or "What level am I on?"\n• "Teach me a word" or "Quiz me"\n\nTip: For quick word-by-word script conversion, you can also tap the 🔄 Instant Translator tab above!',
            chips: ['🎓 Teach me a word', '💧 Meaning of Water', '❓ Quiz me']
        };
    }

    if (qActive.includes('i want to learn') || qActive.includes('want to speak limbu') || qActive.includes('learn limbu') || qActive.includes('start learning')) {
        return {
            title: 'Nuba! Great decision to learn Yakthung Pan! 🏔️',
            text: 'Start with 3 quick steps:\n1. Learn the first greeting: ᤛᤣᤘᤠᤖᤥ (Sewaro = Hello) & ᤏᤥᤃᤣᤴ (Nogen = Thank you).\n2. Practice tracing Row 1 consonants (ᤁ ᤂ ᤃ ᤅ) on the Trail.\n3. Tap "Teach me a word" right here anytime!',
            limbu: '\u191b\u1923\u1918\u1920\u1916\u1925 • \u190f\u1925\u1903\u1923\u1934',
            latin: 'Sewaro • Nogen',
            speakText: 'Sewaro, Nogen',
            chips: ['🎓 Teach me a word', '💬 Practice Greeting', '📈 My progress']
        };
    }

    // 9. Progress Questions
    if (qActive.includes('my progress') || qActive.includes('what level') || qActive.includes('should i learn') || qActive.includes('my stats')) {
        const snap = getLearnerProgressSummary();
        return {
            title: 'Your Mountain Trail Progress 🏔️',
            text: `You are currently unlocked up to Level ${snap.lvlNum} of ${snap.totalLvls} (${snap.curTitle}), with ${snap.xp} XP and ${snap.mastered} mastered script items!`,
            limbu: '\u190f\u1922\u1912\u1920!',
            latin: `Nuba! (Level ${snap.lvlNum}/${snap.totalLvls})`,
            speakText: 'Nuba!',
            chips: ['❓ Quiz me', '🎓 Teach me a word', '🔢 Count 1 to 10']
        };
    }

    // 10. Conversation Roleplay trigger
    if (qActive.includes('practice greeting') || qActive.includes('talk in limbu') || qActive.includes('conversation')) {
        aiState.context.askedWellBeing = true;
        return {
            title: 'Let Us Practice Phedape Limbu! 💬',
            text: '• Greeting: ᤛᤣᤘᤠᤖᤥ (Sewaro — Hello)\n• I ask you: ᤁᤢᤛᤱ ᤏᤢᤒᤠ? (Kusang nuba? — How are you?)\nTry replying "Nubaro" or "I am fine"!',
            limbu: '\u191b\u1923\u1918\u1920\u1916\u1925 • \u1901\u1922\u191b\u1931 \u190f\u1922\u1912\u1920?',
            latin: 'Sewaro! Kusang nuba?',
            speakText: 'Sewaro! Kusang nuba?',
            chips: ['💚 Nubaro (I am fine)', '🙏 Translate "Thank you"', '🗣️ Who are you?']
        };
    }

    // 11. Grammar / Script & Culture Topic Explanations
    if (qActive.includes('chuk') || qActive.includes('half letter') || qActive.includes('final consonant')) {
        return {
            title: 'Chuk-sak (Subjoined Half Consonants)',
            text: 'Chuk-sak are 8 small subjoined final consonants placed at the end of a syllable without a vowel:\n• ᤁ ➔ ᤰ (-k) as in ᤕᤰ (Yak)\n• ᤅ ➔ ᤱ (-ng) as in ᤌᤢᤱ (Thung)\n• ᤋ ➔ ᤳ (-t) as in ᤕᤳ (Yat)\n• ᤏ ➔ ᤴ (-n) as in ᤐᤠᤴ (Pan)\n• ᤐ ➔ ᤵ (-p), ᤔ ➔ ᤶ (-m), ᤖ ➔ ᤷ (-r), ᤗ ➔ ᤸ (-l).',
            limbu: '\u1930  \u1931  \u1933  \u1934  \u1935  \u1936  \u1937  \u1938',
            latin: 'k, ng, t, n, p, m, r, l',
            speakText: 'Yakthung Pan',
            chips: ['📖 Explain Matras', '📖 Explain Kusek Marks']
        };
    }

    if (qActive.includes('matra') || qActive.includes('saknam') || qActive.includes('amma') || qActive.includes('pechwa')) {
        return {
            title: 'Saknam-sak (8 Vowel Matras)',
            text: 'Saknam-sak attach to any of the 25 base consonants (example with ᤁ Ka):\n• ᤁ + ᤠ = ᤁᤠ (Kaa)\n• ᤁ + ᤡ = ᤁᤡ (Ki)\n• ᤁ + ᤢ = ᤁᤢ (Ku)\n• ᤁ + ᤣ = ᤁᤣ (Ke)\n• ᤁ + ᤤ = ᤁᤤ (Kai)\n• ᤁ + ᤥ = ᤁᤥ (Ko)\n• ᤁ + ᤦ = ᤁᤦ (Kau)\n• ᤁ + ᤧ = ᤁᤧ (Kae)',
            limbu: '\u1901\u1920  \u1901\u1921  \u1901\u1922  \u1901\u1923  \u1901\u1924  \u1901\u1925  \u1901\u1926  \u1901\u1927',
            latin: 'Kaa, Ki, Ku, Ke, Kai, Ko, Kau, Kae',
            speakText: 'Kaa, Ki, Ku, Ke, Kai, Ko, Kau, Kae',
            chips: ['📖 Explain Chuk-sak', '✍️ Write "Sewaro"']
        };
    }

    if (qActive.includes('vowel') || qActive.includes('kubung') || qActive.includes('consonant')) {
        const isVow = qActive.includes('vowel') || qActive.includes('kubung');
        return {
            title: isVow ? 'Kubung-sak (9 Pure Vowels)' : 'Sirijonga 25 Consonants',
            text: isVow
                ? 'Sirijonga has 9 independent vowels built using the vowel carrier ᤀ + matras:\nᤀ (A), ᤀᤠ (Aa), ᤀᤡ (I), ᤀᤢ (U), ᤀᤣ (E), ᤀᤤ (Ai), ᤀᤥ (O), ᤀᤦ (Au), ᤀᤧ (Ae).'
                : 'Sirijonga has 25 base consonants arranged in 7 traditional rows, starting with ᤁ (Ka), ᤂ (Kha), ᤃ (Ga), ᤅ (Nga). Every consonant naturally carries the short "a" vowel unless modified by a Matra or Chuk-sak!',
            limbu: isVow ? '\u1900  \u1900\u1920  \u1900\u1921  \u1900\u1922  \u1900\u1923' : '\u1901  \u1902  \u1903  \u1905  \u1906',
            latin: isVow ? 'A, Aa, I, U, E ...' : 'Ka, Kha, Ga, Nga, Cha ...',
            speakText: isVow ? 'A, Aa, I, U, E' : 'Ka, Kha, Ga, Nga',
            chips: ['📖 Explain Matras', '❓ Quiz me']
        };
    }

    if (qActive.includes('kusek') || qActive.includes('ektum') || qActive.includes('muphreng') || qActive.includes('kemphreng') || qActive.includes('sa-i')) {
        return {
            title: 'Ektum Conjuncts & Kusek Sound Marks',
            text: '• Ektum-sak adds subjoined medial glides: -ya (ᤩ) as in ᤆᤩᤠ (Chya), -ra (ᤪ) as in ᤒᤪᤢ (Bru), -wa (ᤫ) as in ᤁᤫᤠ (Kwa).\n• Muphreng (᤹) marks an abrupt glottal stop.\n• Kemphreng (᤺) sustains/lengthens the vowel tone.\n• Sa-i (᤻) cancels the inherent "a" sound (like Halanta).',
            limbu: '\u1906\u1929\u1920\u1912\u192a\u1922\u1931',
            latin: 'Chyabrung',
            speakText: 'Chyabrung',
            chips: ['📖 Explain Chuk-sak', '❓ Quiz me']
        };
    }

    if (qActive.includes('count') || qActive.includes('number') || qActive.includes('khanin')) {
        return {
            title: 'Khanin Numbers 0–10',
            text: '0 Thip (᥆), 1 Thik (᥇), 2 Net (᥈), 3 Sum (᥉), 4 Li (᥊), 5 Nga (᥋), 6 Tuk (᥌), 7 Nut (᥍), 8 Yet (᥎), 9 Phang (᥏), 10 Thiboong (᥇᥆).',
            limbu: '\u1946 \u1947 \u1948 \u1949 \u194a \u194b \u194c \u194d \u194e \u194f \u1947\u1946',
            latin: 'Thik, Net, Sum, Li, Nga, Tuk, Nut, Yet, Phang, Thiboong',
            speakText: 'Thik, Net, Sum, Li, Nga, Tuk, Nut, Yet, Phang, Thiboong',
            chips: ['💬 Practice Greeting', '❓ Quiz me']
        };
    }

    if (qActive.includes('quiz') || qActive.includes('test me') || qActive.includes('challenge me')) {
        const pool = [...(typeof SIRIJONGA_25 !== 'undefined' ? SIRIJONGA_25 : []), ...(typeof KUBUNG_VOWELS_9 !== 'undefined' ? KUBUNG_VOWELS_9 : [])];
        const sample = pool.length ? pool[Math.floor(Math.random() * pool.length)] : { char: '\u1901', latin: 'Ka', deva: 'क', wordLimbu: '\u1901\u1920\u1936', wordLatin: 'Kam', meaning: 'Friend' };
        aiState.pendingQuiz = sample;
        return {
            title: 'Quick AI Script Quiz! 🎯',
            text: `What sound does this Sirijonga character make?\n\nHint: Think of the word "${sample.wordLatin}" (${sample.meaning}).\nReply with your guess (e.g. "Ka") or type "skip"!`,
            limbu: sample.char,
            latin: `Guess this ${sample.category || 'letter'}!`,
            speakText: sample.latin,
            chips: ['Skip']
        };
    }

    // 12. Limbu Script Input -> Decode + Meaning + Breakdown
    if (containsLimbuScript(raw)) {
        const targetLimbu = extractExplainTarget(raw) || raw;
        const limbuOnly = (targetLimbu.match(/[\u1900-\u194f\s]+/g) || [raw]).join(' ').trim();
        const tr = translateYakthungOffline(limbuOnly, 'lim-to-en');
        aiState.context.lastWord = tr;
        const breakdownStr = (tr.breakdown || []).map(b => `${b.char} (${b.roman})`).join(' · ');
        return {
            title: isExplainOrMeaningRequest(qActive) ? `Meaning & Script Analysis` : 'Sirijonga Script Analysis',
            text: `${tr.translation}\nPronunciation: ${tr.latin}${tr.note ? '\n' + tr.note : ''}${breakdownStr ? '\nLetters: ' + breakdownStr : ''}`,
            limbu: tr.limbu,
            latin: tr.latin,
            speakText: tr.latin,
            chips: ['📖 Explain Matras', '🙏 Meaning of Sewaro']
        };
    }

    // 13. Meaning / Explanation Requests ("what is the meaning of X", "explain X", "what does X mean")
    if (isExplainOrMeaningRequest(qActive)) {
        const target = extractExplainTarget(qActive);
        if (target && target.toLowerCase() !== qActive) {
            const hits = searchYakthungKnowledge(target);
            if (hits.length > 0 && hits[0].score >= 65) {
                const hit = hits[0];
                aiState.context.lastWord = hit;
                return {
                    title: `Meaning of "${target}"`,
                    text: `• Meaning: ${hit.meaning}\n• Phedape Limbu: ${hit.latin} (${hit.limbu})${hit.deva ? `\n• Nepali / Devanagari: ${hit.deva}` : ''}${hit.note ? `\n• Explanation: ${hit.note}` : ''}`,
                    limbu: hit.limbu,
                    latin: hit.latin,
                    speakText: hit.latin,
                    chips: ['🔊 Break it down', '🎓 Teach me a word', '❓ Quiz me']
                };
            }
        }
        return {
            title: `Explanation (${target ? `"${target}"` : 'AI Tutor'})`,
            text: `In offline Mini-AI mode I only have verified Phedape Limbu dictionary entries and grammar rules stored locally — I don't have a dictionary explanation for "${target || cleanedIcon}" offline.\n\n• For general explanations in English/Limbu, connect Live Gemini API in Admin → Rank AI Key Vault.\n• If you wanted phonetic Sirijonga script spelling instead, tap the 🔄 Instant Translator tab above!`,
            chips: ['🎓 Teach me a word', '📖 Explain Chuk-sak', '❓ Quiz me']
        };
    }

    // 14. Explicit Translation Requests OR Clear Short Vocabulary/Name/Place Lookups
    const isShortLookup = !isExplainOrMeaningRequest(qActive)
        && !/\b(why|who|what|when|where|which|are|is|am|were|was|do|does|did|can|could|would|should|will|have|has|had|not)\b/i.test(qActive)
        && qActive.split(/\s+/).filter(Boolean).length <= 2
        && (searchYakthungKnowledge(qActive).some(h => h.score >= 70) || /^[A-Z]/.test(cleanedIcon));

    if (isExplicitTranslationRequest(qActive) || isShortLookup) {
        const tr = translateYakthungOffline(raw, 'en-to-lim');
        if (tr) {
            aiState.context.lastWord = tr;
            const breakdownStr = (tr.breakdown || []).slice(0, 8).map(b => `${b.char} (${b.roman})`).join(' · ');
            return {
                title: tr.isExact ? 'Phedape Limbu Translation' : 'Yakthung Script Spelling',
                text: `${tr.translation}${tr.deva ? `\nDevanagari: ${tr.deva}` : ''}${tr.note ? `\nNote: ${tr.note}` : ''}${breakdownStr ? `\nBreakdown: ${breakdownStr}` : ''}`,
                limbu: tr.limbu,
                latin: tr.latin,
                speakText: tr.latin,
                chips: ['🔊 Break it down', '💬 Practice Greeting', '❓ Quiz me']
            };
        }
    }

    // 15. General Conversational Fallback (DO NOT word-translate English chat sentences!)
    const st = getLiveAiRuntimeStatus();
    return {
        title: 'Yakthung AI Chat Tutor 🤖',
        text: st.isLiveReady
            ? `I heard you! Could you clarify what you'd like help with? You can ask me anything in conversation, ask what a Limbu word means, or say "Translate ..." to convert a phrase.`
            : `I'm listening! Right now I'm running on Offline Mini-AI, so I handle Phedape Limbu tutoring, word meanings, script breakdowns, greetings, and quizzes (while full open-ended chat activates automatically once your Live Gemini API key is saved in Admin → Rank AI Key Vault).\n\nWant to translate "${cleanedIcon.slice(0, 40)}" phonetically? Try saying "Translate ${cleanedIcon.slice(0, 30)}" or use the 🔄 Instant Translator tab!`,
        chips: ['🎓 Teach me a word', '💬 Practice Greeting', '❓ Quiz me', '🗣️ Are you working on API?']
    };
}

function getEffectiveAiQuota() {
    if (typeof getAiSubscriptionStatus === 'function') {
        return getAiSubscriptionStatus();
    }
    return {
        tier: 'free',
        isAdminBypass: false,
        label: 'Free Plan',
        badge: 'Free',
        limit: 0,
        used: 0,
        remaining: 0,
        canUseAi: false,
        allowProModel: false
    };
}

function toggleAiPlansCard() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    aiState.showUpgradeCard = !aiState.showUpgradeCard;
    renderAiWorkspace();
}

function copyAiActivationUid() {
    let uidText = 'Sign in with Google or Email first to get your Account ID.';
    try {
        const fbUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
        if (fbUser && fbUser.uid) {
            uidText = `${fbUser.displayName || fbUser.email || 'Learner'} | UID: ${fbUser.uid}`;
        }
    } catch (e) {}
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(uidText).catch(() => {});
    }
    if (typeof showToast === 'function') {
        showToast('Account ID copied! Send it to Admin after subscribing to unlock your AI Pass.', '👑');
    }
}

function resolveRankAiBackend(quota) {
    if (!quota || !quota.canUseAi) {
        return { proxyUrl: '', apiKey: '', model: 'gemini-3.5-flash-lite' };
    }
    const vault = (typeof window !== 'undefined' && window.__rankAiRuntimeConfig) ? window.__rankAiRuntimeConfig : {};
    const proxyUrl = String(vault.proxyUrl || aiState.proxyUrl || '').trim();
    const apiKey = String(vault.geminiApiKey || aiState.apiKey || '').trim();
    const deluxeDefault = vault.deluxeModel || 'gemini-3-flash-preview';
    const normalDefault = vault.normalModel || 'gemini-3.5-flash-lite';
    const chosen = aiState.model || '';
    const model = quota.allowProModel
        ? (chosen === 'gemini-2.5-pro' || !chosen ? deluxeDefault : (chosen === 'gemini-2.5-flash' ? normalDefault : chosen))
        : normalDefault;
    return { proxyUrl, apiKey, model };
}

/**
 * Live Gemini AI Call (Restricted strictly to active Rank Members: Ningwa Scholar / Sewa Hang Deluxe, or Admin).
 * Always grounded with local lexicon matches so Sirijonga script stays accurate.
 */
async function callGeminiTutor(userPrompt) {
    const quota = getEffectiveAiQuota();
    if (!quota.canUseAi) {
        throw new Error(quota.tier === 'free' ? 'SUBSCRIPTION_REQUIRED' : 'CREDITS_EXHAUSTED');
    }
    const backend = resolveRankAiBackend(quota);
    if (!backend.proxyUrl && !backend.apiKey) throw new Error('NO_AI_BACKEND');

    const wantsTranslation = isExplicitTranslationRequest(userPrompt);
    const lexiconHints = searchYakthungKnowledge(wantsTranslation ? extractTranslationTarget(userPrompt) : userPrompt)
        .map(m => `- "${m.meaning}": Sirijonga=${m.limbu}, Roman=${m.latin}`)
        .join('\n');

    const systemPrompt = [
        'You are Yakthung Pan AI, a warm, intelligent conversational companion and tutor specializing in the Phedape Limbu language and authentic Unicode Sirijonga script (U+1900 to U+194F).',
        `Runtime info: You are currently running LIVE via ${backend.proxyUrl ? 'Rank Proxy + Gemini API' : 'Google Gemini API'} using model "${backend.model}" (Active Rank: ${quota.label}).`,
        'CRITICAL CONVERSATION RULES:',
        '1. Reply naturally and conversationally to what the user actually said or asked.',
        '2. NEVER mechanically translate greetings ("hi", "hello"), casual chat ("how are you"), or questions about you ("who are you?", "are you working on API?") into Limbu word-by-word.',
        '   - On "hi"/"hello": greet back warmly (e.g., "Hello! Sewaro (ᤛᤣᤘᤠᤖᤥ)!") and ask how you can help.',
        '   - On "are you working on API?" / "which model?": directly confirm yes, you are running live on Gemini API and state your model name.',
        '3. When the user asks "what is the meaning of X" or "explain X", focus on explaining the meaning, usage, and pronunciation clearly in plain English — do NOT re-translate their English question.',
        '4. Only provide full English-to-Limbu translations (with Sirijonga Unicode script, pronunciation, and Phedape dialect accuracy such as Water = ᤆᤫᤠ Chwa) when the user explicitly asks to translate, spell, or say something in Limbu.',
        lexiconHints ? `Verified dictionary references if helpful:\n${lexiconHints}` : ''
    ].filter(Boolean).join('\n');

    const historyTurns = (aiState.messages || [])
        .filter(m => m && m.text && !String(m.title || '').includes('Subscription & Credits Required'))
        .slice(-8)
        .map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: String(m.text).slice(0, 600) }]
        }));
    const lastTurn = historyTurns[historyTurns.length - 1];
    const contents = (lastTurn && lastTurn.role === 'user' && lastTurn.parts[0].text === userPrompt)
        ? historyTurns
        : [...historyTurns, { role: 'user', parts: [{ text: userPrompt }] }];

    let replyText = '';
    if (backend.proxyUrl) {
        let idToken = '';
        try {
            const fbUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
            if (fbUser && typeof fbUser.getIdToken === 'function') {
                idToken = await fbUser.getIdToken();
            }
        } catch (e) {}
        const headers = { 'Content-Type': 'application/json' };
        if (idToken) headers['Authorization'] = `Bearer ${idToken}`;
        const res = await fetch(backend.proxyUrl, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                prompt: userPrompt,
                contents,
                systemPrompt,
                model: backend.model,
                aiTier: quota.tier
            })
        });
        if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
        const payload = await res.json();
        replyText = payload?.text || payload?.reply || payload?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
    } else {
        const modelsToTry = backend.model === 'gemini-3.5-flash-lite'
            ? ['gemini-3.5-flash-lite']
            : [backend.model, 'gemini-3.5-flash-lite'];
        let lastErr = null;
        for (const mdl of modelsToTry) {
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mdl)}:generateContent?key=${encodeURIComponent(backend.apiKey)}`;
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    systemInstruction: { parts: [{ text: systemPrompt }] },
                    contents,
                    generationConfig: { temperature: 0.55, maxOutputTokens: 650 }
                })
            });
            if (res.ok) {
                const payload = await res.json();
                replyText = payload?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
                if (replyText) break;
            } else {
                lastErr = new Error(`Gemini HTTP ${res.status}`);
            }
        }
        if (!replyText && lastErr) throw lastErr;
    }

    if (!replyText) throw new Error('Empty Gemini response');

    const spotlight = wantsTranslation ? translateYakthungOffline(userPrompt, 'auto') : null;
    const limbuMatches = replyText.match(/[\u1900-\u194f]+(?:\s+[\u1900-\u194f]+)*/g);
    const extractedLimbu = limbuMatches && limbuMatches.length ? limbuMatches.slice(0, 3).join(' • ') : '';

    return {
        title: quota.tier === 'deluxe' ? 'Sewa Hang Deluxe • Gemini AI' : 'Ningwa Scholar • Gemini AI',
        text: replyText.trim(),
        limbu: wantsTranslation ? (extractedLimbu ? '' : (spotlight ? spotlight.limbu : '')) : '',
        latin: wantsTranslation && spotlight ? spotlight.latin : '',
        speakText: wantsTranslation && spotlight ? spotlight.latin : '',
        isLive: true
    };
}

function ensureInitialAiGreeting() {
    if (aiState.messages.length === 0) {
        aiState.messages.push({
            role: 'ai',
            title: 'Sewaro! Welcome to Yakthung AI Chat',
            text: 'Hello! I am your Phedape Limbu AI Tutor. Chat with me naturally — greet me, ask what a Limbu word means, ask about my API status, or tap "Instant Translator" whenever you want quick word-by-word script translation.',
            limbu: '\u191b\u1923\u1918\u1920\u1916\u1925 • \u1915\u1930\u190c\u1922\u1931 \u1910\u1920\u1934',
            latin: 'Sewaro • Yakthung Pan',
            speakText: 'Sewaro, Yakthung Pan',
            chips: ['👋 Hi! Who are you?', '🔌 Are you working on API?', '💧 Meaning of "Water"', '❓ Quiz me']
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
    if (modelSelect) aiState.model = modelSelect.value || '';
    aiState.lastLiveError = '';
    saveAiSettingsLocal();
    aiState.showSettings = false;
    renderAiWorkspace();
    if (typeof showToast === 'function') {
        showToast((aiState.proxyUrl || aiState.apiKey) ? 'Live Gemini AI enabled!' : 'Using Built-in Yakthung Mini-AI.', '🤖');
    }
}

function clearAiChatHistory() {
    aiState.messages = [];
    aiState.pendingQuiz = null;
    aiState.context = { lastTopic: '', lastWord: null, askedName: false, askedWellBeing: false };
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
        outBox.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Type an English phrase (e.g. "Water", "Thank you"), a Name/Place ("Phedap", "Kiran"), or Limbu script above.</p>`;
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

    const quota = getEffectiveAiQuota();
    if (!quota.canUseAi) {
        if (typeof triggerHaptic === 'function') triggerHaptic('error');
        aiState.showUpgradeCard = true;
        const needUpgradeMsg = quota.tier === 'free'
            ? 'An active Normal AI Pass (50 credits) or Deluxe AI Pass (300 credits) is required to chat with Yakthung AI.'
            : 'Your Normal AI Pass credits (0 left) are used up! Upgrade to Deluxe AI Pass for 300 credits.';
        if (typeof showToast === 'function') showToast(needUpgradeMsg, '🔒');
        aiState.messages.push({ role: 'user', text });
        aiState.messages.push({
            role: 'ai',
            title: 'AI Subscription & Credits Required',
            text: needUpgradeMsg + '\n\nTap "Upgrade Plan" above to compare Normal Pass (50 credits) and Deluxe Pass (300 credits), or copy your Account ID to activate your pass.'
        });
        saveAiHistory();
        renderAiWorkspace();
        return;
    }

    if (inputEl && presetText === null) inputEl.value = '';
    if (typeof triggerHaptic === 'function') triggerHaptic('light');

    aiState.messages.push({ role: 'user', text });
    aiState.isBusy = true;
    aiState.lastLiveError = '';
    renderAiWorkspace();

    let reply = null;
    const rankBackend = resolveRankAiBackend(quota);
    if ((rankBackend.proxyUrl || rankBackend.apiKey) && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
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

    if (typeof consumeAiCredit === 'function' && !quota.isAdminBypass) {
        await consumeAiCredit(1);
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
    const quota = getEffectiveAiQuota();
    const rankBackend = resolveRankAiBackend(quota);
    const isLive = Boolean(quota.canUseAi && (rankBackend.proxyUrl || rankBackend.apiKey));
    const statusDotClass = isLive ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-sky-400';
    const statusShortText = isLive
        ? `Live Gemini • ${rankBackend.model === 'gemini-3-flash-preview' ? '3 Flash' : '3.5 Lite'}`
        : 'Offline Mini-AI • Phedape Tutor';

    const pctUsed = quota.limit > 0 ? Math.min(100, Math.round((quota.remaining / quota.limit) * 100)) : 0;
    const barColor = quota.tier === 'deluxe'
        ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500'
        : (quota.remaining > 10 ? 'bg-gradient-to-r from-sky-400 to-emerald-400' : 'bg-gradient-to-r from-rose-500 to-orange-400');
    const tierAccentBorder = quota.tier === 'deluxe'
        ? 'border-amber-400/35'
        : (quota.tier === 'normal' ? 'border-sky-400/30' : 'border-white/10');
    const tierIcon = quota.isAdminBypass ? '🛡️' : (quota.tier === 'deluxe' ? '👑' : (quota.tier === 'normal' ? '⚡' : '🔒'));
    const tierShortTitle = quota.isAdminBypass
        ? 'Admin Unlimited'
        : (quota.tier === 'deluxe' ? 'Sewa Hang Deluxe' : (quota.tier === 'normal' ? 'Ningwa Scholar' : 'Free Plan'));
    const creditText = quota.isAdminBypass
        ? 'Unlimited'
        : `${quota.remaining} / ${quota.limit} credits`;
    const ctaText = quota.tier === 'deluxe' ? 'Perks' : (quota.tier === 'normal' ? 'Upgrade' : 'Unlock AI');

    const creditStripHtml = `
        <div class="rounded-2xl bg-[#11182c]/95 border ${tierAccentBorder} px-3.5 py-2.5 flex items-center gap-3 shadow-sm">
            <div class="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sm shrink-0">${tierIcon}</div>
            <div class="flex-1 min-w-0 space-y-1">
                <div class="flex items-center justify-between gap-2 text-[11px]">
                    <span class="font-extrabold text-white truncate">${tierShortTitle}</span>
                    <span class="font-bold shrink-0 ${quota.canUseAi ? 'text-emerald-300' : 'text-slate-400'}">${creditText}</span>
                </div>
                ${!quota.isAdminBypass ? `
                    <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full ${barColor} rounded-full transition-all duration-300" style="width: ${pctUsed}%"></div>
                    </div>
                ` : `
                    <div class="w-full h-1.5 bg-emerald-400/20 rounded-full overflow-hidden">
                        <div class="h-full w-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
                    </div>
                `}
            </div>
            <button type="button" onclick="toggleAiPlansCard()" class="tactile-btn px-3 py-1.5 rounded-xl text-[10px] font-black shrink-0 cursor-pointer transition ${quota.tier === 'deluxe' ? 'bg-amber-400/15 text-amber-200 border border-amber-400/35 hover:bg-amber-400/25' : 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow hover:brightness-105'}">
                ${ctaText}
            </button>
        </div>
    `;

    const plansCardHtml = aiState.showUpgradeCard ? `
        <div class="bg-[#11182c] rounded-2xl p-4 border border-amber-400/35 space-y-3 shadow-xl animate-card-in">
            <div class="flex items-center justify-between">
                <span class="text-xs font-black text-amber-300 uppercase tracking-wider">✨ Choose Your Yakthung AI Rank</span>
                <button type="button" onclick="toggleAiPlansCard()" class="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 hover:text-white cursor-pointer flex items-center justify-center">✕</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div class="p-3.5 rounded-2xl bg-slate-950/70 border ${quota.tier === 'normal' ? 'border-sky-400 ring-1 ring-sky-400/40' : 'border-white/10'} space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-extrabold text-sky-300">⚡ Ningwa Scholar</span>
                        ${quota.tier === 'normal' ? '<span class="text-[9px] px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-bold">ACTIVE</span>' : '<span class="text-[9px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-bold">RANK 1</span>'}
                    </div>
                    <div class="text-lg font-black text-white">50 Credits <span class="text-[11px] font-semibold text-slate-400">/ pass</span></div>
                    <ul class="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
                        <li>Live Gemini 3.5 Flash-Lite tutor</li>
                        <li>Bilingual Phedape &amp; Sirijonga chat</li>
                        <li>Ningwa Scholar rank badge</li>
                    </ul>
                </div>
                <div class="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/15 via-indigo-500/10 to-slate-950/80 border ${quota.tier === 'deluxe' ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-amber-400/35'} space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-extrabold text-amber-300">👑 Sewa Hang Deluxe</span>
                        ${quota.tier === 'deluxe' ? '<span class="text-[9px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 font-bold">ACTIVE</span>' : '<span class="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">6× CREDITS</span>'}
                    </div>
                    <div class="text-lg font-black text-amber-300">300 Credits <span class="text-[11px] font-semibold text-slate-300">/ pass</span></div>
                    <ul class="text-[11px] text-slate-200 space-y-1 list-disc list-inside">
                        <li>Gemini 3 Flash detailed AI tutor</li>
                        <li>Golden Crown + 2× XP eligible</li>
                        <li>Priority Voice Studio &amp; VIP perks</li>
                    </ul>
                </div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                <span class="text-[11px] text-slate-300">Copy your ID and share with Admin to activate:</span>
                <button type="button" onclick="copyAiActivationUid()" class="tactile-btn px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-black cursor-pointer">📋 Copy Account ID</button>
            </div>
        </div>
    ` : '';

    const settingsHtml = aiState.showSettings ? `
        <div class="bg-[#11182c] rounded-2xl p-4 border border-indigo-400/35 space-y-2.5 shadow-xl animate-card-in">
            <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-white">⚙️ Live Gemini API Settings</span>
                <button type="button" onclick="toggleAiSettingsPanel()" class="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 hover:text-white cursor-pointer flex items-center justify-center">✕</button>
            </div>
            <p class="text-[11px] text-slate-300 leading-snug">
                Rank Members automatically receive the app's Live AI backend from the Admin Vault when signed in. Optional overrides below work for Admin/Rank sessions only.
            </p>
            <input type="url" id="aiProxyUrlInput" value="${escapeAiHtml(aiState.proxyUrl)}" placeholder="Firebase/Cloud AI Proxy URL..." class="w-full px-3 py-2.5 rounded-xl bg-slate-950/80 border border-white/12 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400" />
            <input type="password" id="aiGeminiKeyInput" value="${escapeAiHtml(aiState.apiKey)}" placeholder="Or paste Rank Gemini API Key..." class="w-full px-3 py-2.5 rounded-xl bg-slate-950/80 border border-white/12 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400" />
            <div class="flex items-center gap-2">
                <select id="aiGeminiModelSelect" class="flex-1 px-3 py-2.5 rounded-xl bg-slate-950/80 border border-white/12 text-xs text-white focus:outline-none focus:border-indigo-400">
                    <option value="" ${!aiState.model ? 'selected' : ''}>Auto by Rank Tier (Lite / 3 Flash)</option>
                    <option value="gemini-3.5-flash-lite" ${aiState.model === 'gemini-3.5-flash-lite' ? 'selected' : ''}>gemini-3.5-flash-lite (Scholar &amp; Deluxe)</option>
                    <option value="gemini-3-flash-preview" ${aiState.model === 'gemini-3-flash-preview' ? 'selected' : ''}>gemini-3-flash-preview (Deluxe Only)</option>
                </select>
                <button type="button" onclick="saveAiApiKeyFromUI()" class="tactile-btn px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-extrabold cursor-pointer">Save</button>
            </div>
        </div>
    ` : '';

    const liveWarningHtml = aiState.lastLiveError ? `
        <div class="px-3.5 py-2 rounded-xl bg-amber-500/12 border border-amber-400/30 text-[11px] text-amber-200 flex items-center justify-between gap-2">
            <span class="truncate">⚠️ Live Gemini unavailable (${escapeAiHtml(aiState.lastLiveError)}) — using Mini-AI.</span>
            <button type="button" onclick="aiState.lastLiveError=''; renderAiWorkspace();" class="text-xs font-bold shrink-0 cursor-pointer hover:text-white">✕</button>
        </div>
    ` : '';

    let bodyHtml = '';
    if (aiState.mode === 'translate') {
        const dirLabel = aiState.direction === 'en-to-lim'
            ? 'English / Name / Place → Sirijonga'
            : 'Sirijonga → Pronunciation & Meaning';
        bodyHtml = `
            <div class="bg-[#11182c] rounded-3xl p-4 border border-white/12 space-y-3.5 shadow-xl">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-sky-300 flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                        <span>${dirLabel}</span>
                    </span>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" id="aiTransKeyboardBtn" onclick="if(typeof toggleYakthungKeyboardDrawer==='function') toggleYakthungKeyboardDrawer('aiTranslateInput')" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/35 text-[11px] font-bold text-amber-200 cursor-pointer" title="Open Yakthung Keyboard & Writing Pad">⌨️ KB</button>
                        <button type="button" onclick="swapAiTranslateDirection()" class="tactile-btn px-2.5 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/35 text-[11px] font-bold text-indigo-200 cursor-pointer">⇄ Swap</button>
                    </div>
                </div>

                <textarea id="aiTranslateInput" rows="3" onfocus="if(typeof setKeyboardTarget==='function') setKeyboardTarget('aiTranslateInput')" oninput="handleAiTranslateInput(this.value)" placeholder="${aiState.direction === 'en-to-lim' ? 'Type English ("Water", "Thank you") or Names/Places ("Kiran", "Phedap")...' : 'Paste or type Sirijonga script (e.g. ᤛᤣᤘᤠᤖᤥ)...'}" class="no-swipe-capture w-full p-3.5 rounded-2xl bg-slate-950/75 border border-white/12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/70 transition resize-none font-limbu"></textarea>

                <div class="flex flex-wrap gap-1.5">
                    ${['Water', 'Sewaro', 'Thank you', 'Phedap', 'Kathmandu', 'I drink water'].map(w => `
                        <button type="button" data-ai-action="fill-translate" data-ai-text="${escapeAiHtml(w)}" class="tactile-btn px-3 py-1 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 text-[11px] font-semibold text-slate-300 cursor-pointer transition">${escapeAiHtml(w)}</button>
                    `).join('')}
                </div>

                <div id="aiTranslateOutputBox" class="p-4 rounded-2xl bg-slate-950/60 border border-white/10 min-h-[120px] flex flex-col justify-center">
                    <p class="text-xs text-slate-400 text-center">Tap a quick phrase or start typing to translate instantly.</p>
                </div>
            </div>
        `;
    } else {
        const msgsHtml = aiState.messages.map(m => {
            if (m.role === 'user') {
                return `
                    <div class="flex justify-end animate-card-in">
                        <div class="max-w-[82%] rounded-2xl rounded-br-sm px-4 py-2.5 bg-gradient-to-br from-indigo-500 to-blue-600 text-white text-[13px] leading-relaxed font-medium shadow-md">
                            ${escapeAiHtml(m.text)}
                        </div>
                    </div>
                `;
            }
            const limbuBlock = m.limbu ? `
                <div class="mt-2.5 p-3 rounded-xl bg-slate-950/70 border border-amber-400/25 border-l-4 border-l-amber-400 flex items-center justify-between gap-2.5">
                    <div class="min-w-0">
                        <div class="font-limbu text-xl sm:text-2xl text-amber-300 font-bold leading-snug break-words">${escapeAiHtml(m.limbu)}</div>
                        ${m.latin ? `<div class="text-[11px] font-bold text-sky-300 mt-0.5">${escapeAiHtml(m.latin)}</div>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-ai-action="speak" data-ai-text="${escapeAiHtml(m.speakText || m.latin || '')}" class="tactile-btn w-8 h-8 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/35 border border-indigo-400/35 text-xs flex items-center justify-center cursor-pointer" title="Listen">🔊</button>
                        <button type="button" data-ai-action="copy" data-ai-text="${escapeAiHtml(m.limbu)}" class="tactile-btn w-8 h-8 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-xs flex items-center justify-center cursor-pointer" title="Copy">📋</button>
                    </div>
                </div>
            ` : '';
            const chipsHtml = (m.chips && m.chips.length) ? `
                <div class="mt-2.5 flex flex-wrap gap-1.5">
                    ${m.chips.map(ch => `
                        <button type="button" data-ai-action="chip" data-ai-text="${escapeAiHtml(ch)}" class="tactile-btn px-2.5 py-1 rounded-full bg-indigo-500/12 hover:bg-indigo-500/25 border border-indigo-400/25 text-[11px] font-semibold text-indigo-100 cursor-pointer transition">${escapeAiHtml(ch)}</button>
                    `).join('')}
                </div>
            ` : '';
            return `
                <div class="flex items-start gap-2 animate-card-in">
                    <div class="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center text-xs shadow shrink-0 mt-0.5">🤖</div>
                    <div class="flex-1 min-w-0 max-w-[88%] rounded-2xl rounded-tl-sm p-3.5 bg-[#161f36] border border-white/10 shadow-md space-y-1">
                        ${m.title ? `<div class="text-[11px] font-extrabold text-emerald-300 tracking-wide">${escapeAiHtml(m.title)}</div>` : ''}
                        <div class="text-[13px] text-slate-100 whitespace-pre-line leading-relaxed">${escapeAiHtml(m.text)}</div>
                        ${limbuBlock}
                        ${chipsHtml}
                    </div>
                </div>
            `;
        }).join('');

        const typingHtml = aiState.isBusy ? `
            <div class="flex items-start gap-2">
                <div class="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center text-xs shadow shrink-0 mt-0.5">🤖</div>
                <div class="px-4 py-3 rounded-2xl rounded-tl-sm bg-[#161f36] border border-white/10 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-sky-400 animate-bounce" style="animation-delay:0ms"></span>
                    <span class="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style="animation-delay:150ms"></span>
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" style="animation-delay:300ms"></span>
                    <span class="text-[11px] font-semibold text-slate-300 ml-1.5">Thinking...</span>
                </div>
            </div>
        ` : '';

        bodyHtml = `
            <div class="flex flex-col gap-2.5">
                <div id="aiChatMessages" class="no-swipe-capture rounded-3xl bg-[#0c1222]/90 border border-white/10 p-3.5 space-y-3.5 min-h-[260px] max-h-[52vh] overflow-y-auto shadow-inner">
                    ${msgsHtml}
                    ${typingHtml}
                </div>

                <form onsubmit="event.preventDefault(); sendAiChatMessage();" class="bg-[#11182c] rounded-2xl p-2 border border-white/15 flex items-center gap-2 shadow-xl focus-within:border-indigo-400/70 transition">
                    <button type="button" id="aiChatKeyboardBtn" onclick="if(typeof toggleYakthungKeyboardDrawer==='function') toggleYakthungKeyboardDrawer('aiChatInput')" class="tactile-btn w-10 h-10 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/35 text-sm flex items-center justify-center shrink-0 cursor-pointer" title="Open Yakthung Keyboard & Writing Pad">⌨️</button>
                    <input id="aiChatInput" type="text" autocomplete="off" onfocus="if(typeof setKeyboardTarget==='function') setKeyboardTarget('aiChatInput')" placeholder="Ask your Limbu AI tutor anything..." class="no-swipe-capture flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400/60" />
                    <button type="submit" class="tactile-btn h-10 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:brightness-110 text-white text-xs font-extrabold shadow-md cursor-pointer shrink-0 flex items-center gap-1">
                        <span>Send</span><span>➤</span>
                    </button>
                </form>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="rounded-3xl bg-gradient-to-r from-[#131c35] via-[#151e38] to-[#111a30] border border-white/12 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
            <div class="flex items-center gap-3 min-w-0">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-500 flex items-center justify-center text-xl shadow-lg shadow-indigo-500/20 shrink-0">🤖</div>
                <div class="min-w-0">
                    <h2 class="text-base font-black text-white leading-tight truncate">Yakthung AI Tutor</h2>
                    <div class="flex items-center gap-1.5 mt-0.5">
                        <span class="w-2 h-2 rounded-full shrink-0 ${statusDotClass}"></span>
                        <span class="text-[11px] font-semibold text-slate-300 truncate">${statusShortText}</span>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="if(typeof openYakthungKeyboardPractice==='function') openYakthungKeyboardPractice()" class="tactile-btn w-9 h-9 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-sm flex items-center justify-center cursor-pointer" title="Yakthung Keyboard & Writing Studio">⌨️</button>
                <button type="button" onclick="clearAiChatHistory()" class="tactile-btn w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-sm flex items-center justify-center cursor-pointer" title="Clear Chat">🧹</button>
                <button type="button" onclick="toggleAiSettingsPanel()" class="tactile-btn w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-sm flex items-center justify-center cursor-pointer" title="AI Settings">⚙️</button>
            </div>
        </div>

        ${creditStripHtml}
        ${plansCardHtml}
        ${settingsHtml}
        ${liveWarningHtml}

        <div class="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#11182c] border border-white/12 shadow-sm">
            <button type="button" onclick="setAiMode('chat')" class="tactile-btn py-2.5 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${aiState.mode === 'chat' ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-white/5'}">
                💬 Chat Tutor
            </button>
            <button type="button" onclick="setAiMode('translate')" class="tactile-btn py-2.5 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${aiState.mode === 'translate' ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-white/5'}">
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
    window.toggleAiPlansCard = toggleAiPlansCard;
    window.copyAiActivationUid = copyAiActivationUid;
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

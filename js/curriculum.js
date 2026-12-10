/**
 * Yakthung Pan • Authentic Sirijonga Curriculum Engine
 * Loads dynamic curriculum from data/curriculum.json (with offline defaults).
 * Dialect: Phedape Limbu (फेदापे याक्थुङ पान)
 */

let SIRIJONGA_25 = [
    {
        "id": "ka",
        "row": 1,
        "category": "Consonant",
        "char": "ᤁ",
        "latin": "Ka",
        "deva": "क",
        "devaBase": "क",
        "wordLimbu": "ᤁᤠᤶ",
        "wordLatin": "Kam",
        "meaning": "Friend / Companion",
        "emoji": "🤝",
        "freq": 261.6
    },
    {
        "id": "kha",
        "row": 1,
        "category": "Consonant",
        "char": "ᤂ",
        "latin": "Kha",
        "deva": "ख",
        "devaBase": "ख",
        "wordLimbu": "ᤂᤠᤶ",
        "wordLatin": "Kham",
        "meaning": "Soil / Earth",
        "emoji": "🌱",
        "freq": 277.2
    },
    {
        "id": "ga",
        "row": 1,
        "category": "Consonant",
        "char": "ᤃ",
        "latin": "Ga",
        "deva": "ग",
        "devaBase": "ग",
        "wordLimbu": "ᤃᤠᤶ",
        "wordLatin": "Gam",
        "meaning": "Step / Pace",
        "emoji": "👣",
        "freq": 293.7
    },
    {
        "id": "nga",
        "row": 1,
        "category": "Consonant",
        "char": "ᤅ",
        "latin": "Nga",
        "deva": "ङ",
        "devaBase": "ङ",
        "wordLimbu": "ᤅᤠ",
        "wordLatin": "Nga",
        "meaning": "Fish",
        "emoji": "🐟",
        "freq": 311.1
    },
    {
        "id": "cha",
        "row": 2,
        "category": "Consonant",
        "char": "ᤆ",
        "latin": "Cha",
        "deva": "च",
        "devaBase": "च",
        "wordLimbu": "ᤆᤠ",
        "wordLatin": "Cha",
        "meaning": "Food / Rice",
        "emoji": "🍚",
        "freq": 329.6
    },
    {
        "id": "chha",
        "row": 2,
        "category": "Consonant",
        "char": "ᤇ",
        "latin": "Chha",
        "deva": "छ/झ",
        "devaBase": "छ",
        "wordLimbu": "ᤇᤠᤱ",
        "wordLatin": "Chhang",
        "meaning": "Child / Offspring",
        "emoji": "🧒",
        "freq": 349.2
    },
    {
        "id": "ja",
        "row": 2,
        "category": "Consonant",
        "char": "ᤈ",
        "latin": "Ja",
        "deva": "ज",
        "devaBase": "ज",
        "wordLimbu": "ᤈᤠᤶ",
        "wordLatin": "Jam",
        "meaning": "Cooked Grain",
        "emoji": "🌾",
        "freq": 370
    },
    {
        "id": "na",
        "row": 2,
        "category": "Consonant",
        "char": "ᤏ",
        "latin": "Na",
        "deva": "न/ण",
        "devaBase": "न",
        "wordLimbu": "ᤏᤠᤶ",
        "wordLatin": "Nam",
        "meaning": "Sun / Sunshine",
        "emoji": "☀️",
        "freq": 392
    },
    {
        "id": "ta",
        "row": 3,
        "category": "Consonant",
        "char": "ᤋ",
        "latin": "Ta",
        "deva": "त/ट",
        "devaBase": "त",
        "wordLimbu": "ᤋᤠᤱ",
        "wordLatin": "Tang",
        "meaning": "Horn / Peak",
        "emoji": "🏔️",
        "freq": 415.3
    },
    {
        "id": "tha",
        "row": 3,
        "category": "Consonant",
        "char": "ᤌ",
        "latin": "Tha",
        "deva": "थ/ठ",
        "devaBase": "थ",
        "wordLimbu": "ᤌᤠᤱ",
        "wordLatin": "Thang",
        "meaning": "Upward / Hill",
        "emoji": "⛰️",
        "freq": 440
    },
    {
        "id": "da",
        "row": 3,
        "category": "Consonant",
        "char": "ᤍ",
        "latin": "Da",
        "deva": "द/ड",
        "devaBase": "द",
        "wordLimbu": "ᤍᤠᤱ",
        "wordLatin": "Dang",
        "meaning": "Pillar / Post",
        "emoji": "🪵",
        "freq": 466.2
    },
    {
        "id": "dha",
        "row": 3,
        "category": "Consonant",
        "char": "ᤎ",
        "latin": "Dha",
        "deva": "ध/ढ",
        "devaBase": "ध",
        "wordLimbu": "ᤎᤠᤏ",
        "wordLatin": "Dhan",
        "meaning": "Harvest / Paddy",
        "emoji": "🌿",
        "freq": 493.9
    },
    {
        "id": "pa",
        "row": 4,
        "category": "Consonant",
        "char": "ᤐ",
        "latin": "Pa",
        "deva": "प",
        "devaBase": "प",
        "wordLimbu": "ᤐᤠᤴ",
        "wordLatin": "Pan",
        "meaning": "Language / Speech",
        "emoji": "🗣️",
        "freq": 523.3
    },
    {
        "id": "pha",
        "row": 4,
        "category": "Consonant",
        "char": "ᤑ",
        "latin": "Pha",
        "deva": "फ",
        "devaBase": "फ",
        "wordLimbu": "ᤑᤢᤱ",
        "wordLatin": "Phung",
        "meaning": "Flower / Blossom",
        "emoji": "🌺",
        "freq": 554.4
    },
    {
        "id": "ba",
        "row": 4,
        "category": "Consonant",
        "char": "ᤒ",
        "latin": "Ba",
        "deva": "ब",
        "devaBase": "ब",
        "wordLimbu": "ᤒᤠᤖᤡ",
        "wordLatin": "Bari",
        "meaning": "Garden / Orchard",
        "emoji": "🏡",
        "freq": 587.3
    },
    {
        "id": "bha",
        "row": 4,
        "category": "Consonant",
        "char": "ᤓ",
        "latin": "Bha",
        "deva": "भ",
        "devaBase": "भ",
        "wordLimbu": "ᤓᤠᤗᤣ",
        "wordLatin": "Bhale",
        "meaning": "Rooster",
        "emoji": "🐓",
        "freq": 622.3
    },
    {
        "id": "ma",
        "row": 5,
        "category": "Consonant",
        "char": "ᤔ",
        "latin": "Ma",
        "deva": "म",
        "devaBase": "म",
        "wordLimbu": "ᤔᤠᤱ",
        "wordLatin": "Mang",
        "meaning": "Deity / Spirit",
        "emoji": "🪔",
        "freq": 659.3
    },
    {
        "id": "ya",
        "row": 5,
        "category": "Consonant",
        "char": "ᤕ",
        "latin": "Ya",
        "deva": "य",
        "devaBase": "य",
        "wordLimbu": "ᤕᤰᤌᤢᤱ",
        "wordLatin": "Yakthung",
        "meaning": "Limbu / Hill Hero",
        "emoji": "🏹",
        "freq": 698.5
    },
    {
        "id": "ra",
        "row": 5,
        "category": "Consonant",
        "char": "ᤖ",
        "latin": "Ra",
        "deva": "र",
        "devaBase": "र",
        "wordLimbu": "ᤖᤠᤶ",
        "wordLatin": "Ram",
        "meaning": "Strength / Grace",
        "emoji": "✨",
        "freq": 740
    },
    {
        "id": "la",
        "row": 5,
        "category": "Consonant",
        "char": "ᤗ",
        "latin": "La",
        "deva": "ल",
        "devaBase": "ल",
        "wordLimbu": "ᤗᤠᤒᤠ",
        "wordLatin": "Laba",
        "meaning": "Moon",
        "emoji": "🌙",
        "freq": 784
    },
    {
        "id": "wa",
        "row": 6,
        "category": "Consonant",
        "char": "ᤘ",
        "latin": "Wa",
        "deva": "व",
        "devaBase": "व",
        "wordLimbu": "ᤘᤠᤜᤡᤳ",
        "wordLatin": "Wahit",
        "meaning": "Rain / Water Root",
        "emoji": "🌧️",
        "freq": 830.6
    },
    {
        "id": "sha",
        "row": 6,
        "category": "Consonant",
        "char": "ᤙ",
        "latin": "Sha",
        "deva": "श",
        "devaBase": "श",
        "wordLimbu": "ᤙᤠ",
        "wordLatin": "Sha",
        "meaning": "Meat / Feast",
        "emoji": "🍲",
        "freq": 880
    },
    {
        "id": "sa",
        "row": 6,
        "category": "Consonant",
        "char": "ᤛ",
        "latin": "Sa",
        "deva": "स",
        "devaBase": "स",
        "wordLimbu": "ᤛᤣᤘᤠᤖᤥ",
        "wordLatin": "Sewaro",
        "meaning": "Salutation / Hello",
        "emoji": "🙏",
        "freq": 932.3
    },
    {
        "id": "ha",
        "row": 6,
        "category": "Consonant",
        "char": "ᤜ",
        "latin": "Ha",
        "deva": "ह",
        "devaBase": "ह",
        "wordLimbu": "ᤜᤠᤱ",
        "wordLatin": "Hang",
        "meaning": "King / Sovereign",
        "emoji": "👑",
        "freq": 987.8
    },
    {
        "id": "gha",
        "row": 7,
        "category": "Consonant",
        "char": "ᤄ",
        "latin": "Gha",
        "deva": "घ",
        "devaBase": "घ",
        "wordLimbu": "ᤄᤠᤶ",
        "wordLatin": "Gham",
        "meaning": "Warmth / Glow",
        "emoji": "🔥",
        "freq": 1046.5
    }
];

let KUBUNG_VOWELS_9 = [
    {
        "id": "v_a",
        "row": 1,
        "category": "Vowel",
        "char": "ᤀ",
        "latin": "A",
        "deva": "अ",
        "devaBase": "अ",
        "wordLimbu": "ᤀᤱᤃᤠ",
        "wordLatin": "Anga",
        "meaning": "I / Me",
        "emoji": "🙋",
        "freq": 293.7
    },
    {
        "id": "v_aa",
        "row": 1,
        "category": "Vowel",
        "char": "ᤀᤠ",
        "latin": "Aa",
        "deva": "आ",
        "devaBase": "आ",
        "wordLimbu": "ᤀᤠᤶᤒᤠ",
        "wordLatin": "Amba",
        "meaning": "Father",
        "emoji": "👨",
        "freq": 329.6
    },
    {
        "id": "v_i",
        "row": 1,
        "category": "Vowel",
        "char": "ᤀᤡ",
        "latin": "I",
        "deva": "इ",
        "devaBase": "इ",
        "wordLimbu": "ᤀᤡᤶ",
        "wordLatin": "Im",
        "meaning": "Sleep / Rest",
        "emoji": "😴",
        "freq": 349.2
    },
    {
        "id": "v_u",
        "row": 2,
        "category": "Vowel",
        "char": "ᤀᤢ",
        "latin": "U",
        "deva": "उ",
        "devaBase": "उ",
        "wordLimbu": "ᤀᤢᤶ",
        "wordLatin": "Um",
        "meaning": "Sweet / Honey",
        "emoji": "🍯",
        "freq": 392
    },
    {
        "id": "v_e",
        "row": 2,
        "category": "Vowel",
        "char": "ᤀᤣ",
        "latin": "E",
        "deva": "ए",
        "devaBase": "ए",
        "wordLimbu": "ᤀᤣᤰ",
        "wordLatin": "Ek",
        "meaning": "Back / Spine",
        "emoji": "🦴",
        "freq": 440
    },
    {
        "id": "v_ai",
        "row": 2,
        "category": "Vowel",
        "char": "ᤀᤤ",
        "latin": "Ai",
        "deva": "ऐ",
        "devaBase": "ऐ",
        "wordLimbu": "ᤀᤤᤴ",
        "wordLatin": "Ain",
        "meaning": "Today / Now",
        "emoji": "📅",
        "freq": 493.9
    },
    {
        "id": "v_o",
        "row": 3,
        "category": "Vowel",
        "char": "ᤀᤥ",
        "latin": "O",
        "deva": "ओ",
        "devaBase": "ओ",
        "wordLimbu": "ᤀᤥᤰ",
        "wordLatin": "Ok",
        "meaning": "Crow / Call",
        "emoji": "🐦",
        "freq": 523.3
    },
    {
        "id": "v_au",
        "row": 3,
        "category": "Vowel",
        "char": "ᤀᤦ",
        "latin": "Au",
        "deva": "औ",
        "devaBase": "औ",
        "wordLimbu": "ᤀᤦᤱ",
        "wordLatin": "Aung",
        "meaning": "Horse / Steed",
        "emoji": "🐎",
        "freq": 587.3
    },
    {
        "id": "v_ae",
        "row": 3,
        "category": "Vowel",
        "char": "ᤀᤧ",
        "latin": "Ae",
        "deva": "ए़",
        "devaBase": "ए",
        "wordLimbu": "ᤀᤧᤴ",
        "wordLatin": "Aen",
        "meaning": "Song / Melody",
        "emoji": "🎶",
        "freq": 659.3
    }
];

let SAKNAM_8_LETTERS = [
    {
        "id": "m_aa",
        "char": "ᤠ",
        "latin": "Aa",
        "deva": "ा",
        "devaBase": "आम्मा",
        "pronounce": "Amma",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "ा-आकार",
        "limbuMatraDeva": "आम्मा",
        "limbuMatra": "ᤠ आम्मा",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤀᤠ",
        "wordLatin": "Amma",
        "meaning": "ा-आकार ➔ ᤠ आम्मा",
        "emoji": "✍️",
        "freq": 261.6
    },
    {
        "id": "m_i",
        "char": "ᤡ",
        "latin": "I",
        "deva": "ि",
        "devaBase": "इक्सु",
        "pronounce": "Iksu",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "ि-इकार",
        "limbuMatraDeva": "इक्सु",
        "limbuMatra": "ᤡ इक्सु",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤀᤡ",
        "wordLatin": "Iksu",
        "meaning": "ि-इकार ➔ ᤡ इक्सु",
        "emoji": "✍️",
        "freq": 293.7
    },
    {
        "id": "m_u",
        "char": "ᤢ",
        "latin": "U",
        "deva": "ु",
        "devaBase": "उक्सु",
        "pronounce": "Uksu",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "ु-उकार",
        "limbuMatraDeva": "उक्सु",
        "limbuMatra": "ᤢ उक्सु",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤀᤢ",
        "wordLatin": "Uksu",
        "meaning": "ु-उकार ➔ ᤢ उक्सु",
        "emoji": "✍️",
        "freq": 329.6
    },
    {
        "id": "m_e",
        "char": "ᤣ",
        "latin": "E",
        "deva": "े",
        "devaBase": "एत्तु",
        "pronounce": "Ettu",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "े-एकार",
        "limbuMatraDeva": "एत्तु",
        "limbuMatra": "ᤣ एत्तु",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤀᤣ",
        "wordLatin": "Ettu",
        "meaning": "े-एकार ➔ ᤣ एत्तु",
        "emoji": "✍️",
        "freq": 349.2
    },
    {
        "id": "m_ai",
        "char": "ᤤ",
        "latin": "Ai",
        "deva": "ै",
        "devaBase": "ऐनु",
        "pronounce": "Ainu",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "ै-ऐकार",
        "limbuMatraDeva": "ऐनु",
        "limbuMatra": "ᤤ ऐनु",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤀᤤ",
        "wordLatin": "Ainu",
        "meaning": "ै-ऐकार ➔ ᤤ ऐनु",
        "emoji": "✍️",
        "freq": 392.0
    },
    {
        "id": "m_o",
        "char": "ᤥ",
        "latin": "O",
        "deva": "ो",
        "devaBase": "तुमो",
        "pronounce": "Tumo",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "ो-ओकार",
        "limbuMatraDeva": "तुमो",
        "limbuMatra": "ᤥ तुमो",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤀᤥ",
        "wordLatin": "Tumo",
        "meaning": "ो-ओकार ➔ ᤥ तुमो",
        "emoji": "✍️",
        "freq": 440.0
    },
    {
        "id": "m_au",
        "char": "ᤦ",
        "latin": "Au",
        "deva": "ौ",
        "devaBase": "तुम्बो",
        "pronounce": "Tumbo",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "ौ-औकार",
        "limbuMatraDeva": "तुम्बो",
        "limbuMatra": "ᤦ तुम्बो",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤀᤦ",
        "wordLatin": "Tumbo",
        "meaning": "ौ-औकार ➔ ᤦ तुम्बो",
        "emoji": "✍️",
        "freq": 493.9
    },
    {
        "id": "m_ae",
        "char": "ᤧ",
        "latin": "Ae",
        "deva": "े़",
        "devaBase": "पेच्व",
        "pronounce": "Pechwa",
        "category": "Saknam-sak Matra",
        "nepaliMatra": "े़-ए़कार",
        "limbuMatraDeva": "पेच्व",
        "limbuMatra": "ᤧ पेच्व",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤀᤧ",
        "wordLatin": "Pechwa",
        "meaning": "े़-ए़कार ➔ ᤧ पेच्व",
        "emoji": "✍️",
        "freq": 523.25
    }
];

let KHANIN_NUMBERS = [
    {
        "id": "num_0",
        "row": 1,
        "category": "Numeral (0)",
        "char": "᥆",
        "latin": "0",
        "deva": "०",
        "devaBase": "शून्य",
        "wordLimbu": "ᤌᤡᤵ",
        "wordLatin": "Thip",
        "meaning": "Zero (0)",
        "emoji": "0️⃣",
        "freq": 261.6
    },
    {
        "id": "num_1",
        "row": 1,
        "category": "Numeral (1)",
        "char": "᥇",
        "latin": "1",
        "deva": "१",
        "devaBase": "एक",
        "wordLimbu": "ᤌᤡᤰ",
        "wordLatin": "Thik",
        "meaning": "One (1)",
        "emoji": "1️⃣",
        "freq": 293.7
    },
    {
        "id": "num_2",
        "row": 1,
        "category": "Numeral (2)",
        "char": "᥈",
        "latin": "2",
        "deva": "२",
        "devaBase": "दुई",
        "wordLimbu": "ᤏᤣᤳ",
        "wordLatin": "Net",
        "meaning": "Two (2)",
        "emoji": "2️⃣",
        "freq": 329.6
    },
    {
        "id": "num_3",
        "row": 1,
        "category": "Numeral (3)",
        "char": "᥉",
        "latin": "3",
        "deva": "३",
        "devaBase": "तीन",
        "wordLimbu": "ᤛᤢᤶ",
        "wordLatin": "Sum",
        "meaning": "Three (3)",
        "emoji": "3️⃣",
        "freq": 349.2
    },
    {
        "id": "num_4",
        "row": 1,
        "category": "Numeral (4)",
        "char": "᥊",
        "latin": "4",
        "deva": "४",
        "devaBase": "चार",
        "wordLimbu": "ᤗᤡ",
        "wordLatin": "Li",
        "meaning": "Four (4)",
        "emoji": "4️⃣",
        "freq": 392
    },
    {
        "id": "num_5",
        "row": 1,
        "category": "Numeral (5)",
        "char": "᥋",
        "latin": "5",
        "deva": "५",
        "devaBase": "पाँच",
        "wordLimbu": "ᤅᤠ",
        "wordLatin": "Nga",
        "meaning": "Five (5)",
        "emoji": "5️⃣",
        "freq": 440
    },
    {
        "id": "num_6",
        "row": 2,
        "category": "Numeral (6)",
        "char": "᥌",
        "latin": "6",
        "deva": "६",
        "devaBase": "छ",
        "wordLimbu": "ᤋᤢᤰ",
        "wordLatin": "Tuk",
        "meaning": "Six (6)",
        "emoji": "6️⃣",
        "freq": 493.9
    },
    {
        "id": "num_7",
        "row": 2,
        "category": "Numeral (7)",
        "char": "᥍",
        "latin": "7",
        "deva": "७",
        "devaBase": "सात",
        "wordLimbu": "ᤏᤢᤳ",
        "wordLatin": "Nut",
        "meaning": "Seven (7)",
        "emoji": "7️⃣",
        "freq": 523.3
    },
    {
        "id": "num_8",
        "row": 2,
        "category": "Numeral (8)",
        "char": "᥎",
        "latin": "8",
        "deva": "८",
        "devaBase": "आठ",
        "wordLimbu": "ᤕᤣᤳ",
        "wordLatin": "Yet",
        "meaning": "Eight (8)",
        "emoji": "8️⃣",
        "freq": 587.3
    },
    {
        "id": "num_9",
        "row": 2,
        "category": "Numeral (9)",
        "char": "᥏",
        "latin": "9",
        "deva": "९",
        "devaBase": "नौ",
        "wordLimbu": "ᤑᤠᤱ",
        "wordLatin": "Phang",
        "meaning": "Nine (9)",
        "emoji": "9️⃣",
        "freq": 659.3
    },
    {
        "id": "num_10",
        "row": 2,
        "category": "Numeral (10)",
        "char": "᥇᥆",
        "latin": "10",
        "deva": "१०",
        "devaBase": "दस",
        "wordLimbu": "ᤌᤡᤒᤢᤱ",
        "wordLatin": "Thiboong",
        "meaning": "Ten (10)",
        "emoji": "🔟",
        "freq": 784
    }
];

let CHUK_7_LETTERS = [
    {
        "id": "c_k",
        "char": "ᤰ",
        "latin": "Chuk-k",
        "deva": "क्",
        "devaBase": "क",
        "fullLetter": "ᤁ",
        "fullDeva": "क",
        "fontKey": "Z = ट",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "क (Ka)",
        "limbuMatra": "ᤰ चुक् (क्) आधा अक्षर",
        "matraName": "Chuk-k (क्)",
        "wordLimbu": "ᤕᤰ",
        "wordLatin": "Yak",
        "meaning": "ᤁ (क) ➔ ᤰ (क्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 300.0
    },
    {
        "id": "c_ng",
        "char": "ᤱ",
        "latin": "Chuk-ng",
        "deva": "ङ्",
        "devaBase": "ङ",
        "fullLetter": "ᤅ",
        "fullDeva": "ङ",
        "fontKey": "उ° = ०",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "ङ (Nga)",
        "limbuMatra": "ᤱ चुक् (ङ्) आधा अक्षर",
        "matraName": "Chuk-ng (ङ्)",
        "wordLimbu": "ᤌᤢᤱ",
        "wordLatin": "Thung",
        "meaning": "ᤅ (ङ) ➔ ᤱ (ङ्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 320.0
    },
    {
        "id": "c_t",
        "char": "ᤳ",
        "latin": "Chuk-t",
        "deva": "त्",
        "devaBase": "त",
        "fullLetter": "ᤋ",
        "fullDeva": "त",
        "fontKey": "३ = ⌒",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "त (Ta)",
        "limbuMatra": "ᤳ चुक् (त्) आधा अक्षर",
        "matraName": "Chuk-t (त्)",
        "wordLimbu": "ᤕᤳ",
        "wordLatin": "Yat",
        "meaning": "ᤋ (त) ➔ ᤳ (त्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 340.0
    },
    {
        "id": "c_n",
        "char": "ᤴ",
        "latin": "Chuk-n",
        "deva": "न्",
        "devaBase": "न",
        "fullLetter": "ᤏ",
        "fullDeva": "न",
        "fontKey": "न = ᤴ",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "न (Na)",
        "limbuMatra": "ᤴ चुक् (न्) आधा अक्षर",
        "matraName": "Chuk-n (न्)",
        "wordLimbu": "ᤐᤠᤴ",
        "wordLatin": "Pan",
        "meaning": "ᤏ (न) ➔ ᤴ (न्) आधा अक्षर (e.g. ᤐᤠᤴ = Pan in Yakthung Pan)",
        "emoji": "✍️",
        "freq": 350.0
    },
    {
        "id": "c_p",
        "char": "ᤵ",
        "latin": "Chuk-p",
        "deva": "प्",
        "devaBase": "प",
        "fullLetter": "ᤐ",
        "fullDeva": "प",
        "fontKey": "w = ч",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "प (Pa)",
        "limbuMatra": "ᤵ चुक् (प्) आधा अक्षर",
        "matraName": "Chuk-p (प्)",
        "wordLimbu": "ᤌᤢᤵ",
        "wordLatin": "Thup",
        "meaning": "ᤐ (प) ➔ ᤵ (प्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 360.0
    },
    {
        "id": "c_m",
        "char": "ᤶ",
        "latin": "Chuk-m",
        "deva": "म्",
        "devaBase": "म",
        "fullLetter": "ᤔ",
        "fullDeva": "म",
        "fontKey": "य = ५",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "म (Ma)",
        "limbuMatra": "ᤶ चुक् (म्) आधा अक्षर",
        "matraName": "Chuk-m (म्)",
        "wordLimbu": "ᤕᤶ",
        "wordLatin": "Yam",
        "meaning": "ᤔ (म) ➔ ᤶ (म्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 380.0
    },
    {
        "id": "c_r",
        "char": "ᤷ",
        "latin": "Chuk-r",
        "deva": "र्",
        "devaBase": "र",
        "fullLetter": "ᤖ",
        "fullDeva": "र",
        "fontKey": "र = ,",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "र (Ra)",
        "limbuMatra": "ᤷ चुक् (र्) आधा अक्षर",
        "matraName": "Chuk-r (र्)",
        "wordLimbu": "ᤌᤢᤷ",
        "wordLatin": "Thur",
        "meaning": "ᤖ (र) ➔ ᤷ (र्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 400.0
    },
    {
        "id": "c_l",
        "char": "ᤸ",
        "latin": "Chuk-l",
        "deva": "ल्",
        "devaBase": "ल",
        "fullLetter": "ᤗ",
        "fullDeva": "ल",
        "fontKey": "u = प",
        "category": "Chuk-sak Half Letter",
        "nepaliMatra": "ल (La)",
        "limbuMatra": "ᤸ चुक् (ल्) आधा अक्षर",
        "matraName": "Chuk-l (ल्)",
        "wordLimbu": "ᤐᤸ",
        "wordLatin": "Pal",
        "meaning": "ᤗ (ल) ➔ ᤸ (ल्) आधा अक्षर",
        "emoji": "✍️",
        "freq": 420.0
    }
];

let KA_MATRA_COMBOS_8 = [
    {
        "id": "ka_aa",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤠ",
        "char": "ᤁᤠ",
        "latin": "Kaa",
        "deva": "का",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤠ =",
        "comboDetail": "ᤁ + ᤠ ➔ ᤁᤠ (Kaa)",
        "nepaliMatra": "ᤁ + ᤠ =",
        "limbuMatra": "ᤁᤠ (का)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤁᤠ",
        "wordLatin": "Kaa",
        "meaning": "ᤁ + ᤠ = ᤁᤠ",
        "emoji": "✍️",
        "freq": 280.0
    },
    {
        "id": "ka_i",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤡ",
        "char": "ᤁᤡ",
        "latin": "Ki",
        "deva": "कि",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤡ =",
        "comboDetail": "ᤁ + ᤡ ➔ ᤁᤡ (Ki)",
        "nepaliMatra": "ᤁ + ᤡ =",
        "limbuMatra": "ᤁᤡ (कि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤁᤡ",
        "wordLatin": "Ki",
        "meaning": "ᤁ + ᤡ = ᤁᤡ",
        "emoji": "✍️",
        "freq": 310.0
    },
    {
        "id": "ka_u",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤢ",
        "char": "ᤁᤢ",
        "latin": "Ku",
        "deva": "कु",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤢ =",
        "comboDetail": "ᤁ + ᤢ ➔ ᤁᤢ (Ku)",
        "nepaliMatra": "ᤁ + ᤢ =",
        "limbuMatra": "ᤁᤢ (कु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤁᤢ",
        "wordLatin": "Ku",
        "meaning": "ᤁ + ᤢ = ᤁᤢ",
        "emoji": "✍️",
        "freq": 340.0
    },
    {
        "id": "ka_e",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤣ",
        "char": "ᤁᤣ",
        "latin": "Ke",
        "deva": "के",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤣ =",
        "comboDetail": "ᤁ + ᤣ ➔ ᤁᤣ (Ke)",
        "nepaliMatra": "ᤁ + ᤣ =",
        "limbuMatra": "ᤁᤣ (के)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤁᤣ",
        "wordLatin": "Ke",
        "meaning": "ᤁ + ᤣ = ᤁᤣ",
        "emoji": "✍️",
        "freq": 370.0
    },
    {
        "id": "ka_ai",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤤ",
        "char": "ᤁᤤ",
        "latin": "Kai",
        "deva": "कै",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤤ =",
        "comboDetail": "ᤁ + ᤤ ➔ ᤁᤤ (Kai)",
        "nepaliMatra": "ᤁ + ᤤ =",
        "limbuMatra": "ᤁᤤ (कै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤁᤤ",
        "wordLatin": "Kai",
        "meaning": "ᤁ + ᤤ = ᤁᤤ",
        "emoji": "✍️",
        "freq": 405.0
    },
    {
        "id": "ka_o",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤥ",
        "char": "ᤁᤥ",
        "latin": "Ko",
        "deva": "को",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤥ =",
        "comboDetail": "ᤁ + ᤥ ➔ ᤁᤥ (Ko)",
        "nepaliMatra": "ᤁ + ᤥ =",
        "limbuMatra": "ᤁᤥ (को)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤁᤥ",
        "wordLatin": "Ko",
        "meaning": "ᤁ + ᤥ = ᤁᤥ",
        "emoji": "✍️",
        "freq": 445.0
    },
    {
        "id": "ka_au",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤦ",
        "char": "ᤁᤦ",
        "latin": "Kau",
        "deva": "कौ",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤦ =",
        "comboDetail": "ᤁ + ᤦ ➔ ᤁᤦ (Kau)",
        "nepaliMatra": "ᤁ + ᤦ =",
        "limbuMatra": "ᤁᤦ (कौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤁᤦ",
        "wordLatin": "Kau",
        "meaning": "ᤁ + ᤦ = ᤁᤦ",
        "emoji": "✍️",
        "freq": 495.0
    },
    {
        "id": "ka_ae",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤧ",
        "char": "ᤁᤧ",
        "latin": "Kae",
        "deva": "के़",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤧ =",
        "comboDetail": "ᤁ + ᤧ ➔ ᤁᤧ (Kae)",
        "nepaliMatra": "ᤁ + ᤧ =",
        "limbuMatra": "ᤁᤧ (के़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤁᤧ",
        "wordLatin": "Kae",
        "meaning": "ᤁ + ᤧ = ᤁᤧ",
        "emoji": "✍️",
        "freq": 525.0
    }
];

let CONSONANT_MATRA_COMBOS = [
    {
        "id": "ka_aa",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤠ",
        "char": "ᤁᤠ",
        "latin": "Kaa",
        "deva": "का",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤠ =",
        "comboDetail": "ᤁ + ᤠ ➔ ᤁᤠ (Kaa)",
        "nepaliMatra": "ᤁ + ᤠ =",
        "limbuMatra": "ᤁᤠ (का)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤁᤠ",
        "wordLatin": "Kaa",
        "meaning": "ᤁ + ᤠ = ᤁᤠ",
        "emoji": "✍️",
        "freq": 280.0
    },
    {
        "id": "ka_i",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤡ",
        "char": "ᤁᤡ",
        "latin": "Ki",
        "deva": "कि",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤡ =",
        "comboDetail": "ᤁ + ᤡ ➔ ᤁᤡ (Ki)",
        "nepaliMatra": "ᤁ + ᤡ =",
        "limbuMatra": "ᤁᤡ (कि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤁᤡ",
        "wordLatin": "Ki",
        "meaning": "ᤁ + ᤡ = ᤁᤡ",
        "emoji": "✍️",
        "freq": 310.0
    },
    {
        "id": "ka_u",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤢ",
        "char": "ᤁᤢ",
        "latin": "Ku",
        "deva": "कु",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤢ =",
        "comboDetail": "ᤁ + ᤢ ➔ ᤁᤢ (Ku)",
        "nepaliMatra": "ᤁ + ᤢ =",
        "limbuMatra": "ᤁᤢ (कु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤁᤢ",
        "wordLatin": "Ku",
        "meaning": "ᤁ + ᤢ = ᤁᤢ",
        "emoji": "✍️",
        "freq": 340.0
    },
    {
        "id": "ka_e",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤣ",
        "char": "ᤁᤣ",
        "latin": "Ke",
        "deva": "के",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤣ =",
        "comboDetail": "ᤁ + ᤣ ➔ ᤁᤣ (Ke)",
        "nepaliMatra": "ᤁ + ᤣ =",
        "limbuMatra": "ᤁᤣ (के)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤁᤣ",
        "wordLatin": "Ke",
        "meaning": "ᤁ + ᤣ = ᤁᤣ",
        "emoji": "✍️",
        "freq": 370.0
    },
    {
        "id": "ka_ai",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤤ",
        "char": "ᤁᤤ",
        "latin": "Kai",
        "deva": "कै",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤤ =",
        "comboDetail": "ᤁ + ᤤ ➔ ᤁᤤ (Kai)",
        "nepaliMatra": "ᤁ + ᤤ =",
        "limbuMatra": "ᤁᤤ (कै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤁᤤ",
        "wordLatin": "Kai",
        "meaning": "ᤁ + ᤤ = ᤁᤤ",
        "emoji": "✍️",
        "freq": 405.0
    },
    {
        "id": "ka_o",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤥ",
        "char": "ᤁᤥ",
        "latin": "Ko",
        "deva": "को",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤥ =",
        "comboDetail": "ᤁ + ᤥ ➔ ᤁᤥ (Ko)",
        "nepaliMatra": "ᤁ + ᤥ =",
        "limbuMatra": "ᤁᤥ (को)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤁᤥ",
        "wordLatin": "Ko",
        "meaning": "ᤁ + ᤥ = ᤁᤥ",
        "emoji": "✍️",
        "freq": 445.0
    },
    {
        "id": "ka_au",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤦ",
        "char": "ᤁᤦ",
        "latin": "Kau",
        "deva": "कौ",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤦ =",
        "comboDetail": "ᤁ + ᤦ ➔ ᤁᤦ (Kau)",
        "nepaliMatra": "ᤁ + ᤦ =",
        "limbuMatra": "ᤁᤦ (कौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤁᤦ",
        "wordLatin": "Kau",
        "meaning": "ᤁ + ᤦ = ᤁᤦ",
        "emoji": "✍️",
        "freq": 495.0
    },
    {
        "id": "ka_ae",
        "row": 1,
        "baseId": "ka",
        "baseChar": "ᤁ",
        "matraChar": "ᤧ",
        "char": "ᤁᤧ",
        "latin": "Kae",
        "deva": "के़",
        "category": "ᤁ (Ka) + Matra",
        "comboFormula": "ᤁ + ᤧ =",
        "comboDetail": "ᤁ + ᤧ ➔ ᤁᤧ (Kae)",
        "nepaliMatra": "ᤁ + ᤧ =",
        "limbuMatra": "ᤁᤧ (के़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤁᤧ",
        "wordLatin": "Kae",
        "meaning": "ᤁ + ᤧ = ᤁᤧ",
        "emoji": "✍️",
        "freq": 525.0
    },
    {
        "id": "kha_aa",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤠ",
        "char": "ᤂᤠ",
        "latin": "Khaa",
        "deva": "खा",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤠ =",
        "comboDetail": "ᤂ + ᤠ ➔ ᤂᤠ (Khaa)",
        "nepaliMatra": "ᤂ + ᤠ =",
        "limbuMatra": "ᤂᤠ (खा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤂᤠ",
        "wordLatin": "Khaa",
        "meaning": "ᤂ + ᤠ = ᤂᤠ",
        "emoji": "✍️",
        "freq": 284.5
    },
    {
        "id": "kha_i",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤡ",
        "char": "ᤂᤡ",
        "latin": "Khi",
        "deva": "खि",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤡ =",
        "comboDetail": "ᤂ + ᤡ ➔ ᤂᤡ (Khi)",
        "nepaliMatra": "ᤂ + ᤡ =",
        "limbuMatra": "ᤂᤡ (खि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤂᤡ",
        "wordLatin": "Khi",
        "meaning": "ᤂ + ᤡ = ᤂᤡ",
        "emoji": "✍️",
        "freq": 314.5
    },
    {
        "id": "kha_u",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤢ",
        "char": "ᤂᤢ",
        "latin": "Khu",
        "deva": "खु",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤢ =",
        "comboDetail": "ᤂ + ᤢ ➔ ᤂᤢ (Khu)",
        "nepaliMatra": "ᤂ + ᤢ =",
        "limbuMatra": "ᤂᤢ (खु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤂᤢ",
        "wordLatin": "Khu",
        "meaning": "ᤂ + ᤢ = ᤂᤢ",
        "emoji": "✍️",
        "freq": 344.5
    },
    {
        "id": "kha_e",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤣ",
        "char": "ᤂᤣ",
        "latin": "Khe",
        "deva": "खे",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤣ =",
        "comboDetail": "ᤂ + ᤣ ➔ ᤂᤣ (Khe)",
        "nepaliMatra": "ᤂ + ᤣ =",
        "limbuMatra": "ᤂᤣ (खे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤂᤣ",
        "wordLatin": "Khe",
        "meaning": "ᤂ + ᤣ = ᤂᤣ",
        "emoji": "✍️",
        "freq": 374.5
    },
    {
        "id": "kha_ai",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤤ",
        "char": "ᤂᤤ",
        "latin": "Khai",
        "deva": "खै",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤤ =",
        "comboDetail": "ᤂ + ᤤ ➔ ᤂᤤ (Khai)",
        "nepaliMatra": "ᤂ + ᤤ =",
        "limbuMatra": "ᤂᤤ (खै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤂᤤ",
        "wordLatin": "Khai",
        "meaning": "ᤂ + ᤤ = ᤂᤤ",
        "emoji": "✍️",
        "freq": 409.5
    },
    {
        "id": "kha_o",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤥ",
        "char": "ᤂᤥ",
        "latin": "Kho",
        "deva": "खो",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤥ =",
        "comboDetail": "ᤂ + ᤥ ➔ ᤂᤥ (Kho)",
        "nepaliMatra": "ᤂ + ᤥ =",
        "limbuMatra": "ᤂᤥ (खो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤂᤥ",
        "wordLatin": "Kho",
        "meaning": "ᤂ + ᤥ = ᤂᤥ",
        "emoji": "✍️",
        "freq": 449.5
    },
    {
        "id": "kha_au",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤦ",
        "char": "ᤂᤦ",
        "latin": "Khau",
        "deva": "खौ",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤦ =",
        "comboDetail": "ᤂ + ᤦ ➔ ᤂᤦ (Khau)",
        "nepaliMatra": "ᤂ + ᤦ =",
        "limbuMatra": "ᤂᤦ (खौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤂᤦ",
        "wordLatin": "Khau",
        "meaning": "ᤂ + ᤦ = ᤂᤦ",
        "emoji": "✍️",
        "freq": 499.5
    },
    {
        "id": "kha_ae",
        "row": 1,
        "baseId": "kha",
        "baseChar": "ᤂ",
        "matraChar": "ᤧ",
        "char": "ᤂᤧ",
        "latin": "Khae",
        "deva": "खे़",
        "category": "ᤂ (Kha) + Matra",
        "comboFormula": "ᤂ + ᤧ =",
        "comboDetail": "ᤂ + ᤧ ➔ ᤂᤧ (Khae)",
        "nepaliMatra": "ᤂ + ᤧ =",
        "limbuMatra": "ᤂᤧ (खे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤂᤧ",
        "wordLatin": "Khae",
        "meaning": "ᤂ + ᤧ = ᤂᤧ",
        "emoji": "✍️",
        "freq": 529.5
    },
    {
        "id": "ga_aa",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤠ",
        "char": "ᤃᤠ",
        "latin": "Gaa",
        "deva": "गा",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤠ =",
        "comboDetail": "ᤃ + ᤠ ➔ ᤃᤠ (Gaa)",
        "nepaliMatra": "ᤃ + ᤠ =",
        "limbuMatra": "ᤃᤠ (गा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤃᤠ",
        "wordLatin": "Gaa",
        "meaning": "ᤃ + ᤠ = ᤃᤠ",
        "emoji": "✍️",
        "freq": 289.0
    },
    {
        "id": "ga_i",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤡ",
        "char": "ᤃᤡ",
        "latin": "Gi",
        "deva": "गि",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤡ =",
        "comboDetail": "ᤃ + ᤡ ➔ ᤃᤡ (Gi)",
        "nepaliMatra": "ᤃ + ᤡ =",
        "limbuMatra": "ᤃᤡ (गि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤃᤡ",
        "wordLatin": "Gi",
        "meaning": "ᤃ + ᤡ = ᤃᤡ",
        "emoji": "✍️",
        "freq": 319.0
    },
    {
        "id": "ga_u",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤢ",
        "char": "ᤃᤢ",
        "latin": "Gu",
        "deva": "गु",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤢ =",
        "comboDetail": "ᤃ + ᤢ ➔ ᤃᤢ (Gu)",
        "nepaliMatra": "ᤃ + ᤢ =",
        "limbuMatra": "ᤃᤢ (गु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤃᤢ",
        "wordLatin": "Gu",
        "meaning": "ᤃ + ᤢ = ᤃᤢ",
        "emoji": "✍️",
        "freq": 349.0
    },
    {
        "id": "ga_e",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤣ",
        "char": "ᤃᤣ",
        "latin": "Ge",
        "deva": "गे",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤣ =",
        "comboDetail": "ᤃ + ᤣ ➔ ᤃᤣ (Ge)",
        "nepaliMatra": "ᤃ + ᤣ =",
        "limbuMatra": "ᤃᤣ (गे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤃᤣ",
        "wordLatin": "Ge",
        "meaning": "ᤃ + ᤣ = ᤃᤣ",
        "emoji": "✍️",
        "freq": 379.0
    },
    {
        "id": "ga_ai",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤤ",
        "char": "ᤃᤤ",
        "latin": "Gai",
        "deva": "गै",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤤ =",
        "comboDetail": "ᤃ + ᤤ ➔ ᤃᤤ (Gai)",
        "nepaliMatra": "ᤃ + ᤤ =",
        "limbuMatra": "ᤃᤤ (गै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤃᤤ",
        "wordLatin": "Gai",
        "meaning": "ᤃ + ᤤ = ᤃᤤ",
        "emoji": "✍️",
        "freq": 414.0
    },
    {
        "id": "ga_o",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤥ",
        "char": "ᤃᤥ",
        "latin": "Go",
        "deva": "गो",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤥ =",
        "comboDetail": "ᤃ + ᤥ ➔ ᤃᤥ (Go)",
        "nepaliMatra": "ᤃ + ᤥ =",
        "limbuMatra": "ᤃᤥ (गो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤃᤥ",
        "wordLatin": "Go",
        "meaning": "ᤃ + ᤥ = ᤃᤥ",
        "emoji": "✍️",
        "freq": 454.0
    },
    {
        "id": "ga_au",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤦ",
        "char": "ᤃᤦ",
        "latin": "Gau",
        "deva": "गौ",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤦ =",
        "comboDetail": "ᤃ + ᤦ ➔ ᤃᤦ (Gau)",
        "nepaliMatra": "ᤃ + ᤦ =",
        "limbuMatra": "ᤃᤦ (गौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤃᤦ",
        "wordLatin": "Gau",
        "meaning": "ᤃ + ᤦ = ᤃᤦ",
        "emoji": "✍️",
        "freq": 504.0
    },
    {
        "id": "ga_ae",
        "row": 1,
        "baseId": "ga",
        "baseChar": "ᤃ",
        "matraChar": "ᤧ",
        "char": "ᤃᤧ",
        "latin": "Gae",
        "deva": "गे़",
        "category": "ᤃ (Ga) + Matra",
        "comboFormula": "ᤃ + ᤧ =",
        "comboDetail": "ᤃ + ᤧ ➔ ᤃᤧ (Gae)",
        "nepaliMatra": "ᤃ + ᤧ =",
        "limbuMatra": "ᤃᤧ (गे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤃᤧ",
        "wordLatin": "Gae",
        "meaning": "ᤃ + ᤧ = ᤃᤧ",
        "emoji": "✍️",
        "freq": 534.0
    },
    {
        "id": "nga_aa",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤠ",
        "char": "ᤅᤠ",
        "latin": "Ngaa",
        "deva": "ङा",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤠ =",
        "comboDetail": "ᤅ + ᤠ ➔ ᤅᤠ (Ngaa)",
        "nepaliMatra": "ᤅ + ᤠ =",
        "limbuMatra": "ᤅᤠ (ङा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤅᤠ",
        "wordLatin": "Ngaa",
        "meaning": "ᤅ + ᤠ = ᤅᤠ",
        "emoji": "✍️",
        "freq": 293.5
    },
    {
        "id": "nga_i",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤡ",
        "char": "ᤅᤡ",
        "latin": "Ngi",
        "deva": "ङि",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤡ =",
        "comboDetail": "ᤅ + ᤡ ➔ ᤅᤡ (Ngi)",
        "nepaliMatra": "ᤅ + ᤡ =",
        "limbuMatra": "ᤅᤡ (ङि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤅᤡ",
        "wordLatin": "Ngi",
        "meaning": "ᤅ + ᤡ = ᤅᤡ",
        "emoji": "✍️",
        "freq": 323.5
    },
    {
        "id": "nga_u",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤢ",
        "char": "ᤅᤢ",
        "latin": "Ngu",
        "deva": "ङु",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤢ =",
        "comboDetail": "ᤅ + ᤢ ➔ ᤅᤢ (Ngu)",
        "nepaliMatra": "ᤅ + ᤢ =",
        "limbuMatra": "ᤅᤢ (ङु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤅᤢ",
        "wordLatin": "Ngu",
        "meaning": "ᤅ + ᤢ = ᤅᤢ",
        "emoji": "✍️",
        "freq": 353.5
    },
    {
        "id": "nga_e",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤣ",
        "char": "ᤅᤣ",
        "latin": "Nge",
        "deva": "ङे",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤣ =",
        "comboDetail": "ᤅ + ᤣ ➔ ᤅᤣ (Nge)",
        "nepaliMatra": "ᤅ + ᤣ =",
        "limbuMatra": "ᤅᤣ (ङे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤅᤣ",
        "wordLatin": "Nge",
        "meaning": "ᤅ + ᤣ = ᤅᤣ",
        "emoji": "✍️",
        "freq": 383.5
    },
    {
        "id": "nga_ai",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤤ",
        "char": "ᤅᤤ",
        "latin": "Ngai",
        "deva": "ङै",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤤ =",
        "comboDetail": "ᤅ + ᤤ ➔ ᤅᤤ (Ngai)",
        "nepaliMatra": "ᤅ + ᤤ =",
        "limbuMatra": "ᤅᤤ (ङै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤅᤤ",
        "wordLatin": "Ngai",
        "meaning": "ᤅ + ᤤ = ᤅᤤ",
        "emoji": "✍️",
        "freq": 418.5
    },
    {
        "id": "nga_o",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤥ",
        "char": "ᤅᤥ",
        "latin": "Ngo",
        "deva": "ङो",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤥ =",
        "comboDetail": "ᤅ + ᤥ ➔ ᤅᤥ (Ngo)",
        "nepaliMatra": "ᤅ + ᤥ =",
        "limbuMatra": "ᤅᤥ (ङो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤅᤥ",
        "wordLatin": "Ngo",
        "meaning": "ᤅ + ᤥ = ᤅᤥ",
        "emoji": "✍️",
        "freq": 458.5
    },
    {
        "id": "nga_au",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤦ",
        "char": "ᤅᤦ",
        "latin": "Ngau",
        "deva": "ङौ",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤦ =",
        "comboDetail": "ᤅ + ᤦ ➔ ᤅᤦ (Ngau)",
        "nepaliMatra": "ᤅ + ᤦ =",
        "limbuMatra": "ᤅᤦ (ङौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤅᤦ",
        "wordLatin": "Ngau",
        "meaning": "ᤅ + ᤦ = ᤅᤦ",
        "emoji": "✍️",
        "freq": 508.5
    },
    {
        "id": "nga_ae",
        "row": 1,
        "baseId": "nga",
        "baseChar": "ᤅ",
        "matraChar": "ᤧ",
        "char": "ᤅᤧ",
        "latin": "Ngae",
        "deva": "ङे़",
        "category": "ᤅ (Nga) + Matra",
        "comboFormula": "ᤅ + ᤧ =",
        "comboDetail": "ᤅ + ᤧ ➔ ᤅᤧ (Ngae)",
        "nepaliMatra": "ᤅ + ᤧ =",
        "limbuMatra": "ᤅᤧ (ङे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤅᤧ",
        "wordLatin": "Ngae",
        "meaning": "ᤅ + ᤧ = ᤅᤧ",
        "emoji": "✍️",
        "freq": 538.5
    },
    {
        "id": "cha_aa",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤠ",
        "char": "ᤆᤠ",
        "latin": "Chaa",
        "deva": "चा",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤠ =",
        "comboDetail": "ᤆ + ᤠ ➔ ᤆᤠ (Chaa)",
        "nepaliMatra": "ᤆ + ᤠ =",
        "limbuMatra": "ᤆᤠ (चा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤆᤠ",
        "wordLatin": "Chaa",
        "meaning": "ᤆ + ᤠ = ᤆᤠ",
        "emoji": "✍️",
        "freq": 298.0
    },
    {
        "id": "cha_i",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤡ",
        "char": "ᤆᤡ",
        "latin": "Chi",
        "deva": "चि",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤡ =",
        "comboDetail": "ᤆ + ᤡ ➔ ᤆᤡ (Chi)",
        "nepaliMatra": "ᤆ + ᤡ =",
        "limbuMatra": "ᤆᤡ (चि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤆᤡ",
        "wordLatin": "Chi",
        "meaning": "ᤆ + ᤡ = ᤆᤡ",
        "emoji": "✍️",
        "freq": 328.0
    },
    {
        "id": "cha_u",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤢ",
        "char": "ᤆᤢ",
        "latin": "Chu",
        "deva": "चु",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤢ =",
        "comboDetail": "ᤆ + ᤢ ➔ ᤆᤢ (Chu)",
        "nepaliMatra": "ᤆ + ᤢ =",
        "limbuMatra": "ᤆᤢ (चु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤆᤢ",
        "wordLatin": "Chu",
        "meaning": "ᤆ + ᤢ = ᤆᤢ",
        "emoji": "✍️",
        "freq": 358.0
    },
    {
        "id": "cha_e",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤣ",
        "char": "ᤆᤣ",
        "latin": "Che",
        "deva": "चे",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤣ =",
        "comboDetail": "ᤆ + ᤣ ➔ ᤆᤣ (Che)",
        "nepaliMatra": "ᤆ + ᤣ =",
        "limbuMatra": "ᤆᤣ (चे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤆᤣ",
        "wordLatin": "Che",
        "meaning": "ᤆ + ᤣ = ᤆᤣ",
        "emoji": "✍️",
        "freq": 388.0
    },
    {
        "id": "cha_ai",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤤ",
        "char": "ᤆᤤ",
        "latin": "Chai",
        "deva": "चै",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤤ =",
        "comboDetail": "ᤆ + ᤤ ➔ ᤆᤤ (Chai)",
        "nepaliMatra": "ᤆ + ᤤ =",
        "limbuMatra": "ᤆᤤ (चै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤆᤤ",
        "wordLatin": "Chai",
        "meaning": "ᤆ + ᤤ = ᤆᤤ",
        "emoji": "✍️",
        "freq": 423.0
    },
    {
        "id": "cha_o",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤥ",
        "char": "ᤆᤥ",
        "latin": "Cho",
        "deva": "चो",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤥ =",
        "comboDetail": "ᤆ + ᤥ ➔ ᤆᤥ (Cho)",
        "nepaliMatra": "ᤆ + ᤥ =",
        "limbuMatra": "ᤆᤥ (चो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤆᤥ",
        "wordLatin": "Cho",
        "meaning": "ᤆ + ᤥ = ᤆᤥ",
        "emoji": "✍️",
        "freq": 463.0
    },
    {
        "id": "cha_au",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤦ",
        "char": "ᤆᤦ",
        "latin": "Chau",
        "deva": "चौ",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤦ =",
        "comboDetail": "ᤆ + ᤦ ➔ ᤆᤦ (Chau)",
        "nepaliMatra": "ᤆ + ᤦ =",
        "limbuMatra": "ᤆᤦ (चौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤆᤦ",
        "wordLatin": "Chau",
        "meaning": "ᤆ + ᤦ = ᤆᤦ",
        "emoji": "✍️",
        "freq": 513.0
    },
    {
        "id": "cha_ae",
        "row": 2,
        "baseId": "cha",
        "baseChar": "ᤆ",
        "matraChar": "ᤧ",
        "char": "ᤆᤧ",
        "latin": "Chae",
        "deva": "चे़",
        "category": "ᤆ (Cha) + Matra",
        "comboFormula": "ᤆ + ᤧ =",
        "comboDetail": "ᤆ + ᤧ ➔ ᤆᤧ (Chae)",
        "nepaliMatra": "ᤆ + ᤧ =",
        "limbuMatra": "ᤆᤧ (चे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤆᤧ",
        "wordLatin": "Chae",
        "meaning": "ᤆ + ᤧ = ᤆᤧ",
        "emoji": "✍️",
        "freq": 543.0
    },
    {
        "id": "chha_aa",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤠ",
        "char": "ᤇᤠ",
        "latin": "Chhaa",
        "deva": "छा",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤠ =",
        "comboDetail": "ᤇ + ᤠ ➔ ᤇᤠ (Chhaa)",
        "nepaliMatra": "ᤇ + ᤠ =",
        "limbuMatra": "ᤇᤠ (छा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤇᤠ",
        "wordLatin": "Chhaa",
        "meaning": "ᤇ + ᤠ = ᤇᤠ",
        "emoji": "✍️",
        "freq": 302.5
    },
    {
        "id": "chha_i",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤡ",
        "char": "ᤇᤡ",
        "latin": "Chhi",
        "deva": "छि",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤡ =",
        "comboDetail": "ᤇ + ᤡ ➔ ᤇᤡ (Chhi)",
        "nepaliMatra": "ᤇ + ᤡ =",
        "limbuMatra": "ᤇᤡ (छि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤇᤡ",
        "wordLatin": "Chhi",
        "meaning": "ᤇ + ᤡ = ᤇᤡ",
        "emoji": "✍️",
        "freq": 332.5
    },
    {
        "id": "chha_u",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤢ",
        "char": "ᤇᤢ",
        "latin": "Chhu",
        "deva": "छु",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤢ =",
        "comboDetail": "ᤇ + ᤢ ➔ ᤇᤢ (Chhu)",
        "nepaliMatra": "ᤇ + ᤢ =",
        "limbuMatra": "ᤇᤢ (छु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤇᤢ",
        "wordLatin": "Chhu",
        "meaning": "ᤇ + ᤢ = ᤇᤢ",
        "emoji": "✍️",
        "freq": 362.5
    },
    {
        "id": "chha_e",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤣ",
        "char": "ᤇᤣ",
        "latin": "Chhe",
        "deva": "छे",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤣ =",
        "comboDetail": "ᤇ + ᤣ ➔ ᤇᤣ (Chhe)",
        "nepaliMatra": "ᤇ + ᤣ =",
        "limbuMatra": "ᤇᤣ (छे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤇᤣ",
        "wordLatin": "Chhe",
        "meaning": "ᤇ + ᤣ = ᤇᤣ",
        "emoji": "✍️",
        "freq": 392.5
    },
    {
        "id": "chha_ai",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤤ",
        "char": "ᤇᤤ",
        "latin": "Chhai",
        "deva": "छै",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤤ =",
        "comboDetail": "ᤇ + ᤤ ➔ ᤇᤤ (Chhai)",
        "nepaliMatra": "ᤇ + ᤤ =",
        "limbuMatra": "ᤇᤤ (छै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤇᤤ",
        "wordLatin": "Chhai",
        "meaning": "ᤇ + ᤤ = ᤇᤤ",
        "emoji": "✍️",
        "freq": 427.5
    },
    {
        "id": "chha_o",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤥ",
        "char": "ᤇᤥ",
        "latin": "Chho",
        "deva": "छो",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤥ =",
        "comboDetail": "ᤇ + ᤥ ➔ ᤇᤥ (Chho)",
        "nepaliMatra": "ᤇ + ᤥ =",
        "limbuMatra": "ᤇᤥ (छो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤇᤥ",
        "wordLatin": "Chho",
        "meaning": "ᤇ + ᤥ = ᤇᤥ",
        "emoji": "✍️",
        "freq": 467.5
    },
    {
        "id": "chha_au",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤦ",
        "char": "ᤇᤦ",
        "latin": "Chhau",
        "deva": "छौ",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤦ =",
        "comboDetail": "ᤇ + ᤦ ➔ ᤇᤦ (Chhau)",
        "nepaliMatra": "ᤇ + ᤦ =",
        "limbuMatra": "ᤇᤦ (छौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤇᤦ",
        "wordLatin": "Chhau",
        "meaning": "ᤇ + ᤦ = ᤇᤦ",
        "emoji": "✍️",
        "freq": 517.5
    },
    {
        "id": "chha_ae",
        "row": 2,
        "baseId": "chha",
        "baseChar": "ᤇ",
        "matraChar": "ᤧ",
        "char": "ᤇᤧ",
        "latin": "Chhae",
        "deva": "छे़",
        "category": "ᤇ (Chha) + Matra",
        "comboFormula": "ᤇ + ᤧ =",
        "comboDetail": "ᤇ + ᤧ ➔ ᤇᤧ (Chhae)",
        "nepaliMatra": "ᤇ + ᤧ =",
        "limbuMatra": "ᤇᤧ (छे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤇᤧ",
        "wordLatin": "Chhae",
        "meaning": "ᤇ + ᤧ = ᤇᤧ",
        "emoji": "✍️",
        "freq": 547.5
    },
    {
        "id": "ja_aa",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤠ",
        "char": "ᤈᤠ",
        "latin": "Jaa",
        "deva": "जा",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤠ =",
        "comboDetail": "ᤈ + ᤠ ➔ ᤈᤠ (Jaa)",
        "nepaliMatra": "ᤈ + ᤠ =",
        "limbuMatra": "ᤈᤠ (जा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤈᤠ",
        "wordLatin": "Jaa",
        "meaning": "ᤈ + ᤠ = ᤈᤠ",
        "emoji": "✍️",
        "freq": 307.0
    },
    {
        "id": "ja_i",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤡ",
        "char": "ᤈᤡ",
        "latin": "Ji",
        "deva": "जि",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤡ =",
        "comboDetail": "ᤈ + ᤡ ➔ ᤈᤡ (Ji)",
        "nepaliMatra": "ᤈ + ᤡ =",
        "limbuMatra": "ᤈᤡ (जि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤈᤡ",
        "wordLatin": "Ji",
        "meaning": "ᤈ + ᤡ = ᤈᤡ",
        "emoji": "✍️",
        "freq": 337.0
    },
    {
        "id": "ja_u",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤢ",
        "char": "ᤈᤢ",
        "latin": "Ju",
        "deva": "जु",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤢ =",
        "comboDetail": "ᤈ + ᤢ ➔ ᤈᤢ (Ju)",
        "nepaliMatra": "ᤈ + ᤢ =",
        "limbuMatra": "ᤈᤢ (जु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤈᤢ",
        "wordLatin": "Ju",
        "meaning": "ᤈ + ᤢ = ᤈᤢ",
        "emoji": "✍️",
        "freq": 367.0
    },
    {
        "id": "ja_e",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤣ",
        "char": "ᤈᤣ",
        "latin": "Je",
        "deva": "जे",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤣ =",
        "comboDetail": "ᤈ + ᤣ ➔ ᤈᤣ (Je)",
        "nepaliMatra": "ᤈ + ᤣ =",
        "limbuMatra": "ᤈᤣ (जे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤈᤣ",
        "wordLatin": "Je",
        "meaning": "ᤈ + ᤣ = ᤈᤣ",
        "emoji": "✍️",
        "freq": 397.0
    },
    {
        "id": "ja_ai",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤤ",
        "char": "ᤈᤤ",
        "latin": "Jai",
        "deva": "जै",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤤ =",
        "comboDetail": "ᤈ + ᤤ ➔ ᤈᤤ (Jai)",
        "nepaliMatra": "ᤈ + ᤤ =",
        "limbuMatra": "ᤈᤤ (जै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤈᤤ",
        "wordLatin": "Jai",
        "meaning": "ᤈ + ᤤ = ᤈᤤ",
        "emoji": "✍️",
        "freq": 432.0
    },
    {
        "id": "ja_o",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤥ",
        "char": "ᤈᤥ",
        "latin": "Jo",
        "deva": "जो",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤥ =",
        "comboDetail": "ᤈ + ᤥ ➔ ᤈᤥ (Jo)",
        "nepaliMatra": "ᤈ + ᤥ =",
        "limbuMatra": "ᤈᤥ (जो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤈᤥ",
        "wordLatin": "Jo",
        "meaning": "ᤈ + ᤥ = ᤈᤥ",
        "emoji": "✍️",
        "freq": 472.0
    },
    {
        "id": "ja_au",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤦ",
        "char": "ᤈᤦ",
        "latin": "Jau",
        "deva": "जौ",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤦ =",
        "comboDetail": "ᤈ + ᤦ ➔ ᤈᤦ (Jau)",
        "nepaliMatra": "ᤈ + ᤦ =",
        "limbuMatra": "ᤈᤦ (जौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤈᤦ",
        "wordLatin": "Jau",
        "meaning": "ᤈ + ᤦ = ᤈᤦ",
        "emoji": "✍️",
        "freq": 522.0
    },
    {
        "id": "ja_ae",
        "row": 2,
        "baseId": "ja",
        "baseChar": "ᤈ",
        "matraChar": "ᤧ",
        "char": "ᤈᤧ",
        "latin": "Jae",
        "deva": "जे़",
        "category": "ᤈ (Ja) + Matra",
        "comboFormula": "ᤈ + ᤧ =",
        "comboDetail": "ᤈ + ᤧ ➔ ᤈᤧ (Jae)",
        "nepaliMatra": "ᤈ + ᤧ =",
        "limbuMatra": "ᤈᤧ (जे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤈᤧ",
        "wordLatin": "Jae",
        "meaning": "ᤈ + ᤧ = ᤈᤧ",
        "emoji": "✍️",
        "freq": 552.0
    },
    {
        "id": "na_aa",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤠ",
        "char": "ᤏᤠ",
        "latin": "Naa",
        "deva": "ना",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤠ =",
        "comboDetail": "ᤏ + ᤠ ➔ ᤏᤠ (Naa)",
        "nepaliMatra": "ᤏ + ᤠ =",
        "limbuMatra": "ᤏᤠ (ना)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤏᤠ",
        "wordLatin": "Naa",
        "meaning": "ᤏ + ᤠ = ᤏᤠ",
        "emoji": "✍️",
        "freq": 311.5
    },
    {
        "id": "na_i",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤡ",
        "char": "ᤏᤡ",
        "latin": "Ni",
        "deva": "नि",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤡ =",
        "comboDetail": "ᤏ + ᤡ ➔ ᤏᤡ (Ni)",
        "nepaliMatra": "ᤏ + ᤡ =",
        "limbuMatra": "ᤏᤡ (नि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤏᤡ",
        "wordLatin": "Ni",
        "meaning": "ᤏ + ᤡ = ᤏᤡ",
        "emoji": "✍️",
        "freq": 341.5
    },
    {
        "id": "na_u",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤢ",
        "char": "ᤏᤢ",
        "latin": "Nu",
        "deva": "नु",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤢ =",
        "comboDetail": "ᤏ + ᤢ ➔ ᤏᤢ (Nu)",
        "nepaliMatra": "ᤏ + ᤢ =",
        "limbuMatra": "ᤏᤢ (नु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤏᤢ",
        "wordLatin": "Nu",
        "meaning": "ᤏ + ᤢ = ᤏᤢ",
        "emoji": "✍️",
        "freq": 371.5
    },
    {
        "id": "na_e",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤣ",
        "char": "ᤏᤣ",
        "latin": "Ne",
        "deva": "ने",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤣ =",
        "comboDetail": "ᤏ + ᤣ ➔ ᤏᤣ (Ne)",
        "nepaliMatra": "ᤏ + ᤣ =",
        "limbuMatra": "ᤏᤣ (ने)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤏᤣ",
        "wordLatin": "Ne",
        "meaning": "ᤏ + ᤣ = ᤏᤣ",
        "emoji": "✍️",
        "freq": 401.5
    },
    {
        "id": "na_ai",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤤ",
        "char": "ᤏᤤ",
        "latin": "Nai",
        "deva": "नै",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤤ =",
        "comboDetail": "ᤏ + ᤤ ➔ ᤏᤤ (Nai)",
        "nepaliMatra": "ᤏ + ᤤ =",
        "limbuMatra": "ᤏᤤ (नै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤏᤤ",
        "wordLatin": "Nai",
        "meaning": "ᤏ + ᤤ = ᤏᤤ",
        "emoji": "✍️",
        "freq": 436.5
    },
    {
        "id": "na_o",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤥ",
        "char": "ᤏᤥ",
        "latin": "No",
        "deva": "नो",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤥ =",
        "comboDetail": "ᤏ + ᤥ ➔ ᤏᤥ (No)",
        "nepaliMatra": "ᤏ + ᤥ =",
        "limbuMatra": "ᤏᤥ (नो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤏᤥ",
        "wordLatin": "No",
        "meaning": "ᤏ + ᤥ = ᤏᤥ",
        "emoji": "✍️",
        "freq": 476.5
    },
    {
        "id": "na_au",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤦ",
        "char": "ᤏᤦ",
        "latin": "Nau",
        "deva": "नौ",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤦ =",
        "comboDetail": "ᤏ + ᤦ ➔ ᤏᤦ (Nau)",
        "nepaliMatra": "ᤏ + ᤦ =",
        "limbuMatra": "ᤏᤦ (नौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤏᤦ",
        "wordLatin": "Nau",
        "meaning": "ᤏ + ᤦ = ᤏᤦ",
        "emoji": "✍️",
        "freq": 526.5
    },
    {
        "id": "na_ae",
        "row": 2,
        "baseId": "na",
        "baseChar": "ᤏ",
        "matraChar": "ᤧ",
        "char": "ᤏᤧ",
        "latin": "Nae",
        "deva": "ने़",
        "category": "ᤏ (Na) + Matra",
        "comboFormula": "ᤏ + ᤧ =",
        "comboDetail": "ᤏ + ᤧ ➔ ᤏᤧ (Nae)",
        "nepaliMatra": "ᤏ + ᤧ =",
        "limbuMatra": "ᤏᤧ (ने़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤏᤧ",
        "wordLatin": "Nae",
        "meaning": "ᤏ + ᤧ = ᤏᤧ",
        "emoji": "✍️",
        "freq": 556.5
    },
    {
        "id": "ta_aa",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤠ",
        "char": "ᤋᤠ",
        "latin": "Taa",
        "deva": "ता",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤠ =",
        "comboDetail": "ᤋ + ᤠ ➔ ᤋᤠ (Taa)",
        "nepaliMatra": "ᤋ + ᤠ =",
        "limbuMatra": "ᤋᤠ (ता)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤋᤠ",
        "wordLatin": "Taa",
        "meaning": "ᤋ + ᤠ = ᤋᤠ",
        "emoji": "✍️",
        "freq": 316.0
    },
    {
        "id": "ta_i",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤡ",
        "char": "ᤋᤡ",
        "latin": "Ti",
        "deva": "ति",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤡ =",
        "comboDetail": "ᤋ + ᤡ ➔ ᤋᤡ (Ti)",
        "nepaliMatra": "ᤋ + ᤡ =",
        "limbuMatra": "ᤋᤡ (ति)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤋᤡ",
        "wordLatin": "Ti",
        "meaning": "ᤋ + ᤡ = ᤋᤡ",
        "emoji": "✍️",
        "freq": 346.0
    },
    {
        "id": "ta_u",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤢ",
        "char": "ᤋᤢ",
        "latin": "Tu",
        "deva": "तु",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤢ =",
        "comboDetail": "ᤋ + ᤢ ➔ ᤋᤢ (Tu)",
        "nepaliMatra": "ᤋ + ᤢ =",
        "limbuMatra": "ᤋᤢ (तु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤋᤢ",
        "wordLatin": "Tu",
        "meaning": "ᤋ + ᤢ = ᤋᤢ",
        "emoji": "✍️",
        "freq": 376.0
    },
    {
        "id": "ta_e",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤣ",
        "char": "ᤋᤣ",
        "latin": "Te",
        "deva": "ते",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤣ =",
        "comboDetail": "ᤋ + ᤣ ➔ ᤋᤣ (Te)",
        "nepaliMatra": "ᤋ + ᤣ =",
        "limbuMatra": "ᤋᤣ (ते)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤋᤣ",
        "wordLatin": "Te",
        "meaning": "ᤋ + ᤣ = ᤋᤣ",
        "emoji": "✍️",
        "freq": 406.0
    },
    {
        "id": "ta_ai",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤤ",
        "char": "ᤋᤤ",
        "latin": "Tai",
        "deva": "तै",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤤ =",
        "comboDetail": "ᤋ + ᤤ ➔ ᤋᤤ (Tai)",
        "nepaliMatra": "ᤋ + ᤤ =",
        "limbuMatra": "ᤋᤤ (तै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤋᤤ",
        "wordLatin": "Tai",
        "meaning": "ᤋ + ᤤ = ᤋᤤ",
        "emoji": "✍️",
        "freq": 441.0
    },
    {
        "id": "ta_o",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤥ",
        "char": "ᤋᤥ",
        "latin": "To",
        "deva": "तो",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤥ =",
        "comboDetail": "ᤋ + ᤥ ➔ ᤋᤥ (To)",
        "nepaliMatra": "ᤋ + ᤥ =",
        "limbuMatra": "ᤋᤥ (तो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤋᤥ",
        "wordLatin": "To",
        "meaning": "ᤋ + ᤥ = ᤋᤥ",
        "emoji": "✍️",
        "freq": 481.0
    },
    {
        "id": "ta_au",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤦ",
        "char": "ᤋᤦ",
        "latin": "Tau",
        "deva": "तौ",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤦ =",
        "comboDetail": "ᤋ + ᤦ ➔ ᤋᤦ (Tau)",
        "nepaliMatra": "ᤋ + ᤦ =",
        "limbuMatra": "ᤋᤦ (तौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤋᤦ",
        "wordLatin": "Tau",
        "meaning": "ᤋ + ᤦ = ᤋᤦ",
        "emoji": "✍️",
        "freq": 531.0
    },
    {
        "id": "ta_ae",
        "row": 3,
        "baseId": "ta",
        "baseChar": "ᤋ",
        "matraChar": "ᤧ",
        "char": "ᤋᤧ",
        "latin": "Tae",
        "deva": "ते़",
        "category": "ᤋ (Ta) + Matra",
        "comboFormula": "ᤋ + ᤧ =",
        "comboDetail": "ᤋ + ᤧ ➔ ᤋᤧ (Tae)",
        "nepaliMatra": "ᤋ + ᤧ =",
        "limbuMatra": "ᤋᤧ (ते़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤋᤧ",
        "wordLatin": "Tae",
        "meaning": "ᤋ + ᤧ = ᤋᤧ",
        "emoji": "✍️",
        "freq": 561.0
    },
    {
        "id": "tha_aa",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤠ",
        "char": "ᤌᤠ",
        "latin": "Thaa",
        "deva": "था",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤠ =",
        "comboDetail": "ᤌ + ᤠ ➔ ᤌᤠ (Thaa)",
        "nepaliMatra": "ᤌ + ᤠ =",
        "limbuMatra": "ᤌᤠ (था)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤌᤠ",
        "wordLatin": "Thaa",
        "meaning": "ᤌ + ᤠ = ᤌᤠ",
        "emoji": "✍️",
        "freq": 320.5
    },
    {
        "id": "tha_i",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤡ",
        "char": "ᤌᤡ",
        "latin": "Thi",
        "deva": "थि",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤡ =",
        "comboDetail": "ᤌ + ᤡ ➔ ᤌᤡ (Thi)",
        "nepaliMatra": "ᤌ + ᤡ =",
        "limbuMatra": "ᤌᤡ (थि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤌᤡ",
        "wordLatin": "Thi",
        "meaning": "ᤌ + ᤡ = ᤌᤡ",
        "emoji": "✍️",
        "freq": 350.5
    },
    {
        "id": "tha_u",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤢ",
        "char": "ᤌᤢ",
        "latin": "Thu",
        "deva": "थु",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤢ =",
        "comboDetail": "ᤌ + ᤢ ➔ ᤌᤢ (Thu)",
        "nepaliMatra": "ᤌ + ᤢ =",
        "limbuMatra": "ᤌᤢ (थु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤌᤢ",
        "wordLatin": "Thu",
        "meaning": "ᤌ + ᤢ = ᤌᤢ",
        "emoji": "✍️",
        "freq": 380.5
    },
    {
        "id": "tha_e",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤣ",
        "char": "ᤌᤣ",
        "latin": "The",
        "deva": "थे",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤣ =",
        "comboDetail": "ᤌ + ᤣ ➔ ᤌᤣ (The)",
        "nepaliMatra": "ᤌ + ᤣ =",
        "limbuMatra": "ᤌᤣ (थे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤌᤣ",
        "wordLatin": "The",
        "meaning": "ᤌ + ᤣ = ᤌᤣ",
        "emoji": "✍️",
        "freq": 410.5
    },
    {
        "id": "tha_ai",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤤ",
        "char": "ᤌᤤ",
        "latin": "Thai",
        "deva": "थै",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤤ =",
        "comboDetail": "ᤌ + ᤤ ➔ ᤌᤤ (Thai)",
        "nepaliMatra": "ᤌ + ᤤ =",
        "limbuMatra": "ᤌᤤ (थै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤌᤤ",
        "wordLatin": "Thai",
        "meaning": "ᤌ + ᤤ = ᤌᤤ",
        "emoji": "✍️",
        "freq": 445.5
    },
    {
        "id": "tha_o",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤥ",
        "char": "ᤌᤥ",
        "latin": "Tho",
        "deva": "थो",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤥ =",
        "comboDetail": "ᤌ + ᤥ ➔ ᤌᤥ (Tho)",
        "nepaliMatra": "ᤌ + ᤥ =",
        "limbuMatra": "ᤌᤥ (थो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤌᤥ",
        "wordLatin": "Tho",
        "meaning": "ᤌ + ᤥ = ᤌᤥ",
        "emoji": "✍️",
        "freq": 485.5
    },
    {
        "id": "tha_au",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤦ",
        "char": "ᤌᤦ",
        "latin": "Thau",
        "deva": "थौ",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤦ =",
        "comboDetail": "ᤌ + ᤦ ➔ ᤌᤦ (Thau)",
        "nepaliMatra": "ᤌ + ᤦ =",
        "limbuMatra": "ᤌᤦ (थौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤌᤦ",
        "wordLatin": "Thau",
        "meaning": "ᤌ + ᤦ = ᤌᤦ",
        "emoji": "✍️",
        "freq": 535.5
    },
    {
        "id": "tha_ae",
        "row": 3,
        "baseId": "tha",
        "baseChar": "ᤌ",
        "matraChar": "ᤧ",
        "char": "ᤌᤧ",
        "latin": "Thae",
        "deva": "थे़",
        "category": "ᤌ (Tha) + Matra",
        "comboFormula": "ᤌ + ᤧ =",
        "comboDetail": "ᤌ + ᤧ ➔ ᤌᤧ (Thae)",
        "nepaliMatra": "ᤌ + ᤧ =",
        "limbuMatra": "ᤌᤧ (थे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤌᤧ",
        "wordLatin": "Thae",
        "meaning": "ᤌ + ᤧ = ᤌᤧ",
        "emoji": "✍️",
        "freq": 565.5
    },
    {
        "id": "da_aa",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤠ",
        "char": "ᤍᤠ",
        "latin": "Daa",
        "deva": "दा",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤠ =",
        "comboDetail": "ᤍ + ᤠ ➔ ᤍᤠ (Daa)",
        "nepaliMatra": "ᤍ + ᤠ =",
        "limbuMatra": "ᤍᤠ (दा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤍᤠ",
        "wordLatin": "Daa",
        "meaning": "ᤍ + ᤠ = ᤍᤠ",
        "emoji": "✍️",
        "freq": 325.0
    },
    {
        "id": "da_i",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤡ",
        "char": "ᤍᤡ",
        "latin": "Di",
        "deva": "दि",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤡ =",
        "comboDetail": "ᤍ + ᤡ ➔ ᤍᤡ (Di)",
        "nepaliMatra": "ᤍ + ᤡ =",
        "limbuMatra": "ᤍᤡ (दि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤍᤡ",
        "wordLatin": "Di",
        "meaning": "ᤍ + ᤡ = ᤍᤡ",
        "emoji": "✍️",
        "freq": 355.0
    },
    {
        "id": "da_u",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤢ",
        "char": "ᤍᤢ",
        "latin": "Du",
        "deva": "दु",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤢ =",
        "comboDetail": "ᤍ + ᤢ ➔ ᤍᤢ (Du)",
        "nepaliMatra": "ᤍ + ᤢ =",
        "limbuMatra": "ᤍᤢ (दु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤍᤢ",
        "wordLatin": "Du",
        "meaning": "ᤍ + ᤢ = ᤍᤢ",
        "emoji": "✍️",
        "freq": 385.0
    },
    {
        "id": "da_e",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤣ",
        "char": "ᤍᤣ",
        "latin": "De",
        "deva": "दे",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤣ =",
        "comboDetail": "ᤍ + ᤣ ➔ ᤍᤣ (De)",
        "nepaliMatra": "ᤍ + ᤣ =",
        "limbuMatra": "ᤍᤣ (दे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤍᤣ",
        "wordLatin": "De",
        "meaning": "ᤍ + ᤣ = ᤍᤣ",
        "emoji": "✍️",
        "freq": 415.0
    },
    {
        "id": "da_ai",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤤ",
        "char": "ᤍᤤ",
        "latin": "Dai",
        "deva": "दै",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤤ =",
        "comboDetail": "ᤍ + ᤤ ➔ ᤍᤤ (Dai)",
        "nepaliMatra": "ᤍ + ᤤ =",
        "limbuMatra": "ᤍᤤ (दै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤍᤤ",
        "wordLatin": "Dai",
        "meaning": "ᤍ + ᤤ = ᤍᤤ",
        "emoji": "✍️",
        "freq": 450.0
    },
    {
        "id": "da_o",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤥ",
        "char": "ᤍᤥ",
        "latin": "Do",
        "deva": "दो",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤥ =",
        "comboDetail": "ᤍ + ᤥ ➔ ᤍᤥ (Do)",
        "nepaliMatra": "ᤍ + ᤥ =",
        "limbuMatra": "ᤍᤥ (दो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤍᤥ",
        "wordLatin": "Do",
        "meaning": "ᤍ + ᤥ = ᤍᤥ",
        "emoji": "✍️",
        "freq": 490.0
    },
    {
        "id": "da_au",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤦ",
        "char": "ᤍᤦ",
        "latin": "Dau",
        "deva": "दौ",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤦ =",
        "comboDetail": "ᤍ + ᤦ ➔ ᤍᤦ (Dau)",
        "nepaliMatra": "ᤍ + ᤦ =",
        "limbuMatra": "ᤍᤦ (दौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤍᤦ",
        "wordLatin": "Dau",
        "meaning": "ᤍ + ᤦ = ᤍᤦ",
        "emoji": "✍️",
        "freq": 540.0
    },
    {
        "id": "da_ae",
        "row": 3,
        "baseId": "da",
        "baseChar": "ᤍ",
        "matraChar": "ᤧ",
        "char": "ᤍᤧ",
        "latin": "Dae",
        "deva": "दे़",
        "category": "ᤍ (Da) + Matra",
        "comboFormula": "ᤍ + ᤧ =",
        "comboDetail": "ᤍ + ᤧ ➔ ᤍᤧ (Dae)",
        "nepaliMatra": "ᤍ + ᤧ =",
        "limbuMatra": "ᤍᤧ (दे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤍᤧ",
        "wordLatin": "Dae",
        "meaning": "ᤍ + ᤧ = ᤍᤧ",
        "emoji": "✍️",
        "freq": 570.0
    },
    {
        "id": "dha_aa",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤠ",
        "char": "ᤎᤠ",
        "latin": "Dhaa",
        "deva": "धा",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤠ =",
        "comboDetail": "ᤎ + ᤠ ➔ ᤎᤠ (Dhaa)",
        "nepaliMatra": "ᤎ + ᤠ =",
        "limbuMatra": "ᤎᤠ (धा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤎᤠ",
        "wordLatin": "Dhaa",
        "meaning": "ᤎ + ᤠ = ᤎᤠ",
        "emoji": "✍️",
        "freq": 329.5
    },
    {
        "id": "dha_i",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤡ",
        "char": "ᤎᤡ",
        "latin": "Dhi",
        "deva": "धि",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤡ =",
        "comboDetail": "ᤎ + ᤡ ➔ ᤎᤡ (Dhi)",
        "nepaliMatra": "ᤎ + ᤡ =",
        "limbuMatra": "ᤎᤡ (धि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤎᤡ",
        "wordLatin": "Dhi",
        "meaning": "ᤎ + ᤡ = ᤎᤡ",
        "emoji": "✍️",
        "freq": 359.5
    },
    {
        "id": "dha_u",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤢ",
        "char": "ᤎᤢ",
        "latin": "Dhu",
        "deva": "धु",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤢ =",
        "comboDetail": "ᤎ + ᤢ ➔ ᤎᤢ (Dhu)",
        "nepaliMatra": "ᤎ + ᤢ =",
        "limbuMatra": "ᤎᤢ (धु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤎᤢ",
        "wordLatin": "Dhu",
        "meaning": "ᤎ + ᤢ = ᤎᤢ",
        "emoji": "✍️",
        "freq": 389.5
    },
    {
        "id": "dha_e",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤣ",
        "char": "ᤎᤣ",
        "latin": "Dhe",
        "deva": "धे",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤣ =",
        "comboDetail": "ᤎ + ᤣ ➔ ᤎᤣ (Dhe)",
        "nepaliMatra": "ᤎ + ᤣ =",
        "limbuMatra": "ᤎᤣ (धे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤎᤣ",
        "wordLatin": "Dhe",
        "meaning": "ᤎ + ᤣ = ᤎᤣ",
        "emoji": "✍️",
        "freq": 419.5
    },
    {
        "id": "dha_ai",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤤ",
        "char": "ᤎᤤ",
        "latin": "Dhai",
        "deva": "धै",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤤ =",
        "comboDetail": "ᤎ + ᤤ ➔ ᤎᤤ (Dhai)",
        "nepaliMatra": "ᤎ + ᤤ =",
        "limbuMatra": "ᤎᤤ (धै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤎᤤ",
        "wordLatin": "Dhai",
        "meaning": "ᤎ + ᤤ = ᤎᤤ",
        "emoji": "✍️",
        "freq": 454.5
    },
    {
        "id": "dha_o",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤥ",
        "char": "ᤎᤥ",
        "latin": "Dho",
        "deva": "धो",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤥ =",
        "comboDetail": "ᤎ + ᤥ ➔ ᤎᤥ (Dho)",
        "nepaliMatra": "ᤎ + ᤥ =",
        "limbuMatra": "ᤎᤥ (धो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤎᤥ",
        "wordLatin": "Dho",
        "meaning": "ᤎ + ᤥ = ᤎᤥ",
        "emoji": "✍️",
        "freq": 494.5
    },
    {
        "id": "dha_au",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤦ",
        "char": "ᤎᤦ",
        "latin": "Dhau",
        "deva": "धौ",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤦ =",
        "comboDetail": "ᤎ + ᤦ ➔ ᤎᤦ (Dhau)",
        "nepaliMatra": "ᤎ + ᤦ =",
        "limbuMatra": "ᤎᤦ (धौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤎᤦ",
        "wordLatin": "Dhau",
        "meaning": "ᤎ + ᤦ = ᤎᤦ",
        "emoji": "✍️",
        "freq": 544.5
    },
    {
        "id": "dha_ae",
        "row": 3,
        "baseId": "dha",
        "baseChar": "ᤎ",
        "matraChar": "ᤧ",
        "char": "ᤎᤧ",
        "latin": "Dhae",
        "deva": "धे़",
        "category": "ᤎ (Dha) + Matra",
        "comboFormula": "ᤎ + ᤧ =",
        "comboDetail": "ᤎ + ᤧ ➔ ᤎᤧ (Dhae)",
        "nepaliMatra": "ᤎ + ᤧ =",
        "limbuMatra": "ᤎᤧ (धे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤎᤧ",
        "wordLatin": "Dhae",
        "meaning": "ᤎ + ᤧ = ᤎᤧ",
        "emoji": "✍️",
        "freq": 574.5
    },
    {
        "id": "pa_aa",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤠ",
        "char": "ᤐᤠ",
        "latin": "Paa",
        "deva": "पा",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤠ =",
        "comboDetail": "ᤐ + ᤠ ➔ ᤐᤠ (Paa)",
        "nepaliMatra": "ᤐ + ᤠ =",
        "limbuMatra": "ᤐᤠ (पा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤐᤠ",
        "wordLatin": "Paa",
        "meaning": "ᤐ + ᤠ = ᤐᤠ",
        "emoji": "✍️",
        "freq": 334.0
    },
    {
        "id": "pa_i",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤡ",
        "char": "ᤐᤡ",
        "latin": "Pi",
        "deva": "पि",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤡ =",
        "comboDetail": "ᤐ + ᤡ ➔ ᤐᤡ (Pi)",
        "nepaliMatra": "ᤐ + ᤡ =",
        "limbuMatra": "ᤐᤡ (पि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤐᤡ",
        "wordLatin": "Pi",
        "meaning": "ᤐ + ᤡ = ᤐᤡ",
        "emoji": "✍️",
        "freq": 364.0
    },
    {
        "id": "pa_u",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤢ",
        "char": "ᤐᤢ",
        "latin": "Pu",
        "deva": "पु",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤢ =",
        "comboDetail": "ᤐ + ᤢ ➔ ᤐᤢ (Pu)",
        "nepaliMatra": "ᤐ + ᤢ =",
        "limbuMatra": "ᤐᤢ (पु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤐᤢ",
        "wordLatin": "Pu",
        "meaning": "ᤐ + ᤢ = ᤐᤢ",
        "emoji": "✍️",
        "freq": 394.0
    },
    {
        "id": "pa_e",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤣ",
        "char": "ᤐᤣ",
        "latin": "Pe",
        "deva": "पे",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤣ =",
        "comboDetail": "ᤐ + ᤣ ➔ ᤐᤣ (Pe)",
        "nepaliMatra": "ᤐ + ᤣ =",
        "limbuMatra": "ᤐᤣ (पे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤐᤣ",
        "wordLatin": "Pe",
        "meaning": "ᤐ + ᤣ = ᤐᤣ",
        "emoji": "✍️",
        "freq": 424.0
    },
    {
        "id": "pa_ai",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤤ",
        "char": "ᤐᤤ",
        "latin": "Pai",
        "deva": "पै",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤤ =",
        "comboDetail": "ᤐ + ᤤ ➔ ᤐᤤ (Pai)",
        "nepaliMatra": "ᤐ + ᤤ =",
        "limbuMatra": "ᤐᤤ (पै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤐᤤ",
        "wordLatin": "Pai",
        "meaning": "ᤐ + ᤤ = ᤐᤤ",
        "emoji": "✍️",
        "freq": 459.0
    },
    {
        "id": "pa_o",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤥ",
        "char": "ᤐᤥ",
        "latin": "Po",
        "deva": "पो",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤥ =",
        "comboDetail": "ᤐ + ᤥ ➔ ᤐᤥ (Po)",
        "nepaliMatra": "ᤐ + ᤥ =",
        "limbuMatra": "ᤐᤥ (पो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤐᤥ",
        "wordLatin": "Po",
        "meaning": "ᤐ + ᤥ = ᤐᤥ",
        "emoji": "✍️",
        "freq": 499.0
    },
    {
        "id": "pa_au",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤦ",
        "char": "ᤐᤦ",
        "latin": "Pau",
        "deva": "पौ",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤦ =",
        "comboDetail": "ᤐ + ᤦ ➔ ᤐᤦ (Pau)",
        "nepaliMatra": "ᤐ + ᤦ =",
        "limbuMatra": "ᤐᤦ (पौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤐᤦ",
        "wordLatin": "Pau",
        "meaning": "ᤐ + ᤦ = ᤐᤦ",
        "emoji": "✍️",
        "freq": 549.0
    },
    {
        "id": "pa_ae",
        "row": 4,
        "baseId": "pa",
        "baseChar": "ᤐ",
        "matraChar": "ᤧ",
        "char": "ᤐᤧ",
        "latin": "Pae",
        "deva": "पे़",
        "category": "ᤐ (Pa) + Matra",
        "comboFormula": "ᤐ + ᤧ =",
        "comboDetail": "ᤐ + ᤧ ➔ ᤐᤧ (Pae)",
        "nepaliMatra": "ᤐ + ᤧ =",
        "limbuMatra": "ᤐᤧ (पे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤐᤧ",
        "wordLatin": "Pae",
        "meaning": "ᤐ + ᤧ = ᤐᤧ",
        "emoji": "✍️",
        "freq": 579.0
    },
    {
        "id": "pha_aa",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤠ",
        "char": "ᤑᤠ",
        "latin": "Phaa",
        "deva": "फा",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤠ =",
        "comboDetail": "ᤑ + ᤠ ➔ ᤑᤠ (Phaa)",
        "nepaliMatra": "ᤑ + ᤠ =",
        "limbuMatra": "ᤑᤠ (फा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤑᤠ",
        "wordLatin": "Phaa",
        "meaning": "ᤑ + ᤠ = ᤑᤠ",
        "emoji": "✍️",
        "freq": 338.5
    },
    {
        "id": "pha_i",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤡ",
        "char": "ᤑᤡ",
        "latin": "Phi",
        "deva": "फि",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤡ =",
        "comboDetail": "ᤑ + ᤡ ➔ ᤑᤡ (Phi)",
        "nepaliMatra": "ᤑ + ᤡ =",
        "limbuMatra": "ᤑᤡ (फि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤑᤡ",
        "wordLatin": "Phi",
        "meaning": "ᤑ + ᤡ = ᤑᤡ",
        "emoji": "✍️",
        "freq": 368.5
    },
    {
        "id": "pha_u",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤢ",
        "char": "ᤑᤢ",
        "latin": "Phu",
        "deva": "फु",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤢ =",
        "comboDetail": "ᤑ + ᤢ ➔ ᤑᤢ (Phu)",
        "nepaliMatra": "ᤑ + ᤢ =",
        "limbuMatra": "ᤑᤢ (फु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤑᤢ",
        "wordLatin": "Phu",
        "meaning": "ᤑ + ᤢ = ᤑᤢ",
        "emoji": "✍️",
        "freq": 398.5
    },
    {
        "id": "pha_e",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤣ",
        "char": "ᤑᤣ",
        "latin": "Phe",
        "deva": "फे",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤣ =",
        "comboDetail": "ᤑ + ᤣ ➔ ᤑᤣ (Phe)",
        "nepaliMatra": "ᤑ + ᤣ =",
        "limbuMatra": "ᤑᤣ (फे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤑᤣ",
        "wordLatin": "Phe",
        "meaning": "ᤑ + ᤣ = ᤑᤣ",
        "emoji": "✍️",
        "freq": 428.5
    },
    {
        "id": "pha_ai",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤤ",
        "char": "ᤑᤤ",
        "latin": "Phai",
        "deva": "फै",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤤ =",
        "comboDetail": "ᤑ + ᤤ ➔ ᤑᤤ (Phai)",
        "nepaliMatra": "ᤑ + ᤤ =",
        "limbuMatra": "ᤑᤤ (फै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤑᤤ",
        "wordLatin": "Phai",
        "meaning": "ᤑ + ᤤ = ᤑᤤ",
        "emoji": "✍️",
        "freq": 463.5
    },
    {
        "id": "pha_o",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤥ",
        "char": "ᤑᤥ",
        "latin": "Pho",
        "deva": "फो",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤥ =",
        "comboDetail": "ᤑ + ᤥ ➔ ᤑᤥ (Pho)",
        "nepaliMatra": "ᤑ + ᤥ =",
        "limbuMatra": "ᤑᤥ (फो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤑᤥ",
        "wordLatin": "Pho",
        "meaning": "ᤑ + ᤥ = ᤑᤥ",
        "emoji": "✍️",
        "freq": 503.5
    },
    {
        "id": "pha_au",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤦ",
        "char": "ᤑᤦ",
        "latin": "Phau",
        "deva": "फौ",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤦ =",
        "comboDetail": "ᤑ + ᤦ ➔ ᤑᤦ (Phau)",
        "nepaliMatra": "ᤑ + ᤦ =",
        "limbuMatra": "ᤑᤦ (फौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤑᤦ",
        "wordLatin": "Phau",
        "meaning": "ᤑ + ᤦ = ᤑᤦ",
        "emoji": "✍️",
        "freq": 553.5
    },
    {
        "id": "pha_ae",
        "row": 4,
        "baseId": "pha",
        "baseChar": "ᤑ",
        "matraChar": "ᤧ",
        "char": "ᤑᤧ",
        "latin": "Phae",
        "deva": "फे़",
        "category": "ᤑ (Pha) + Matra",
        "comboFormula": "ᤑ + ᤧ =",
        "comboDetail": "ᤑ + ᤧ ➔ ᤑᤧ (Phae)",
        "nepaliMatra": "ᤑ + ᤧ =",
        "limbuMatra": "ᤑᤧ (फे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤑᤧ",
        "wordLatin": "Phae",
        "meaning": "ᤑ + ᤧ = ᤑᤧ",
        "emoji": "✍️",
        "freq": 583.5
    },
    {
        "id": "ba_aa",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤠ",
        "char": "ᤒᤠ",
        "latin": "Baa",
        "deva": "बा",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤠ =",
        "comboDetail": "ᤒ + ᤠ ➔ ᤒᤠ (Baa)",
        "nepaliMatra": "ᤒ + ᤠ =",
        "limbuMatra": "ᤒᤠ (बा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤒᤠ",
        "wordLatin": "Baa",
        "meaning": "ᤒ + ᤠ = ᤒᤠ",
        "emoji": "✍️",
        "freq": 343.0
    },
    {
        "id": "ba_i",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤡ",
        "char": "ᤒᤡ",
        "latin": "Bi",
        "deva": "बि",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤡ =",
        "comboDetail": "ᤒ + ᤡ ➔ ᤒᤡ (Bi)",
        "nepaliMatra": "ᤒ + ᤡ =",
        "limbuMatra": "ᤒᤡ (बि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤒᤡ",
        "wordLatin": "Bi",
        "meaning": "ᤒ + ᤡ = ᤒᤡ",
        "emoji": "✍️",
        "freq": 373.0
    },
    {
        "id": "ba_u",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤢ",
        "char": "ᤒᤢ",
        "latin": "Bu",
        "deva": "बु",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤢ =",
        "comboDetail": "ᤒ + ᤢ ➔ ᤒᤢ (Bu)",
        "nepaliMatra": "ᤒ + ᤢ =",
        "limbuMatra": "ᤒᤢ (बु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤒᤢ",
        "wordLatin": "Bu",
        "meaning": "ᤒ + ᤢ = ᤒᤢ",
        "emoji": "✍️",
        "freq": 403.0
    },
    {
        "id": "ba_e",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤣ",
        "char": "ᤒᤣ",
        "latin": "Be",
        "deva": "बे",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤣ =",
        "comboDetail": "ᤒ + ᤣ ➔ ᤒᤣ (Be)",
        "nepaliMatra": "ᤒ + ᤣ =",
        "limbuMatra": "ᤒᤣ (बे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤒᤣ",
        "wordLatin": "Be",
        "meaning": "ᤒ + ᤣ = ᤒᤣ",
        "emoji": "✍️",
        "freq": 433.0
    },
    {
        "id": "ba_ai",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤤ",
        "char": "ᤒᤤ",
        "latin": "Bai",
        "deva": "बै",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤤ =",
        "comboDetail": "ᤒ + ᤤ ➔ ᤒᤤ (Bai)",
        "nepaliMatra": "ᤒ + ᤤ =",
        "limbuMatra": "ᤒᤤ (बै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤒᤤ",
        "wordLatin": "Bai",
        "meaning": "ᤒ + ᤤ = ᤒᤤ",
        "emoji": "✍️",
        "freq": 468.0
    },
    {
        "id": "ba_o",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤥ",
        "char": "ᤒᤥ",
        "latin": "Bo",
        "deva": "बो",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤥ =",
        "comboDetail": "ᤒ + ᤥ ➔ ᤒᤥ (Bo)",
        "nepaliMatra": "ᤒ + ᤥ =",
        "limbuMatra": "ᤒᤥ (बो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤒᤥ",
        "wordLatin": "Bo",
        "meaning": "ᤒ + ᤥ = ᤒᤥ",
        "emoji": "✍️",
        "freq": 508.0
    },
    {
        "id": "ba_au",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤦ",
        "char": "ᤒᤦ",
        "latin": "Bau",
        "deva": "बौ",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤦ =",
        "comboDetail": "ᤒ + ᤦ ➔ ᤒᤦ (Bau)",
        "nepaliMatra": "ᤒ + ᤦ =",
        "limbuMatra": "ᤒᤦ (बौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤒᤦ",
        "wordLatin": "Bau",
        "meaning": "ᤒ + ᤦ = ᤒᤦ",
        "emoji": "✍️",
        "freq": 558.0
    },
    {
        "id": "ba_ae",
        "row": 4,
        "baseId": "ba",
        "baseChar": "ᤒ",
        "matraChar": "ᤧ",
        "char": "ᤒᤧ",
        "latin": "Bae",
        "deva": "बे़",
        "category": "ᤒ (Ba) + Matra",
        "comboFormula": "ᤒ + ᤧ =",
        "comboDetail": "ᤒ + ᤧ ➔ ᤒᤧ (Bae)",
        "nepaliMatra": "ᤒ + ᤧ =",
        "limbuMatra": "ᤒᤧ (बे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤒᤧ",
        "wordLatin": "Bae",
        "meaning": "ᤒ + ᤧ = ᤒᤧ",
        "emoji": "✍️",
        "freq": 588.0
    },
    {
        "id": "bha_aa",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤠ",
        "char": "ᤓᤠ",
        "latin": "Bhaa",
        "deva": "भा",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤠ =",
        "comboDetail": "ᤓ + ᤠ ➔ ᤓᤠ (Bhaa)",
        "nepaliMatra": "ᤓ + ᤠ =",
        "limbuMatra": "ᤓᤠ (भा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤓᤠ",
        "wordLatin": "Bhaa",
        "meaning": "ᤓ + ᤠ = ᤓᤠ",
        "emoji": "✍️",
        "freq": 347.5
    },
    {
        "id": "bha_i",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤡ",
        "char": "ᤓᤡ",
        "latin": "Bhi",
        "deva": "भि",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤡ =",
        "comboDetail": "ᤓ + ᤡ ➔ ᤓᤡ (Bhi)",
        "nepaliMatra": "ᤓ + ᤡ =",
        "limbuMatra": "ᤓᤡ (भि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤓᤡ",
        "wordLatin": "Bhi",
        "meaning": "ᤓ + ᤡ = ᤓᤡ",
        "emoji": "✍️",
        "freq": 377.5
    },
    {
        "id": "bha_u",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤢ",
        "char": "ᤓᤢ",
        "latin": "Bhu",
        "deva": "भु",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤢ =",
        "comboDetail": "ᤓ + ᤢ ➔ ᤓᤢ (Bhu)",
        "nepaliMatra": "ᤓ + ᤢ =",
        "limbuMatra": "ᤓᤢ (भु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤓᤢ",
        "wordLatin": "Bhu",
        "meaning": "ᤓ + ᤢ = ᤓᤢ",
        "emoji": "✍️",
        "freq": 407.5
    },
    {
        "id": "bha_e",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤣ",
        "char": "ᤓᤣ",
        "latin": "Bhe",
        "deva": "भे",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤣ =",
        "comboDetail": "ᤓ + ᤣ ➔ ᤓᤣ (Bhe)",
        "nepaliMatra": "ᤓ + ᤣ =",
        "limbuMatra": "ᤓᤣ (भे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤓᤣ",
        "wordLatin": "Bhe",
        "meaning": "ᤓ + ᤣ = ᤓᤣ",
        "emoji": "✍️",
        "freq": 437.5
    },
    {
        "id": "bha_ai",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤤ",
        "char": "ᤓᤤ",
        "latin": "Bhai",
        "deva": "भै",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤤ =",
        "comboDetail": "ᤓ + ᤤ ➔ ᤓᤤ (Bhai)",
        "nepaliMatra": "ᤓ + ᤤ =",
        "limbuMatra": "ᤓᤤ (भै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤓᤤ",
        "wordLatin": "Bhai",
        "meaning": "ᤓ + ᤤ = ᤓᤤ",
        "emoji": "✍️",
        "freq": 472.5
    },
    {
        "id": "bha_o",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤥ",
        "char": "ᤓᤥ",
        "latin": "Bho",
        "deva": "भो",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤥ =",
        "comboDetail": "ᤓ + ᤥ ➔ ᤓᤥ (Bho)",
        "nepaliMatra": "ᤓ + ᤥ =",
        "limbuMatra": "ᤓᤥ (भो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤓᤥ",
        "wordLatin": "Bho",
        "meaning": "ᤓ + ᤥ = ᤓᤥ",
        "emoji": "✍️",
        "freq": 512.5
    },
    {
        "id": "bha_au",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤦ",
        "char": "ᤓᤦ",
        "latin": "Bhau",
        "deva": "भौ",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤦ =",
        "comboDetail": "ᤓ + ᤦ ➔ ᤓᤦ (Bhau)",
        "nepaliMatra": "ᤓ + ᤦ =",
        "limbuMatra": "ᤓᤦ (भौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤓᤦ",
        "wordLatin": "Bhau",
        "meaning": "ᤓ + ᤦ = ᤓᤦ",
        "emoji": "✍️",
        "freq": 562.5
    },
    {
        "id": "bha_ae",
        "row": 4,
        "baseId": "bha",
        "baseChar": "ᤓ",
        "matraChar": "ᤧ",
        "char": "ᤓᤧ",
        "latin": "Bhae",
        "deva": "भे़",
        "category": "ᤓ (Bha) + Matra",
        "comboFormula": "ᤓ + ᤧ =",
        "comboDetail": "ᤓ + ᤧ ➔ ᤓᤧ (Bhae)",
        "nepaliMatra": "ᤓ + ᤧ =",
        "limbuMatra": "ᤓᤧ (भे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤓᤧ",
        "wordLatin": "Bhae",
        "meaning": "ᤓ + ᤧ = ᤓᤧ",
        "emoji": "✍️",
        "freq": 592.5
    },
    {
        "id": "ma_aa",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤠ",
        "char": "ᤔᤠ",
        "latin": "Maa",
        "deva": "मा",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤠ =",
        "comboDetail": "ᤔ + ᤠ ➔ ᤔᤠ (Maa)",
        "nepaliMatra": "ᤔ + ᤠ =",
        "limbuMatra": "ᤔᤠ (मा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤔᤠ",
        "wordLatin": "Maa",
        "meaning": "ᤔ + ᤠ = ᤔᤠ",
        "emoji": "✍️",
        "freq": 352.0
    },
    {
        "id": "ma_i",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤡ",
        "char": "ᤔᤡ",
        "latin": "Mi",
        "deva": "मि",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤡ =",
        "comboDetail": "ᤔ + ᤡ ➔ ᤔᤡ (Mi)",
        "nepaliMatra": "ᤔ + ᤡ =",
        "limbuMatra": "ᤔᤡ (मि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤔᤡ",
        "wordLatin": "Mi",
        "meaning": "ᤔ + ᤡ = ᤔᤡ",
        "emoji": "✍️",
        "freq": 382.0
    },
    {
        "id": "ma_u",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤢ",
        "char": "ᤔᤢ",
        "latin": "Mu",
        "deva": "मु",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤢ =",
        "comboDetail": "ᤔ + ᤢ ➔ ᤔᤢ (Mu)",
        "nepaliMatra": "ᤔ + ᤢ =",
        "limbuMatra": "ᤔᤢ (मु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤔᤢ",
        "wordLatin": "Mu",
        "meaning": "ᤔ + ᤢ = ᤔᤢ",
        "emoji": "✍️",
        "freq": 412.0
    },
    {
        "id": "ma_e",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤣ",
        "char": "ᤔᤣ",
        "latin": "Me",
        "deva": "मे",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤣ =",
        "comboDetail": "ᤔ + ᤣ ➔ ᤔᤣ (Me)",
        "nepaliMatra": "ᤔ + ᤣ =",
        "limbuMatra": "ᤔᤣ (मे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤔᤣ",
        "wordLatin": "Me",
        "meaning": "ᤔ + ᤣ = ᤔᤣ",
        "emoji": "✍️",
        "freq": 442.0
    },
    {
        "id": "ma_ai",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤤ",
        "char": "ᤔᤤ",
        "latin": "Mai",
        "deva": "मै",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤤ =",
        "comboDetail": "ᤔ + ᤤ ➔ ᤔᤤ (Mai)",
        "nepaliMatra": "ᤔ + ᤤ =",
        "limbuMatra": "ᤔᤤ (मै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤔᤤ",
        "wordLatin": "Mai",
        "meaning": "ᤔ + ᤤ = ᤔᤤ",
        "emoji": "✍️",
        "freq": 477.0
    },
    {
        "id": "ma_o",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤥ",
        "char": "ᤔᤥ",
        "latin": "Mo",
        "deva": "मो",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤥ =",
        "comboDetail": "ᤔ + ᤥ ➔ ᤔᤥ (Mo)",
        "nepaliMatra": "ᤔ + ᤥ =",
        "limbuMatra": "ᤔᤥ (मो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤔᤥ",
        "wordLatin": "Mo",
        "meaning": "ᤔ + ᤥ = ᤔᤥ",
        "emoji": "✍️",
        "freq": 517.0
    },
    {
        "id": "ma_au",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤦ",
        "char": "ᤔᤦ",
        "latin": "Mau",
        "deva": "मौ",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤦ =",
        "comboDetail": "ᤔ + ᤦ ➔ ᤔᤦ (Mau)",
        "nepaliMatra": "ᤔ + ᤦ =",
        "limbuMatra": "ᤔᤦ (मौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤔᤦ",
        "wordLatin": "Mau",
        "meaning": "ᤔ + ᤦ = ᤔᤦ",
        "emoji": "✍️",
        "freq": 567.0
    },
    {
        "id": "ma_ae",
        "row": 5,
        "baseId": "ma",
        "baseChar": "ᤔ",
        "matraChar": "ᤧ",
        "char": "ᤔᤧ",
        "latin": "Mae",
        "deva": "मे़",
        "category": "ᤔ (Ma) + Matra",
        "comboFormula": "ᤔ + ᤧ =",
        "comboDetail": "ᤔ + ᤧ ➔ ᤔᤧ (Mae)",
        "nepaliMatra": "ᤔ + ᤧ =",
        "limbuMatra": "ᤔᤧ (मे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤔᤧ",
        "wordLatin": "Mae",
        "meaning": "ᤔ + ᤧ = ᤔᤧ",
        "emoji": "✍️",
        "freq": 597.0
    },
    {
        "id": "ya_aa",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤠ",
        "char": "ᤕᤠ",
        "latin": "Yaa",
        "deva": "या",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤠ =",
        "comboDetail": "ᤕ + ᤠ ➔ ᤕᤠ (Yaa)",
        "nepaliMatra": "ᤕ + ᤠ =",
        "limbuMatra": "ᤕᤠ (या)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤕᤠ",
        "wordLatin": "Yaa",
        "meaning": "ᤕ + ᤠ = ᤕᤠ",
        "emoji": "✍️",
        "freq": 356.5
    },
    {
        "id": "ya_i",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤡ",
        "char": "ᤕᤡ",
        "latin": "Yi",
        "deva": "यि",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤡ =",
        "comboDetail": "ᤕ + ᤡ ➔ ᤕᤡ (Yi)",
        "nepaliMatra": "ᤕ + ᤡ =",
        "limbuMatra": "ᤕᤡ (यि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤕᤡ",
        "wordLatin": "Yi",
        "meaning": "ᤕ + ᤡ = ᤕᤡ",
        "emoji": "✍️",
        "freq": 386.5
    },
    {
        "id": "ya_u",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤢ",
        "char": "ᤕᤢ",
        "latin": "Yu",
        "deva": "यु",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤢ =",
        "comboDetail": "ᤕ + ᤢ ➔ ᤕᤢ (Yu)",
        "nepaliMatra": "ᤕ + ᤢ =",
        "limbuMatra": "ᤕᤢ (यु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤕᤢ",
        "wordLatin": "Yu",
        "meaning": "ᤕ + ᤢ = ᤕᤢ",
        "emoji": "✍️",
        "freq": 416.5
    },
    {
        "id": "ya_e",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤣ",
        "char": "ᤕᤣ",
        "latin": "Ye",
        "deva": "ये",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤣ =",
        "comboDetail": "ᤕ + ᤣ ➔ ᤕᤣ (Ye)",
        "nepaliMatra": "ᤕ + ᤣ =",
        "limbuMatra": "ᤕᤣ (ये)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤕᤣ",
        "wordLatin": "Ye",
        "meaning": "ᤕ + ᤣ = ᤕᤣ",
        "emoji": "✍️",
        "freq": 446.5
    },
    {
        "id": "ya_ai",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤤ",
        "char": "ᤕᤤ",
        "latin": "Yai",
        "deva": "यै",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤤ =",
        "comboDetail": "ᤕ + ᤤ ➔ ᤕᤤ (Yai)",
        "nepaliMatra": "ᤕ + ᤤ =",
        "limbuMatra": "ᤕᤤ (यै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤕᤤ",
        "wordLatin": "Yai",
        "meaning": "ᤕ + ᤤ = ᤕᤤ",
        "emoji": "✍️",
        "freq": 481.5
    },
    {
        "id": "ya_o",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤥ",
        "char": "ᤕᤥ",
        "latin": "Yo",
        "deva": "यो",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤥ =",
        "comboDetail": "ᤕ + ᤥ ➔ ᤕᤥ (Yo)",
        "nepaliMatra": "ᤕ + ᤥ =",
        "limbuMatra": "ᤕᤥ (यो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤕᤥ",
        "wordLatin": "Yo",
        "meaning": "ᤕ + ᤥ = ᤕᤥ",
        "emoji": "✍️",
        "freq": 521.5
    },
    {
        "id": "ya_au",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤦ",
        "char": "ᤕᤦ",
        "latin": "Yau",
        "deva": "यौ",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤦ =",
        "comboDetail": "ᤕ + ᤦ ➔ ᤕᤦ (Yau)",
        "nepaliMatra": "ᤕ + ᤦ =",
        "limbuMatra": "ᤕᤦ (यौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤕᤦ",
        "wordLatin": "Yau",
        "meaning": "ᤕ + ᤦ = ᤕᤦ",
        "emoji": "✍️",
        "freq": 571.5
    },
    {
        "id": "ya_ae",
        "row": 5,
        "baseId": "ya",
        "baseChar": "ᤕ",
        "matraChar": "ᤧ",
        "char": "ᤕᤧ",
        "latin": "Yae",
        "deva": "ये़",
        "category": "ᤕ (Ya) + Matra",
        "comboFormula": "ᤕ + ᤧ =",
        "comboDetail": "ᤕ + ᤧ ➔ ᤕᤧ (Yae)",
        "nepaliMatra": "ᤕ + ᤧ =",
        "limbuMatra": "ᤕᤧ (ये़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤕᤧ",
        "wordLatin": "Yae",
        "meaning": "ᤕ + ᤧ = ᤕᤧ",
        "emoji": "✍️",
        "freq": 601.5
    },
    {
        "id": "ra_aa",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤠ",
        "char": "ᤖᤠ",
        "latin": "Raa",
        "deva": "रा",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤠ =",
        "comboDetail": "ᤖ + ᤠ ➔ ᤖᤠ (Raa)",
        "nepaliMatra": "ᤖ + ᤠ =",
        "limbuMatra": "ᤖᤠ (रा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤖᤠ",
        "wordLatin": "Raa",
        "meaning": "ᤖ + ᤠ = ᤖᤠ",
        "emoji": "✍️",
        "freq": 361.0
    },
    {
        "id": "ra_i",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤡ",
        "char": "ᤖᤡ",
        "latin": "Ri",
        "deva": "रि",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤡ =",
        "comboDetail": "ᤖ + ᤡ ➔ ᤖᤡ (Ri)",
        "nepaliMatra": "ᤖ + ᤡ =",
        "limbuMatra": "ᤖᤡ (रि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤖᤡ",
        "wordLatin": "Ri",
        "meaning": "ᤖ + ᤡ = ᤖᤡ",
        "emoji": "✍️",
        "freq": 391.0
    },
    {
        "id": "ra_u",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤢ",
        "char": "ᤖᤢ",
        "latin": "Ru",
        "deva": "रु",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤢ =",
        "comboDetail": "ᤖ + ᤢ ➔ ᤖᤢ (Ru)",
        "nepaliMatra": "ᤖ + ᤢ =",
        "limbuMatra": "ᤖᤢ (रु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤖᤢ",
        "wordLatin": "Ru",
        "meaning": "ᤖ + ᤢ = ᤖᤢ",
        "emoji": "✍️",
        "freq": 421.0
    },
    {
        "id": "ra_e",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤣ",
        "char": "ᤖᤣ",
        "latin": "Re",
        "deva": "रे",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤣ =",
        "comboDetail": "ᤖ + ᤣ ➔ ᤖᤣ (Re)",
        "nepaliMatra": "ᤖ + ᤣ =",
        "limbuMatra": "ᤖᤣ (रे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤖᤣ",
        "wordLatin": "Re",
        "meaning": "ᤖ + ᤣ = ᤖᤣ",
        "emoji": "✍️",
        "freq": 451.0
    },
    {
        "id": "ra_ai",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤤ",
        "char": "ᤖᤤ",
        "latin": "Rai",
        "deva": "रै",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤤ =",
        "comboDetail": "ᤖ + ᤤ ➔ ᤖᤤ (Rai)",
        "nepaliMatra": "ᤖ + ᤤ =",
        "limbuMatra": "ᤖᤤ (रै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤖᤤ",
        "wordLatin": "Rai",
        "meaning": "ᤖ + ᤤ = ᤖᤤ",
        "emoji": "✍️",
        "freq": 486.0
    },
    {
        "id": "ra_o",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤥ",
        "char": "ᤖᤥ",
        "latin": "Ro",
        "deva": "रो",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤥ =",
        "comboDetail": "ᤖ + ᤥ ➔ ᤖᤥ (Ro)",
        "nepaliMatra": "ᤖ + ᤥ =",
        "limbuMatra": "ᤖᤥ (रो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤖᤥ",
        "wordLatin": "Ro",
        "meaning": "ᤖ + ᤥ = ᤖᤥ",
        "emoji": "✍️",
        "freq": 526.0
    },
    {
        "id": "ra_au",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤦ",
        "char": "ᤖᤦ",
        "latin": "Rau",
        "deva": "रौ",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤦ =",
        "comboDetail": "ᤖ + ᤦ ➔ ᤖᤦ (Rau)",
        "nepaliMatra": "ᤖ + ᤦ =",
        "limbuMatra": "ᤖᤦ (रौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤖᤦ",
        "wordLatin": "Rau",
        "meaning": "ᤖ + ᤦ = ᤖᤦ",
        "emoji": "✍️",
        "freq": 576.0
    },
    {
        "id": "ra_ae",
        "row": 5,
        "baseId": "ra",
        "baseChar": "ᤖ",
        "matraChar": "ᤧ",
        "char": "ᤖᤧ",
        "latin": "Rae",
        "deva": "रे़",
        "category": "ᤖ (Ra) + Matra",
        "comboFormula": "ᤖ + ᤧ =",
        "comboDetail": "ᤖ + ᤧ ➔ ᤖᤧ (Rae)",
        "nepaliMatra": "ᤖ + ᤧ =",
        "limbuMatra": "ᤖᤧ (रे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤖᤧ",
        "wordLatin": "Rae",
        "meaning": "ᤖ + ᤧ = ᤖᤧ",
        "emoji": "✍️",
        "freq": 606.0
    },
    {
        "id": "la_aa",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤠ",
        "char": "ᤗᤠ",
        "latin": "Laa",
        "deva": "ला",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤠ =",
        "comboDetail": "ᤗ + ᤠ ➔ ᤗᤠ (Laa)",
        "nepaliMatra": "ᤗ + ᤠ =",
        "limbuMatra": "ᤗᤠ (ला)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤗᤠ",
        "wordLatin": "Laa",
        "meaning": "ᤗ + ᤠ = ᤗᤠ",
        "emoji": "✍️",
        "freq": 365.5
    },
    {
        "id": "la_i",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤡ",
        "char": "ᤗᤡ",
        "latin": "Li",
        "deva": "लि",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤡ =",
        "comboDetail": "ᤗ + ᤡ ➔ ᤗᤡ (Li)",
        "nepaliMatra": "ᤗ + ᤡ =",
        "limbuMatra": "ᤗᤡ (लि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤗᤡ",
        "wordLatin": "Li",
        "meaning": "ᤗ + ᤡ = ᤗᤡ",
        "emoji": "✍️",
        "freq": 395.5
    },
    {
        "id": "la_u",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤢ",
        "char": "ᤗᤢ",
        "latin": "Lu",
        "deva": "लु",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤢ =",
        "comboDetail": "ᤗ + ᤢ ➔ ᤗᤢ (Lu)",
        "nepaliMatra": "ᤗ + ᤢ =",
        "limbuMatra": "ᤗᤢ (लु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤗᤢ",
        "wordLatin": "Lu",
        "meaning": "ᤗ + ᤢ = ᤗᤢ",
        "emoji": "✍️",
        "freq": 425.5
    },
    {
        "id": "la_e",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤣ",
        "char": "ᤗᤣ",
        "latin": "Le",
        "deva": "ले",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤣ =",
        "comboDetail": "ᤗ + ᤣ ➔ ᤗᤣ (Le)",
        "nepaliMatra": "ᤗ + ᤣ =",
        "limbuMatra": "ᤗᤣ (ले)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤗᤣ",
        "wordLatin": "Le",
        "meaning": "ᤗ + ᤣ = ᤗᤣ",
        "emoji": "✍️",
        "freq": 455.5
    },
    {
        "id": "la_ai",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤤ",
        "char": "ᤗᤤ",
        "latin": "Lai",
        "deva": "लै",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤤ =",
        "comboDetail": "ᤗ + ᤤ ➔ ᤗᤤ (Lai)",
        "nepaliMatra": "ᤗ + ᤤ =",
        "limbuMatra": "ᤗᤤ (लै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤗᤤ",
        "wordLatin": "Lai",
        "meaning": "ᤗ + ᤤ = ᤗᤤ",
        "emoji": "✍️",
        "freq": 490.5
    },
    {
        "id": "la_o",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤥ",
        "char": "ᤗᤥ",
        "latin": "Lo",
        "deva": "लो",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤥ =",
        "comboDetail": "ᤗ + ᤥ ➔ ᤗᤥ (Lo)",
        "nepaliMatra": "ᤗ + ᤥ =",
        "limbuMatra": "ᤗᤥ (लो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤗᤥ",
        "wordLatin": "Lo",
        "meaning": "ᤗ + ᤥ = ᤗᤥ",
        "emoji": "✍️",
        "freq": 530.5
    },
    {
        "id": "la_au",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤦ",
        "char": "ᤗᤦ",
        "latin": "Lau",
        "deva": "लौ",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤦ =",
        "comboDetail": "ᤗ + ᤦ ➔ ᤗᤦ (Lau)",
        "nepaliMatra": "ᤗ + ᤦ =",
        "limbuMatra": "ᤗᤦ (लौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤗᤦ",
        "wordLatin": "Lau",
        "meaning": "ᤗ + ᤦ = ᤗᤦ",
        "emoji": "✍️",
        "freq": 580.5
    },
    {
        "id": "la_ae",
        "row": 5,
        "baseId": "la",
        "baseChar": "ᤗ",
        "matraChar": "ᤧ",
        "char": "ᤗᤧ",
        "latin": "Lae",
        "deva": "ले़",
        "category": "ᤗ (La) + Matra",
        "comboFormula": "ᤗ + ᤧ =",
        "comboDetail": "ᤗ + ᤧ ➔ ᤗᤧ (Lae)",
        "nepaliMatra": "ᤗ + ᤧ =",
        "limbuMatra": "ᤗᤧ (ले़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤗᤧ",
        "wordLatin": "Lae",
        "meaning": "ᤗ + ᤧ = ᤗᤧ",
        "emoji": "✍️",
        "freq": 610.5
    },
    {
        "id": "wa_aa",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤠ",
        "char": "ᤘᤠ",
        "latin": "Waa",
        "deva": "वा",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤠ =",
        "comboDetail": "ᤘ + ᤠ ➔ ᤘᤠ (Waa)",
        "nepaliMatra": "ᤘ + ᤠ =",
        "limbuMatra": "ᤘᤠ (वा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤘᤠ",
        "wordLatin": "Waa",
        "meaning": "ᤘ + ᤠ = ᤘᤠ",
        "emoji": "✍️",
        "freq": 370.0
    },
    {
        "id": "wa_i",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤡ",
        "char": "ᤘᤡ",
        "latin": "Wi",
        "deva": "वि",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤡ =",
        "comboDetail": "ᤘ + ᤡ ➔ ᤘᤡ (Wi)",
        "nepaliMatra": "ᤘ + ᤡ =",
        "limbuMatra": "ᤘᤡ (वि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤘᤡ",
        "wordLatin": "Wi",
        "meaning": "ᤘ + ᤡ = ᤘᤡ",
        "emoji": "✍️",
        "freq": 400.0
    },
    {
        "id": "wa_u",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤢ",
        "char": "ᤘᤢ",
        "latin": "Wu",
        "deva": "वु",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤢ =",
        "comboDetail": "ᤘ + ᤢ ➔ ᤘᤢ (Wu)",
        "nepaliMatra": "ᤘ + ᤢ =",
        "limbuMatra": "ᤘᤢ (वु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤘᤢ",
        "wordLatin": "Wu",
        "meaning": "ᤘ + ᤢ = ᤘᤢ",
        "emoji": "✍️",
        "freq": 430.0
    },
    {
        "id": "wa_e",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤣ",
        "char": "ᤘᤣ",
        "latin": "We",
        "deva": "वे",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤣ =",
        "comboDetail": "ᤘ + ᤣ ➔ ᤘᤣ (We)",
        "nepaliMatra": "ᤘ + ᤣ =",
        "limbuMatra": "ᤘᤣ (वे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤘᤣ",
        "wordLatin": "We",
        "meaning": "ᤘ + ᤣ = ᤘᤣ",
        "emoji": "✍️",
        "freq": 460.0
    },
    {
        "id": "wa_ai",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤤ",
        "char": "ᤘᤤ",
        "latin": "Wai",
        "deva": "वै",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤤ =",
        "comboDetail": "ᤘ + ᤤ ➔ ᤘᤤ (Wai)",
        "nepaliMatra": "ᤘ + ᤤ =",
        "limbuMatra": "ᤘᤤ (वै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤘᤤ",
        "wordLatin": "Wai",
        "meaning": "ᤘ + ᤤ = ᤘᤤ",
        "emoji": "✍️",
        "freq": 495.0
    },
    {
        "id": "wa_o",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤥ",
        "char": "ᤘᤥ",
        "latin": "Wo",
        "deva": "वो",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤥ =",
        "comboDetail": "ᤘ + ᤥ ➔ ᤘᤥ (Wo)",
        "nepaliMatra": "ᤘ + ᤥ =",
        "limbuMatra": "ᤘᤥ (वो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤘᤥ",
        "wordLatin": "Wo",
        "meaning": "ᤘ + ᤥ = ᤘᤥ",
        "emoji": "✍️",
        "freq": 535.0
    },
    {
        "id": "wa_au",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤦ",
        "char": "ᤘᤦ",
        "latin": "Wau",
        "deva": "वौ",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤦ =",
        "comboDetail": "ᤘ + ᤦ ➔ ᤘᤦ (Wau)",
        "nepaliMatra": "ᤘ + ᤦ =",
        "limbuMatra": "ᤘᤦ (वौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤘᤦ",
        "wordLatin": "Wau",
        "meaning": "ᤘ + ᤦ = ᤘᤦ",
        "emoji": "✍️",
        "freq": 585.0
    },
    {
        "id": "wa_ae",
        "row": 6,
        "baseId": "wa",
        "baseChar": "ᤘ",
        "matraChar": "ᤧ",
        "char": "ᤘᤧ",
        "latin": "Wae",
        "deva": "वे़",
        "category": "ᤘ (Wa) + Matra",
        "comboFormula": "ᤘ + ᤧ =",
        "comboDetail": "ᤘ + ᤧ ➔ ᤘᤧ (Wae)",
        "nepaliMatra": "ᤘ + ᤧ =",
        "limbuMatra": "ᤘᤧ (वे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤘᤧ",
        "wordLatin": "Wae",
        "meaning": "ᤘ + ᤧ = ᤘᤧ",
        "emoji": "✍️",
        "freq": 615.0
    },
    {
        "id": "sha_aa",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤠ",
        "char": "ᤙᤠ",
        "latin": "Shaa",
        "deva": "शा",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤠ =",
        "comboDetail": "ᤙ + ᤠ ➔ ᤙᤠ (Shaa)",
        "nepaliMatra": "ᤙ + ᤠ =",
        "limbuMatra": "ᤙᤠ (शा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤙᤠ",
        "wordLatin": "Shaa",
        "meaning": "ᤙ + ᤠ = ᤙᤠ",
        "emoji": "✍️",
        "freq": 374.5
    },
    {
        "id": "sha_i",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤡ",
        "char": "ᤙᤡ",
        "latin": "Shi",
        "deva": "शि",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤡ =",
        "comboDetail": "ᤙ + ᤡ ➔ ᤙᤡ (Shi)",
        "nepaliMatra": "ᤙ + ᤡ =",
        "limbuMatra": "ᤙᤡ (शि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤙᤡ",
        "wordLatin": "Shi",
        "meaning": "ᤙ + ᤡ = ᤙᤡ",
        "emoji": "✍️",
        "freq": 404.5
    },
    {
        "id": "sha_u",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤢ",
        "char": "ᤙᤢ",
        "latin": "Shu",
        "deva": "शु",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤢ =",
        "comboDetail": "ᤙ + ᤢ ➔ ᤙᤢ (Shu)",
        "nepaliMatra": "ᤙ + ᤢ =",
        "limbuMatra": "ᤙᤢ (शु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤙᤢ",
        "wordLatin": "Shu",
        "meaning": "ᤙ + ᤢ = ᤙᤢ",
        "emoji": "✍️",
        "freq": 434.5
    },
    {
        "id": "sha_e",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤣ",
        "char": "ᤙᤣ",
        "latin": "She",
        "deva": "शे",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤣ =",
        "comboDetail": "ᤙ + ᤣ ➔ ᤙᤣ (She)",
        "nepaliMatra": "ᤙ + ᤣ =",
        "limbuMatra": "ᤙᤣ (शे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤙᤣ",
        "wordLatin": "She",
        "meaning": "ᤙ + ᤣ = ᤙᤣ",
        "emoji": "✍️",
        "freq": 464.5
    },
    {
        "id": "sha_ai",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤤ",
        "char": "ᤙᤤ",
        "latin": "Shai",
        "deva": "शै",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤤ =",
        "comboDetail": "ᤙ + ᤤ ➔ ᤙᤤ (Shai)",
        "nepaliMatra": "ᤙ + ᤤ =",
        "limbuMatra": "ᤙᤤ (शै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤙᤤ",
        "wordLatin": "Shai",
        "meaning": "ᤙ + ᤤ = ᤙᤤ",
        "emoji": "✍️",
        "freq": 499.5
    },
    {
        "id": "sha_o",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤥ",
        "char": "ᤙᤥ",
        "latin": "Sho",
        "deva": "शो",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤥ =",
        "comboDetail": "ᤙ + ᤥ ➔ ᤙᤥ (Sho)",
        "nepaliMatra": "ᤙ + ᤥ =",
        "limbuMatra": "ᤙᤥ (शो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤙᤥ",
        "wordLatin": "Sho",
        "meaning": "ᤙ + ᤥ = ᤙᤥ",
        "emoji": "✍️",
        "freq": 539.5
    },
    {
        "id": "sha_au",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤦ",
        "char": "ᤙᤦ",
        "latin": "Shau",
        "deva": "शौ",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤦ =",
        "comboDetail": "ᤙ + ᤦ ➔ ᤙᤦ (Shau)",
        "nepaliMatra": "ᤙ + ᤦ =",
        "limbuMatra": "ᤙᤦ (शौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤙᤦ",
        "wordLatin": "Shau",
        "meaning": "ᤙ + ᤦ = ᤙᤦ",
        "emoji": "✍️",
        "freq": 589.5
    },
    {
        "id": "sha_ae",
        "row": 6,
        "baseId": "sha",
        "baseChar": "ᤙ",
        "matraChar": "ᤧ",
        "char": "ᤙᤧ",
        "latin": "Shae",
        "deva": "शे़",
        "category": "ᤙ (Sha) + Matra",
        "comboFormula": "ᤙ + ᤧ =",
        "comboDetail": "ᤙ + ᤧ ➔ ᤙᤧ (Shae)",
        "nepaliMatra": "ᤙ + ᤧ =",
        "limbuMatra": "ᤙᤧ (शे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤙᤧ",
        "wordLatin": "Shae",
        "meaning": "ᤙ + ᤧ = ᤙᤧ",
        "emoji": "✍️",
        "freq": 619.5
    },
    {
        "id": "sa_aa",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤠ",
        "char": "ᤛᤠ",
        "latin": "Saa",
        "deva": "सा",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤠ =",
        "comboDetail": "ᤛ + ᤠ ➔ ᤛᤠ (Saa)",
        "nepaliMatra": "ᤛ + ᤠ =",
        "limbuMatra": "ᤛᤠ (सा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤛᤠ",
        "wordLatin": "Saa",
        "meaning": "ᤛ + ᤠ = ᤛᤠ",
        "emoji": "✍️",
        "freq": 379.0
    },
    {
        "id": "sa_i",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤡ",
        "char": "ᤛᤡ",
        "latin": "Si",
        "deva": "सि",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤡ =",
        "comboDetail": "ᤛ + ᤡ ➔ ᤛᤡ (Si)",
        "nepaliMatra": "ᤛ + ᤡ =",
        "limbuMatra": "ᤛᤡ (सि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤛᤡ",
        "wordLatin": "Si",
        "meaning": "ᤛ + ᤡ = ᤛᤡ",
        "emoji": "✍️",
        "freq": 409.0
    },
    {
        "id": "sa_u",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤢ",
        "char": "ᤛᤢ",
        "latin": "Su",
        "deva": "सु",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤢ =",
        "comboDetail": "ᤛ + ᤢ ➔ ᤛᤢ (Su)",
        "nepaliMatra": "ᤛ + ᤢ =",
        "limbuMatra": "ᤛᤢ (सु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤛᤢ",
        "wordLatin": "Su",
        "meaning": "ᤛ + ᤢ = ᤛᤢ",
        "emoji": "✍️",
        "freq": 439.0
    },
    {
        "id": "sa_e",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤣ",
        "char": "ᤛᤣ",
        "latin": "Se",
        "deva": "से",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤣ =",
        "comboDetail": "ᤛ + ᤣ ➔ ᤛᤣ (Se)",
        "nepaliMatra": "ᤛ + ᤣ =",
        "limbuMatra": "ᤛᤣ (से)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤛᤣ",
        "wordLatin": "Se",
        "meaning": "ᤛ + ᤣ = ᤛᤣ",
        "emoji": "✍️",
        "freq": 469.0
    },
    {
        "id": "sa_ai",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤤ",
        "char": "ᤛᤤ",
        "latin": "Sai",
        "deva": "सै",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤤ =",
        "comboDetail": "ᤛ + ᤤ ➔ ᤛᤤ (Sai)",
        "nepaliMatra": "ᤛ + ᤤ =",
        "limbuMatra": "ᤛᤤ (सै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤛᤤ",
        "wordLatin": "Sai",
        "meaning": "ᤛ + ᤤ = ᤛᤤ",
        "emoji": "✍️",
        "freq": 504.0
    },
    {
        "id": "sa_o",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤥ",
        "char": "ᤛᤥ",
        "latin": "So",
        "deva": "सो",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤥ =",
        "comboDetail": "ᤛ + ᤥ ➔ ᤛᤥ (So)",
        "nepaliMatra": "ᤛ + ᤥ =",
        "limbuMatra": "ᤛᤥ (सो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤛᤥ",
        "wordLatin": "So",
        "meaning": "ᤛ + ᤥ = ᤛᤥ",
        "emoji": "✍️",
        "freq": 544.0
    },
    {
        "id": "sa_au",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤦ",
        "char": "ᤛᤦ",
        "latin": "Sau",
        "deva": "सौ",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤦ =",
        "comboDetail": "ᤛ + ᤦ ➔ ᤛᤦ (Sau)",
        "nepaliMatra": "ᤛ + ᤦ =",
        "limbuMatra": "ᤛᤦ (सौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤛᤦ",
        "wordLatin": "Sau",
        "meaning": "ᤛ + ᤦ = ᤛᤦ",
        "emoji": "✍️",
        "freq": 594.0
    },
    {
        "id": "sa_ae",
        "row": 6,
        "baseId": "sa",
        "baseChar": "ᤛ",
        "matraChar": "ᤧ",
        "char": "ᤛᤧ",
        "latin": "Sae",
        "deva": "से़",
        "category": "ᤛ (Sa) + Matra",
        "comboFormula": "ᤛ + ᤧ =",
        "comboDetail": "ᤛ + ᤧ ➔ ᤛᤧ (Sae)",
        "nepaliMatra": "ᤛ + ᤧ =",
        "limbuMatra": "ᤛᤧ (से़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤛᤧ",
        "wordLatin": "Sae",
        "meaning": "ᤛ + ᤧ = ᤛᤧ",
        "emoji": "✍️",
        "freq": 624.0
    },
    {
        "id": "ha_aa",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤠ",
        "char": "ᤜᤠ",
        "latin": "Haa",
        "deva": "हा",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤠ =",
        "comboDetail": "ᤜ + ᤠ ➔ ᤜᤠ (Haa)",
        "nepaliMatra": "ᤜ + ᤠ =",
        "limbuMatra": "ᤜᤠ (हा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤜᤠ",
        "wordLatin": "Haa",
        "meaning": "ᤜ + ᤠ = ᤜᤠ",
        "emoji": "✍️",
        "freq": 383.5
    },
    {
        "id": "ha_i",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤡ",
        "char": "ᤜᤡ",
        "latin": "Hi",
        "deva": "हि",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤡ =",
        "comboDetail": "ᤜ + ᤡ ➔ ᤜᤡ (Hi)",
        "nepaliMatra": "ᤜ + ᤡ =",
        "limbuMatra": "ᤜᤡ (हि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤜᤡ",
        "wordLatin": "Hi",
        "meaning": "ᤜ + ᤡ = ᤜᤡ",
        "emoji": "✍️",
        "freq": 413.5
    },
    {
        "id": "ha_u",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤢ",
        "char": "ᤜᤢ",
        "latin": "Hu",
        "deva": "हु",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤢ =",
        "comboDetail": "ᤜ + ᤢ ➔ ᤜᤢ (Hu)",
        "nepaliMatra": "ᤜ + ᤢ =",
        "limbuMatra": "ᤜᤢ (हु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤜᤢ",
        "wordLatin": "Hu",
        "meaning": "ᤜ + ᤢ = ᤜᤢ",
        "emoji": "✍️",
        "freq": 443.5
    },
    {
        "id": "ha_e",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤣ",
        "char": "ᤜᤣ",
        "latin": "He",
        "deva": "हे",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤣ =",
        "comboDetail": "ᤜ + ᤣ ➔ ᤜᤣ (He)",
        "nepaliMatra": "ᤜ + ᤣ =",
        "limbuMatra": "ᤜᤣ (हे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤜᤣ",
        "wordLatin": "He",
        "meaning": "ᤜ + ᤣ = ᤜᤣ",
        "emoji": "✍️",
        "freq": 473.5
    },
    {
        "id": "ha_ai",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤤ",
        "char": "ᤜᤤ",
        "latin": "Hai",
        "deva": "है",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤤ =",
        "comboDetail": "ᤜ + ᤤ ➔ ᤜᤤ (Hai)",
        "nepaliMatra": "ᤜ + ᤤ =",
        "limbuMatra": "ᤜᤤ (है)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤜᤤ",
        "wordLatin": "Hai",
        "meaning": "ᤜ + ᤤ = ᤜᤤ",
        "emoji": "✍️",
        "freq": 508.5
    },
    {
        "id": "ha_o",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤥ",
        "char": "ᤜᤥ",
        "latin": "Ho",
        "deva": "हो",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤥ =",
        "comboDetail": "ᤜ + ᤥ ➔ ᤜᤥ (Ho)",
        "nepaliMatra": "ᤜ + ᤥ =",
        "limbuMatra": "ᤜᤥ (हो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤜᤥ",
        "wordLatin": "Ho",
        "meaning": "ᤜ + ᤥ = ᤜᤥ",
        "emoji": "✍️",
        "freq": 548.5
    },
    {
        "id": "ha_au",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤦ",
        "char": "ᤜᤦ",
        "latin": "Hau",
        "deva": "हौ",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤦ =",
        "comboDetail": "ᤜ + ᤦ ➔ ᤜᤦ (Hau)",
        "nepaliMatra": "ᤜ + ᤦ =",
        "limbuMatra": "ᤜᤦ (हौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤜᤦ",
        "wordLatin": "Hau",
        "meaning": "ᤜ + ᤦ = ᤜᤦ",
        "emoji": "✍️",
        "freq": 598.5
    },
    {
        "id": "ha_ae",
        "row": 6,
        "baseId": "ha",
        "baseChar": "ᤜ",
        "matraChar": "ᤧ",
        "char": "ᤜᤧ",
        "latin": "Hae",
        "deva": "हे़",
        "category": "ᤜ (Ha) + Matra",
        "comboFormula": "ᤜ + ᤧ =",
        "comboDetail": "ᤜ + ᤧ ➔ ᤜᤧ (Hae)",
        "nepaliMatra": "ᤜ + ᤧ =",
        "limbuMatra": "ᤜᤧ (हे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤜᤧ",
        "wordLatin": "Hae",
        "meaning": "ᤜ + ᤧ = ᤜᤧ",
        "emoji": "✍️",
        "freq": 628.5
    },
    {
        "id": "gha_aa",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤠ",
        "char": "ᤄᤠ",
        "latin": "Ghaa",
        "deva": "घा",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤠ =",
        "comboDetail": "ᤄ + ᤠ ➔ ᤄᤠ (Ghaa)",
        "nepaliMatra": "ᤄ + ᤠ =",
        "limbuMatra": "ᤄᤠ (घा)",
        "matraName": "Amma (आम्मा)",
        "wordLimbu": "ᤄᤠ",
        "wordLatin": "Ghaa",
        "meaning": "ᤄ + ᤠ = ᤄᤠ",
        "emoji": "✍️",
        "freq": 388.0
    },
    {
        "id": "gha_i",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤡ",
        "char": "ᤄᤡ",
        "latin": "Ghi",
        "deva": "घि",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤡ =",
        "comboDetail": "ᤄ + ᤡ ➔ ᤄᤡ (Ghi)",
        "nepaliMatra": "ᤄ + ᤡ =",
        "limbuMatra": "ᤄᤡ (घि)",
        "matraName": "Iksu (इक्सु)",
        "wordLimbu": "ᤄᤡ",
        "wordLatin": "Ghi",
        "meaning": "ᤄ + ᤡ = ᤄᤡ",
        "emoji": "✍️",
        "freq": 418.0
    },
    {
        "id": "gha_u",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤢ",
        "char": "ᤄᤢ",
        "latin": "Ghu",
        "deva": "घु",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤢ =",
        "comboDetail": "ᤄ + ᤢ ➔ ᤄᤢ (Ghu)",
        "nepaliMatra": "ᤄ + ᤢ =",
        "limbuMatra": "ᤄᤢ (घु)",
        "matraName": "Uksu (उक्सु)",
        "wordLimbu": "ᤄᤢ",
        "wordLatin": "Ghu",
        "meaning": "ᤄ + ᤢ = ᤄᤢ",
        "emoji": "✍️",
        "freq": 448.0
    },
    {
        "id": "gha_e",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤣ",
        "char": "ᤄᤣ",
        "latin": "Ghe",
        "deva": "घे",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤣ =",
        "comboDetail": "ᤄ + ᤣ ➔ ᤄᤣ (Ghe)",
        "nepaliMatra": "ᤄ + ᤣ =",
        "limbuMatra": "ᤄᤣ (घे)",
        "matraName": "Ettu (एत्तु)",
        "wordLimbu": "ᤄᤣ",
        "wordLatin": "Ghe",
        "meaning": "ᤄ + ᤣ = ᤄᤣ",
        "emoji": "✍️",
        "freq": 478.0
    },
    {
        "id": "gha_ai",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤤ",
        "char": "ᤄᤤ",
        "latin": "Ghai",
        "deva": "घै",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤤ =",
        "comboDetail": "ᤄ + ᤤ ➔ ᤄᤤ (Ghai)",
        "nepaliMatra": "ᤄ + ᤤ =",
        "limbuMatra": "ᤄᤤ (घै)",
        "matraName": "Ainu (ऐनु)",
        "wordLimbu": "ᤄᤤ",
        "wordLatin": "Ghai",
        "meaning": "ᤄ + ᤤ = ᤄᤤ",
        "emoji": "✍️",
        "freq": 513.0
    },
    {
        "id": "gha_o",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤥ",
        "char": "ᤄᤥ",
        "latin": "Gho",
        "deva": "घो",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤥ =",
        "comboDetail": "ᤄ + ᤥ ➔ ᤄᤥ (Gho)",
        "nepaliMatra": "ᤄ + ᤥ =",
        "limbuMatra": "ᤄᤥ (घो)",
        "matraName": "Tumo (तुमो)",
        "wordLimbu": "ᤄᤥ",
        "wordLatin": "Gho",
        "meaning": "ᤄ + ᤥ = ᤄᤥ",
        "emoji": "✍️",
        "freq": 553.0
    },
    {
        "id": "gha_au",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤦ",
        "char": "ᤄᤦ",
        "latin": "Ghau",
        "deva": "घौ",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤦ =",
        "comboDetail": "ᤄ + ᤦ ➔ ᤄᤦ (Ghau)",
        "nepaliMatra": "ᤄ + ᤦ =",
        "limbuMatra": "ᤄᤦ (घौ)",
        "matraName": "Tumbo (तुम्बो)",
        "wordLimbu": "ᤄᤦ",
        "wordLatin": "Ghau",
        "meaning": "ᤄ + ᤦ = ᤄᤦ",
        "emoji": "✍️",
        "freq": 603.0
    },
    {
        "id": "gha_ae",
        "row": 7,
        "baseId": "gha",
        "baseChar": "ᤄ",
        "matraChar": "ᤧ",
        "char": "ᤄᤧ",
        "latin": "Ghae",
        "deva": "घे़",
        "category": "ᤄ (Gha) + Matra",
        "comboFormula": "ᤄ + ᤧ =",
        "comboDetail": "ᤄ + ᤧ ➔ ᤄᤧ (Ghae)",
        "nepaliMatra": "ᤄ + ᤧ =",
        "limbuMatra": "ᤄᤧ (घे़)",
        "matraName": "Pechwa (पेच्व)",
        "wordLimbu": "ᤄᤧ",
        "wordLatin": "Ghae",
        "meaning": "ᤄ + ᤧ = ᤄᤧ",
        "emoji": "✍️",
        "freq": 633.0
    }
];

let EXTRA_NUMBERS = [
    {
        "id": "num_11",
        "row": 3,
        "category": "Teen Numeral (11)",
        "char": "᥇᥇",
        "latin": "11",
        "deva": "११",
        "wordLimbu": "᥇᥇",
        "wordLatin": "Thik-thik (11)",
        "meaning": "Eleven (11)",
        "emoji": "🔢",
        "freq": 300
    },
    {
        "id": "num_12",
        "row": 3,
        "category": "Teen Numeral (12)",
        "char": "᥇᥈",
        "latin": "12",
        "deva": "१२",
        "wordLimbu": "᥇᥈",
        "wordLatin": "Thik-net (12)",
        "meaning": "Twelve (12)",
        "emoji": "🔢",
        "freq": 320
    },
    {
        "id": "num_13",
        "row": 3,
        "category": "Teen Numeral (13)",
        "char": "᥇᥉",
        "latin": "13",
        "deva": "१३",
        "wordLimbu": "᥇᥉",
        "wordLatin": "Thik-sum (13)",
        "meaning": "Thirteen (13)",
        "emoji": "🔢",
        "freq": 340
    },
    {
        "id": "num_14",
        "row": 3,
        "category": "Teen Numeral (14)",
        "char": "᥇᥊",
        "latin": "14",
        "deva": "१४",
        "wordLimbu": "᥇᥊",
        "wordLatin": "Thik-li (14)",
        "meaning": "Fourteen (14)",
        "emoji": "🔢",
        "freq": 360
    },
    {
        "id": "num_15",
        "row": 3,
        "category": "Teen Numeral (15)",
        "char": "᥇᥋",
        "latin": "15",
        "deva": "१५",
        "wordLimbu": "᥇᥋",
        "wordLatin": "Thik-nga (15)",
        "meaning": "Fifteen (15)",
        "emoji": "🔢",
        "freq": 380
    },
    {
        "id": "num_20",
        "row": 4,
        "category": "Tens Numeral (20)",
        "char": "᥈᥆",
        "latin": "20",
        "deva": "२०",
        "wordLimbu": "ᤏᤡᤒᤥ",
        "wordLatin": "Nibong (20)",
        "meaning": "Twenty (20)",
        "emoji": "🔟",
        "freq": 400
    },
    {
        "id": "num_30",
        "row": 4,
        "category": "Tens Numeral (30)",
        "char": "᥉᥆",
        "latin": "30",
        "deva": "३०",
        "wordLimbu": "ᤛᤢᤶᤒᤥ",
        "wordLatin": "Sumbong (30)",
        "meaning": "Thirty (30)",
        "emoji": "🔟",
        "freq": 430
    },
    {
        "id": "num_40",
        "row": 4,
        "category": "Tens Numeral (40)",
        "char": "᥊᥆",
        "latin": "40",
        "deva": "४०",
        "wordLimbu": "ᤗᤡᤒᤥ",
        "wordLatin": "Libong (40)",
        "meaning": "Forty (40)",
        "emoji": "🔟",
        "freq": 460
    },
    {
        "id": "num_50",
        "row": 4,
        "category": "Tens Numeral (50)",
        "char": "᥋᥆",
        "latin": "50",
        "deva": "५०",
        "wordLimbu": "ᤅᤠᤒᤥ",
        "wordLatin": "Ngabong (50)",
        "meaning": "Fifty (50)",
        "emoji": "🔟",
        "freq": 490
    },
    {
        "id": "num_60",
        "row": 5,
        "category": "Tens Numeral (60)",
        "char": "᥌᥆",
        "latin": "60",
        "deva": "६०",
        "wordLimbu": "ᤋᤢᤰᤒᤥ",
        "wordLatin": "Tukbong (60)",
        "meaning": "Sixty (60)",
        "emoji": "💯",
        "freq": 520
    },
    {
        "id": "num_70",
        "row": 5,
        "category": "Tens Numeral (70)",
        "char": "᥍᥆",
        "latin": "70",
        "deva": "७०",
        "wordLimbu": "ᤏᤢᤳᤒᤥ",
        "wordLatin": "Nutbong (70)",
        "meaning": "Seven-ten (70)",
        "emoji": "💯",
        "freq": 550
    },
    {
        "id": "num_80",
        "row": 5,
        "category": "Tens Numeral (80)",
        "char": "᥎᥆",
        "latin": "80",
        "deva": "८०",
        "wordLimbu": "ᤕᤣᤳᤒᤥ",
        "wordLatin": "Yetbong (80)",
        "meaning": "Eighty (80)",
        "emoji": "💯",
        "freq": 580
    },
    {
        "id": "num_90",
        "row": 5,
        "category": "Tens Numeral (90)",
        "char": "᥏᥆",
        "latin": "90",
        "deva": "९०",
        "wordLimbu": "ᤑᤠᤱᤒᤥ",
        "wordLatin": "Phangbong (90)",
        "meaning": "Ninety (90)",
        "emoji": "💯",
        "freq": 610
    },
    {
        "id": "num_100",
        "row": 5,
        "category": "Century Numeral (100)",
        "char": "᥇᥆᥆",
        "latin": "100",
        "deva": "१००",
        "wordLimbu": "ᤋᤢᤰᤂᤠ",
        "wordLatin": "Thibong-pha (100)",
        "meaning": "One Hundred (100)",
        "emoji": "🏆",
        "freq": 660
    }
];

let VOCAB_TRACE_ITEMS = [
    {
        "id": "w_kak",
        "category": "Closed Syllable",
        "char": "ᤁᤰ",
        "latin": "Kak",
        "deva": "कक्",
        "wordLimbu": "ᤁᤰ",
        "wordLatin": "Kak",
        "meaning": "Closed -k (ᤰ)",
        "emoji": "✍️",
        "freq": 310
    },
    {
        "id": "w_kang",
        "category": "Closed Syllable",
        "char": "ᤁᤱ",
        "latin": "Kang",
        "deva": "कङ्",
        "wordLimbu": "ᤁᤱ",
        "wordLatin": "Kang",
        "meaning": "Closed -ng (ᤱ)",
        "emoji": "✍️",
        "freq": 330
    },
    {
        "id": "w_yak",
        "category": "Closed Syllable",
        "char": "ᤕᤰ",
        "latin": "Yak",
        "deva": "यक्",
        "wordLimbu": "ᤕᤰ",
        "wordLatin": "Yak",
        "meaning": "Hill / Ridge",
        "emoji": "🏔️",
        "freq": 350
    },
    {
        "id": "w_pan",
        "category": "Closed Syllable",
        "char": "ᤐᤠᤴ",
        "latin": "Pan",
        "deva": "पान्",
        "wordLimbu": "ᤐᤠᤴ",
        "wordLatin": "Pan",
        "meaning": "Language / Speech",
        "emoji": "🗣️",
        "freq": 370
    },
    {
        "id": "w_kam",
        "category": "Closed Syllable",
        "char": "ᤁᤠᤶ",
        "latin": "Kam",
        "deva": "काम्",
        "wordLimbu": "ᤁᤠᤶ",
        "wordLatin": "Kam",
        "meaning": "Friend / Companion",
        "emoji": "🤝",
        "freq": 390
    },
    {
        "id": "w_thung",
        "category": "Closed Syllable",
        "char": "ᤌᤢᤱ",
        "latin": "Thung",
        "deva": "थुङ्",
        "wordLimbu": "ᤌᤢᤱ",
        "wordLatin": "Thung",
        "meaning": "Hero / Drink",
        "emoji": "💧",
        "freq": 410
    },
    {
        "id": "w_thup",
        "category": "Closed Syllable",
        "char": "ᤌᤢᤵ",
        "latin": "Thup",
        "deva": "थुप्",
        "wordLimbu": "ᤌᤢᤵ",
        "wordLatin": "Thup",
        "meaning": "Sew / Stitch",
        "emoji": "🧵",
        "freq": 430
    },
    {
        "id": "w_yam",
        "category": "Closed Syllable",
        "char": "ᤕᤶ",
        "latin": "Yam",
        "deva": "यम्",
        "wordLimbu": "ᤕᤶ",
        "wordLatin": "Yam",
        "meaning": "Body / Again",
        "emoji": "✨",
        "freq": 450
    },
    {
        "id": "w_thur",
        "category": "Closed Syllable",
        "char": "ᤌᤢᤷ",
        "latin": "Thur",
        "deva": "थुर्",
        "wordLimbu": "ᤌᤢᤷ",
        "wordLatin": "Thur",
        "meaning": "Closed -r (ᤷ)",
        "emoji": "✍️",
        "freq": 470
    },
    {
        "id": "w_pal",
        "category": "Closed Syllable",
        "char": "ᤐᤸ",
        "latin": "Pal",
        "deva": "पल्",
        "wordLimbu": "ᤐᤸ",
        "wordLatin": "Pal",
        "meaning": "Closed -l (ᤸ)",
        "emoji": "✍️",
        "freq": 490
    },
    {
        "id": "w_chya",
        "category": "Conjunct (-ya)",
        "char": "ᤆᤩᤠ",
        "latin": "Chya",
        "deva": "च्या",
        "wordLimbu": "ᤆᤩᤠᤒᤪᤢᤱ",
        "wordLatin": "Chyabrung",
        "meaning": "Drum syllable Chya",
        "emoji": "🥁",
        "freq": 510
    },
    {
        "id": "w_bru",
        "category": "Conjunct (-ra)",
        "char": "ᤒᤪᤢ",
        "latin": "Bru",
        "deva": "ब्रु",
        "wordLimbu": "ᤆᤩᤠᤒᤪᤢᤱ",
        "wordLatin": "Chyabrung",
        "meaning": "Drum syllable Bru",
        "emoji": "🥁",
        "freq": 530
    },
    {
        "id": "v_nam",
        "category": "Nature Vocab",
        "char": "ᤏᤠᤶ",
        "latin": "Nam",
        "deva": "नाम्",
        "wordLimbu": "ᤏᤠᤶ",
        "wordLatin": "Nam",
        "meaning": "Sun / Sunshine",
        "emoji": "☀️",
        "freq": 320
    },
    {
        "id": "v_laba",
        "category": "Nature Vocab",
        "char": "ᤗᤠᤒᤠ",
        "latin": "Laba",
        "deva": "लाबा",
        "wordLimbu": "ᤗᤠᤒᤠ",
        "wordLatin": "Laba",
        "meaning": "Moon",
        "emoji": "🌙",
        "freq": 360
    },
    {
        "id": "v_wa",
        "category": "Nature Vocab",
        "char": "ᤆᤫᤠ",
        "latin": "Chwa",
        "deva": "च्वा",
        "wordLimbu": "ᤆᤫᤠ",
        "wordLatin": "Chwa",
        "meaning": "Water (Phedape)",
        "emoji": "💧",
        "freq": 400
    },
    {
        "id": "v_phung",
        "category": "Nature Vocab",
        "char": "ᤑᤢᤱ",
        "latin": "Phung",
        "deva": "फुङ्",
        "wordLimbu": "ᤑᤢᤱ",
        "wordLatin": "Phung",
        "meaning": "Flower / Blossom",
        "emoji": "🌺",
        "freq": 440
    },
    {
        "id": "v_kham",
        "category": "Nature Vocab",
        "char": "ᤂᤠᤶ",
        "latin": "Kham",
        "deva": "खाम्",
        "wordLimbu": "ᤂᤠᤶ",
        "wordLatin": "Kham",
        "meaning": "Soil / Earth",
        "emoji": "🌱",
        "freq": 480
    },
    {
        "id": "v_amma",
        "category": "Family Vocab",
        "char": "ᤀᤠᤶᤔᤠ",
        "latin": "Amma",
        "deva": "आम्मा",
        "wordLimbu": "ᤀᤠᤶᤔᤠ",
        "wordLatin": "Amma",
        "meaning": "Mother",
        "emoji": "👩",
        "freq": 340
    },
    {
        "id": "v_amba",
        "category": "Family Vocab",
        "char": "ᤀᤠᤶᤒᤠ",
        "latin": "Amba",
        "deva": "आम्बा",
        "wordLimbu": "ᤀᤠᤶᤒᤠ",
        "wordLatin": "Amba",
        "meaning": "Father",
        "emoji": "👨",
        "freq": 380
    },
    {
        "id": "v_chhang",
        "category": "Family Vocab",
        "char": "ᤇᤠᤱ",
        "latin": "Chhang",
        "deva": "छाङ्",
        "wordLimbu": "ᤇᤠᤱ",
        "wordLatin": "Chhang",
        "meaning": "Child",
        "emoji": "🧒",
        "freq": 420
    },
    {
        "id": "v_yakthung",
        "category": "Identity Vocab",
        "char": "ᤕᤰᤌᤢᤱ",
        "latin": "Yakthung",
        "deva": "याक्थुङ",
        "wordLimbu": "ᤕᤰᤌᤢᤱ",
        "wordLatin": "Yakthung",
        "meaning": "Limbu People / Hill Hero",
        "emoji": "🏹",
        "freq": 520
    },
    {
        "id": "v_cha",
        "category": "Food & Home",
        "char": "ᤆᤠ",
        "latin": "Cha",
        "deva": "चा",
        "wordLimbu": "ᤆᤠ",
        "wordLatin": "Cha",
        "meaning": "Food / Cooked Rice",
        "emoji": "🍚",
        "freq": 310
    },
    {
        "id": "v_sha",
        "category": "Food & Home",
        "char": "ᤙᤠ",
        "latin": "Sha",
        "deva": "शा",
        "wordLimbu": "ᤙᤠ",
        "wordLatin": "Sha",
        "meaning": "Meat / Feast",
        "emoji": "🍲",
        "freq": 350
    },
    {
        "id": "v_him",
        "category": "Food & Home",
        "char": "ᤜᤡᤶ",
        "latin": "Him",
        "deva": "हिम्",
        "wordLimbu": "ᤜᤡᤶ",
        "wordLatin": "Him",
        "meaning": "House / Home",
        "emoji": "🏠",
        "freq": 410
    },
    {
        "id": "v_gam",
        "category": "Food & Home",
        "char": "ᤃᤠᤶ",
        "latin": "Gam",
        "deva": "गाम्",
        "wordLimbu": "ᤃᤠᤶ",
        "wordLatin": "Gam",
        "meaning": "Step / Pace",
        "emoji": "👣",
        "freq": 460
    },
    {
        "id": "v_sewaro",
        "category": "Greeting Vocab",
        "char": "ᤛᤣᤘᤠᤖᤥ",
        "latin": "Sewaro",
        "deva": "सेवारो",
        "wordLimbu": "ᤛᤣᤘᤠᤖᤥ",
        "wordLatin": "Sewaro",
        "meaning": "Respectful Hello",
        "emoji": "🙏",
        "freq": 440
    },
    {
        "id": "v_nogen",
        "category": "Greeting Vocab",
        "char": "ᤏᤥᤃᤣᤴ",
        "latin": "Nogen",
        "deva": "नोगेन्",
        "wordLimbu": "ᤏᤥᤃᤣᤴ",
        "wordLatin": "Nogen",
        "meaning": "Thank You",
        "emoji": "💐",
        "freq": 480
    },
    {
        "id": "v_nuba",
        "category": "Greeting Vocab",
        "char": "ᤏᤢᤒᤠ",
        "latin": "Nuba",
        "deva": "नुबा",
        "wordLimbu": "ᤏᤢᤒᤠ",
        "wordLatin": "Nuba",
        "meaning": "Good / Well",
        "emoji": "✨",
        "freq": 520
    },
    {
        "id": "v_hang",
        "category": "Honor Vocab",
        "char": "ᤜᤠᤱ",
        "latin": "Hang",
        "deva": "हाङ्",
        "wordLimbu": "ᤜᤠᤱ",
        "wordLatin": "Hang",
        "meaning": "King / Sovereign",
        "emoji": "👑",
        "freq": 560
    },
    {
        "id": "v_mang",
        "category": "Honor Vocab",
        "char": "ᤔᤠᤱ",
        "latin": "Mang",
        "deva": "माङ्",
        "wordLimbu": "ᤔᤠᤱ",
        "wordLatin": "Mang",
        "meaning": "Spirit / Deity",
        "emoji": "🪔",
        "freq": 600
    },
    {
        "id": "v_sirijonga",
        "category": "Culture Vocab",
        "char": "ᤛᤡᤖᤡᤈᤱᤃᤠ",
        "latin": "Sirijonga",
        "deva": "सिरिजङ्गा",
        "wordLimbu": "ᤛᤡᤖᤡᤈᤱᤃᤠ",
        "wordLatin": "Sirijonga",
        "meaning": "Limbu Script Pioneer",
        "emoji": "📜",
        "freq": 460
    },
    {
        "id": "v_chyabrung",
        "category": "Culture Vocab",
        "char": "ᤆᤩᤠᤒᤪᤢᤱ",
        "latin": "Chyabrung",
        "deva": "च्याब्रुङ",
        "wordLimbu": "ᤆᤩᤠᤒᤪᤢᤱ",
        "wordLatin": "Chyabrung",
        "meaning": "Sacred Phedape Drum",
        "emoji": "🥁",
        "freq": 500
    },
    {
        "id": "v_mundhum",
        "category": "Culture Vocab",
        "char": "ᤔᤢᤴᤎᤢᤶ",
        "latin": "Mundhum",
        "deva": "मुन्धुम",
        "wordLimbu": "ᤔᤢᤴᤎᤢᤶ",
        "wordLatin": "Mundhum",
        "meaning": "Sacred Oral Tradition",
        "emoji": "🕊️",
        "freq": 540
    },
    {
        "id": "v_tang",
        "category": "Culture Vocab",
        "char": "ᤋᤠᤱ",
        "latin": "Tang",
        "deva": "ताङ्",
        "wordLimbu": "ᤋᤠᤱ",
        "wordLatin": "Tang",
        "meaning": "Horn / Mountain Peak",
        "emoji": "🏔️",
        "freq": 580
    },
    {
        "id": "v_dhan",
        "category": "Culture Vocab",
        "char": "ᤎᤠᤏ",
        "latin": "Dhan",
        "deva": "धान",
        "wordLimbu": "ᤎᤠᤏ",
        "wordLatin": "Dhan",
        "meaning": "Harvest / Dhan Nach",
        "emoji": "🌾",
        "freq": 620
    },
    {
        "id": "p_nubaro",
        "category": "Phrase",
        "char": "ᤏᤢᤒᤠᤖᤥ",
        "latin": "Nubaro",
        "deva": "नुबारो",
        "wordLimbu": "ᤏᤢᤒᤠᤖᤥ",
        "wordLatin": "Nubaro",
        "meaning": "I am well / Fine",
        "emoji": "💚",
        "freq": 500
    },
    {
        "id": "p_yakthung_pan",
        "category": "Phrase",
        "char": "ᤕᤰᤌᤢᤱ ᤐᤠᤴ",
        "latin": "Yakthung Pan",
        "deva": "याक्थुङ पान",
        "wordLimbu": "ᤕᤰᤌᤢᤱ ᤐᤠᤴ",
        "wordLatin": "Yakthung Pan",
        "meaning": "Limbu Language",
        "emoji": "🏔️",
        "freq": 550
    }
];

function buildConsonantChukCombos(consonants, chukLetters) {
    const out = [];
    const consList = Array.isArray(consonants) ? consonants : [];
    const chukList = Array.isArray(chukLetters) ? chukLetters : [];
    for (const cons of consList) {
        const baseDeva = cons.devaBase || cons.deva || '';
        for (const chuk of chukList) {
            const suffix = String(chuk.latin || '').replace(/^Chuk-/i, '');
            const joinedChar = `${cons.char}${chuk.char}`;
            const joinedLatin = `${cons.latin}${suffix}`;
            const joinedDeva = `${baseDeva}${chuk.deva || ''}`;
            out.push({
                id: `cjk_${cons.id}_${chuk.id}`,
                row: cons.row || 1,
                baseId: cons.id,
                baseChar: cons.char,
                chukId: chuk.id,
                chukChar: chuk.char,
                chukLatin: chuk.latin,
                char: joinedChar,
                latin: joinedLatin,
                deva: joinedDeva,
                category: `${cons.char} (${cons.latin}) + Chuk-sak`,
                comboFormula: `${cons.char} + ${chuk.char} =`,
                limbuMatra: `${joinedChar} (${joinedDeva})`,
                matraName: chuk.matraName || chuk.latin,
                wordLimbu: joinedChar,
                wordLatin: joinedLatin,
                meaning: `${cons.char} (${cons.latin}) + ${chuk.latin} ➔ ${joinedChar}`,
                emoji: '✍️',
                freq: cons.freq || 300
            });
        }
    }
    return out;
}

const EKTUM_KUSEK_MARKS_META = [
    {
        id: 'e_ya',
        cardId: 'ektum_kusek_ya',
        name: 'Ektum-ya',
        markChar: '\u1929',
        latinPrefix: 'ya',
        devaSign: '\u094D\u092F',
        desc: 'Subjoined -ya cluster (e.g., Kya / Chya)',
        freq: 310
    },
    {
        id: 'e_ra',
        cardId: 'ektum_kusek_ra',
        name: 'Ektum-ra',
        markChar: '\u192A',
        latinPrefix: 'ra',
        devaSign: '\u094D\u0930',
        desc: 'Subjoined -ra cluster (e.g., Kra / Pra)',
        freq: 330
    },
    {
        id: 'e_wa',
        cardId: 'ektum_kusek_wa',
        name: 'Ektum-wa',
        markChar: '\u192B',
        latinPrefix: 'wa',
        devaSign: '\u094D\u0935',
        desc: 'Subjoined -wa cluster (e.g., Kwa / Chwa)',
        freq: 350
    },
    {
        id: 'k_muphreng',
        cardId: 'ektum_kusek_muphreng',
        name: 'Muphreng',
        markChar: '\u1939',
        latinSuffix: 'ʼ',
        devaSign: '\u0903',
        desc: 'Glottal stop / abrupt check sound',
        freq: 370
    },
    {
        id: 'k_kemphreng',
        cardId: 'ektum_kusek_kemphreng',
        name: 'Kemphreng',
        markChar: '\u193A',
        latinSuffix: 'ː',
        devaSign: '\u02D0',
        desc: 'Vowel lengthening / sustained tone',
        freq: 390
    },
    {
        id: 'k_sai',
        cardId: 'ektum_kusek_sai',
        name: 'Sa-i',
        markChar: '\u193B',
        latinSuffix: ' (Halanta)',
        devaSign: '\u094D',
        isHalanta: true,
        desc: 'Halanta / pure consonant killer mark',
        freq: 410
    }
];

function buildEktumKusekEntry(cons, mark, customId) {
    const baseDeva = cons.devaBase || cons.deva || '';
    const joinedChar = `${cons.char}${mark.markChar}`;
    const stemLatin = String(cons.latin || '').replace(/a$/i, '');
    const joinedLatin = mark.latinPrefix
        ? `${stemLatin}${mark.latinPrefix}`
        : (mark.isHalanta ? `${stemLatin} (Halanta)` : `${cons.latin}${mark.latinSuffix || ''}`);
    const joinedDeva = `${baseDeva}${mark.devaSign}`;
    return {
        id: customId || `cek_${cons.id}_${mark.id}`,
        row: cons.row || 1,
        baseId: cons.id,
        baseChar: cons.char,
        markId: mark.id,
        markName: mark.name,
        markChar: mark.markChar,
        char: joinedChar,
        latin: joinedLatin,
        deva: joinedDeva,
        category: `${mark.name} (${mark.markChar})`,
        comboFormula: `${cons.char} + ${mark.name} =`,
        limbuMatra: `${joinedChar} (${joinedDeva})`,
        matraName: `${mark.name} • ${mark.desc}`,
        wordLimbu: joinedChar,
        wordLatin: joinedLatin.replace(/\s*\(Halanta\)/, ''),
        meaning: mark.desc,
        emoji: '💫',
        freq: mark.freq || cons.freq || 320
    };
}

function buildEktumKusek6(consonants) {
    const baseKa = (Array.isArray(consonants) && consonants[0]) ? consonants[0] : { id: 'ka', row: 1, char: '\u1901', latin: 'Ka', deva: 'क', devaBase: 'क', freq: 261.6 };
    return EKTUM_KUSEK_MARKS_META.map(m => buildEktumKusekEntry(baseKa, m, m.cardId));
}

function buildConsonantEktumCombos(consonants) {
    const out = [];
    const consList = Array.isArray(consonants) ? consonants : [];
    for (const cons of consList) {
        for (const m of EKTUM_KUSEK_MARKS_META) {
            out.push(buildEktumKusekEntry(cons, m));
        }
    }
    return out;
}

let NEPALI_READING_PRACTICE_WORDS = [
    { id: 'np_pani', category: 'Nepali → Sirijonga', char: 'ᤐᤠᤏᤡ', latin: 'Pani', deva: 'पानी', wordLimbu: 'ᤐᤠᤏᤡ', wordLatin: 'Pani', meaning: 'Water (पानी) • Reading Practice', emoji: '💧', freq: 320 },
    { id: 'np_ghar', category: 'Nepali → Sirijonga', char: 'ᤄᤷ', latin: 'Ghar', deva: 'घर', wordLimbu: 'ᤄᤷ', wordLatin: 'Ghar', meaning: 'House (घर) • Reading Practice', emoji: '🏠', freq: 340 },
    { id: 'np_gham', category: 'Nepali → Sirijonga', char: 'ᤄᤠᤶ', latin: 'Gham', deva: 'घाम', wordLimbu: 'ᤄᤠᤶ', wordLatin: 'Gham', meaning: 'Sun / Sunshine (घाम) • Reading Practice', emoji: '☀️', freq: 360 },
    { id: 'np_phul', category: 'Nepali → Sirijonga', char: 'ᤑᤢᤸ', latin: 'Phul', deva: 'फूल', wordLimbu: 'ᤑᤢᤸ', wordLatin: 'Phul', meaning: 'Flower (फूल) • Reading Practice', emoji: '🌸', freq: 380 },
    { id: 'np_nam', category: 'Nepali → Sirijonga', char: 'ᤏᤠᤶ', latin: 'Nam', deva: 'नाम', wordLimbu: 'ᤏᤠᤶ', wordLatin: 'Nam', meaning: 'Name (नाम) • Reading Practice', emoji: '🏷️', freq: 400 },
    { id: 'np_kam', category: 'Nepali → Sirijonga', char: 'ᤁᤠᤶ', latin: 'Kam', deva: 'काम', wordLimbu: 'ᤁᤠᤶ', wordLatin: 'Kam', meaning: 'Work (काम) • Reading Practice', emoji: '🛠️', freq: 420 },
    { id: 'np_hat', category: 'Nepali → Sirijonga', char: 'ᤜᤠᤳ', latin: 'Hat', deva: 'हात', wordLimbu: 'ᤜᤠᤳ', wordLatin: 'Hat', meaning: 'Hand (हात) • Reading Practice', emoji: '✋', freq: 440 },
    { id: 'np_man', category: 'Nepali → Sirijonga', char: 'ᤔᤴ', latin: 'Man', deva: 'मन', wordLimbu: 'ᤔᤴ', wordLatin: 'Man', meaning: 'Mind / Heart (मन) • Reading Practice', emoji: '💛', freq: 460 },
    { id: 'np_din', category: 'Nepali → Sirijonga', char: 'ᤍᤡᤴ', latin: 'Din', deva: 'दिन', wordLimbu: 'ᤍᤡᤴ', wordLatin: 'Din', meaning: 'Day (दिन) • Reading Practice', emoji: '🌤️', freq: 480 },
    { id: 'np_sathi', category: 'Nepali → Sirijonga', char: 'ᤛᤠᤌᤡ', latin: 'Sathi', deva: 'साथी', wordLimbu: 'ᤛᤠᤌᤡ', wordLatin: 'Sathi', meaning: 'Friend (साथी) • Reading Practice', emoji: '🤝', freq: 500 },
    { id: 'np_bhat', category: 'Nepali → Sirijonga', char: 'ᤓᤠᤳ', latin: 'Bhat', deva: 'भात', wordLimbu: 'ᤓᤠᤳ', wordLatin: 'Bhat', meaning: 'Cooked Rice (भात) • Reading Practice', emoji: '🍚', freq: 520 },
    { id: 'np_chiya', category: 'Nepali → Sirijonga', char: 'ᤆᤡᤕᤠ', latin: 'Chiya', deva: 'चिया', wordLimbu: 'ᤆᤡᤕᤠ', wordLatin: 'Chiya', meaning: 'Tea (चिया) • Reading Practice', emoji: '🍵', freq: 540 },
    { id: 'np_jun', category: 'Nepali → Sirijonga', char: 'ᤈᤢᤴ', latin: 'Jun', deva: 'जून', wordLimbu: 'ᤈᤢᤴ', wordLatin: 'Jun', meaning: 'Moon (जून) • Reading Practice', emoji: '🌙', freq: 560 },
    { id: 'np_tara', category: 'Nepali → Sirijonga', char: 'ᤋᤠᤖᤠ', latin: 'Tara', deva: 'तारा', wordLimbu: 'ᤋᤠᤖᤠ', wordLatin: 'Tara', meaning: 'Star (तारा) • Reading Practice', emoji: '⭐', freq: 580 },
    { id: 'np_mato', category: 'Nepali → Sirijonga', char: 'ᤔᤠᤋᤥ', latin: 'Mato', deva: 'माटो', wordLimbu: 'ᤔᤠᤋᤥ', wordLatin: 'Mato', meaning: 'Soil / Earth (माटो) • Reading Practice', emoji: '🌱', freq: 600 },
    { id: 'np_pyar', category: 'Nepali → Sirijonga', char: 'ᤐᤩᤠᤷ', latin: 'Pyar', deva: 'प्यार', wordLimbu: 'ᤐᤩᤠᤷ', wordLatin: 'Pyar', meaning: 'Love / Care (प्यार) • Reading Practice', emoji: '❤️', freq: 620 }
];

let NEPALI_FULL_WORDS = [
    {
        "id": "w32_ram",
        "category": "Nepali Names I",
        "char": "ᤖᤠᤶ",
        "latin": "Ram",
        "deva": "राम",
        "wordLimbu": "ᤖᤠᤶ",
        "wordLatin": "Ram",
        "englishWord": "Ram",
        "meaning": "Ram (राम) • Nepali Name",
        "emoji": "👨",
        "freq": 320
    },
    {
        "id": "w32_sita",
        "category": "Nepali Names I",
        "char": "ᤛᤡᤋᤠ",
        "latin": "Sita",
        "deva": "सीता",
        "wordLimbu": "ᤛᤡᤋᤠ",
        "wordLatin": "Sita",
        "englishWord": "Sita",
        "meaning": "Sita (सीता) • Nepali Name",
        "emoji": "👩",
        "freq": 340
    },
    {
        "id": "w32_hari",
        "category": "Nepali Names I",
        "char": "ᤜᤖᤡ",
        "latin": "Hari",
        "deva": "हरि",
        "wordLimbu": "ᤜᤖᤡ",
        "wordLatin": "Hari",
        "englishWord": "Hari",
        "meaning": "Hari (हरि) • Nepali Name",
        "emoji": "👨",
        "freq": 360
    },
    {
        "id": "w32_gita",
        "category": "Nepali Names I",
        "char": "ᤃᤡᤋᤠ",
        "latin": "Gita",
        "deva": "गीता",
        "wordLimbu": "ᤃᤡᤋᤠ",
        "wordLatin": "Gita",
        "englishWord": "Gita",
        "meaning": "Gita (गीता) • Nepali Name",
        "emoji": "👩",
        "freq": 380
    },
    {
        "id": "w32_maya",
        "category": "Nepali Names I",
        "char": "ᤔᤠᤕᤠ",
        "latin": "Maya",
        "deva": "माया",
        "wordLimbu": "ᤔᤠᤕᤠ",
        "wordLatin": "Maya",
        "englishWord": "Maya",
        "meaning": "Maya (माया) • Nepali Name",
        "emoji": "👩",
        "freq": 400
    },
    {
        "id": "w32_raju",
        "category": "Nepali Names I",
        "char": "ᤖᤠᤈᤢ",
        "latin": "Raju",
        "deva": "राजु",
        "wordLimbu": "ᤖᤠᤈᤢ",
        "wordLatin": "Raju",
        "englishWord": "Raju",
        "meaning": "Raju (राजु) • Nepali Name",
        "emoji": "👨",
        "freq": 420
    },
    {
        "id": "w32_rita",
        "category": "Nepali Names I",
        "char": "ᤖᤡᤋᤠ",
        "latin": "Rita",
        "deva": "रीता",
        "wordLimbu": "ᤖᤡᤋᤠ",
        "wordLatin": "Rita",
        "englishWord": "Rita",
        "meaning": "Rita (रीता) • Nepali Name",
        "emoji": "👩",
        "freq": 440
    },
    {
        "id": "w32_mina",
        "category": "Nepali Names I",
        "char": "ᤔᤡᤏᤠ",
        "latin": "Mina",
        "deva": "मीना",
        "wordLimbu": "ᤔᤡᤏᤠ",
        "wordLatin": "Mina",
        "englishWord": "Mina",
        "meaning": "Mina (मीना) • Nepali Name",
        "emoji": "👩",
        "freq": 460
    },
    {
        "id": "w33_ramesh",
        "category": "Nepali Names II",
        "char": "ᤖᤔᤣᤙ",
        "latin": "Ramesh",
        "deva": "रमेश",
        "wordLimbu": "ᤖᤔᤣᤙ",
        "wordLatin": "Ramesh",
        "englishWord": "Ramesh",
        "meaning": "Ramesh (रमेश) • Nepali Name",
        "emoji": "👨",
        "freq": 320
    },
    {
        "id": "w33_mahesh",
        "category": "Nepali Names II",
        "char": "ᤔᤜᤣᤙ",
        "latin": "Mahesh",
        "deva": "महेश",
        "wordLimbu": "ᤔᤜᤣᤙ",
        "wordLatin": "Mahesh",
        "englishWord": "Mahesh",
        "meaning": "Mahesh (महेश) • Nepali Name",
        "emoji": "👨",
        "freq": 340
    },
    {
        "id": "w33_suresh",
        "category": "Nepali Names II",
        "char": "ᤛᤢᤖᤣᤙ",
        "latin": "Suresh",
        "deva": "सुरेश",
        "wordLimbu": "ᤛᤢᤖᤣᤙ",
        "wordLatin": "Suresh",
        "englishWord": "Suresh",
        "meaning": "Suresh (सुरेश) • Nepali Name",
        "emoji": "👨",
        "freq": 360
    },
    {
        "id": "w33_ganesh",
        "category": "Nepali Names II",
        "char": "ᤃᤏᤣᤙ",
        "latin": "Ganesh",
        "deva": "गणेश",
        "wordLimbu": "ᤃᤏᤣᤙ",
        "wordLatin": "Ganesh",
        "englishWord": "Ganesh",
        "meaning": "Ganesh (गणेश) • Nepali Name",
        "emoji": "👨",
        "freq": 380
    },
    {
        "id": "w33_mohan",
        "category": "Nepali Names II",
        "char": "ᤔᤥᤜᤴ",
        "latin": "Mohan",
        "deva": "मोहन",
        "wordLimbu": "ᤔᤥᤜᤴ",
        "wordLatin": "Mohan",
        "englishWord": "Mohan",
        "meaning": "Mohan (मोहन) • Nepali Name",
        "emoji": "👨",
        "freq": 400
    },
    {
        "id": "w33_gopal",
        "category": "Nepali Names II",
        "char": "ᤃᤥᤐᤠᤸ",
        "latin": "Gopal",
        "deva": "गोपाल",
        "wordLimbu": "ᤃᤥᤐᤠᤸ",
        "wordLatin": "Gopal",
        "englishWord": "Gopal",
        "meaning": "Gopal (गोपाल) • Nepali Name",
        "emoji": "👨",
        "freq": 420
    },
    {
        "id": "w33_kailash",
        "category": "Nepali Names II",
        "char": "ᤁᤤᤗᤠᤙ",
        "latin": "Kailash",
        "deva": "कैलाश",
        "wordLimbu": "ᤁᤤᤗᤠᤙ",
        "wordLatin": "Kailash",
        "englishWord": "Kailash",
        "meaning": "Kailash (कैलाश) • Nepali Name",
        "emoji": "👨",
        "freq": 440
    },
    {
        "id": "w33_saroj",
        "category": "Nepali Names II",
        "char": "ᤛᤖᤥᤈ",
        "latin": "Saroj",
        "deva": "सरोज",
        "wordLimbu": "ᤛᤖᤥᤈ",
        "wordLatin": "Saroj",
        "englishWord": "Saroj",
        "meaning": "Saroj (सरोज) • Nepali Name",
        "emoji": "👨",
        "freq": 460
    },
    {
        "id": "w34_kiran",
        "category": "Nepali Names III",
        "char": "ᤁᤡᤖᤴ",
        "latin": "Kiran",
        "deva": "किरण",
        "wordLimbu": "ᤁᤡᤖᤴ",
        "wordLatin": "Kiran",
        "englishWord": "Kiran",
        "meaning": "Kiran (किरण) • Nepali Name",
        "emoji": "🧑",
        "freq": 320
    },
    {
        "id": "w34_suman",
        "category": "Nepali Names III",
        "char": "ᤛᤢᤔᤴ",
        "latin": "Suman",
        "deva": "सुमन",
        "wordLimbu": "ᤛᤢᤔᤴ",
        "wordLatin": "Suman",
        "englishWord": "Suman",
        "meaning": "Suman (सुमन) • Nepali Name",
        "emoji": "🧑",
        "freq": 340
    },
    {
        "id": "w34_nabin",
        "category": "Nepali Names III",
        "char": "ᤏᤒᤡᤴ",
        "latin": "Nabin",
        "deva": "नवीन",
        "wordLimbu": "ᤏᤒᤡᤴ",
        "wordLatin": "Nabin",
        "englishWord": "Nabin",
        "meaning": "Nabin (नवीन) • Nepali Name",
        "emoji": "👨",
        "freq": 360
    },
    {
        "id": "w34_kamal",
        "category": "Nepali Names III",
        "char": "ᤁᤔᤸ",
        "latin": "Kamal",
        "deva": "कमल",
        "wordLimbu": "ᤁᤔᤸ",
        "wordLatin": "Kamal",
        "englishWord": "Kamal",
        "meaning": "Kamal (कमल) • Nepali Name",
        "emoji": "👨",
        "freq": 380
    },
    {
        "id": "w34_bimal",
        "category": "Nepali Names III",
        "char": "ᤒᤡᤔᤸ",
        "latin": "Bimal",
        "deva": "बिमल",
        "wordLimbu": "ᤒᤡᤔᤸ",
        "wordLatin": "Bimal",
        "englishWord": "Bimal",
        "meaning": "Bimal (बिमल) • Nepali Name",
        "emoji": "👨",
        "freq": 400
    },
    {
        "id": "w34_dipak",
        "category": "Nepali Names III",
        "char": "ᤍᤡᤐᤰ",
        "latin": "Dipak",
        "deva": "दिपक",
        "wordLimbu": "ᤍᤡᤐᤰ",
        "wordLatin": "Dipak",
        "englishWord": "Dipak",
        "meaning": "Dipak (दिपक) • Nepali Name",
        "emoji": "👨",
        "freq": 420
    },
    {
        "id": "w34_sagar",
        "category": "Nepali Names III",
        "char": "ᤛᤠᤃᤷ",
        "latin": "Sagar",
        "deva": "सागर",
        "wordLimbu": "ᤛᤠᤃᤷ",
        "wordLatin": "Sagar",
        "englishWord": "Sagar",
        "meaning": "Sagar (सागर) • Nepali Name",
        "emoji": "👨",
        "freq": 440
    },
    {
        "id": "w34_rajan",
        "category": "Nepali Names III",
        "char": "ᤖᤠᤈᤴ",
        "latin": "Rajan",
        "deva": "राजन",
        "wordLimbu": "ᤖᤠᤈᤴ",
        "wordLatin": "Rajan",
        "englishWord": "Rajan",
        "meaning": "Rajan (राजन) • Nepali Name",
        "emoji": "👨",
        "freq": 460
    },
    {
        "id": "w36_anita",
        "category": "Nepali Names IV",
        "char": "ᤀᤏᤡᤋᤠ",
        "latin": "Anita",
        "deva": "अनिता",
        "wordLimbu": "ᤀᤏᤡᤋᤠ",
        "wordLatin": "Anita",
        "englishWord": "Anita",
        "meaning": "Anita (अनिता) • Nepali Name",
        "emoji": "👩",
        "freq": 320
    },
    {
        "id": "w36_sunita",
        "category": "Nepali Names IV",
        "char": "ᤛᤢᤏᤡᤋᤠ",
        "latin": "Sunita",
        "deva": "सुनिता",
        "wordLimbu": "ᤛᤢᤏᤡᤋᤠ",
        "wordLatin": "Sunita",
        "englishWord": "Sunita",
        "meaning": "Sunita (सुनिता) • Nepali Name",
        "emoji": "👩",
        "freq": 340
    },
    {
        "id": "w36_sarita",
        "category": "Nepali Names IV",
        "char": "ᤛᤖᤡᤋᤠ",
        "latin": "Sarita",
        "deva": "सरिता",
        "wordLimbu": "ᤛᤖᤡᤋᤠ",
        "wordLatin": "Sarita",
        "englishWord": "Sarita",
        "meaning": "Sarita (सरिता) • Nepali Name",
        "emoji": "👩",
        "freq": 360
    },
    {
        "id": "w36_kabita",
        "category": "Nepali Names IV",
        "char": "ᤁᤒᤡᤋᤠ",
        "latin": "Kabita",
        "deva": "कबिता",
        "wordLimbu": "ᤁᤒᤡᤋᤠ",
        "wordLatin": "Kabita",
        "englishWord": "Kabita",
        "meaning": "Kabita (कबिता) • Nepali Name",
        "emoji": "👩",
        "freq": 380
    },
    {
        "id": "w36_sabita",
        "category": "Nepali Names IV",
        "char": "ᤛᤒᤡᤋᤠ",
        "latin": "Sabita",
        "deva": "सबिता",
        "wordLimbu": "ᤛᤒᤡᤋᤠ",
        "wordLatin": "Sabita",
        "englishWord": "Sabita",
        "meaning": "Sabita (सबिता) • Nepali Name",
        "emoji": "👩",
        "freq": 400
    },
    {
        "id": "w36_bimala",
        "category": "Nepali Names IV",
        "char": "ᤒᤡᤔᤗᤠ",
        "latin": "Bimala",
        "deva": "बिमला",
        "wordLimbu": "ᤒᤡᤔᤗᤠ",
        "wordLatin": "Bimala",
        "englishWord": "Bimala",
        "meaning": "Bimala (बिमला) • Nepali Name",
        "emoji": "👩",
        "freq": 420
    },
    {
        "id": "w36_nisha",
        "category": "Nepali Names IV",
        "char": "ᤏᤡᤙᤠ",
        "latin": "Nisha",
        "deva": "निशा",
        "wordLimbu": "ᤏᤡᤙᤠ",
        "wordLatin": "Nisha",
        "englishWord": "Nisha",
        "meaning": "Nisha (निशा) • Nepali Name",
        "emoji": "👩",
        "freq": 440
    },
    {
        "id": "w36_puja",
        "category": "Nepali Names IV",
        "char": "ᤐᤢᤈᤠ",
        "latin": "Puja",
        "deva": "पुजा",
        "wordLimbu": "ᤐᤢᤈᤠ",
        "wordLatin": "Puja",
        "englishWord": "Puja",
        "meaning": "Puja (पुजा) • Nepali Name",
        "emoji": "👩",
        "freq": 460
    },
    {
        "id": "w37_aasha",
        "category": "Nepali Names V",
        "char": "ᤀᤠᤙᤠ",
        "latin": "Aasha",
        "deva": "आशा",
        "wordLimbu": "ᤀᤠᤙᤠ",
        "wordLatin": "Aasha",
        "englishWord": "Aasha",
        "meaning": "Aasha (आशा) • Nepali Name",
        "emoji": "👩",
        "freq": 320
    },
    {
        "id": "w37_deepa",
        "category": "Nepali Names V",
        "char": "ᤍᤡᤐᤠ",
        "latin": "Deepa",
        "deva": "दिपा",
        "wordLimbu": "ᤍᤡᤐᤠ",
        "wordLatin": "Deepa",
        "englishWord": "Deepa",
        "meaning": "Deepa (दिपा) • Nepali Name",
        "emoji": "👩",
        "freq": 340
    },
    {
        "id": "w37_rekha",
        "category": "Nepali Names V",
        "char": "ᤖᤣᤂᤠ",
        "latin": "Rekha",
        "deva": "रेखा",
        "wordLimbu": "ᤖᤣᤂᤠ",
        "wordLatin": "Rekha",
        "englishWord": "Rekha",
        "meaning": "Rekha (रेखा) • Nepali Name",
        "emoji": "👩",
        "freq": 360
    },
    {
        "id": "w37_manisha",
        "category": "Nepali Names V",
        "char": "ᤔᤏᤡᤙᤠ",
        "latin": "Manisha",
        "deva": "मनिषा",
        "wordLimbu": "ᤔᤏᤡᤙᤠ",
        "wordLatin": "Manisha",
        "englishWord": "Manisha",
        "meaning": "Manisha (मनिषा) • Nepali Name",
        "emoji": "👩",
        "freq": 380
    },
    {
        "id": "w37_sharmila",
        "category": "Nepali Names V",
        "char": "ᤙᤷᤔᤡᤗᤠ",
        "latin": "Sharmila",
        "deva": "शर्मिला",
        "wordLimbu": "ᤙᤷᤔᤡᤗᤠ",
        "wordLatin": "Sharmila",
        "englishWord": "Sharmila",
        "meaning": "Sharmila (शर्मिला) • Nepali Name",
        "emoji": "👩",
        "freq": 400
    },
    {
        "id": "w37_sujan",
        "category": "Nepali Names V",
        "char": "ᤛᤢᤈᤴ",
        "latin": "Sujan",
        "deva": "सुजन",
        "wordLimbu": "ᤛᤢᤈᤴ",
        "wordLatin": "Sujan",
        "englishWord": "Sujan",
        "meaning": "Sujan (सुजन) • Nepali Name",
        "emoji": "👨",
        "freq": 420
    },
    {
        "id": "w37_bikash",
        "category": "Nepali Names V",
        "char": "ᤒᤡᤁᤠᤙ",
        "latin": "Bikash",
        "deva": "बिकाश",
        "wordLimbu": "ᤒᤡᤁᤠᤙ",
        "wordLatin": "Bikash",
        "englishWord": "Bikash",
        "meaning": "Bikash (बिकाश) • Nepali Name",
        "emoji": "👨",
        "freq": 440
    },
    {
        "id": "w37_manish",
        "category": "Nepali Names V",
        "char": "ᤔᤏᤡᤙ",
        "latin": "Manish",
        "deva": "मनिष",
        "wordLimbu": "ᤔᤏᤡᤙ",
        "wordLatin": "Manish",
        "englishWord": "Manish",
        "meaning": "Manish (मनिष) • Nepali Name",
        "emoji": "👨",
        "freq": 460
    },
    {
        "id": "w38_prakash",
        "category": "Nepali Names VI",
        "char": "ᤐᤪᤁᤠᤙ",
        "latin": "Prakash",
        "deva": "प्रकाश",
        "wordLimbu": "ᤐᤪᤁᤠᤙ",
        "wordLatin": "Prakash",
        "englishWord": "Prakash",
        "meaning": "Prakash (प्रकाश) • Nepali Name",
        "emoji": "👨",
        "freq": 320
    },
    {
        "id": "w38_prem",
        "category": "Nepali Names VI",
        "char": "ᤐᤪᤣᤶ",
        "latin": "Prem",
        "deva": "प्रेम",
        "wordLimbu": "ᤐᤪᤣᤶ",
        "wordLatin": "Prem",
        "englishWord": "Prem",
        "meaning": "Prem (प्रेम) • Nepali Name",
        "emoji": "👨",
        "freq": 340
    },
    {
        "id": "w38_prativa",
        "category": "Nepali Names VI",
        "char": "ᤐᤪᤋᤡᤓᤠ",
        "latin": "Prativa",
        "deva": "प्रतिभा",
        "wordLimbu": "ᤐᤪᤋᤡᤓᤠ",
        "wordLatin": "Prativa",
        "englishWord": "Prativa",
        "meaning": "Prativa (प्रतिभा) • Nepali Name",
        "emoji": "👩",
        "freq": 360
    },
    {
        "id": "w38_khem",
        "category": "Nepali Names VI",
        "char": "ᤂᤣᤶ",
        "latin": "Khem",
        "deva": "खेम",
        "wordLimbu": "ᤂᤣᤶ",
        "wordLatin": "Khem",
        "englishWord": "Khem",
        "meaning": "Khem (खेम) • Nepali Name",
        "emoji": "👨",
        "freq": 380
    },
    {
        "id": "w38_bhim",
        "category": "Nepali Names VI",
        "char": "ᤓᤡᤶ",
        "latin": "Bhim",
        "deva": "भीम",
        "wordLimbu": "ᤓᤡᤶ",
        "wordLatin": "Bhim",
        "englishWord": "Bhim",
        "meaning": "Bhim (भीम) • Nepali Name",
        "emoji": "👨",
        "freq": 400
    },
    {
        "id": "w38_dhan",
        "category": "Nepali Names VI",
        "char": "ᤎᤴ",
        "latin": "Dhan",
        "deva": "धन",
        "wordLimbu": "ᤎᤴ",
        "wordLatin": "Dhan",
        "englishWord": "Dhan",
        "meaning": "Dhan (धन) • Nepali Name",
        "emoji": "👨",
        "freq": 420
    },
    {
        "id": "w38_srijana",
        "category": "Nepali Names VI",
        "char": "ᤛᤡᤷᤈᤏᤠ",
        "latin": "Srijana",
        "deva": "सिर्जना",
        "wordLimbu": "ᤛᤡᤷᤈᤏᤠ",
        "wordLatin": "Srijana",
        "englishWord": "Srijana",
        "meaning": "Srijana (सिर्जना) • Nepali Name",
        "emoji": "👩",
        "freq": 440
    },
    {
        "id": "w38_tika",
        "category": "Nepali Names VI",
        "char": "ᤋᤡᤁᤠ",
        "latin": "Tika",
        "deva": "टीका",
        "wordLimbu": "ᤋᤡᤁᤠ",
        "wordLatin": "Tika",
        "englishWord": "Tika",
        "meaning": "Tika (टीका) • Nepali Name",
        "emoji": "🧑",
        "freq": 460
    }
];

let CONSONANT_CHUK_COMBOS = buildConsonantChukCombos(SIRIJONGA_25, CHUK_7_LETTERS);
let EKTUM_KUSEK_6 = buildEktumKusek6(SIRIJONGA_25);
let CONSONANT_EKTUM_COMBOS = buildConsonantEktumCombos(SIRIJONGA_25);
let ALL_TRACEABLE_ITEMS = [...SIRIJONGA_25, ...KUBUNG_VOWELS_9, ...SAKNAM_8_LETTERS, ...CONSONANT_MATRA_COMBOS, ...CONSONANT_CHUK_COMBOS, ...EKTUM_KUSEK_6, ...CONSONANT_EKTUM_COMBOS, ...CHUK_7_LETTERS, ...KHANIN_NUMBERS, ...EXTRA_NUMBERS, ...NEPALI_READING_PRACTICE_WORDS, ...NEPALI_FULL_WORDS, ...VOCAB_TRACE_ITEMS];
let ALL_25_CONSONANT_IDS = SIRIJONGA_25.map(c => c.id);

let NAUKHARI_FORMS = [
    {
        "name": "Inherent",
        "limbuMatra": "",
        "devaMatra": "",
        "latinSuffix": "a",
        "toneOffset": 0
    },
    {
        "name": "Amma",
        "limbuMatra": "ᤠ",
        "devaMatra": "ा",
        "latinSuffix": "aa",
        "toneOffset": 40
    },
    {
        "name": "Iksu",
        "limbuMatra": "ᤡ",
        "devaMatra": "ि",
        "latinSuffix": "i",
        "toneOffset": 80
    },
    {
        "name": "Uksu",
        "limbuMatra": "ᤢ",
        "devaMatra": "ु",
        "latinSuffix": "u",
        "toneOffset": 120
    },
    {
        "name": "Ettu",
        "limbuMatra": "ᤣ",
        "devaMatra": "े",
        "latinSuffix": "e",
        "toneOffset": 160
    },
    {
        "name": "Ainu",
        "limbuMatra": "ᤤ",
        "devaMatra": "ै",
        "latinSuffix": "ai",
        "toneOffset": 200
    },
    {
        "name": "Tumo",
        "limbuMatra": "ᤥ",
        "devaMatra": "ो",
        "latinSuffix": "o",
        "toneOffset": 240
    },
    {
        "name": "Tumbo",
        "limbuMatra": "ᤦ",
        "devaMatra": "ौ",
        "latinSuffix": "au",
        "toneOffset": 280
    },
    {
        "name": "Pechwa",
        "limbuMatra": "ᤧ",
        "devaMatra": "े़",
        "latinSuffix": "ae",
        "toneOffset": 320
    }
];

let SAKNAM_MATRAS = [
    {
        "name": "Amma (आम्मा)",
        "nepali": "ा - आकार",
        "demo": "ᤁᤠ",
        "latin": "Kaa",
        "deva": "का"
    },
    {
        "name": "Iksu (इक्सु)",
        "nepali": "ि - इकार",
        "demo": "ᤁᤡ",
        "latin": "Ki",
        "deva": "कि"
    },
    {
        "name": "Uksu (उक्सु)",
        "nepali": "ु - उकार",
        "demo": "ᤁᤢ",
        "latin": "Ku",
        "deva": "कु"
    },
    {
        "name": "Ettu (एत्तु)",
        "nepali": "े - एकार",
        "demo": "ᤁᤣ",
        "latin": "Ke",
        "deva": "के"
    },
    {
        "name": "Ainu (ऐनु)",
        "nepali": "ै - ऐकार",
        "demo": "ᤁᤤ",
        "latin": "Kai",
        "deva": "कै"
    },
    {
        "name": "Tumo (तुमो)",
        "nepali": "ो - ओकार",
        "demo": "ᤁᤥ",
        "latin": "Ko",
        "deva": "को"
    },
    {
        "name": "Tumbo (तुम्बो)",
        "nepali": "ौ - औकार",
        "demo": "ᤁᤦ",
        "latin": "Kau",
        "deva": "कौ"
    },
    {
        "name": "Pechwa (पेच्व)",
        "nepali": "े़ - ए़कार",
        "demo": "ᤁᤧ",
        "latin": "Kae",
        "deva": "के़"
    }
];

let CHUK_FINALS = [
    {
        "demo": "ᤁᤰ",
        "sound": "-क् (-k)"
    },
    {
        "demo": "ᤁᤱ",
        "sound": "-ङ् (-ng)"
    },
    {
        "demo": "ᤁᤳ",
        "sound": "-त् (-t)"
    },
    {
        "demo": "ᤁᤴ",
        "sound": "-न् (-n)"
    },
    {
        "demo": "ᤁᤵ",
        "sound": "-प् (-p)"
    },
    {
        "demo": "ᤁᤶ",
        "sound": "-म् (-m)"
    },
    {
        "demo": "ᤁᤷ",
        "sound": "-र् (-r)"
    },
    {
        "demo": "ᤁᤸ",
        "sound": "-ल् (-l)"
    }
];

let EKTUM_CONJUNCTS = [
    {
        "name": "Ektum-ya (ᤩ)",
        "demo": "ᤁᤩᤠ",
        "meaning": "Subjoined -ya cluster (e.g., Kya / Chya)"
    },
    {
        "name": "Ektum-ra (ᤪ)",
        "demo": "ᤁᤪᤠ",
        "meaning": "Subjoined -ra cluster (e.g., Kra / Pra)"
    },
    {
        "name": "Ektum-wa (ᤫ)",
        "demo": "ᤁᤫᤠ",
        "meaning": "Subjoined -wa cluster (e.g., Kwa / Chwa)"
    }
];

let KUSEK_MARKS = [
    {
        "name": "Muphreng (᤹)",
        "demo": "ᤁ᤹",
        "meaning": "Glottal stop / abrupt check sound"
    },
    {
        "name": "Kemphreng (᤺)",
        "demo": "ᤁᤠ᤺",
        "meaning": "Vowel lengthening / sustained tone"
    },
    {
        "name": "Sa-i (᤻)",
        "demo": "ᤁ᤻",
        "meaning": "Halanta / pure consonant killer mark"
    }
];

let CHUK_LEVEL_13_1_ITEMS = [
    {
        "id": "chuk_k",
        "badge": "✨ Chuk-sak 1/8 • Final -k (-क्)",
        "instruction": "Identify the Subjoined Final -k attached to Ka: ᤁᤰ",
        "targetDeva": "-क् (-k)",
        "targetLatin": "Ka + Final -k (ᤁᤰ)",
        "ruleTitle": "Chuk-sak Ka (ᤰ) • Final -k",
        "ruleDesc": "Attaches to consonant as terminal -k (e.g., 'Yak' ᤕᤰ in Yakthung). Sirijonga font key: Z = ट / ᤰ.",
        "answer": "ᤁᤰ",
        "options": [
            {
                "limbu": "ᤁᤰ",
                "label": "ᤁᤰ (-क् / -k)"
            },
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (-ङ् / -ng)"
            },
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (-त् / -t)"
            },
            {
                "limbu": "ᤁᤵ",
                "label": "ᤁᤵ (-प् / -p)"
            }
        ]
    },
    {
        "id": "chuk_ng",
        "badge": "✨ Chuk-sak 2/8 • Final -ng (-ङ्)",
        "instruction": "Identify the Subjoined Final -ng attached to Ka: ᤁᤱ",
        "targetDeva": "-ङ् (-ng)",
        "targetLatin": "Ka + Final -ng (ᤁᤱ)",
        "ruleTitle": "Chuk-sak Nga (ᤱ) • Final -ng",
        "ruleDesc": "Attaches above consonant as terminal -ng nasal dot (e.g., 'Thung' ᤌᤢᤱ in Yakthung). Sirijonga font key: उ° = ० / ᤱ.",
        "answer": "ᤁᤱ",
        "options": [
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (-ङ् / -ng)"
            },
            {
                "limbu": "ᤁᤶ",
                "label": "ᤁᤶ (-म् / -m)"
            },
            {
                "limbu": "ᤁᤰ",
                "label": "ᤁᤰ (-क् / -k)"
            },
            {
                "limbu": "ᤁᤸ",
                "label": "ᤁᤸ (-ल् / -l)"
            }
        ]
    },
    {
        "id": "chuk_t",
        "badge": "✨ Chuk-sak 3/8 • Final -t (-त्)",
        "instruction": "Identify the Subjoined Final -t attached to Ka: ᤁᤳ",
        "targetDeva": "-त् (-t)",
        "targetLatin": "Ka + Final -t (ᤁᤳ)",
        "ruleTitle": "Chuk-sak Ta (ᤳ) • Final -t",
        "ruleDesc": "Attaches below consonant as bottom curve terminal -t (e.g., 'Net' ᤏᤣᤳ = Two). Sirijonga font key: ३ = ⌒ / ᤳ.",
        "answer": "ᤁᤳ",
        "options": [
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (-त् / -t)"
            },
            {
                "limbu": "ᤁᤰ",
                "label": "ᤁᤰ (-क् / -k)"
            },
            {
                "limbu": "ᤁᤵ",
                "label": "ᤁᤵ (-प् / -p)"
            },
            {
                "limbu": "ᤁᤷ",
                "label": "ᤁᤷ (-र् / -r)"
            }
        ]
    },
    {
        "id": "chuk_n",
        "badge": "✨ Chuk-sak 4/8 • Final -n (-न्)",
        "instruction": "Identify the Subjoined Final -n attached to Ka: ᤁᤴ",
        "targetDeva": "-न् (-n)",
        "targetLatin": "Ka + Final -n (ᤁᤴ)",
        "ruleTitle": "Chuk-sak Na (ᤴ) • Final -n",
        "ruleDesc": "Attaches above/behind consonant as terminal -n (e.g., 'Pan' ᤐᤠᤴ = Language/Word in Yakthung Pan). Sirijonga font key: न = ᤴ.",
        "answer": "ᤁᤴ",
        "options": [
            {
                "limbu": "ᤁᤴ",
                "label": "ᤁᤴ (-न् / -n)"
            },
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (-त् / -t)"
            },
            {
                "limbu": "ᤁᤰ",
                "label": "ᤁᤰ (-क् / -k)"
            },
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (-ङ् / -ng)"
            }
        ]
    },
    {
        "id": "chuk_p",
        "badge": "✨ Chuk-sak 5/8 • Final -p (-प्)",
        "instruction": "Identify the Subjoined Final -p attached to Ka: ᤁᤵ",
        "targetDeva": "-प् (-p)",
        "targetLatin": "Ka + Final -p (ᤁᤵ)",
        "ruleTitle": "Chuk-sak Pa (ᤵ) • Final -p",
        "ruleDesc": "Attaches under the letter as terminal -p (e.g., 'Thip' ᤌᤡᤵ = Zero). Sirijonga font key: w = ч / ᤵ.",
        "answer": "ᤁᤵ",
        "options": [
            {
                "limbu": "ᤁᤵ",
                "label": "ᤁᤵ (-प् / -p)"
            },
            {
                "limbu": "ᤁᤶ",
                "label": "ᤁᤶ (-म् / -m)"
            },
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (-ङ् / -ng)"
            },
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (-त् / -t)"
            }
        ]
    },
    {
        "id": "chuk_m",
        "badge": "✨ Chuk-sak 6/8 • Final -m (-म्)",
        "instruction": "Identify the Subjoined Final -m attached to Ka: ᤁᤶ",
        "targetDeva": "-म् (-m)",
        "targetLatin": "Ka + Final -m (ᤁᤶ)",
        "ruleTitle": "Chuk-sak Ma (ᤶ) • Final -m",
        "ruleDesc": "Attaches under the letter as terminal -m (e.g., 'Kam' ᤁᤠᤶ = Friend). Sirijonga font key: य = ५ / ᤶ.",
        "answer": "ᤁᤶ",
        "options": [
            {
                "limbu": "ᤁᤶ",
                "label": "ᤁᤶ (-म् / -m)"
            },
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (-ङ् / -ng)"
            },
            {
                "limbu": "ᤁᤵ",
                "label": "ᤁᤵ (-प् / -p)"
            },
            {
                "limbu": "ᤁᤰ",
                "label": "ᤁᤰ (-क् / -k)"
            }
        ]
    },
    {
        "id": "chuk_r",
        "badge": "✨ Chuk-sak 7/8 • Final -r (-र्)",
        "instruction": "Identify the Subjoined Final -r attached to Ka: ᤁᤷ",
        "targetDeva": "-र् (-r)",
        "targetLatin": "Ka + Final -r (ᤁᤷ)",
        "ruleTitle": "Chuk-sak Ra (ᤷ) • Final -r",
        "ruleDesc": "Attaches under the stem as terminal -r in authentic Phedape pronunciation. Sirijonga font key: र = , / ᤷ.",
        "answer": "ᤁᤷ",
        "options": [
            {
                "limbu": "ᤁᤷ",
                "label": "ᤁᤷ (-र् / -r)"
            },
            {
                "limbu": "ᤁᤸ",
                "label": "ᤁᤸ (-ल् / -l)"
            },
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (-त् / -t)"
            },
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (-ङ् / -ng)"
            }
        ]
    },
    {
        "id": "chuk_l",
        "badge": "✨ Chuk-sak 8/8 • Final -l (-ल्)",
        "instruction": "Identify the Subjoined Final -l attached to Ka: ᤁᤸ",
        "targetDeva": "-ल् (-l)",
        "targetLatin": "Ka + Final -l (ᤁᤸ)",
        "ruleTitle": "Chuk-sak La (ᤸ) • Final -l",
        "ruleDesc": "Attaches to the bottom-right as terminal liquid consonant -l. Sirijonga font key: य = u / ᤸ.",
        "answer": "ᤁᤸ",
        "options": [
            {
                "limbu": "ᤁᤸ",
                "label": "ᤁᤸ (-ल् / -l)"
            },
            {
                "limbu": "ᤁᤷ",
                "label": "ᤁᤷ (-र् / -r)"
            },
            {
                "limbu": "ᤁᤰ",
                "label": "ᤁᤰ (-क् / -k)"
            },
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (-त् / -t)"
            }
        ]
    }
];

let MARKS_LEVEL_13_2_ITEMS = [
    {
        "id": "ektum_ya",
        "badge": "💫 Ektum-sak 1/6 • Conjunct -ya (एक्टुम-या)",
        "instruction": "Identify Subjoined -ya cluster: Ektum-ya (ᤩ)",
        "targetDeva": "क्या (Kya / Chya)",
        "targetLatin": "Ka + Ektum-ya (ᤩ) + Amma",
        "ruleTitle": "Ektum-ya (ᤩ) • Subjoined -ya Cluster",
        "ruleDesc": "Subjoined -ya cluster (e.g., Kya / Chya). Used in 'Chyabrung' (ᤆᤩᤠᤒᤪᤢᤱ).",
        "answer": "ᤁᤩᤠ",
        "options": [
            {
                "limbu": "ᤁᤩᤠ",
                "label": "ᤁᤩᤠ (Ektum-ya ᤩ)"
            },
            {
                "limbu": "ᤁᤪᤠ",
                "label": "ᤁᤪᤠ (Ektum-ra ᤪ)"
            },
            {
                "limbu": "ᤁᤫᤠ",
                "label": "ᤁᤫᤠ (Ektum-wa ᤫ)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "ᤁᤠ (Plain Amma)"
            }
        ]
    },
    {
        "id": "ektum_ra",
        "badge": "💫 Ektum-sak 2/6 • Conjunct -ra (एक्टुम-रा)",
        "instruction": "Identify Subjoined -ra cluster: Ektum-ra (ᤪ)",
        "targetDeva": "क्रा (Kra / Pra)",
        "targetLatin": "Ka + Ektum-ra (ᤪ) + Amma",
        "ruleTitle": "Ektum-ra (ᤪ) • Subjoined -ra Cluster",
        "ruleDesc": "Subjoined -ra cluster (e.g., Kra / Pra). Used in 'Chyabrung' (ᤆᤩᤠᤒᤪᤢᤱ).",
        "answer": "ᤁᤪᤠ",
        "options": [
            {
                "limbu": "ᤁᤪᤠ",
                "label": "ᤁᤪᤠ (Ektum-ra ᤪ)"
            },
            {
                "limbu": "ᤁᤩᤠ",
                "label": "ᤁᤩᤠ (Ektum-ya ᤩ)"
            },
            {
                "limbu": "ᤁᤫᤠ",
                "label": "ᤁᤫᤠ (Ektum-wa ᤫ)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "ᤁᤠ (Plain Amma)"
            }
        ]
    },
    {
        "id": "ektum_wa",
        "badge": "💫 Ektum-sak 3/6 • Conjunct -wa (एक्टुम-वा)",
        "instruction": "Identify Subjoined -wa cluster: Ektum-wa (ᤫ)",
        "targetDeva": "क्वा (Kwa / Chwa)",
        "targetLatin": "Ka + Ektum-wa (ᤫ) + Amma",
        "ruleTitle": "Ektum-wa (ᤫ) • Subjoined -wa Cluster",
        "ruleDesc": "Subjoined -wa cluster (e.g., Kwa / Chwa). Forms labialized consonant blends.",
        "answer": "ᤁᤫᤠ",
        "options": [
            {
                "limbu": "ᤁᤫᤠ",
                "label": "ᤁᤫᤠ (Ektum-wa ᤫ)"
            },
            {
                "limbu": "ᤁᤪᤠ",
                "label": "ᤁᤪᤠ (Ektum-ra ᤪ)"
            },
            {
                "limbu": "ᤁᤩᤠ",
                "label": "ᤁᤩᤠ (Ektum-ya ᤩ)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "ᤁᤠ (Plain Amma)"
            }
        ]
    },
    {
        "id": "mark_muphreng",
        "badge": "💫 Kusek-sak 4/6 • Muphreng Glottal Stop (मुफ्रेङ्)",
        "instruction": "Identify Glottal Stop Sound Mark: Muphreng (᤹)",
        "targetDeva": "कः (Kaʼ - Glottal Stop)",
        "targetLatin": "Ka + Muphreng (᤹)",
        "ruleTitle": "Muphreng (᤹) • Glottal Stop",
        "ruleDesc": "Glottal stop / abrupt check sound. Characteristic abrupt syllable cutoff in Limbu.",
        "answer": "ᤁ᤹",
        "options": [
            {
                "limbu": "ᤁ᤹",
                "label": "ᤁ᤹ (Muphreng ᤹)"
            },
            {
                "limbu": "ᤁᤠ᤺",
                "label": "ᤁᤠ᤺ (Kemphreng ᤺)"
            },
            {
                "limbu": "ᤁ᤻",
                "label": "ᤁ᤻ (Sa-i ᤻)"
            },
            {
                "limbu": "ᤁᤱ",
                "label": "ᤁᤱ (Chuk-ng ᤱ)"
            }
        ]
    },
    {
        "id": "mark_kemphreng",
        "badge": "💫 Kusek-sak 5/6 • Kemphreng Sustained Tone (केम्फ्रेङ्)",
        "instruction": "Identify Vowel Lengthening Mark: Kemphreng (᤺)",
        "targetDeva": "काː (Kaa: - Sustained Tone)",
        "targetLatin": "Ka + Amma + Kemphreng (᤺)",
        "ruleTitle": "Kemphreng (᤺) • Vowel Lengthening",
        "ruleDesc": "Vowel lengthening / sustained tone mark in spoken Yakthung Pan phonology.",
        "answer": "ᤁᤠ᤺",
        "options": [
            {
                "limbu": "ᤁᤠ᤺",
                "label": "ᤁᤠ᤺ (Kemphreng ᤺)"
            },
            {
                "limbu": "ᤁ᤹",
                "label": "ᤁ᤹ (Muphreng ᤹)"
            },
            {
                "limbu": "ᤁ᤻",
                "label": "ᤁ᤻ (Sa-i ᤻)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "ᤁᤠ (Amma ᤠ)"
            }
        ]
    },
    {
        "id": "mark_sai",
        "badge": "💫 Kusek-sak 6/6 • Sa-i Halanta Mark (स-इ)",
        "instruction": "Identify Halanta Pure Consonant Mark: Sa-i (᤻)",
        "targetDeva": "क् (K - Halanta)",
        "targetLatin": "Ka + Sa-i (᤻)",
        "ruleTitle": "Sa-i (᤻) • Pure Consonant Killer",
        "ruleDesc": "Halanta / pure consonant killer mark that eliminates the default inherent 'a' vowel.",
        "answer": "ᤁ᤻",
        "options": [
            {
                "limbu": "ᤁ᤻",
                "label": "ᤁ᤻ (Sa-i ᤻ Halanta)"
            },
            {
                "limbu": "ᤁ᤹",
                "label": "ᤁ᤹ (Muphreng ᤹)"
            },
            {
                "limbu": "ᤁᤠ᤺",
                "label": "ᤁᤠ᤺ (Kemphreng ᤺)"
            },
            {
                "limbu": "ᤁᤳ",
                "label": "ᤁᤳ (Chuk-t ᤳ)"
            }
        ]
    }
];

let EXTRA_LEVEL_13_1_ITEMS = CHUK_LEVEL_13_1_ITEMS;

let SAKNAM_LEVEL_14_ITEMS = [
    {
        "badge": "🔤 Saknam-sak • Amma (आकार)",
        "instruction": "Combine Ka + Amma Matra (आम्मा)",
        "targetDeva": "का (Kaa)",
        "targetLatin": "Ka + Amma (ᤠ)",
        "ruleTitle": "Ka (ᤁ) + Amma (ᤠ) = ᤁᤠ",
        "ruleDesc": "Amma attaches to the right of any consonant to produce the long \"aa\" sound.",
        "answer": "ᤁᤠ",
        "options": [
            {
                "limbu": "ᤁᤠ",
                "label": "Kaa (Amma ᤠ)"
            },
            {
                "limbu": "ᤁᤡ",
                "label": "Ki (Iksu ᤡ)"
            },
            {
                "limbu": "ᤁᤢ",
                "label": "Ku (Uksu ᤢ)"
            },
            {
                "limbu": "ᤁᤣ",
                "label": "Ke (Ettu ᤣ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Iksu (इकार)",
        "instruction": "Combine Pa + Iksu Matra (इक्सु)",
        "targetDeva": "पि (Pi)",
        "targetLatin": "Pa + Iksu (ᤡ)",
        "ruleTitle": "Pa (ᤐ) + Iksu (ᤡ) = ᤐᤡ",
        "ruleDesc": "Iksu sits above the letter to produce the crisp \"i\" vowel.",
        "answer": "ᤐᤡ",
        "options": [
            {
                "limbu": "ᤐᤠ",
                "label": "Paa (Amma)"
            },
            {
                "limbu": "ᤐᤡ",
                "label": "Pi (Iksu ᤡ)"
            },
            {
                "limbu": "ᤐᤥ",
                "label": "Po (Tumo ᤥ)"
            },
            {
                "limbu": "ᤐᤧ",
                "label": "Pae (Pechwa ᤧ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Uksu (उकार)",
        "instruction": "Combine Ma + Uksu Matra (उक्सु)",
        "targetDeva": "मु (Mu)",
        "targetLatin": "Ma + Uksu (ᤢ)",
        "ruleTitle": "Ma (ᤔ) + Uksu (ᤢ) = ᤔᤢ",
        "ruleDesc": "Uksu loops underneath the stem to produce the \"u\" vowel sound.",
        "answer": "ᤔᤢ",
        "options": [
            {
                "limbu": "ᤔᤣ",
                "label": "Me (Ettu ᤣ)"
            },
            {
                "limbu": "ᤔᤤ",
                "label": "Mai (Ainu ᤤ)"
            },
            {
                "limbu": "ᤔᤢ",
                "label": "Mu (Uksu ᤢ)"
            },
            {
                "limbu": "ᤔᤦ",
                "label": "Mau (Tumbo ᤦ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Ettu (एकार)",
        "instruction": "Combine Sa + Ettu Matra (एत्तु)",
        "targetDeva": "से (Se)",
        "targetLatin": "Sa + Ettu (ᤣ)",
        "ruleTitle": "Sa (ᤛ) + Ettu (ᤣ) = ᤛᤣ",
        "ruleDesc": "First syllable of the sacred Phedape greeting \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ).",
        "answer": "ᤛᤣ",
        "options": [
            {
                "limbu": "ᤛᤣ",
                "label": "Se (Ettu ᤣ)"
            },
            {
                "limbu": "ᤛᤤ",
                "label": "Sai (Ainu ᤤ)"
            },
            {
                "limbu": "ᤛᤥ",
                "label": "So (Tumo ᤥ)"
            },
            {
                "limbu": "ᤛᤠ",
                "label": "Saa (Amma ᤠ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Ainu (ऐकार)",
        "instruction": "Combine Ta + Ainu Matra (ऐनु)",
        "targetDeva": "तै (Tai)",
        "targetLatin": "Ta + Ainu (ᤤ)",
        "ruleTitle": "Ta (ᤋ) + Ainu (ᤤ) = ᤋᤤ",
        "ruleDesc": "Ainu adds the double-stroke diphthong mark for the \"ai\" sound.",
        "answer": "ᤋᤤ",
        "options": [
            {
                "limbu": "ᤋᤤ",
                "label": "Tai (Ainu ᤤ)"
            },
            {
                "limbu": "ᤋᤣ",
                "label": "Te (Ettu ᤣ)"
            },
            {
                "limbu": "ᤋᤦ",
                "label": "Tau (Tumbo ᤦ)"
            },
            {
                "limbu": "ᤋᤡ",
                "label": "Ti (Iksu ᤡ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Tumo (ओकार)",
        "instruction": "Combine Ra + Tumo Matra (तुमो)",
        "targetDeva": "रो (Ro)",
        "targetLatin": "Ra + Tumo (ᤥ)",
        "ruleTitle": "Ra (ᤖ) + Tumo (ᤥ) = ᤖᤥ",
        "ruleDesc": "Final syllable of \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ) creating the rich \"o\" vowel.",
        "answer": "ᤖᤥ",
        "options": [
            {
                "limbu": "ᤖᤢ",
                "label": "Ru (Uksu ᤢ)"
            },
            {
                "limbu": "ᤖᤦ",
                "label": "Rau (Tumbo ᤦ)"
            },
            {
                "limbu": "ᤖᤥ",
                "label": "Ro (Tumo ᤥ)"
            },
            {
                "limbu": "ᤖᤧ",
                "label": "Rae (Pechwa ᤧ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Tumbo (औकार)",
        "instruction": "Combine La + Tumbo Matra (तुम्बो)",
        "targetDeva": "लौ (Lau)",
        "targetLatin": "La + Tumbo (ᤦ)",
        "ruleTitle": "La (ᤗ) + Tumbo (ᤦ) = ᤗᤦ",
        "ruleDesc": "Tumbo creates the rounded diphthong \"au\" sound.",
        "answer": "ᤗᤦ",
        "options": [
            {
                "limbu": "ᤗᤥ",
                "label": "Lo (Tumo ᤥ)"
            },
            {
                "limbu": "ᤗᤦ",
                "label": "Lau (Tumbo ᤦ)"
            },
            {
                "limbu": "ᤗᤠ",
                "label": "Laa (Amma ᤠ)"
            },
            {
                "limbu": "ᤗᤢ",
                "label": "Lu (Uksu ᤢ)"
            }
        ]
    },
    {
        "badge": "🔤 Saknam-sak • Pechwa (ए़कार)",
        "instruction": "Combine Na + Pechwa Matra (पेच्व)",
        "targetDeva": "ने़ (Nae)",
        "targetLatin": "Na + Pechwa (ᤧ)",
        "ruleTitle": "Na (ᤏ) + Pechwa (ᤧ) = ᤏᤧ",
        "ruleDesc": "Authentic Limbu open vowel \"ae\" mark distinctive to Yakthung Pan.",
        "answer": "ᤏᤧ",
        "options": [
            {
                "limbu": "ᤏᤣ",
                "label": "Ne (Ettu ᤣ)"
            },
            {
                "limbu": "ᤏᤧ",
                "label": "Nae (Pechwa ᤧ)"
            },
            {
                "limbu": "ᤏᤠ",
                "label": "Naa (Amma ᤠ)"
            },
            {
                "limbu": "ᤏᤡ",
                "label": "Ni (Iksu ᤡ)"
            }
        ]
    }
];

let CHUK_LEVEL_15_ITEMS = [
    {
        "fullLetter": "ᤁ",
        "halfLetter": "ᤰ",
        "devaHalf": "क्",
        "fullDeva": "क",
        "latinName": "Chuk-k",
        "fontKey": "Z = ट",
        "badge": "✨ ᤁ = ᤰ • चुक् (क्) आधा अक्षर",
        "instruction": "Half-Letter क् (Chuk-k): ᤁ (Ka) ➔ ᤰ (क्)",
        "targetDeva": "यक् (Yak)",
        "targetLatin": "Ya (ᤕ) + Chuk-k (ᤰ)",
        "ruleTitle": "ᤁ (Ka) ➔ ᤰ (क्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤁ becomes half letter ᤰ (चुक्-साक्). Example: ᤕ (Ya) + ᤰ (-k) = ᤕᤰ (Yak in Yakthung). Book font key: Z = ट.",
        "answer": "ᤕᤰ",
        "options": [
            {
                "limbu": "ᤕᤰ",
                "label": "Yak (ᤰ = क्)"
            },
            {
                "limbu": "ᤕᤱ",
                "label": "Yang (ᤱ = ङ्)"
            },
            {
                "limbu": "ᤕᤶ",
                "label": "Yam (ᤶ = म्)"
            },
            {
                "limbu": "ᤕᤳ",
                "label": "Yat (ᤳ = त्)"
            }
        ]
    },
    {
        "fullLetter": "ᤅ",
        "halfLetter": "ᤱ",
        "devaHalf": "ङ्",
        "fullDeva": "ङ",
        "latinName": "Chuk-ng",
        "fontKey": "उ° = ०",
        "badge": "✨ ᤅ = ᤱ • चुक् (ङ्) आधा अक्षर",
        "instruction": "Half-Letter ङ् (Chuk-ng): ᤅ (Nga) ➔ ᤱ (ङ्)",
        "targetDeva": "थुङ् (Thung)",
        "targetLatin": "Thu (ᤌᤢ) + Chuk-ng (ᤱ)",
        "ruleTitle": "ᤅ (Nga) ➔ ᤱ (ङ्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤅ becomes half letter ᤱ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤱ (-ng) = ᤌᤢᤱ (Thung). Book font key: उ° = ०.",
        "answer": "ᤌᤢᤱ",
        "options": [
            {
                "limbu": "ᤌᤢᤵ",
                "label": "Thup (ᤵ = प्)"
            },
            {
                "limbu": "ᤌᤢᤱ",
                "label": "Thung (ᤱ = ङ्)"
            },
            {
                "limbu": "ᤌᤢᤷ",
                "label": "Thur (ᤷ = र्)"
            },
            {
                "limbu": "ᤌᤢᤸ",
                "label": "Thul (ᤸ = ल्)"
            }
        ]
    },
    {
        "fullLetter": "ᤋ",
        "halfLetter": "ᤳ",
        "devaHalf": "त्",
        "fullDeva": "त",
        "latinName": "Chuk-t",
        "fontKey": "३ = ⌒",
        "badge": "✨ ᤋ = ᤳ • चुक् (त्) आधा अक्षर",
        "instruction": "Half-Letter त् (Chuk-t): ᤋ (Ta) ➔ ᤳ (त्)",
        "targetDeva": "नेत् (Net - Two / ᥈)",
        "targetLatin": "Ne (ᤏᤣ) + Chuk-t (ᤳ)",
        "ruleTitle": "ᤋ (Ta) ➔ ᤳ (त्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤋ becomes half letter ᤳ (चुक्-साक्). Example: ᤏᤣ (Ne) + ᤳ (-t) = ᤏᤣᤳ (Net = 2). Book font key: ३ = ⌒.",
        "answer": "ᤏᤣᤳ",
        "options": [
            {
                "limbu": "ᤏᤣᤳ",
                "label": "Net (ᤳ = त्)"
            },
            {
                "limbu": "ᤏᤣᤰ",
                "label": "Nek (ᤰ = क्)"
            },
            {
                "limbu": "ᤏᤣᤵ",
                "label": "Nep (ᤵ = प्)"
            },
            {
                "limbu": "ᤏᤣᤶ",
                "label": "Nem (ᤶ = म्)"
            }
        ]
    },
    {
        "fullLetter": "ᤏ",
        "halfLetter": "ᤴ",
        "devaHalf": "न्",
        "fullDeva": "न",
        "latinName": "Chuk-n",
        "fontKey": "न = ᤴ",
        "badge": "✨ ᤏ = ᤴ • चुक् (न्) आधा अक्षर",
        "instruction": "Half-Letter न् (Chuk-n): ᤏ (Na) ➔ ᤴ (न्)",
        "targetDeva": "पान् (Pan - Word / Language)",
        "targetLatin": "Pa (ᤐᤠ) + Chuk-n (ᤴ)",
        "ruleTitle": "ᤏ (Na) ➔ ᤴ (न्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤏ becomes half letter ᤴ (चुक्-साक्). Example: ᤐᤠ (Paa) + ᤴ (-n) = ᤐᤠᤴ (Pan in Yakthung Pan!). Book font key: न = ᤴ.",
        "answer": "ᤐᤠᤴ",
        "options": [
            {
                "limbu": "ᤐᤠᤴ",
                "label": "Pan (ᤴ = न्)"
            },
            {
                "limbu": "ᤐᤠᤰ",
                "label": "Pak (ᤰ = क्)"
            },
            {
                "limbu": "ᤐᤠᤱ",
                "label": "Pang (ᤱ = ङ्)"
            },
            {
                "limbu": "ᤐᤠᤳ",
                "label": "Pat (ᤳ = त्)"
            }
        ]
    },
    {
        "fullLetter": "ᤐ",
        "halfLetter": "ᤵ",
        "devaHalf": "प्",
        "fullDeva": "प",
        "latinName": "Chuk-p",
        "fontKey": "w = ч",
        "badge": "✨ ᤐ = ᤵ • चुक् (प्) आधा अक्षर",
        "instruction": "Half-Letter प् (Chuk-p): ᤐ (Pa) ➔ ᤵ (प्)",
        "targetDeva": "थिप् (Thip - Zero / ᥆)",
        "targetLatin": "Thi (ᤌᤡ) + Chuk-p (ᤵ)",
        "ruleTitle": "ᤐ (Pa) ➔ ᤵ (प्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤐ becomes half letter ᤵ (चुक्-साक्). Example: ᤌᤡ (Thi) + ᤵ (-p) = ᤌᤡᤵ (Thip = 0). Book font key: w = ч.",
        "answer": "ᤌᤡᤵ",
        "options": [
            {
                "limbu": "ᤌᤡᤰ",
                "label": "Thik (ᤰ = क्)"
            },
            {
                "limbu": "ᤌᤡᤵ",
                "label": "Thip (ᤵ = प्)"
            },
            {
                "limbu": "ᤌᤡᤱ",
                "label": "Thing (ᤱ = ङ्)"
            },
            {
                "limbu": "ᤌᤡᤳ",
                "label": "Thit (ᤳ = त्)"
            }
        ]
    },
    {
        "fullLetter": "ᤔ",
        "halfLetter": "ᤶ",
        "devaHalf": "म्",
        "fullDeva": "म",
        "latinName": "Chuk-m",
        "fontKey": "य = ५",
        "badge": "✨ ᤔ = ᤶ • चुक् (म्) आधा अक्षर",
        "instruction": "Half-Letter म् (Chuk-m): ᤔ (Ma) ➔ ᤶ (म्)",
        "targetDeva": "काम् (Kam - Friend)",
        "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
        "ruleTitle": "ᤔ (Ma) ➔ ᤶ (म्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤔ becomes half letter ᤶ (चुक्-साक्). Example: ᤁᤠ (Kaa) + ᤶ (-m) = ᤁᤠᤶ (Kam = Friend). Book font key: य = ५.",
        "answer": "ᤁᤠᤶ",
        "options": [
            {
                "limbu": "ᤁᤠᤶ",
                "label": "Kam (ᤶ = म्)"
            },
            {
                "limbu": "ᤁᤠᤱ",
                "label": "Kang (ᤱ = ङ्)"
            },
            {
                "limbu": "ᤁᤠᤰ",
                "label": "Kak (ᤰ = क्)"
            },
            {
                "limbu": "ᤁᤠᤵ",
                "label": "Kap (ᤵ = प्)"
            }
        ]
    },
    {
        "fullLetter": "ᤖ",
        "halfLetter": "ᤷ",
        "devaHalf": "र्",
        "fullDeva": "र",
        "latinName": "Chuk-r",
        "fontKey": "र = ,",
        "badge": "✨ ᤖ = ᤷ • चुक् (र्) आधा अक्षर",
        "instruction": "Half-Letter र् (Chuk-r): ᤖ (Ra) ➔ ᤷ (Chuk-r)",
        "targetDeva": "सर् (Sar)",
        "targetLatin": "Sa (ᤛ) + Chuk-r (ᤷ)",
        "ruleTitle": "ᤖ (Ra) ➔ ᤷ (र्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤖ becomes half letter ᤷ (चुक्-साक्). Example: ᤛ (Sa) + ᤷ (-r) = ᤛᤷ (Sar). Book font key: र = ,.",
        "answer": "ᤛᤷ",
        "options": [
            {
                "limbu": "ᤛᤷ",
                "label": "Sar (ᤷ = र्)"
            },
            {
                "limbu": "ᤛᤸ",
                "label": "Sal (ᤸ = ल्)"
            },
            {
                "limbu": "ᤛᤳ",
                "label": "Sat (ᤳ = त्)"
            },
            {
                "limbu": "ᤛᤶ",
                "label": "Sam (ᤶ = म्)"
            }
        ]
    },
    {
        "fullLetter": "ᤗ",
        "halfLetter": "ᤸ",
        "devaHalf": "ल्",
        "fullDeva": "ल",
        "latinName": "Chuk-l",
        "fontKey": "u = प",
        "badge": "✨ ᤗ = ᤸ • चुक् (ल्) आधा अक्षर",
        "instruction": "Half-Letter ल् (Chuk-l): ᤗ (La) ➔ ᤸ (Chuk-l)",
        "targetDeva": "थुल् (Thul)",
        "targetLatin": "Thu (ᤌᤢ) + Chuk-l (ᤸ)",
        "ruleTitle": "ᤗ (La) ➔ ᤸ (ल्) Half-Letter",
        "ruleDesc": "In Sirijonga script, full letter ᤗ becomes half letter ᤸ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤸ (-l) = ᤌᤢᤸ (Thul). Book font key: u = प.",
        "answer": "ᤌᤢᤸ",
        "options": [
            {
                "limbu": "ᤌᤢᤸ",
                "label": "Thul (ᤸ = ल्)"
            },
            {
                "limbu": "ᤌᤢᤷ",
                "label": "Thur (ᤷ = र्)"
            },
            {
                "limbu": "ᤌᤢᤱ",
                "label": "Thung (ᤱ = ङ्)"
            },
            {
                "limbu": "ᤌᤢᤰ",
                "label": "Thuk (ᤰ = क्)"
            }
        ]
    }
];

let MARKS_LEVEL_16_ITEMS = [
    {
        "badge": "✨ Ektum-sak • Conjunct -ya (एक्टुम-या)",
        "instruction": "Select Subjoined -ya Cluster (ᤩ)",
        "targetDeva": "च्या (Chya)",
        "targetLatin": "Cha + Ektum-ya (ᤩ) + Amma",
        "ruleTitle": "Cha (ᤆ) + Ektum-ya (ᤩ) + ᤠ = ᤆᤩᤠ",
        "ruleDesc": "First syllable of the sacred Phedape drum \"Chyabrung\" (ᤆᤩᤠᤒᤪᤢᤱ).",
        "answer": "ᤆᤩᤠ",
        "options": [
            {
                "limbu": "ᤆᤩᤠ",
                "label": "Chya (-ya ᤩ)"
            },
            {
                "limbu": "ᤆᤪᤠ",
                "label": "Chra (-ra ᤪ)"
            },
            {
                "limbu": "ᤆᤫᤠ",
                "label": "Chwa (-wa ᤫ)"
            },
            {
                "limbu": "ᤆᤠ",
                "label": "Chaa (plain)"
            }
        ]
    },
    {
        "badge": "✨ Ektum-sak • Conjunct -ra (एक्टुम-रा)",
        "instruction": "Select Subjoined -ra Cluster (ᤪ)",
        "targetDeva": "ब्रु (Bru)",
        "targetLatin": "Ba + Ektum-ra (ᤪ) + Uksu",
        "ruleTitle": "Ba (ᤒ) + Ektum-ra (ᤪ) + ᤢ = ᤒᤪᤢ",
        "ruleDesc": "Second syllable of the traditional drum \"Chyabrung\" (ᤆᤩᤠᤒᤪᤢᤱ).",
        "answer": "ᤒᤪᤢ",
        "options": [
            {
                "limbu": "ᤒᤪᤢ",
                "label": "Bru (-ra ᤪ)"
            },
            {
                "limbu": "ᤒᤩᤢ",
                "label": "Byu (-ya ᤩ)"
            },
            {
                "limbu": "ᤒᤫᤢ",
                "label": "Bwu (-wa ᤫ)"
            },
            {
                "limbu": "ᤒᤢ",
                "label": "Bu (plain)"
            }
        ]
    },
    {
        "badge": "✨ Ektum-sak • Conjunct -wa (एक्टुम-वा)",
        "instruction": "Select Subjoined -wa Cluster (ᤫ)",
        "targetDeva": "क्वा (Kwa)",
        "targetLatin": "Ka + Ektum-wa (ᤫ) + Amma",
        "ruleTitle": "Ka (ᤁ) + Ektum-wa (ᤫ) + ᤠ = ᤁᤫᤠ",
        "ruleDesc": "Forms labialized consonant clusters like Kwa and Chwa.",
        "answer": "ᤁᤫᤠ",
        "options": [
            {
                "limbu": "ᤁᤫᤠ",
                "label": "Kwa (-wa ᤫ)"
            },
            {
                "limbu": "ᤁᤪᤠ",
                "label": "Kra (-ra ᤪ)"
            },
            {
                "limbu": "ᤁᤩᤠ",
                "label": "Kya (-ya ᤩ)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "Kaa (plain)"
            }
        ]
    },
    {
        "badge": "✨ Kusek-sak • Muphreng Glottal Stop (मुफ्रेङ्)",
        "instruction": "Identify Muphreng Mark (᤹)",
        "targetDeva": "कः (Kaʼ)",
        "targetLatin": "Ka + Muphreng (᤹)",
        "ruleTitle": "Muphreng Glottal Stop (᤹)",
        "ruleDesc": "Creates a sharp glottal check / abrupt syllable cutoff characteristic of Limbu.",
        "answer": "ᤁ᤹",
        "options": [
            {
                "limbu": "ᤁ᤹",
                "label": "Muphreng (᤹)"
            },
            {
                "limbu": "ᤁᤠ᤺",
                "label": "Kemphreng (᤺)"
            },
            {
                "limbu": "ᤁ᤻",
                "label": "Sa-i (᤻)"
            },
            {
                "limbu": "ᤁᤶ",
                "label": "Chuk-m (ᤶ)"
            }
        ]
    },
    {
        "badge": "✨ Kusek-sak • Kemphreng Sustained Tone (केम्फ्रेङ्)",
        "instruction": "Identify Kemphreng Length Mark (᤺)",
        "targetDeva": "काː (Kaa:)",
        "targetLatin": "Ka + Amma + Kemphreng (᤺)",
        "ruleTitle": "Kemphreng Vowel Lengthener (᤺)",
        "ruleDesc": "Lengthens and sustains the vowel tone in spoken Phedape Limbu.",
        "answer": "ᤁᤠ᤺",
        "options": [
            {
                "limbu": "ᤁᤠ᤺",
                "label": "Kemphreng (᤺)"
            },
            {
                "limbu": "ᤁ᤹",
                "label": "Muphreng (᤹)"
            },
            {
                "limbu": "ᤁ᤻",
                "label": "Sa-i (᤻)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "Amma (ᤠ)"
            }
        ]
    },
    {
        "badge": "✨ Kusek-sak • Sa-i Pure Consonant Killer (स-इ)",
        "instruction": "Identify Sa-i Halanta Mark (᤻)",
        "targetDeva": "क् (K)",
        "targetLatin": "Ka + Sa-i (᤻)",
        "ruleTitle": "Sa-i Halanta Mark (᤻)",
        "ruleDesc": "Kills the inherent \"a\" vowel to leave a pure bare consonant sound.",
        "answer": "ᤁ᤻",
        "options": [
            {
                "limbu": "ᤁ᤻",
                "label": "Sa-i (᤻ Halanta)"
            },
            {
                "limbu": "ᤁ᤹",
                "label": "Muphreng (᤹)"
            },
            {
                "limbu": "ᤁᤰ",
                "label": "Chuk-k (ᤰ)"
            },
            {
                "limbu": "ᤁᤠ᤺",
                "label": "Kemphreng (᤺)"
            }
        ]
    }
];

let BOSS_LEVEL_17_ITEMS = [
    {
        "badge": "👑 Boss Quiz • Question 1/10",
        "instruction": "Which mark creates the long \"aa\" sound in \"ᤁᤠ\" (Kaa)?",
        "targetDeva": "आम्मा (Amma)",
        "targetLatin": "Amma Matra (ᤠ)",
        "ruleTitle": "Amma Matra (ᤠ)",
        "ruleDesc": "Amma adds the primary long \"aa\" vowel to any consonant.",
        "answer": "ᤠ",
        "options": [
            {
                "limbu": "ᤠ",
                "label": "Amma (ᤠ)"
            },
            {
                "limbu": "ᤡ",
                "label": "Iksu (ᤡ)"
            },
            {
                "limbu": "ᤢ",
                "label": "Uksu (ᤢ)"
            },
            {
                "limbu": "ᤣ",
                "label": "Ettu (ᤣ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 2/10",
        "instruction": "Identify the greeting \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ) opening syllable \"Se\":",
        "targetDeva": "से (Se)",
        "targetLatin": "Sa (ᤛ) + Ettu (ᤣ)",
        "ruleTitle": "Sa + Ettu = ᤛᤣ",
        "ruleDesc": "Ettu (ᤣ) creates the \"e\" vowel sound.",
        "answer": "ᤛᤣ",
        "options": [
            {
                "limbu": "ᤛᤣ",
                "label": "Se (Ettu ᤣ)"
            },
            {
                "limbu": "ᤛᤤ",
                "label": "Sai (Ainu ᤤ)"
            },
            {
                "limbu": "ᤛᤥ",
                "label": "So (Tumo ᤥ)"
            },
            {
                "limbu": "ᤛᤢ",
                "label": "Su (Uksu ᤢ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 3/10",
        "instruction": "Select the Limbu open vowel \"ae\" mark (Pechwa):",
        "targetDeva": "पेच्व (Pechwa)",
        "targetLatin": "Pechwa Mark (ᤧ)",
        "ruleTitle": "Pechwa Matra (ᤧ)",
        "ruleDesc": "Distinctive to Limbu orthography for open \"ae\" pronunciation.",
        "answer": "ᤁᤧ",
        "options": [
            {
                "limbu": "ᤁᤧ",
                "label": "Kae (Pechwa ᤧ)"
            },
            {
                "limbu": "ᤁᤣ",
                "label": "Ke (Ettu ᤣ)"
            },
            {
                "limbu": "ᤁᤤ",
                "label": "Kai (Ainu ᤤ)"
            },
            {
                "limbu": "ᤁᤥ",
                "label": "Ko (Tumo ᤥ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 4/10",
        "instruction": "Which Chuk-sak subjoined final is used in \"Yak\" (ᤕᤰ)?",
        "targetDeva": "चुक्-क (Final -k)",
        "targetLatin": "Subjoined -k (ᤰ)",
        "ruleTitle": "Chuk-k (ᤰ)",
        "ruleDesc": "Subjoined small -k final consonant.",
        "answer": "ᤰ",
        "options": [
            {
                "limbu": "ᤰ",
                "label": "Final -k (ᤰ)"
            },
            {
                "limbu": "ᤱ",
                "label": "Final -ng (ᤱ)"
            },
            {
                "limbu": "ᤳ",
                "label": "Final -t (ᤳ)"
            },
            {
                "limbu": "ᤵ",
                "label": "Final -p (ᤵ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 5/10",
        "instruction": "Identify the final nasal mark in \"Thung\" (ᤌᤢᤱ):",
        "targetDeva": "चुक्-ङ (Final -ng)",
        "targetLatin": "Subjoined -ng (ᤱ)",
        "ruleTitle": "Chuk-ng (ᤱ)",
        "ruleDesc": "Produces the velar nasal final in \"Yakthung\".",
        "answer": "ᤱ",
        "options": [
            {
                "limbu": "ᤱ",
                "label": "Final -ng (ᤱ)"
            },
            {
                "limbu": "ᤶ",
                "label": "Final -m (ᤶ)"
            },
            {
                "limbu": "ᤰ",
                "label": "Final -k (ᤰ)"
            },
            {
                "limbu": "ᤸ",
                "label": "Final -l (ᤸ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 6/10",
        "instruction": "Select the conjunct -ya (Ektum-ya) in \"Chya\":",
        "targetDeva": "च्या (Chya)",
        "targetLatin": "Cha + Ektum-ya (ᤩ) + Amma",
        "ruleTitle": "Ektum-ya (ᤩ)",
        "ruleDesc": "Subjoined -ya cluster for Chyabrung drum.",
        "answer": "ᤆᤩᤠ",
        "options": [
            {
                "limbu": "ᤆᤩᤠ",
                "label": "Chya (-ya ᤩ)"
            },
            {
                "limbu": "ᤆᤪᤠ",
                "label": "Chra (-ra ᤪ)"
            },
            {
                "limbu": "ᤆᤫᤠ",
                "label": "Chwa (-wa ᤫ)"
            },
            {
                "limbu": "ᤆᤠ",
                "label": "Chaa (plain)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 7/10",
        "instruction": "Identify the Muphreng Glottal Stop mark:",
        "targetDeva": "मुफ्रेङ् (Muphreng)",
        "targetLatin": "Muphreng Check (᤹)",
        "ruleTitle": "Muphreng (᤹)",
        "ruleDesc": "Abrupt glottal stop mark in Limbu speech.",
        "answer": "᤹",
        "options": [
            {
                "limbu": "᤹",
                "label": "Muphreng (᤹)"
            },
            {
                "limbu": "᤺",
                "label": "Kemphreng (᤺)"
            },
            {
                "limbu": "᤻",
                "label": "Sa-i (᤻)"
            },
            {
                "limbu": "ᤶ",
                "label": "Chuk-m (ᤶ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 8/10",
        "instruction": "Which mark lengthens vowel duration (Kemphreng)?",
        "targetDeva": "केम्फ्रेङ् (Kemphreng)",
        "targetLatin": "Kemphreng (᤺)",
        "ruleTitle": "Kemphreng Sustained Tone (᤺)",
        "ruleDesc": "Sustained tone lengthener.",
        "answer": "᤺",
        "options": [
            {
                "limbu": "᤺",
                "label": "Kemphreng (᤺)"
            },
            {
                "limbu": "᤹",
                "label": "Muphreng (᤹)"
            },
            {
                "limbu": "᤻",
                "label": "Sa-i (᤻)"
            },
            {
                "limbu": "ᤠ",
                "label": "Amma (ᤠ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 9/10",
        "instruction": "How do you write \"Kam\" (Friend) with final -m?",
        "targetDeva": "काम् (Kam)",
        "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
        "ruleTitle": "Ka + Amma + Chuk-m = ᤁᤠᤶ",
        "ruleDesc": "Root word for friend / companion.",
        "answer": "ᤁᤠᤶ",
        "options": [
            {
                "limbu": "ᤁᤠᤶ",
                "label": "Kam (-m ᤶ)"
            },
            {
                "limbu": "ᤁᤠᤱ",
                "label": "Kang (-ng ᤱ)"
            },
            {
                "limbu": "ᤁᤠᤰ",
                "label": "Kak (-k ᤰ)"
            },
            {
                "limbu": "ᤁᤠᤳ",
                "label": "Kat (-t ᤳ)"
            }
        ]
    },
    {
        "badge": "👑 Boss Quiz • Question 10/10",
        "instruction": "What is the role of Sa-i mark (᤻)?",
        "targetDeva": "स-इ हलन्त (Sa-i)",
        "targetLatin": "Halanta Consonant Killer (᤻)",
        "ruleTitle": "Sa-i Halanta (᤻)",
        "ruleDesc": "Cancels the inherent vowel to form pure consonant.",
        "answer": "ᤁ᤻",
        "options": [
            {
                "limbu": "ᤁ᤻",
                "label": "Pure Consonant (Sa-i ᤻)"
            },
            {
                "limbu": "ᤁ᤹",
                "label": "Glottal Stop (Muphreng ᤹)"
            },
            {
                "limbu": "ᤁᤠ᤺",
                "label": "Long Vowel (Kemphreng ᤺)"
            },
            {
                "limbu": "ᤁᤠ",
                "label": "Amma Vowel (ᤠ)"
            }
        ]
    }
];

let VILLAGE_PHRASES = [
    {
        "emoji": "🙏",
        "english": "Respectful Greeting / Hello (Phedape Limbu)",
        "nepali": "नेपाली: नमस्कार / सेवारो",
        "pronounce": "Sewaro",
        "tiles": [
            {
                "limbu": "ᤛᤣᤘᤠᤖᤥ",
                "latin": "Sewaro"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤁᤠᤶ",
                "latin": "Kam"
            },
            {
                "limbu": "ᤆᤫᤠ",
                "latin": "Chwa"
            }
        ]
    },
    {
        "emoji": "🤝",
        "english": "My Friend / Companion (Phedape)",
        "nepali": "नेपाली: मेरो साथी",
        "pronounce": "Anga Kam",
        "tiles": [
            {
                "limbu": "ᤀᤱᤃᤠ",
                "latin": "Anga"
            },
            {
                "limbu": "ᤁᤠᤶ",
                "latin": "Kam"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤏᤠᤶ",
                "latin": "Nam"
            },
            {
                "limbu": "ᤛᤣᤘᤠᤖᤥ",
                "latin": "Sewaro"
            }
        ]
    },
    {
        "emoji": "🏔️",
        "english": "Limbu Language (Phedape Yakthung Pan)",
        "nepali": "नेपाली: लिम्बु भाषा (फेदापे)",
        "pronounce": "Yakthung Pan",
        "tiles": [
            {
                "limbu": "ᤕᤰᤌᤢᤱ",
                "latin": "Yakthung"
            },
            {
                "limbu": "ᤐᤠᤴ",
                "latin": "Pan"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤑᤢᤱ",
                "latin": "Phung"
            },
            {
                "limbu": "ᤗᤠᤒᤠ",
                "latin": "Laba"
            }
        ]
    },
    {
        "emoji": "✨",
        "english": "How are you? / Are you well?",
        "nepali": "नेपाली: सन्चै हुनुहुन्छ? / के छ?",
        "pronounce": "Kusang Nuba?",
        "tiles": [
            {
                "limbu": "ᤁᤢᤛᤱ",
                "latin": "Kusang"
            },
            {
                "limbu": "ᤏᤢᤒᤠ",
                "latin": "Nuba"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤐᤠᤴ",
                "latin": "Pan"
            },
            {
                "limbu": "ᤆᤠ",
                "latin": "Cha"
            }
        ]
    },
    {
        "emoji": "💚",
        "english": "I am well / Fine (Phedape)",
        "nepali": "नेपाली: मलाई सन्चै छ",
        "pronounce": "Nubaro",
        "tiles": [
            {
                "limbu": "ᤏᤢᤒᤠᤖᤥ",
                "latin": "Nubaro"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤀᤱᤃᤠ",
                "latin": "Anga"
            },
            {
                "limbu": "ᤆᤫᤠ",
                "latin": "Chwa"
            }
        ]
    },
    {
        "emoji": "💧",
        "english": "Drink Water (Phedape Imperative)",
        "nepali": "नेपाली: पानी पिउनुहोस्",
        "pronounce": "Chwa Thung-e",
        "tiles": [
            {
                "limbu": "ᤆᤫᤠ",
                "latin": "Chwa"
            },
            {
                "limbu": "ᤌᤢᤱᤀᤣ",
                "latin": "Thung-e"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤆᤠ",
                "latin": "Cha"
            },
            {
                "limbu": "ᤂᤠᤶ",
                "latin": "Kham"
            }
        ]
    },
    {
        "emoji": "🍚",
        "english": "Eat Food / Meal (Phedape)",
        "nepali": "नेपाली: खाना खानुहोस्",
        "pronounce": "Cha Cho-e",
        "tiles": [
            {
                "limbu": "ᤆᤠ",
                "latin": "Cha"
            },
            {
                "limbu": "ᤆᤥᤀᤣ",
                "latin": "Cho-e"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤆᤫᤠ",
                "latin": "Chwa"
            },
            {
                "limbu": "ᤐᤠᤴ",
                "latin": "Pan"
            }
        ]
    },
    {
        "emoji": "💐",
        "english": "Thank You / Gratitude (Nogen)",
        "nepali": "नेपाली: धन्यवाद",
        "pronounce": "Nogen",
        "tiles": [
            {
                "limbu": "ᤏᤥᤃᤣᤴ",
                "latin": "Nogen"
            }
        ],
        "distractors": [
            {
                "limbu": "ᤁᤠᤶ",
                "latin": "Kam"
            },
            {
                "limbu": "ᤛᤣᤘᤠᤖᤥ",
                "latin": "Sewaro"
            }
        ]
    }
];

let CHAPTERS = [
    {
        "id": 1,
        "title": "Chapter 1: Sirijonga Roots",
        "subtitle": "Rows 1–3 Consonants & Boss Quiz I",
        "badgeColor": "bg-emerald-700 text-white"
    },
    {
        "id": 2,
        "title": "Chapter 2: Deep Script Mastery",
        "subtitle": "Rows 4–7 (Pa–Gha) & Boss Quiz II",
        "badgeColor": "bg-terracotta-600 text-white"
    },
    {
        "id": 3,
        "title": "Chapter 3: Grand Script Trials",
        "subtitle": "All 25 Consonants: Forward & Reverse",
        "badgeColor": "bg-amber-600 text-white"
    },
    {
        "id": 4,
        "title": "Chapter 4: Kubung-sak Vowels",
        "subtitle": "9 Pure Vowels (ᤀ–ᤀᤧ) & Vowel Boss",
        "badgeColor": "bg-purple-700 text-white"
    },
    {
        "id": 5,
        "title": "Chapter 5: Syllables & Vowel Mix",
        "subtitle": "Matras, 12-Letter Random Mix & Test",
        "badgeColor": "bg-rose-700 text-white"
    },
    {
        "id": 6,
        "title": "Chapter 6: Marks, Combined & Words",
        "subtitle": "Half Letters, Conjuncts, Combined Mix & Word Building",
        "badgeColor": "bg-indigo-700 text-white"
    },
    {
        "id": 7,
        "title": "Chapter 7: Nepali People Names (L32–42)",
        "subtitle": "Ram, Sita, Kiran, Anita… in Sirijonga & 7s Speed Read",
        "badgeColor": "bg-cyan-700 text-white"
    },
    {
        "id": 8,
        "title": "Chapter 8: 5–7s Timed Name Speed Read",
        "subtitle": "Rapid Name & Script Reading Mastery Through Level 50",
        "badgeColor": "bg-teal-700 text-white"
    },
    {
        "id": 9,
        "title": "Chapter 9: Chuk-sak Finals & Marks",
        "subtitle": "Half Letters (ᤰ–ᤸ), Ektum & Kusek Marks",
        "badgeColor": "bg-orange-700 text-white"
    },
    {
        "id": 10,
        "title": "Chapter 10: Khanin Numerals (0–100)",
        "subtitle": "Counting from Zero (᥆) to Hundred (᥇᥆᥆)",
        "badgeColor": "bg-sky-700 text-white"
    },
    {
        "id": 11,
        "title": "Chapter 11: Everyday Vocabulary",
        "subtitle": "Nature, Family, Food, Honor & Heritage",
        "badgeColor": "bg-emerald-800 text-white"
    },
    {
        "id": 12,
        "title": "Chapter 12: Phedape Conversations",
        "subtitle": "Greetings, Questions & Phrase Building",
        "badgeColor": "bg-violet-700 text-white"
    },
    {
        "id": 13,
        "title": "Chapter 13: Script Speed & Orthography",
        "subtitle": "Tricky Pairs, Precision & Reverse Gauntlet",
        "badgeColor": "bg-fuchsia-700 text-white"
    },
    {
        "id": 14,
        "title": "Chapter 14: Sirijonga Summit (Path to 100)",
        "subtitle": "Grand Capstone Trials & Level 100 Mastery",
        "badgeColor": "bg-slatebrand-900 text-goldaccent-400"
    }
];

let ADVENTURE_LEVELS = [
    {
        "chapter": 1,
        "type": "trace",
        "title": "Row 1: Ka – Nga",
        "icon": "ᤁ",
        "letterIds": [
            "ka",
            "kha",
            "ga",
            "nga"
        ],
        "levelNum": 1
    },
    {
        "chapter": 1,
        "type": "trace",
        "title": "Row 2: Cha – Na",
        "icon": "ᤆ",
        "letterIds": [
            "cha",
            "chha",
            "ja",
            "na"
        ],
        "levelNum": 2
    },
    {
        "chapter": 1,
        "type": "trace",
        "title": "Row 3: Ta – Dha",
        "icon": "ᤋ",
        "letterIds": [
            "ta",
            "tha",
            "da",
            "dha"
        ],
        "levelNum": 3
    },
    {
        "chapter": 1,
        "type": "quiz",
        "title": "Boss I: Rows 1–3",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 8,
        "passThreshold": 70,
        "xpReward": 60,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "nga",
            "cha",
            "chha",
            "ja",
            "na",
            "ta",
            "tha",
            "da",
            "dha"
        ],
        "levelNum": 4
    },
    {
        "chapter": 2,
        "type": "trace",
        "title": "Row 4: Pa – Bha",
        "icon": "ᤐ",
        "letterIds": [
            "pa",
            "pha",
            "ba",
            "bha"
        ],
        "levelNum": 5
    },
    {
        "chapter": 2,
        "type": "trace",
        "title": "Row 5: Ma – La",
        "icon": "ᤔ",
        "letterIds": [
            "ma",
            "ya",
            "ra",
            "la"
        ],
        "levelNum": 6
    },
    {
        "chapter": 2,
        "type": "trace",
        "title": "Rows 6–7: Wa – Gha",
        "icon": "ᤘ",
        "letterIds": [
            "wa",
            "sha",
            "sa",
            "ha",
            "gha"
        ],
        "levelNum": 7
    },
    {
        "chapter": 2,
        "type": "quiz",
        "title": "Boss II: Rows 4–7",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 9,
        "passThreshold": 70,
        "xpReward": 70,
        "poolIds": [
            "pa",
            "pha",
            "ba",
            "bha",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha",
            "gha"
        ],
        "levelNum": 8
    },
    {
        "chapter": 3,
        "type": "quiz",
        "title": "Grand Boss I (All 25)",
        "icon": "🏆",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 90,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "nga",
            "cha",
            "chha",
            "ja",
            "na",
            "ta",
            "tha",
            "da",
            "dha",
            "pa",
            "pha",
            "ba",
            "bha",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha",
            "gha"
        ],
        "levelNum": 9
    },
    {
        "chapter": 3,
        "type": "quiz",
        "title": "Grand Boss II (Reverse)",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 100,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "nga",
            "cha",
            "chha",
            "ja",
            "na",
            "ta",
            "tha",
            "da",
            "dha",
            "pa",
            "pha",
            "ba",
            "bha",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha",
            "gha"
        ],
        "levelNum": 10
    },
    {
        "chapter": 4,
        "type": "trace",
        "title": "Vowels I: A – E",
        "icon": "ᤀ",
        "letterIds": [
            "v_a",
            "v_aa",
            "v_i",
            "v_u",
            "v_e"
        ],
        "levelNum": 11
    },
    {
        "chapter": 4,
        "type": "trace",
        "title": "Vowels II: Ai – Ae",
        "icon": "ᤀᤤ",
        "letterIds": [
            "v_ai",
            "v_o",
            "v_au",
            "v_ae"
        ],
        "levelNum": 12
    },
    {
        "chapter": 4,
        "type": "quiz",
        "title": "Boss Quiz: 9 Vowels",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 9,
        "passThreshold": 70,
        "xpReward": 85,
        "poolIds": [
            "v_a",
            "v_aa",
            "v_i",
            "v_u",
            "v_e",
            "v_ai",
            "v_o",
            "v_au",
            "v_ae"
        ],
        "levelNum": 13
    },
    {
        "chapter": 5,
        "type": "trace",
        "title": "Saknam-sak: 8 Matras",
        "icon": "ᤠ",
        "letterIds": [
            "m_aa",
            "m_i",
            "m_u",
            "m_e",
            "m_ai",
            "m_o",
            "m_au",
            "m_ae"
        ],
        "levelNum": 14
    },
    {
        "chapter": 5,
        "type": "trace",
        "title": "ᤁ + Matras (ᤁᤠ–ᤁᤧ)",
        "icon": "ᤁᤠ",
        "letterIds": [
            "ka_aa",
            "ka_i",
            "ka_u",
            "ka_e",
            "ka_ai",
            "ka_o",
            "ka_au",
            "ka_ae"
        ],
        "levelNum": 15
    },
    {
        "chapter": 5,
        "type": "trace",
        "title": "Random Mix I (12 Letters)",
        "icon": "🎲",
        "dynamicRandom": "consonant_vowel_12",
        "randomCount": 12,
        "letterIds": [
            "kha",
            "ga_aa",
            "cha_i",
            "ta_u",
            "pa_e",
            "ma_ai",
            "ya_o",
            "ra_au",
            "la_ae",
            "na_aa",
            "sa_i",
            "wa_o"
        ],
        "levelNum": 16
    },
    {
        "chapter": 5,
        "type": "trace",
        "title": "Random Mix II (12 Letters)",
        "icon": "✨",
        "dynamicRandom": "consonant_vowel_12",
        "randomCount": 12,
        "letterIds": [
            "ja",
            "da_aa",
            "bha_i",
            "na_u",
            "kha_e",
            "ta_ai",
            "pa_o",
            "ma_au",
            "wa_ae",
            "ka_i",
            "ga_e",
            "sa_u"
        ],
        "levelNum": 17
    },
    {
        "chapter": 5,
        "type": "quiz",
        "title": "Test: Consonant + Vowel Mix",
        "icon": "📝",
        "isBoss": true,
        "quizMode": "forward",
        "dynamicRandomQuiz": "consonant_vowel_pool",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 95,
        "poolIds": [
            "kha",
            "ga_aa",
            "cha_i",
            "ta_u",
            "pa_e",
            "ma_ai",
            "ya_o",
            "ra_au",
            "la_ae",
            "na_aa",
            "sa_i",
            "wa_o",
            "ja",
            "da_aa",
            "bha_i",
            "na_u",
            "kha_e",
            "ta_ai",
            "pa_o",
            "ma_au",
            "wa_ae",
            "ka_i",
            "ga_e",
            "sa_u",
            "nga",
            "chha_aa",
            "dha_u",
            "pha_e",
            "ba_o",
            "ha_au"
        ],
        "levelNum": 18
    },
    {
        "chapter": 5,
        "type": "quiz",
        "title": "Boss: Row 1 Syllables",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 90,
        "poolIds": [
            "ka_aa",
            "ka_i",
            "ka_u",
            "ka_e",
            "ka_ai",
            "ka_o",
            "ka_au",
            "ka_ae",
            "kha_aa",
            "kha_i",
            "kha_u",
            "kha_e",
            "kha_ai",
            "kha_o",
            "kha_au",
            "kha_ae",
            "ga_aa",
            "ga_i",
            "ga_u",
            "ga_e",
            "ga_ai",
            "ga_o",
            "ga_au",
            "ga_ae",
            "nga_aa",
            "nga_i",
            "nga_u",
            "nga_e",
            "nga_ai",
            "nga_o",
            "nga_au",
            "nga_ae"
        ],
        "levelNum": 19
    },
    {
        "chapter": 5,
        "type": "quiz",
        "title": "Reverse: Row 1 Syllables",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 95,
        "poolIds": [
            "ka_aa",
            "ka_i",
            "ka_u",
            "ka_e",
            "ka_ai",
            "ka_o",
            "ka_au",
            "ka_ae",
            "kha_aa",
            "kha_i",
            "kha_u",
            "kha_e",
            "kha_ai",
            "kha_o",
            "kha_au",
            "kha_ae",
            "ga_aa",
            "ga_i",
            "ga_u",
            "ga_e",
            "ga_ai",
            "ga_o",
            "ga_au",
            "ga_ae",
            "nga_aa",
            "nga_i",
            "nga_u",
            "nga_e",
            "nga_ai",
            "nga_o",
            "nga_au",
            "nga_ae"
        ],
        "levelNum": 20
    },
    {
        "chapter": 6,
        "type": "trace",
        "title": "Chuk-sak: 8 Half Letters",
        "icon": "ᤰ",
        "letterIds": [
            "c_k",
            "c_ng",
            "c_t",
            "c_n",
            "c_p",
            "c_m",
            "c_r",
            "c_l"
        ],
        "levelNum": 21
    },
    {
        "chapter": 6,
        "type": "trace",
        "title": "Random Letter + Half Joined (12)",
        "icon": "🎲",
        "dynamicRandom": "consonant_chuk_12",
        "randomCount": 12,
        "letterIds": [
            "cjk_ka_c_k",
            "cjk_kha_c_ng",
            "cjk_ta_c_t",
            "cjk_pa_c_n",
            "cjk_ma_c_p",
            "cjk_cha_c_m",
            "cjk_wa_c_r",
            "cjk_sa_c_l",
            "cjk_ga_c_k",
            "cjk_na_c_n",
            "cjk_ya_c_m",
            "cjk_ba_c_t"
        ],
        "levelNum": 22
    },
    {
        "chapter": 6,
        "type": "quiz",
        "title": "Test: Consonant + Half Joined",
        "icon": "📝",
        "isBoss": true,
        "quizMode": "forward",
        "dynamicRandomQuiz": "consonant_chuk_pool",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 100,
        "poolIds": [
            "cjk_ka_c_k",
            "cjk_kha_c_ng",
            "cjk_ta_c_t",
            "cjk_pa_c_n",
            "cjk_ma_c_p",
            "cjk_cha_c_m",
            "cjk_wa_c_r",
            "cjk_sa_c_l",
            "cjk_ga_c_k",
            "cjk_na_c_n",
            "cjk_ya_c_m",
            "cjk_ba_c_t",
            "cjk_da_c_k",
            "cjk_ha_c_ng",
            "cjk_ja_c_t",
            "cjk_la_c_n",
            "cjk_ra_c_p",
            "cjk_tha_c_m",
            "cjk_nga_c_r",
            "cjk_pha_c_l",
            "cjk_chha_c_k",
            "cjk_dha_c_ng",
            "cjk_bha_c_p",
            "cjk_sha_c_l"
        ],
        "levelNum": 23
    },
    {
        "chapter": 6,
        "type": "trace",
        "title": "Ektum-sak & Kusek-sak (6 Marks)",
        "icon": "ᤩ",
        "letterIds": [
            "ektum_kusek_ya",
            "ektum_kusek_ra",
            "ektum_kusek_wa",
            "ektum_kusek_muphreng",
            "ektum_kusek_kemphreng",
            "ektum_kusek_sai"
        ],
        "levelNum": 24
    },
    {
        "chapter": 6,
        "type": "trace",
        "title": "Random + Conjuncts & Marks (12)",
        "icon": "🎲",
        "dynamicRandom": "consonant_ektum_12",
        "randomCount": 12,
        "letterIds": [
            "cek_ka_e_ya",
            "cek_pa_e_ra",
            "cek_cha_e_wa",
            "cek_ma_k_muphreng",
            "cek_ta_k_kemphreng",
            "cek_na_k_sai",
            "cek_kha_e_ya",
            "cek_ba_e_ra",
            "cek_sa_e_wa",
            "cek_ga_k_muphreng",
            "cek_la_k_kemphreng",
            "cek_wa_k_sai"
        ],
        "levelNum": 25
    },
    {
        "chapter": 6,
        "type": "quiz",
        "title": "Test: Conjuncts & Sound Marks",
        "icon": "📝",
        "isBoss": true,
        "quizMode": "forward",
        "dynamicRandomQuiz": "consonant_ektum_pool",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 100,
        "poolIds": [
            "cek_ka_e_ya",
            "cek_pa_e_ra",
            "cek_cha_e_wa",
            "cek_ma_k_muphreng",
            "cek_ta_k_kemphreng",
            "cek_na_k_sai",
            "cek_kha_e_ya",
            "cek_ba_e_ra",
            "cek_sa_e_wa",
            "cek_ga_k_muphreng",
            "cek_la_k_kemphreng",
            "cek_wa_k_sai",
            "cek_cha_e_ya",
            "cek_ka_e_ra",
            "cek_tha_e_wa",
            "cek_da_k_muphreng",
            "cek_pha_k_kemphreng",
            "cek_ra_k_sai",
            "cek_ja_e_ya",
            "cek_ga_e_ra",
            "cek_ha_e_wa",
            "cek_ya_k_muphreng",
            "cek_sha_k_kemphreng",
            "cek_bha_k_sai"
        ],
        "levelNum": 26
    },
    {
        "chapter": 6,
        "type": "trace",
        "title": "Combined Reading Mix (12)",
        "icon": "🔀",
        "dynamicRandom": "combined_all_12",
        "randomCount": 12,
        "letterIds": [
            "ka",
            "v_a",
            "cha_i",
            "pa_o",
            "cjk_ka_c_k",
            "cjk_pa_c_n",
            "cjk_ma_c_p",
            "cek_cha_e_ya",
            "cek_pa_e_ra",
            "cek_ma_k_muphreng",
            "np_pani",
            "np_ghar"
        ],
        "levelNum": 27
    },
    {
        "chapter": 6,
        "type": "tiles",
        "mode": "wordBuilder",
        "isNepaliPractice": true,
        "title": "Reading Words I: Nepali → Sirijonga",
        "icon": "🔤",
        "xpReward": 105,
        "items": [
            {
                "id": "wb_pani",
                "emoji": "💧",
                "english": "Water → पानी (Pani)",
                "nepali": "नेपाली: पानी (प + ा + न + ि)",
                "wordLimbu": "ᤐᤠᤏᤡ",
                "wordLatin": "Pani",
                "latin": "Pani",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤐ",
                        "latin": "Pa"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    },
                    {
                        "limbu": "ᤏ",
                        "latin": "Na"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤢ",
                        "latin": "-u",
                        "svgId": "m_u"
                    },
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    }
                ]
            },
            {
                "id": "wb_ghar",
                "emoji": "🏠",
                "english": "House → घर (Ghar)",
                "nepali": "नेपाली: घर (घ + र्)",
                "wordLimbu": "ᤄᤷ",
                "wordLatin": "Ghar",
                "latin": "Ghar",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤄ",
                        "latin": "Gha"
                    },
                    {
                        "limbu": "ᤷ",
                        "latin": "-r",
                        "svgId": "c_r"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤸ",
                        "latin": "-l",
                        "svgId": "c_l"
                    },
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    }
                ]
            },
            {
                "id": "wb_gham",
                "emoji": "☀️",
                "english": "Sun → घाम (Gham)",
                "nepali": "नेपाली: घाम (घा + म्)",
                "wordLimbu": "ᤄᤠᤶ",
                "wordLatin": "Gham",
                "latin": "Gham",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤄᤠ",
                        "latin": "Ghaa"
                    },
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    },
                    {
                        "limbu": "ᤰ",
                        "latin": "-k",
                        "svgId": "c_k"
                    }
                ]
            },
            {
                "id": "wb_phul",
                "emoji": "🌸",
                "english": "Flower → फूल (Phul)",
                "nepali": "नेपाली: फूल (फु + ल्)",
                "wordLimbu": "ᤑᤢᤸ",
                "wordLatin": "Phul",
                "latin": "Phul",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤑᤢ",
                        "latin": "Phu"
                    },
                    {
                        "limbu": "ᤸ",
                        "latin": "-l",
                        "svgId": "c_l"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤷ",
                        "latin": "-r",
                        "svgId": "c_r"
                    },
                    {
                        "limbu": "ᤵ",
                        "latin": "-p",
                        "svgId": "c_p"
                    }
                ]
            },
            {
                "id": "wb_hat",
                "emoji": "✋",
                "english": "Hand → हात (Hat)",
                "nepali": "नेपाली: हात (हा + त्)",
                "wordLimbu": "ᤜᤠᤳ",
                "wordLatin": "Hat",
                "latin": "Hat",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤜᤠ",
                        "latin": "Haa"
                    },
                    {
                        "limbu": "ᤳ",
                        "latin": "-t",
                        "svgId": "c_t"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    },
                    {
                        "limbu": "ᤰ",
                        "latin": "-k",
                        "svgId": "c_k"
                    }
                ]
            },
            {
                "id": "wb_din",
                "emoji": "🌤️",
                "english": "Day → दिन (Din)",
                "nepali": "नेपाली: दिन (दि + न्)",
                "wordLimbu": "ᤍᤡᤴ",
                "wordLatin": "Din",
                "latin": "Din",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤍᤡ",
                        "latin": "Di"
                    },
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    },
                    {
                        "limbu": "ᤳ",
                        "latin": "-t",
                        "svgId": "c_t"
                    }
                ]
            },
            {
                "id": "wb_chiya",
                "emoji": "🍵",
                "english": "Tea → चिया (Chiya)",
                "nepali": "नेपाली: चिया (चि + या)",
                "wordLimbu": "ᤆᤡᤕᤠ",
                "wordLatin": "Chiya",
                "latin": "Chiya",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤆᤡ",
                        "latin": "Chi"
                    },
                    {
                        "limbu": "ᤕᤠ",
                        "latin": "Yaa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤖᤠ",
                        "latin": "Raa"
                    },
                    {
                        "limbu": "ᤏᤡ",
                        "latin": "Ni"
                    }
                ]
            },
            {
                "id": "wb_pyar",
                "emoji": "❤️",
                "english": "Love → प्यार (Pyar)",
                "nepali": "नेपाली: प्यार (प् + य + ा + र्)",
                "wordLimbu": "ᤐᤩᤠᤷ",
                "wordLatin": "Pyar",
                "latin": "Pyar",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤐ",
                        "latin": "Pa"
                    },
                    {
                        "limbu": "ᤩ",
                        "latin": "-ya"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    },
                    {
                        "limbu": "ᤷ",
                        "latin": "-r",
                        "svgId": "c_r"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤪ",
                        "latin": "-ra"
                    },
                    {
                        "limbu": "ᤸ",
                        "latin": "-l",
                        "svgId": "c_l"
                    }
                ]
            }
        ],
        "levelNum": 28
    },
    {
        "chapter": 6,
        "type": "trace",
        "title": "Reading Words II: Write Script (12)",
        "icon": "✍️",
        "dynamicRandom": "words_combined_12",
        "randomCount": 12,
        "letterIds": [
            "np_pani",
            "np_ghar",
            "np_gham",
            "np_phul",
            "np_nam",
            "np_kam",
            "np_hat",
            "np_man",
            "np_din",
            "np_sathi",
            "np_bhat",
            "np_chiya"
        ],
        "levelNum": 29
    },
    {
        "chapter": 6,
        "type": "quiz",
        "title": "Grand Test: Reading & Words (1–30)",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "dynamicRandomQuiz": "combined_all_pool",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 120,
        "poolIds": [
            "ka_aa",
            "cha_i",
            "pa_o",
            "ma_u",
            "cjk_ka_c_k",
            "cjk_pa_c_n",
            "cjk_ma_c_p",
            "cjk_sa_c_l",
            "cek_cha_e_ya",
            "cek_pa_e_ra",
            "cek_ma_k_muphreng",
            "cek_na_k_sai",
            "np_pani",
            "np_ghar",
            "np_gham",
            "np_phul",
            "np_nam",
            "np_kam",
            "np_hat",
            "np_man",
            "np_din",
            "np_sathi",
            "np_bhat",
            "np_chiya"
        ],
        "levelNum": 30
    },
    {
        "chapter": 6,
        "type": "quiz",
        "title": "Reverse: Rows 2–3 Syllables",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 105,
        "poolIds": [
            "cha_aa",
            "cha_i",
            "cha_u",
            "cha_e",
            "cha_ai",
            "cha_o",
            "cha_au",
            "cha_ae",
            "chha_aa",
            "chha_i",
            "chha_u",
            "chha_e",
            "chha_ai",
            "chha_o",
            "chha_au",
            "chha_ae",
            "ja_aa",
            "ja_i",
            "ja_u",
            "ja_e",
            "ja_ai",
            "ja_o",
            "ja_au",
            "ja_ae",
            "na_aa",
            "na_i",
            "na_u",
            "na_e",
            "na_ai",
            "na_o",
            "na_au",
            "na_ae",
            "ta_aa",
            "ta_i",
            "ta_u",
            "ta_e",
            "ta_ai",
            "ta_o",
            "ta_au",
            "ta_ae",
            "tha_aa",
            "tha_i",
            "tha_u",
            "tha_e",
            "tha_ai",
            "tha_o",
            "tha_au",
            "tha_ae",
            "da_aa",
            "da_i",
            "da_u",
            "da_e",
            "da_ai",
            "da_o",
            "da_au",
            "da_ae",
            "dha_aa",
            "dha_i",
            "dha_u",
            "dha_e",
            "dha_ai",
            "dha_o",
            "dha_au",
            "dha_ae"
        ],
        "levelNum": 31
    },
    {
        "chapter": 7,
        "type": "trace",
        "title": "People Names I: Ram, Sita, Hari…",
        "icon": "👨",
        "letterIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina"
        ],
        "levelNum": 32
    },
    {
        "chapter": 7,
        "type": "trace",
        "title": "People Names II: Ramesh, Mohan…",
        "icon": "🧑",
        "letterIds": [
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj"
        ],
        "levelNum": 33
    },
    {
        "chapter": 7,
        "type": "trace",
        "title": "People Names III: Kiran, Suman…",
        "icon": "✨",
        "letterIds": [
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan"
        ],
        "levelNum": 34
    },
    {
        "chapter": 7,
        "type": "tiles",
        "mode": "wordBuilder",
        "isNepaliPractice": true,
        "title": "Build Names I: Ram, Sita, Kiran…",
        "icon": "🧩",
        "xpReward": 115,
        "items": [
            {
                "id": "wb35_ram",
                "emoji": "👨",
                "english": "Name → राम (Ram)",
                "nepali": "नेपाली नाम: राम (र + ा + म्)",
                "wordLimbu": "ᤖᤠᤶ",
                "wordLatin": "Ram",
                "latin": "Ram",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤖ",
                        "latin": "Ra"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    },
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    },
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    }
                ]
            },
            {
                "id": "wb35_sita",
                "emoji": "👩",
                "english": "Name → सीता (Sita)",
                "nepali": "नेपाली नाम: सीता (स + ि + त + ा)",
                "wordLimbu": "ᤛᤡᤋᤠ",
                "wordLatin": "Sita",
                "latin": "Sita",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    },
                    {
                        "limbu": "ᤋ",
                        "latin": "Ta"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤏ",
                        "latin": "Na"
                    },
                    {
                        "limbu": "ᤢ",
                        "latin": "-u",
                        "svgId": "m_u"
                    }
                ]
            },
            {
                "id": "wb35_hari",
                "emoji": "👨",
                "english": "Name → हरि (Hari)",
                "nepali": "नेपाली नाम: हरि (ह + र + ि)",
                "wordLimbu": "ᤜᤖᤡ",
                "wordLatin": "Hari",
                "latin": "Hari",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤜ",
                        "latin": "Ha"
                    },
                    {
                        "limbu": "ᤖ",
                        "latin": "Ra"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤗ",
                        "latin": "La"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ]
            },
            {
                "id": "wb35_gita",
                "emoji": "👩",
                "english": "Name → गीता (Gita)",
                "nepali": "नेपाली नाम: गीता (ग + ि + त + ा)",
                "wordLimbu": "ᤃᤡᤋᤠ",
                "wordLatin": "Gita",
                "latin": "Gita",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤃ",
                        "latin": "Ga"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    },
                    {
                        "limbu": "ᤋ",
                        "latin": "Ta"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁ",
                        "latin": "Ka"
                    },
                    {
                        "limbu": "ᤣ",
                        "latin": "-e",
                        "svgId": "m_e"
                    }
                ]
            },
            {
                "id": "wb35_kiran",
                "emoji": "🧑",
                "english": "Name → किरण (Kiran)",
                "nepali": "नेपाली नाम: किरण (क + ि + र + न्)",
                "wordLimbu": "ᤁᤡᤖᤴ",
                "wordLatin": "Kiran",
                "latin": "Kiran",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤁ",
                        "latin": "Ka"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    },
                    {
                        "limbu": "ᤖ",
                        "latin": "Ra"
                    },
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤷ",
                        "latin": "-r",
                        "svgId": "c_r"
                    },
                    {
                        "limbu": "ᤐ",
                        "latin": "Pa"
                    }
                ]
            },
            {
                "id": "wb35_suman",
                "emoji": "🧑",
                "english": "Name → सुमन (Suman)",
                "nepali": "नेपाली नाम: सुमन (स + ु + म + न्)",
                "wordLimbu": "ᤛᤢᤔᤴ",
                "wordLatin": "Suman",
                "latin": "Suman",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    },
                    {
                        "limbu": "ᤢ",
                        "latin": "-u",
                        "svgId": "m_u"
                    },
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    },
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    },
                    {
                        "limbu": "ᤏ",
                        "latin": "Na"
                    }
                ]
            },
            {
                "id": "wb35_kamal",
                "emoji": "👨",
                "english": "Name → कमल (Kamal)",
                "nepali": "नेपाली नाम: कमल (क + म + ल्)",
                "wordLimbu": "ᤁᤔᤸ",
                "wordLatin": "Kamal",
                "latin": "Kamal",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤁ",
                        "latin": "Ka"
                    },
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    },
                    {
                        "limbu": "ᤸ",
                        "latin": "-l",
                        "svgId": "c_l"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤷ",
                        "latin": "-r",
                        "svgId": "c_r"
                    },
                    {
                        "limbu": "ᤗ",
                        "latin": "La"
                    }
                ]
            },
            {
                "id": "wb35_nisha",
                "emoji": "👩",
                "english": "Name → निशा (Nisha)",
                "nepali": "नेपाली नाम: निशा (न + ि + श + ा)",
                "wordLimbu": "ᤏᤡᤙᤠ",
                "wordLatin": "Nisha",
                "latin": "Nisha",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤏ",
                        "latin": "Na"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    },
                    {
                        "limbu": "ᤙ",
                        "latin": "Sha"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    },
                    {
                        "limbu": "ᤥ",
                        "latin": "-o",
                        "svgId": "m_o"
                    }
                ]
            }
        ],
        "levelNum": 35
    },
    {
        "chapter": 7,
        "type": "trace",
        "title": "People Names IV: Anita, Sunita…",
        "icon": "👩",
        "letterIds": [
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja"
        ],
        "levelNum": 36
    },
    {
        "chapter": 7,
        "type": "trace",
        "title": "People Names V: Deepa, Bikash…",
        "icon": "🌟",
        "letterIds": [
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish"
        ],
        "levelNum": 37
    },
    {
        "chapter": 7,
        "type": "trace",
        "title": "People Names VI: Prakash, Prem…",
        "icon": "📜",
        "letterIds": [
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika"
        ],
        "levelNum": 38
    },
    {
        "chapter": 7,
        "type": "tiles",
        "mode": "wordBuilder",
        "isNepaliPractice": true,
        "title": "Build Names II: Maya, Ramesh, Prem",
        "icon": "🛠️",
        "xpReward": 120,
        "items": [
            {
                "id": "wb39_maya",
                "emoji": "👩",
                "english": "Name → माया (Maya)",
                "nepali": "नेपाली नाम: माया (म + ा + य + ा)",
                "wordLimbu": "ᤔᤠᤕᤠ",
                "wordLatin": "Maya",
                "latin": "Maya",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    },
                    {
                        "limbu": "ᤕ",
                        "latin": "Ya"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤖ",
                        "latin": "Ra"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    }
                ]
            },
            {
                "id": "wb39_ramesh",
                "emoji": "👨",
                "english": "Name → रमेश (Ramesh)",
                "nepali": "नेपाली नाम: रमेश (र + म + े + श)",
                "wordLimbu": "ᤖᤔᤣᤙ",
                "wordLatin": "Ramesh",
                "latin": "Ramesh",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤖ",
                        "latin": "Ra"
                    },
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    },
                    {
                        "limbu": "ᤣ",
                        "latin": "-e",
                        "svgId": "m_e"
                    },
                    {
                        "limbu": "ᤙ",
                        "latin": "Sha"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    },
                    {
                        "limbu": "ᤥ",
                        "latin": "-o",
                        "svgId": "m_o"
                    }
                ]
            },
            {
                "id": "wb39_mohan",
                "emoji": "👨",
                "english": "Name → मोहन (Mohan)",
                "nepali": "नेपाली नाम: मोहन (म + ो + ह + न्)",
                "wordLimbu": "ᤔᤥᤜᤴ",
                "wordLatin": "Mohan",
                "latin": "Mohan",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤔ",
                        "latin": "Ma"
                    },
                    {
                        "limbu": "ᤥ",
                        "latin": "-o",
                        "svgId": "m_o"
                    },
                    {
                        "limbu": "ᤜ",
                        "latin": "Ha"
                    },
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    },
                    {
                        "limbu": "ᤣ",
                        "latin": "-e",
                        "svgId": "m_e"
                    }
                ]
            },
            {
                "id": "wb39_anita",
                "emoji": "👩",
                "english": "Name → अनिता (Anita)",
                "nepali": "नेपाली नाम: अनिता (अ + न + ि + त + ा)",
                "wordLimbu": "ᤀᤏᤡᤋᤠ",
                "wordLatin": "Anita",
                "latin": "Anita",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤀ",
                        "latin": "A"
                    },
                    {
                        "limbu": "ᤏ",
                        "latin": "Na"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    },
                    {
                        "limbu": "ᤋ",
                        "latin": "Ta"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    },
                    {
                        "limbu": "ᤢ",
                        "latin": "-u",
                        "svgId": "m_u"
                    }
                ]
            },
            {
                "id": "wb39_puja",
                "emoji": "👩",
                "english": "Name → पुजा (Puja)",
                "nepali": "नेपाली नाम: पुजा (प + ु + ज + ा)",
                "wordLimbu": "ᤐᤢᤈᤠ",
                "wordLatin": "Puja",
                "latin": "Puja",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤐ",
                        "latin": "Pa"
                    },
                    {
                        "limbu": "ᤢ",
                        "latin": "-u",
                        "svgId": "m_u"
                    },
                    {
                        "limbu": "ᤈ",
                        "latin": "Ja"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤡ",
                        "latin": "-i",
                        "svgId": "m_i"
                    }
                ]
            },
            {
                "id": "wb39_sagar",
                "emoji": "👨",
                "english": "Name → सागर (Sagar)",
                "nepali": "नेपाली नाम: सागर (स + ा + ग + र्)",
                "wordLimbu": "ᤛᤠᤃᤷ",
                "wordLatin": "Sagar",
                "latin": "Sagar",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    },
                    {
                        "limbu": "ᤃ",
                        "latin": "Ga"
                    },
                    {
                        "limbu": "ᤷ",
                        "latin": "-r",
                        "svgId": "c_r"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤸ",
                        "latin": "-l",
                        "svgId": "c_l"
                    },
                    {
                        "limbu": "ᤄ",
                        "latin": "Gha"
                    }
                ]
            },
            {
                "id": "wb39_prem",
                "emoji": "👨",
                "english": "Name → प्रेम (Prem)",
                "nepali": "नेपाली नाम: प्रेम (प्र + े + म्)",
                "wordLimbu": "ᤐᤪᤣᤶ",
                "wordLatin": "Prem",
                "latin": "Prem",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤐᤪ",
                        "latin": "Pra"
                    },
                    {
                        "limbu": "ᤣ",
                        "latin": "-e",
                        "svgId": "m_e"
                    },
                    {
                        "limbu": "ᤶ",
                        "latin": "-m",
                        "svgId": "c_m"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤐ",
                        "latin": "Pa"
                    },
                    {
                        "limbu": "ᤴ",
                        "latin": "-n",
                        "svgId": "c_n"
                    }
                ]
            },
            {
                "id": "wb39_prakash",
                "emoji": "👨",
                "english": "Name → प्रकाश (Prakash)",
                "nepali": "नेपाली नाम: प्रकाश (प्र + क + ा + श)",
                "wordLimbu": "ᤐᤪᤁᤠᤙ",
                "wordLatin": "Prakash",
                "latin": "Prakash",
                "isWordBuilder": true,
                "isNepaliPractice": true,
                "tiles": [
                    {
                        "limbu": "ᤐᤪ",
                        "latin": "Pra"
                    },
                    {
                        "limbu": "ᤁ",
                        "latin": "Ka"
                    },
                    {
                        "limbu": "ᤠ",
                        "latin": "-aa",
                        "svgId": "m_aa"
                    },
                    {
                        "limbu": "ᤙ",
                        "latin": "Sha"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤖ",
                        "latin": "Ra"
                    },
                    {
                        "limbu": "ᤛ",
                        "latin": "Sa"
                    }
                ]
            }
        ],
        "levelNum": 39
    },
    {
        "chapter": 7,
        "type": "quiz",
        "title": "Full Names Test: Read All 48 Names",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 130,
        "poolIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina",
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj",
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja",
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish",
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika"
        ],
        "levelNum": 40
    },
    {
        "chapter": 7,
        "type": "quiz",
        "title": "7s Speed Read: Everyday Names I",
        "icon": "⏱️",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "timeLimitSec": 7,
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 125,
        "poolIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina",
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj"
        ],
        "levelNum": 41
    },
    {
        "chapter": 7,
        "type": "quiz",
        "title": "7s Speed Read: Everyday Names II",
        "icon": "⏱️",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "timeLimitSec": 7,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 130,
        "poolIds": [
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja"
        ],
        "levelNum": 42
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "7s Speed Reverse: Match Nepali Names",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "isWordQuiz": true,
        "timeLimitSec": 7,
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 135,
        "poolIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina",
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita"
        ],
        "levelNum": 43
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "6s Speed Read: Chuk-sak Ending Names",
        "icon": "⚡",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "timeLimitSec": 6,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 140,
        "poolIds": [
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj",
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan"
        ],
        "levelNum": 44
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "6s Speed Read: Cultural & Ektum Names",
        "icon": "⚡",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "timeLimitSec": 6,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 145,
        "poolIds": [
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish",
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika"
        ],
        "levelNum": 45
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "6s Speed Reverse: All Names Mix",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "isWordQuiz": true,
        "timeLimitSec": 6,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 150,
        "poolIds": [
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja",
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish",
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika"
        ],
        "levelNum": 46
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "6s Blitz: Syllables, Marks & Names",
        "icon": "🌀",
        "isBoss": true,
        "quizMode": "forward",
        "timeLimitSec": 6,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 155,
        "poolIds": [
            "ka_aa",
            "cha_i",
            "pa_o",
            "ma_u",
            "ta_e",
            "na_ai",
            "ya_au",
            "sa_ae",
            "cjk_ka_c_k",
            "cjk_pa_c_n",
            "cjk_ma_c_p",
            "cjk_sa_c_l",
            "cek_cha_e_ya",
            "cek_pa_e_ra",
            "cek_ma_k_muphreng",
            "cek_na_k_sai",
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina"
        ],
        "levelNum": 47
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "5s Lightning: All 48 Nepali Names",
        "icon": "⚡",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "timeLimitSec": 5,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 165,
        "poolIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina",
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj",
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja",
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish",
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika"
        ],
        "levelNum": 48
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "5s Lightning Reverse: All Nepali Names",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "isWordQuiz": true,
        "timeLimitSec": 5,
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 175,
        "poolIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina",
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj",
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja",
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish",
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika"
        ],
        "levelNum": 49
    },
    {
        "chapter": 8,
        "type": "quiz",
        "title": "Milestone 50: 5s Master Name Reader",
        "icon": "🏆",
        "isBoss": true,
        "quizMode": "forward",
        "isWordQuiz": true,
        "timeLimitSec": 5,
        "questionCount": 15,
        "passThreshold": 70,
        "xpReward": 220,
        "poolIds": [
            "w32_ram",
            "w32_sita",
            "w32_hari",
            "w32_gita",
            "w32_maya",
            "w32_raju",
            "w32_rita",
            "w32_mina",
            "w33_ramesh",
            "w33_mahesh",
            "w33_suresh",
            "w33_ganesh",
            "w33_mohan",
            "w33_gopal",
            "w33_kailash",
            "w33_saroj",
            "w34_kiran",
            "w34_suman",
            "w34_nabin",
            "w34_kamal",
            "w34_bimal",
            "w34_dipak",
            "w34_sagar",
            "w34_rajan",
            "w36_anita",
            "w36_sunita",
            "w36_sarita",
            "w36_kabita",
            "w36_sabita",
            "w36_bimala",
            "w36_nisha",
            "w36_puja",
            "w37_aasha",
            "w37_deepa",
            "w37_rekha",
            "w37_manisha",
            "w37_sharmila",
            "w37_sujan",
            "w37_bikash",
            "w37_manish",
            "w38_prakash",
            "w38_prem",
            "w38_prativa",
            "w38_khem",
            "w38_bhim",
            "w38_dhan",
            "w38_srijana",
            "w38_tika",
            "np_pani",
            "np_ghar",
            "np_gham",
            "np_phul",
            "np_nam",
            "np_kam",
            "np_hat",
            "np_man",
            "np_din",
            "np_sathi",
            "np_bhat",
            "np_chiya",
            "np_jun",
            "np_tara",
            "np_mato",
            "np_pyar"
        ],
        "levelNum": 50
    },
    {
        "chapter": 9,
        "type": "trace",
        "title": "Chuk-sak Finals I (-k–-n)",
        "icon": "ᤰ",
        "letterIds": [
            "c_k",
            "c_ng",
            "c_t",
            "c_n"
        ],
        "levelNum": 51
    },
    {
        "chapter": 9,
        "type": "trace",
        "title": "Chuk-sak Finals II (-p–-l)",
        "icon": "ᤵ",
        "letterIds": [
            "c_p",
            "c_m",
            "c_r",
            "c_l"
        ],
        "levelNum": 52
    },
    {
        "chapter": 9,
        "type": "saknam",
        "title": "Chuk-sak Half Letters Trial",
        "icon": "ᤱ",
        "showChukBanner": true,
        "xpReward": 95,
        "items": [
            {
                "fullLetter": "ᤁ",
                "halfLetter": "ᤰ",
                "devaHalf": "क्",
                "fullDeva": "क",
                "latinName": "Chuk-k",
                "fontKey": "Z = ट",
                "badge": "✨ ᤁ = ᤰ • चुक् (क्) आधा अक्षर",
                "instruction": "Half-Letter क् (Chuk-k): ᤁ (Ka) ➔ ᤰ (क्)",
                "targetDeva": "यक् (Yak)",
                "targetLatin": "Ya (ᤕ) + Chuk-k (ᤰ)",
                "ruleTitle": "ᤁ (Ka) ➔ ᤰ (क्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤁ becomes half letter ᤰ (चुक्-साक्). Example: ᤕ (Ya) + ᤰ (-k) = ᤕᤰ (Yak in Yakthung). Book font key: Z = ट.",
                "answer": "ᤕᤰ",
                "options": [
                    {
                        "limbu": "ᤕᤰ",
                        "label": "Yak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤕᤱ",
                        "label": "Yang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤕᤶ",
                        "label": "Yam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤕᤳ",
                        "label": "Yat (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤅ",
                "halfLetter": "ᤱ",
                "devaHalf": "ङ्",
                "fullDeva": "ङ",
                "latinName": "Chuk-ng",
                "fontKey": "उ° = ०",
                "badge": "✨ ᤅ = ᤱ • चुक् (ङ्) आधा अक्षर",
                "instruction": "Half-Letter ङ् (Chuk-ng): ᤅ (Nga) ➔ ᤱ (ङ्)",
                "targetDeva": "थुङ् (Thung)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-ng (ᤱ)",
                "ruleTitle": "ᤅ (Nga) ➔ ᤱ (ङ्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤅ becomes half letter ᤱ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤱ (-ng) = ᤌᤢᤱ (Thung). Book font key: उ° = ०.",
                "answer": "ᤌᤢᤱ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤵ",
                        "label": "Thup (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤋ",
                "halfLetter": "ᤳ",
                "devaHalf": "त्",
                "fullDeva": "त",
                "latinName": "Chuk-t",
                "fontKey": "३ = ⌒",
                "badge": "✨ ᤋ = ᤳ • चुक् (त्) आधा अक्षर",
                "instruction": "Half-Letter त् (Chuk-t): ᤋ (Ta) ➔ ᤳ (त्)",
                "targetDeva": "नेत् (Net - Two / ᥈)",
                "targetLatin": "Ne (ᤏᤣ) + Chuk-t (ᤳ)",
                "ruleTitle": "ᤋ (Ta) ➔ ᤳ (त्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤋ becomes half letter ᤳ (चुक्-साक्). Example: ᤏᤣ (Ne) + ᤳ (-t) = ᤏᤣᤳ (Net = 2). Book font key: ३ = ⌒.",
                "answer": "ᤏᤣᤳ",
                "options": [
                    {
                        "limbu": "ᤏᤣᤳ",
                        "label": "Net (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤏᤣᤰ",
                        "label": "Nek (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤏᤣᤵ",
                        "label": "Nep (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤏᤣᤶ",
                        "label": "Nem (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤏ",
                "halfLetter": "ᤴ",
                "devaHalf": "न्",
                "fullDeva": "न",
                "latinName": "Chuk-n",
                "fontKey": "न = ᤴ",
                "badge": "✨ ᤏ = ᤴ • चुक् (न्) आधा अक्षर",
                "instruction": "Half-Letter न् (Chuk-n): ᤏ (Na) ➔ ᤴ (न्)",
                "targetDeva": "पान् (Pan - Word / Language)",
                "targetLatin": "Paa (ᤐᤠ) + Chuk-n (ᤴ)",
                "ruleTitle": "ᤏ (Na) ➔ ᤴ (न्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤏ becomes half letter ᤴ (चुक्-साक्). Example: ᤐᤠ (Paa) + ᤴ (-n) = ᤐᤠᤴ (Pan in Yakthung Pan).",
                "answer": "ᤐᤠᤴ",
                "options": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "label": "Pan (ᤴ = न्)"
                    },
                    {
                        "limbu": "ᤐᤠᤳ",
                        "label": "Pat (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤐᤠᤰ",
                        "label": "Pak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤐᤠᤱ",
                        "label": "Pang (ᤱ = ङ्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤐ",
                "halfLetter": "ᤵ",
                "devaHalf": "प्",
                "fullDeva": "प",
                "latinName": "Chuk-p",
                "fontKey": "w = ч",
                "badge": "✨ ᤐ = ᤵ • चुक् (प्) आधा अक्षर",
                "instruction": "Half-Letter प् (Chuk-p): ᤐ (Pa) ➔ ᤵ (प्)",
                "targetDeva": "थिप् (Thip - Zero / ᥆)",
                "targetLatin": "Thi (ᤌᤡ) + Chuk-p (ᤵ)",
                "ruleTitle": "ᤐ (Pa) ➔ ᤵ (प्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤐ becomes half letter ᤵ (चुक्-साक्). Example: ᤌᤡ (Thi) + ᤵ (-p) = ᤌᤡᤵ (Thip = 0). Book font key: w = ч.",
                "answer": "ᤌᤡᤵ",
                "options": [
                    {
                        "limbu": "ᤌᤡᤰ",
                        "label": "Thik (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤌᤡᤵ",
                        "label": "Thip (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤡᤱ",
                        "label": "Thing (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤡᤳ",
                        "label": "Thit (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤔ",
                "halfLetter": "ᤶ",
                "devaHalf": "म्",
                "fullDeva": "म",
                "latinName": "Chuk-m",
                "fontKey": "य = ५",
                "badge": "✨ ᤔ = ᤶ • चुक् (म्) आधा अक्षर",
                "instruction": "Half-Letter म् (Chuk-m): ᤔ (Ma) ➔ ᤶ (म्)",
                "targetDeva": "काम् (Kam - Friend)",
                "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
                "ruleTitle": "ᤔ (Ma) ➔ ᤶ (म्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤔ becomes half letter ᤶ (चुक्-साक्). Example: ᤁᤠ (Kaa) + ᤶ (-m) = ᤁᤠᤶ (Kam = Friend). Book font key: य = ५.",
                "answer": "ᤁᤠᤶ",
                "options": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤁᤠᤱ",
                        "label": "Kang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤁᤠᤰ",
                        "label": "Kak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤁᤠᤵ",
                        "label": "Kap (ᤵ = प्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤖ",
                "halfLetter": "ᤷ",
                "devaHalf": "र्",
                "fullDeva": "र",
                "latinName": "Chuk-r",
                "fontKey": "र = ,",
                "badge": "✨ ᤖ = ᤷ • चुक् (र्) आधा अक्षर",
                "instruction": "Half-Letter र् (Chuk-r): ᤖ (Ra) ➔ ᤷ (Chuk-r)",
                "targetDeva": "सर् (Sar)",
                "targetLatin": "Sa (ᤛ) + Chuk-r (ᤷ)",
                "ruleTitle": "ᤖ (Ra) ➔ ᤷ (र्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤖ becomes half letter ᤷ (चुक्-साक्). Example: ᤛ (Sa) + ᤷ (-r) = ᤛᤷ (Sar). Book font key: र = ,.",
                "answer": "ᤛᤷ",
                "options": [
                    {
                        "limbu": "ᤛᤷ",
                        "label": "Sar (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤛᤸ",
                        "label": "Sal (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤛᤳ",
                        "label": "Sat (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤛᤶ",
                        "label": "Sam (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤗ",
                "halfLetter": "ᤸ",
                "devaHalf": "ल्",
                "fullDeva": "ल",
                "latinName": "Chuk-l",
                "fontKey": "u = प",
                "badge": "✨ ᤗ = ᤸ • चुक् (ल्) आधा अक्षर",
                "instruction": "Half-Letter ल् (Chuk-l): ᤗ (La) ➔ ᤸ (Chuk-l)",
                "targetDeva": "थुल् (Thul)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-l (ᤸ)",
                "ruleTitle": "ᤗ (La) ➔ ᤸ (ल्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤗ becomes half letter ᤸ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤸ (-l) = ᤌᤢᤸ (Thul). Book font key: u = प.",
                "answer": "ᤌᤢᤸ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤰ",
                        "label": "Thuk (ᤰ = क्)"
                    }
                ]
            }
        ],
        "levelNum": 53
    },
    {
        "chapter": 9,
        "type": "saknam",
        "title": "Ektum & Kusek Sound Marks",
        "icon": "ᤆᤩᤠ",
        "xpReward": 95,
        "items": [
            {
                "badge": "✨ Ektum-sak • Conjunct -ya (एक्टुम-या)",
                "instruction": "Select Subjoined -ya Cluster (ᤩ)",
                "targetDeva": "च्या (Chya)",
                "targetLatin": "Cha + Ektum-ya (ᤩ) + Amma",
                "ruleTitle": "Cha (ᤆ) + Ektum-ya (ᤩ) + ᤠ = ᤆᤩᤠ",
                "ruleDesc": "First syllable of the sacred Phedape drum \"Chyabrung\" (ᤆᤩᤠᤒᤪᤢᤱ).",
                "answer": "ᤆᤩᤠ",
                "options": [
                    {
                        "limbu": "ᤆᤩᤠ",
                        "label": "Chya (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤆᤪᤠ",
                        "label": "Chra (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "label": "Chwa (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "label": "Chaa (plain)"
                    }
                ]
            },
            {
                "badge": "✨ Ektum-sak • Conjunct -ra (एक्टुम-रा)",
                "instruction": "Select Subjoined -ra Cluster (ᤪ)",
                "targetDeva": "ब्रु (Bru)",
                "targetLatin": "Ba + Ektum-ra (ᤪ) + Uksu",
                "ruleTitle": "Ba (ᤒ) + Ektum-ra (ᤪ) + ᤢ = ᤒᤪᤢ",
                "ruleDesc": "Second syllable of the traditional drum \"Chyabrung\" (ᤆᤩᤠᤒᤪᤢᤱ).",
                "answer": "ᤒᤪᤢ",
                "options": [
                    {
                        "limbu": "ᤒᤪᤢ",
                        "label": "Bru (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤒᤩᤢ",
                        "label": "Byu (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤒᤫᤢ",
                        "label": "Bwu (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤒᤢ",
                        "label": "Bu (plain)"
                    }
                ]
            },
            {
                "badge": "✨ Ektum-sak • Conjunct -wa (एक्टुम-वा)",
                "instruction": "Select Subjoined -wa Cluster (ᤫ)",
                "targetDeva": "क्वा (Kwa)",
                "targetLatin": "Ka + Ektum-wa (ᤫ) + Amma",
                "ruleTitle": "Ka (ᤁ) + Ektum-wa (ᤫ) + ᤠ = ᤁᤫᤠ",
                "ruleDesc": "Forms labialized consonant clusters like Kwa and Chwa.",
                "answer": "ᤁᤫᤠ",
                "options": [
                    {
                        "limbu": "ᤁᤫᤠ",
                        "label": "Kwa (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤁᤪᤠ",
                        "label": "Kra (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤁᤩᤠ",
                        "label": "Kya (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Kaa (plain)"
                    }
                ]
            },
            {
                "badge": "✨ Kusek-sak • Muphreng Glottal Stop (मुफ्रेङ्)",
                "instruction": "Identify Muphreng Mark (᤹)",
                "targetDeva": "कः (Kaʼ)",
                "targetLatin": "Ka + Muphreng (᤹)",
                "ruleTitle": "Muphreng Glottal Stop (᤹)",
                "ruleDesc": "Creates a sharp glottal check / abrupt syllable cutoff characteristic of Limbu.",
                "answer": "ᤁ᤹",
                "options": [
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤁᤶ",
                        "label": "Chuk-m (ᤶ)"
                    }
                ]
            },
            {
                "badge": "✨ Kusek-sak • Kemphreng Sustained Tone (केम्फ्रेङ्)",
                "instruction": "Identify Kemphreng Length Mark (᤺)",
                "targetDeva": "काː (Kaa:)",
                "targetLatin": "Ka + Amma + Kemphreng (᤺)",
                "ruleTitle": "Kemphreng Vowel Lengthener (᤺)",
                "ruleDesc": "Lengthens and sustains the vowel tone in spoken Phedape Limbu.",
                "answer": "ᤁᤠ᤺",
                "options": [
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Amma (ᤠ)"
                    }
                ]
            },
            {
                "badge": "✨ Kusek-sak • Sa-i Pure Consonant Killer (स-इ)",
                "instruction": "Identify Sa-i Halanta Mark (᤻)",
                "targetDeva": "क् (K)",
                "targetLatin": "Ka + Sa-i (᤻)",
                "ruleTitle": "Sa-i Halanta Mark (᤻)",
                "ruleDesc": "Kills the inherent \"a\" vowel to leave a pure bare consonant sound.",
                "answer": "ᤁ᤻",
                "options": [
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Sa-i (᤻ Halanta)"
                    },
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "ᤁᤰ",
                        "label": "Chuk-k (ᤰ)"
                    },
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Kemphreng (᤺)"
                    }
                ]
            }
        ],
        "levelNum": 54
    },
    {
        "chapter": 9,
        "type": "trace",
        "title": "Closed Syllables I",
        "icon": "ᤕᤰ",
        "letterIds": [
            "w_kak",
            "w_kang",
            "w_yak",
            "w_pan",
            "w_kam",
            "w_thung"
        ],
        "levelNum": 55
    },
    {
        "chapter": 9,
        "type": "trace",
        "title": "Closed Syllables II",
        "icon": "ᤌᤢᤵ",
        "letterIds": [
            "w_thup",
            "w_yam",
            "w_thur",
            "w_pal",
            "w_chya",
            "w_bru"
        ],
        "levelNum": 56
    },
    {
        "chapter": 9,
        "type": "saknam",
        "title": "Boss: Matras & Marks Trial",
        "icon": "👑",
        "isBoss": true,
        "passThreshold": 70,
        "xpReward": 120,
        "items": [
            {
                "badge": "👑 Boss Quiz • Question 1/10",
                "instruction": "Which mark creates the long \"aa\" sound in \"ᤁᤠ\" (Kaa)?",
                "targetDeva": "आम्मा (Amma)",
                "targetLatin": "Amma Matra (ᤠ)",
                "ruleTitle": "Amma Matra (ᤠ)",
                "ruleDesc": "Amma adds the primary long \"aa\" vowel to any consonant.",
                "answer": "ᤠ",
                "options": [
                    {
                        "limbu": "ᤠ",
                        "label": "Amma (ᤠ)"
                    },
                    {
                        "limbu": "ᤡ",
                        "label": "Iksu (ᤡ)"
                    },
                    {
                        "limbu": "ᤢ",
                        "label": "Uksu (ᤢ)"
                    },
                    {
                        "limbu": "ᤣ",
                        "label": "Ettu (ᤣ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 2/10",
                "instruction": "Identify the greeting \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ) opening syllable \"Se\":",
                "targetDeva": "से (Se)",
                "targetLatin": "Sa (ᤛ) + Ettu (ᤣ)",
                "ruleTitle": "Sa + Ettu = ᤛᤣ",
                "ruleDesc": "Ettu (ᤣ) creates the \"e\" vowel sound.",
                "answer": "ᤛᤣ",
                "options": [
                    {
                        "limbu": "ᤛᤣ",
                        "label": "Se (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤛᤤ",
                        "label": "Sai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤛᤥ",
                        "label": "So (Tumo ᤥ)"
                    },
                    {
                        "limbu": "ᤛᤢ",
                        "label": "Su (Uksu ᤢ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 3/10",
                "instruction": "Select the Limbu open vowel \"ae\" mark (Pechwa):",
                "targetDeva": "पेच्व (Pechwa)",
                "targetLatin": "Pechwa Mark (ᤧ)",
                "ruleTitle": "Pechwa Matra (ᤧ)",
                "ruleDesc": "Distinctive to Limbu orthography for open \"ae\" pronunciation.",
                "answer": "ᤁᤧ",
                "options": [
                    {
                        "limbu": "ᤁᤧ",
                        "label": "Kae (Pechwa ᤧ)"
                    },
                    {
                        "limbu": "ᤁᤣ",
                        "label": "Ke (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤁᤤ",
                        "label": "Kai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤁᤥ",
                        "label": "Ko (Tumo ᤥ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 4/10",
                "instruction": "Which Chuk-sak subjoined final is used in \"Yak\" (ᤕᤰ)?",
                "targetDeva": "चुक्-क (Final -k)",
                "targetLatin": "Subjoined -k (ᤰ)",
                "ruleTitle": "Chuk-k (ᤰ)",
                "ruleDesc": "Subjoined small -k final consonant.",
                "answer": "ᤰ",
                "options": [
                    {
                        "limbu": "ᤰ",
                        "label": "Final -k (ᤰ)"
                    },
                    {
                        "limbu": "ᤱ",
                        "label": "Final -ng (ᤱ)"
                    },
                    {
                        "limbu": "ᤳ",
                        "label": "Final -t (ᤳ)"
                    },
                    {
                        "limbu": "ᤵ",
                        "label": "Final -p (ᤵ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 5/10",
                "instruction": "Identify the final nasal mark in \"Thung\" (ᤌᤢᤱ):",
                "targetDeva": "चुक्-ङ (Final -ng)",
                "targetLatin": "Subjoined -ng (ᤱ)",
                "ruleTitle": "Chuk-ng (ᤱ)",
                "ruleDesc": "Produces the velar nasal final in \"Yakthung\".",
                "answer": "ᤱ",
                "options": [
                    {
                        "limbu": "ᤱ",
                        "label": "Final -ng (ᤱ)"
                    },
                    {
                        "limbu": "ᤶ",
                        "label": "Final -m (ᤶ)"
                    },
                    {
                        "limbu": "ᤰ",
                        "label": "Final -k (ᤰ)"
                    },
                    {
                        "limbu": "ᤸ",
                        "label": "Final -l (ᤸ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 6/10",
                "instruction": "Select the conjunct -ya (Ektum-ya) in \"Chya\":",
                "targetDeva": "च्या (Chya)",
                "targetLatin": "Cha + Ektum-ya (ᤩ) + Amma",
                "ruleTitle": "Ektum-ya (ᤩ)",
                "ruleDesc": "Subjoined -ya cluster for Chyabrung drum.",
                "answer": "ᤆᤩᤠ",
                "options": [
                    {
                        "limbu": "ᤆᤩᤠ",
                        "label": "Chya (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤆᤪᤠ",
                        "label": "Chra (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "label": "Chwa (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "label": "Chaa (plain)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 7/10",
                "instruction": "Identify the Muphreng Glottal Stop mark:",
                "targetDeva": "मुफ्रेङ् (Muphreng)",
                "targetLatin": "Muphreng Check (᤹)",
                "ruleTitle": "Muphreng (᤹)",
                "ruleDesc": "Abrupt glottal stop mark in Limbu speech.",
                "answer": "᤹",
                "options": [
                    {
                        "limbu": "᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤶ",
                        "label": "Chuk-m (ᤶ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 8/10",
                "instruction": "Which mark lengthens vowel duration (Kemphreng)?",
                "targetDeva": "केम्फ्रेङ् (Kemphreng)",
                "targetLatin": "Kemphreng (᤺)",
                "ruleTitle": "Kemphreng Sustained Tone (᤺)",
                "ruleDesc": "Sustained tone lengthener.",
                "answer": "᤺",
                "options": [
                    {
                        "limbu": "᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤠ",
                        "label": "Amma (ᤠ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 9/10",
                "instruction": "How do you write \"Kam\" (Friend) with final -m?",
                "targetDeva": "काम् (Kam)",
                "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
                "ruleTitle": "Ka + Amma + Chuk-m = ᤁᤠᤶ",
                "ruleDesc": "Root word for friend / companion.",
                "answer": "ᤁᤠᤶ",
                "options": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (-m ᤶ)"
                    },
                    {
                        "limbu": "ᤁᤠᤱ",
                        "label": "Kang (-ng ᤱ)"
                    },
                    {
                        "limbu": "ᤁᤠᤰ",
                        "label": "Kak (-k ᤰ)"
                    },
                    {
                        "limbu": "ᤁᤠᤳ",
                        "label": "Kat (-t ᤳ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 10/10",
                "instruction": "What is the role of Sa-i mark (᤻)?",
                "targetDeva": "स-इ हलन्त (Sa-i)",
                "targetLatin": "Halanta Consonant Killer (᤻)",
                "ruleTitle": "Sa-i Halanta (᤻)",
                "ruleDesc": "Cancels the inherent vowel to form pure consonant.",
                "answer": "ᤁ᤻",
                "options": [
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Pure Consonant (Sa-i ᤻)"
                    },
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Glottal Stop (Muphreng ᤹)"
                    },
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Long Vowel (Kemphreng ᤺)"
                    },
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Amma Vowel (ᤠ)"
                    }
                ]
            },
            {
                "fullLetter": "ᤁ",
                "halfLetter": "ᤰ",
                "devaHalf": "क्",
                "fullDeva": "क",
                "latinName": "Chuk-k",
                "fontKey": "Z = ट",
                "badge": "👑 Level 17 • Half-Letter Chuk-k",
                "instruction": "Half-Letter क् (Chuk-k): ᤁ (Ka) ➔ ᤰ (क्)",
                "targetDeva": "यक् (Yak)",
                "targetLatin": "Ya (ᤕ) + Chuk-k (ᤰ)",
                "ruleTitle": "ᤁ (Ka) ➔ ᤰ (क्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤁ becomes half letter ᤰ (चुक्-साक्). Example: ᤕ (Ya) + ᤰ (-k) = ᤕᤰ (Yak in Yakthung). Book font key: Z = ट.",
                "answer": "ᤕᤰ",
                "options": [
                    {
                        "limbu": "ᤕᤰ",
                        "label": "Yak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤕᤱ",
                        "label": "Yang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤕᤶ",
                        "label": "Yam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤕᤳ",
                        "label": "Yat (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤅ",
                "halfLetter": "ᤱ",
                "devaHalf": "ङ्",
                "fullDeva": "ङ",
                "latinName": "Chuk-ng",
                "fontKey": "उ° = ०",
                "badge": "👑 Level 17 • Half-Letter Chuk-ng",
                "instruction": "Half-Letter ङ् (Chuk-ng): ᤅ (Nga) ➔ ᤱ (ङ्)",
                "targetDeva": "थुङ् (Thung)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-ng (ᤱ)",
                "ruleTitle": "ᤅ (Nga) ➔ ᤱ (ङ्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤅ becomes half letter ᤱ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤱ (-ng) = ᤌᤢᤱ (Thung). Book font key: उ° = ०.",
                "answer": "ᤌᤢᤱ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤵ",
                        "label": "Thup (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤋ",
                "halfLetter": "ᤳ",
                "devaHalf": "त्",
                "fullDeva": "त",
                "latinName": "Chuk-t",
                "fontKey": "३ = ⌒",
                "badge": "👑 Level 17 • Half-Letter Chuk-t",
                "instruction": "Half-Letter त् (Chuk-t): ᤋ (Ta) ➔ ᤳ (त्)",
                "targetDeva": "नेत् (Net - Two / ᥈)",
                "targetLatin": "Ne (ᤏᤣ) + Chuk-t (ᤳ)",
                "ruleTitle": "ᤋ (Ta) ➔ ᤳ (त्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤋ becomes half letter ᤳ (चुक्-साक्). Example: ᤏᤣ (Ne) + ᤳ (-t) = ᤏᤣᤳ (Net = 2). Book font key: ३ = ⌒.",
                "answer": "ᤏᤣᤳ",
                "options": [
                    {
                        "limbu": "ᤏᤣᤳ",
                        "label": "Net (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤏᤣᤰ",
                        "label": "Nek (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤏᤣᤵ",
                        "label": "Nep (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤏᤣᤶ",
                        "label": "Nem (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤏ",
                "halfLetter": "ᤴ",
                "devaHalf": "न्",
                "fullDeva": "न",
                "latinName": "Chuk-n",
                "fontKey": "न = ᤴ",
                "badge": "✨ ᤏ = ᤴ • चुक् (न्) आधा अक्षर",
                "instruction": "Half-Letter न् (Chuk-n): ᤏ (Na) ➔ ᤴ (न्)",
                "targetDeva": "पान् (Pan - Word / Language)",
                "targetLatin": "Pa (ᤐᤠ) + Chuk-n (ᤴ)",
                "ruleTitle": "ᤏ (Na) ➔ ᤴ (न्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤏ becomes half letter ᤴ (चुक्-साक्). Example: ᤐᤠ (Paa) + ᤴ (-n) = ᤐᤠᤴ (Pan in Yakthung Pan!). Book font key: न = ᤴ.",
                "answer": "ᤐᤠᤴ",
                "options": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "label": "Pan (ᤴ = न्)"
                    },
                    {
                        "limbu": "ᤐᤠᤰ",
                        "label": "Pak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤐᤠᤱ",
                        "label": "Pang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤐᤠᤳ",
                        "label": "Pat (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤐ",
                "halfLetter": "ᤵ",
                "devaHalf": "प्",
                "fullDeva": "प",
                "latinName": "Chuk-p",
                "fontKey": "w = ч",
                "badge": "👑 Level 17 • Half-Letter Chuk-p",
                "instruction": "Half-Letter प् (Chuk-p): ᤐ (Pa) ➔ ᤵ (प्)",
                "targetDeva": "थिप् (Thip - Zero / ᥆)",
                "targetLatin": "Thi (ᤌᤡ) + Chuk-p (ᤵ)",
                "ruleTitle": "ᤐ (Pa) ➔ ᤵ (प्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤐ becomes half letter ᤵ (चुक्-साक्). Example: ᤌᤡ (Thi) + ᤵ (-p) = ᤌᤡᤵ (Thip = 0). Book font key: w = ч.",
                "answer": "ᤌᤡᤵ",
                "options": [
                    {
                        "limbu": "ᤌᤡᤰ",
                        "label": "Thik (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤌᤡᤵ",
                        "label": "Thip (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤡᤱ",
                        "label": "Thing (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤡᤳ",
                        "label": "Thit (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤔ",
                "halfLetter": "ᤶ",
                "devaHalf": "म्",
                "fullDeva": "म",
                "latinName": "Chuk-m",
                "fontKey": "य = ५",
                "badge": "👑 Level 17 • Half-Letter Chuk-m",
                "instruction": "Half-Letter म् (Chuk-m): ᤔ (Ma) ➔ ᤶ (म्)",
                "targetDeva": "काम् (Kam - Friend)",
                "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
                "ruleTitle": "ᤔ (Ma) ➔ ᤶ (म्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤔ becomes half letter ᤶ (चुक्-साक्). Example: ᤁᤠ (Kaa) + ᤶ (-m) = ᤁᤠᤶ (Kam = Friend). Book font key: य = ५.",
                "answer": "ᤁᤠᤶ",
                "options": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤁᤠᤱ",
                        "label": "Kang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤁᤠᤰ",
                        "label": "Kak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤁᤠᤵ",
                        "label": "Kap (ᤵ = प्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤖ",
                "halfLetter": "ᤷ",
                "devaHalf": "र्",
                "fullDeva": "र",
                "latinName": "Chuk-r",
                "fontKey": "र = ,",
                "badge": "👑 Level 17 • Half-Letter Chuk-r",
                "instruction": "Half-Letter र् (Chuk-r): ᤖ (Ra) ➔ ᤷ (Chuk-r)",
                "targetDeva": "सर् (Sar)",
                "targetLatin": "Sa (ᤛ) + Chuk-r (ᤷ)",
                "ruleTitle": "ᤖ (Ra) ➔ ᤷ (र्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤖ becomes half letter ᤷ (चुक्-साक्). Example: ᤛ (Sa) + ᤷ (-r) = ᤛᤷ (Sar). Book font key: र = ,.",
                "answer": "ᤛᤷ",
                "options": [
                    {
                        "limbu": "ᤛᤷ",
                        "label": "Sar (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤛᤸ",
                        "label": "Sal (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤛᤳ",
                        "label": "Sat (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤛᤶ",
                        "label": "Sam (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤗ",
                "halfLetter": "ᤸ",
                "devaHalf": "ल्",
                "fullDeva": "ल",
                "latinName": "Chuk-l",
                "fontKey": "u = प",
                "badge": "👑 Level 17 • Half-Letter Chuk-l",
                "instruction": "Half-Letter ल् (Chuk-l): ᤗ (La) ➔ ᤸ (Chuk-l)",
                "targetDeva": "थुल् (Thul)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-l (ᤸ)",
                "ruleTitle": "ᤗ (La) ➔ ᤸ (ल्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤗ becomes half letter ᤸ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤸ (-l) = ᤌᤢᤸ (Thul). Book font key: u = प.",
                "answer": "ᤌᤢᤸ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤰ",
                        "label": "Thuk (ᤰ = क्)"
                    }
                ]
            }
        ],
        "levelNum": 57
    },
    {
        "chapter": 9,
        "type": "quiz",
        "title": "Reverse: Finals & Syllables",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 120,
        "poolIds": [
            "c_k",
            "c_ng",
            "c_t",
            "c_n",
            "c_p",
            "c_m",
            "c_r",
            "c_l",
            "w_yak",
            "w_pan",
            "w_kam",
            "w_thung"
        ],
        "levelNum": 58
    },
    {
        "chapter": 10,
        "type": "trace",
        "title": "Khanin: Numbers 0–5",
        "icon": "᥇",
        "letterIds": [
            "num_0",
            "num_1",
            "num_2",
            "num_3",
            "num_4",
            "num_5"
        ],
        "levelNum": 59
    },
    {
        "chapter": 10,
        "type": "trace",
        "title": "Khanin: Numbers 6–10",
        "icon": "᥇᥆",
        "letterIds": [
            "num_6",
            "num_7",
            "num_8",
            "num_9",
            "num_10"
        ],
        "levelNum": 60
    },
    {
        "chapter": 10,
        "type": "trace",
        "title": "Khanin: Teens 11–15",
        "icon": "᥇᥋",
        "letterIds": [
            "num_11",
            "num_12",
            "num_13",
            "num_14",
            "num_15"
        ],
        "levelNum": 61
    },
    {
        "chapter": 10,
        "type": "trace",
        "title": "Khanin: Tens 20–50",
        "icon": "᥈᥆",
        "letterIds": [
            "num_20",
            "num_30",
            "num_40",
            "num_50"
        ],
        "levelNum": 62
    },
    {
        "chapter": 10,
        "type": "trace",
        "title": "Khanin: 60–100 Mastery",
        "icon": "᥇᥆᥆",
        "letterIds": [
            "num_60",
            "num_70",
            "num_80",
            "num_90",
            "num_100"
        ],
        "levelNum": 63
    },
    {
        "chapter": 10,
        "type": "quiz",
        "title": "Boss: Numbers 0–100",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 12,
        "passThreshold": 70,
        "xpReward": 115,
        "poolIds": [
            "num_0",
            "num_1",
            "num_2",
            "num_3",
            "num_4",
            "num_5",
            "num_6",
            "num_7",
            "num_8",
            "num_9",
            "num_10",
            "num_11",
            "num_12",
            "num_13",
            "num_14",
            "num_15",
            "num_20",
            "num_30",
            "num_40",
            "num_50",
            "num_60",
            "num_70",
            "num_80",
            "num_90",
            "num_100"
        ],
        "levelNum": 64
    },
    {
        "chapter": 11,
        "type": "trace",
        "title": "Nature: Sun, Moon & Water",
        "icon": "ᤏᤠᤶ",
        "letterIds": [
            "v_nam",
            "v_laba",
            "v_wa",
            "v_phung",
            "v_kham"
        ],
        "levelNum": 65
    },
    {
        "chapter": 11,
        "type": "trace",
        "title": "Family & Kinship Words",
        "icon": "ᤀᤠᤶᤔᤠ",
        "letterIds": [
            "v_amma",
            "v_amba",
            "v_chhang",
            "w_kam",
            "v_yakthung"
        ],
        "levelNum": 66
    },
    {
        "chapter": 11,
        "type": "trace",
        "title": "Food, Home & Village",
        "icon": "ᤜᤡᤶ",
        "letterIds": [
            "v_cha",
            "v_sha",
            "v_him",
            "w_pan",
            "v_gam"
        ],
        "levelNum": 67
    },
    {
        "chapter": 11,
        "type": "quiz",
        "title": "Quiz: Nature & Family",
        "icon": "🌿",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 110,
        "poolIds": [
            "v_nam",
            "v_laba",
            "v_wa",
            "v_phung",
            "v_kham",
            "v_amma",
            "v_amba",
            "v_chhang",
            "w_kam",
            "v_yakthung",
            "v_cha",
            "v_sha",
            "v_him",
            "w_pan",
            "v_gam"
        ],
        "levelNum": 68
    },
    {
        "chapter": 11,
        "type": "quiz",
        "title": "Reverse: Nature & Family",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 115,
        "poolIds": [
            "v_nam",
            "v_laba",
            "v_wa",
            "v_phung",
            "v_kham",
            "v_amma",
            "v_amba",
            "v_chhang",
            "w_kam",
            "v_yakthung",
            "v_cha",
            "v_sha",
            "v_him",
            "w_pan",
            "v_gam"
        ],
        "levelNum": 69
    },
    {
        "chapter": 11,
        "type": "trace",
        "title": "Greetings & Honor Words",
        "icon": "ᤛᤣᤘᤠ",
        "letterIds": [
            "v_sewaro",
            "v_nogen",
            "v_nuba",
            "v_hang",
            "v_mang"
        ],
        "levelNum": 70
    },
    {
        "chapter": 11,
        "type": "trace",
        "title": "Culture & Heritage Words",
        "icon": "ᤛᤡᤖᤡ",
        "letterIds": [
            "v_sirijonga",
            "v_chyabrung",
            "v_mundhum",
            "v_tang",
            "v_dhan"
        ],
        "levelNum": 71
    },
    {
        "chapter": 11,
        "type": "quiz",
        "title": "Quiz: Culture & Greetings",
        "icon": "🎭",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 115,
        "poolIds": [
            "v_sewaro",
            "v_nogen",
            "v_nuba",
            "v_hang",
            "v_mang",
            "v_sirijonga",
            "v_chyabrung",
            "v_mundhum",
            "v_tang",
            "v_dhan"
        ],
        "levelNum": 72
    },
    {
        "chapter": 11,
        "type": "quiz",
        "title": "Reverse: Culture & Honor",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 10,
        "passThreshold": 70,
        "xpReward": 120,
        "poolIds": [
            "v_sewaro",
            "v_nogen",
            "v_nuba",
            "v_hang",
            "v_mang",
            "v_sirijonga",
            "v_chyabrung",
            "v_mundhum",
            "v_tang",
            "v_dhan"
        ],
        "levelNum": 73
    },
    {
        "chapter": 11,
        "type": "quiz",
        "title": "Boss: Core Vocabulary Exam",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 14,
        "passThreshold": 75,
        "xpReward": 135,
        "poolIds": [
            "v_nam",
            "v_laba",
            "v_wa",
            "v_phung",
            "v_kham",
            "v_amma",
            "v_amba",
            "v_chhang",
            "w_kam",
            "v_yakthung",
            "v_cha",
            "v_sha",
            "v_him",
            "w_pan",
            "v_gam",
            "v_sewaro",
            "v_nogen",
            "v_nuba",
            "v_hang",
            "v_mang",
            "v_sirijonga",
            "v_chyabrung",
            "v_mundhum",
            "v_tang",
            "v_dhan"
        ],
        "levelNum": 74
    },
    {
        "chapter": 12,
        "type": "tiles",
        "title": "Phrases I: Essential Greetings",
        "icon": "🙏",
        "xpReward": 100,
        "items": [
            {
                "emoji": "🙏",
                "english": "Respectful Greeting / Hello (Phedape Limbu)",
                "nepali": "नेपाली: नमस्कार / सेवारो",
                "pronounce": "Sewaro",
                "tiles": [
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "✨",
                "english": "How are you? / Are you well?",
                "nepali": "नेपाली: सन्चै हुनुहुन्छ? / के छ?",
                "pronounce": "Kusang Nuba?",
                "tiles": [
                    {
                        "limbu": "ᤁᤢᤛᤱ",
                        "latin": "Kusang"
                    },
                    {
                        "limbu": "ᤏᤢᤒᤠ",
                        "latin": "Nuba"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    }
                ]
            },
            {
                "emoji": "💚",
                "english": "I am well / Fine (Phedape)",
                "nepali": "नेपाली: मलाई सन्चै छ",
                "pronounce": "Nubaro",
                "tiles": [
                    {
                        "limbu": "ᤏᤢᤒᤠᤖᤥ",
                        "latin": "Nubaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "💐",
                "english": "Thank You / Gratitude (Nogen)",
                "nepali": "नेपाली: धन्यवाद",
                "pronounce": "Nogen",
                "tiles": [
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "latin": "Nogen"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            }
        ],
        "levelNum": 75
    },
    {
        "chapter": 12,
        "type": "tiles",
        "title": "Phrases II: Self & Family",
        "icon": "🏠",
        "xpReward": 105,
        "items": [
            {
                "emoji": "🤝",
                "english": "My Friend / Companion (Phedape)",
                "nepali": "नेपाली: मेरो साथी",
                "pronounce": "Anga Kam",
                "tiles": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤏᤠᤶ",
                        "latin": "Nam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            },
            {
                "emoji": "🏔️",
                "english": "Limbu Language (Phedape Yakthung Pan)",
                "nepali": "नेपाली: लिम्बु भाषा (फेदापे)",
                "pronounce": "Yakthung Pan",
                "tiles": [
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "latin": "Yakthung"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤑᤢᤱ",
                        "latin": "Phung"
                    },
                    {
                        "limbu": "ᤗᤠᤒᤠ",
                        "latin": "Laba"
                    }
                ]
            },
            {
                "emoji": "🏠",
                "english": "My House / My Home (Phedape)",
                "nepali": "नेपाली: मेरो घर",
                "pronounce": "Anga Him",
                "tiles": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤜᤡᤶ",
                        "latin": "Him"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ]
            },
            {
                "emoji": "👩",
                "english": "Good Mother (Phedape)",
                "nepali": "नेपाली: राम्री आमा",
                "pronounce": "Nuba Amma",
                "tiles": [
                    {
                        "limbu": "ᤏᤢᤒᤠ",
                        "latin": "Nuba"
                    },
                    {
                        "limbu": "ᤀᤠᤶᤔᤠ",
                        "latin": "Amma"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤏᤠᤶ",
                        "latin": "Nam"
                    }
                ]
            }
        ],
        "levelNum": 76
    },
    {
        "chapter": 12,
        "type": "tiles",
        "title": "Phrases III: Daily Verbs",
        "icon": "💧",
        "xpReward": 110,
        "items": [
            {
                "emoji": "💧",
                "english": "Drink Water (Phedape Imperative)",
                "nepali": "नेपाली: पानी पिउनुहोस्",
                "pronounce": "Chwa Thung-e",
                "tiles": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤌᤢᤱᤀᤣ",
                        "latin": "Thung-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤂᤠᤶ",
                        "latin": "Kham"
                    }
                ]
            },
            {
                "emoji": "🍚",
                "english": "Eat Food / Meal (Phedape)",
                "nepali": "नेपाली: खाना खानुहोस्",
                "pronounce": "Cha Cho-e",
                "tiles": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤆᤥᤀᤣ",
                        "latin": "Cho-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ]
            },
            {
                "emoji": "🗣️",
                "english": "Speak Limbu Language",
                "nepali": "नेपाली: याक्थुङ भाषा बोल्नुहोस्",
                "pronounce": "Yakthung Pan Pa-e",
                "tiles": [
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "latin": "Yakthung"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    },
                    {
                        "limbu": "ᤐᤠᤀᤣ",
                        "latin": "Pa-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "latin": "Nogen"
                    }
                ]
            }
        ],
        "levelNum": 77
    },
    {
        "chapter": 12,
        "type": "tiles",
        "title": "Phrases IV: Village Dialogue",
        "icon": "🌺",
        "xpReward": 115,
        "items": [
            {
                "emoji": "☀️",
                "english": "Warm Sunlight / Sunshine",
                "nepali": "नेपाली: न्यानो घाम",
                "pronounce": "Nam Nuba",
                "tiles": [
                    {
                        "limbu": "ᤏᤠᤶ",
                        "latin": "Nam"
                    },
                    {
                        "limbu": "ᤏᤢᤒᤠ",
                        "latin": "Nuba"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤗᤠᤒᤠ",
                        "latin": "Laba"
                    },
                    {
                        "limbu": "ᤜᤡᤶ",
                        "latin": "Him"
                    }
                ]
            },
            {
                "emoji": "🌺",
                "english": "Flower & Water (Nature Pair)",
                "nepali": "नेपाली: फूल र पानी",
                "pronounce": "Phung Chwa",
                "tiles": [
                    {
                        "limbu": "ᤑᤢᤱ",
                        "latin": "Phung"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤂᤠᤶ",
                        "latin": "Kham"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    }
                ]
            },
            {
                "emoji": "🙏",
                "english": "Respectful Greeting / Hello (Phedape Limbu)",
                "nepali": "नेपाली: नमस्कार / सेवारो",
                "pronounce": "Sewaro",
                "tiles": [
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "💐",
                "english": "Thank You / Gratitude (Nogen)",
                "nepali": "नेपाली: धन्यवाद",
                "pronounce": "Nogen",
                "tiles": [
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "latin": "Nogen"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            }
        ],
        "levelNum": 78
    },
    {
        "chapter": 12,
        "type": "saknam",
        "title": "Phrase Reading Comprehension",
        "icon": "📖",
        "isBoss": true,
        "passThreshold": 70,
        "xpReward": 120,
        "items": [
            {
                "badge": "💬 Reading Check • 1/6",
                "instruction": "Which Limbu phrase means \"Respectful Hello\"?",
                "targetDeva": "नमस्कार / Sewaro",
                "targetLatin": "Phedape Greeting",
                "ruleTitle": "Sewaro (ᤛᤣᤘᤠᤖᤥ)",
                "ruleDesc": "Traditional respectful greeting in Limbu.",
                "answer": "ᤛᤣᤘᤠᤖᤥ",
                "options": [
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "label": "Sewaro (Hello)"
                    },
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "label": "Nogen (Thanks)"
                    },
                    {
                        "limbu": "ᤏᤢᤒᤠᤖᤥ",
                        "label": "Nubaro (I'm well)"
                    },
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (Friend)"
                    }
                ]
            },
            {
                "badge": "💬 Reading Check • 2/6",
                "instruction": "Which word expresses gratitude (\"Thank You\")?",
                "targetDeva": "धन्यवाद / Thank You",
                "targetLatin": "Nogen",
                "ruleTitle": "Nogen (ᤏᤥᤃᤣᤴ)",
                "ruleDesc": "Used to thank elders, friends, and hosts.",
                "answer": "ᤏᤥᤃᤣᤴ",
                "options": [
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "label": "Nogen"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "label": "Sewaro"
                    },
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "label": "Yakthung"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "label": "Pan"
                    }
                ]
            },
            {
                "badge": "💬 Reading Check • 3/6",
                "instruction": "What does \"ᤕᤰᤌᤢᤱ ᤐᤠᤴ\" (Yakthung Pan) mean?",
                "targetDeva": "याक्थुङ पान",
                "targetLatin": "Yakthung Pan",
                "ruleTitle": "Yakthung Pan",
                "ruleDesc": "Means the Limbu Language & Speech.",
                "answer": "ᤕᤰᤌᤢᤱ ᤐᤠᤴ",
                "options": [
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ ᤐᤠᤴ",
                        "label": "Limbu Language"
                    },
                    {
                        "limbu": "ᤆᤫᤠ ᤌᤢᤱᤀᤣ",
                        "label": "Drink Water"
                    },
                    {
                        "limbu": "ᤆᤠ ᤆᤥᤀᤣ",
                        "label": "Eat Food"
                    },
                    {
                        "limbu": "ᤀᤱᤃᤠ ᤁᤠᤶ",
                        "label": "My Friend"
                    }
                ]
            },
            {
                "badge": "💬 Reading Check • 4/6",
                "instruction": "How do you ask \"How are you?\"",
                "targetDeva": "सन्चै हुनुहुन्छ?",
                "targetLatin": "Kusang Nuba?",
                "ruleTitle": "Kusang Nuba (ᤁᤢᤛᤱ ᤏᤢᤒᤠ)",
                "ruleDesc": "Polite Phedape Limbu well-being greeting.",
                "answer": "ᤁᤢᤛᤱ ᤏᤢᤒᤠ",
                "options": [
                    {
                        "limbu": "ᤁᤢᤛᤱ ᤏᤢᤒᤠ",
                        "label": "Kusang Nuba?"
                    },
                    {
                        "limbu": "ᤏᤢᤒᤠᤖᤥ",
                        "label": "Nubaro"
                    },
                    {
                        "limbu": "ᤀᤱᤃᤠ ᤜᤡᤶ",
                        "label": "Anga Him"
                    },
                    {
                        "limbu": "ᤑᤢᤱ",
                        "label": "Phung"
                    }
                ]
            },
            {
                "badge": "💬 Reading Check • 5/6",
                "instruction": "Select the reply meaning \"I am well\":",
                "targetDeva": "मलाई सन्चै छ",
                "targetLatin": "Nubaro",
                "ruleTitle": "Nubaro (ᤏᤢᤒᤠᤖᤥ)",
                "ruleDesc": "Natural Phedape response to Kusang Nuba.",
                "answer": "ᤏᤢᤒᤠᤖᤥ",
                "options": [
                    {
                        "limbu": "ᤏᤢᤒᤠᤖᤥ",
                        "label": "Nubaro (Well)"
                    },
                    {
                        "limbu": "ᤁᤢᤛᤱ ᤏᤢᤒᤠ",
                        "label": "Kusang Nuba"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "label": "Sewaro"
                    },
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "label": "Nogen"
                    }
                ]
            },
            {
                "badge": "💬 Reading Check • 6/6",
                "instruction": "Which phrase means \"Drink Water\"?",
                "targetDeva": "पानी पिउनुहोस्",
                "targetLatin": "Chwa Thung-e",
                "ruleTitle": "Chwa Thung-e (ᤆᤫᤠ ᤌᤢᤱᤀᤣ)",
                "ruleDesc": "Chwa = Water (Phedape), Thung-e = Drink.",
                "answer": "ᤆᤫᤠ ᤌᤢᤱᤀᤣ",
                "options": [
                    {
                        "limbu": "ᤆᤫᤠ ᤌᤢᤱᤀᤣ",
                        "label": "Chwa Thung-e"
                    },
                    {
                        "limbu": "ᤆᤠ ᤆᤥᤀᤣ",
                        "label": "Cha Cho-e"
                    },
                    {
                        "limbu": "ᤀᤱᤃᤠ ᤁᤠᤶ",
                        "label": "Anga Kam"
                    },
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ ᤐᤠᤴ",
                        "label": "Yakthung Pan"
                    }
                ]
            }
        ],
        "levelNum": 79
    },
    {
        "chapter": 12,
        "type": "trace",
        "title": "Trace Greetings & Expressions",
        "icon": "ᤏᤥᤃᤣ",
        "letterIds": [
            "v_sewaro",
            "v_nogen",
            "p_nubaro",
            "p_yakthung_pan"
        ],
        "levelNum": 80
    },
    {
        "chapter": 12,
        "type": "quiz",
        "title": "Conversation Vocabulary Quiz",
        "icon": "💬",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 10,
        "passThreshold": 75,
        "xpReward": 125,
        "poolIds": [
            "v_sewaro",
            "v_nogen",
            "v_nuba",
            "v_hang",
            "v_mang",
            "p_nubaro",
            "p_yakthung_pan",
            "v_wa",
            "v_cha",
            "w_kam",
            "v_him"
        ],
        "levelNum": 81
    },
    {
        "chapter": 12,
        "type": "tiles",
        "title": "Boss: Complete Phedape Chat",
        "icon": "🏔️",
        "isBoss": true,
        "xpReward": 140,
        "items": [
            {
                "emoji": "🙏",
                "english": "Respectful Greeting / Hello (Phedape Limbu)",
                "nepali": "नेपाली: नमस्कार / सेवारो",
                "pronounce": "Sewaro",
                "tiles": [
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "🤝",
                "english": "My Friend / Companion (Phedape)",
                "nepali": "नेपाली: मेरो साथी",
                "pronounce": "Anga Kam",
                "tiles": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤏᤠᤶ",
                        "latin": "Nam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            },
            {
                "emoji": "🏔️",
                "english": "Limbu Language (Phedape Yakthung Pan)",
                "nepali": "नेपाली: लिम्बु भाषा (फेदापे)",
                "pronounce": "Yakthung Pan",
                "tiles": [
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "latin": "Yakthung"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤑᤢᤱ",
                        "latin": "Phung"
                    },
                    {
                        "limbu": "ᤗᤠᤒᤠ",
                        "latin": "Laba"
                    }
                ]
            },
            {
                "emoji": "✨",
                "english": "How are you? / Are you well?",
                "nepali": "नेपाली: सन्चै हुनुहुन्छ? / के छ?",
                "pronounce": "Kusang Nuba?",
                "tiles": [
                    {
                        "limbu": "ᤁᤢᤛᤱ",
                        "latin": "Kusang"
                    },
                    {
                        "limbu": "ᤏᤢᤒᤠ",
                        "latin": "Nuba"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    }
                ]
            },
            {
                "emoji": "💚",
                "english": "I am well / Fine (Phedape)",
                "nepali": "नेपाली: मलाई सन्चै छ",
                "pronounce": "Nubaro",
                "tiles": [
                    {
                        "limbu": "ᤏᤢᤒᤠᤖᤥ",
                        "latin": "Nubaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "💧",
                "english": "Drink Water (Phedape Imperative)",
                "nepali": "नेपाली: पानी पिउनुहोस्",
                "pronounce": "Chwa Thung-e",
                "tiles": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤌᤢᤱᤀᤣ",
                        "latin": "Thung-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤂᤠᤶ",
                        "latin": "Kham"
                    }
                ]
            },
            {
                "emoji": "🍚",
                "english": "Eat Food / Meal (Phedape)",
                "nepali": "नेपाली: खाना खानुहोस्",
                "pronounce": "Cha Cho-e",
                "tiles": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤆᤥᤀᤣ",
                        "latin": "Cho-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ]
            },
            {
                "emoji": "💐",
                "english": "Thank You / Gratitude (Nogen)",
                "nepali": "नेपाली: धन्यवाद",
                "pronounce": "Nogen",
                "tiles": [
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "latin": "Nogen"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            }
        ],
        "levelNum": 82
    },
    {
        "chapter": 13,
        "type": "quiz",
        "title": "Tricky Pairs: Aspirates",
        "icon": "⚡",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 10,
        "passThreshold": 75,
        "xpReward": 120,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "gha",
            "cha",
            "chha",
            "ta",
            "tha",
            "da",
            "dha",
            "pa",
            "pha",
            "ba",
            "bha"
        ],
        "levelNum": 83
    },
    {
        "chapter": 13,
        "type": "quiz",
        "title": "Tricky Pairs: Nasals & Liquids",
        "icon": "⚡",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 10,
        "passThreshold": 75,
        "xpReward": 125,
        "poolIds": [
            "nga",
            "na",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha"
        ],
        "levelNum": 84
    },
    {
        "chapter": 13,
        "type": "trace",
        "title": "Fluent Syllables Trace I",
        "icon": "ᤛᤣ",
        "letterIds": [
            "pa_aa",
            "ma_aa",
            "sa_e",
            "wa_aa",
            "ya_aa",
            "la_aa",
            "na_u",
            "cha_o"
        ],
        "levelNum": 85
    },
    {
        "chapter": 13,
        "type": "trace",
        "title": "Fluent Syllables Trace II",
        "icon": "ᤖᤥ",
        "letterIds": [
            "ba_aa",
            "ha_aa",
            "ra_o",
            "ta_e",
            "ga_i",
            "kha_ai",
            "dha_u",
            "ka_ae"
        ],
        "levelNum": 86
    },
    {
        "chapter": 13,
        "type": "saknam",
        "title": "Matra Precision Challenge",
        "icon": "🎯",
        "isBoss": true,
        "passThreshold": 75,
        "xpReward": 130,
        "items": [
            {
                "badge": "🔤 Saknam-sak • Amma (आकार)",
                "instruction": "Combine Ka + Amma Matra (आम्मा)",
                "targetDeva": "का (Kaa)",
                "targetLatin": "Ka + Amma (ᤠ)",
                "ruleTitle": "Ka (ᤁ) + Amma (ᤠ) = ᤁᤠ",
                "ruleDesc": "Amma attaches to the right of any consonant to produce the long \"aa\" sound.",
                "answer": "ᤁᤠ",
                "options": [
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Kaa (Amma ᤠ)"
                    },
                    {
                        "limbu": "ᤁᤡ",
                        "label": "Ki (Iksu ᤡ)"
                    },
                    {
                        "limbu": "ᤁᤢ",
                        "label": "Ku (Uksu ᤢ)"
                    },
                    {
                        "limbu": "ᤁᤣ",
                        "label": "Ke (Ettu ᤣ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Iksu (इकार)",
                "instruction": "Combine Pa + Iksu Matra (इक्सु)",
                "targetDeva": "पि (Pi)",
                "targetLatin": "Pa + Iksu (ᤡ)",
                "ruleTitle": "Pa (ᤐ) + Iksu (ᤡ) = ᤐᤡ",
                "ruleDesc": "Iksu sits above the letter to produce the crisp \"i\" vowel.",
                "answer": "ᤐᤡ",
                "options": [
                    {
                        "limbu": "ᤐᤠ",
                        "label": "Paa (Amma)"
                    },
                    {
                        "limbu": "ᤐᤡ",
                        "label": "Pi (Iksu ᤡ)"
                    },
                    {
                        "limbu": "ᤐᤥ",
                        "label": "Po (Tumo ᤥ)"
                    },
                    {
                        "limbu": "ᤐᤧ",
                        "label": "Pae (Pechwa ᤧ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Uksu (उकार)",
                "instruction": "Combine Ma + Uksu Matra (उक्सु)",
                "targetDeva": "मु (Mu)",
                "targetLatin": "Ma + Uksu (ᤢ)",
                "ruleTitle": "Ma (ᤔ) + Uksu (ᤢ) = ᤔᤢ",
                "ruleDesc": "Uksu loops underneath the stem to produce the \"u\" vowel sound.",
                "answer": "ᤔᤢ",
                "options": [
                    {
                        "limbu": "ᤔᤣ",
                        "label": "Me (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤔᤤ",
                        "label": "Mai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤔᤢ",
                        "label": "Mu (Uksu ᤢ)"
                    },
                    {
                        "limbu": "ᤔᤦ",
                        "label": "Mau (Tumbo ᤦ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Ettu (एकार)",
                "instruction": "Combine Sa + Ettu Matra (एत्तु)",
                "targetDeva": "से (Se)",
                "targetLatin": "Sa + Ettu (ᤣ)",
                "ruleTitle": "Sa (ᤛ) + Ettu (ᤣ) = ᤛᤣ",
                "ruleDesc": "First syllable of the sacred Phedape greeting \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ).",
                "answer": "ᤛᤣ",
                "options": [
                    {
                        "limbu": "ᤛᤣ",
                        "label": "Se (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤛᤤ",
                        "label": "Sai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤛᤥ",
                        "label": "So (Tumo ᤥ)"
                    },
                    {
                        "limbu": "ᤛᤠ",
                        "label": "Saa (Amma ᤠ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Ainu (ऐकार)",
                "instruction": "Combine Ta + Ainu Matra (ऐनु)",
                "targetDeva": "तै (Tai)",
                "targetLatin": "Ta + Ainu (ᤤ)",
                "ruleTitle": "Ta (ᤋ) + Ainu (ᤤ) = ᤋᤤ",
                "ruleDesc": "Ainu adds the double-stroke diphthong mark for the \"ai\" sound.",
                "answer": "ᤋᤤ",
                "options": [
                    {
                        "limbu": "ᤋᤤ",
                        "label": "Tai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤋᤣ",
                        "label": "Te (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤋᤦ",
                        "label": "Tau (Tumbo ᤦ)"
                    },
                    {
                        "limbu": "ᤋᤡ",
                        "label": "Ti (Iksu ᤡ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Tumo (ओकार)",
                "instruction": "Combine Ra + Tumo Matra (तुमो)",
                "targetDeva": "रो (Ro)",
                "targetLatin": "Ra + Tumo (ᤥ)",
                "ruleTitle": "Ra (ᤖ) + Tumo (ᤥ) = ᤖᤥ",
                "ruleDesc": "Final syllable of \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ) creating the rich \"o\" vowel.",
                "answer": "ᤖᤥ",
                "options": [
                    {
                        "limbu": "ᤖᤢ",
                        "label": "Ru (Uksu ᤢ)"
                    },
                    {
                        "limbu": "ᤖᤦ",
                        "label": "Rau (Tumbo ᤦ)"
                    },
                    {
                        "limbu": "ᤖᤥ",
                        "label": "Ro (Tumo ᤥ)"
                    },
                    {
                        "limbu": "ᤖᤧ",
                        "label": "Rae (Pechwa ᤧ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Tumbo (औकार)",
                "instruction": "Combine La + Tumbo Matra (तुम्बो)",
                "targetDeva": "लौ (Lau)",
                "targetLatin": "La + Tumbo (ᤦ)",
                "ruleTitle": "La (ᤗ) + Tumbo (ᤦ) = ᤗᤦ",
                "ruleDesc": "Tumbo creates the rounded diphthong \"au\" sound.",
                "answer": "ᤗᤦ",
                "options": [
                    {
                        "limbu": "ᤗᤥ",
                        "label": "Lo (Tumo ᤥ)"
                    },
                    {
                        "limbu": "ᤗᤦ",
                        "label": "Lau (Tumbo ᤦ)"
                    },
                    {
                        "limbu": "ᤗᤠ",
                        "label": "Laa (Amma ᤠ)"
                    },
                    {
                        "limbu": "ᤗᤢ",
                        "label": "Lu (Uksu ᤢ)"
                    }
                ]
            },
            {
                "badge": "🔤 Saknam-sak • Pechwa (ए़कार)",
                "instruction": "Combine Na + Pechwa Matra (पेच्व)",
                "targetDeva": "ने़ (Nae)",
                "targetLatin": "Na + Pechwa (ᤧ)",
                "ruleTitle": "Na (ᤏ) + Pechwa (ᤧ) = ᤏᤧ",
                "ruleDesc": "Authentic Limbu open vowel \"ae\" mark distinctive to Yakthung Pan.",
                "answer": "ᤏᤧ",
                "options": [
                    {
                        "limbu": "ᤏᤣ",
                        "label": "Ne (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤏᤧ",
                        "label": "Nae (Pechwa ᤧ)"
                    },
                    {
                        "limbu": "ᤏᤠ",
                        "label": "Naa (Amma ᤠ)"
                    },
                    {
                        "limbu": "ᤏᤡ",
                        "label": "Ni (Iksu ᤡ)"
                    }
                ]
            }
        ],
        "levelNum": 87
    },
    {
        "chapter": 13,
        "type": "saknam",
        "title": "Chuk-sak Precision Challenge",
        "icon": "🎯",
        "showChukBanner": true,
        "isBoss": true,
        "passThreshold": 75,
        "xpReward": 130,
        "items": [
            {
                "fullLetter": "ᤁ",
                "halfLetter": "ᤰ",
                "devaHalf": "क्",
                "fullDeva": "क",
                "latinName": "Chuk-k",
                "fontKey": "Z = ट",
                "badge": "✨ ᤁ = ᤰ • चुक् (क्) आधा अक्षर",
                "instruction": "Half-Letter क् (Chuk-k): ᤁ (Ka) ➔ ᤰ (क्)",
                "targetDeva": "यक् (Yak)",
                "targetLatin": "Ya (ᤕ) + Chuk-k (ᤰ)",
                "ruleTitle": "ᤁ (Ka) ➔ ᤰ (क्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤁ becomes half letter ᤰ (चुक्-साक्). Example: ᤕ (Ya) + ᤰ (-k) = ᤕᤰ (Yak in Yakthung). Book font key: Z = ट.",
                "answer": "ᤕᤰ",
                "options": [
                    {
                        "limbu": "ᤕᤰ",
                        "label": "Yak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤕᤱ",
                        "label": "Yang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤕᤶ",
                        "label": "Yam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤕᤳ",
                        "label": "Yat (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤅ",
                "halfLetter": "ᤱ",
                "devaHalf": "ङ्",
                "fullDeva": "ङ",
                "latinName": "Chuk-ng",
                "fontKey": "उ° = ०",
                "badge": "✨ ᤅ = ᤱ • चुक् (ङ्) आधा अक्षर",
                "instruction": "Half-Letter ङ् (Chuk-ng): ᤅ (Nga) ➔ ᤱ (ङ्)",
                "targetDeva": "थुङ् (Thung)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-ng (ᤱ)",
                "ruleTitle": "ᤅ (Nga) ➔ ᤱ (ङ्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤅ becomes half letter ᤱ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤱ (-ng) = ᤌᤢᤱ (Thung). Book font key: उ° = ०.",
                "answer": "ᤌᤢᤱ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤵ",
                        "label": "Thup (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤋ",
                "halfLetter": "ᤳ",
                "devaHalf": "त्",
                "fullDeva": "त",
                "latinName": "Chuk-t",
                "fontKey": "३ = ⌒",
                "badge": "✨ ᤋ = ᤳ • चुक् (त्) आधा अक्षर",
                "instruction": "Half-Letter त् (Chuk-t): ᤋ (Ta) ➔ ᤳ (त्)",
                "targetDeva": "नेत् (Net - Two / ᥈)",
                "targetLatin": "Ne (ᤏᤣ) + Chuk-t (ᤳ)",
                "ruleTitle": "ᤋ (Ta) ➔ ᤳ (त्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤋ becomes half letter ᤳ (चुक्-साक्). Example: ᤏᤣ (Ne) + ᤳ (-t) = ᤏᤣᤳ (Net = 2). Book font key: ३ = ⌒.",
                "answer": "ᤏᤣᤳ",
                "options": [
                    {
                        "limbu": "ᤏᤣᤳ",
                        "label": "Net (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤏᤣᤰ",
                        "label": "Nek (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤏᤣᤵ",
                        "label": "Nep (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤏᤣᤶ",
                        "label": "Nem (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤏ",
                "halfLetter": "ᤴ",
                "devaHalf": "न्",
                "fullDeva": "न",
                "latinName": "Chuk-n",
                "fontKey": "न = ᤴ",
                "badge": "✨ ᤏ = ᤴ • चुक् (न्) आधा अक्षर",
                "instruction": "Half-Letter न् (Chuk-n): ᤏ (Na) ➔ ᤴ (न्)",
                "targetDeva": "पान् (Pan - Word / Language)",
                "targetLatin": "Paa (ᤐᤠ) + Chuk-n (ᤴ)",
                "ruleTitle": "ᤏ (Na) ➔ ᤴ (न्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤏ becomes half letter ᤴ (चुक्-साक्). Example: ᤐᤠ (Paa) + ᤴ (-n) = ᤐᤠᤴ (Pan in Yakthung Pan).",
                "answer": "ᤐᤠᤴ",
                "options": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "label": "Pan (ᤴ = न्)"
                    },
                    {
                        "limbu": "ᤐᤠᤳ",
                        "label": "Pat (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤐᤠᤰ",
                        "label": "Pak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤐᤠᤱ",
                        "label": "Pang (ᤱ = ङ्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤐ",
                "halfLetter": "ᤵ",
                "devaHalf": "प्",
                "fullDeva": "प",
                "latinName": "Chuk-p",
                "fontKey": "w = ч",
                "badge": "✨ ᤐ = ᤵ • चुक् (प्) आधा अक्षर",
                "instruction": "Half-Letter प् (Chuk-p): ᤐ (Pa) ➔ ᤵ (प्)",
                "targetDeva": "थिप् (Thip - Zero / ᥆)",
                "targetLatin": "Thi (ᤌᤡ) + Chuk-p (ᤵ)",
                "ruleTitle": "ᤐ (Pa) ➔ ᤵ (प्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤐ becomes half letter ᤵ (चुक्-साक्). Example: ᤌᤡ (Thi) + ᤵ (-p) = ᤌᤡᤵ (Thip = 0). Book font key: w = ч.",
                "answer": "ᤌᤡᤵ",
                "options": [
                    {
                        "limbu": "ᤌᤡᤰ",
                        "label": "Thik (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤌᤡᤵ",
                        "label": "Thip (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤡᤱ",
                        "label": "Thing (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤡᤳ",
                        "label": "Thit (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤔ",
                "halfLetter": "ᤶ",
                "devaHalf": "म्",
                "fullDeva": "म",
                "latinName": "Chuk-m",
                "fontKey": "य = ५",
                "badge": "✨ ᤔ = ᤶ • चुक् (म्) आधा अक्षर",
                "instruction": "Half-Letter म् (Chuk-m): ᤔ (Ma) ➔ ᤶ (म्)",
                "targetDeva": "काम् (Kam - Friend)",
                "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
                "ruleTitle": "ᤔ (Ma) ➔ ᤶ (म्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤔ becomes half letter ᤶ (चुक्-साक्). Example: ᤁᤠ (Kaa) + ᤶ (-m) = ᤁᤠᤶ (Kam = Friend). Book font key: य = ५.",
                "answer": "ᤁᤠᤶ",
                "options": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤁᤠᤱ",
                        "label": "Kang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤁᤠᤰ",
                        "label": "Kak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤁᤠᤵ",
                        "label": "Kap (ᤵ = प्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤖ",
                "halfLetter": "ᤷ",
                "devaHalf": "र्",
                "fullDeva": "र",
                "latinName": "Chuk-r",
                "fontKey": "र = ,",
                "badge": "✨ ᤖ = ᤷ • चुक् (र्) आधा अक्षर",
                "instruction": "Half-Letter र् (Chuk-r): ᤖ (Ra) ➔ ᤷ (Chuk-r)",
                "targetDeva": "सर् (Sar)",
                "targetLatin": "Sa (ᤛ) + Chuk-r (ᤷ)",
                "ruleTitle": "ᤖ (Ra) ➔ ᤷ (र्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤖ becomes half letter ᤷ (चुक्-साक्). Example: ᤛ (Sa) + ᤷ (-r) = ᤛᤷ (Sar). Book font key: र = ,.",
                "answer": "ᤛᤷ",
                "options": [
                    {
                        "limbu": "ᤛᤷ",
                        "label": "Sar (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤛᤸ",
                        "label": "Sal (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤛᤳ",
                        "label": "Sat (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤛᤶ",
                        "label": "Sam (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤗ",
                "halfLetter": "ᤸ",
                "devaHalf": "ल्",
                "fullDeva": "ल",
                "latinName": "Chuk-l",
                "fontKey": "u = प",
                "badge": "✨ ᤗ = ᤸ • चुक् (ल्) आधा अक्षर",
                "instruction": "Half-Letter ल् (Chuk-l): ᤗ (La) ➔ ᤸ (Chuk-l)",
                "targetDeva": "थुल् (Thul)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-l (ᤸ)",
                "ruleTitle": "ᤗ (La) ➔ ᤸ (ल्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤗ becomes half letter ᤸ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤸ (-l) = ᤌᤢᤸ (Thul). Book font key: u = प.",
                "answer": "ᤌᤢᤸ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤰ",
                        "label": "Thuk (ᤰ = क्)"
                    }
                ]
            }
        ],
        "levelNum": 88
    },
    {
        "chapter": 13,
        "type": "saknam",
        "title": "Conjuncts & Tone Marks Boss",
        "icon": "🎯",
        "isBoss": true,
        "passThreshold": 75,
        "xpReward": 135,
        "items": [
            {
                "badge": "✨ Ektum-sak • Conjunct -ya (एक्टुम-या)",
                "instruction": "Select Subjoined -ya Cluster (ᤩ)",
                "targetDeva": "च्या (Chya)",
                "targetLatin": "Cha + Ektum-ya (ᤩ) + Amma",
                "ruleTitle": "Cha (ᤆ) + Ektum-ya (ᤩ) + ᤠ = ᤆᤩᤠ",
                "ruleDesc": "First syllable of the sacred Phedape drum \"Chyabrung\" (ᤆᤩᤠᤒᤪᤢᤱ).",
                "answer": "ᤆᤩᤠ",
                "options": [
                    {
                        "limbu": "ᤆᤩᤠ",
                        "label": "Chya (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤆᤪᤠ",
                        "label": "Chra (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "label": "Chwa (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "label": "Chaa (plain)"
                    }
                ]
            },
            {
                "badge": "✨ Ektum-sak • Conjunct -ra (एक्टुम-रा)",
                "instruction": "Select Subjoined -ra Cluster (ᤪ)",
                "targetDeva": "ब्रु (Bru)",
                "targetLatin": "Ba + Ektum-ra (ᤪ) + Uksu",
                "ruleTitle": "Ba (ᤒ) + Ektum-ra (ᤪ) + ᤢ = ᤒᤪᤢ",
                "ruleDesc": "Second syllable of the traditional drum \"Chyabrung\" (ᤆᤩᤠᤒᤪᤢᤱ).",
                "answer": "ᤒᤪᤢ",
                "options": [
                    {
                        "limbu": "ᤒᤪᤢ",
                        "label": "Bru (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤒᤩᤢ",
                        "label": "Byu (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤒᤫᤢ",
                        "label": "Bwu (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤒᤢ",
                        "label": "Bu (plain)"
                    }
                ]
            },
            {
                "badge": "✨ Ektum-sak • Conjunct -wa (एक्टुम-वा)",
                "instruction": "Select Subjoined -wa Cluster (ᤫ)",
                "targetDeva": "क्वा (Kwa)",
                "targetLatin": "Ka + Ektum-wa (ᤫ) + Amma",
                "ruleTitle": "Ka (ᤁ) + Ektum-wa (ᤫ) + ᤠ = ᤁᤫᤠ",
                "ruleDesc": "Forms labialized consonant clusters like Kwa and Chwa.",
                "answer": "ᤁᤫᤠ",
                "options": [
                    {
                        "limbu": "ᤁᤫᤠ",
                        "label": "Kwa (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤁᤪᤠ",
                        "label": "Kra (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤁᤩᤠ",
                        "label": "Kya (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Kaa (plain)"
                    }
                ]
            },
            {
                "badge": "✨ Kusek-sak • Muphreng Glottal Stop (मुफ्रेङ्)",
                "instruction": "Identify Muphreng Mark (᤹)",
                "targetDeva": "कः (Kaʼ)",
                "targetLatin": "Ka + Muphreng (᤹)",
                "ruleTitle": "Muphreng Glottal Stop (᤹)",
                "ruleDesc": "Creates a sharp glottal check / abrupt syllable cutoff characteristic of Limbu.",
                "answer": "ᤁ᤹",
                "options": [
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤁᤶ",
                        "label": "Chuk-m (ᤶ)"
                    }
                ]
            },
            {
                "badge": "✨ Kusek-sak • Kemphreng Sustained Tone (केम्फ्रेङ्)",
                "instruction": "Identify Kemphreng Length Mark (᤺)",
                "targetDeva": "काː (Kaa:)",
                "targetLatin": "Ka + Amma + Kemphreng (᤺)",
                "ruleTitle": "Kemphreng Vowel Lengthener (᤺)",
                "ruleDesc": "Lengthens and sustains the vowel tone in spoken Phedape Limbu.",
                "answer": "ᤁᤠ᤺",
                "options": [
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Amma (ᤠ)"
                    }
                ]
            },
            {
                "badge": "✨ Kusek-sak • Sa-i Pure Consonant Killer (स-इ)",
                "instruction": "Identify Sa-i Halanta Mark (᤻)",
                "targetDeva": "क् (K)",
                "targetLatin": "Ka + Sa-i (᤻)",
                "ruleTitle": "Sa-i Halanta Mark (᤻)",
                "ruleDesc": "Kills the inherent \"a\" vowel to leave a pure bare consonant sound.",
                "answer": "ᤁ᤻",
                "options": [
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Sa-i (᤻ Halanta)"
                    },
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "ᤁᤰ",
                        "label": "Chuk-k (ᤰ)"
                    },
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Kemphreng (᤺)"
                    }
                ]
            }
        ],
        "levelNum": 89
    },
    {
        "chapter": 13,
        "type": "quiz",
        "title": "Reverse Script Gauntlet",
        "icon": "🔥",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 14,
        "passThreshold": 75,
        "xpReward": 145,
        "poolIds": [
            "ka_aa",
            "kha_i",
            "ga_u",
            "cha_e",
            "ta_o",
            "pa_ai",
            "ma_au",
            "sa_e",
            "wa_aa",
            "la_i",
            "na_u",
            "ra_o",
            "ha_aa",
            "ya_ae",
            "ba_u",
            "gha_o"
        ],
        "levelNum": 90
    },
    {
        "chapter": 13,
        "type": "quiz",
        "title": "Orthography Grand Boss",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 15,
        "passThreshold": 80,
        "xpReward": 160,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "nga",
            "cha",
            "chha",
            "ja",
            "na",
            "ta",
            "tha",
            "da",
            "dha",
            "pa",
            "pha",
            "ba",
            "bha",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha",
            "gha",
            "v_a",
            "v_aa",
            "v_i",
            "v_u",
            "v_e",
            "v_ai",
            "v_o",
            "v_au",
            "v_ae"
        ],
        "levelNum": 91
    },
    {
        "chapter": 14,
        "type": "trace",
        "title": "Summit Words: Heritage",
        "icon": "ᤕᤰ",
        "letterIds": [
            "v_yakthung",
            "w_pan",
            "v_sirijonga",
            "v_chyabrung",
            "v_mundhum"
        ],
        "levelNum": 92
    },
    {
        "chapter": 14,
        "type": "quiz",
        "title": "Summit Numbers Reverse (0–100)",
        "icon": "🔢",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 14,
        "passThreshold": 75,
        "xpReward": 150,
        "poolIds": [
            "num_0",
            "num_1",
            "num_2",
            "num_3",
            "num_4",
            "num_5",
            "num_6",
            "num_7",
            "num_8",
            "num_9",
            "num_10",
            "num_11",
            "num_12",
            "num_13",
            "num_14",
            "num_15",
            "num_20",
            "num_30",
            "num_40",
            "num_50",
            "num_60",
            "num_70",
            "num_80",
            "num_90",
            "num_100"
        ],
        "levelNum": 93
    },
    {
        "chapter": 14,
        "type": "quiz",
        "title": "Summit Alphabet Marathon",
        "icon": "🏃",
        "isBoss": true,
        "quizMode": "reverse",
        "questionCount": 15,
        "passThreshold": 80,
        "xpReward": 160,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "nga",
            "cha",
            "chha",
            "ja",
            "na",
            "ta",
            "tha",
            "da",
            "dha",
            "pa",
            "pha",
            "ba",
            "bha",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha",
            "gha"
        ],
        "levelNum": 94
    },
    {
        "chapter": 14,
        "type": "quiz",
        "title": "Summit Syllables Marathon",
        "icon": "🏃",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 15,
        "passThreshold": 80,
        "xpReward": 165,
        "poolIds": [
            "ka_aa",
            "ka_i",
            "ka_u",
            "ka_e",
            "ka_ai",
            "ka_o",
            "ka_au",
            "ka_ae",
            "kha_aa",
            "kha_i",
            "kha_u",
            "kha_e",
            "kha_ai",
            "kha_o",
            "kha_au",
            "kha_ae",
            "ga_aa",
            "ga_i",
            "ga_u",
            "ga_e",
            "ga_ai",
            "ga_o",
            "ga_au",
            "ga_ae",
            "nga_aa",
            "nga_i",
            "nga_u",
            "nga_e",
            "nga_ai",
            "nga_o",
            "nga_au",
            "nga_ae",
            "cha_aa",
            "cha_i",
            "cha_u",
            "cha_e",
            "cha_ai",
            "cha_o",
            "cha_au",
            "cha_ae",
            "chha_aa",
            "chha_i",
            "chha_u",
            "chha_e",
            "chha_ai",
            "chha_o",
            "chha_au",
            "chha_ae",
            "ja_aa",
            "ja_i",
            "ja_u",
            "ja_e",
            "ja_ai",
            "ja_o",
            "ja_au",
            "ja_ae",
            "na_aa",
            "na_i",
            "na_u",
            "na_e",
            "na_ai",
            "na_o",
            "na_au",
            "na_ae",
            "ta_aa",
            "ta_i",
            "ta_u",
            "ta_e",
            "ta_ai",
            "ta_o",
            "ta_au",
            "ta_ae",
            "tha_aa",
            "tha_i",
            "tha_u",
            "tha_e",
            "tha_ai",
            "tha_o",
            "tha_au",
            "tha_ae",
            "da_aa",
            "da_i",
            "da_u",
            "da_e",
            "da_ai",
            "da_o",
            "da_au",
            "da_ae",
            "dha_aa",
            "dha_i",
            "dha_u",
            "dha_e",
            "dha_ai",
            "dha_o",
            "dha_au",
            "dha_ae",
            "pa_aa",
            "pa_i",
            "pa_u",
            "pa_e",
            "pa_ai",
            "pa_o",
            "pa_au",
            "pa_ae",
            "pha_aa",
            "pha_i",
            "pha_u",
            "pha_e",
            "pha_ai",
            "pha_o",
            "pha_au",
            "pha_ae",
            "ba_aa",
            "ba_i",
            "ba_u",
            "ba_e",
            "ba_ai",
            "ba_o",
            "ba_au",
            "ba_ae",
            "bha_aa",
            "bha_i",
            "bha_u",
            "bha_e",
            "bha_ai",
            "bha_o",
            "bha_au",
            "bha_ae",
            "ma_aa",
            "ma_i",
            "ma_u",
            "ma_e",
            "ma_ai",
            "ma_o",
            "ma_au",
            "ma_ae",
            "ya_aa",
            "ya_i",
            "ya_u",
            "ya_e",
            "ya_ai",
            "ya_o",
            "ya_au",
            "ya_ae",
            "ra_aa",
            "ra_i",
            "ra_u",
            "ra_e",
            "ra_ai",
            "ra_o",
            "ra_au",
            "ra_ae",
            "la_aa",
            "la_i",
            "la_u",
            "la_e",
            "la_ai",
            "la_o",
            "la_au",
            "la_ae",
            "wa_aa",
            "wa_i",
            "wa_u",
            "wa_e",
            "wa_ai",
            "wa_o",
            "wa_au",
            "wa_ae",
            "sha_aa",
            "sha_i",
            "sha_u",
            "sha_e",
            "sha_ai",
            "sha_o",
            "sha_au",
            "sha_ae",
            "sa_aa",
            "sa_i",
            "sa_u",
            "sa_e",
            "sa_ai",
            "sa_o",
            "sa_au",
            "sa_ae",
            "ha_aa",
            "ha_i",
            "ha_u",
            "ha_e",
            "ha_ai",
            "ha_o",
            "ha_au",
            "ha_ae",
            "gha_aa",
            "gha_i",
            "gha_u",
            "gha_e",
            "gha_ai",
            "gha_o",
            "gha_au",
            "gha_ae"
        ],
        "levelNum": 95
    },
    {
        "chapter": 14,
        "type": "tiles",
        "title": "Summit Culture Tile Builder",
        "icon": "🥁",
        "isBoss": true,
        "xpReward": 160,
        "items": [
            {
                "emoji": "📜",
                "english": "Sirijonga Script & Mundhum",
                "nepali": "नेपाली: सिरिजङ्गा र मुन्धुम",
                "pronounce": "Sirijonga Mundhum",
                "tiles": [
                    {
                        "limbu": "ᤛᤡᤖᤡᤈᤱᤃᤠ",
                        "latin": "Sirijonga"
                    },
                    {
                        "limbu": "ᤔᤢᤴᤎᤢᤶ",
                        "latin": "Mundhum"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤑᤢᤱ",
                        "latin": "Phung"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    }
                ]
            },
            {
                "emoji": "🥁",
                "english": "Chyabrung Drum & Yakthung",
                "nepali": "नेपाली: च्याब्रुङ र याक्थुङ",
                "pronounce": "Chyabrung Yakthung",
                "tiles": [
                    {
                        "limbu": "ᤆᤩᤠᤒᤪᤢᤱ",
                        "latin": "Chyabrung"
                    },
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "latin": "Yakthung"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤏᤠᤶ",
                        "latin": "Nam"
                    }
                ]
            },
            {
                "emoji": "🏔️",
                "english": "Limbu Language (Phedape Yakthung Pan)",
                "nepali": "नेपाली: लिम्बु भाषा (फेदापे)",
                "pronounce": "Yakthung Pan",
                "tiles": [
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "latin": "Yakthung"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤑᤢᤱ",
                        "latin": "Phung"
                    },
                    {
                        "limbu": "ᤗᤠᤒᤠ",
                        "latin": "Laba"
                    }
                ]
            },
            {
                "emoji": "🤝",
                "english": "My Friend / Companion (Phedape)",
                "nepali": "नेपाली: मेरो साथी",
                "pronounce": "Anga Kam",
                "tiles": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤏᤠᤶ",
                        "latin": "Nam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            }
        ],
        "levelNum": 96
    },
    {
        "chapter": 14,
        "type": "tiles",
        "title": "Summit Daily Chat Builder",
        "icon": "🗣️",
        "isBoss": true,
        "xpReward": 165,
        "items": [
            {
                "emoji": "🙏",
                "english": "Respectful Greeting / Hello (Phedape Limbu)",
                "nepali": "नेपाली: नमस्कार / सेवारो",
                "pronounce": "Sewaro",
                "tiles": [
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "✨",
                "english": "How are you? / Are you well?",
                "nepali": "नेपाली: सन्चै हुनुहुन्छ? / के छ?",
                "pronounce": "Kusang Nuba?",
                "tiles": [
                    {
                        "limbu": "ᤁᤢᤛᤱ",
                        "latin": "Kusang"
                    },
                    {
                        "limbu": "ᤏᤢᤒᤠ",
                        "latin": "Nuba"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    }
                ]
            },
            {
                "emoji": "💚",
                "english": "I am well / Fine (Phedape)",
                "nepali": "नेपाली: मलाई सन्चै छ",
                "pronounce": "Nubaro",
                "tiles": [
                    {
                        "limbu": "ᤏᤢᤒᤠᤖᤥ",
                        "latin": "Nubaro"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤀᤱᤃᤠ",
                        "latin": "Anga"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    }
                ]
            },
            {
                "emoji": "💐",
                "english": "Thank You / Gratitude (Nogen)",
                "nepali": "नेपाली: धन्यवाद",
                "pronounce": "Nogen",
                "tiles": [
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "latin": "Nogen"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "latin": "Kam"
                    },
                    {
                        "limbu": "ᤛᤣᤘᤠᤖᤥ",
                        "latin": "Sewaro"
                    }
                ]
            },
            {
                "emoji": "💧",
                "english": "Drink Water (Phedape Imperative)",
                "nepali": "नेपाली: पानी पिउनुहोस्",
                "pronounce": "Chwa Thung-e",
                "tiles": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤌᤢᤱᤀᤣ",
                        "latin": "Thung-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤂᤠᤶ",
                        "latin": "Kham"
                    }
                ]
            },
            {
                "emoji": "🍚",
                "english": "Eat Food / Meal (Phedape)",
                "nepali": "नेपाली: खाना खानुहोस्",
                "pronounce": "Cha Cho-e",
                "tiles": [
                    {
                        "limbu": "ᤆᤠ",
                        "latin": "Cha"
                    },
                    {
                        "limbu": "ᤆᤥᤀᤣ",
                        "latin": "Cho-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    }
                ]
            },
            {
                "emoji": "🗣️",
                "english": "Speak Limbu Language",
                "nepali": "नेपाली: याक्थुङ भाषा बोल्नुहोस्",
                "pronounce": "Yakthung Pan Pa-e",
                "tiles": [
                    {
                        "limbu": "ᤕᤰᤌᤢᤱ",
                        "latin": "Yakthung"
                    },
                    {
                        "limbu": "ᤐᤠᤴ",
                        "latin": "Pan"
                    },
                    {
                        "limbu": "ᤐᤠᤀᤣ",
                        "latin": "Pa-e"
                    }
                ],
                "distractors": [
                    {
                        "limbu": "ᤆᤫᤠ",
                        "latin": "Chwa"
                    },
                    {
                        "limbu": "ᤏᤥᤃᤣᤴ",
                        "latin": "Nogen"
                    }
                ]
            }
        ],
        "levelNum": 97
    },
    {
        "chapter": 14,
        "type": "saknam",
        "title": "Pre-Summit Script Exam",
        "icon": "📜",
        "isBoss": true,
        "passThreshold": 80,
        "xpReward": 175,
        "items": [
            {
                "badge": "👑 Boss Quiz • Question 1/10",
                "instruction": "Which mark creates the long \"aa\" sound in \"ᤁᤠ\" (Kaa)?",
                "targetDeva": "आम्मा (Amma)",
                "targetLatin": "Amma Matra (ᤠ)",
                "ruleTitle": "Amma Matra (ᤠ)",
                "ruleDesc": "Amma adds the primary long \"aa\" vowel to any consonant.",
                "answer": "ᤠ",
                "options": [
                    {
                        "limbu": "ᤠ",
                        "label": "Amma (ᤠ)"
                    },
                    {
                        "limbu": "ᤡ",
                        "label": "Iksu (ᤡ)"
                    },
                    {
                        "limbu": "ᤢ",
                        "label": "Uksu (ᤢ)"
                    },
                    {
                        "limbu": "ᤣ",
                        "label": "Ettu (ᤣ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 2/10",
                "instruction": "Identify the greeting \"Sewaro\" (ᤛᤣᤘᤠᤖᤥ) opening syllable \"Se\":",
                "targetDeva": "से (Se)",
                "targetLatin": "Sa (ᤛ) + Ettu (ᤣ)",
                "ruleTitle": "Sa + Ettu = ᤛᤣ",
                "ruleDesc": "Ettu (ᤣ) creates the \"e\" vowel sound.",
                "answer": "ᤛᤣ",
                "options": [
                    {
                        "limbu": "ᤛᤣ",
                        "label": "Se (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤛᤤ",
                        "label": "Sai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤛᤥ",
                        "label": "So (Tumo ᤥ)"
                    },
                    {
                        "limbu": "ᤛᤢ",
                        "label": "Su (Uksu ᤢ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 3/10",
                "instruction": "Select the Limbu open vowel \"ae\" mark (Pechwa):",
                "targetDeva": "पेच्व (Pechwa)",
                "targetLatin": "Pechwa Mark (ᤧ)",
                "ruleTitle": "Pechwa Matra (ᤧ)",
                "ruleDesc": "Distinctive to Limbu orthography for open \"ae\" pronunciation.",
                "answer": "ᤁᤧ",
                "options": [
                    {
                        "limbu": "ᤁᤧ",
                        "label": "Kae (Pechwa ᤧ)"
                    },
                    {
                        "limbu": "ᤁᤣ",
                        "label": "Ke (Ettu ᤣ)"
                    },
                    {
                        "limbu": "ᤁᤤ",
                        "label": "Kai (Ainu ᤤ)"
                    },
                    {
                        "limbu": "ᤁᤥ",
                        "label": "Ko (Tumo ᤥ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 4/10",
                "instruction": "Which Chuk-sak subjoined final is used in \"Yak\" (ᤕᤰ)?",
                "targetDeva": "चुक्-क (Final -k)",
                "targetLatin": "Subjoined -k (ᤰ)",
                "ruleTitle": "Chuk-k (ᤰ)",
                "ruleDesc": "Subjoined small -k final consonant.",
                "answer": "ᤰ",
                "options": [
                    {
                        "limbu": "ᤰ",
                        "label": "Final -k (ᤰ)"
                    },
                    {
                        "limbu": "ᤱ",
                        "label": "Final -ng (ᤱ)"
                    },
                    {
                        "limbu": "ᤳ",
                        "label": "Final -t (ᤳ)"
                    },
                    {
                        "limbu": "ᤵ",
                        "label": "Final -p (ᤵ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 5/10",
                "instruction": "Identify the final nasal mark in \"Thung\" (ᤌᤢᤱ):",
                "targetDeva": "चुक्-ङ (Final -ng)",
                "targetLatin": "Subjoined -ng (ᤱ)",
                "ruleTitle": "Chuk-ng (ᤱ)",
                "ruleDesc": "Produces the velar nasal final in \"Yakthung\".",
                "answer": "ᤱ",
                "options": [
                    {
                        "limbu": "ᤱ",
                        "label": "Final -ng (ᤱ)"
                    },
                    {
                        "limbu": "ᤶ",
                        "label": "Final -m (ᤶ)"
                    },
                    {
                        "limbu": "ᤰ",
                        "label": "Final -k (ᤰ)"
                    },
                    {
                        "limbu": "ᤸ",
                        "label": "Final -l (ᤸ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 6/10",
                "instruction": "Select the conjunct -ya (Ektum-ya) in \"Chya\":",
                "targetDeva": "च्या (Chya)",
                "targetLatin": "Cha + Ektum-ya (ᤩ) + Amma",
                "ruleTitle": "Ektum-ya (ᤩ)",
                "ruleDesc": "Subjoined -ya cluster for Chyabrung drum.",
                "answer": "ᤆᤩᤠ",
                "options": [
                    {
                        "limbu": "ᤆᤩᤠ",
                        "label": "Chya (-ya ᤩ)"
                    },
                    {
                        "limbu": "ᤆᤪᤠ",
                        "label": "Chra (-ra ᤪ)"
                    },
                    {
                        "limbu": "ᤆᤫᤠ",
                        "label": "Chwa (-wa ᤫ)"
                    },
                    {
                        "limbu": "ᤆᤠ",
                        "label": "Chaa (plain)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 7/10",
                "instruction": "Identify the Muphreng Glottal Stop mark:",
                "targetDeva": "मुफ्रेङ् (Muphreng)",
                "targetLatin": "Muphreng Check (᤹)",
                "ruleTitle": "Muphreng (᤹)",
                "ruleDesc": "Abrupt glottal stop mark in Limbu speech.",
                "answer": "᤹",
                "options": [
                    {
                        "limbu": "᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤶ",
                        "label": "Chuk-m (ᤶ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 8/10",
                "instruction": "Which mark lengthens vowel duration (Kemphreng)?",
                "targetDeva": "केम्फ्रेङ् (Kemphreng)",
                "targetLatin": "Kemphreng (᤺)",
                "ruleTitle": "Kemphreng Sustained Tone (᤺)",
                "ruleDesc": "Sustained tone lengthener.",
                "answer": "᤺",
                "options": [
                    {
                        "limbu": "᤺",
                        "label": "Kemphreng (᤺)"
                    },
                    {
                        "limbu": "᤹",
                        "label": "Muphreng (᤹)"
                    },
                    {
                        "limbu": "᤻",
                        "label": "Sa-i (᤻)"
                    },
                    {
                        "limbu": "ᤠ",
                        "label": "Amma (ᤠ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 9/10",
                "instruction": "How do you write \"Kam\" (Friend) with final -m?",
                "targetDeva": "काम् (Kam)",
                "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
                "ruleTitle": "Ka + Amma + Chuk-m = ᤁᤠᤶ",
                "ruleDesc": "Root word for friend / companion.",
                "answer": "ᤁᤠᤶ",
                "options": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (-m ᤶ)"
                    },
                    {
                        "limbu": "ᤁᤠᤱ",
                        "label": "Kang (-ng ᤱ)"
                    },
                    {
                        "limbu": "ᤁᤠᤰ",
                        "label": "Kak (-k ᤰ)"
                    },
                    {
                        "limbu": "ᤁᤠᤳ",
                        "label": "Kat (-t ᤳ)"
                    }
                ]
            },
            {
                "badge": "👑 Boss Quiz • Question 10/10",
                "instruction": "What is the role of Sa-i mark (᤻)?",
                "targetDeva": "स-इ हलन्त (Sa-i)",
                "targetLatin": "Halanta Consonant Killer (᤻)",
                "ruleTitle": "Sa-i Halanta (᤻)",
                "ruleDesc": "Cancels the inherent vowel to form pure consonant.",
                "answer": "ᤁ᤻",
                "options": [
                    {
                        "limbu": "ᤁ᤻",
                        "label": "Pure Consonant (Sa-i ᤻)"
                    },
                    {
                        "limbu": "ᤁ᤹",
                        "label": "Glottal Stop (Muphreng ᤹)"
                    },
                    {
                        "limbu": "ᤁᤠ᤺",
                        "label": "Long Vowel (Kemphreng ᤺)"
                    },
                    {
                        "limbu": "ᤁᤠ",
                        "label": "Amma Vowel (ᤠ)"
                    }
                ]
            },
            {
                "fullLetter": "ᤁ",
                "halfLetter": "ᤰ",
                "devaHalf": "क्",
                "fullDeva": "क",
                "latinName": "Chuk-k",
                "fontKey": "Z = ट",
                "badge": "👑 Level 17 • Half-Letter Chuk-k",
                "instruction": "Half-Letter क् (Chuk-k): ᤁ (Ka) ➔ ᤰ (क्)",
                "targetDeva": "यक् (Yak)",
                "targetLatin": "Ya (ᤕ) + Chuk-k (ᤰ)",
                "ruleTitle": "ᤁ (Ka) ➔ ᤰ (क्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤁ becomes half letter ᤰ (चुक्-साक्). Example: ᤕ (Ya) + ᤰ (-k) = ᤕᤰ (Yak in Yakthung). Book font key: Z = ट.",
                "answer": "ᤕᤰ",
                "options": [
                    {
                        "limbu": "ᤕᤰ",
                        "label": "Yak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤕᤱ",
                        "label": "Yang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤕᤶ",
                        "label": "Yam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤕᤳ",
                        "label": "Yat (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤅ",
                "halfLetter": "ᤱ",
                "devaHalf": "ङ्",
                "fullDeva": "ङ",
                "latinName": "Chuk-ng",
                "fontKey": "उ° = ०",
                "badge": "👑 Level 17 • Half-Letter Chuk-ng",
                "instruction": "Half-Letter ङ् (Chuk-ng): ᤅ (Nga) ➔ ᤱ (ङ्)",
                "targetDeva": "थुङ् (Thung)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-ng (ᤱ)",
                "ruleTitle": "ᤅ (Nga) ➔ ᤱ (ङ्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤅ becomes half letter ᤱ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤱ (-ng) = ᤌᤢᤱ (Thung). Book font key: उ° = ०.",
                "answer": "ᤌᤢᤱ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤵ",
                        "label": "Thup (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤋ",
                "halfLetter": "ᤳ",
                "devaHalf": "त्",
                "fullDeva": "त",
                "latinName": "Chuk-t",
                "fontKey": "३ = ⌒",
                "badge": "👑 Level 17 • Half-Letter Chuk-t",
                "instruction": "Half-Letter त् (Chuk-t): ᤋ (Ta) ➔ ᤳ (त्)",
                "targetDeva": "नेत् (Net - Two / ᥈)",
                "targetLatin": "Ne (ᤏᤣ) + Chuk-t (ᤳ)",
                "ruleTitle": "ᤋ (Ta) ➔ ᤳ (त्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤋ becomes half letter ᤳ (चुक्-साक्). Example: ᤏᤣ (Ne) + ᤳ (-t) = ᤏᤣᤳ (Net = 2). Book font key: ३ = ⌒.",
                "answer": "ᤏᤣᤳ",
                "options": [
                    {
                        "limbu": "ᤏᤣᤳ",
                        "label": "Net (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤏᤣᤰ",
                        "label": "Nek (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤏᤣᤵ",
                        "label": "Nep (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤏᤣᤶ",
                        "label": "Nem (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤏ",
                "halfLetter": "ᤴ",
                "devaHalf": "न्",
                "fullDeva": "न",
                "latinName": "Chuk-n",
                "fontKey": "न = ᤴ",
                "badge": "✨ ᤏ = ᤴ • चुक् (न्) आधा अक्षर",
                "instruction": "Half-Letter न् (Chuk-n): ᤏ (Na) ➔ ᤴ (न्)",
                "targetDeva": "पान् (Pan - Word / Language)",
                "targetLatin": "Pa (ᤐᤠ) + Chuk-n (ᤴ)",
                "ruleTitle": "ᤏ (Na) ➔ ᤴ (न्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤏ becomes half letter ᤴ (चुक्-साक्). Example: ᤐᤠ (Paa) + ᤴ (-n) = ᤐᤠᤴ (Pan in Yakthung Pan!). Book font key: न = ᤴ.",
                "answer": "ᤐᤠᤴ",
                "options": [
                    {
                        "limbu": "ᤐᤠᤴ",
                        "label": "Pan (ᤴ = न्)"
                    },
                    {
                        "limbu": "ᤐᤠᤰ",
                        "label": "Pak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤐᤠᤱ",
                        "label": "Pang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤐᤠᤳ",
                        "label": "Pat (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤐ",
                "halfLetter": "ᤵ",
                "devaHalf": "प्",
                "fullDeva": "प",
                "latinName": "Chuk-p",
                "fontKey": "w = ч",
                "badge": "👑 Level 17 • Half-Letter Chuk-p",
                "instruction": "Half-Letter प् (Chuk-p): ᤐ (Pa) ➔ ᤵ (प्)",
                "targetDeva": "थिप् (Thip - Zero / ᥆)",
                "targetLatin": "Thi (ᤌᤡ) + Chuk-p (ᤵ)",
                "ruleTitle": "ᤐ (Pa) ➔ ᤵ (प्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤐ becomes half letter ᤵ (चुक्-साक्). Example: ᤌᤡ (Thi) + ᤵ (-p) = ᤌᤡᤵ (Thip = 0). Book font key: w = ч.",
                "answer": "ᤌᤡᤵ",
                "options": [
                    {
                        "limbu": "ᤌᤡᤰ",
                        "label": "Thik (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤌᤡᤵ",
                        "label": "Thip (ᤵ = प्)"
                    },
                    {
                        "limbu": "ᤌᤡᤱ",
                        "label": "Thing (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤡᤳ",
                        "label": "Thit (ᤳ = त्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤔ",
                "halfLetter": "ᤶ",
                "devaHalf": "म्",
                "fullDeva": "म",
                "latinName": "Chuk-m",
                "fontKey": "य = ५",
                "badge": "👑 Level 17 • Half-Letter Chuk-m",
                "instruction": "Half-Letter म् (Chuk-m): ᤔ (Ma) ➔ ᤶ (म्)",
                "targetDeva": "काम् (Kam - Friend)",
                "targetLatin": "Kaa (ᤁᤠ) + Chuk-m (ᤶ)",
                "ruleTitle": "ᤔ (Ma) ➔ ᤶ (म्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤔ becomes half letter ᤶ (चुक्-साक्). Example: ᤁᤠ (Kaa) + ᤶ (-m) = ᤁᤠᤶ (Kam = Friend). Book font key: य = ५.",
                "answer": "ᤁᤠᤶ",
                "options": [
                    {
                        "limbu": "ᤁᤠᤶ",
                        "label": "Kam (ᤶ = म्)"
                    },
                    {
                        "limbu": "ᤁᤠᤱ",
                        "label": "Kang (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤁᤠᤰ",
                        "label": "Kak (ᤰ = क्)"
                    },
                    {
                        "limbu": "ᤁᤠᤵ",
                        "label": "Kap (ᤵ = प्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤖ",
                "halfLetter": "ᤷ",
                "devaHalf": "र्",
                "fullDeva": "र",
                "latinName": "Chuk-r",
                "fontKey": "र = ,",
                "badge": "👑 Level 17 • Half-Letter Chuk-r",
                "instruction": "Half-Letter र् (Chuk-r): ᤖ (Ra) ➔ ᤷ (Chuk-r)",
                "targetDeva": "सर् (Sar)",
                "targetLatin": "Sa (ᤛ) + Chuk-r (ᤷ)",
                "ruleTitle": "ᤖ (Ra) ➔ ᤷ (र्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤖ becomes half letter ᤷ (चुक्-साक्). Example: ᤛ (Sa) + ᤷ (-r) = ᤛᤷ (Sar). Book font key: र = ,.",
                "answer": "ᤛᤷ",
                "options": [
                    {
                        "limbu": "ᤛᤷ",
                        "label": "Sar (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤛᤸ",
                        "label": "Sal (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤛᤳ",
                        "label": "Sat (ᤳ = त्)"
                    },
                    {
                        "limbu": "ᤛᤶ",
                        "label": "Sam (ᤶ = म्)"
                    }
                ]
            },
            {
                "fullLetter": "ᤗ",
                "halfLetter": "ᤸ",
                "devaHalf": "ल्",
                "fullDeva": "ल",
                "latinName": "Chuk-l",
                "fontKey": "u = प",
                "badge": "👑 Level 17 • Half-Letter Chuk-l",
                "instruction": "Half-Letter ल् (Chuk-l): ᤗ (La) ➔ ᤸ (Chuk-l)",
                "targetDeva": "थुल् (Thul)",
                "targetLatin": "Thu (ᤌᤢ) + Chuk-l (ᤸ)",
                "ruleTitle": "ᤗ (La) ➔ ᤸ (ल्) Half-Letter",
                "ruleDesc": "In Sirijonga script, full letter ᤗ becomes half letter ᤸ (चुक्-साक्). Example: ᤌᤢ (Thu) + ᤸ (-l) = ᤌᤢᤸ (Thul). Book font key: u = प.",
                "answer": "ᤌᤢᤸ",
                "options": [
                    {
                        "limbu": "ᤌᤢᤸ",
                        "label": "Thul (ᤸ = ल्)"
                    },
                    {
                        "limbu": "ᤌᤢᤷ",
                        "label": "Thur (ᤷ = र्)"
                    },
                    {
                        "limbu": "ᤌᤢᤱ",
                        "label": "Thung (ᤱ = ङ्)"
                    },
                    {
                        "limbu": "ᤌᤢᤰ",
                        "label": "Thuk (ᤰ = क्)"
                    }
                ]
            }
        ],
        "levelNum": 98
    },
    {
        "chapter": 14,
        "type": "trace",
        "title": "Trace Sacred Phrases",
        "icon": "ᤛᤣᤘᤠᤖᤥ",
        "letterIds": [
            "v_sewaro",
            "v_nogen",
            "p_yakthung_pan",
            "v_sirijonga"
        ],
        "levelNum": 99
    },
    {
        "chapter": 14,
        "type": "quiz",
        "title": "Level 100: Sirijonga Summit",
        "icon": "👑",
        "isBoss": true,
        "quizMode": "forward",
        "questionCount": 16,
        "passThreshold": 80,
        "xpReward": 300,
        "poolIds": [
            "ka",
            "kha",
            "ga",
            "nga",
            "cha",
            "chha",
            "ja",
            "na",
            "ta",
            "tha",
            "da",
            "dha",
            "pa",
            "pha",
            "ba",
            "bha",
            "ma",
            "ya",
            "ra",
            "la",
            "wa",
            "sha",
            "sa",
            "ha",
            "gha",
            "v_nam",
            "v_laba",
            "v_wa",
            "v_phung",
            "v_kham",
            "v_amma",
            "v_amba",
            "v_chhang",
            "w_kam",
            "v_yakthung",
            "v_cha",
            "v_sha",
            "v_him",
            "w_pan",
            "v_gam",
            "v_sewaro",
            "v_nogen",
            "v_nuba",
            "v_hang",
            "v_mang",
            "v_sirijonga",
            "v_chyabrung",
            "v_mundhum",
            "v_tang",
            "v_dhan",
            "num_1",
            "num_5",
            "num_10",
            "num_100"
        ],
        "levelNum": 100
    }
];

let curriculumLoadedFromRemote = false;

function applyCurriculumData(data) {
    if (!data) return;
    if (data.consonants && Array.isArray(data.consonants)) SIRIJONGA_25 = data.consonants;
    if (data.vowels && Array.isArray(data.vowels)) KUBUNG_VOWELS_9 = data.vowels;
    if (data.numbers && Array.isArray(data.numbers)) KHANIN_NUMBERS = data.numbers;
    if (data.extraNumbers && Array.isArray(data.extraNumbers)) EXTRA_NUMBERS = data.extraNumbers;
    if (data.saknam8Letters && Array.isArray(data.saknam8Letters)) SAKNAM_8_LETTERS = data.saknam8Letters;
    if (data.naukhariForms && Array.isArray(data.naukhariForms)) NAUKHARI_FORMS = data.naukhariForms;
    if (data.saknamMatras && Array.isArray(data.saknamMatras)) SAKNAM_MATRAS = data.saknamMatras;
    if (data.chukFinals && Array.isArray(data.chukFinals)) CHUK_FINALS = data.chukFinals;
    if (data.ektumConjuncts && Array.isArray(data.ektumConjuncts)) EKTUM_CONJUNCTS = data.ektumConjuncts;
    if (data.kusekMarks && Array.isArray(data.kusekMarks)) KUSEK_MARKS = data.kusekMarks;
    if (data.chuk7Letters && Array.isArray(data.chuk7Letters)) CHUK_7_LETTERS = data.chuk7Letters;
    if (data.kaMatraCombos8 && Array.isArray(data.kaMatraCombos8)) KA_MATRA_COMBOS_8 = data.kaMatraCombos8;
    if (data.consonantMatraCombos && Array.isArray(data.consonantMatraCombos)) CONSONANT_MATRA_COMBOS = data.consonantMatraCombos;
    if (data.vocabTraceItems && Array.isArray(data.vocabTraceItems)) VOCAB_TRACE_ITEMS = data.vocabTraceItems;
    if (data.nepaliReadingPracticeWords && Array.isArray(data.nepaliReadingPracticeWords)) NEPALI_READING_PRACTICE_WORDS = data.nepaliReadingPracticeWords;
    if (data.nepaliFullWords && Array.isArray(data.nepaliFullWords)) NEPALI_FULL_WORDS = data.nepaliFullWords;

    if (data.saknamLevel14Items && Array.isArray(data.saknamLevel14Items)) SAKNAM_LEVEL_14_ITEMS = data.saknamLevel14Items;
    if (data.chukLevel15Items && Array.isArray(data.chukLevel15Items)) CHUK_LEVEL_15_ITEMS = data.chukLevel15Items;
    if (data.marksLevel16Items && Array.isArray(data.marksLevel16Items)) MARKS_LEVEL_16_ITEMS = data.marksLevel16Items;
    if (data.bossLevel17Items && Array.isArray(data.bossLevel17Items)) BOSS_LEVEL_17_ITEMS = data.bossLevel17Items;

    if (data.villagePhrases && Array.isArray(data.villagePhrases)) {
        VILLAGE_PHRASES = data.villagePhrases;
    } else if (data.vocabulary && Array.isArray(data.vocabulary)) {
        VILLAGE_PHRASES = data.vocabulary;
    }

    if (data.chapters && Array.isArray(data.chapters)) CHAPTERS = data.chapters;
    if (data.levels && Array.isArray(data.levels)) {
        ADVENTURE_LEVELS = data.levels;
    } else if (data.adventureLevels && Array.isArray(data.adventureLevels)) {
        ADVENTURE_LEVELS = data.adventureLevels;
    }

    CONSONANT_CHUK_COMBOS = buildConsonantChukCombos(SIRIJONGA_25, CHUK_7_LETTERS);
    EKTUM_KUSEK_6 = buildEktumKusek6(SIRIJONGA_25);
    CONSONANT_EKTUM_COMBOS = buildConsonantEktumCombos(SIRIJONGA_25);
    ALL_TRACEABLE_ITEMS = [
        ...SIRIJONGA_25,
        ...KUBUNG_VOWELS_9,
        ...SAKNAM_8_LETTERS,
        ...CONSONANT_MATRA_COMBOS,
        ...CONSONANT_CHUK_COMBOS,
        ...EKTUM_KUSEK_6,
        ...CONSONANT_EKTUM_COMBOS,
        ...CHUK_7_LETTERS,
        ...KHANIN_NUMBERS,
        ...EXTRA_NUMBERS,
        ...VOCAB_TRACE_ITEMS,
        ...NEPALI_READING_PRACTICE_WORDS,
        ...NEPALI_FULL_WORDS
    ];
    ALL_25_CONSONANT_IDS = SIRIJONGA_25.map(c => c.id);

    ADVENTURE_LEVELS.forEach(lvl => {
        if (lvl.type === 'quiz' && (!lvl.poolIds || lvl.poolIds.length === 0)) {
            lvl.poolIds = ALL_25_CONSONANT_IDS;
        }
    });

    console.log('[Curriculum] Dynamic load complete. Levels:', ADVENTURE_LEVELS.length);
    if (typeof populateDevJumpSelect === 'function') populateDevJumpSelect();
    if (typeof updateDevModeUI === 'function') updateDevModeUI();
    if (typeof updateHudDisplay === 'function') updateHudDisplay();
}

async function loadCurriculumData() {
    try {
        const res = await fetch('data/curriculum.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        applyCurriculumData(data);
        curriculumLoadedFromRemote = true;
    } catch (err) {
        console.info('[Curriculum] Using built-in curriculum data:', err);
        if (typeof populateDevJumpSelect === 'function') populateDevJumpSelect();
    }
}

function getLetterById(id) {
    return ALL_TRACEABLE_ITEMS.find(item => item.id === id) || SIRIJONGA_25[0];
}

function getCurrentLetterObj() {
    if (session.isSinglePractice && session.activeLevel && session.activeLevel.singleItem) {
        return session.activeLevel.singleItem;
    }
    if (!session.activeLevel || !Array.isArray(session.activeLevel.letterIds)) {
        return SIRIJONGA_25[0];
    }
    const id = session.activeLevel.letterIds[session.stepIdx];
    return getLetterById(id);
}

/**
 * Shared sampler: picks 1 distinct item per bucket (preferring distinct base consonants),
 * fills up to `count` from fallbackPool, and shuffles cleanly.
 */
function pickUniqueRandomComboIds(bucketPools, fallbackPool, count = 12) {
    const picked = [];
    const usedIds = new Set();
    const usedBases = new Set();

    const pickOne = (candidates) => {
        if (!candidates || candidates.length === 0) return null;
        const freshBase = candidates.filter(c => c && !usedIds.has(c.id) && !usedBases.has(c.baseId || c.id));
        const unusedId = candidates.filter(c => c && !usedIds.has(c.id));
        const pool = freshBase.length > 0 ? freshBase : (unusedId.length > 0 ? unusedId : candidates);
        return pool[Math.floor(Math.random() * pool.length)];
    };

    for (const bucket of bucketPools) {
        if (picked.length >= count) break;
        const match = pickOne(bucket);
        if (match && !usedIds.has(match.id)) {
            picked.push(match.id);
            usedIds.add(match.id);
            usedBases.add(match.baseId || match.id);
        }
    }

    let guard = 0;
    while (picked.length < count && guard < 120) {
        guard++;
        const extra = pickOne(fallbackPool);
        if (extra && !usedIds.has(extra.id)) {
            picked.push(extra.id);
            usedIds.add(extra.id);
            usedBases.add(extra.baseId || extra.id);
        }
    }

    for (let i = picked.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [picked[i], picked[j]] = [picked[j], picked[i]];
    }
    return picked.slice(0, count);
}

function buildDynamicQuizPoolFromSampler(samplerFn, poolSize = 24) {
    const merged = Array.from(new Set([...samplerFn(12), ...samplerFn(12)]));
    let guard = 0;
    while (merged.length < poolSize && guard < 10) {
        guard++;
        for (const id of samplerFn(12)) {
            if (!merged.includes(id)) merged.push(id);
            if (merged.length >= poolSize) break;
        }
    }
    return merged.slice(0, poolSize);
}

/**
 * Generates N (default 12) random consonant+vowel syllable IDs guaranteeing
 * coverage of all 9 vowel sounds (inherent base 'a' + 8 matras: aa, i, u, e, ai, o, au, ae).
 */
function buildRandomConsonantVowelIds(count = 12) {
    const matraSuffixes = ['_aa', '_i', '_u', '_e', '_ai', '_o', '_au', '_ae'];
    const combos = Array.isArray(CONSONANT_MATRA_COMBOS) ? CONSONANT_MATRA_COMBOS : [];
    const bases = Array.isArray(SIRIJONGA_25) ? SIRIJONGA_25 : [];
    const buckets = [bases, ...matraSuffixes.map(sfx => combos.filter(c => c && c.id && c.id.endsWith(sfx)))];
    return pickUniqueRandomComboIds(buckets, [...combos, ...bases], count);
}

function buildRandomConsonantVowelQuizPool(poolSize = 24) {
    return buildDynamicQuizPoolFromSampler(buildRandomConsonantVowelIds, poolSize);
}

/**
 * Generates N (default 12) random consonant + Chuk-sak half-letter syllable IDs
 * guaranteeing coverage of all 8 Chuk-sak half letters joined to random consonants.
 */
function buildRandomConsonantChukIds(count = 12) {
    const chukIds = (Array.isArray(CHUK_7_LETTERS) ? CHUK_7_LETTERS : []).map(c => c.id);
    const combos = Array.isArray(CONSONANT_CHUK_COMBOS) ? CONSONANT_CHUK_COMBOS : [];
    const buckets = chukIds.map(cid => combos.filter(c => c && c.chukId === cid));
    return pickUniqueRandomComboIds(buckets, combos, count);
}

function buildRandomConsonantChukQuizPool(poolSize = 24) {
    return buildDynamicQuizPoolFromSampler(buildRandomConsonantChukIds, poolSize);
}

/**
 * Generates N (default 12) random consonant + Ektum-sak / Kusek-sak mark syllable IDs
 * guaranteeing coverage of all 6 conjuncts & sound marks (ᤩ, ᤪ, ᤫ, ᤹, ᤺, ᤻).
 */
function buildRandomConsonantEktumIds(count = 12) {
    const markIds = EKTUM_KUSEK_MARKS_META.map(m => m.id);
    const combos = Array.isArray(CONSONANT_EKTUM_COMBOS) ? CONSONANT_EKTUM_COMBOS : [];
    const buckets = markIds.map(mid => combos.filter(c => c && c.markId === mid));
    return pickUniqueRandomComboIds(buckets, combos, count);
}

function buildRandomConsonantEktumQuizPool(poolSize = 24) {
    return buildDynamicQuizPoolFromSampler(buildRandomConsonantEktumIds, poolSize);
}

/**
 * Generates 12 combined practice IDs spanning Consonants/Vowels, Consonant+Matra,
 * Consonant+Chuk-sak, and Consonant+Ektum/Kusek Marks + real words.
 */
function buildRandomCombinedAllIds(count = 12) {
    const basesAndVowels = [...(SIRIJONGA_25 || []), ...(KUBUNG_VOWELS_9 || [])];
    const matraCombos = Array.isArray(CONSONANT_MATRA_COMBOS) ? CONSONANT_MATRA_COMBOS : [];
    const chukCombos = Array.isArray(CONSONANT_CHUK_COMBOS) ? CONSONANT_CHUK_COMBOS : [];
    const ektumCombos = Array.isArray(CONSONANT_EKTUM_COMBOS) ? CONSONANT_EKTUM_COMBOS : [];
    const practiceWords = (Array.isArray(NEPALI_READING_PRACTICE_WORDS) && NEPALI_READING_PRACTICE_WORDS.length > 0)
        ? NEPALI_READING_PRACTICE_WORDS
        : (Array.isArray(VOCAB_TRACE_ITEMS) ? VOCAB_TRACE_ITEMS : []);
    const buckets = [
        basesAndVowels,
        matraCombos, chukCombos, ektumCombos,
        practiceWords, matraCombos, chukCombos, ektumCombos,
        practiceWords, matraCombos, chukCombos, ektumCombos
    ];
    return pickUniqueRandomComboIds(buckets, [...practiceWords, ...chukCombos, ...ektumCombos, ...matraCombos], count);
}

/**
 * Generates 12 random Nepali reading-practice word IDs in Sirijonga script (for Level 29 word tracing).
 */
function buildRandomCombinedWordsIds(count = 12) {
    const words = (Array.isArray(NEPALI_READING_PRACTICE_WORDS) && NEPALI_READING_PRACTICE_WORDS.length > 0)
        ? NEPALI_READING_PRACTICE_WORDS
        : (Array.isArray(VOCAB_TRACE_ITEMS) ? VOCAB_TRACE_ITEMS : []);
    const buckets = new Array(count).fill(words);
    return pickUniqueRandomComboIds(buckets, words, count);
}

function buildRandomCombinedAllQuizPool(poolSize = 24) {
    const merged = Array.from(new Set([...buildRandomCombinedWordsIds(10), ...buildRandomCombinedAllIds(12)]));
    let guard = 0;
    while (merged.length < poolSize && guard < 12) {
        guard++;
        for (const id of buildRandomCombinedAllIds(12)) {
            if (!merged.includes(id)) merged.push(id);
            if (merged.length >= poolSize) break;
        }
    }
    return merged.slice(0, poolSize);
}

if (typeof window !== 'undefined') {
    window.buildRandomConsonantVowelIds = buildRandomConsonantVowelIds;
    window.buildRandomConsonantVowelQuizPool = buildRandomConsonantVowelQuizPool;
    window.buildRandomConsonantChukIds = buildRandomConsonantChukIds;
    window.buildRandomConsonantChukQuizPool = buildRandomConsonantChukQuizPool;
    window.buildRandomConsonantEktumIds = buildRandomConsonantEktumIds;
    window.buildRandomConsonantEktumQuizPool = buildRandomConsonantEktumQuizPool;
    window.buildRandomCombinedAllIds = buildRandomCombinedAllIds;
    window.buildRandomCombinedWordsIds = buildRandomCombinedWordsIds;
    window.buildRandomCombinedAllQuizPool = buildRandomCombinedAllQuizPool;
}

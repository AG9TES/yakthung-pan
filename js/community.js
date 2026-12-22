/**
 * Yakthung Pan • Community, Yakthung & Nepali BS Festival Calendar, 7 PM Word Reminder, Ad Hints & Donate Module
 * Features:
 *  1. Interactive Bikram Sambat (BS) Cultural Festival Calendar (9 Gate Poush Chasok Tangnam, Sirijonga Jayanti, Kokphekwa, Ubhauli, etc.)
 *  2. Daily "Word of the Day" 7:00 PM Android APK Push Reminder + Starting Page preview toggle
 *  3. Rewarded Ad Quiz Hint (💡) system bridging window.AndroidAds or 3s preview sponsor countdown
 *  4. Support / Donate modal
 */

const REMINDER_STORAGE_KEY = 'yakthung_daily_word_reminder_v1';

// Easy-to-edit Featured Heritage Sponsor profile (replace img/sponsor_placeholder.jpg + fields below anytime)
const FEATURED_SPONSOR = {
    name: 'Naresh Kumar Iwaram',
    badge: 'Community Heritage Sponsor',
    photo: 'img/sponsor_placeholder.jpg',
    location: 'Yakthung Pan Heritage Sponsor',
    message: 'Thank you so much, Naresh Kumar Iwaram, for your generous support and help in keeping Yakthung Pan free for everyone learning Phedape Limbu. Sewaro & Nogen!',
    facebook: 'https://www.facebook.com/profile.php?id=61567704095394',
    instagram: '',
    youtube: '',
    website: ''
};

const WORD_OF_DAY_BANK = [
    { limbu: 'ᤆᤫᤠ', latin: 'Chwa', deva: 'च्वा', en: 'Water (Phedape)', ne: 'पानी' },
    { limbu: 'ᤛᤣᤘᤠᤖᤥ', latin: 'Sewaro', deva: 'सेवारो', en: 'Respectful Hello', ne: 'नमस्कार' },
    { limbu: 'ᤏᤥᤃᤣᤴ', latin: 'Nogen', deva: 'नोगेंन्', en: 'Thank You', ne: 'धन्यवाद' },
    { limbu: 'ᤏᤢᤒᤠᤖᤥ', latin: 'Nubaro', deva: 'नुबारो', en: 'I am well / Fine', ne: 'मलाई सन्चै छ' },
    { limbu: 'ᤁᤠᤶ', latin: 'Kam', deva: 'काम्', en: 'Friend', ne: 'साथी' },
    { limbu: 'ᤑᤢᤱ', latin: 'Phung', deva: 'फुङ्', en: 'Flower / Blossom', ne: 'फूल' },
    { limbu: 'ᤆᤩᤠᤒᤪᤢᤱ', latin: 'Chyabrung', deva: 'च्याब्रुङ', en: 'Sacred Drum', ne: 'च्याब्रुङ' }
];

// Nepali Bikram Sambat (BS) Month Table anchored at 2083-01-01 BS == 2026-04-14 AD
const BS_MONTH_NAMES_EN = ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
const BS_MONTH_NAMES_NP = ['बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फाल्गुन', 'चैत'];
const BS_CALENDAR_DAYS = {
    2082: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 29, 30],
    2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2084: [31, 31, 32, 31, 31, 30, 30, 29, 30, 29, 30, 31]
};
const ANCHOR_BS_2083_UTC = Date.UTC(2026, 3, 14); // 2026-04-14 == 1 Baisakh 2083 BS

function adToBs(dateObj = new Date()) {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    const targetUtc = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    let deltaDays = Math.round((targetUtc - ANCHOR_BS_2083_UTC) / 86400000);

    let bsYear = 2083;
    if (deltaDays >= 0) {
        while (BS_CALENDAR_DAYS[bsYear]) {
            const yearLen = BS_CALENDAR_DAYS[bsYear].reduce((a, b) => a + b, 0);
            if (deltaDays < yearLen) break;
            deltaDays -= yearLen;
            bsYear++;
        }
        const months = BS_CALENDAR_DAYS[bsYear] || BS_CALENDAR_DAYS[2083];
        for (let mIdx = 0; mIdx < 12; mIdx++) {
            if (deltaDays < months[mIdx]) {
                return {
                    year: bsYear,
                    monthIdx: mIdx,
                    monthEn: BS_MONTH_NAMES_EN[mIdx],
                    monthNp: BS_MONTH_NAMES_NP[mIdx],
                    day: deltaDays + 1,
                    adDate: new Date(targetUtc)
                };
            }
            deltaDays -= months[mIdx];
        }
    } else {
        bsYear = 2082;
        const monthsPrev = BS_CALENDAR_DAYS[2082];
        const prevLen = monthsPrev.reduce((a, b) => a + b, 0);
        let pos = prevLen + deltaDays;
        if (pos < 0) pos = 0;
        for (let mIdx = 0; mIdx < 12; mIdx++) {
            if (pos < monthsPrev[mIdx]) {
                return {
                    year: bsYear,
                    monthIdx: mIdx,
                    monthEn: BS_MONTH_NAMES_EN[mIdx],
                    monthNp: BS_MONTH_NAMES_NP[mIdx],
                    day: pos + 1,
                    adDate: new Date(targetUtc)
                };
            }
            pos -= monthsPrev[mIdx];
        }
    }
    return { year: 2083, monthIdx: 0, monthEn: 'Baisakh', monthNp: 'बैशाख', day: 1, adDate: new Date(targetUtc) };
}

function bsToAd(bsYear, monthIdx, bsDay) {
    let offset = 0;
    if (bsYear >= 2083) {
        for (let y = 2083; y < bsYear; y++) {
            offset += (BS_CALENDAR_DAYS[y] || BS_CALENDAR_DAYS[2083]).reduce((a, b) => a + b, 0);
        }
    } else {
        for (let y = bsYear; y < 2083; y++) {
            offset -= (BS_CALENDAR_DAYS[y] || BS_CALENDAR_DAYS[2082]).reduce((a, b) => a + b, 0);
        }
    }
    const months = BS_CALENDAR_DAYS[bsYear] || BS_CALENDAR_DAYS[2083];
    for (let m = 0; m < monthIdx; m++) offset += months[m];
    offset += (bsDay - 1);
    const utcMs = ANCHOR_BS_2083_UTC + offset * 86400000;
    const d = new Date(utcMs);
    return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

// Major Yakthung & Nepali Cultural Calendar Events (BS monthIdx: 0=Baisakh .. 8=Poush, 9=Magh, 10=Falgun, 11=Chaitra)
const YAKTHUNG_FESTIVAL_EVENTS = [
    {
        id: 'evt_chasok_2083',
        bsYear: 2083, monthIdx: 8, bsDay: 9, durationDays: 5,
        emoji: '🌾',
        nameEn: 'Chasok Tangnam & Udhauli Parva Starts',
        nameNe: 'चासोक तङ्नाम / उधौली पर्व सुरु (९ पुष)',
        limbu: 'ᤆᤠᤛᤥᤰ ᤋᤱᤏᤠᤶ',
        latin: 'Chasok Tangnam',
        desc: '5-day harvest thanksgiving festival beginning 9 Gate Poush (Udhauli): first-crop offering to Tagera Ningwaphumang, Chyabrung & Yalang dances.'
    },
    {
        id: 'evt_sirijonga_2083',
        bsYear: 2083, monthIdx: 8, bsDay: 9, durationDays: 1,
        emoji: '📜',
        nameEn: 'Te-ongsi Sirijonga Jayanti',
        nameNe: 'ते-अङ्सी सिरिजङ्गा जयन्ती',
        limbu: 'ᤛᤡᤖᤡᤈᤱᤃᤠ',
        latin: 'Sirijonga',
        desc: 'Honoring Te-ongsi Sirijonga Xin Thebe, scholar & pioneer who revived the Sirijonga Limbu script.'
    },
    {
        id: 'evt_tamu_lhosar_2083',
        bsYear: 2083, monthIdx: 8, bsDay: 15, durationDays: 1,
        emoji: '🏔️',
        nameEn: 'Tamu Lhosar',
        nameNe: 'तमु ल्होसार',
        limbu: 'ᤕᤰᤌᤢᤱ ᤗᤠᤈᤣ',
        latin: 'Sewaro',
        desc: 'Mid-winter Himalayan cultural celebration observed across Nepal (15 Gate Poush).'
    },
    {
        id: 'evt_kokphekwa_2083',
        bsYear: 2083, monthIdx: 9, bsDay: 1, durationDays: 1,
        emoji: '🍠',
        nameEn: 'Kokphekwa Tangnam (Maghe Sankranti)',
        nameNe: 'कोक्फेक्वा तङ्नाम / माघे संक्रान्ति (१ माघ)',
        limbu: 'ᤁᤥᤰᤑᤣᤰᤘᤠ ᤋᤱᤏᤠᤶ',
        latin: 'Kokphekwa Tangnam',
        desc: '1 Gate Magh: Traditional Yakthung seasonal New Year feast with forest yams, sesame sweets, and river blessings.'
    },
    {
        id: 'evt_falgun_purnima_2083',
        bsYear: 2083, monthIdx: 10, bsDay: 19, durationDays: 1,
        emoji: '🎨',
        nameEn: 'Fagu Purnima (Hill Holi)',
        nameNe: 'फागु पुर्णिमा (१९ फाल्गुन)',
        limbu: 'ᤑᤢᤱ ᤏᤢᤒᤠ',
        latin: 'Phung Nuba',
        desc: 'Spring color festival celebrated across eastern hills including Phedap & Terhathum.'
    },
    {
        id: 'evt_new_year_2084',
        bsYear: 2084, monthIdx: 0, bsDay: 1, durationDays: 1,
        emoji: '🎆',
        nameEn: 'Nepali New Year 2084 BS',
        nameNe: 'नयाँ वर्ष २०८४ सुरु (१ बैशाख)',
        limbu: 'ᤛᤣᤘᤠᤖᤥ',
        latin: 'Nawa Barsha Sewaro',
        desc: '1 Gate Baisakh 2084: Warm community greetings for the new Bikram Sambat year.'
    },
    {
        id: 'evt_ubhauli_2084',
        bsYear: 2084, monthIdx: 1, bsDay: 7, durationDays: 3,
        emoji: '🌱',
        nameEn: 'Ubhauli / Yakwa Tangnam',
        nameNe: 'उभौली / यक्वा तङ्नाम (७ जेठ)',
        limbu: 'ᤕᤰᤘᤠ ᤋᤱᤏᤠᤶ',
        latin: 'Yakwa Tangnam',
        desc: 'Spring planting & rain prayer festival (Ubhauli / Yakwa) celebrating nature & community harmony.'
    },
    {
        id: 'evt_tihar_balihang_2083',
        bsYear: 2083, monthIdx: 6, bsDay: 22, durationDays: 5,
        emoji: '🪔',
        nameEn: 'Balihang Tangnam / Tihar',
        nameNe: 'बलिहाङ तङ्नाम / तिहार (२२ कार्तिक)',
        limbu: 'ᤒᤗᤡᤜᤠᤱ ᤋᤱᤏᤠᤶ',
        latin: 'Balihang Tangnam',
        desc: 'Traditional Limbu festival of lights, lamps (Mephama), and night Larange / Deusi songs.'
    }
];

let calendarViewState = {
    bsYear: 2083,
    monthIdx: 7, // zero-based (7 = Mangsir, 8 = Poush)
    selectedBsDay: null
};

// -------------------- 1. WORD OF THE DAY & 7 PM PUSH REMINDER --------------------
function getWordOfTheDay() {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - startOfYear) / 86400000);
    return WORD_OF_DAY_BANK[dayOfYear % WORD_OF_DAY_BANK.length];
}

function buildDailyReminderPayload() {
    const w = getWordOfTheDay();
    const streak = (typeof progress !== 'undefined' && progress && Number(progress.streak)) || 1;
    const rewardXp = (typeof getDailyStreakStatus === 'function')
        ? (getDailyStreakStatus().todayReward?.xp || 15)
        : 25;
    return {
        title: `🔥 Yakthung Pan • 7 PM Daily Practice`,
        body: `🔥 Don't break your ${streak}-day streak! Today's Phedape word: ${w.latin} (${w.limbu}) — Claim +${rewardXp} XP!`,
        word: w
    };
}

function isDailyWordReminderEnabled() {
    try {
        const val = localStorage.getItem(REMINDER_STORAGE_KEY);
        return val !== 'false'; // enabled by default
    } catch (e) {
        return true;
    }
}

function syncNativeDailyReminder(enable) {
    try {
        localStorage.setItem(REMINDER_STORAGE_KEY, enable ? 'true' : 'false');
    } catch (e) {}

    const payload = buildDailyReminderPayload();
    if (typeof window !== 'undefined' && window.AndroidNotify) {
        try {
            if (enable && typeof window.AndroidNotify.scheduleDailyReminder === 'function') {
                window.AndroidNotify.scheduleDailyReminder(payload.title, payload.body, 19, 0);
            } else if (!enable && typeof window.AndroidNotify.cancelDailyReminder === 'function') {
                window.AndroidNotify.cancelDailyReminder();
            }
        } catch (e) {}
    }
    updateStartPageFeatureWidgets();
}

function toggleDailyWordReminder() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const next = !isDailyWordReminderEnabled();
    syncNativeDailyReminder(next);
    if (next && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try { Notification.requestPermission().catch(() => {}); } catch (e) {}
    }
    if (typeof showToast === 'function') {
        showToast(next ? '🔔 Daily 7:00 PM Word Reminder ON!' : '🔕 7:00 PM Word Reminder paused.', next ? '🔔' : '🔕');
    }
}

function triggerTestWordNotification() {
    if (typeof triggerHaptic === 'function') triggerHaptic('medium');
    const payload = buildDailyReminderPayload();
    if (typeof window !== 'undefined' && window.AndroidNotify && typeof window.AndroidNotify.sendTestNotification === 'function') {
        try {
            window.AndroidNotify.sendTestNotification(payload.title, payload.body);
            if (typeof showToast === 'function') showToast('Sent 7 PM Word of the Day notification!', '📲');
            return;
        } catch (e) {}
    }
    if (typeof Notification !== 'undefined') {
        if (Notification.permission === 'granted') {
            new Notification(payload.title, { body: payload.body, icon: 'icons/icon-192.png' });
            return;
        } else if (Notification.permission === 'default') {
            Notification.requestPermission().then(perm => {
                if (perm === 'granted') {
                    new Notification(payload.title, { body: payload.body, icon: 'icons/icon-192.png' });
                } else if (typeof showToast === 'function') {
                    showToast(payload.body, '🔔');
                }
            }).catch(() => {
                if (typeof showToast === 'function') showToast(payload.body, '🔔');
            });
            return;
        }
    }
    if (typeof showToast === 'function') showToast(payload.body, '🔔');
}

// -------------------- 2. CULTURAL FESTIVAL QUIZ (CHASOK TANGNAM) --------------------
// -------------------- 2. CULTURAL FESTIVAL CALENDAR (BIKRAM SAMBAT) --------------------
function getUpcomingFestivalEvents(refDate = new Date()) {
    const todayMid = Date.UTC(refDate.getFullYear(), refDate.getMonth(), refDate.getDate());
    return YAKTHUNG_FESTIVAL_EVENTS.map(ev => {
        const adStart = bsToAd(ev.bsYear, ev.monthIdx, ev.bsDay);
        const startMid = Date.UTC(adStart.getFullYear(), adStart.getMonth(), adStart.getDate());
        const endMid = startMid + ((ev.durationDays || 1) - 1) * 86400000;
        const diffDays = Math.round((startMid - todayMid) / 86400000);
        const isActive = todayMid >= startMid && todayMid <= endMid;
        return {
            ...ev,
            adDate: adStart,
            adDateStr: adStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            bsDateStr: `${ev.bsDay} Gate ${BS_MONTH_NAMES_EN[ev.monthIdx]} ${ev.bsYear}`,
            diffDays,
            isActive
        };
    }).sort((a, b) => {
        const aFuture = a.isActive || a.diffDays >= 0;
        const bFuture = b.isActive || b.diffDays >= 0;
        if (aFuture && !bFuture) return -1;
        if (!aFuture && bFuture) return 1;
        return Math.abs(a.diffDays) - Math.abs(b.diffDays);
    });
}

function formatEventCountdown(ev) {
    if (!ev) return '';
    if (ev.isActive) return '🎉 Happening Now!';
    if (ev.diffDays === 0) return '🎉 Today!';
    if (ev.diffDays === 1) return 'Tomorrow!';
    if (ev.diffDays > 1) return `In ${ev.diffDays} days`;
    return `${Math.abs(ev.diffDays)}d ago`;
}

function updateStartPageFeatureWidgets() {
    const now = new Date();
    const todayBs = adToBs(now);
    const upcoming = getUpcomingFestivalEvents(now);
    const nextEvt = upcoming[0];

    const statusPill = document.getElementById('startFestivalBadgeStatus');
    const titleEl = document.getElementById('startFestivalCardTitle');
    const ctaEl = document.getElementById('startFestivalCta');
    if (titleEl) {
        titleEl.textContent = `Today: ${todayBs.day} Gate ${todayBs.monthEn} ${todayBs.year}`;
    }
    if (statusPill && nextEvt) {
        statusPill.textContent = formatEventCountdown(nextEvt);
        statusPill.className = (nextEvt.isActive || nextEvt.diffDays <= 14)
            ? 'text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/35 animate-pulse'
            : 'text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35';
    }
    if (ctaEl && nextEvt) {
        ctaEl.textContent = `${nextEvt.emoji} ${nextEvt.nameEn} • ${nextEvt.bsDay} Gate ${BS_MONTH_NAMES_EN[nextEvt.monthIdx]} (${nextEvt.adDateStr})`;
    }

    const w = getWordOfTheDay();
    const wEl = document.getElementById('startWordOfDayText');
    if (wEl) wEl.textContent = `${w.latin} (${w.limbu}) — ${w.en}`;

    const remBtn = document.getElementById('startReminderToggleBtn');
    const enabled = isDailyWordReminderEnabled();
    if (remBtn) {
        remBtn.textContent = enabled ? '7:00 PM: ON' : '7:00 PM: OFF';
        remBtn.className = enabled
            ? 'px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 text-[9px] font-extrabold cursor-pointer'
            : 'px-2 py-0.5 rounded-full bg-white/10 text-slate-400 border border-white/15 text-[9px] font-extrabold cursor-pointer';
    }
    updateSponsorWidgets();
}

function openFestivalCalendarModal() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const todayBs = adToBs(new Date());
    calendarViewState = {
        bsYear: todayBs.year,
        monthIdx: todayBs.monthIdx,
        selectedBsDay: todayBs.day
    };
    renderFestivalCalendarModal();
    const m = document.getElementById('festivalCalendarModal');
    if (m) m.classList.remove('hidden');
}

function closeFestivalCalendarModal() {
    const m = document.getElementById('festivalCalendarModal');
    if (m) m.classList.add('hidden');
    updateStartPageFeatureWidgets();
}

function changeCalendarMonth(delta) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    let y = calendarViewState.bsYear;
    let m = calendarViewState.monthIdx + delta;
    if (m > 11) {
        if (BS_CALENDAR_DAYS[y + 1]) { y++; m = 0; }
        else m = 11;
    } else if (m < 0) {
        if (BS_CALENDAR_DAYS[y - 1]) { y--; m = 11; }
        else m = 0;
    }
    calendarViewState.bsYear = y;
    calendarViewState.monthIdx = m;
    calendarViewState.selectedBsDay = 1;
    renderFestivalCalendarModal();
}

function jumpToCalendarDate(bsYear, monthIdx, bsDay) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    calendarViewState.bsYear = bsYear;
    calendarViewState.monthIdx = monthIdx;
    calendarViewState.selectedBsDay = bsDay;
    renderFestivalCalendarModal();
}

function selectCalendarDay(bsDay) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    calendarViewState.selectedBsDay = bsDay;
    renderFestivalCalendarModal();
}

function renderFestivalCalendarModal() {
    const now = new Date();
    const todayBs = adToBs(now);
    const y = calendarViewState.bsYear;
    const mIdx = calendarViewState.monthIdx;
    const daysArr = BS_CALENDAR_DAYS[y] || BS_CALENDAR_DAYS[2083];
    const totalDays = daysArr[mIdx] || 30;
    const firstAd = bsToAd(y, mIdx, 1);
    const startWeekday = firstAd.getDay(); // 0=Sun..6=Sat

    const todayPill = document.getElementById('festivalTodayBsBadge');
    if (todayPill) {
        todayPill.textContent = `Today: ${todayBs.day} Gate ${todayBs.monthEn} ${todayBs.year} BS`;
    }

    const headerTitle = document.getElementById('festivalMonthTitle');
    if (headerTitle) {
        const lastAd = bsToAd(y, mIdx, totalDays);
        const spanEn = `${firstAd.toLocaleDateString('en-US', { month: 'short' })}–${lastAd.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`;
        headerTitle.textContent = `${BS_MONTH_NAMES_EN[mIdx]} ${y} (${BS_MONTH_NAMES_NP[mIdx]}) • ${spanEn}`;
    }

    // Build month events lookup by bsDay
    const dayEventMap = new Map();
    for (const ev of YAKTHUNG_FESTIVAL_EVENTS) {
        if (ev.bsYear === y && ev.monthIdx === mIdx) {
            for (let span = 0; span < (ev.durationDays || 1); span++) {
                const dNum = ev.bsDay + span;
                if (dNum <= totalDays) {
                    if (!dayEventMap.has(dNum)) dayEventMap.set(dNum, []);
                    dayEventMap.get(dNum).push({ ...ev, isDayOne: span === 0 });
                }
            }
        }
    }

    const gridEl = document.getElementById('festivalCalendarGrid');
    if (gridEl) {
        let cellsHtml = '';
        for (let i = 0; i < startWeekday; i++) {
            cellsHtml += `<div class="p-1.5 rounded-xl bg-white/[0.02]"></div>`;
        }
        for (let d = 1; d <= totalDays; d++) {
            const adCell = new Date(firstAd.getFullYear(), firstAd.getMonth(), firstAd.getDate() + (d - 1));
            const isToday = (y === todayBs.year && mIdx === todayBs.monthIdx && d === todayBs.day);
            const isSelected = d === calendarViewState.selectedBsDay;
            const evs = dayEventMap.get(d) || [];
            const hasEvt = evs.length > 0;
            const cls = isSelected
                ? 'bg-indigo-500/35 border-2 border-amber-300 text-white shadow'
                : (isToday
                    ? 'bg-emerald-500/25 border border-emerald-400 text-emerald-200'
                    : (hasEvt
                        ? 'bg-amber-500/20 border border-amber-400/45 text-amber-100'
                        : 'bg-[#151d30] hover:bg-[#1b253d] border border-white/10 text-slate-200'));
            const dotEmoji = hasEvt ? evs[0].emoji : '';
            cellsHtml += `
                <button type="button" onclick="selectCalendarDay(${d})" class="p-1 rounded-xl ${cls} flex flex-col items-center justify-center min-h-[42px] transition cursor-pointer">
                    <span class="text-xs font-black leading-none">${d}</span>
                    <span class="text-[8px] opacity-75 leading-tight mt-0.5">${adCell.getDate()}${dotEmoji ? ' ' + dotEmoji : ''}</span>
                </button>
            `;
        }
        gridEl.innerHTML = cellsHtml;
    }

    // Selected day detail panel
    const selDay = calendarViewState.selectedBsDay || 1;
    const selAd = bsToAd(y, mIdx, selDay);
    const selEvs = dayEventMap.get(selDay) || [];
    const detailEl = document.getElementById('festivalSelectedDetail');
    if (detailEl) {
        const adFull = selAd.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
        if (selEvs.length > 0) {
            const topEv = selEvs[0];
            detailEl.innerHTML = `
                <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-400/40 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-black text-amber-200">${topEv.emoji} ${topEv.nameEn}</span>
                        <span class="text-[10px] font-bold text-slate-300">${selDay} Gate ${BS_MONTH_NAMES_EN[mIdx]} • ${adFull}</span>
                    </div>
                    <div class="font-deva text-[11px] font-bold text-emerald-300">${topEv.nameNe}</div>
                    <div class="flex items-center gap-2 pt-0.5">
                        <span class="font-limbu text-base text-amber-300 font-bold">${topEv.limbu}</span>
                        <span class="text-[11px] text-white font-bold">(${topEv.latin})</span>
                    </div>
                    <p class="text-[11px] text-slate-200 leading-snug pt-0.5">${topEv.desc}</p>
                </div>
            `;
        } else {
            detailEl.innerHTML = `
                <div class="p-2.5 rounded-2xl bg-[#151d30] border border-white/10 flex items-center justify-between text-[11px]">
                    <span class="font-bold text-white">📅 ${selDay} Gate ${BS_MONTH_NAMES_EN[mIdx]} ${y} (${BS_MONTH_NAMES_NP[mIdx]})</span>
                    <span class="text-slate-300">${adFull}</span>
                </div>
            `;
        }
    }

    // Major Upcoming Cultural Events List
    const listEl = document.getElementById('festivalEventsList');
    if (listEl) {
        const upcoming = getUpcomingFestivalEvents(now);
        listEl.innerHTML = upcoming.map(ev => `
            <button type="button" onclick="jumpToCalendarDate(${ev.bsYear}, ${ev.monthIdx}, ${ev.bsDay})" class="tactile-btn w-full p-2.5 rounded-2xl bg-[#151d30] hover:bg-[#1b253d] border ${ev.monthIdx === mIdx && ev.bsYear === y ? 'border-amber-400/50' : 'border-white/10'} flex items-center justify-between gap-2 text-left transition cursor-pointer">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="text-xl shrink-0">${ev.emoji}</span>
                    <div class="min-w-0">
                        <div class="text-xs font-extrabold text-white truncate">${ev.nameEn}</div>
                        <div class="text-[10px] text-slate-300 font-semibold truncate">${ev.bsDay} Gate ${BS_MONTH_NAMES_EN[ev.monthIdx]} ${ev.bsYear} • ${ev.adDateStr}</div>
                    </div>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[9px] font-black shrink-0 ${ev.isActive || ev.diffDays >= 0 ? 'bg-amber-400/20 text-amber-200 border border-amber-400/35' : 'bg-white/10 text-slate-400'}">${formatEventCountdown(ev)}</span>
            </button>
        `).join('');
    }
}

// -------------------- 3. REWARDED AD BRIDGE & QUIZ HINT (💡) --------------------
let pendingRewardCallback = null;
let rewardAdCountdownTimer = null;
let completedLevelsSinceAd = 0;
let lastInterstitialShownAt = 0;
const INTERSTITIAL_LEVEL_INTERVAL = 3;
const INTERSTITIAL_COOLDOWN_MS = 90000;

function hasAdFreePass() {
    try {
        if (typeof progress !== 'undefined' && progress) {
            if (progress.aiTier === 'deluxe') return true;
            if (progress.specialUnlocks && progress.specialUnlocks.ad_free) return true;
        }
        if (typeof isAiDeluxeActive === 'function' && isAiDeluxeActive()) return true;
    } catch (e) {}
    return false;
}

function setNativeBannerVisible(visible) {
    const shouldShow = Boolean(visible) && !hasAdFreePass();
    if (typeof window !== 'undefined' && window.AndroidAds && typeof window.AndroidAds.setBannerVisible === 'function') {
        try { window.AndroidAds.setBannerVisible(shouldShow); } catch (e) {}
    }
    return shouldShow;
}

function maybeShowInterstitialAfterLevel(levelNum) {
    if (hasAdFreePass()) return false;
    completedLevelsSinceAd += 1;
    if (completedLevelsSinceAd < INTERSTITIAL_LEVEL_INTERVAL) return false;
    const now = Date.now();
    if (lastInterstitialShownAt > 0 && (now - lastInterstitialShownAt) < INTERSTITIAL_COOLDOWN_MS) return false;
    if (typeof window !== 'undefined' && window.AndroidAds && typeof window.AndroidAds.showInterstitialAd === 'function') {
        try {
            const shown = window.AndroidAds.showInterstitialAd();
            if (shown) {
                completedLevelsSinceAd = 0;
                lastInterstitialShownAt = now;
                return true;
            }
        } catch (e) {}
    }
    return false;
}

function playRewardedAdThen(rewardLabel, onRewardGranted) {
    pendingRewardCallback = onRewardGranted;

    // 1. Native Android AdMob bridge when present in APK
    if (typeof window !== 'undefined' && window.AndroidAds && typeof window.AndroidAds.showRewardedAd === 'function') {
        try {
            const launched = window.AndroidAds.showRewardedAd(String(rewardLabel || 'quiz_hint'));
            if (launched) return;
        } catch (e) {}
    }

    // 2. Clean 3-second Rewarded Sponsor Preview Modal (works on Web/APK preview before AdMob IDs)
    const modal = document.getElementById('rewardAdModal');
    const lblEl = document.getElementById('rewardAdPurposeLabel');
    const secEl = document.getElementById('rewardAdSeconds');
    const doneBtn = document.getElementById('rewardAdClaimBtn');
    if (!modal) {
        if (typeof onRewardGranted === 'function') onRewardGranted();
        return;
    }

    if (lblEl) lblEl.textContent = rewardLabel || 'Unlock Answer Hint';
    modal.classList.remove('hidden');
    let secs = 3;
    if (secEl) secEl.textContent = `${secs}s`;
    if (doneBtn) {
        doneBtn.disabled = true;
        doneBtn.className = 'w-full py-3 rounded-2xl font-extrabold text-xs bg-white/10 text-slate-400 border border-white/10 cursor-not-allowed';
        doneBtn.textContent = `Reward Ready in ${secs}s...`;
    }

    if (rewardAdCountdownTimer) clearInterval(rewardAdCountdownTimer);
    rewardAdCountdownTimer = setInterval(() => {
        secs--;
        if (secEl) secEl.textContent = secs > 0 ? `${secs}s` : '✓';
        if (secs <= 0) {
            clearInterval(rewardAdCountdownTimer);
            rewardAdCountdownTimer = null;
            if (doneBtn) {
                doneBtn.disabled = false;
                doneBtn.className = 'tactile-btn w-full py-3 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 shadow-lg cursor-pointer';
                doneBtn.textContent = '✨ Claim Reward Now!';
            }
        } else if (doneBtn) {
            doneBtn.textContent = `Reward Ready in ${secs}s...`;
        }
    }, 1000);
}

function claimPendingRewardAd() {
    if (rewardAdCountdownTimer) {
        clearInterval(rewardAdCountdownTimer);
        rewardAdCountdownTimer = null;
    }
    const modal = document.getElementById('rewardAdModal');
    if (modal) modal.classList.add('hidden');
    const cb = pendingRewardCallback;
    pendingRewardCallback = null;
    if (typeof cb === 'function') cb();
}

function cancelRewardAdModal() {
    if (rewardAdCountdownTimer) {
        clearInterval(rewardAdCountdownTimer);
        rewardAdCountdownTimer = null;
    }
    pendingRewardCallback = null;
    const modal = document.getElementById('rewardAdModal');
    if (modal) modal.classList.add('hidden');
}

function onNativeRewardedAdComplete(rewardTag) {
    const cb = pendingRewardCallback;
    pendingRewardCallback = null;
    if (typeof cb === 'function') cb(rewardTag);
}

// -------------------- 5. FEATURED HERITAGE SPONSOR --------------------
function updateSponsorWidgets() {
    const s = FEATURED_SPONSOR;
    const photoEl = document.getElementById('startSponsorPhoto');
    const nameEl = document.getElementById('startSponsorName');
    const amtEl = document.getElementById('startSponsorAmount');
    const tagEl = document.getElementById('startSponsorTagline');
    if (photoEl) photoEl.src = s.photo;
    if (nameEl) nameEl.textContent = s.name;
    if (amtEl) amtEl.textContent = '🙏 Sponsor';
    if (tagEl) tagEl.textContent = `Thank you, ${s.name}, for helping preserve Yakthung Pan →`;
}

function openExternalLink(url) {
    if (!url) return;
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (typeof window !== 'undefined' && window.AndroidExternal && typeof window.AndroidExternal.openUrl === 'function') {
        try {
            window.AndroidExternal.openUrl(String(url));
            return;
        } catch (e) {}
    }
    if (typeof window !== 'undefined' && typeof window.open === 'function') {
        window.open(String(url), '_blank', 'noopener,noreferrer');
    }
}

function openSponsorModal() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    const s = FEATURED_SPONSOR;
    const photoEl = document.getElementById('sponsorModalPhoto');
    const nameEl = document.getElementById('sponsorModalName');
    const subEl = document.getElementById('sponsorModalSubtitle');
    const locEl = document.getElementById('sponsorModalLocation');
    const msgEl = document.getElementById('sponsorModalMessage');
    const socialBox = document.getElementById('sponsorSocialLinks');

    if (photoEl) photoEl.src = s.photo;
    if (nameEl) nameEl.textContent = s.name;
    if (subEl) subEl.textContent = s.badge || 'Community Heritage Sponsor';
    if (locEl) locEl.textContent = s.location || '';
    if (msgEl) msgEl.textContent = `"${s.message}"`;

    if (socialBox) {
        const links = [];
        if (s.facebook) links.push({ icon: '📘', label: 'Connect on Facebook', url: s.facebook, cls: 'bg-blue-600/25 border-blue-400/40 text-blue-100' });
        if (s.instagram) links.push({ icon: '📸', label: 'Follow on Instagram', url: s.instagram, cls: 'bg-pink-500/20 border-pink-400/40 text-pink-100' });
        if (s.youtube) links.push({ icon: '▶️', label: 'Watch on YouTube', url: s.youtube, cls: 'bg-rose-600/25 border-rose-400/40 text-rose-100' });
        if (s.website) links.push({ icon: '🌐', label: 'Visit Website', url: s.website, cls: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-100' });
        socialBox.innerHTML = links.map(l => `
            <button type="button" onclick="openExternalLink('${l.url}')"
                class="tactile-btn w-full py-2.5 px-3 rounded-2xl border text-xs font-extrabold flex items-center justify-between gap-2 transition hover:brightness-110 cursor-pointer ${l.cls}">
                <span class="flex items-center gap-2"><span>${l.icon}</span><span>${l.label}</span></span>
                <span>↗</span>
            </button>
        `).join('');
    }

    const m = document.getElementById('sponsorModal');
    if (m) m.classList.remove('hidden');
}

function closeSponsorModal() {
    const m = document.getElementById('sponsorModal');
    if (m) m.classList.add('hidden');
}

// -------------------- 4. DONATE / SUPPORT MODAL --------------------
function selectDonateMethod(method) {
    if (typeof triggerHaptic === 'function' && method) triggerHaptic('light');
    const esewaBtn = document.getElementById('donateOptEsewa');
    const bankBtn = document.getElementById('donateOptBank');
    const hint = document.getElementById('donateChooserHint');
    const esewaPanel = document.getElementById('donatePanelEsewa');
    const bankPanel = document.getElementById('donatePanelBank');

    if (hint) hint.classList.toggle('hidden', Boolean(method));
    if (esewaPanel) esewaPanel.classList.toggle('hidden', method !== 'esewa');
    if (bankPanel) bankPanel.classList.toggle('hidden', method !== 'bank');

    if (esewaBtn) {
        esewaBtn.className = method === 'esewa'
            ? 'tactile-btn p-3 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 flex flex-col items-center justify-center gap-2 cursor-pointer transition shadow-lg ring-2 ring-emerald-400/30'
            : 'tactile-btn p-3 rounded-2xl bg-[#151d30] hover:bg-[#1a253d] border border-emerald-400/35 flex flex-col items-center justify-center gap-2 cursor-pointer transition shadow-md';
    }
    if (bankBtn) {
        bankBtn.className = method === 'bank'
            ? 'tactile-btn p-3 rounded-2xl bg-sky-500/20 border-2 border-sky-400 flex flex-col items-center justify-center gap-2 cursor-pointer transition shadow-lg ring-2 ring-sky-400/30'
            : 'tactile-btn p-3 rounded-2xl bg-[#151d30] hover:bg-[#1a253d] border border-sky-400/35 flex flex-col items-center justify-center gap-2 cursor-pointer transition shadow-md';
    }
}

function openDonateModal() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    selectDonateMethod(null);
    const m = document.getElementById('donateModal');
    if (m) m.classList.remove('hidden');
}

function closeDonateModal() {
    const m = document.getElementById('donateModal');
    if (m) m.classList.add('hidden');
}

function copySupportDetails(methodLabel, detailVal) {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(detailVal).catch(() => {});
    }
    if (typeof showToast === 'function') {
        showToast(`${methodLabel} copied: ${detailVal} 🙏`, '💖');
    }
}

if (typeof window !== 'undefined') {
    window.WORD_OF_DAY_BANK = WORD_OF_DAY_BANK;
    window.BS_MONTH_NAMES_EN = BS_MONTH_NAMES_EN;
    window.BS_MONTH_NAMES_NP = BS_MONTH_NAMES_NP;
    window.BS_CALENDAR_DAYS = BS_CALENDAR_DAYS;
    window.YAKTHUNG_FESTIVAL_EVENTS = YAKTHUNG_FESTIVAL_EVENTS;
    window.adToBs = adToBs;
    window.bsToAd = bsToAd;
    window.getUpcomingFestivalEvents = getUpcomingFestivalEvents;
    window.getWordOfTheDay = getWordOfTheDay;
    window.buildDailyReminderPayload = buildDailyReminderPayload;
    window.isDailyWordReminderEnabled = isDailyWordReminderEnabled;
    window.syncNativeDailyReminder = syncNativeDailyReminder;
    window.toggleDailyWordReminder = toggleDailyWordReminder;
    window.triggerTestWordNotification = triggerTestWordNotification;
    window.updateStartPageFeatureWidgets = updateStartPageFeatureWidgets;
    window.openFestivalCalendarModal = openFestivalCalendarModal;
    window.closeFestivalCalendarModal = closeFestivalCalendarModal;
    window.changeCalendarMonth = changeCalendarMonth;
    window.jumpToCalendarDate = jumpToCalendarDate;
    window.selectCalendarDay = selectCalendarDay;
    window.renderFestivalCalendarModal = renderFestivalCalendarModal;
    window.hasAdFreePass = hasAdFreePass;
    window.setNativeBannerVisible = setNativeBannerVisible;
    window.maybeShowInterstitialAfterLevel = maybeShowInterstitialAfterLevel;
    window.playRewardedAdThen = playRewardedAdThen;
    window.claimPendingRewardAd = claimPendingRewardAd;
    window.cancelRewardAdModal = cancelRewardAdModal;
    window.onNativeRewardedAdComplete = onNativeRewardedAdComplete;
    window.FEATURED_SPONSOR = FEATURED_SPONSOR;
    window.updateSponsorWidgets = updateSponsorWidgets;
    window.openExternalLink = openExternalLink;
    window.openSponsorModal = openSponsorModal;
    window.closeSponsorModal = closeSponsorModal;
    window.selectDonateMethod = selectDonateMethod;
    window.openDonateModal = openDonateModal;
    window.closeDonateModal = closeDonateModal;
    window.copySupportDetails = copySupportDetails;
}

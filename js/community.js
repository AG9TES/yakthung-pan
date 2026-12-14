/**
 * Yakthung Pan • Community, Festival Events, 7 PM Word Reminder, Ad Hints & Donate Module
 * Features:
 *  1. Cultural Festival Event (Chasok Tangnam / Udhauli / Ubhauli) 5-Question Quiz -> "🌾 Chasok Scholar 2026" badge + social share
 *  2. Daily "Word of the Day" 7:00 PM Android APK Push Reminder + Starting Page preview toggle
 *  3. Rewarded Ad Quiz Hint (💡) system bridging window.AndroidAds or 3s preview sponsor countdown
 *  4. Support / Donate modal
 */

const REMINDER_STORAGE_KEY = 'yakthung_daily_word_reminder_v1';

const WORD_OF_DAY_BANK = [
    { limbu: 'ᤆᤫᤠ', latin: 'Chwa', deva: 'च्वा', en: 'Water (Phedape)', ne: 'पानी' },
    { limbu: 'ᤛᤣᤘᤠᤖᤥ', latin: 'Sewaro', deva: 'सेवारो', en: 'Respectful Hello', ne: 'नमस्कार' },
    { limbu: 'ᤏᤥᤃᤣᤴ', latin: 'Nogen', deva: 'नोगेंन्', en: 'Thank You', ne: 'धन्यवाद' },
    { limbu: 'ᤏᤢᤒᤠᤖᤥ', latin: 'Nubaro', deva: 'नुबारो', en: 'I am well / Fine', ne: 'मलाई सन्चै छ' },
    { limbu: 'ᤁᤠᤶ', latin: 'Kam', deva: 'काम्', en: 'Friend', ne: 'साथी' },
    { limbu: 'ᤑᤢᤱ', latin: 'Phung', deva: 'फुङ्', en: 'Flower / Blossom', ne: 'फूल' },
    { limbu: 'ᤆᤩᤠᤒᤪᤢᤱ', latin: 'Chyabrung', deva: 'च्याब्रुङ', en: 'Sacred Drum', ne: 'च्याब्रुङ' }
];

const FESTIVAL_EVENT_META = {
    id: 'festival_chasok_2026',
    title: 'Chasok Tangnam • Udhauli / Ubhauli',
    badgeName: '🌾 Chasok Scholar 2026',
    seasonNote: 'Harvest & Seasonal Thanksgiving Festival (Udhauli / Ubhauli)',
    rewardXp: 100
};

const FESTIVAL_QUESTIONS = [
    {
        promptEn: 'What does "Chasok Tangnam" celebrate in Limbu culture?',
        promptNe: 'लिम्बु संस्कृतिमा "चासोक तङ्नाम" किन मनाइन्छ?',
        limbuHint: 'ᤆᤠᤛᤥᤰ ᤋᤱᤏᤠᤶ',
        options: [
            'Offering newly harvested grain to Tagera Ningwaphumang',
            'Winter solstice snow race',
            'Summer fishing tournament',
            'New Year house painting'
        ],
        answerIdx: 0,
        explain: 'Chasok = first harvest offering; Tangnam = festival (celebrated during Udhauli harvest season).'
    },
    {
        promptEn: 'What is "Ubhauli" in the Himalayan Kirat calendar?',
        promptNe: 'किरात पात्रोमा "उभौली" भन्नाले कुन ऋतुको पर्व बुझिन्छ?',
        limbuHint: 'ᤕᤰᤌᤢᤱ ᤗᤠᤈᤣ',
        options: [
            'Spring upward season welcoming new planting & rains',
            'Mid-winter harvest festival',
            'Autumn leaf celebration',
            'Mountain climbing day'
        ],
        answerIdx: 0,
        explain: 'Ubhauli welcomes spring rains and planting; Udhauli (Chasok Tangnam) gives thanks for the autumn harvest.'
    },
    {
        promptEn: 'Which sacred two-headed drum is played joyfully during Chasok Tangnam?',
        promptNe: 'चासोक तङ्नाममा कुन पवित्र परम्परागत ढोल बजाइन्छ?',
        limbuHint: 'ᤆᤩᤠᤒᤪᤢᤱ (ᤁᤣ)',
        options: [
            'Chyabrung / Ke (ᤆᤩᤠᤒᤪᤢᤱ)',
            'Tabla',
            'Harmonium',
            'Guitar'
        ],
        answerIdx: 0,
        explain: 'Kelang / Chyabrung (Ke) is the iconic sacred drum of Yakthung festivals.'
    },
    {
        promptEn: 'What is the traditional harvest dance performed hand-in-hand while singing?',
        promptNe: 'चासोक तङ्नाममा हात समातेर गाइने र नाचिने परम्परागत नाच कुन हो?',
        limbuHint: 'ᤕᤠᤗᤠᤱ',
        options: [
            'Yalang / Dhan Nach (Paddy Dance)',
            'Solo Ballet',
            'Sword March',
            'Silent Meditation'
        ],
        answerIdx: 0,
        explain: 'Yalang (Dhan Nach) celebrates paddy harvest (Ya) together with Palam folk songs!'
    },
    {
        promptEn: 'How do you greet elders & guests warmly during festival gatherings in Phedape Limbu?',
        promptNe: 'चाडपर्वमा ठूलाबडा र पाहुनालाई फेदापे लिम्बु भाषामा कसरी अभिवादन गरिन्छ?',
        limbuHint: 'ᤛᤣᤘᤠᤖᤥ',
        options: [
            'Sewaro! (ᤛᤣᤘᤠᤖᤥ)',
            'Men (ᤔᤣᤴ)',
            'Wahit (ᤘᤠᤜᤡᤳ)',
            'Chung Chwa (ᤆᤢᤱ ᤆᤫᤠ)'
        ],
        answerIdx: 0,
        explain: 'Sewaro! (ᤛᤣᤘᤠᤖᤥ) is the respectful Phedape Limbu greeting anytime!'
    }
];

let festivalQuizState = {
    stepIdx: 0,
    correctCount: 0,
    answered: false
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
function hasEarnedFestivalBadge() {
    return Boolean(typeof progress !== 'undefined' && progress && progress.specialUnlocks && progress.specialUnlocks[FESTIVAL_EVENT_META.id]);
}

function updateStartPageFeatureWidgets() {
    const earned = hasEarnedFestivalBadge();
    const statusPill = document.getElementById('startFestivalBadgeStatus');
    const ctaEl = document.getElementById('startFestivalCta');
    if (statusPill) {
        statusPill.textContent = earned ? '✅ Badge Unlocked' : 'Limited Event • +100 XP';
        statusPill.className = earned
            ? 'text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
            : 'text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/35 animate-pulse';
    }
    if (ctaEl) {
        ctaEl.textContent = earned ? '🌾 Chasok Scholar 2026 • Replay' : 'Play 5-Q Festival Quiz →';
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
}

function openFestivalEventModal() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    festivalQuizState = { stepIdx: 0, correctCount: 0, answered: false };
    renderFestivalQuizStep();
    const m = document.getElementById('festivalQuizModal');
    if (m) m.classList.remove('hidden');
}

function closeFestivalEventModal() {
    const m = document.getElementById('festivalQuizModal');
    if (m) m.classList.add('hidden');
    updateStartPageFeatureWidgets();
}

function renderFestivalQuizStep() {
    const q = FESTIVAL_QUESTIONS[festivalQuizState.stepIdx];
    const bodyEl = document.getElementById('festivalQuizBody');
    const doneEl = document.getElementById('festivalQuizDone');
    if (!q || !bodyEl || !doneEl) return;

    bodyEl.classList.remove('hidden');
    doneEl.classList.add('hidden');
    festivalQuizState.answered = false;

    const progEl = document.getElementById('festivalStepBadge');
    if (progEl) progEl.textContent = `Question ${festivalQuizState.stepIdx + 1} / ${FESTIVAL_QUESTIONS.length}`;

    const limEl = document.getElementById('festivalLimbuHint');
    if (limEl) limEl.textContent = q.limbuHint;

    const enEl = document.getElementById('festivalPromptEn');
    if (enEl) enEl.textContent = q.promptEn;

    const neEl = document.getElementById('festivalPromptNe');
    if (neEl) neEl.textContent = q.promptNe;

    const fbEl = document.getElementById('festivalFeedbackBox');
    if (fbEl) fbEl.classList.add('hidden');

    const nextBtn = document.getElementById('festivalNextBtn');
    if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.className = 'w-full py-3 rounded-2xl font-extrabold text-xs bg-white/10 text-slate-400 border border-white/10 cursor-not-allowed';
        nextBtn.textContent = 'Select an Answer';
    }

    const optsEl = document.getElementById('festivalOptionsBox');
    if (optsEl) {
        optsEl.innerHTML = '';
        q.options.forEach((optText, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.dataset.optIdx = String(idx);
            btn.className = 'tactile-btn w-full p-3 rounded-2xl bg-[#151d30] hover:bg-[#1b253d] border border-white/12 text-left text-xs font-bold text-white transition cursor-pointer';
            btn.textContent = optText;
            btn.onclick = () => selectFestivalOption(idx);
            optsEl.appendChild(btn);
        });
    }
}

function selectFestivalOption(chosenIdx) {
    if (festivalQuizState.answered) return;
    festivalQuizState.answered = true;
    const q = FESTIVAL_QUESTIONS[festivalQuizState.stepIdx];
    const isRight = chosenIdx === q.answerIdx;
    if (isRight) {
        festivalQuizState.correctCount++;
        if (typeof triggerHaptic === 'function') triggerHaptic('success');
        if (typeof playTone === 'function') playTone(523.25, 'success');
    } else {
        if (typeof triggerHaptic === 'function') triggerHaptic('error');
        if (typeof playTone === 'function') playTone(165, 'error');
    }

    const opts = document.querySelectorAll('#festivalOptionsBox button');
    opts.forEach(btn => {
        btn.disabled = true;
        const idx = Number(btn.dataset.optIdx);
        if (idx === q.answerIdx) {
            btn.className = 'w-full p-3 rounded-2xl bg-emerald-500/25 border-2 border-emerald-400 text-left text-xs font-extrabold text-emerald-200';
        } else if (idx === chosenIdx) {
            btn.className = 'w-full p-3 rounded-2xl bg-rose-500/25 border-2 border-rose-400 text-left text-xs font-bold text-rose-200';
        } else {
            btn.className = 'w-full p-3 rounded-2xl bg-white/5 border border-white/10 text-left text-xs text-slate-400 opacity-50';
        }
    });

    const fb = document.getElementById('festivalFeedbackBox');
    if (fb) {
        fb.classList.remove('hidden');
        fb.className = isRight
            ? 'p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-bold text-emerald-200'
            : 'p-2.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-[11px] font-bold text-amber-200';
        fb.textContent = `${isRight ? '✓ Correct! ' : '💡 Note: '}${q.explain}`;
    }

    const nextBtn = document.getElementById('festivalNextBtn');
    if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.className = 'tactile-btn w-full py-3 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-lg cursor-pointer';
        nextBtn.textContent = (festivalQuizState.stepIdx < FESTIVAL_QUESTIONS.length - 1) ? 'Next Question →' : 'See Festival Result →';
    }
}

function advanceFestivalQuiz() {
    if (!festivalQuizState.answered) return;
    if (festivalQuizState.stepIdx < FESTIVAL_QUESTIONS.length - 1) {
        festivalQuizState.stepIdx++;
        renderFestivalQuizStep();
        return;
    }

    const bodyEl = document.getElementById('festivalQuizBody');
    const doneEl = document.getElementById('festivalQuizDone');
    if (bodyEl) bodyEl.classList.add('hidden');
    if (doneEl) doneEl.classList.remove('hidden');

    const passed = festivalQuizState.correctCount >= 4;
    const resultTitle = document.getElementById('festivalResultTitle');
    const resultDesc = document.getElementById('festivalResultDesc');

    if (passed && typeof progress !== 'undefined' && progress) {
        const firstTime = !hasEarnedFestivalBadge();
        progress.specialUnlocks = progress.specialUnlocks || {};
        progress.specialUnlocks[FESTIVAL_EVENT_META.id] = {
            active: true,
            badge: FESTIVAL_EVENT_META.badgeName,
            earnedAt: Date.now()
        };
        if (firstTime) {
            progress.xp = (Number(progress.xp) || 0) + FESTIVAL_EVENT_META.rewardXp;
            progress.widgetsEarned = (Number(progress.widgetsEarned) || 0) + 1;
        }
        if (typeof saveProgress === 'function') saveProgress();
        if (resultTitle) resultTitle.textContent = `🌾 ${FESTIVAL_EVENT_META.badgeName} Unlocked!`;
        if (resultDesc) {
            resultDesc.textContent = `Sewaro! You scored ${festivalQuizState.correctCount}/${FESTIVAL_QUESTIONS.length}! ${firstTime ? `+${FESTIVAL_EVENT_META.rewardXp} XP & +1 🎁 awarded!` : 'Festival mastery refreshed!'}`;
        }
    } else {
        if (resultTitle) resultTitle.textContent = `Scored ${festivalQuizState.correctCount}/${FESTIVAL_QUESTIONS.length}`;
        if (resultDesc) resultDesc.textContent = 'Score at least 4/5 to unlock the seasonal 🌾 Chasok Scholar 2026 badge! Tap Retry to try again.';
    }
    updateStartPageFeatureWidgets();
}

function shareFestivalBadge() {
    const shareText = `🌾 I just earned the "Chasok Scholar 2026" cultural badge learning Phedape Limbu (ᤛᤣᤘᤠᤖᤥ Sewaro!) on Yakthung Pan! Try the Chasok Tangnam / Udhauli / Ubhauli Quiz! #YakthungPan #ChasokTangnam #LimbuLanguage #Sirijonga`;
    if (typeof navigator !== 'undefined' && navigator.share) {
        navigator.share({ title: 'Chasok Scholar 2026 • Yakthung Pan', text: shareText }).catch(() => {});
        return;
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).catch(() => {});
    }
    if (typeof showToast === 'function') showToast('Share text copied! Paste on Facebook or TikTok 🎉', '📋');
}

// -------------------- 3. REWARDED AD BRIDGE & QUIZ HINT (💡) --------------------
let pendingRewardCallback = null;
let rewardAdCountdownTimer = null;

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

// -------------------- 4. DONATE / SUPPORT MODAL --------------------
function openDonateModal() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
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
    window.FESTIVAL_QUESTIONS = FESTIVAL_QUESTIONS;
    window.getWordOfTheDay = getWordOfTheDay;
    window.buildDailyReminderPayload = buildDailyReminderPayload;
    window.isDailyWordReminderEnabled = isDailyWordReminderEnabled;
    window.syncNativeDailyReminder = syncNativeDailyReminder;
    window.toggleDailyWordReminder = toggleDailyWordReminder;
    window.triggerTestWordNotification = triggerTestWordNotification;
    window.hasEarnedFestivalBadge = hasEarnedFestivalBadge;
    window.updateStartPageFeatureWidgets = updateStartPageFeatureWidgets;
    window.openFestivalEventModal = openFestivalEventModal;
    window.closeFestivalEventModal = closeFestivalEventModal;
    window.selectFestivalOption = selectFestivalOption;
    window.advanceFestivalQuiz = advanceFestivalQuiz;
    window.shareFestivalBadge = shareFestivalBadge;
    window.playRewardedAdThen = playRewardedAdThen;
    window.claimPendingRewardAd = claimPendingRewardAd;
    window.cancelRewardAdModal = cancelRewardAdModal;
    window.onNativeRewardedAdComplete = onNativeRewardedAdComplete;
    window.openDonateModal = openDonateModal;
    window.closeDonateModal = closeDonateModal;
    window.copySupportDetails = copySupportDetails;
}

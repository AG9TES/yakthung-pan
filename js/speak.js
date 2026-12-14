/**
 * Yakthung Pan • Mode G: 3-Language Spoken Lesson Engine (Levels 51–100)
 * Replaces drawing/tracing after Level 50 with clear step-by-step:
 *   1. English ➔ 2. Nepali ➔ 3. Phedape Limbu + Neural Voice Playback
 */

function initSpeakLesson(lvl) {
    const activeLvl = lvl || session.activeLevel;
    session.speakIds = (activeLvl && Array.isArray(activeLvl.letterIds)) ? activeLvl.letterIds : [];
    session.stepIdx = 0;
    loadCurrentSpeakCard();
}

function getCurrentSpeakItem() {
    const ids = session.speakIds || (session.activeLevel && session.activeLevel.letterIds) || [];
    const id = ids[session.stepIdx];
    return (typeof getLetterById === 'function' && id) ? getLetterById(id) : null;
}

function speakCurrentSpeakCard() {
    const item = getCurrentSpeakItem();
    if (item && typeof AudioSystem !== 'undefined' && AudioSystem.playItem) {
        AudioSystem.playItem(item, item.freq || 420);
    }
}

function loadCurrentSpeakCard() {
    const ids = session.speakIds || (session.activeLevel && session.activeLevel.letterIds) || [];
    const total = ids.length || 1;
    const item = getCurrentSpeakItem();
    if (!item) return;

    const lvlNum = (session.activeLevel && session.activeLevel.levelNum) ? session.activeLevel.levelNum : 51;
    const lvlTitle = (session.activeLevel && session.activeLevel.title) ? session.activeLevel.title : 'Speaking Practice';

    const titleEl = document.getElementById('lessonHeaderTitle');
    if (titleEl) titleEl.textContent = `Level ${lvlNum} • ${lvlTitle}`;

    const counterEl = document.getElementById('lessonStepCounter');
    if (counterEl) counterEl.textContent = `${session.stepIdx + 1} / ${total}`;

    const progEl = document.getElementById('lessonProgressBar');
    if (progEl) progEl.style.width = `${Math.round(((session.stepIdx + 1) / total) * 100)}%`;

    const badgeEl = document.getElementById('speakCategoryBadge');
    if (badgeEl) badgeEl.textContent = `🗣️ 3-Language Flow • English ➔ Nepali ➔ Limbu`;

    const engText = item.englishWord || item.meaning || item.latin;
    const nepText = item.nepaliMeaning || item.deva || '';
    const limText = item.char || '';
    const pronText = item.latin || '';
    const devaPron = item.deva || '';

    const emojiEl = document.getElementById('speakEmoji');
    if (emojiEl) emojiEl.textContent = item.emoji || '🗣️';

    const engEl = document.getElementById('speakEnglishText');
    if (engEl) engEl.textContent = engText;

    const nepEl = document.getElementById('speakNepaliText');
    if (nepEl) nepEl.textContent = nepText;

    const limEl = document.getElementById('speakLimbuScript');
    if (limEl) {
        const len = limText.length;
        limEl.className = len >= 8
            ? 'font-limbu text-3xl sm:text-4xl text-amber-300 font-bold leading-tight'
            : 'font-limbu text-4xl sm:text-5xl text-amber-300 font-bold leading-tight';
        limEl.textContent = limText;
    }

    const sayEl = document.getElementById('speakLimbuSay');
    if (sayEl) sayEl.textContent = `Say: "${pronText}"`;

    const devaEl = document.getElementById('speakLimbuDeva');
    if (devaEl) devaEl.textContent = devaPron ? `(${devaPron})` : '';

    // Example 3-language usage box
    const exBox = document.getElementById('speakExampleBox');
    if (exBox) {
        const hasExample = Boolean(item.wordLimbu && item.wordLimbu !== item.char) || Boolean(item.exampleEn);
        if (hasExample) {
            exBox.classList.remove('hidden');
            const exEn = document.getElementById('speakExampleEn');
            const exNe = document.getElementById('speakExampleNe');
            const exLim = document.getElementById('speakExampleLimbu');
            const exLat = document.getElementById('speakExampleLatin');
            if (exEn) exEn.textContent = item.exampleEn || `Practice phrase with "${pronText}"`;
            if (exNe) exNe.textContent = item.exampleNe || (nepText ? `बोलीचाली उदाहरण (${nepText})` : '');
            if (exLim) exLim.textContent = item.wordLimbu || limText;
            if (exLat) exLat.textContent = item.wordLatin || pronText;
        } else {
            exBox.classList.add('hidden');
        }
    }

    const prevBtn = document.getElementById('speakPrevBtn');
    if (prevBtn) {
        prevBtn.disabled = session.stepIdx <= 0;
        prevBtn.className = session.stepIdx <= 0
            ? 'px-4 py-3.5 rounded-2xl font-bold text-xs bg-white/5 border border-white/10 text-slate-500 cursor-not-allowed'
            : 'tactile-btn px-4 py-3.5 rounded-2xl font-bold text-xs bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 active:scale-95 transition cursor-pointer';
    }

    const nextLabel = document.getElementById('speakNextLabel');
    if (nextLabel) {
        nextLabel.textContent = (session.stepIdx < total - 1) ? 'I Said It • Next Word →' : 'Complete Speaking Lesson →';
    }

    if (typeof scheduleAutoPronounceItem === 'function') {
        scheduleAutoPronounceItem(item, 150);
    }
}

function prevSpeakStep() {
    if (session.stepIdx > 0) {
        if (typeof triggerHaptic === 'function') triggerHaptic('light');
        session.stepIdx--;
        loadCurrentSpeakCard();
    }
}

function advanceSpeakStep() {
    const ids = session.speakIds || (session.activeLevel && session.activeLevel.letterIds) || [];
    const total = ids.length || 1;
    if (typeof triggerHaptic === 'function') triggerHaptic('success');

    if (session.stepIdx < total - 1) {
        if (typeof playTone === 'function') playTone(523.25, 'note');
        session.stepIdx++;
        loadCurrentSpeakCard();
    } else {
        const xp = (session.activeLevel && session.activeLevel.xpReward) || 85;
        const title = (session.activeLevel && session.activeLevel.title) || 'Speaking Lesson';
        completeLevelWithStars(3, xp, `Completed ${title} (English ➔ Nepali ➔ Limbu)!`);
    }
}

if (typeof window !== 'undefined') {
    window.initSpeakLesson = initSpeakLesson;
    window.loadCurrentSpeakCard = loadCurrentSpeakCard;
    window.speakCurrentSpeakCard = speakCurrentSpeakCard;
    window.prevSpeakStep = prevSpeakStep;
    window.advanceSpeakStep = advanceSpeakStep;
}

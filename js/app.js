/**
 * Yakthung Pan • Main Application Engine & Router
 * Manages runtime session, level routers, victory splash, PWA controller, and initialization.
 */

let session = {
    activeLevel: null,
    isSinglePractice: false,
    stepIdx: 0,
    currentAccuracy: 0,
    stepAccuracies: [],
    ghostMode: false,
    stepPassed: false,
    quizQuestions: [],
    quizCorrectCount: 0,
    quizAnswered: false,
    quizMissedItems: [],
    quizRequeuedIds: [],
    saknamItems: [],
    saknamCorrectCount: 0,
    saknamAnswered: false,
    tileSelected: [],
    tileBank: [],
    tileChecked: false,
    activeChartTab: 'consonants',
    selectedNaukhariConsonant: 'ka'
};

function showToast(msg, icon = '✦') {
    const banner = document.getElementById('toastBanner');
    const msgEl = document.getElementById('toastMessage');
    const iconEl = document.getElementById('toastIcon');
    if (!banner || !msgEl) return;

    msgEl.textContent = msg;
    if (iconEl) iconEl.textContent = icon;

    banner.classList.remove('opacity-0', '-translate-y-2', 'pointer-events-none');
    banner.classList.add('opacity-100', 'translate-y-0');

    setTimeout(() => {
        banner.classList.remove('opacity-100', 'translate-y-0');
        banner.classList.add('opacity-0', '-translate-y-2', 'pointer-events-none');
    }, 2800);
}

function showLessonWorkspace(workspaceId) {
    if (workspaceId !== 'quizWorkspace' && typeof clearQuizQuestionTimer === 'function') {
        clearQuizQuestionTimer();
    }
    const list = ['tracingWorkspace', 'speakWorkspace', 'quizWorkspace', 'retryWorkspace', 'tileWorkspace', 'saknamWorkspace', 'victoryWorkspace'];
    list.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (id === workspaceId) {
                el.classList.remove('hidden');
                el.style.setProperty('display', 'flex', 'important');
            } else {
                el.classList.add('hidden');
                el.style.setProperty('display', 'none', 'important');
            }
        }
    });
}
window.showLessonWorkspace = showLessonWorkspace;

function hideAllLessonWorkspaces() {
    ['tracingWorkspace', 'speakWorkspace', 'quizWorkspace', 'retryWorkspace', 'tileWorkspace', 'saknamWorkspace', 'victoryWorkspace'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add('hidden');
            el.style.setProperty('display', 'none', 'important');
        }
    });
}
window.hideAllLessonWorkspaces = hideAllLessonWorkspaces;

const MAIN_PAGES = ['trail', 'consonants', 'vowels', 'naukhari', 'marks', 'numbers', 'ai', 'keyboard', 'profile'];
let currentMainPage = 'trail';
let currentMainPageIdx = 0;

let hasUserInteracted = false;
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    const markUserInteracted = () => { hasUserInteracted = true; };
    window.addEventListener('pointerdown', markUserInteracted, { once: true, capture: true, passive: true });
    window.addEventListener('touchstart', markUserInteracted, { once: true, capture: true, passive: true });
    window.addEventListener('keydown', markUserInteracted, { once: true, capture: true, passive: true });
}

function triggerHaptic(style = 'light') {
    try {
        if (typeof window !== 'undefined' && window.AndroidNativeHaptics && typeof window.AndroidNativeHaptics.vibrate === 'function') {
            window.AndroidNativeHaptics.vibrate(style);
            return;
        }
        if (hasUserInteracted && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            if (style === 'celebration') navigator.vibrate([20, 45, 30, 45, 45]);
            else if (style === 'success') navigator.vibrate([15, 35, 25]);
            else if (style === 'error') navigator.vibrate([30, 40, 30]);
            else if (style === 'medium') navigator.vibrate(18);
            else navigator.vibrate(10);
        }
    } catch (e) { }
}
window.triggerHaptic = triggerHaptic;

// Bottom Navigation Dock & Top Swipe Pill Controller
function setNavTabActive(tabName) {
    const tabs = ['trail', 'letters', 'ai', 'profile'];
    tabs.forEach(t => {
        const btn = document.getElementById(`navTab_${t}`);
        if (!btn) return;
        if (t === tabName) {
            btn.className = 'tactile-btn flex flex-col items-center gap-0.5 px-3.5 py-1.5 rounded-2xl bg-indigo-500/20 border border-indigo-400/40 text-amber-300 font-black transition cursor-pointer select-none shadow-xs';
        } else {
            btn.className = 'tactile-btn flex flex-col items-center gap-0.5 px-3.5 py-1.5 rounded-2xl border border-transparent text-slate-400 font-semibold hover:text-white transition cursor-pointer select-none';
        }
    });
}
window.setNavTabActive = setNavTabActive;

function updateMainPagerIndicators(pageKey) {
    currentMainPage = pageKey || 'trail';
    const idx = MAIN_PAGES.indexOf(currentMainPage);
    if (idx >= 0) currentMainPageIdx = idx;

    if (pageKey === 'trail') {
        setNavTabActive('trail');
    } else if (pageKey === 'ai') {
        setNavTabActive('ai');
    } else if (pageKey === 'profile') {
        setNavTabActive('profile');
    } else {
        setNavTabActive('letters');
        session.activeChartTab = pageKey;
    }

    document.querySelectorAll('[data-pager-pill]').forEach(btn => {
        const key = btn.getAttribute('data-pager-pill');
        if (key === currentMainPage) {
            btn.className = 'tactile-btn px-3 py-1.5 rounded-full text-[11px] font-black bg-amber-400 text-slate-950 shadow-sm shrink-0 transition cursor-pointer flex items-center gap-1';
            try { btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } catch (e) { }
        } else {
            btn.className = 'tactile-btn px-3 py-1.5 rounded-full text-[11px] font-bold bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 shrink-0 transition cursor-pointer flex items-center gap-1';
        }
    });
}

function setSwipeTrackTransform(idx, dxPx = 0, animate = true) {
    const track = document.getElementById('swipeTrack');
    if (!track) return;
    track.style.transition = animate
        ? 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)'
        : 'none';
    const pct = -idx * 100;
    track.style.transform = dxPx === 0
        ? `translate3d(${pct}%, 0, 0)`
        : `translate3d(calc(${pct}% + ${dxPx}px), 0, 0)`;
}

function goToMainPage(pageKeyOrIndex, instant = false) {
    let idx = typeof pageKeyOrIndex === 'number'
        ? pageKeyOrIndex
        : MAIN_PAGES.indexOf(pageKeyOrIndex);
    if (idx < 0) idx = 0;
    if (idx >= MAIN_PAGES.length) idx = MAIN_PAGES.length - 1;
    const pageKey = MAIN_PAGES[idx];
    const pageChanged = idx !== currentMainPageIdx;
    currentMainPageIdx = idx;

    setSwipeTrackTransform(idx, 0, !instant);

    if (pageChanged && !instant) {
        triggerHaptic('light');
    }

    updateMainPagerIndicators(pageKey);

    if (['consonants', 'vowels', 'naukhari', 'marks', 'numbers'].includes(pageKey)) {
        if (typeof renderChartSection === 'function') {
            renderChartSection(pageKey);
        }
    } else if (pageKey === 'ai') {
        if (typeof renderAiWorkspace === 'function') renderAiWorkspace();
    } else if (pageKey === 'keyboard') {
        if (typeof renderDedicatedKeyboardHub === 'function') renderDedicatedKeyboardHub();
    } else if (pageKey === 'profile') {
        if (typeof updateAuthUI === 'function') updateAuthUI();
        if (typeof updateDevModeUI === 'function') updateDevModeUI();
        if (typeof renderThemeSelector === 'function') renderThemeSelector();
    } else if (pageKey === 'trail') {
        if (typeof renderWindingMap === 'function') renderWindingMap();
    }
}
window.goToMainPage = goToMainPage;

function setupSwipePager() {
    const pager = document.getElementById('mainSwipePager');
    if (!pager) return;

    setSwipeTrackTransform(currentMainPageIdx, 0, false);

    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let lastDx = 0;
    let lockAxis = null; // null | 'x' | 'y'
    let activeTouch = false;
    let dragRaf = null;

    const resetGesture = () => {
        activeTouch = false;
        lockAxis = null;
        lastDx = 0;
        if (dragRaf) {
            cancelAnimationFrame(dragRaf);
            dragRaf = null;
        }
    };

    pager.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        const target = e.target;
        if (target && target.closest && target.closest('.no-swipe-capture, input, textarea, select')) {
            return;
        }
        activeTouch = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = performance.now();
        lastDx = 0;
        lockAxis = null;
    }, { passive: true });

    pager.addEventListener('touchmove', (e) => {
        if (!activeTouch || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;

        if (!lockAxis) {
            if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
            if (Math.abs(dx) > Math.abs(dy) * 1.15) {
                lockAxis = 'x';
            } else {
                lockAxis = 'y';
                return;
            }
        }

        if (lockAxis !== 'x') return;
        e.preventDefault();

        let appliedDx = dx;
        if ((currentMainPageIdx === 0 && dx > 0) || (currentMainPageIdx === MAIN_PAGES.length - 1 && dx < 0)) {
            appliedDx = dx * 0.25;
        }
        lastDx = appliedDx;

        if (!dragRaf) {
            dragRaf = requestAnimationFrame(() => {
                setSwipeTrackTransform(currentMainPageIdx, lastDx, false);
                dragRaf = null;
            });
        }
    }, { passive: false });

    const finishSwipe = () => {
        if (!activeTouch) return;
        const wasHorizontal = lockAxis === 'x';
        const dx = lastDx;
        const dt = Math.max(16, performance.now() - startTime);
        resetGesture();

        if (!wasHorizontal) return;

        const w = pager.clientWidth || 360;
        const velocity = dx / dt; // px per ms
        let nextIdx = currentMainPageIdx;

        if (dx < -w * 0.20 || velocity < -0.32) {
            nextIdx = Math.min(MAIN_PAGES.length - 1, currentMainPageIdx + 1);
        } else if (dx > w * 0.20 || velocity > 0.32) {
            nextIdx = Math.max(0, currentMainPageIdx - 1);
        }

        if (nextIdx !== currentMainPageIdx) {
            goToMainPage(nextIdx, false);
        } else {
            setSwipeTrackTransform(currentMainPageIdx, 0, true);
        }
    };

    pager.addEventListener('touchend', finishSwipe, { passive: true });
    pager.addEventListener('touchcancel', () => {
        if (activeTouch && lockAxis === 'x') {
            setSwipeTrackTransform(currentMainPageIdx, 0, true);
        }
        resetGesture();
    }, { passive: true });
}

function setupOnboardingSwipe() {
    const welcome = document.getElementById('welcomeScreen');
    if (!welcome) return;

    let startX = 0;
    let startY = 0;
    let active = false;

    welcome.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        if (e.target && e.target.closest && e.target.closest('button, input, a')) {
            // Still allow swipe if they drag horizontally on cards
        }
        active = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    welcome.addEventListener('touchend', (e) => {
        if (!active || !e.changedTouches || !e.changedTouches.length) return;
        active = false;
        if (currentOnboardingStep === 'start') return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            if (dx < 0 && currentOnboardingStep < 4) {
                goToOnboardingStep(currentOnboardingStep + 1);
            } else if (dx > 0 && currentOnboardingStep > 1) {
                goToOnboardingStep(currentOnboardingStep - 1);
            }
        }
    }, { passive: true });
}

function switchNavTab(tabName) {
    triggerHaptic('light');
    if (typeof closeCreditsModal === 'function') closeCreditsModal();
    if (typeof closeSupporterModal === 'function') closeSupporterModal();
    if (typeof closeVoiceStudio === 'function') closeVoiceStudio(true);

    if (tabName === 'trail') {
        goToMainPage('trail');
    } else if (tabName === 'letters') {
        const target = ['consonants', 'vowels', 'naukhari', 'marks', 'numbers'].includes(currentMainPage)
            ? currentMainPage
            : (session.activeChartTab || 'consonants');
        goToMainPage(target);
    } else if (tabName === 'studio') {
        const canAccessDevStudio = Boolean((typeof devMode !== 'undefined' && devMode) || (typeof progress !== 'undefined' && progress && (progress.role === 'admin' || progress.role === 'moderator')));
        if (!canAccessDevStudio) {
            showToast('Voice Studio is reserved for developers & admins.', '🛠️');
            return;
        }
        if (typeof openVoiceStudio === 'function') openVoiceStudio();
    } else if (tabName === 'ai') {
        goToMainPage('ai');
    } else if (tabName === 'profile') {
        goToMainPage('profile');
    }
}
window.switchNavTab = switchNavTab;

function closeLessonModal() {
    if (typeof clearQuizQuestionTimer === 'function') clearQuizQuestionTimer();
    if (typeof cancelAutoPronounceItem === 'function') cancelAutoPronounceItem();
    const modal = document.getElementById('lessonModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.style.setProperty('display', 'none', 'important');
    }
    const navDock = document.getElementById('bottomNavDock');
    if (navDock) navDock.classList.remove('hidden');
    updateMainPagerIndicators(currentMainPage || 'trail');
    hideAllLessonWorkspaces();
    renderWindingMap();
}

const SECTION_INTRO_MAP = {
    1: [
        { limbu: 'ᤁᤢᤎᤰ-ᤛᤰ', latin: 'kudhak-sak', nepali: 'ब्यन्जन वर्ण', audioId: 'intro_kudhak_sak', borderCls: 'border-rose-400/45', badgeCls: 'bg-rose-500/20 text-rose-200 border-rose-400/40' }
    ],
    11: [
        { limbu: 'ᤁᤢᤒᤢᤱ-ᤛᤰ', latin: 'kubung-sak', nepali: 'स्वर-वर्ण', audioId: 'intro_kubung_sak', borderCls: 'border-amber-400/45', badgeCls: 'bg-amber-500/20 text-amber-200 border-amber-400/40' }
    ],
    16: [
        { limbu: 'ᤛᤰᤏᤶ-ᤛᤰ', latin: 'saknam-sak', nepali: 'मात्राहरु', audioId: 'intro_saknam_sak', borderCls: 'border-cyan-400/45', badgeCls: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40' }
    ],
    17: [
        { limbu: 'ᤛᤰᤏᤶ-ᤓᤴ', latin: 'saknambhan', nepali: 'नौखरी', audioId: 'intro_saknambhan', borderCls: 'border-blue-400/45', badgeCls: 'bg-blue-500/20 text-blue-200 border-blue-400/40' }
    ],
    23: [
        { limbu: 'ᤆᤢᤰ-ᤛᤰ', latin: 'chuk-sak', nepali: 'आधा अक्षर', audioId: 'intro_chuk_sak', borderCls: 'border-purple-400/45', badgeCls: 'bg-purple-500/20 text-purple-200 border-purple-400/40' }
    ],
    26: [
        { limbu: 'ᤀᤣᤰᤋᤢᤶ-ᤛᤰ', latin: 'Ektum-sak', nepali: 'संयुक्तक्षार', audioId: 'intro_ektum_sak', borderCls: 'border-slate-300/45', badgeCls: 'bg-slate-500/25 text-slate-100 border-slate-300/40' },
        { limbu: 'ᤁᤢᤛᤣᤰ-ᤛᤰ', latin: 'kusek-sak', nepali: 'ध्वनी चिन्ह', audioId: 'intro_kusek_sak', borderCls: 'border-pink-400/45', badgeCls: 'bg-pink-500/20 text-pink-200 border-pink-400/40' }
    ],
    29: [
        { limbu: 'ᤂᤠᤏᤡᤴ', latin: 'khanin', nepali: 'गन्ती', audioId: 'intro_khanin', borderCls: 'border-emerald-400/45', badgeCls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' }
    ]
};

let pendingIntroLevel = null;
let pendingIntroCards = [];
let pendingIntroIdx = 0;

function playSectionIntroAudio() {
    const card = pendingIntroCards[pendingIntroIdx];
    if (!card || !card.audioId) return;
    if (typeof AudioSystem !== 'undefined' && typeof AudioSystem.playItem === 'function') {
        AudioSystem.playItem({ id: card.audioId, latin: card.latin, deva: card.nepali });
    }
}

function showSectionIntroCard(lvl, cards, idx) {
    const card = cards[idx];
    if (!card) return;
    const modal = document.getElementById('sectionIntroModal');
    const cardBox = document.getElementById('sectionIntroCard');
    const badgeEl = document.getElementById('sectionIntroBadge');
    const limbuEl = document.getElementById('sectionIntroLimbu');
    const latinEl = document.getElementById('sectionIntroLatin');
    const nepEl = document.getElementById('sectionIntroNepali');
    const nextBtn = document.getElementById('sectionIntroNextBtn');

    if (cardBox) {
        cardBox.className = `theme-shell animate-modal-in w-full max-w-[380px] bg-gradient-to-b from-[#0b0f19] via-[#121a2d] to-[#0a0f1c] text-white rounded-3xl border shadow-2xl p-6 text-center space-y-5 ${card.borderCls || 'border-amber-400/40'}`;
    }
    if (badgeEl) {
        const partLabel = cards.length > 1 ? ` (${idx + 1}/${cards.length})` : '';
        badgeEl.textContent = `Level ${lvl.levelNum} • Section Intro${partLabel}`;
        badgeEl.className = `text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${card.badgeCls || 'bg-amber-500/20 text-amber-200 border-amber-400/35'}`;
    }
    if (limbuEl) limbuEl.textContent = card.limbu;
    if (latinEl) latinEl.textContent = card.latin;
    if (nepEl) nepEl.textContent = card.nepali;
    if (nextBtn) {
        const doneLabel = lvl.type === 'speak' ? 'Start Speaking →' : 'Start Drawing →';
        nextBtn.textContent = (idx < cards.length - 1) ? 'Next →' : doneLabel;
    }
    if (modal) modal.classList.remove('hidden');
    playSectionIntroAudio();
}

function advanceSectionIntro() {
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (pendingIntroIdx < pendingIntroCards.length - 1) {
        pendingIntroIdx += 1;
        showSectionIntroCard(pendingIntroLevel, pendingIntroCards, pendingIntroIdx);
        return;
    }
    const lvlToRun = pendingIntroLevel;
    const modal = document.getElementById('sectionIntroModal');
    if (modal) modal.classList.add('hidden');
    pendingIntroLevel = null;
    pendingIntroCards = [];
    pendingIntroIdx = 0;
    if (lvlToRun) beginAdventureLevelWorkspace(lvlToRun);
}

function closeSectionIntroModal() {
    const modal = document.getElementById('sectionIntroModal');
    if (modal) modal.classList.add('hidden');
    pendingIntroLevel = null;
    pendingIntroCards = [];
    pendingIntroIdx = 0;
}

function beginAdventureLevelWorkspace(effectiveLvl) {
    session.activeLevel = effectiveLvl;
    session.isSinglePractice = false;
    session.stepIdx = 0;
    session.stepAccuracies = [];

    const navDock = document.getElementById('bottomNavDock');
    if (navDock) navDock.classList.add('hidden');

    const modal = document.getElementById('lessonModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.setProperty('display', 'flex', 'important');
    }

    if (effectiveLvl.type === 'trace') {
        showLessonWorkspace('tracingWorkspace');
        loadCurrentTraceCard();
    } else if (effectiveLvl.type === 'speak') {
        showLessonWorkspace('speakWorkspace');
        if (typeof initSpeakLesson === 'function') initSpeakLesson(effectiveLvl);
    } else if (effectiveLvl.type === 'quiz') {
        showLessonWorkspace('quizWorkspace');
        initBossQuiz(effectiveLvl);
    } else if (effectiveLvl.type === 'saknam') {
        showLessonWorkspace('saknamWorkspace');
        initSaknamBuilder(effectiveLvl);
    } else if (effectiveLvl.type === 'tiles') {
        showLessonWorkspace('tileWorkspace');
        initVillageTiles(effectiveLvl);
    }
}

function startAdventureLevel(lvl) {
    const effectiveLvl = { ...lvl };
    if (effectiveLvl.type === 'trace' && effectiveLvl.dynamicRandom === 'consonant_vowel_12' && typeof buildRandomConsonantVowelIds === 'function') {
        effectiveLvl.letterIds = buildRandomConsonantVowelIds(effectiveLvl.randomCount || 12);
    } else if (effectiveLvl.type === 'trace' && effectiveLvl.dynamicRandom === 'consonant_chuk_12' && typeof buildRandomConsonantChukIds === 'function') {
        effectiveLvl.letterIds = buildRandomConsonantChukIds(effectiveLvl.randomCount || 12);
    } else if (effectiveLvl.type === 'trace' && effectiveLvl.dynamicRandom === 'consonant_ektum_12' && typeof buildRandomConsonantEktumIds === 'function') {
        effectiveLvl.letterIds = buildRandomConsonantEktumIds(effectiveLvl.randomCount || 12);
    } else if (effectiveLvl.type === 'trace' && effectiveLvl.dynamicRandom === 'combined_all_12' && typeof buildRandomCombinedAllIds === 'function') {
        effectiveLvl.letterIds = buildRandomCombinedAllIds(effectiveLvl.randomCount || 12);
    } else if (effectiveLvl.type === 'trace' && effectiveLvl.dynamicRandom === 'words_combined_12' && typeof buildRandomCombinedWordsIds === 'function') {
        effectiveLvl.letterIds = buildRandomCombinedWordsIds(effectiveLvl.randomCount || 12);
    } else if (effectiveLvl.type === 'trace' && effectiveLvl.dynamicRandom === 'khanin_random_10' && typeof buildRandomKhaninIds === 'function') {
        effectiveLvl.letterIds = buildRandomKhaninIds(effectiveLvl.randomCount || 10);
    } else if (effectiveLvl.type === 'quiz' && effectiveLvl.dynamicRandomQuiz === 'consonant_vowel_pool' && typeof buildRandomConsonantVowelQuizPool === 'function') {
        effectiveLvl.poolIds = buildRandomConsonantVowelQuizPool(24);
    } else if (effectiveLvl.type === 'quiz' && effectiveLvl.dynamicRandomQuiz === 'consonant_chuk_pool' && typeof buildRandomConsonantChukQuizPool === 'function') {
        effectiveLvl.poolIds = buildRandomConsonantChukQuizPool(24);
    } else if (effectiveLvl.type === 'quiz' && effectiveLvl.dynamicRandomQuiz === 'consonant_ektum_pool' && typeof buildRandomConsonantEktumQuizPool === 'function') {
        effectiveLvl.poolIds = buildRandomConsonantEktumQuizPool(24);
    } else if (effectiveLvl.type === 'quiz' && effectiveLvl.dynamicRandomQuiz === 'combined_all_pool' && typeof buildRandomCombinedAllQuizPool === 'function') {
        effectiveLvl.poolIds = buildRandomCombinedAllQuizPool(24);
    }

    const introCards = SECTION_INTRO_MAP[Number(effectiveLvl.levelNum)];
    const introModal = document.getElementById('sectionIntroModal');
    if (introCards && introCards.length > 0 && introModal) {
        pendingIntroLevel = effectiveLvl;
        pendingIntroCards = introCards;
        pendingIntroIdx = 0;
        showSectionIntroCard(effectiveLvl, introCards, 0);
        return;
    }

    beginAdventureLevelWorkspace(effectiveLvl);
}

if (typeof window !== 'undefined') {
    window.SECTION_INTRO_MAP = SECTION_INTRO_MAP;
    window.playSectionIntroAudio = playSectionIntroAudio;
    window.advanceSectionIntro = advanceSectionIntro;
    window.closeSectionIntroModal = closeSectionIntroModal;
}

function completeLevelWithStars(stars, xpEarned, subDetails) {
    const lvl = session.activeLevel || { levelNum: 1, title: 'Level 1' };
    const lvlNum = Number(lvl.levelNum) || 1;
    const prevStars = progress.levelStars[lvlNum] || progress.levelStars[String(lvlNum)] || 0;
    if (stars > prevStars) {
        progress.levelStars[lvlNum] = stars;
        progress.levelStars[String(lvlNum)] = stars;
    }

    // Dynamic progression advance:
    const nextUn = (typeof getEffectiveUnlockedLevel === 'function')
        ? getEffectiveUnlockedLevel()
        : (lvlNum + 1);
    progress.unlockedLevel = Math.max(Number(progress.unlockedLevel) || 1, nextUn);

    let earnedXp = (xpEarned || 40);
    if (typeof hasActiveDoubleXpBooster === 'function' && hasActiveDoubleXpBooster()) {
        earnedXp = earnedXp * 2;
    }
    progress.xp = (Number(progress.xp) || 0) + earnedXp;
    progress.widgetsEarned = (Number(progress.widgetsEarned) || 0) + 1;

    const levelPct = stars >= 3 ? 100 : (stars === 2 ? 85 : 70);
    if (!progress.levelCompletionMap || typeof progress.levelCompletionMap !== 'object') {
        progress.levelCompletionMap = {};
    }
    const levelKey = 'level_' + lvlNum;
    progress.levelCompletionMap[levelKey] = Math.max(Number(progress.levelCompletionMap[levelKey]) || 0, levelPct);
    progress.levelProgress = levelPct;

    if (!Array.isArray(progress.unlockedLevels)) progress.unlockedLevels = [1];
    if (!progress.unlockedLevels.includes(lvlNum)) progress.unlockedLevels.push(lvlNum);
    if (!progress.unlockedLevels.includes(nextUn)) progress.unlockedLevels.push(nextUn);

    saveProgress();

    // Record progress to Cloud Firestore via recordUserProgress (syncs XP, widgets, currentLevel, levelCompletionMap)
    try {
        const authUid = (typeof window !== 'undefined' && window.firebase && window.firebase.auth && window.firebase.auth().currentUser && window.firebase.auth().currentUser.uid)
            || null;

        if (authUid && typeof recordUserProgress === 'function') {
            recordUserProgress(authUid, {
                xpToAdd: earnedXp,
                widgetsToAdd: 1,
                newLevel: progress.unlockedLevel,
                progressPct: levelPct,
                levelKey: levelKey,
                levelPct: progress.levelCompletionMap[levelKey],
                unlockedLevels: [lvlNum, progress.unlockedLevel],
                streakState: (typeof getCloudStreakPayload === 'function') ? getCloudStreakPayload() : null
            });
        }
    } catch (fsErr) {
        console.warn('[Firestore] Level complete hook error:', fsErr);
    }

    // Telemetry: Log level completion for the Admin Dashboard
    if (typeof recordAdminActivity === 'function') {
        recordAdminActivity('level_complete', {
            level: progress.unlockedLevel,
            xp: progress.xp,
            details: `Completed Level ${lvlNum} with ${stars} Stars (+${earnedXp} XP)`
        });
    }

    try { playTone(523.25, 'success'); } catch (e) { }
    triggerHaptic('celebration');

    // Frequency-capped AdMob interstitial (every 3rd level, skipped for Ad-Free / Deluxe)
    if (typeof maybeShowInterstitialAfterLevel === 'function') {
        maybeShowInterstitialAfterLevel(lvlNum);
    }

    // Show Victory Screen
    showLessonWorkspace('victoryWorkspace');

    const starEl = document.getElementById('victoryStarsDisplay');
    if (starEl) {
        starEl.innerHTML = '';
        for (let i = 1; i <= 3; i++) {
            const span = document.createElement('span');
            span.textContent = '★';
            span.className = i <= stars ? 'text-amber-400 drop-shadow-md animate-victory-pop' : 'text-slate-600';
            span.style.animationDelay = `${(i - 1) * 110}ms`;
            starEl.appendChild(span);
        }
    }

    const badgeEl = document.getElementById('victoryBadgeText');
    if (badgeEl) badgeEl.textContent = `Level ${lvlNum} Complete!`;

    const xpEl = document.getElementById('victoryXpPill');
    if (xpEl) xpEl.textContent = `+${earnedXp} XP`;

    const headlineEl = document.getElementById('victoryHeadline');
    if (headlineEl) headlineEl.textContent = lvl.title || 'Well Done!';

    const subTextEl = document.getElementById('victorySubText');
    if (subTextEl) subTextEl.textContent = subDetails || 'Next stage unlocked on your Yakthung Pan adventure path.';

    updateHudDisplay();
}

function finishLevelAndReturn() {
    closeLessonModal();
    const targetLvl = (typeof getEffectiveUnlockedLevel === 'function')
        ? getEffectiveUnlockedLevel()
        : (progress.unlockedLevel || 2);
    renderWindingMap(targetLvl);
    playTone(587.33, 'note');
}

// Supporter & Audio Studio Modal Handlers
function openSupporterModal() {
    document.getElementById('supporterModal').classList.remove('hidden');
    resetResetButtonUI();
    if (typeof updateDevModeUI === 'function') updateDevModeUI();
    if (typeof populateDevJumpSelect === 'function') populateDevJumpSelect();
}

function closeSupporterModal() {
    document.getElementById('supporterModal').classList.add('hidden');
}

function handleSupportAction(message) {
    playTone(587.33, 'note');
    showToast(message, '♥');
}

// PWA System Controller
let deferredPwaPrompt = null;

function initPwaSystem() {
    // Register Service Worker for offline PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => {
                console.log('[PWA] Service Worker registered with scope:', reg.scope);
            })
            .catch(err => {
                console.warn('[PWA] Service Worker registration failed:', err);
            });
    }

    // Listen for mobile & desktop installation prompts
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPwaPrompt = e;
        const installBtn = document.getElementById('pwaInstallBtn');
        if (installBtn) {
            installBtn.classList.remove('hidden');
        }
    });

    window.addEventListener('appinstalled', () => {
        console.log('[PWA] Yakthung Pan installed successfully.');
        const installBtn = document.getElementById('pwaInstallBtn');
        if (installBtn) installBtn.classList.add('hidden');
        showToast('Yakthung Pan installed to home screen!', '🎉');
    });

    window.addEventListener('online', () => {
        showToast('Connected to network', '🌐');
    });

    window.addEventListener('offline', () => {
        showToast('Offline Mode Active • 100% playable with native chimes', '⚡');
    });
}

function promptPwaInstall() {
    if (!deferredPwaPrompt) {
        showToast('To install, tap browser menu & select "Install" or "Add to Home Screen"', '📱');
        return;
    }
    deferredPwaPrompt.prompt();
    deferredPwaPrompt.userChoice.then(choiceResult => {
        if (choiceResult.outcome === 'accepted') {
            console.log('[PWA] User accepted installation prompt');
        }
        deferredPwaPrompt = null;
    });
}

// Welcome Screen & 4-Step Onboarding Controller
let currentOnboardingStep = 1;

function goToOnboardingStep(stepNum, silent = false) {
    const startView = document.getElementById('onboardingStepStart');
    const dotsEl = document.getElementById('onboardingStepDots');
    const skipBtn = document.getElementById('onboardingSkipBtn');
    const themeBtn = document.getElementById('startThemeBtn');

    if (stepNum === 'start') {
        currentOnboardingStep = 'start';
        if (startView) startView.classList.remove('hidden');
        for (let i = 1; i <= 4; i++) {
            const stepEl = document.getElementById('onboardingStep' + i);
            if (stepEl) stepEl.classList.add('hidden');
        }
        if (dotsEl) dotsEl.classList.add('hidden');
        if (skipBtn) skipBtn.classList.add('hidden');
        if (themeBtn) themeBtn.classList.remove('hidden');
        updateReturningStartScreen();
        const welcome = document.getElementById('welcomeScreen');
        if (welcome) welcome.scrollTop = 0;
        return;
    }

    if (startView) startView.classList.add('hidden');
    if (themeBtn) themeBtn.classList.add('hidden');
    if (dotsEl) dotsEl.classList.remove('hidden', 'invisible', 'pointer-events-none');
    if (skipBtn) skipBtn.classList.remove('hidden');

    const target = Math.min(4, Math.max(1, Number(stepNum) || 1));
    currentOnboardingStep = target;

    for (let i = 1; i <= 4; i++) {
        const stepEl = document.getElementById('onboardingStep' + i);
        if (stepEl) {
            if (i === target) {
                stepEl.classList.remove('hidden');
            } else {
                stepEl.classList.add('hidden');
            }
        }
    }

    document.querySelectorAll('[data-step-dot]').forEach(dot => {
        const dotStep = Number(dot.getAttribute('data-step-dot'));
        if (dotStep === target) {
            dot.className = 'w-5 h-2 rounded-full bg-amber-400 transition-all cursor-pointer';
        } else if (dotStep < target) {
            dot.className = 'w-2 h-2 rounded-full bg-indigo-400 transition-all cursor-pointer';
        } else {
            dot.className = 'w-2 h-2 rounded-full bg-white/20 transition-all cursor-pointer';
        }
    });

    if (skipBtn) {
        if (target >= 4) {
            skipBtn.classList.add('invisible', 'pointer-events-none');
        } else {
            skipBtn.classList.remove('invisible', 'pointer-events-none');
        }
    }

    if (target === 3 && typeof renderOnboardingSponsors === 'function') {
        renderOnboardingSponsors();
    }

    const welcome = document.getElementById('welcomeScreen');
    if (welcome) welcome.scrollTop = 0;

    if (!silent) {
        try { playTone(523.25, 'note'); } catch (e) { }
        triggerHaptic('light');
    }
}
window.goToOnboardingStep = goToOnboardingStep;

function updateReturningStartScreen() {
    const nameEl = document.getElementById('startProfileName');
    const statusEl = document.getElementById('startProfileStatus');
    const avatarEl = document.getElementById('startProfileAvatar');
    const lvlEl = document.getElementById('startProfileLevelBadge');
    const streakEl = document.getElementById('startStatStreak');
    const xpEl = document.getElementById('startStatXp');
    const starsEl = document.getElementById('startStatStars');

    const user = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
    if (nameEl) nameEl.textContent = (user && (user.name || user.email)) ? (user.name || user.email.split('@')[0]) : 'Yakthung Explorer';
    if (statusEl) statusEl.textContent = user ? 'Cloud Synced Account' : 'Guest Mode';

    if (avatarEl) {
        if (user && user.picture) {
            avatarEl.innerHTML = `<img src="${user.picture}" alt="Avatar" class="w-full h-full object-cover">`;
        } else {
            avatarEl.textContent = (user && user.name) ? user.name.charAt(0).toUpperCase() : '👤';
        }
    }

    const curLvl = (typeof getEffectiveUnlockedLevel === 'function')
        ? getEffectiveUnlockedLevel()
        : ((typeof progress !== 'undefined' && progress.unlockedLevel) ? progress.unlockedLevel : 1);
    const totalStars = (typeof progress !== 'undefined' && progress.levelStars)
        ? Object.values(progress.levelStars).reduce((a, b) => a + (Number(b) || 0), 0)
        : 0;

    if (lvlEl) lvlEl.textContent = `Level ${curLvl}`;
    if (streakEl) streakEl.textContent = `${(typeof progress !== 'undefined' && progress.streak) || 1} 🔥`;
    if (xpEl) xpEl.textContent = `${(typeof progress !== 'undefined' && progress.xp) || 0} ⚡`;
    if (starsEl) starsEl.textContent = `${totalStars} ★`;
    if (typeof updateStartPageFeatureWidgets === 'function') updateStartPageFeatureWidgets();
    if (typeof syncNativeDailyReminder === 'function' && typeof isDailyWordReminderEnabled === 'function') {
        syncNativeDailyReminder(isDailyWordReminderEnabled());
    }
}

function showWelcomeScreen(startStep = 1) {
    const welcome = document.getElementById('welcomeScreen');
    if (!welcome) return;
    goToOnboardingStep(startStep);
    updateWelcomeScreenUI();
    welcome.classList.remove('hidden');
    welcome.style.setProperty('display', 'flex', 'important');
    welcome.style.setProperty('pointer-events', 'auto', 'important');
    welcome.style.setProperty('visibility', 'visible', 'important');
    try { playTone(440, 'note'); } catch (e) { }
}

function dismissWelcomeScreen(skipScrollToTrail = false) {
    const welcome = document.getElementById('welcomeScreen');
    if (welcome) {
        welcome.classList.add('hidden');
        welcome.style.setProperty('display', 'none', 'important');
        welcome.style.setProperty('pointer-events', 'none', 'important');
        welcome.style.setProperty('visibility', 'hidden', 'important');
    }
    try { localStorage.setItem('yakthung_welcome_seen', 'true'); } catch (e) { }
    try { playTone(523.25, 'note'); } catch (e) { }
    triggerHaptic('medium');
    if (typeof setNativeBannerVisible === 'function') {
        setNativeBannerVisible(true);
    }
    try {
        const targetLvl = (typeof getEffectiveUnlockedLevel === 'function')
            ? getEffectiveUnlockedLevel()
            : ((typeof progress !== 'undefined' && progress.unlockedLevel) ? progress.unlockedLevel : 1);
        if (typeof renderWindingMap === 'function') renderWindingMap(targetLvl);
        if (typeof renderAllChartPages === 'function') renderAllChartPages();
        if (!skipScrollToTrail) {
            goToMainPage('trail', true);
            if (typeof getDailyStreakStatus === 'function' && typeof openDailyStreakModal === 'function') {
                const st = getDailyStreakStatus();
                if (st && !st.claimedToday && !session.streakModalAutoShown) {
                    session.streakModalAutoShown = true;
                    setTimeout(() => {
                        try { openDailyStreakModal(); } catch (e) {}
                    }, 350);
                }
            }
        }
    } catch (e) {
        console.warn('[Welcome] renderWindingMap error:', e);
    }
}
window.dismissWelcomeScreen = dismissWelcomeScreen;
window.showWelcomeScreen = showWelcomeScreen;

function setupWelcomeListeners() {
    ['welcomeStartBtn', 'welcomeCloseBtn', 'returningStartBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            const onDismiss = (e) => {
                if (e) {
                    e.preventDefault();
                    e.stopPropagation();
                }
                dismissWelcomeScreen();
            };
            el.addEventListener('click', onDismiss);
            el.addEventListener('touchend', onDismiss);
            el.addEventListener('pointerup', onDismiss);
        }
    });
}

function updateWelcomeScreenUI() {
    const startBtnText = document.getElementById('welcomeStartBtnText');
    const hasProgress = progress && (progress.xp > 0 || (progress.unlockedLevel && Number(progress.unlockedLevel) > 1));

    if (startBtnText) {
        startBtnText.textContent = hasProgress
            ? (typeof t === 'function' ? t('continue_adventure') : 'Continue Adventure')
            : (typeof t === 'function' ? t('start_learning') : 'Start Learning');
    }
    if (typeof updateReturningStartScreen === 'function') {
        updateReturningStartScreen();
    }
}

let namasteAudioInstance = null;
let namasteAutoCloseTimer = null;
let namasteAudioPlayed = false;

function playNamasteGreetingAudio(fromUserGesture = false) {
    const labelEl = document.getElementById('namasteSoundLabel');
    const clearAutoTimer = () => {
        if (namasteAutoCloseTimer) {
            clearTimeout(namasteAutoCloseTimer);
            namasteAutoCloseTimer = null;
        }
    };

    const speakFallback = () => {
        try {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance('Namaste! Welcome to Yakthung Pan.');
                utter.lang = 'en-US';
                utter.rate = 0.92;
                window.speechSynthesis.speak(utter);
            }
        } catch (e) {}
    };

    try {
        if (!namasteAudioInstance) {
            namasteAudioInstance = new Audio('audio/welcome_namaste.mp3');
            namasteAudioInstance.preload = 'auto';
        }
        namasteAudioInstance.currentTime = 0;
        const p = namasteAudioInstance.play();
        if (p && typeof p.then === 'function') {
            p.then(() => {
                namasteAudioPlayed = true;
                if (labelEl) labelEl.textContent = '🔊 Welcome to Yakthung Pan!';
                clearAutoTimer();
                namasteAutoCloseTimer = setTimeout(() => {
                    closeNamasteIntroOverlay();
                }, 4700);
            }).catch(() => {
                if (fromUserGesture) {
                    speakFallback();
                    namasteAudioPlayed = true;
                    if (labelEl) labelEl.textContent = '🔊 Namaste! Welcome to Yakthung Pan';
                } else {
                    if (labelEl) labelEl.textContent = '🔊 Tap anywhere for Namaste Welcome Sound';
                }
            });
        } else {
            namasteAudioPlayed = true;
            if (labelEl) labelEl.textContent = '🔊 Welcome to Yakthung Pan!';
        }
    } catch (e) {
        if (fromUserGesture) speakFallback();
    }
}
window.playNamasteGreetingAudio = playNamasteGreetingAudio;

function handleNamasteOverlayTap(e) {
    const target = e && e.target;
    if (target && target.closest && target.closest('button')) return;
    if (!namasteAudioPlayed) {
        playNamasteGreetingAudio(true);
    }
}
window.handleNamasteOverlayTap = handleNamasteOverlayTap;

function openNamasteIntroOverlay(isReplay = false) {
    const overlay = document.getElementById('namasteIntroOverlay');
    if (!overlay) return;
    namasteAudioPlayed = false;
    if (namasteAutoCloseTimer) {
        clearTimeout(namasteAutoCloseTimer);
        namasteAutoCloseTimer = null;
    }
    const labelEl = document.getElementById('namasteSoundLabel');
    if (labelEl) labelEl.textContent = '🔊 Playing Welcome Sound...';

    overlay.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
    overlay.style.setProperty('display', 'flex', 'important');
    overlay.style.setProperty('opacity', '1');
    overlay.style.setProperty('pointer-events', 'auto');

    try { triggerHaptic('medium'); } catch (e) {}
    playNamasteGreetingAudio(isReplay);
}
window.openNamasteIntroOverlay = openNamasteIntroOverlay;

function closeNamasteIntroOverlay() {
    if (namasteAutoCloseTimer) {
        clearTimeout(namasteAutoCloseTimer);
        namasteAutoCloseTimer = null;
    }
    try {
        if (namasteAudioInstance) {
            namasteAudioInstance.pause();
            namasteAudioInstance.currentTime = 0;
        }
    } catch (e) {}
    try { localStorage.setItem('yakthung_namaste_seen', 'true'); } catch (e) {}

    const overlay = document.getElementById('namasteIntroOverlay');
    if (overlay) {
        overlay.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            overlay.classList.add('hidden');
            overlay.style.setProperty('display', 'none', 'important');
        }, 280);
    }
}
window.closeNamasteIntroOverlay = closeNamasteIntroOverlay;

// Application Bootstrapping
function applyInitialWelcomeScreenState() {
    try {
        const welcomeEl = document.getElementById('welcomeScreen');
        const welcomeSeen = localStorage.getItem('yakthung_welcome_seen') === 'true';
        const namasteSeen = localStorage.getItem('yakthung_namaste_seen') === 'true';
        if (welcomeEl) {
            if (welcomeSeen) {
                goToOnboardingStep('start', true);
            } else {
                goToOnboardingStep(1, true);
                if (!namasteSeen) {
                    openNamasteIntroOverlay(false);
                }
            }
            updateWelcomeScreenUI();
            welcomeEl.classList.remove('hidden');
            welcomeEl.style.setProperty('display', 'flex', 'important');
            welcomeEl.style.setProperty('pointer-events', 'auto', 'important');
            welcomeEl.style.setProperty('visibility', 'visible', 'important');
        }
    } catch (e) { }
}

window.onload = async function () {
    // Immediately apply cached theme & Start/Onboarding state BEFORE async awaits (prevents flash)
    try { loadProgress(); } catch (e) { }
    try { if (typeof applyAppTheme === 'function' && typeof getActiveAppThemeId === 'function') applyAppTheme(getActiveAppThemeId()); } catch (e) { }
    applyInitialWelcomeScreenState();

    try { await loadCurriculumData(); } catch (e) { console.warn('[Boot] Curriculum load notice:', e); }
    try { loadProgress(); } catch (e) { console.warn('[Boot] Progress load notice:', e); }
    try { if (typeof applyAppTheme === 'function' && typeof getActiveAppThemeId === 'function') applyAppTheme(getActiveAppThemeId()); } catch (e) { }

    // Initialize Authentic Custom Voice DB (IndexedDB)
    try {
        if (typeof CustomAudioStore !== 'undefined') {
            await CustomAudioStore.init();
        }
    } catch (e) {
        console.warn('[Boot] CustomAudioStore init fallback:', e);
    }

    // Initialize Auth & Google Identity Services
    try {
        if (typeof initAuthSystem === 'function') {
            initAuthSystem();
        }
    } catch (e) {
        console.warn('[Boot] AuthSystem init notice:', e);
    }

    // Apply i18n DOM translations & update UI
    try {
        if (typeof applyLanguageToDOM === 'function') {
            applyLanguageToDOM();
            updateLanguageSwitcherUI();
        }
    } catch (e) {
        console.warn('[Boot] Language UI notice:', e);
    }

    try { updateDevModeUI(); } catch (e) { }
    try { setupCanvasEvents(); } catch (e) { }
    try { renderWindingMap(); } catch (e) { }
    try { if (typeof renderAllChartPages === 'function') renderAllChartPages(); } catch (e) { }
    try { if (typeof initYakthungKeyboard === 'function') initYakthungKeyboard(); } catch (e) { }
    try { if (typeof initAiTutor === 'function') initAiTutor(); } catch (e) { }
    try { setupSwipePager(); } catch (e) { }
    try { setupOnboardingSwipe(); } catch (e) { }
    try { initPwaSystem(); } catch (e) { }
    try { setupWelcomeListeners(); } catch (e) { }

    // Keep Start / Onboarding screen updated with loaded user/progress stats
    try { updateWelcomeScreenUI(); } catch (e) { }
};

/**
 * Android Hardware / Gesture Back Button Handler
 * Closes open overlays/modals first, navigates back inside lessons/tabs/onboarding,
 * and returns 'exit' only when the user is on the root screen with nothing open.
 */
window.handleAndroidBackPress = function () {
    const isOpen = (id) => {
        const el = document.getElementById(id);
        return !!(el && !el.classList.contains('hidden') && el.style.display !== 'none');
    };

    try {
        // 1. Top-most overlays & modals
        if (isOpen('namasteIntroOverlay')) {
            if (typeof closeNamasteIntroOverlay === 'function') closeNamasteIntroOverlay();
            else document.getElementById('namasteIntroOverlay').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('sectionIntroModal')) {
            if (typeof closeSectionIntroModal === 'function') closeSectionIntroModal();
            else document.getElementById('sectionIntroModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('rewardAdModal')) {
            if (typeof closeRewardAdModal === 'function') closeRewardAdModal();
            else document.getElementById('rewardAdModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('sponsorModal')) {
            if (typeof closeSponsorModal === 'function') closeSponsorModal();
            else document.getElementById('sponsorModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('donateModal')) {
            if (typeof closeDonateModal === 'function') closeDonateModal();
            else document.getElementById('donateModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('festivalCalendarModal')) {
            if (typeof closeFestivalCalendarModal === 'function') closeFestivalCalendarModal();
            else document.getElementById('festivalCalendarModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('themePickerModal')) {
            if (typeof closeThemePickerModal === 'function') closeThemePickerModal();
            else document.getElementById('themePickerModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('streakModal')) {
            if (typeof closeStreakModal === 'function') closeStreakModal();
            else document.getElementById('streakModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('supporterModal')) {
            if (typeof closeSupporterModal === 'function') closeSupporterModal();
            else document.getElementById('supporterModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('voiceStudioModal')) {
            if (typeof closeVoiceStudioModal === 'function') closeVoiceStudioModal();
            else document.getElementById('voiceStudioModal').classList.add('hidden');
            return 'handled';
        }
        if (isOpen('creditsModal')) {
            if (typeof closeCreditsModal === 'function') closeCreditsModal();
            else document.getElementById('creditsModal').classList.add('hidden');
            return 'handled';
        }

        // 2. Active lesson / tracing / quiz workspace
        if (isOpen('lessonModal')) {
            if (typeof closeLessonModal === 'function') closeLessonModal();
            else document.getElementById('lessonModal').classList.add('hidden');
            return 'handled';
        }

        // 3. Inside Welcome / Onboarding flow
        if (isOpen('welcomeScreen')) {
            if (typeof currentOnboardingStep === 'number' && currentOnboardingStep > 1) {
                goToOnboardingStep(currentOnboardingStep - 1);
                return 'handled';
            }
            if (currentOnboardingStep === 1 && document.getElementById('onboardingStepStart')) {
                // Returning users or step 1 can step back to start card if available
                const hasAccountOrProgress = !!(localStorage.getItem('yakthung_onboarded_v1') || localStorage.getItem('yakthung_progress_v1'));
                if (hasAccountOrProgress) {
                    goToOnboardingStep('start');
                    return 'handled';
                }
            }
            return 'exit';
        }

        // 4. Secondary tabs inside main pager (AI, Charts, Profile, etc.) -> return to Map
        if (typeof currentMainPageIdx === 'number' && currentMainPageIdx !== 0) {
            if (typeof switchNavTab === 'function') switchNavTab('map');
            else if (typeof goToMainPage === 'function') goToMainPage(0);
            return 'handled';
        }
    } catch (e) {
        console.warn('[BackPress] error:', e);
    }

    return 'exit';
};


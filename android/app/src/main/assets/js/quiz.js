/**
 * Yakthung Pan • Boss Recognition Quiz Engine (Mode B)
 * Rapid forward & reverse recognition quizzes with a 70% mastery threshold.
 */

function buildQuizQuestionForTarget(target, pool) {
    const distractors = pool
        .filter(item => item.id !== target.id && item.latin !== target.latin && ((item.meaning || '') !== (target.meaning || '') || !target.meaning))
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
}

function clearQuizQuestionTimer() {
    if (session && session.quizTimerInterval) {
        clearInterval(session.quizTimerInterval);
        session.quizTimerInterval = null;
    }
}
if (typeof window !== 'undefined') window.clearQuizQuestionTimer = clearQuizQuestionTimer;

function formatQuizTargetMeaning(item) {
    if (!item) return '';
    if (item.englishWord) {
        if ((item.latin || '').toLowerCase() === item.englishWord.toLowerCase()) {
            return `${item.englishWord} (${item.deva})`;
        }
        return `${item.englishWord} • ${item.deva} (${item.latin})`;
    }
    if (item.id && item.id.startsWith('npw_')) return `${item.deva} (${item.latin})`;
    if (item.id && item.id.startsWith('np_')) return `${(item.meaning || '').split('•')[0].trim()} (${item.latin})`;
    if (item.meaning && item.id && /^(sp_|v_|p_|w_)/.test(item.id)) {
        return `"${item.latin}" — ${item.meaning} (${item.deva})`;
    }
    return `${item.latin} (${item.deva})`;
}

function getQuizGlyphClass(charStr, isReverseOption = false) {
    const len = (charStr || '').length;
    if (isReverseOption) {
        if (len >= 6) return 'font-limbu text-xl sm:text-2xl text-amber-300 leading-tight py-1';
        if (len >= 4) return 'font-limbu text-2xl sm:text-3xl text-amber-300 leading-tight py-1';
        return 'font-limbu text-4xl text-amber-300 leading-tight py-1';
    }
    if (len >= 6) return 'font-limbu text-3xl sm:text-4xl text-amber-300 py-1.5 select-none leading-tight';
    if (len >= 4) return 'font-limbu text-4xl sm:text-5xl text-amber-300 py-1 select-none leading-tight';
    if (len >= 2) return 'font-limbu text-5xl sm:text-6xl text-amber-300 py-1 select-none';
    return 'font-limbu text-6xl sm:text-7xl text-amber-300 py-1 select-none';
}

function startQuizQuestionTimer(limitSec, target) {
    clearQuizQuestionTimer();
    const timerBox = document.getElementById('quizTimerBox');
    const timerCount = document.getElementById('quizTimerCount');
    const timerFill = document.getElementById('quizTimerFill');
    const timerLabel = document.getElementById('quizTimerLabel');

    if (!limitSec || limitSec <= 0) {
        if (timerBox) timerBox.classList.add('hidden');
        return;
    }

    if (timerBox) {
        timerBox.classList.remove('hidden');
        timerBox.className = 'bg-[#151d30] rounded-2xl px-3 py-2 border border-amber-400/35 shadow-sm space-y-1';
    }
    if (timerLabel) timerLabel.textContent = `⏱️ Answer within ${limitSec}s!`;

    const totalMs = limitSec * 1000;
    const deadline = Date.now() + totalMs;

    const updateBar = () => {
        if (session.quizAnswered) {
            clearQuizQuestionTimer();
            return;
        }
        const remMs = Math.max(0, deadline - Date.now());
        const pct = Math.max(0, (remMs / totalMs) * 100);
        const remSecStr = `${(remMs / 1000).toFixed(1)}s`;
        if (timerCount) {
            timerCount.textContent = remSecStr;
            if (pct <= 32) {
                timerCount.className = 'px-2 py-0.5 rounded-full bg-rose-500/30 text-rose-200 border border-rose-400/50 tabular-nums animate-pulse';
            } else if (pct <= 55) {
                timerCount.className = 'px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-200 border border-amber-400/40 tabular-nums';
            } else {
                timerCount.className = 'px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 tabular-nums';
            }
        }
        if (timerFill) {
            timerFill.style.width = `${pct.toFixed(1)}%`;
            timerFill.className = pct <= 32
                ? 'h-full bg-rose-500 transition-all duration-75'
                : (pct <= 55 ? 'h-full bg-amber-400 transition-all duration-75' : 'h-full bg-emerald-400 transition-all duration-75');
        }
        if (remMs <= 0) {
            clearQuizQuestionTimer();
            handleQuizTimeout(target, limitSec);
        }
    };

    updateBar();
    session.quizTimerInterval = setInterval(updateBar, 80);
}

function handleQuizTimeout(target, limitSec) {
    if (session.quizAnswered) return;
    session.quizAnswered = true;
    clearQuizQuestionTimer();

    const allBtns = document.querySelectorAll('#quizOptionsGrid button');
    allBtns.forEach(b => {
        b.disabled = true;
        b.classList.remove('active:scale-95', 'hover:bg-white/15');
        if (b.dataset.optId === target.id) {
            b.className = 'p-3.5 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 text-emerald-200 font-bold shadow-lg';
        } else {
            b.className = 'p-3.5 rounded-2xl bg-white/5 border border-white/10 text-slate-400 opacity-60';
        }
    });

    if (typeof triggerHaptic === 'function') triggerHaptic('error');
    playTone(165, 'error');

    if (!session.quizMissedItems.some(i => i.id === target.id)) {
        session.quizMissedItems.push(target);
    }
    if (!session.quizRequeuedIds.includes(target.id) && session.quizRequeuedIds.length < 2) {
        session.quizRequeuedIds.push(target.id);
        const pool = session.activeLevel.poolIds.map(id => getLetterById(id));
        session.quizQuestions.push(buildQuizQuestionForTarget(target, pool));
        const stepEl = document.getElementById('lessonStepCounter');
        if (stepEl) stepEl.textContent = `${session.stepIdx + 1} / ${session.quizQuestions.length}`;
    }

    const fb = document.getElementById('quizFeedbackBox');
    if (fb) {
        fb.classList.remove('hidden');
        fb.className = 'animate-card-in p-3 rounded-2xl text-xs font-bold text-center bg-rose-500/20 text-rose-200 border border-rose-400/40';
        fb.textContent = `⏰ Time's up (${limitSec}s)! ${target.char} is ${formatQuizTargetMeaning(target)}.`;
    }

    updateQuizPassMeter();

    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.className = 'tactile-btn w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-indigo-500 to-sky-500 hover:brightness-110 text-white shadow-lg transition active:scale-95';
        nextBtn.textContent = (session.stepIdx < session.quizQuestions.length - 1) ? 'Next Question →' : 'See Boss Quiz Results →';
    }
}

function initBossQuiz(lvl) {
    clearQuizQuestionTimer();
    const pool = lvl.poolIds.map(id => getLetterById(id)).filter(Boolean);
    const count = lvl.questionCount || 8;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));

    session.quizQuestions = shuffled.map(target => buildQuizQuestionForTarget(target, pool));
    session.stepIdx = 0;
    session.quizCorrectCount = 0;
    session.quizMissedItems = [];
    session.quizRequeuedIds = [];
    renderQuizQuestion();
}

function updateQuizPassMeter() {
    const total = session.quizQuestions.length;
    const pct = total > 0 ? Math.round((session.quizCorrectCount / total) * 100) : 0;
    const threshold = session.activeLevel.passThreshold || 70;

    const scoreTag = document.getElementById('quizScoreTag');
    const accuracyLbl = document.getElementById('quizAccuracyLabel');
    const fillBar = document.getElementById('quizPassFillBar');

    if (scoreTag) scoreTag.textContent = `${session.quizCorrectCount}/${total} (${pct}%)`;
    if (accuracyLbl) accuracyLbl.textContent = `Current Score: ${pct}%`;

    if (fillBar) {
        fillBar.style.width = `${pct}%`;
        fillBar.className = pct >= threshold
            ? 'h-full bg-emerald-500 transition-all duration-300'
            : 'h-full bg-amber-400 transition-all duration-300';
    }
}

function renderQuizQuestion() {
    clearQuizQuestionTimer();
    const lvl = session.activeLevel;
    const total = session.quizQuestions.length;
    const q = session.quizQuestions[session.stepIdx];
    const isReverse = lvl.quizMode === 'reverse';
    const isListen = lvl.quizMode === 'listen';
    const wordBossMode = lvl.wordBossMode || '';
    const khaninQuizMode = lvl.khaninQuizMode || '';
    const isWordBossLimbuToNepali = wordBossMode === 'limbu_to_nepali';
    const isWordBossNepaliToLimbu = wordBossMode === 'nepali_to_limbu';
    const isKhaninLimbuToNepali = khaninQuizMode === 'limbu_to_nepali';
    const isKhaninNepaliToLimbu = khaninQuizMode === 'nepali_to_limbu';
    const isLanguageQuiz = Boolean(lvl.isLanguageQuiz);
    const timeLimitSec = Number(lvl.timeLimitSec) || 0;
    const isSpokenVocab = Boolean(q && q.target && q.target.id && /^(sp_|v_|p_)/.test(q.target.id));
    const isWordItem = Boolean(q && q.target && (q.target.englishWord || (q.target.id && (q.target.id.startsWith('w3') || q.target.id.startsWith('np_') || q.target.id.startsWith('npw_')))));
    session.quizAnswered = false;
    session.quizHintUsed = false;

    const hintBtn = document.getElementById('quizHintBtn');
    if (hintBtn) {
        hintBtn.disabled = false;
        hintBtn.classList.remove('hidden', 'opacity-40', 'cursor-not-allowed');
    }

    document.getElementById('lessonHeaderTitle').textContent = `Level ${lvl.levelNum} • ${lvl.title}`;
    document.getElementById('lessonStepCounter').textContent = `${session.stepIdx + 1} / ${total}`;
    document.getElementById('lessonProgressBar').style.width = `${Math.round(((session.stepIdx + 1) / total) * 100)}%`;
    document.getElementById('quizBossBadge').textContent = timeLimitSec > 0
        ? `⏱️ ${timeLimitSec}s Speed ${isListen ? 'Listening' : (isLanguageQuiz ? 'Speaking' : (isReverse ? 'Reverse' : 'Read'))} • ${lvl.passThreshold || 70}% Goal`
        : (isWordBossLimbuToNepali
            ? `📖 Limbu ➔ Nepali Word Boss • ${lvl.passThreshold || 70}% Goal`
            : (isWordBossNepaliToLimbu
                ? `🔥 Nepali ➔ Limbu Word Boss • ${lvl.passThreshold || 70}% Goal`
                : (isListen
                    ? `🎧 Listening & Speaking Test • ${lvl.passThreshold || 70}% Goal`
                    : (isReverse
                        ? `🔥 Reverse ${isLanguageQuiz ? 'Speaking' : 'Boss'} • ${lvl.passThreshold || 70}% Goal`
                        : `${isLanguageQuiz ? '🗣️ Speaking & Language Test' : '👑 Boss Quiz'} • ${lvl.passThreshold || 70}% Goal`))));

    updateQuizPassMeter();

    const bigGlyphEl = document.getElementById('quizBigGlyph');
    const revDevaEl = document.getElementById('quizReverseDeva');
    const revHintEl = document.getElementById('quizReverseHint');
    const promptSubEl = document.getElementById('quizPromptSub');
    const quizAudioBtn = document.getElementById('quizAudioBtn');

    // Hide "Hear Sound" button on Boss/Exam quizzes so learners must recognize the script (keep ONLY for Listening tests)
    if (quizAudioBtn) {
        if (isListen) {
            quizAudioBtn.classList.remove('hidden');
        } else {
            quizAudioBtn.classList.add('hidden');
        }
    }

    if (isListen) {
        promptSubEl.textContent = '🎧 Listen to Phedape Limbu & pick what it means:';
        bigGlyphEl.classList.remove('hidden');
        revDevaEl.classList.add('hidden');
        revHintEl.classList.remove('hidden');
        bigGlyphEl.className = 'text-5xl sm:text-6xl py-2 select-none';
        bigGlyphEl.textContent = '🎧🗣️';
        revHintEl.textContent = 'Tap "Hear Sound" below to replay the spoken phrase';
    } else if (isKhaninNepaliToLimbu) {
        promptSubEl.textContent = 'Select the matching Khanin number for:';
        bigGlyphEl.classList.add('hidden');
        revDevaEl.classList.remove('hidden');
        revHintEl.classList.remove('hidden');
        revDevaEl.className = 'font-deva text-4xl font-extrabold text-emerald-300 py-1 select-none';
        revDevaEl.textContent = `${q.target.deva} (${q.target.latin})`;
        revHintEl.textContent = `${q.target.wordLatin || ''} (${q.target.nepaliMeaning || ''})`;
    } else if (isKhaninLimbuToNepali) {
        promptSubEl.textContent = 'Identify this Khanin Limbu number:';
        bigGlyphEl.classList.remove('hidden');
        revDevaEl.classList.add('hidden');
        revHintEl.classList.add('hidden');
        bigGlyphEl.className = getQuizGlyphClass(q.target.char, false);
        bigGlyphEl.textContent = q.target.char;
    } else if (isWordBossNepaliToLimbu) {
        promptSubEl.textContent = 'Read this Nepali word & click the matching Sirijonga script:';
        bigGlyphEl.classList.add('hidden');
        revDevaEl.classList.remove('hidden');
        revHintEl.classList.remove('hidden');
        revDevaEl.className = 'font-deva text-4xl font-extrabold text-emerald-300 py-1 select-none';
        revDevaEl.textContent = q.target.deva;
        revHintEl.textContent = `Sound: ${q.target.latin}`;
    } else if (isReverse) {
        promptSubEl.textContent = isLanguageQuiz
            ? '1. English ➔ 2. Nepali ➔ 3. Pick Phedape Limbu:'
            : (isWordItem ? 'Select the matching Sirijonga word for:' : 'Select the matching Sirijonga character for:');
        bigGlyphEl.classList.add('hidden');
        revDevaEl.classList.remove('hidden');
        revHintEl.classList.remove('hidden');
        if (isLanguageQuiz || isSpokenVocab) {
            const engTitle = q.target.englishWord || q.target.meaning || q.target.latin;
            const nep = q.target.nepaliMeaning || q.target.deva || '';
            revDevaEl.className = 'font-deva text-2xl sm:text-3xl font-extrabold text-emerald-300 py-1 select-none';
            revDevaEl.textContent = `${q.target.emoji ? q.target.emoji + ' ' : ''}${engTitle}`;
            revHintEl.textContent = `${nep ? 'नेपाली: ' + nep + ' ➔ ' : ''}Limbu: "${q.target.latin}" (${q.target.deva})`;
        } else if (isWordItem) {
            const engTitle = q.target.englishWord || q.target.wordLatin || q.target.latin;
            const samePron = (engTitle || '').toLowerCase() === (q.target.latin || '').toLowerCase();
            revDevaEl.className = 'font-deva text-2xl sm:text-3xl font-extrabold text-emerald-300 py-1 select-none';
            revDevaEl.textContent = `${q.target.emoji ? q.target.emoji + ' ' : ''}${engTitle} — ${q.target.deva}`;
            revHintEl.textContent = samePron ? 'Match this Nepali name in Sirijonga script' : `Sound / Pronunciation: ${q.target.latin}`;
        } else {
            revDevaEl.className = 'font-deva text-4xl font-extrabold text-emerald-300 py-1 select-none';
            revDevaEl.textContent = `${q.target.latin} (${q.target.deva})`;
            revHintEl.textContent = `${q.target.emoji || '✦'} As in "${q.target.wordLatin || q.target.latin}" (${(q.target.meaning || '').split('/')[0].trim()})`;
        }
    } else {
        promptSubEl.textContent = (isLanguageQuiz || isSpokenVocab)
            ? '🗣️ Speak aloud & choose the English meaning:'
            : (isWordBossLimbuToNepali
                ? 'Read this Sirijonga word & click its Nepali translation:'
                : (isWordItem
                    ? ((q.target.category || '').includes('Names') ? 'Read this Sirijonga name & pick who it is:' : 'Read this Sirijonga word & pick its meaning:')
                    : 'Identify this Sirijonga character:'));
        bigGlyphEl.classList.remove('hidden');
        revDevaEl.classList.add('hidden');
        bigGlyphEl.className = getQuizGlyphClass(q.target.char, false);
        bigGlyphEl.textContent = q.target.char;
        if (isLanguageQuiz || isSpokenVocab) {
            revHintEl.classList.remove('hidden');
            revHintEl.textContent = `🗣️ Pronunciation: "${q.target.latin}" (${q.target.deva})`;
        } else {
            revHintEl.classList.add('hidden');
        }
    }

    document.getElementById('quizFeedbackBox').classList.add('hidden');

    const nextBtn = document.getElementById('quizNextBtn');
    nextBtn.disabled = true;
    nextBtn.className = 'w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-white/10 text-slate-400 border border-white/10 cursor-not-allowed transition';
    nextBtn.textContent = 'Select an Answer';

    const grid = document.getElementById('quizOptionsGrid');
    grid.innerHTML = '';

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.dataset.optId = opt.id;
        btn.className = 'tactile-btn animate-card-in p-3.5 rounded-2xl bg-[#151d30] hover:bg-[#1b253d] border border-white/12 text-center shadow-md active:scale-95 transition flex flex-col items-center justify-center gap-0.5 text-white';
        const optIsSpoken = Boolean(isLanguageQuiz || (opt.id && /^(sp_|v_|p_|num_)/.test(opt.id) && opt.meaning));
        const optIsWordBoss = Boolean(opt.id && opt.id.startsWith('npw_'));
        const optIsWord = Boolean(opt.englishWord || (opt.id && (opt.id.startsWith('w3') || opt.id.startsWith('np_'))));
        if (isReverse || isWordBossNepaliToLimbu || isKhaninNepaliToLimbu) {
            btn.innerHTML = `
                <span class="${getQuizGlyphClass(opt.char, true)}">${opt.char}</span>
            `;
        } else if (isKhaninLimbuToNepali) {
            btn.innerHTML = `
                <span class="font-deva text-2xl font-extrabold text-white">${opt.deva} (${opt.latin})</span>
                <span class="text-[11px] text-sky-300 font-bold">${opt.wordLatin || ''}</span>
            `;
        } else if (optIsWordBoss || isWordBossLimbuToNepali) {
            btn.innerHTML = `
                <span class="font-deva text-lg sm:text-xl font-extrabold text-white">${opt.deva}</span>
                <span class="text-[11px] text-sky-300 font-bold">${opt.latin}</span>
            `;
        } else if (isListen) {
            const engMain = opt.englishWord || opt.meaning || opt.latin;
            const subNep = opt.nepaliMeaning || opt.deva || '';
            btn.innerHTML = `
                <span class="text-sm sm:text-base font-extrabold text-white">${opt.emoji ? opt.emoji + ' ' : ''}${engMain}</span>
                ${subNep ? `<span class="font-deva text-xs font-bold text-sky-300">${subNep}</span>` : ''}
                <span class="text-[10px] text-slate-400 font-semibold">Phedape Limbu</span>
            `;
        } else if (optIsWord) {
            const topWord = opt.englishWord || ((opt.meaning || '').split('(')[0].trim()) || opt.latin;
            const samePron = (topWord || '').toLowerCase() === (opt.latin || '').toLowerCase();
            const subTag = samePron ? 'Nepali Name' : opt.latin;
            btn.innerHTML = `
                <span class="text-sm sm:text-base font-extrabold text-white">${opt.emoji ? opt.emoji + ' ' : ''}${topWord}</span>
                <span class="font-deva text-sm font-bold text-sky-300">${opt.deva}</span>
                <span class="text-[10px] text-slate-400 font-semibold">${subTag}</span>
            `;
        } else if (optIsSpoken) {
            const engMain = opt.meaning || opt.latin;
            const subNep = opt.nepaliMeaning || opt.deva || '';
            btn.innerHTML = `
                <span class="text-sm sm:text-base font-extrabold text-white">${opt.emoji ? opt.emoji + ' ' : ''}${engMain}</span>
                <span class="font-deva text-xs font-bold text-sky-300">${subNep}</span>
                <span class="text-[10px] text-slate-400 font-semibold">Say: ${opt.latin}</span>
            `;
        } else {
            btn.innerHTML = `
                <span class="text-lg font-extrabold text-white">${opt.latin}</span>
                <span class="font-deva text-sm font-bold text-sky-300">${opt.deva}</span>
                <span class="text-[10px] text-slate-400 font-semibold">${opt.wordLatin || opt.latin}</span>
            `;
        }
        btn.onclick = () => selectQuizOption(btn, opt.id === q.target.id, q.target);
        grid.appendChild(btn);
    });

    if (timeLimitSec > 0) {
        startQuizQuestionTimer(timeLimitSec, q.target);
    } else {
        const timerBox = document.getElementById('quizTimerBox');
        if (timerBox) timerBox.classList.add('hidden');
    }

    if (isListen && typeof scheduleAutoPronounceItem === 'function') {
        scheduleAutoPronounceItem(q.target, 150);
    }
}

function playQuizPromptAudio() {
    const q = session.quizQuestions ? session.quizQuestions[session.stepIdx] : null;
    if (q && q.target) {
        AudioSystem.playItem(q.target);
    }
}

function selectQuizOption(clickedBtn, isCorrect, target) {
    if (session.quizAnswered) return;
    session.quizAnswered = true;
    clearQuizQuestionTimer();

    const allBtns = document.querySelectorAll('#quizOptionsGrid button');
    allBtns.forEach(b => {
        b.disabled = true;
        b.classList.remove('active:scale-95', 'hover:bg-white/15');
        if (b.dataset.optId === target.id) {
            b.className = 'p-3.5 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 text-emerald-200 font-bold shadow-lg';
        }
    });

    const fb = document.getElementById('quizFeedbackBox');
    fb.classList.remove('hidden');

    if (isCorrect) {
        if (typeof triggerHaptic === 'function') triggerHaptic('success');
        playTone(523.25, 'success');
        session.quizCorrectCount++;
        clickedBtn.className = 'p-3.5 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 border-2 border-emerald-300 text-slate-950 font-black shadow-lg';
        fb.className = 'animate-card-in p-3 rounded-2xl text-xs font-bold text-center bg-emerald-500/20 text-emerald-200 border border-emerald-400/40';
        fb.textContent = `✓ Correct! ${target.char} represents ${formatQuizTargetMeaning(target)}.`;
    } else {
        if (typeof triggerHaptic === 'function') triggerHaptic('error');
        playTone(165, 'error');
        clickedBtn.className = 'p-3.5 rounded-2xl bg-rose-500/25 border-2 border-rose-400 text-rose-200 font-bold';
        if (!session.quizMissedItems.some(i => i.id === target.id)) {
            session.quizMissedItems.push(target);
        }

        // Dynamically re-queue missed letter once during the round
        if (!session.quizRequeuedIds.includes(target.id) && session.quizRequeuedIds.length < 2) {
            session.quizRequeuedIds.push(target.id);
            const pool = session.activeLevel.poolIds.map(id => getLetterById(id)).filter(Boolean);
            session.quizQuestions.push(buildQuizQuestionForTarget(target, pool));
            document.getElementById('lessonStepCounter').textContent = `${session.stepIdx + 1} / ${session.quizQuestions.length}`;
        }

        fb.className = 'animate-card-in p-3 rounded-2xl text-xs font-bold text-center bg-rose-500/20 text-rose-200 border border-rose-400/40';
        fb.textContent = `✗ Not quite! ${target.char} is ${formatQuizTargetMeaning(target)}.`;
    }

    updateQuizPassMeter();

    const nextBtn = document.getElementById('quizNextBtn');
    nextBtn.disabled = false;
    nextBtn.className = 'tactile-btn w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-indigo-500 to-sky-500 hover:brightness-110 text-white shadow-lg transition active:scale-95';
    nextBtn.textContent = (session.stepIdx < session.quizQuestions.length - 1) ? 'Next Question →' : 'See Boss Quiz Results →';
}

function advanceQuizStep() {
    if (!session.quizAnswered) return;
    if (session.stepIdx < session.quizQuestions.length - 1) {
        session.stepIdx++;
        renderQuizQuestion();
    } else {
        const lvl = session.activeLevel;
        const total = session.quizQuestions.length;
        const score = session.quizCorrectCount;
        const pct = Math.round((score / total) * 100);
        const threshold = lvl.passThreshold || 70;

        if (pct >= threshold) {
            const stars = pct >= 90 ? 3 : (pct >= 80 ? 2 : 1);
            completeLevelWithStars(stars, lvl.xpReward || 80, `Boss Score: ${score}/${total} (${pct}%) — Passed 70% Goal!`);
        } else {
            showBossQuizRetry(score, total, pct, threshold);
        }
    }
}

function showBossQuizRetry(score, total, pct, threshold) {
    clearQuizQuestionTimer();
    try { playTone(165, 'error'); } catch (e) {}
    showLessonWorkspace('retryWorkspace');

    document.getElementById('retryScorePct').textContent = `${pct}%`;
    const totalLvls = (typeof ADVENTURE_LEVELS !== 'undefined' && ADVENTURE_LEVELS.length) ? ADVENTURE_LEVELS.length : 100;
    const nextUnlockText = (Number(session.activeLevel.levelNum) < totalLvls)
        ? `and unlock Level ${session.activeLevel.levelNum + 1}`
        : 'to master this Summit stage';
    document.getElementById('retrySubText').textContent = `You got ${score} out of ${total} (${pct}%). You need at least ${threshold}% to pass ${session.activeLevel.title} ${nextUnlockText}.`;

    const missedBox = document.getElementById('retryMissedBox');
    const missedChips = document.getElementById('retryMissedChips');
    missedChips.innerHTML = '';

    if (session.quizMissedItems.length > 0) {
        missedBox.classList.remove('hidden');
        session.quizMissedItems.forEach(item => {
            const chip = document.createElement('button');
            chip.className = 'px-2.5 py-1 rounded-xl bg-parchment-50 border border-parchment-300 flex items-center gap-1.5 text-xs font-bold active:scale-95';
            chip.innerHTML = `
                <span class="font-limbu text-lg text-slatebrand-900">${item.char}</span>
                <span class="text-emerald-700">${item.latin}</span>
                <span class="font-deva text-[11px] text-slate-500">(${item.deva})</span>
            `;
            chip.onclick = () => AudioSystem.playItem(item);
            missedChips.appendChild(chip);
        });
    } else {
        missedBox.classList.add('hidden');
    }
}

function triggerQuizHintAd() {
    if (session.quizAnswered || session.quizHintUsed) return;
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    clearQuizQuestionTimer();

    const runReveal = () => revealQuizAnswerFromHint();
    if (typeof playRewardedAdThen === 'function') {
        playRewardedAdThen('Reveal Exact Quiz Answer (💡)', runReveal);
    } else {
        runReveal();
    }
}

function revealQuizAnswerFromHint() {
    if (session.quizAnswered) return;
    const q = session.quizQuestions ? session.quizQuestions[session.stepIdx] : null;
    if (!q || !q.target) return;

    session.quizHintUsed = true;
    const hintBtn = document.getElementById('quizHintBtn');
    if (hintBtn) {
        hintBtn.disabled = true;
        hintBtn.classList.add('opacity-40', 'cursor-not-allowed');
    }

    const allBtns = document.querySelectorAll('#quizOptionsGrid button');
    allBtns.forEach(b => {
        if (b.dataset.optId === q.target.id) {
            b.className = 'tactile-btn p-3.5 rounded-2xl bg-amber-400/25 border-2 border-amber-300 ring-2 ring-amber-400/60 text-white font-black shadow-lg flex flex-col items-center justify-center gap-0.5 transition';
        } else {
            b.className = 'p-3.5 rounded-2xl bg-white/5 border border-white/10 text-slate-500 opacity-35 flex flex-col items-center justify-center gap-0.5';
        }
    });

    const fb = document.getElementById('quizFeedbackBox');
    if (fb) {
        fb.classList.remove('hidden');
        fb.className = 'animate-card-in p-2.5 rounded-2xl text-xs font-bold text-center bg-amber-500/20 text-amber-200 border border-amber-400/45';
        fb.textContent = `💡 Answer Hint: ${q.target.char} is ${formatQuizTargetMeaning(q.target)} — tap the highlighted option!`;
    }

    if (typeof AudioSystem !== 'undefined' && AudioSystem.playItem) {
        AudioSystem.playItem(q.target);
    }
}

if (typeof window !== 'undefined') {
    window.triggerQuizHintAd = triggerQuizHintAd;
    window.revealQuizAnswerFromHint = revealQuizAnswerFromHint;
}

function retryCurrentBossQuiz() {
    if (session.activeLevel.type === 'saknam') {
        showLessonWorkspace('saknamWorkspace');
        initSaknamBuilder(session.activeLevel);
    } else {
        showLessonWorkspace('quizWorkspace');
        initBossQuiz(session.activeLevel);
    }
}


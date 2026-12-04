/**
 * Yakthung Pan • Village Phrases Tile Builder Engine (Mode C)
 * Interactive sentence/phrase constructor for Phedape Limbu conversation.
 */

function initVillageTiles(lvl) {
    const activeLvl = lvl || session.activeLevel;
    session.tileItems = (activeLvl && Array.isArray(activeLvl.items) && activeLvl.items.length)
        ? activeLvl.items
        : VILLAGE_PHRASES;
    session.stepIdx = 0;
    loadVillagePhraseStep();
}

function loadVillagePhraseStep() {
    const phrases = (session.tileItems && session.tileItems.length) ? session.tileItems : VILLAGE_PHRASES;
    const total = phrases.length;
    const item = phrases[session.stepIdx];
    session.tileSelected = [];
    session.tileChecked = false;

    const lvlNum = (session.activeLevel && session.activeLevel.levelNum) ? session.activeLevel.levelNum : 21;
    const lvlTitle = (session.activeLevel && session.activeLevel.title) ? session.activeLevel.title : 'Phedape Conversations';
    document.getElementById('lessonHeaderTitle').textContent = `Level ${lvlNum} • ${lvlTitle}`;
    document.getElementById('lessonStepCounter').textContent = `${session.stepIdx + 1} / ${total}`;
    document.getElementById('lessonProgressBar').style.width = `${Math.round(((session.stepIdx + 1) / total) * 100)}%`;

    document.getElementById('tilePromptEmoji').textContent = item.emoji;
    document.getElementById('tilePromptEnglish').textContent = item.english;
    document.getElementById('tilePromptNepali').textContent = item.nepali;
    document.getElementById('tileFeedbackBox').classList.add('hidden');

    const combined = [
        ...item.tiles.map((t, idx) => ({ ...t, uid: `ans_${idx}` })),
        ...item.distractors.map((d, idx) => ({ ...d, uid: `dist_${idx}` }))
    ].sort(() => Math.random() - 0.5);

    session.tileBank = combined;
    renderTileTrays();
}

function playCurrentTileAudio() {
    const phrases = (session.tileItems && session.tileItems.length) ? session.tileItems : VILLAGE_PHRASES;
    const item = phrases ? phrases[session.stepIdx] : null;
    if (item) {
        AudioSystem.playItem(item, 440);
    }
}

function renderTileTrays() {
    const ansTray = document.getElementById('tileAnswerTray');
    const bankTray = document.getElementById('tileBankTray');
    const actionBtn = document.getElementById('tileActionBtn');
    if (!ansTray || !bankTray || !actionBtn) return;

    ansTray.innerHTML = '';
    if (session.tileSelected.length === 0) {
        ansTray.innerHTML = '<span class="text-xs text-slate-400 italic">Tap tiles below to build the phrase...</span>';
    } else {
        session.tileSelected.forEach(tile => {
            const chip = document.createElement('button');
            chip.className = 'tactile-btn px-3 py-2 rounded-xl bg-indigo-500/25 border border-indigo-400/50 text-white shadow-md flex flex-col items-center active:scale-95 transition';
            chip.innerHTML = `
                <span class="font-limbu text-lg text-amber-300 leading-none">${tile.limbu}</span>
                <span class="text-[10px] font-bold text-sky-200 mt-0.5">${tile.latin}</span>
            `;
            chip.onclick = () => {
                if (session.tileChecked) return;
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                session.tileSelected = session.tileSelected.filter(t => t.uid !== tile.uid);
                renderTileTrays();
            };
            ansTray.appendChild(chip);
        });
    }

    bankTray.innerHTML = '';
    session.tileBank.forEach(tile => {
        const isUsed = session.tileSelected.some(s => s.uid === tile.uid);
        const chip = document.createElement('button');
        chip.disabled = isUsed || session.tileChecked;
        chip.className = isUsed
            ? 'px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-transparent select-none opacity-35'
            : 'tactile-btn px-3 py-2 rounded-xl bg-[#151d30] hover:bg-[#1b253d] border border-white/15 text-white shadow-md flex flex-col items-center active:scale-95 transition';
        chip.innerHTML = `
            <span class="font-limbu text-lg ${isUsed ? 'opacity-0' : 'text-amber-300'} leading-none">${tile.limbu}</span>
            <span class="text-[10px] font-bold mt-0.5 ${isUsed ? 'opacity-0' : 'text-sky-300'}">${tile.latin}</span>
        `;
        chip.onclick = () => {
            if (typeof triggerHaptic === 'function') triggerHaptic('light');
            playTone(493.9, 'note');
            session.tileSelected.push(tile);
            renderTileTrays();
        };
        bankTray.appendChild(chip);
    });

    if (!session.tileChecked) {
        if (session.tileSelected.length > 0) {
            actionBtn.disabled = false;
            actionBtn.className = 'tactile-btn flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-indigo-500 to-sky-500 hover:brightness-110 text-white shadow-lg transition active:scale-95';
            actionBtn.textContent = 'Check Answer';
        } else {
            actionBtn.disabled = true;
            actionBtn.className = 'flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-white/10 text-slate-400 border border-white/10 cursor-not-allowed transition';
            actionBtn.textContent = 'Check Answer';
        }
    }
}

function clearCurrentTileSelection() {
    if (session.tileChecked) return;
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    session.tileSelected = [];
    renderTileTrays();
}

function handleTileAction() {
    const phrases = (session.tileItems && session.tileItems.length) ? session.tileItems : VILLAGE_PHRASES;
    const item = phrases[session.stepIdx];
    const fb = document.getElementById('tileFeedbackBox');
    const actionBtn = document.getElementById('tileActionBtn');

    if (!session.tileChecked) {
        const expected = item.tiles.map(t => t.latin).join(' ');
        const actual = session.tileSelected.map(t => t.latin).join(' ');
        const isRight = expected === actual;

        fb.classList.remove('hidden');
        if (isRight) {
            session.tileChecked = true;
            if (typeof triggerHaptic === 'function') triggerHaptic('success');
            playTone(523.25, 'success');
            fb.className = 'animate-card-in p-3 rounded-2xl text-xs font-bold text-center bg-emerald-500/20 text-emerald-200 border border-emerald-400/40';
            fb.textContent = `✓ Sewaro! "${item.tiles.map(t => t.limbu).join(' ')}" (${expected}) is right!`;
            actionBtn.className = 'tactile-btn flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-slate-950 shadow-lg transition active:scale-95';
            actionBtn.textContent = (session.stepIdx < phrases.length - 1) ? 'Next Phrase →' : 'Complete Stage →';
            renderTileTrays();
        } else {
            if (typeof triggerHaptic === 'function') triggerHaptic('error');
            playTone(165, 'error');
            fb.className = 'animate-card-in p-3 rounded-2xl text-xs font-bold text-center bg-rose-500/20 text-rose-200 border border-rose-400/40';
            fb.textContent = `✗ Try again! Expected order: ${expected}`;
        }
    } else {
        if (session.stepIdx < phrases.length - 1) {
            session.stepIdx++;
            loadVillagePhraseStep();
        } else {
            const xp = (session.activeLevel && session.activeLevel.xpReward) || 110;
            const title = (session.activeLevel && session.activeLevel.title) || 'Phedape Conversations';
            completeLevelWithStars(3, xp, `Completed ${title}!`);
        }
    }
}


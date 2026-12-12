/**
 * Yakthung Pan • Swipeable 5-Section Sirijonga Sak-sak Script Pages
 * Explores Consonants, Vowels, Naukhari Matrix, Marks, and Numerals in Obsidian-Gold Glass UI.
 */

function renderAllChartPages() {
    ['consonants', 'vowels', 'naukhari', 'marks', 'numbers'].forEach(tab => {
        renderChartSection(tab);
    });
}
if (typeof window !== 'undefined') window.renderAllChartPages = renderAllChartPages;

function openChartModal() {
    if (typeof goToMainPage === 'function') {
        goToMainPage(session.activeChartTab || 'consonants');
    } else {
        switchChartTab(session.activeChartTab || 'consonants');
    }
}

function closeChartModal(silent = false) {
    if (!silent && typeof goToMainPage === 'function') {
        goToMainPage('trail');
    }
}

function switchChartTab(tabName) {
    session.activeChartTab = tabName;
    if (typeof goToMainPage === 'function') {
        goToMainPage(tabName);
    } else {
        renderChartSection(tabName);
    }
}

function renderChartSection(tabName, customBody = null) {
    const body = customBody || document.getElementById(`chartPage_${tabName}`) || document.getElementById('chartTabBody');
    if (!body) return;
    body.innerHTML = '';

    if (tabName === 'consonants') {
        const card = document.createElement('div');
        card.className = 'animate-card-in bg-[#151d30] rounded-3xl p-3.5 border border-white/10 shadow-lg space-y-3';
        card.innerHTML = `
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="text-xs font-black text-white">Kudhuku-sak • 25 Consonants</div>
                    <p class="text-[10px] text-slate-400 font-semibold mt-0.5">Tap any letter to hear &amp; practice tracing</p>
                </div>
                <span class="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">Swipe → Vowels</span>
            </div>
        `;
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-4 gap-2';

        SIRIJONGA_25.forEach((item, idx) => {
            const isMastered = progress.masteredChars.includes(item.id);
            const isLastCentered = idx === 24;
            const btn = document.createElement('button');
            btn.className = `${isLastCentered ? 'col-start-2 col-span-2' : ''} tactile-btn relative rounded-2xl p-2 ${
                isMastered
                    ? 'bg-indigo-500/20 border border-indigo-400/50 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 border border-white/10'
            } flex flex-col items-center justify-center gap-0.5 cursor-pointer`;
            btn.innerHTML = `
                ${isMastered ? '<span class="absolute top-1 right-1.5 text-[10px] font-black text-amber-300">✓</span>' : ''}
                <div class="flex items-center justify-center gap-1.5">
                    <span class="font-limbu text-3xl text-amber-300 leading-none">${item.char}</span>
                    <div class="flex flex-col items-start leading-tight">
                        <span class="font-deva text-xs font-bold text-sky-300">${item.deva}</span>
                        <span class="text-[10px] font-extrabold text-white">${item.latin}</span>
                    </div>
                </div>
                <span class="text-[9px] font-semibold text-slate-400 truncate max-w-full">${item.wordLatin} • ${item.meaning.split('/')[0].trim()}</span>
            `;
            btn.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                AudioSystem.playItem(item);
                startSingleLetterPractice(item);
            };
            grid.appendChild(btn);
        });
        card.appendChild(grid);
        body.appendChild(card);

    } else if (tabName === 'vowels') {
        const card = document.createElement('div');
        card.className = 'animate-card-in bg-[#151d30] rounded-3xl p-4 border border-white/10 shadow-lg space-y-3';
        card.innerHTML = `
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="text-xs font-black text-white">Kubung-sak • 9 Core Vowels</div>
                    <p class="text-[10px] text-slate-400 font-semibold mt-0.5">3×3 Vowel Matrix • Tap to hear &amp; trace</p>
                </div>
                <span class="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">Swipe → Naukhari</span>
            </div>
        `;
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-3 gap-2.5';

        KUBUNG_VOWELS_9.forEach(item => {
            const isMastered = progress.masteredChars.includes(item.id);
            const btn = document.createElement('button');
            btn.className = `tactile-btn relative rounded-2xl p-3 ${
                isMastered
                    ? 'bg-indigo-500/20 border border-indigo-400/50 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 border border-white/10'
            } flex flex-col items-center justify-center gap-1 cursor-pointer`;
            btn.innerHTML = `
                ${isMastered ? '<span class="absolute top-1.5 right-2 text-[10px] font-black text-amber-300">✓</span>' : ''}
                <span class="font-limbu text-4xl text-amber-300 leading-none">${item.char}</span>
                <div class="flex items-center gap-1.5">
                    <span class="font-deva text-sm font-bold text-sky-300">${item.deva}</span>
                    <span class="text-xs font-extrabold text-white">${item.latin}</span>
                </div>
                <span class="text-[9px] font-semibold text-slate-400">${item.wordLatin} (${item.meaning.split('/')[0].trim()})</span>
            `;
            btn.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                AudioSystem.playItem(item);
                startSingleLetterPractice(item);
            };
            grid.appendChild(btn);
        });
        card.appendChild(grid);
        body.appendChild(card);

    } else if (tabName === 'naukhari') {
        const selectedCons = SIRIJONGA_25.find(c => c.id === session.selectedNaukhariConsonantId) || SIRIJONGA_25[0];
        const stemLatin = selectedCons.latin.slice(0, -1);

        const explorerCard = document.createElement('div');
        explorerCard.className = 'animate-card-in bg-[#151d30] rounded-3xl p-4 border border-white/10 shadow-lg space-y-3';

        const headerHtml = document.createElement('div');
        headerHtml.className = 'flex items-center justify-between gap-2';
        headerHtml.innerHTML = `
            <div>
                <div class="text-xs font-black text-white">Saknam-bhan (Naukhari 9-Form)</div>
                <p class="text-[10px] text-slate-400 font-semibold mt-0.5">Pick a consonant, tap any 3×3 syllable to hear</p>
            </div>
            <div class="px-2.5 py-1 rounded-xl bg-indigo-500/20 border border-indigo-400/40 flex items-center gap-1.5 shrink-0">
                <span class="font-limbu text-xl text-amber-300 font-bold">${selectedCons.char}</span>
                <span class="text-xs font-extrabold text-white">${selectedCons.latin}</span>
            </div>
        `;
        explorerCard.appendChild(headerHtml);

        const pillBar = document.createElement('div');
        pillBar.className = 'no-swipe-capture flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1';
        SIRIJONGA_25.forEach(c => {
            const isSelected = c.id === selectedCons.id;
            const pill = document.createElement('button');
            pill.className = isSelected
                ? 'tactile-btn px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black shadow-sm flex items-center gap-1 shrink-0 cursor-pointer'
                : 'tactile-btn px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center gap-1 shrink-0 cursor-pointer';
            pill.innerHTML = `
                <span class="font-limbu text-base leading-none">${c.char}</span>
                <span class="text-[10px] font-extrabold">${c.latin}</span>
            `;
            pill.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                session.selectedNaukhariConsonantId = c.id;
                playTone(c.freq, 'note');
                renderChartSection('naukhari');
            };
            pillBar.appendChild(pill);
        });
        explorerCard.appendChild(pillBar);

        const matrixGrid = document.createElement('div');
        matrixGrid.className = 'grid grid-cols-3 gap-2.5 pt-1';

        NAUKHARI_FORMS.forEach(form => {
            const combinedLimbu = `${selectedCons.char}${form.limbuMatra}`;
            const combinedDeva = `${selectedCons.devaBase}${form.devaMatra}`;
            const combinedLatin = `${stemLatin}${form.latinSuffix}`;
            const noteFreq = Math.min(1150, selectedCons.freq + form.toneOffset);

            const cell = document.createElement('button');
            cell.className = 'tactile-btn rounded-2xl p-2.5 bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-400/50 flex flex-col items-center justify-center gap-1 cursor-pointer';
            cell.innerHTML = `
                <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400">${form.name}</span>
                <span class="font-limbu text-3xl text-amber-300 leading-tight">${combinedLimbu}</span>
                <div class="flex items-center gap-1.5">
                    <span class="font-deva text-xs font-bold text-sky-300">${combinedDeva}</span>
                    <span class="text-xs font-extrabold text-white">${combinedLatin}</span>
                </div>
            `;
            cell.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                const comboId = form.latinSuffix === 'a'
                    ? selectedCons.id
                    : `${selectedCons.id}_${form.latinSuffix}`;
                if (typeof AudioSystem !== 'undefined' && AudioSystem.playItem) {
                    AudioSystem.playItem(comboId, noteFreq);
                } else {
                    speakText(combinedDeva, 'ne-NP', noteFreq);
                }
            };
            matrixGrid.appendChild(cell);
        });

        explorerCard.appendChild(matrixGrid);
        body.appendChild(explorerCard);

    } else if (tabName === 'marks') {
        const matraCard = document.createElement('div');
        matraCard.className = 'animate-card-in bg-[#151d30] rounded-3xl p-3.5 border border-white/10 shadow-lg space-y-2.5';
        matraCard.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="text-xs font-black text-white">Saknam-sak • 8 Vowel Matras</div>
                <span class="text-[10px] font-bold text-sky-300">Tap to Hear</span>
            </div>
        `;
        const matraGrid = document.createElement('div');
        matraGrid.className = 'grid grid-cols-2 gap-2';
        SAKNAM_MATRAS.forEach((m, mIdx) => {
            const b = document.createElement('button');
            b.className = 'tactile-btn p-2.5 rounded-2xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-400/40 flex items-center justify-between text-left cursor-pointer';
            b.innerHTML = `
                <div>
                    <div class="text-xs font-extrabold text-white">${m.name}</div>
                    <div class="font-deva text-[10px] text-slate-400">${m.nepali}</div>
                </div>
                <div class="text-right">
                    <span class="font-limbu text-2xl text-amber-300 font-bold">${m.demo}</span>
                    <span class="block text-[10px] font-bold text-sky-300">${m.latin}</span>
                </div>
            `;
            b.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                const sakItem = (typeof SAKNAM_8_LETTERS !== 'undefined' && SAKNAM_8_LETTERS[mIdx]) ? SAKNAM_8_LETTERS[mIdx] : null;
                if (sakItem && typeof AudioSystem !== 'undefined') {
                    AudioSystem.playItem(sakItem, 420);
                } else {
                    speakText(m.deva, 'ne-NP', 420);
                }
            };
            matraGrid.appendChild(b);
        });
        matraCard.appendChild(matraGrid);
        body.appendChild(matraCard);

        const chukCard = document.createElement('div');
        chukCard.className = 'animate-card-in bg-[#151d30] rounded-3xl p-3.5 border border-white/10 shadow-lg space-y-2.5';
        chukCard.innerHTML = `<div class="text-xs font-black text-white">Chuk-sak • 8 Half / Subjoined Final Consonants</div>`;
        const chukGrid = document.createElement('div');
        chukGrid.className = 'grid grid-cols-4 gap-1.5';
        CHUK_FINALS.forEach((c, cIdx) => {
            const div = document.createElement('button');
            div.type = 'button';
            div.className = 'tactile-btn p-2 rounded-xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-400/40 text-center cursor-pointer';
            div.innerHTML = `
                <div class="font-limbu text-xl text-amber-300">${c.demo}</div>
                <div class="font-deva text-[10px] font-bold text-sky-300">${c.sound}</div>
            `;
            div.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                const chItem = (typeof CHUK_7_LETTERS !== 'undefined' && CHUK_7_LETTERS[cIdx]) ? CHUK_7_LETTERS[cIdx] : null;
                if (chItem && typeof AudioSystem !== 'undefined') AudioSystem.playItem(chItem, 440);
            };
            chukGrid.appendChild(div);
        });
        chukCard.appendChild(chukGrid);
        body.appendChild(chukCard);

        const ekCard = document.createElement('div');
        ekCard.className = 'animate-card-in bg-[#151d30] rounded-3xl p-3.5 border border-white/10 shadow-lg space-y-2.5';
        ekCard.innerHTML = `<div class="text-xs font-black text-white">Ektum-sak (Conjuncts) &amp; Kusek-sak (Sound Marks)</div>`;
        const list = document.createElement('div');
        list.className = 'space-y-1.5';
        [...EKTUM_CONJUNCTS, ...KUSEK_MARKS].forEach((item, eIdx) => {
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'tactile-btn w-full p-2.5 rounded-xl bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-400/40 flex items-center justify-between text-left cursor-pointer';
            row.innerHTML = `
                <div>
                    <div class="text-xs font-extrabold text-white">${item.name}</div>
                    <div class="text-[10px] text-slate-400">${item.meaning}</div>
                </div>
                <span class="font-limbu text-xl text-amber-300 font-bold">${item.demo}</span>
            `;
            row.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                const ekItem = (typeof EKTUM_KUSEK_6 !== 'undefined' && EKTUM_KUSEK_6[eIdx]) ? EKTUM_KUSEK_6[eIdx] : null;
                if (ekItem && typeof AudioSystem !== 'undefined') AudioSystem.playItem(ekItem, 460);
            };
            list.appendChild(row);
        });
        ekCard.appendChild(list);
        body.appendChild(ekCard);

    } else if (tabName === 'numbers') {
        const card = document.createElement('div');
        card.className = 'animate-card-in bg-[#151d30] rounded-3xl p-4 border border-white/10 shadow-lg space-y-3';
        card.innerHTML = `
            <div class="flex items-center justify-between px-1">
                <div>
                    <div class="text-xs font-black text-white">Khanin • Limbu Numerals 0–10</div>
                    <p class="text-[10px] text-slate-400 font-semibold mt-0.5">Tap any digit to hear &amp; practice tracing</p>
                </div>
                <span class="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">Swipe → Profile</span>
            </div>
        `;
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-3 gap-2.5';

        KHANIN_NUMBERS.forEach(item => {
            const isMastered = progress.masteredChars.includes(item.id);
            const btn = document.createElement('button');
            btn.className = `tactile-btn relative rounded-2xl p-3 ${
                isMastered
                    ? 'bg-indigo-500/20 border border-indigo-400/50 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 border border-white/10'
            } flex flex-col items-center justify-center gap-1 cursor-pointer`;
            btn.innerHTML = `
                ${isMastered ? '<span class="absolute top-1.5 right-2 text-[10px] font-black text-amber-300">✓</span>' : ''}
                <span class="font-limbu text-3xl text-amber-300 leading-none">${item.char}</span>
                <span class="text-xs font-extrabold text-sky-300">${item.latin}</span>
                <span class="font-limbu text-xs text-slate-300">${item.wordLimbu} (${item.wordLatin})</span>
            `;
            btn.onclick = () => {
                if (typeof triggerHaptic === 'function') triggerHaptic('light');
                AudioSystem.playItem(item);
                startSingleLetterPractice(item);
            };
            grid.appendChild(btn);
        });
        card.appendChild(grid);
        body.appendChild(card);
    }
}
if (typeof window !== 'undefined') window.renderChartSection = renderChartSection;

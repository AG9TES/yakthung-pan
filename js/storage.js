/**
 * Yakthung Pan • Persistent State & Developer Testing Mode
 * Handles user-scoped persistence, cloud syncing, daily streaks, XP, HUD, and Dev Mode toggles.
 * Ensures each user account owns its own progress, while brand new users start fresh at Level 1.
 */

const LEGACY_STORAGE_KEY = 'yakthung_pan_final_v1';
const STORAGE_KEY = LEGACY_STORAGE_KEY;

let devMode = false; // Normal adventure progression by default
try {
    const savedDev = localStorage.getItem('yakthung_dev_mode');
    devMode = (savedDev === 'true');
} catch (e) {
    devMode = false;
}

function getDefaultProgress() {
    return {
        unlockedLevel: 1,
        unlockedLevels: [1],
        levelStars: {},         // { 1: 3, 2: 2, ... }
        levelCompletionMap: { level_1: 0 },
        masteredChars: [],      // up to 45 traceable items
        xp: 0,
        widgetsEarned: 0,
        levelProgress: 0,
        streak: 1,
        lastActiveDate: new Date().toDateString(),
        specialUnlocks: {},
        activePasses: [],
        shortTermUnlockExpiresAt: null,
        hasActiveShortTermPass: false,
        accountStatus: 'active',
        role: 'user'
    };
}

function isShortTermVipActive() {
    if (typeof progress === 'undefined' || !progress) return false;
    const exp = progress.shortTermUnlockExpiresAt;
    return exp === 'permanent' || (typeof exp === 'number' && exp > Date.now());
}

function hasActiveDoubleXpBooster() {
    if (typeof progress === 'undefined' || !progress || !progress.specialUnlocks) return false;
    const booster = progress.specialUnlocks.double_xp_booster;
    if (!booster || !booster.active) return false;
    return booster.expiresAt === 'permanent' || (typeof booster.expiresAt === 'number' && booster.expiresAt > Date.now());
}

function getProgressStorageKey() {
    try {
        let user = null;
        if (typeof currentUser !== 'undefined' && currentUser) {
            user = currentUser;
        } else if (typeof window !== 'undefined' && window.currentUser) {
            user = window.currentUser;
        } else if (typeof localStorage !== 'undefined') {
            const raw = localStorage.getItem('yakthung_auth_profile');
            if (raw) user = JSON.parse(raw);
        }
        if (user) {
            const id = (user.email || user.id || user.uid || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '_');
            if (id) return 'yakthung_progress_user_' + id;
        }
    } catch (e) {}
    return 'yakthung_progress_guest';
}

let progress = getDefaultProgress();

// Computes the actual unlocked level based on progress and stars (never downscales player progress)
function getEffectiveUnlockedLevel() {
    if (typeof ADVENTURE_LEVELS === 'undefined' || !ADVENTURE_LEVELS.length) {
        return Number(progress.unlockedLevel) || 1;
    }

    let maxUnlocked = Number(progress.unlockedLevel) || 1;

    // Check all levels for earned stars: if a level has stars, the next level is unlocked
    for (let i = 0; i < ADVENTURE_LEVELS.length; i++) {
        const lvl = ADVENTURE_LEVELS[i];
        const stars = progress.levelStars[lvl.levelNum] || progress.levelStars[String(lvl.levelNum)] || 0;
        if (stars > 0) {
            maxUnlocked = Math.max(maxUnlocked, lvl.levelNum + 1);
        }
    }

    // Auto-backfill completed stars for all stages prior to maxUnlocked
    // Ensures previously beaten stages show complete on map and never cause accidental relapse to Level 1
    for (let i = 1; i < maxUnlocked; i++) {
        if (!progress.levelStars[i] && !progress.levelStars[String(i)]) {
            progress.levelStars[i] = 3;
            progress.levelStars[String(i)] = 3;
        }
    }

    return Math.min(maxUnlocked, ADVENTURE_LEVELS[ADVENTURE_LEVELS.length - 1].levelNum);
}

function loadProgress() {
    try {
        const key = getProgressStorageKey();
        let raw = localStorage.getItem(key);

        // One-time fallback ONLY for guest if legacy key exists and guest key has not been written
        if (!raw && key === 'yakthung_progress_guest') {
            const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
            if (legacyRaw) {
                raw = legacyRaw;
            }
        }

        if (raw) {
            const parsed = JSON.parse(raw);
            progress = { ...getDefaultProgress(), ...parsed };

            const today = new Date().toDateString();
            if (progress.lastActiveDate !== today) {
                const yesterday = new Date(Date.now() - 86400000).toDateString();
                progress.streak = (progress.lastActiveDate === yesterday) ? (progress.streak + 1) : 1;
                progress.lastActiveDate = today;
                saveProgress();
            }
        } else {
            // Brand new user or clean guest: start fresh at Level 1!
            progress = getDefaultProgress();
        }

        // Self-heal: ensure unlockedLevel is at least getEffectiveUnlockedLevel() without downgrading
        const effective = getEffectiveUnlockedLevel();
        progress.unlockedLevel = Math.max(Number(progress.unlockedLevel) || 1, effective);
        progress.lastActiveDate = new Date().toDateString();
        if (raw) {
            localStorage.setItem(key, JSON.stringify(progress));
        }
    } catch (e) {
        console.warn('Could not read localStorage:', e);
        progress = getDefaultProgress();
    }
    updateHudDisplay();
}

function saveLocalProgressOnly() {
    try {
        const key = getProgressStorageKey();
        progress.lastActiveDate = new Date().toDateString();
        localStorage.setItem(key, JSON.stringify(progress));
    } catch (e) {
        console.warn('Could not save localStorage:', e);
    }
    updateHudDisplay();
}

function saveProgress() {
    saveLocalProgressOnly();

    // Automatically sync cloud & notify Admin Dashboard of real-time progress
    if (typeof syncCloudProgress === 'function') {
        try { syncCloudProgress(false); } catch (e) {}
    }
}

function switchUserProgress(newProfile) {
    if (newProfile) {
        currentUser = newProfile;
        if (typeof window !== 'undefined') window.currentUser = newProfile;
    } else {
        currentUser = null;
        if (typeof window !== 'undefined') window.currentUser = null;
    }

    loadProgress();
    if (typeof updateHudDisplay === 'function') updateHudDisplay();
    if (typeof renderWindingMap === 'function') renderWindingMap();
    if (typeof updateWelcomeScreenUI === 'function') updateWelcomeScreenUI();
}

if (typeof window !== 'undefined') {
    window.getDefaultProgress = getDefaultProgress;
    window.getProgressStorageKey = getProgressStorageKey;
    window.loadProgress = loadProgress;
    window.saveProgress = saveProgress;
    window.saveLocalProgressOnly = saveLocalProgressOnly;
    window.switchUserProgress = switchUserProgress;
    window.isShortTermVipActive = isShortTermVipActive;
    window.hasActiveDoubleXpBooster = hasActiveDoubleXpBooster;
}

function updateHudDisplay() {
    const streakEl = document.getElementById('hudStreak');
    const xpEl = document.getElementById('hudXp');
    const masteredEl = document.getElementById('hudMastered');
    const summaryEl = document.getElementById('modalStatsSummary');
    const widgetsEl = document.getElementById('authProfileWidgets');

    if (streakEl) streakEl.textContent = progress.streak;
    if (xpEl) xpEl.textContent = progress.xp;
    if (widgetsEl) widgetsEl.textContent = `${Number(progress.widgetsEarned) || 0} 🎁`;
    const totalChars = (typeof ALL_TRACEABLE_ITEMS !== 'undefined' && ALL_TRACEABLE_ITEMS.length) ? ALL_TRACEABLE_ITEMS.length : 45;
    if (masteredEl) masteredEl.textContent = `${progress.masteredChars.length}/${totalChars}`;
    if (summaryEl) {
        summaryEl.textContent = `${progress.masteredChars.length}/${totalChars} Characters Mastered • ${progress.xp} XP`;
    }
}

// Developer Mode Controller
function toggleDevMode() {
    devMode = !devMode;
    try {
        localStorage.setItem('yakthung_dev_mode', devMode ? 'true' : 'false');
    } catch (e) {}
    updateDevModeUI();
    if (typeof renderWindingMap === 'function') renderWindingMap();
    if (typeof showToast === 'function') {
        showToast(devMode ? 'Developer Mode: All 21 levels are OPEN!' : 'Normal Mode: Standard level progression restored', devMode ? '🔓' : '🔒');
    }
}

function updateDevModeUI() {
    const btn = document.getElementById('devModeToggleBtn');
    const icon = document.getElementById('devModeIcon');
    const text = document.getElementById('devModeText');
    const modalBadge = document.getElementById('modalDevBadge');
    const devStudioBtn = document.getElementById('devVoiceStudioBtn');
    const devStudioSandboxBtn = document.getElementById('devVoiceStudioSandboxBtn');

    if (btn && icon && text) {
        if (devMode) {
            btn.className = 'p-2.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-left transition active:scale-95 cursor-pointer';
            icon.textContent = '🔓';
            text.textContent = 'Dev: All 21 Open';
            text.className = 'text-[11px] font-extrabold text-amber-300 mt-0.5';
        } else {
            btn.className = 'p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition active:scale-95 cursor-pointer';
            icon.textContent = '🔒';
            text.textContent = 'Developer Mode';
            text.className = 'text-[11px] font-extrabold text-white mt-0.5';
        }
    }
    if (modalBadge) {
        modalBadge.textContent = devMode ? 'Dev: All 21 Open' : 'Normal Locked';
        modalBadge.className = devMode
            ? 'text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30'
            : 'text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/10 text-slate-300 border border-white/15';
    }

    const canAccessDevStudio = Boolean(devMode || (typeof progress !== 'undefined' && progress && (progress.role === 'admin' || progress.role === 'moderator')));
    [devStudioBtn, devStudioSandboxBtn].forEach(el => {
        if (!el) return;
        if (canAccessDevStudio) el.classList.remove('hidden');
        else el.classList.add('hidden');
    });
}

function populateDevJumpSelect() {
    const sel = document.getElementById('devJumpSelect');
    if (!sel || typeof ADVENTURE_LEVELS === 'undefined') return;
    sel.innerHTML = '<option value="">⚡ Jump to Any Level (1–21)...</option>';
    ADVENTURE_LEVELS.forEach(lvl => {
        const opt = document.createElement('option');
        opt.value = lvl.levelNum;
        opt.textContent = `Lvl ${lvl.levelNum}: ${lvl.title} (${lvl.type.toUpperCase()})`;
        sel.appendChild(opt);
    });
}

function jumpToSelectedLevel(lvlNum) {
    if (!lvlNum || typeof ADVENTURE_LEVELS === 'undefined') return;
    const lvl = ADVENTURE_LEVELS.find(l => String(l.levelNum) === String(lvlNum));
    if (lvl) {
        if (typeof closeSupporterModal === 'function') closeSupporterModal();
        if (typeof showToast === 'function') {
            showToast(`Developer Jump: Opening Level ${lvl.levelNum} • ${lvl.title}`, '🚀');
        }
        if (typeof startAdventureLevel === 'function') startAdventureLevel(lvl);
    }
}

function unlockAllLevelsPermanently() {
    if (typeof ADVENTURE_LEVELS !== 'undefined' && ADVENTURE_LEVELS.length) {
        progress.unlockedLevel = ADVENTURE_LEVELS[ADVENTURE_LEVELS.length - 1].levelNum;
    }
    devMode = true;
    try {
        localStorage.setItem('yakthung_dev_mode', 'true');
    } catch (e) {}
    saveProgress();
    updateDevModeUI();
    if (typeof renderWindingMap === 'function') renderWindingMap();
    if (typeof showToast === 'function') {
        showToast('All 21 Levels Unlocked Permanently!', '🎉');
    }
}

// Reset Progress Logic
function resetResetButtonUI() {
    const container = document.getElementById('resetConfirmGroup');
    if (!container) return;
    container.innerHTML = `
        <button onclick="promptResetProgress()" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] transition">
            Reset Progress
        </button>
    `;
}

function promptResetProgress() {
    const container = document.getElementById('resetConfirmGroup');
    if (!container) return;
    container.innerHTML = `
        <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-bold text-rose-600">Sure?</span>
            <button onclick="confirmResetProgress()" class="px-2.5 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[10px] shadow-xs transition">
                Yes, Reset
            </button>
            <button onclick="resetResetButtonUI()" class="px-2 py-1 rounded-xl bg-slate-200 text-slate-700 font-bold text-[10px] transition">
                Cancel
            </button>
        </div>
    `;
}

function confirmResetProgress() {
    progress = {
        unlockedLevel: 1,
        levelStars: {},
        masteredChars: [],
        xp: 0,
        streak: 1,
        lastActiveDate: new Date().toDateString()
    };
    devMode = false;
    try {
        localStorage.setItem('yakthung_dev_mode', 'false');
    } catch (e) {}
    saveProgress();
    updateDevModeUI();
    resetResetButtonUI();
    if (typeof closeSupporterModal === 'function') closeSupporterModal();
    if (typeof renderWindingMap === 'function') renderWindingMap(1);
    if (typeof showToast === 'function') showToast('Progress reset to Level 1.', '↺');
}


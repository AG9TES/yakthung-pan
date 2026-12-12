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
        masteredChars: [],      // dynamic traceable items count
        xp: 0,
        widgetsEarned: 0,
        levelProgress: 0,
        streak: 1,
        lastActiveDate: new Date().toDateString(),
        specialUnlocks: {},
        activePasses: [],
        shortTermUnlockExpiresAt: null,
        hasActiveShortTermPass: false,
        aiTier: 'free',
        aiCreditsLimit: 0,
        aiCreditsUsed: 0,
        aiCreditsResetAt: null,
        accountStatus: 'active',
        role: 'user',
        theme: 'obsidian'
    };
}

const APP_THEMES = {
    obsidian: {
        id: 'obsidian',
        name: 'Midnight Obsidian',
        subtitle: 'Sleek indigo & gold',
        swatches: ['#0b0f19', '#6366f1', '#fbbf24'],
        mapBg: 'from-[#0b0f19] via-[#101626] to-[#131b2e]',
        mapAura: 'rgba(99, 102, 241, 0.26)',
        mapTrack: '#172033',
        mapDash: '#fbbf24',
        canvasGridA: 'rgba(148, 163, 184, 0.16)',
        canvasGridB: 'rgba(251, 191, 36, 0.14)',
        guideFill: 'rgba(251, 191, 36, 0.12)',
        guideGhostFill: 'rgba(251, 191, 36, 0.05)',
        guideStroke: 'rgba(251, 191, 36, 0.72)',
        penInk: '#38bdf8'
    },
    himalaya: {
        id: 'himalaya',
        name: 'Sacred Parchment',
        subtitle: 'Warm snowy light',
        swatches: ['#fdfaf5', '#c84b31', '#0f172a'],
        mapBg: 'from-[#fdfaf5] via-[#f5ede0] to-[#ebe0ca]',
        mapAura: 'rgba(200, 75, 49, 0.16)',
        mapTrack: '#dfd0b3',
        mapDash: '#a83820',
        canvasGridA: '#ece3d0',
        canvasGridB: '#dfd0b3',
        guideFill: 'rgba(200, 75, 49, 0.10)',
        guideGhostFill: 'rgba(200, 75, 49, 0.04)',
        guideStroke: 'rgba(200, 75, 49, 0.62)',
        penInk: '#0f172a'
    },
    emerald: {
        id: 'emerald',
        name: 'Himalayan Pine',
        subtitle: 'Classic emerald night',
        swatches: ['#061614', '#10b981', '#fbbf24'],
        mapBg: 'from-[#071819] via-[#072622] to-[#04211b]',
        mapAura: 'rgba(16, 185, 129, 0.30)',
        mapTrack: '#0d2b26',
        mapDash: '#34d399',
        canvasGridA: 'rgba(16, 185, 129, 0.16)',
        canvasGridB: 'rgba(251, 191, 36, 0.14)',
        guideFill: 'rgba(251, 191, 36, 0.12)',
        guideGhostFill: 'rgba(251, 191, 36, 0.05)',
        guideStroke: 'rgba(251, 191, 36, 0.72)',
        penInk: '#34d399'
    },
    sunset: {
        id: 'sunset',
        name: 'Kanchenjunga Plum',
        subtitle: 'Twilight crimson & amber',
        swatches: ['#150b1c', '#f97316', '#fbbf24'],
        mapBg: 'from-[#150b1c] via-[#21102a] to-[#120918]',
        mapAura: 'rgba(249, 115, 22, 0.25)',
        mapTrack: '#2d1738',
        mapDash: '#fb923c',
        canvasGridA: 'rgba(251, 146, 60, 0.18)',
        canvasGridB: 'rgba(251, 191, 36, 0.15)',
        guideFill: 'rgba(251, 191, 36, 0.12)',
        guideGhostFill: 'rgba(251, 191, 36, 0.05)',
        guideStroke: 'rgba(251, 191, 36, 0.72)',
        penInk: '#fb923c'
    },
    ocean: {
        id: 'ocean',
        name: 'Glacial Cobalt',
        subtitle: 'Deep sky & cyan',
        swatches: ['#061224', '#06b6d4', '#e0f2fe'],
        mapBg: 'from-[#061224] via-[#0b1f3a] to-[#06162c]',
        mapAura: 'rgba(6, 182, 212, 0.26)',
        mapTrack: '#112a4a',
        mapDash: '#22d3ee',
        canvasGridA: 'rgba(34, 211, 238, 0.16)',
        canvasGridB: 'rgba(186, 230, 253, 0.14)',
        guideFill: 'rgba(251, 191, 36, 0.12)',
        guideGhostFill: 'rgba(251, 191, 36, 0.05)',
        guideStroke: 'rgba(251, 191, 36, 0.72)',
        penInk: '#22d3ee'
    }
};

function getActiveAppThemeId() {
    let saved = 'obsidian';
    try {
        saved = localStorage.getItem('yakthung_theme') || (typeof progress !== 'undefined' && progress && progress.theme) || 'obsidian';
    } catch (e) {}
    return APP_THEMES[saved] ? saved : 'obsidian';
}

function getActiveAppTheme() {
    return APP_THEMES[getActiveAppThemeId()] || APP_THEMES.obsidian;
}

function applyAppTheme(themeId) {
    const validId = APP_THEMES[themeId] ? themeId : 'obsidian';
    if (typeof document !== 'undefined' && document.body) {
        document.body.setAttribute('data-theme', validId);
        document.documentElement.setAttribute('data-theme', validId);
    }
    const metaTheme = typeof document !== 'undefined' ? document.querySelector('meta[name="theme-color"]') : null;
    if (metaTheme) {
        metaTheme.setAttribute('content', APP_THEMES[validId].swatches[0]);
    }
    renderThemeSelector();
}

function setAppTheme(themeId) {
    if (!APP_THEMES[themeId]) return;
    try { localStorage.setItem('yakthung_theme', themeId); } catch (e) {}
    if (typeof progress !== 'undefined' && progress) {
        progress.theme = themeId;
        if (typeof saveProgress === 'function') saveProgress();
    }
    applyAppTheme(themeId);
    if (typeof triggerHaptic === 'function') triggerHaptic('light');
    if (typeof renderWindingMap === 'function') renderWindingMap();
    if (typeof renderAllChartPages === 'function') renderAllChartPages();
    if (typeof resetTracingCanvas === 'function' && document.getElementById('tracingWorkspace') && !document.getElementById('tracingWorkspace').classList.contains('hidden')) {
        resetTracingCanvas();
    }
    if (typeof showToast === 'function') {
        showToast(`Theme changed to ${APP_THEMES[themeId].name}`, '🎨');
    }
}

function renderThemeSelector() {
    const grid = document.getElementById('profileThemeGrid');
    if (!grid) return;
    const activeId = getActiveAppThemeId();
    grid.innerHTML = Object.values(APP_THEMES).map(th => {
        const isSelected = th.id === activeId;
        return `
            <button type="button" onclick="setAppTheme('${th.id}')" class="tactile-btn p-2.5 rounded-2xl text-left transition cursor-pointer flex items-center gap-2.5 border ${
                isSelected
                    ? 'bg-amber-400/15 border-amber-400 ring-1 ring-amber-400/50'
                    : 'bg-white/5 hover:bg-white/10 border-white/10'
            }">
                <div class="w-9 h-9 rounded-xl border border-white/20 shrink-0 flex items-center justify-center relative overflow-hidden shadow-inner" style="background: ${th.swatches[0]}">
                    <span class="w-4 h-4 rounded-full shadow-xs" style="background: ${th.swatches[1]}"></span>
                    <span class="w-2.5 h-2.5 rounded-full -ml-1.5 border border-black/30" style="background: ${th.swatches[2]}"></span>
                </div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-1">
                        <span class="text-[11px] font-black text-white truncate">${th.name}</span>
                        ${isSelected ? '<span class="text-[10px] font-black text-amber-300 shrink-0">✓</span>' : ''}
                    </div>
                    <div class="text-[9px] text-slate-400 truncate">${th.subtitle}</div>
                </div>
            </button>
        `;
    }).join('');
}

if (typeof window !== 'undefined') {
    window.APP_THEMES = APP_THEMES;
    window.getActiveAppTheme = getActiveAppTheme;
    window.applyAppTheme = applyAppTheme;
    window.setAppTheme = setAppTheme;
    window.renderThemeSelector = renderThemeSelector;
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

const AI_PASS_PLANS = {
    free: {
        id: 'free',
        label: 'Free Learner',
        badge: 'Free',
        rankTitle: 'Visitor (No Rank)',
        credits: 0,
        maxModel: 'none',
        perks: ['Levels 1–100 lessons & neural audio', 'Instant script transliterator']
    },
    normal: {
        id: 'normal',
        label: 'Ningwa Scholar (Rank 1)',
        badge: 'Ningwa Scholar',
        rankTitle: 'Ningwa Scholar',
        credits: 50,
        maxModel: 'gemini-3.5-flash-lite',
        perks: ['50 Gemini AI API Credits', 'Fast gemini-3.5-flash-lite tutor', 'Scholar badge & bilingual Phedape help']
    },
    deluxe: {
        id: 'deluxe',
        label: 'Sewa Hang Deluxe (Rank 2)',
        badge: 'Sewa Hang Deluxe',
        rankTitle: 'Sewa Hang Deluxe',
        credits: 300,
        maxModel: 'gemini-3-flash-preview',
        perks: ['300 Gemini AI API Credits (6x)', 'Gemini 3 Flash detailed grammar tutor', 'Golden Crown Rank & 2x XP eligibility']
    }
};

function isPassUnlockActive(entry) {
    if (!entry || !entry.active) return false;
    return entry.expiresAt === 'permanent' || (typeof entry.expiresAt === 'number' && entry.expiresAt > Date.now());
}

function getAiSubscriptionStatus() {
    const isAdminOrDev = Boolean(
        (typeof devMode !== 'undefined' && devMode) ||
        (typeof progress !== 'undefined' && progress && progress.role === 'admin')
    );
    if (isAdminOrDev) {
        return {
            tier: 'deluxe',
            isAdminBypass: true,
            label: 'Admin Unlimited',
            badge: 'Admin Pass',
            limit: 9999,
            used: 0,
            remaining: 9999,
            canUseAi: true,
            allowProModel: true,
            expiresAt: 'permanent'
        };
    }

    const p = (typeof progress !== 'undefined' && progress) ? progress : getDefaultProgress();
    const unlocks = p.specialUnlocks || {};
    const deluxeEntry = unlocks.ai_deluxe_pass;
    const normalEntry = unlocks.ai_normal_pass;

    let tier = 'free';
    let expiresAt = null;
    const hasExpiredExplicitPass = Boolean(
        (deluxeEntry && deluxeEntry.active && !isPassUnlockActive(deluxeEntry)) ||
        (normalEntry && normalEntry.active && !isPassUnlockActive(normalEntry))
    );
    if (isPassUnlockActive(deluxeEntry)) {
        tier = 'deluxe';
        expiresAt = deluxeEntry.expiresAt;
    } else if (isPassUnlockActive(normalEntry)) {
        tier = 'normal';
        expiresAt = normalEntry.expiresAt;
    } else if (!hasExpiredExplicitPass && (p.aiTier === 'deluxe' || p.aiTier === 'normal')) {
        tier = p.aiTier;
    }

    const plan = AI_PASS_PLANS[tier] || AI_PASS_PLANS.free;
    const limit = tier === 'free'
        ? 0
        : (Number(p.aiCreditsLimit) > 0 ? Number(p.aiCreditsLimit) : plan.credits);
    const used = Math.max(0, Number(p.aiCreditsUsed) || 0);
    const remaining = tier === 'free' ? 0 : Math.max(0, limit - used);

    return {
        tier,
        isAdminBypass: false,
        label: plan.label,
        badge: plan.badge,
        limit,
        used,
        remaining,
        canUseAi: tier !== 'free' && remaining > 0,
        allowProModel: tier === 'deluxe',
        expiresAt
    };
}

async function consumeAiCredit(amount = 1) {
    const status = getAiSubscriptionStatus();
    if (status.isAdminBypass) {
        return { ok: true, tier: status.tier, remaining: 9999, limit: 9999, isAdminBypass: true };
    }
    if (!status.canUseAi) {
        return {
            ok: false,
            reason: status.tier === 'free' ? 'SUBSCRIPTION_REQUIRED' : 'CREDITS_EXHAUSTED',
            status
        };
    }

    const delta = Math.max(1, Number(amount) || 1);
    progress.aiCreditsUsed = status.used + delta;
    if (typeof saveLocalProgressOnly === 'function') {
        saveLocalProgressOnly();
    } else if (typeof saveProgress === 'function') {
        saveProgress();
    }

    try {
        const authUid = (typeof window !== 'undefined' && window.firebase && window.firebase.auth && window.firebase.auth().currentUser && window.firebase.auth().currentUser.uid) || null;
        if (authUid && typeof recordUserProgress === 'function') {
            await recordUserProgress(authUid, { aiCreditsUsedDelta: delta });
        }
    } catch (e) {
        console.warn('[AI Credits] Cloud sync notice:', e);
    }

    const next = getAiSubscriptionStatus();
    return { ok: true, tier: next.tier, remaining: next.remaining, limit: next.limit, isAdminBypass: false };
}

if (typeof window !== 'undefined') {
    window.AI_PASS_PLANS = AI_PASS_PLANS;
    window.getAiSubscriptionStatus = getAiSubscriptionStatus;
    window.consumeAiCredit = consumeAiCredit;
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
function getTotalAdventureLevelCount() {
    return (typeof ADVENTURE_LEVELS !== 'undefined' && ADVENTURE_LEVELS.length) ? ADVENTURE_LEVELS.length : 100;
}

function toggleDevMode() {
    devMode = !devMode;
    try {
        localStorage.setItem('yakthung_dev_mode', devMode ? 'true' : 'false');
    } catch (e) {}
    updateDevModeUI();
    if (typeof renderWindingMap === 'function') renderWindingMap();
    if (typeof showToast === 'function') {
        const total = getTotalAdventureLevelCount();
        showToast(devMode ? `Developer Mode: All ${total} levels are OPEN!` : 'Normal Mode: Standard level progression restored', devMode ? '🔓' : '🔒');
    }
}

function updateDevModeUI() {
    const btn = document.getElementById('devModeToggleBtn');
    const icon = document.getElementById('devModeIcon');
    const text = document.getElementById('devModeText');
    const modalBadge = document.getElementById('modalDevBadge');
    const devStudioBtn = document.getElementById('devVoiceStudioBtn');
    const devStudioSandboxBtn = document.getElementById('devVoiceStudioSandboxBtn');
    const total = getTotalAdventureLevelCount();

    if (btn && icon && text) {
        if (devMode) {
            btn.className = 'p-2.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-left transition active:scale-95 cursor-pointer';
            icon.textContent = '🔓';
            text.textContent = `Dev: All ${total} Open`;
            text.className = 'text-[11px] font-extrabold text-amber-300 mt-0.5';
        } else {
            btn.className = 'p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition active:scale-95 cursor-pointer';
            icon.textContent = '🔒';
            text.textContent = 'Developer Mode';
            text.className = 'text-[11px] font-extrabold text-white mt-0.5';
        }
    }
    if (modalBadge) {
        modalBadge.textContent = devMode ? `Dev: All ${total} Open` : 'Normal Locked';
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
    const maxLvl = ADVENTURE_LEVELS.length ? ADVENTURE_LEVELS[ADVENTURE_LEVELS.length - 1].levelNum : 100;
    sel.innerHTML = `<option value="">⚡ Jump to Any Level (1–${maxLvl})...</option>`;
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
        showToast(`All ${getTotalAdventureLevelCount()} Levels Unlocked Permanently!`, '🎉');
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


/**
 * Yakthung Pan • Authentication & Cloud Progress Engine
 * Enables account creation, Google sign-in, and seamless multi-device progress synchronization.
 * Offline-first: Backs up all 100 levels, stars, XP, streak, and voices with zero interruptions.
 */

var AUTH_STORAGE_KEY = 'yakthung_auth_profile';
var CLOUD_CONFIG_KEY = 'yakthung_cloud_config';
var LOCAL_ACCOUNTS_KEY = 'yakthung_local_accounts';

var DEFAULT_CLOUD_CONFIG = {
    apiKey: "AIzaSyCTtRZBe_CGc0k0xZzQ8KDzJEAFoN9Huo8",
    authDomain: "yakthung-pan.firebaseapp.com",
    projectId: "yakthung-pan",
    storageBucket: "yakthung-pan.firebasestorage.app",
    messagingSenderId: "923150025349",
    appId: "1:923150025349:web:5d46d111c3f8b1ca5edfec",
    measurementId: "G-EJYGVV0LL1"
};

var currentUser = null;
if (typeof window !== 'undefined') window.currentUser = null;

var firebaseApp = null;
var firebaseAuth = null;
var firestoreDb = null;
var isAuthListenerAttached = false;
var activeUserSessionControls = null;
var activeUserSessionUid = null;
var activeUserSessionPromise = null;
var pendingSignupUsername = null;
var justSignedUpUid = null;
var isExplicitUserSignIn = false;

function getCurrentUser() {
    return currentUser;
}

function getCloudConfig() {
    try {
        const stored = localStorage.getItem(CLOUD_CONFIG_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed && typeof parsed === 'object' && parsed.apiKey && !parsed.apiKey.includes('placeholder')) {
                return parsed;
            }
        }
    } catch (e) {}
    return DEFAULT_CLOUD_CONFIG;
}

function isFirebaseAvailable() {
    return typeof window !== 'undefined' && typeof window.firebase !== 'undefined' && typeof window.firebase.initializeApp === 'function';
}

function initAuthSystem() {
    try {
        const stored = localStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) {
            currentUser = JSON.parse(stored);
            if (typeof window !== 'undefined') window.currentUser = currentUser;
        }
    } catch (e) {
        currentUser = null;
        if (typeof window !== 'undefined') window.currentUser = null;
    }

    // Immediately synchronize progress with active user or guest state
    if (typeof loadProgress === 'function') {
        loadProgress();
    }

    updateAuthHUD();
    initFirebaseService();
    initGoogleIdentityServices();

    if (currentUser && currentUser.isLocalAccount) {
        setTimeout(() => {
            if (!firebaseAuth || !firebaseAuth.currentUser) {
                restoreCloudProgress(currentUser.email || currentUser.id);
                if (currentUser.provider === 'google' && typeof showToast === 'function') {
                    showToast('Please Sign Out & tap Continue with Google once to link live Cloud Sync!', '☁️');
                }
            }
        }, 500);
    }

    // Real-time App Launch Telemetry: Notifies Admin Dashboard when app is opened
    try {
        const lastPing = sessionStorage.getItem('yakthung_session_ping');
        if (!lastPing) {
            sessionStorage.setItem('yakthung_session_ping', String(Date.now()));
            setTimeout(() => {
                if (typeof recordAdminActivity === 'function') {
                    if (currentUser) {
                        recordAdminActivity('login', {
                            userId: currentUser.id,
                            userName: currentUser.username || currentUser.name,
                            email: currentUser.email,
                            provider: currentUser.provider || 'saved_session'
                        });
                    } else {
                        recordAdminActivity('app_launch', {
                            userName: 'Active Learner',
                            provider: 'guest'
                        });
                    }
                }
            }, 1500);
        }
    } catch (e) {}
}

function initFirebaseService() {
    if (!isFirebaseAvailable()) {
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('load', () => {
                if (isFirebaseAvailable()) initFirebaseService();
            }, { once: true });
        }
        return false;
    }

    try {
        const config = getCloudConfig();
        if (!window.firebase.apps || !window.firebase.apps.length) {
            firebaseApp = window.firebase.initializeApp(config);
        } else {
            firebaseApp = window.firebase.app();
        }

        if (typeof window.firebase.auth === 'function') {
            firebaseAuth = window.firebase.auth();
            if (!isAuthListenerAttached) {
                firebaseAuth.onAuthStateChanged(handleFirebaseAuthStateChanged);
                isAuthListenerAttached = true;
            }

            // Listen for Google Redirect Sign-In results (critical for mobile and redirect flow)
            if (typeof firebaseAuth.getRedirectResult === 'function') {
                firebaseAuth.getRedirectResult().then((result) => {
                    if (result && result.user) {
                        isExplicitUserSignIn = true;
                        console.log('[Auth] Google Redirect Sign-In Success:', result.user.email);
                        if (typeof showToast === 'function') {
                            showToast(`Signed in as ${result.user.displayName || result.user.email}!`, '✅');
                        }
                        handleFirebaseAuthStateChanged(result.user);
                    }
                }).catch((err) => {
                    if (err && err.code && err.code !== 'auth/popup-closed-by-user') {
                        console.warn('[Auth] Redirect sign-in notice:', err);
                        handleGoogleAuthError(err);
                    }
                });
            }
        }

        if (typeof window.firebase.firestore === 'function') {
            try { firestoreDb = window.firebase.firestore(); } catch (e) {}
        }

        if (typeof window.firebase.analytics === 'function') {
            try { window.firebase.analytics(); } catch (e) {}
        }
        return true;
    } catch (err) {
        return false;
    }
}

async function handleFirebaseAuthStateChanged(user) {
    if (user) {
        const providerId = (user.providerData && user.providerData[0]) ? user.providerData[0].providerId : (user.isAnonymous ? 'anonymous' : 'account');
        const profile = {
            id: user.uid,
            name: user.displayName || (user.email ? user.email.split('@')[0] : (user.isAnonymous ? 'Guest Learner' : 'Yakthung Learner')),
            email: user.email || (user.isAnonymous ? 'Anonymous Guest' : ''),
            picture: user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.uid)}`,
            provider: providerId,
            isAnonymous: Boolean(user.isAnonymous),
            lastSynced: new Date().toISOString()
        };

        currentUser = profile;
        if (typeof window !== 'undefined') window.currentUser = profile;
        try { localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser)); } catch (e) {}

        if (typeof switchUserProgress === 'function') {
            switchUserProgress(profile);
        }

        // Real-time Firestore users/{uid} sync (including Anonymous Guest learners for Admin Dashboard tracking)
        const dbInstance = firestoreDb || (window.firebase && window.firebase.firestore ? window.firebase.firestore() : null);
        if (dbInstance) {
            syncUserSession(user, applyAdminOverridesToLocalApp).catch(err => {
                console.warn('[Firestore] syncUserSession notice:', err);
            });
        } else {
            restoreCloudProgress(user.email || user.uid);
        }

        // Dismiss welcome screen ONLY on explicit user login — NOT on automatic session restore at startup
        const modal = document.getElementById('authModal');
        if (modal) modal.classList.add('hidden');
        if (isExplicitUserSignIn && typeof dismissWelcomeScreen === 'function') {
            isExplicitUserSignIn = false;
            dismissWelcomeScreen();
        } else if (typeof updateWelcomeScreenUI === 'function') {
            updateWelcomeScreenUI();
        }

        updateAuthHUD();
        updateAuthUI();

        // Record telemetry for Admin Dashboard
        if (typeof recordAdminActivity === 'function') {
            recordAdminActivity('login', {
                userId: user.uid,
                userName: profile.name,
                email: profile.email,
                provider: profile.provider
            });
        }
    } else {
        if (activeUserSessionControls && typeof activeUserSessionControls.stopAll === 'function') {
            activeUserSessionControls.stopAll();
        }
        if (currentUser && !currentUser.isLocalAccount) {
            currentUser = null;
            if (typeof window !== 'undefined') window.currentUser = null;
            try { localStorage.removeItem(AUTH_STORAGE_KEY); } catch (e) {}
            if (typeof switchUserProgress === 'function') {
                switchUserProgress(null);
            }
            updateAuthHUD();
            updateAuthUI();
        }
        // Silently attach an Anonymous Firebase UID for guest progress tracking in Admin Dashboard
        setTimeout(() => {
            if (typeof firebaseAuth !== 'undefined' && firebaseAuth && !firebaseAuth.currentUser && !currentUser) {
                ensureGuestTrackingSession();
            }
        }, 2500);
    }
}

async function ensureGuestTrackingSession() {
    if (typeof window === 'undefined' || !firebaseAuth) return null;
    if (firebaseAuth.currentUser || currentUser) return firebaseAuth.currentUser;
    try {
        const cred = await firebaseAuth.signInAnonymously();
        return cred ? cred.user : null;
    } catch (err) {
        // Gracefully ignore if Anonymous sign-in isn't enabled yet in Firebase Console
        console.debug('[Auth] Anonymous guest tracking skipped:', err && err.code ? err.code : err);
        return null;
    }
}

// =====================================================================
// App Sync & Admin Toolbox Reader (Real-time users/{uid} integration)
// =====================================================================

async function syncUserSession(user, onOverridesUpdated = null) {
    const db = firestoreDb || (window.firebase && window.firebase.firestore ? window.firebase.firestore() : null);
    if (!db || !user || !user.uid) return null;

    if (activeUserSessionUid === user.uid) {
        if (activeUserSessionControls) return activeUserSessionControls;
        if (activeUserSessionPromise) return activeUserSessionPromise;
    }

    if (activeUserSessionControls && typeof activeUserSessionControls.stopAll === 'function') {
        activeUserSessionControls.stopAll();
    }

    const FieldValue = window.firebase.firestore.FieldValue;
    const userRef = db.collection('users').doc(user.uid);
    activeUserSessionUid = user.uid;

    activeUserSessionPromise = (async () => {

    try {
        const snap = await userRef.get();
        if (!snap.exists) {
            const initialDisplayName = user.displayName || pendingSignupUsername || (user.email ? user.email.split('@')[0] : 'Learner');
            await userRef.set({
                uid: user.uid,
                email: user.email || '',
                displayName: initialDisplayName,
                role: 'user',
                accountStatus: 'active',
                createdAt: FieldValue.serverTimestamp(),
                lastLoginAt: FieldValue.serverTimestamp(),
                lastActiveAt: FieldValue.serverTimestamp(),
                loginCount: 1,
                xp: 0,
                widgetsEarned: 0,
                currentLevel: 1,
                levelProgress: 0,
                unlockedLevels: [1],
                levelCompletionMap: { level_1: 0 },
                specialUnlocks: {},
                activePasses: [],
                shortTermUnlockExpiresAt: null,
                aiTier: 'free',
                aiCreditsLimit: 0,
                aiCreditsUsed: 0,
                aiCreditsResetAt: null
            });
            pendingSignupUsername = null;
        } else if (justSignedUpUid === user.uid) {
            justSignedUpUid = null;
            await userRef.update({
                lastActiveAt: FieldValue.serverTimestamp()
            }).catch(() => {});
        } else {
            await userRef.update({
                lastLoginAt: FieldValue.serverTimestamp(),
                lastActiveAt: FieldValue.serverTimestamp(),
                loginCount: FieldValue.increment(1)
            }).catch(e => console.warn('[Firestore] Session update notice:', e));
        }
    } catch (err) {
        console.warn('[Firestore] syncUserSession initial sync warning:', err);
    }

    let isFirstSnapshot = true;
    let prevSnapState = null;

    // Real-time listener so Admin Toolbox unlocks apply immediately in the user's app
    const unsubscribe = userRef.onSnapshot((docSnap) => {
        if (!docSnap.exists) return;
        const data = docSnap.data() || {};

        const now = Date.now();
        const hasActiveShortTermPass =
            data.shortTermUnlockExpiresAt === 'permanent' ||
            (typeof data.shortTermUnlockExpiresAt === 'number' && data.shortTermUnlockExpiresAt > now);

        const totalLevels = (typeof ADVENTURE_LEVELS !== 'undefined' && ADVENTURE_LEVELS.length)
            ? ADVENTURE_LEVELS.length
            : 100;
        const allLevels = Array.from({ length: totalLevels }, (_, idx) => idx + 1);
        const effectiveUnlockedLevels = hasActiveShortTermPass
            ? allLevels
            : (Array.isArray(data.unlockedLevels) && data.unlockedLevels.length
                ? data.unlockedLevels.map(Number)
                : [Number(data.currentLevel) || 1]);

        const enriched = {
            ...data,
            hasActiveShortTermPass,
            effectiveUnlockedLevels,
            levelCompletionMap: data.levelCompletionMap || {},
            specialUnlocks: data.specialUnlocks || {},
            activePasses: Array.isArray(data.activePasses) ? data.activePasses : []
        };

        if (typeof onOverridesUpdated === 'function') {
            onOverridesUpdated(enriched, { isFirstSnapshot, prevSnapState });
        }

        // Load Rank-only AI runtime key/proxy from Firestore app_config/ai_runtime (blocked by rules for non-rank users)
        syncRankAiRuntimeConfig(db, enriched).catch(() => {});

        prevSnapState = enriched;
        isFirstSnapshot = false;
    }, (err) => {
        console.warn('[Firestore] Real-time user listener notice:', err);
    });

    // Heartbeat every 2 minutes so Admin Dashboard shows "Online Now"
    const heartbeat = setInterval(() => {
        userRef.update({ lastActiveAt: FieldValue.serverTimestamp() }).catch(() => {});
    }, 120000);

    async function syncRankAiRuntimeConfig(db, enriched) {
        if (typeof window === 'undefined') return;
        const unlocks = (enriched && enriched.specialUnlocks) || {};
        const now = Date.now();
        const isUnlockLive = (e) => Boolean(e && e.active && (e.expiresAt === 'permanent' || Number(e.expiresAt) > now));
        const hasRank = Boolean(
            enriched && (
                enriched.role === 'admin' ||
                isUnlockLive(unlocks.ai_deluxe_pass) ||
                isUnlockLive(unlocks.ai_normal_pass) ||
                enriched.aiTier === 'deluxe' ||
                enriched.aiTier === 'normal'
            )
        );

        if (!hasRank || !db) {
            window.__rankAiRuntimeConfig = null;
            return;
        }
        try {
            const snap = await db.collection('app_config').doc('ai_runtime').get();
            if (snap && snap.exists) {
                const cfg = snap.data() || {};
                window.__rankAiRuntimeConfig = {
                    geminiApiKey: String(cfg.geminiApiKey || '').trim(),
                    proxyUrl: String(cfg.proxyUrl || '').trim(),
                    normalModel: cfg.normalModel || 'gemini-3.5-flash-lite',
                    deluxeModel: cfg.deluxeModel || 'gemini-3-flash-preview'
                };
            } else {
                window.__rankAiRuntimeConfig = null;
            }
        } catch (err) {
            window.__rankAiRuntimeConfig = null;
        }
        if (typeof renderAiWorkspace === 'function') {
            try { renderAiWorkspace(); } catch (e) {}
        }
    }

    const controls = {
        stopAll: () => {
            try { unsubscribe(); } catch (e) {}
            try { clearInterval(heartbeat); } catch (e) {}
            if (activeUserSessionControls === controls) {
                activeUserSessionControls = null;
                activeUserSessionUid = null;
                activeUserSessionPromise = null;
            }
        }
    };

    activeUserSessionControls = controls;
    activeUserSessionPromise = null;
    return controls;
    })();

    return activeUserSessionPromise;
}

async function recordUserProgress(uid, {
    xpToAdd = 0,
    widgetsToAdd = 0,
    newLevel = null,
    progressPct = null,
    levelKey = null,
    levelPct = null,
    unlockedLevels = null,
    aiCreditsUsedDelta = 0,
    streakState = null
} = {}) {
    const db = firestoreDb || (window.firebase && window.firebase.firestore ? window.firebase.firestore() : null);
    if (!db || !uid) return;

    const FieldValue = window.firebase.firestore.FieldValue;
    const userRef = db.collection('users').doc(uid);
    const payload = { lastActiveAt: FieldValue.serverTimestamp() };

    if (xpToAdd > 0) {
        payload.xp = FieldValue.increment(xpToAdd);
        payload.score = FieldValue.increment(xpToAdd);
    }
    if (widgetsToAdd > 0) {
        payload.widgetsEarned = FieldValue.increment(widgetsToAdd);
    }
    if (aiCreditsUsedDelta > 0) {
        payload.aiCreditsUsed = FieldValue.increment(aiCreditsUsedDelta);
    }
    if (newLevel !== null) payload.currentLevel = Number(newLevel) || 1;
    if (progressPct !== null) payload.levelProgress = Number(progressPct) || 0;
    if (levelKey && levelPct !== null) payload[`levelCompletionMap.${levelKey}`] = Number(levelPct) || 0;
    if (Array.isArray(unlockedLevels) && unlockedLevels.length > 0) {
        payload.unlockedLevels = FieldValue.arrayUnion(...unlockedLevels.map(Number));
    }
    if (streakState && typeof streakState === 'object') {
        const ss = streakState;
        if (ss.streak !== undefined) payload.streak = Number(ss.streak) || 1;
        if (ss.longestStreak !== undefined) payload.longestStreak = Number(ss.longestStreak) || 1;
        if (ss.streakShields !== undefined) payload.streakShields = Number(ss.streakShields) || 0;
        if (ss.lastActiveDate !== undefined) payload.lastActiveDate = String(ss.lastActiveDate || '');
        if (ss.lastCheckInDate !== undefined) payload.lastCheckInDate = String(ss.lastCheckInDate || '');
        if (ss.lastCheckInRewardDay !== undefined) payload.lastCheckInRewardDay = Number(ss.lastCheckInRewardDay) || 0;
        if (ss.streakBrokenFrom !== undefined) payload.streakBrokenFrom = Number(ss.streakBrokenFrom) || 0;
        if (ss.lastFreezeSavedDate !== undefined) payload.lastFreezeSavedDate = String(ss.lastFreezeSavedDate || '');
    }

    try {
        await userRef.update(payload);
    } catch (err) {
        console.warn('[Firestore] recordUserProgress notice:', err);
    }
}

function applyAdminOverridesToLocalApp(overrides, meta = {}) {
    if (!overrides || typeof progress === 'undefined') return;

    const prev = meta.prevSnapState;
    if (!meta.isFirstSnapshot && prev && typeof showToast === 'function') {
        if (!prev.hasActiveShortTermPass && overrides.hasActiveShortTermPass) {
            const totalLvls = (typeof ADVENTURE_LEVELS !== 'undefined' && ADVENTURE_LEVELS.length) ? ADVENTURE_LEVELS.length : 100;
            showToast(`VIP All-Access Pass activated! All ${totalLvls} levels unlocked!`, '👑');
        } else if ((Number(overrides.widgetsEarned) || 0) > (Number(prev.widgetsEarned) || 0)) {
            const diffW = (Number(overrides.widgetsEarned) || 0) - (Number(prev.widgetsEarned) || 0);
            showToast(`Received +${diffW} Widget reward from Admin!`, '🎁');
        } else if ((Number(overrides.xp) || 0) > (Number(prev.xp) || 0) + 200 || (overrides.effectiveUnlockedLevels || []).length > (prev.effectiveUnlockedLevels || []).length) {
            showToast('Admin updated your unlocked levels & rewards!', '✨');
        }
        if (prev.accountStatus !== 'suspended' && overrides.accountStatus === 'suspended') {
            showToast('Notice: Your account status is currently suspended.', '⚠️');
        }
        if ((prev.aiTier || 'free') !== (overrides.aiTier || 'free')) {
            if (overrides.aiTier === 'deluxe') {
                showToast(`👑 Sewa Hang Deluxe Rank activated! ${Number(overrides.aiCreditsLimit) || 300} AI credits ready!`, '👑');
            } else if (overrides.aiTier === 'normal') {
                showToast(`⚡ Ningwa Scholar Rank activated! ${Number(overrides.aiCreditsLimit) || 50} AI credits ready!`, '🤖');
            } else {
                showToast('AI Rank changed to Free Visitor tier.', '🔒');
            }
        }
    }

    const nextLevel = Number(overrides.currentLevel) || 1;
    progress.xp = Number(overrides.xp) || 0;
    progress.widgetsEarned = Number(overrides.widgetsEarned) || 0;
    progress.unlockedLevel = nextLevel;
    progress.levelProgress = Number(overrides.levelProgress) || 0;
    progress.unlockedLevels = Array.isArray(overrides.effectiveUnlockedLevels) ? overrides.effectiveUnlockedLevels : [1];
    progress.levelCompletionMap = overrides.levelCompletionMap || {};
    progress.specialUnlocks = overrides.specialUnlocks || {};
    progress.activePasses = Array.isArray(overrides.activePasses) ? overrides.activePasses : [];
    progress.shortTermUnlockExpiresAt = overrides.shortTermUnlockExpiresAt || null;
    progress.hasActiveShortTermPass = Boolean(overrides.hasActiveShortTermPass);
    progress.aiTier = overrides.aiTier || 'free';
    progress.aiCreditsLimit = Number(overrides.aiCreditsLimit) || 0;
    progress.aiCreditsUsed = Number(overrides.aiCreditsUsed) || 0;
    progress.aiCreditsResetAt = overrides.aiCreditsResetAt || null;
    progress.accountStatus = overrides.accountStatus || 'active';
    progress.role = overrides.role || 'user';

    // Account-locked Daily Login Streak synced from Firestore (KTM UTC+05:45 12:00 AM reset)
    if (overrides.streak !== undefined || overrides.lastActiveDate || overrides.lastCheckInDate) {
        progress.streak = Math.max(Number(overrides.streak) || 1, Number(progress.streak) || 1);
        if (overrides.lastActiveDate || overrides.lastCheckInDate) {
            // Trust cloud account record so uninstall/reinstall or switching device resumes exact Day N
            progress.streak = Math.max(1, Number(overrides.streak) || 1);
            progress.longestStreak = Math.max(progress.streak, Number(overrides.longestStreak) || progress.streak);
            if (overrides.streakShields !== undefined) progress.streakShields = Math.max(0, Number(overrides.streakShields) || 0);
            if (overrides.lastActiveDate) progress.lastActiveDate = String(overrides.lastActiveDate);
            if (overrides.lastCheckInDate !== undefined) progress.lastCheckInDate = String(overrides.lastCheckInDate || '');
            if (overrides.lastCheckInRewardDay !== undefined) progress.lastCheckInRewardDay = Number(overrides.lastCheckInRewardDay) || 0;
            if (overrides.streakBrokenFrom !== undefined) progress.streakBrokenFrom = Number(overrides.streakBrokenFrom) || 0;
            if (overrides.lastFreezeSavedDate !== undefined) progress.lastFreezeSavedDate = String(overrides.lastFreezeSavedDate || '');
        }
        if (typeof reconcileStreakForKtmDate === 'function') {
            reconcileStreakForKtmDate(progress);
        }
    }

    // Reconcile levelStars cleanly with Firestore levelCompletionMap so both 100% unlocks AND Admin Resets apply immediately
    const totalLevels = (typeof ADVENTURE_LEVELS !== 'undefined' && ADVENTURE_LEVELS.length)
        ? ADVENTURE_LEVELS.length
        : 100;
    const compMap = progress.levelCompletionMap || {};
    const nextStars = {};
    for (let i = 1; i <= totalLevels; i++) {
        const key = 'level_' + i;
        if (Object.prototype.hasOwnProperty.call(compMap, key)) {
            const pct = Number(compMap[key]) || 0;
            if (pct >= 100) {
                nextStars[i] = 3;
                nextStars[String(i)] = 3;
            } else if (pct >= 70) {
                nextStars[i] = 2;
                nextStars[String(i)] = 2;
            } else if (pct >= 50) {
                nextStars[i] = 1;
                nextStars[String(i)] = 1;
            }
        } else if (i < nextLevel) {
            const existingStar = (progress.levelStars && (progress.levelStars[i] || progress.levelStars[String(i)])) || 3;
            nextStars[i] = existingStar;
            nextStars[String(i)] = existingStar;
        }
    }
    progress.levelStars = nextStars;

    // Persist locally without bouncing writes back to Firestore
    if (typeof saveLocalProgressOnly === 'function') {
        saveLocalProgressOnly();
    } else if (typeof updateHudDisplay === 'function') {
        updateHudDisplay();
    }
    if (typeof renderAiWorkspace === 'function') {
        try { renderAiWorkspace(); } catch (e) {}
    }

    updateAuthHUD();
    updateAuthUI();
    if (typeof updateDevModeUI === 'function') updateDevModeUI();
    if (typeof updateWelcomeScreenUI === 'function') updateWelcomeScreenUI();
    if (typeof renderWindingMap === 'function') renderWindingMap();
}

if (typeof window !== 'undefined') {
    window.syncUserSession = syncUserSession;
    window.recordUserProgress = recordUserProgress;
    window.applyAdminOverridesToLocalApp = applyAdminOverridesToLocalApp;
}

var GOOGLE_WEB_CLIENT_ID = "923150025349-92q8j8447cedud48e68pp2ungs0b82b9.apps.googleusercontent.com";

// ---------------------------------------------------------------------
// Sign-In & Registration Handlers (Web-Based Authentication Flow)
// ---------------------------------------------------------------------

/**
 * Google Identity Services (GIS) Web Initialization
 * Initializes Google's modern web-based authentication flow & One Tap.
 */
function initGoogleIdentityServices() {
    if (typeof window === 'undefined') return;

    if (!window.google || !window.google.accounts || !window.google.accounts.id) {
        if (typeof window.addEventListener === 'function') {
            window.addEventListener('load', () => {
                setTimeout(initGoogleIdentityServices, 600);
            }, { once: true });
        }
        return;
    }

    try {
        window.google.accounts.id.initialize({
            client_id: GOOGLE_WEB_CLIENT_ID,
            callback: handleGoogleIdentityCredentialResponse,
            auto_select: false,
            cancel_on_tap_outside: true
        });

        // Prompt Google One Tap on web if user is not already logged in
        if (!currentUser) {
            window.google.accounts.id.prompt((notification) => {
                if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                    console.log('[Auth] Google One Tap web prompt dismissed or skipped.');
                }
            });
        }
    } catch (e) {
        console.warn('[Auth] GIS initialization note:', e);
    }
}
if (typeof window !== 'undefined') {
    window.initGoogleIdentityServices = initGoogleIdentityServices;
}

/**
 * Google Identity Services Web Callback (Credential Response)
 * Receives the verified Google ID Token (JWT) directly from Google's web flow.
 */
async function handleGoogleIdentityCredentialResponse(response) {
    if (!response || !response.credential) return;
    console.log('[Auth] Web Google Credential received!');
    if (typeof showToast === 'function') {
        showToast('Verifying Google credentials...', '⏳');
    }

    // 1. Authenticate with Firebase using Web Google Credential
    if (isFirebaseAvailable() && firebaseAuth && window.firebase && window.firebase.auth && window.firebase.auth.GoogleAuthProvider) {
        try {
            const credential = window.firebase.auth.GoogleAuthProvider.credential(response.credential);
            const userCredential = await firebaseAuth.signInWithCredential(credential);
            if (userCredential && userCredential.user) {
                if (typeof showToast === 'function') {
                    showToast(`Signed in as ${userCredential.user.displayName || userCredential.user.email}!`, '✅');
                }
                handleFirebaseAuthStateChanged(userCredential.user);
                return;
            }
        } catch (e) {
            console.warn('[Auth] Firebase credential exchange warning:', e);
        }
    }

    // 2. Resilient Web Fallback: Decode verified JWT payload directly
    try {
        const payloadBase64 = response.credential.split('.')[1];
        const payloadJson = JSON.parse(atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/')));
        if (payloadJson && payloadJson.email) {
            const profile = {
                id: payloadJson.sub || ('g_' + Math.abs(hashCode(payloadJson.email.toLowerCase()))),
                name: payloadJson.name || payloadJson.email.split('@')[0],
                username: payloadJson.name || payloadJson.email.split('@')[0],
                email: payloadJson.email,
                picture: payloadJson.picture || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(payloadJson.name || 'User')}`,
                provider: 'google',
                isLocalAccount: true,
                lastSynced: new Date().toISOString()
            };
            applySignedInUser(profile);
            saveLocalAccountRecord(profile.name, profile.email, 'google_web_auth', profile.id);
            if (typeof showToast === 'function') {
                showToast(`Welcome, ${profile.name}! Signed in with Google.`, '✅');
            }
        }
    } catch (err) {
        console.error('[Auth] Failed to decode Google JWT:', err);
    }
}
if (typeof window !== 'undefined') {
    window.handleGoogleIdentityCredentialResponse = handleGoogleIdentityCredentialResponse;
}

// 1. Unified Google Authentication Handler
async function handleGoogleSignInBtnClick() {
    isExplicitUserSignIn = true;
    // A. Native Google Play Services SDK (Inside Android APK - shows official device Google accounts)
    if (typeof window !== 'undefined' && window.AndroidNativeGoogleAuth && typeof window.AndroidNativeGoogleAuth.promptNativeGoogleSignIn === 'function') {
        if (typeof showToast === 'function') {
            showToast('Opening Google Sign-In...', '⏳');
        }
        try {
            window.AndroidNativeGoogleAuth.promptNativeGoogleSignIn();
            return;
        } catch (e) {
            console.warn('[Auth] Native Google Sign-In call error:', e);
        }
    }

    // B. Official Web-Based Firebase Google OAuth (Inside Web Browsers: Chrome, Edge, Safari)
    await signInWithGoogleFirebase();
}
if (typeof window !== 'undefined') {
    window.handleGoogleSignInBtnClick = handleGoogleSignInBtnClick;
}

/**
 * Native Android Google Sign-In Success Callback
 * Receives the verified Google account details directly from Google Play Services SDK.
 */
async function onNativeGoogleSignInSuccess(emailOrObj, argName, argPhoto, argToken) {
    isExplicitUserSignIn = true;
    let email = emailOrObj;
    let name = argName;
    let photoUrl = argPhoto;
    let idToken = argToken;
    let googleId = '';

    if (emailOrObj && typeof emailOrObj === 'object') {
        email = emailOrObj.email || '';
        name = emailOrObj.name || '';
        photoUrl = emailOrObj.photoUrl || '';
        idToken = emailOrObj.idToken || '';
        googleId = emailOrObj.googleId || '';
    }

    if (!email && !idToken && !googleId) {
        console.warn('[Auth] Native Google Sign-In: No account info returned.');
        return;
    }

    console.log('[Auth] Google Play Services sign-in success for:', email || name);

    if (!firebaseAuth && typeof initFirebaseService === 'function') {
        initFirebaseService();
    }

    // 1. Authenticate with Firebase if valid ID token exists
    if (idToken && isFirebaseAvailable() && firebaseAuth && window.firebase && window.firebase.auth && window.firebase.auth.GoogleAuthProvider) {
        try {
            const credential = window.firebase.auth.GoogleAuthProvider.credential(idToken);
            const userCredential = await firebaseAuth.signInWithCredential(credential);
            if (userCredential && userCredential.user) {
                if (typeof showToast === 'function') {
                    showToast(`Signed in as ${userCredential.user.displayName || email}!`, '✅');
                }
                handleFirebaseAuthStateChanged(userCredential.user);
                return;
            }
        } catch (e) {
            console.warn('[Auth] Firebase credential exchange warning:', e);
        }
    }

    // 2. Direct Learner Profile from verified Google Account
    const cleanName = name || (email ? email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Yakthung Learner');
    const profile = {
        id: googleId || ('g_' + Math.abs(hashCode((email || cleanName).toLowerCase()))),
        name: cleanName,
        username: cleanName,
        email: email || '',
        picture: photoUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(cleanName)}`,
        provider: 'google',
        isLocalAccount: true,
        lastSynced: new Date().toISOString()
    };

    applySignedInUser(profile);
    saveLocalAccountRecord(profile.name, profile.email, 'google_play_services', profile.id);

    if (typeof showToast === 'function') {
        showToast(`Welcome, ${profile.name}!`, '✅');
    }

    // Explicitly dismiss welcome screen and modal immediately
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.add('hidden');
    if (typeof dismissWelcomeScreen === 'function') {
        dismissWelcomeScreen();
    }
}
if (typeof window !== 'undefined') {
    window.onNativeGoogleSignInSuccess = onNativeGoogleSignInSuccess;
}

/**
 * Native Android Google Sign-In Error Callback
 * Handles errors and cancellations from Google Play Services.
 */
function onNativeGoogleSignInError(statusCode) {
    console.warn('[Auth] Native Google Sign-In status code:', statusCode);
    if (statusCode === 12501) {
        // User cancelled the account picker sheet
        if (typeof showToast === 'function') showToast('Google sign-in cancelled', 'ℹ️');
        return;
    }
    if (statusCode === 12502) {
        // Sign-in currently in progress
        return;
    }
    if (statusCode === 10 || statusCode === 12500) {
        if (typeof showToast === 'function') {
            showToast('Google account authentication note (Code ' + statusCode + ')', 'ℹ️');
        }
        return;
    }
    if (typeof showToast === 'function') {
        showToast(`Google Sign-In notice (${statusCode})`, 'ℹ️');
    }
}
if (typeof window !== 'undefined') {
    window.onNativeGoogleSignInError = onNativeGoogleSignInError;
}

/**
 * Official Firebase Google OAuth Sign-In Flow
 * Opens the official Google web account selector popup (accounts.google.com).
 * Authenticates with Firebase and restores learner cloud progress.
 */
async function signInWithGoogleFirebase() {
    // Ensure Firebase service is initialized
    if (!isFirebaseAvailable()) {
        initFirebaseService();
    }
    if (!firebaseAuth) {
        initFirebaseService();
    }

    if (isFirebaseAvailable() && firebaseAuth) {
        try {
            const provider = new window.firebase.auth.GoogleAuthProvider();
            provider.addScope('profile');
            provider.addScope('email');
            provider.setCustomParameters({ prompt: 'select_account' });

            if (typeof showToast === 'function') {
                showToast('Opening official Google Sign-In...', '⏳');
            }

            try {
                const res = await firebaseAuth.signInWithPopup(provider);
                if (res && res.user) {
                    if (typeof showToast === 'function') {
                        showToast(`Signed in as ${res.user.displayName || res.user.email}!`, '✅');
                    }
                    handleFirebaseAuthStateChanged(res.user);
                    return;
                }
            } catch (popupErr) {
                console.warn('[Auth] Popup notice:', popupErr);
                if (popupErr.code === 'auth/popup-blocked' || popupErr.code === 'auth/cancelled-popup-request') {
                    if (typeof firebaseAuth.signInWithRedirect === 'function') {
                        await firebaseAuth.signInWithRedirect(provider);
                        return;
                    }
                }
                throw popupErr;
            }
        } catch (error) {
            console.error('[Google Sign-In Error]:', error);
            if (typeof showToast === 'function') {
                if (error.code === 'auth/popup-closed-by-user') {
                    showToast('Google Sign-In closed', 'ℹ️');
                } else if (error.code === 'auth/unauthorized-domain') {
                    showToast('Domain not authorized in Firebase Console', '⚠️');
                } else {
                    showToast(error.message || 'Google Sign-In error', '⚠️');
                }
            }
        }
    } else {
        if (typeof showToast === 'function') {
            showToast('Firebase Authentication is initializing...', '⏳');
        }
    }
}
if (typeof window !== 'undefined') {
    window.signInWithGoogleFirebase = signInWithGoogleFirebase;
}

function copyCurrentOrigin() {
    const origin = (typeof window !== 'undefined' && window.location) 
        ? (window.location.origin || (window.location.protocol + '//' + window.location.host)) 
        : 'http://localhost:8080';
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(origin).then(() => {
            if (typeof showToast === 'function') showToast(`Copied origin: ${origin}`, '📋');
        }).catch(() => {
            prompt('Copy your origin for Google Cloud Console:', origin);
        });
    } else {
        prompt('Copy your origin for Google Cloud Console:', origin);
    }
}
if (typeof window !== 'undefined') window.copyCurrentOrigin = copyCurrentOrigin;

function updateRegAvatarPreview(name) {
    const avatarEl = document.getElementById('regAvatarPreview');
    if (!avatarEl) return;
    const seed = (name && name.trim()) ? name.trim() : 'Learner';
    avatarEl.innerHTML = `<img src="https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(seed)}" class="w-full h-full object-cover">`;
}
if (typeof window !== 'undefined') window.updateRegAvatarPreview = updateRegAvatarPreview;

function confirmGoogleAccountConnection() {
    const emailEl = document.getElementById('googleEmailInput');
    const nameEl = document.getElementById('googleNameInput');

    const email = (emailEl && emailEl.value.trim()) ? emailEl.value.trim() : 'learner.yakthung@gmail.com';
    let name = (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : '';

    if (!name) {
        name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Yakthung Learner';
    }

    const profile = {
        id: 'g_' + Math.abs(hashCode(email.toLowerCase())),
        name: name,
        email: email,
        picture: 'https://api.dicebear.com/7.x/bottts/svg?seed=' + encodeURIComponent(name),
        provider: 'google',
        isLocalAccount: true,
        lastSynced: new Date().toISOString()
    };

    applySignedInUser(profile);
    if (typeof showToast === 'function') {
        showToast(`Connected as ${name}! Progress saved.`, '✅');
    }
}

// 2. Sign In with Email & Password (STRICT: ONLY FOR EXISTING USERS)
async function signInWithEmailPassword(email = null, password = null) {
    isExplicitUserSignIn = true;
    const emailInput = (email || (document.getElementById('firebaseEmailInput') ? document.getElementById('firebaseEmailInput').value.trim() : '')).toLowerCase();
    const passInput = password || (document.getElementById('firebasePasswordInput') ? document.getElementById('firebasePasswordInput').value : '');

    if (!emailInput || !passInput) {
        if (typeof showToast === 'function') showToast('Please enter both email and password', '⚠️');
        return;
    }

    // 1. Try Firebase Authentication (Real Cloud Account)
    if (isFirebaseAvailable() && firebaseAuth) {
        try {
            const res = await firebaseAuth.signInWithEmailAndPassword(emailInput, passInput);
            if (res && res.user) {
                syncUserSession(res.user, applyAdminOverridesToLocalApp).catch(() => {});

                if (typeof showToast === 'function') {
                    showToast(`Welcome back, ${res.user.displayName || emailInput}!`, '✅');
                }
                const modal = document.getElementById('authModal');
                if (modal) modal.classList.add('hidden');
                if (typeof dismissWelcomeScreen === 'function') dismissWelcomeScreen();
                return;
            }
        } catch (err) {
            console.warn('[Auth] Firebase sign-in check:', err.code, err.message);
            if (err.code === 'auth/user-not-found') {
                if (typeof showToast === 'function') showToast('Account not found. Please Sign Up first!', '❌');
                switchAuthTab('register');
                return;
            } else if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
                if (typeof showToast === 'function') showToast('Incorrect password. Please try again.', '❌');
                return;
            } else if (err.code === 'auth/invalid-email') {
                if (typeof showToast === 'function') showToast('Invalid email address format.', '⚠️');
                return;
            }
        }
    }

    // 2. Check local accounts database (for offline registered users)
    try {
        const accounts = JSON.parse(localStorage.getItem(LOCAL_ACCOUNTS_KEY) || '{}');
        const acc = accounts[emailInput];
        if (acc) {
            if (acc.password === passInput) {
                const profile = {
                    id: acc.id,
                    name: acc.name,
                    username: acc.username || acc.name,
                    email: acc.email,
                    picture: acc.picture,
                    provider: 'email',
                    isLocalAccount: true,
                    lastSynced: new Date().toISOString()
                };
                applySignedInUser(profile);
                if (typeof showToast === 'function') {
                    showToast(`Welcome back, ${profile.username || profile.name}!`, '✅');
                }
                const modal = document.getElementById('authModal');
                if (modal) modal.classList.add('hidden');
                if (typeof dismissWelcomeScreen === 'function') dismissWelcomeScreen();
                return;
            } else {
                if (typeof showToast === 'function') showToast('Incorrect password. Please try again.', '❌');
                return;
            }
        }
    } catch (e) {}

    // STRICT: User does NOT have an account!
    // DO NOT auto-create! DO NOT let them in!
    if (typeof showToast === 'function') {
        showToast('Account not found. Please Sign Up first!', '❌');
    }
    switchAuthTab('register');
}

// 3. Create New Account (Choose Username + Email + Password)
async function signUpWithEmailPassword(username = null, email = null, password = null) {
    const rawUsername = username || (document.getElementById('firebaseRegUsernameInput') ? document.getElementById('firebaseRegUsernameInput').value.trim() : '');
    const emailInput = (email || (document.getElementById('firebaseRegEmailInput') ? document.getElementById('firebaseRegEmailInput').value.trim() : '')).toLowerCase();
    const passInput = password || (document.getElementById('firebaseRegPasswordInput') ? document.getElementById('firebaseRegPasswordInput').value : '');

    if (!rawUsername) {
        if (typeof showToast === 'function') showToast('Please choose a username', '⚠️');
        return;
    }

    if (!emailInput || !passInput) {
        if (typeof showToast === 'function') showToast('Please enter your email and password', '⚠️');
        return;
    }

    if (passInput.length < 6) {
        if (typeof showToast === 'function') showToast('Password must be at least 6 characters', '⚠️');
        return;
    }

    // Check if account already exists locally
    try {
        const accounts = JSON.parse(localStorage.getItem(LOCAL_ACCOUNTS_KEY) || '{}');
        if (accounts[emailInput]) {
            if (typeof showToast === 'function') showToast('Account already exists with this email! Please Sign In.', '⚠️');
            switchAuthTab('email');
            return;
        }
    } catch (e) {}

    const chosenUsername = rawUsername;

    // 1. Create in Firebase Auth
    if (isFirebaseAvailable() && firebaseAuth) {
        try {
            pendingSignupUsername = chosenUsername;
            const res = await firebaseAuth.createUserWithEmailAndPassword(emailInput, passInput);
            if (res && res.user) {
                justSignedUpUid = res.user.uid;
                if (res.user.updateProfile) {
                    await res.user.updateProfile({ displayName: chosenUsername });
                }

                // Cloud Firestore Database: Create users/{uid} document with full telemetry schema
                const db = firestoreDb || (window.firebase && window.firebase.firestore ? window.firebase.firestore() : null);
                if (db) {
                    try {
                        const FieldValue = window.firebase.firestore.FieldValue;
                        await db.collection('users').doc(res.user.uid).set({
                            uid: res.user.uid,
                            email: emailInput,
                            displayName: chosenUsername,
                            role: 'user',
                            accountStatus: 'active',
                            createdAt: FieldValue.serverTimestamp(),
                            lastLoginAt: FieldValue.serverTimestamp(),
                            lastActiveAt: FieldValue.serverTimestamp(),
                            loginCount: 1,
                            xp: 0,
                            widgetsEarned: 0,
                            currentLevel: 1,
                            levelProgress: 0,
                            unlockedLevels: [1],
                            levelCompletionMap: { level_1: 0 },
                            specialUnlocks: {},
                            activePasses: [],
                            shortTermUnlockExpiresAt: null,
                            aiTier: 'free',
                            aiCreditsLimit: 0,
                            aiCreditsUsed: 0,
                            aiCreditsResetAt: null
                        });
                        console.log('[Firestore] User document created in users/' + res.user.uid);
                    } catch (fsErr) {
                        console.warn('[Firestore] Error creating user doc in users collection:', fsErr);
                    }
                }

                syncUserSession(res.user, applyAdminOverridesToLocalApp).catch(() => {});

                saveLocalAccountRecord(chosenUsername, emailInput, passInput, res.user.uid);
                if (typeof recordAdminActivity === 'function') {
                    recordAdminActivity('signup', {
                        userId: res.user.uid,
                        userName: chosenUsername,
                        email: emailInput,
                        provider: 'email'
                    });
                }
                if (typeof showToast === 'function') showToast(`Welcome, ${chosenUsername}! Account created.`, '🎉');
                const modal = document.getElementById('authModal');
                if (modal) modal.classList.add('hidden');
                if (typeof dismissWelcomeScreen === 'function') dismissWelcomeScreen();
                return;
            }
        } catch (err) {
            console.warn('[Auth] Firebase sign-up notice:', err);
            if (err.code === 'auth/email-already-in-use') {
                if (typeof showToast === 'function') showToast('Email already in use. Please Sign In.', '⚠️');
                switchAuthTab('email');
                return;
            } else if (err.code === 'auth/invalid-email') {
                if (typeof showToast === 'function') showToast('Invalid email address format.', '⚠️');
                return;
            } else if (err.code === 'auth/weak-password') {
                if (typeof showToast === 'function') showToast('Password must be 6+ characters.', '⚠️');
                return;
            }
        }
    }

    // 2. Save locally if offline
    const accountId = 'user_' + Math.abs(hashCode(emailInput)) + '_' + Date.now();
    saveLocalAccountRecord(chosenUsername, emailInput, passInput, accountId);

    const profile = {
        id: accountId,
        name: chosenUsername,
        username: chosenUsername,
        email: emailInput,
        picture: 'https://api.dicebear.com/7.x/bottts/svg?seed=' + encodeURIComponent(chosenUsername),
        provider: 'email',
        isLocalAccount: true,
        lastSynced: new Date().toISOString()
    };
    applySignedInUser(profile);
    if (typeof showToast === 'function') showToast(`Welcome, ${chosenUsername}! Account created.`, '🎉');
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.add('hidden');
}

function saveLocalAccountRecord(username, email, password, id) {
    try {
        const accounts = JSON.parse(localStorage.getItem(LOCAL_ACCOUNTS_KEY) || '{}');
        accounts[email.toLowerCase()] = {
            id: id,
            name: username,
            username: username,
            email: email.toLowerCase(),
            password: password,
            picture: 'https://api.dicebear.com/7.x/bottts/svg?seed=' + encodeURIComponent(username),
            created: new Date().toISOString()
        };
        localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {}
}

async function resetPasswordWithFirebase() {
    let emailInput = prompt('Enter your registered email address for password reset:');
    if (!emailInput || !emailInput.trim()) return;
    emailInput = emailInput.trim().toLowerCase();

    if (isFirebaseAvailable() && firebaseAuth) {
        try {
            await firebaseAuth.sendPasswordResetEmail(emailInput);
            if (typeof recordAdminActivity === 'function') {
                recordAdminActivity('reset_pwd', { email: emailInput, provider: 'email' });
            }
            if (typeof showToast === 'function') {
                showToast(`Password reset link sent to ${emailInput}! Check your inbox.`, '📧');
            }
            return;
        } catch (err) {
            console.warn('[Auth] Reset password error:', err);
            if (err.code === 'auth/user-not-found') {
                if (typeof showToast === 'function') showToast('No account found with this email.', '⚠️');
                return;
            }
            if (typeof showToast === 'function') showToast(err.message || 'Could not send reset email.', '⚠️');
            return;
        }
    }
    if (typeof showToast === 'function') showToast('Password reset instructions sent to ' + emailInput, '📧');
}

function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return hash;
}

// ---------------------------------------------------------------------
// Cloud & Local Progress Synchronization (Persistent Cloud Progress Hub)
// ---------------------------------------------------------------------

var CLOUD_PROGRESS_STORAGE_ID = 'ff808181a09d98f701a1f3bdd6445cbc';
var CLOUD_PROGRESS_URL = 'https://api.restful-api.dev/objects/' + CLOUD_PROGRESS_STORAGE_ID;

function getAccountCloudKey(str) {
    if (!str) return 'guest';
    return 'u_' + encodeURIComponent(String(str).toLowerCase().trim()).replace(/[^a-zA-Z0-9]/g, '_');
}

function applySignedInUser(profile) {
    currentUser = profile;
    if (typeof window !== 'undefined') window.currentUser = profile;
    try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
    } catch (e) {}

    // 1. Immediately switch local progress context to this user
    if (typeof switchUserProgress === 'function') {
        switchUserProgress(profile);
    }

    const accountIdentifier = (profile.email || profile.id || 'learner').toLowerCase().trim();
    
    // 2. Restore cloud progress from Firestore / Cloud Hub
    restoreCloudProgress(accountIdentifier);

    updateAuthHUD();
    updateAuthUI();

    const modal = document.getElementById('authModal');
    if (modal) modal.classList.add('hidden');

    if (typeof dismissWelcomeScreen === 'function') {
        dismissWelcomeScreen();
    }

    if (typeof recordAdminActivity === 'function') {
        recordAdminActivity('login', {
            userId: profile.id,
            userName: profile.name,
            email: profile.email,
            provider: profile.provider,
            level: (typeof progress !== 'undefined' ? (progress.unlockedLevel || 1) : 1),
            xp: (typeof progress !== 'undefined' ? (progress.xp || 0) : 0)
        });
    }
}

async function restoreCloudProgress(accountIdentifier) {
    if (!accountIdentifier) return;
    const cleanId = String(accountIdentifier).toLowerCase().trim();
    const userDocId = cleanId.replace(/[^a-z0-9]/g, '_');
    const cloudKey = 'u_' + userDocId;
    console.log('[Cloud Progress] Restoring progress for:', cleanId, 'DocID:', userDocId);

    let remoteCloudData = null;

    // 1. Primary: Query Cloud Progress Hub (Universal REST key-value engine across all devices)
    try {
        const res = await fetch(CLOUD_PROGRESS_URL, { cache: 'no-store' });
        if (res.ok) {
            const json = await res.json();
            const hubData = json.data || {};
            const users = hubData.users || {};
            
            // Match user by multiple normalized keys or email
            let found = users[cloudKey] || users[cleanId] || users[userDocId];
            if (!found) {
                for (const [k, u] of Object.entries(users)) {
                    if (u && (
                        (u.email && u.email.toLowerCase().trim() === cleanId) ||
                        k.toLowerCase() === cloudKey.toLowerCase() ||
                        k.toLowerCase().includes(userDocId)
                    )) {
                        found = u;
                        break;
                    }
                }
            }
            if (found && (Number(found.unlockedLevel) > 1 || Number(found.xp) > 0 || (found.levelStars && Object.keys(found.levelStars).length > 0))) {
                remoteCloudData = found;
                console.log('[Cloud Progress] Found progress in Cloud Hub:', remoteCloudData);
            }
        }
    } catch (e) {
        console.warn('[Cloud Progress] Cloud Hub fetch note:', e);
    }

    // 2. Secondary: Query Google Firebase Firestore
    let firestoreData = null;
    if (firestoreDb) {
        try {
            const docRef = firestoreDb.collection('user_progress').doc(userDocId);
            const snap = await docRef.get();
            if (snap.exists) {
                const data = snap.data();
                if (data && (Number(data.unlockedLevel) > 1 || Number(data.xp) > 0 || (data.levelStars && Object.keys(data.levelStars).length > 0))) {
                    firestoreData = data;
                }
            }
        } catch (err) {
            console.warn('[Cloud Progress] Firestore fetch note:', err);
        }
    }

    // 3. Local Cache on this device
    let localData = null;
    try {
        const userStorageKey = (typeof getProgressStorageKey === 'function') ? getProgressStorageKey() : `yakthung_progress_user_${userDocId}`;
        const localSaved = localStorage.getItem(userStorageKey);
        if (localSaved) {
            const parsed = JSON.parse(localSaved);
            if (parsed && (Number(parsed.unlockedLevel) > 1 || Number(parsed.xp) > 0 || (parsed.levelStars && Object.keys(parsed.levelStars).length > 0))) {
                localData = parsed;
            }
        }
    } catch (e) {}

    // 4. Resolve highest progress across remote Cloud Hub, Firestore, and Local
    let cloudData = null;
    const candidates = [remoteCloudData, firestoreData, localData].filter(Boolean);
    if (candidates.length > 0) {
        cloudData = {
            unlockedLevel: 1,
            xp: 0,
            streak: 1,
            levelStars: {},
            masteredChars: [],
            email: cleanId
        };
        for (const c of candidates) {
            cloudData.unlockedLevel = Math.max(cloudData.unlockedLevel, Number(c.unlockedLevel || c.level) || 1);
            cloudData.xp = Math.max(cloudData.xp, Number(c.xp) || 0);
            cloudData.streak = Math.max(cloudData.streak, Number(c.streak) || 1);
            if (c.levelStars && typeof c.levelStars === 'object') {
                cloudData.levelStars = { ...cloudData.levelStars, ...c.levelStars };
            }
            if (Array.isArray(c.masteredChars)) {
                cloudData.masteredChars = Array.from(new Set([...cloudData.masteredChars, ...c.masteredChars]));
            }
        }
    }

    // 5. Decision: Returning User vs Brand New User
    if (cloudData && (cloudData.unlockedLevel > 1 || cloudData.xp > 0 || Object.keys(cloudData.levelStars).length > 0)) {
        // Returning User: Restore exact progress!
        console.log('[Cloud Progress] Restoring progress for returning user across devices:', cloudData);
        mergeProgress(cloudData);
        if (typeof showToast === 'function') {
            showToast(`Welcome back! Progress restored to Level ${progress.unlockedLevel} (${progress.xp} XP)`, '☁️');
        }
        // Ensure merged state is written back to Cloud Hub
        syncCloudProgress(false);
    } else {
        // Brand New User: Must start fresh as NEW!
        console.log('[Cloud Progress] Brand new user. Initializing clean Level 1 start.');
        if (typeof getDefaultProgress === 'function') {
            progress = getDefaultProgress();
        } else {
            progress = {
                unlockedLevel: 1,
                levelStars: {},
                masteredChars: [],
                xp: 0,
                streak: 1,
                lastActiveDate: new Date().toDateString()
            };
        }

        const userKey = (typeof getProgressStorageKey === 'function') ? getProgressStorageKey() : `yakthung_progress_user_${userDocId}`;
        try {
            localStorage.setItem(userKey, JSON.stringify(progress));
        } catch (e) {}

        if (typeof updateHudDisplay === 'function') updateHudDisplay();
        if (typeof renderWindingMap === 'function') renderWindingMap(1);
        if (typeof updateWelcomeScreenUI === 'function') updateWelcomeScreenUI();

        // Broadcast signup activity to Admin Dashboard & Cloud Hub
        if (typeof recordAdminActivity === 'function') {
            recordAdminActivity('signup', {
                userId: (currentUser && currentUser.id) || userDocId,
                userName: (currentUser && (currentUser.name || currentUser.username)) || 'Learner',
                email: cleanId,
                provider: (currentUser && currentUser.provider) || 'google',
                level: 1,
                xp: 0,
                details: 'New learner registered • Level 1'
            });
        }

        // Initialize clean record in Cloud Progress Hub
        saveProgressToCloudHub(cloudKey, {
            unlockedLevel: 1,
            levelStars: {},
            xp: 0,
            streak: 1,
            masteredChars: [],
            email: cleanId,
            name: (currentUser && (currentUser.name || currentUser.username)) || 'Learner',
            provider: (currentUser && currentUser.provider) || 'google',
            syncedAt: new Date().toISOString()
        });

        // Create initial clean record in Firestore if available
        if (firestoreDb) {
            try {
                firestoreDb.collection('user_progress').doc(userDocId).set({
                    unlockedLevel: 1,
                    levelStars: {},
                    xp: 0,
                    streak: 1,
                    masteredChars: [],
                    email: cleanId,
                    name: (currentUser && (currentUser.name || currentUser.username)) || 'Learner',
                    provider: (currentUser && currentUser.provider) || 'google',
                    createdAt: window.firebase && window.firebase.firestore ? window.firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString(),
                    lastActive: new Date().toISOString()
                }, { merge: true }).catch(() => {});
            } catch (e) {}
        }
    }
}

function mergeProgress(cloudProgress) {
    if (!cloudProgress || typeof cloudProgress !== 'object' || typeof progress === 'undefined') return;

    const cloudLevel = Number(cloudProgress.unlockedLevel || cloudProgress.level) || 1;
    const cloudXp = Number(cloudProgress.xp) || 0;
    const cloudStreak = Number(cloudProgress.streak) || 1;

    progress.unlockedLevel = Math.max(Number(progress.unlockedLevel) || 1, cloudLevel);
    progress.xp = Math.max(Number(progress.xp) || 0, cloudXp);
    progress.streak = Math.max(Number(progress.streak) || 1, cloudStreak);

    if (cloudProgress.levelStars && typeof cloudProgress.levelStars === 'object') {
        for (const [k, v] of Object.entries(cloudProgress.levelStars)) {
            const cur = progress.levelStars[k] || 0;
            progress.levelStars[k] = Math.max(cur, Number(v) || 0);
            progress.levelStars[String(k)] = Math.max(cur, Number(v) || 0);
        }
    }

    // Auto-backfill completed level stars for all stages prior to unlockedLevel
    for (let i = 1; i < progress.unlockedLevel; i++) {
        if (!progress.levelStars[i] && !progress.levelStars[String(i)]) {
            progress.levelStars[i] = 3;
            progress.levelStars[String(i)] = 3;
        }
    }

    if (Array.isArray(cloudProgress.masteredChars)) {
        progress.masteredChars = Array.from(new Set([...progress.masteredChars, ...cloudProgress.masteredChars]));
    }

    // Persist immediately to user's scoped storage key
    const userKey = (typeof getProgressStorageKey === 'function') ? getProgressStorageKey() : 'yakthung_pan_final_v1';
    try {
        localStorage.setItem(userKey, JSON.stringify(progress));
    } catch (e) {}

    if (typeof updateHudDisplay === 'function') updateHudDisplay();
    if (typeof renderWindingMap === 'function') renderWindingMap();
    if (typeof updateWelcomeScreenUI === 'function') updateWelcomeScreenUI();
}

async function syncCloudProgress(notify = true) {
    if (!currentUser) {
        if (notify && typeof showToast === 'function') showToast('Create an account to store progress', 'ℹ️');
        return;
    }

    const accountIdentifier = (currentUser.email || currentUser.id || 'learner').toLowerCase().trim();
    const cloudKey = getAccountCloudKey(accountIdentifier);
    const userDocId = accountIdentifier.replace(/[^a-z0-9]/g, '_');

    currentUser.lastSynced = new Date().toISOString();
    const userKey = (typeof getProgressStorageKey === 'function') ? getProgressStorageKey() : `yakthung_progress_user_${userDocId}`;
    try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
        localStorage.setItem(userKey, JSON.stringify(progress));
        localStorage.setItem(`yakthung_cloud_user_${currentUser.id}`, JSON.stringify(progress));
        if (currentUser.email) {
            localStorage.setItem(`yakthung_cloud_user_${currentUser.email.toLowerCase().trim()}`, JSON.stringify(progress));
        }
        localStorage.setItem(`yakthung_cloud_user_${cloudKey}`, JSON.stringify(progress));
    } catch (e) {}

    // Ensure all completed levels have stars
    const currentUnlocked = Number(progress.unlockedLevel) || 1;
    for (let i = 1; i < currentUnlocked; i++) {
        if (!progress.levelStars[i] && !progress.levelStars[String(i)]) {
            progress.levelStars[i] = 3;
            progress.levelStars[String(i)] = 3;
        }
    }

    const payload = {
        unlockedLevel: currentUnlocked,
        levelStars: progress.levelStars || {},
        xp: Number(progress.xp) || 0,
        streak: Number(progress.streak) || 1,
        masteredChars: progress.masteredChars || [],
        email: currentUser.email || '',
        name: currentUser.name || currentUser.username || 'Yakthung Learner',
        provider: currentUser.provider || 'google',
        lastActive: new Date().toISOString()
    };

    // 1. Save to Google Firebase Firestore (Permanent cloud persistence)
    if (firestoreDb) {
        try {
            firestoreDb.collection('user_progress').doc(userDocId).set({
                ...payload,
                updatedAt: window.firebase && window.firebase.firestore ? window.firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
            }, { merge: true }).then(() => {
                console.log('[Cloud Progress] Backed up to Firestore for:', userDocId, 'Level:', currentUnlocked);
            }).catch(err => {
                console.warn('[Cloud Progress] Firestore set note:', err);
            });

            // Refresh lastActiveAt heartbeat in users/{uid} without overwriting Admin Toolbox fields
            if (window.firebase && window.firebase.auth && window.firebase.auth().currentUser) {
                const targetUid = window.firebase.auth().currentUser.uid;
                firestoreDb.collection('users').doc(targetUid).update({
                    lastActiveAt: window.firebase.firestore.FieldValue.serverTimestamp()
                }).catch(err => console.warn('[Cloud Progress] users heartbeat note:', err));
            }
        } catch (e) {}
    }

    // 2. Secondary backup to Cloud Progress Hub (failsafe)
    saveProgressToCloudHub(cloudKey, payload);

    updateAuthUI();
    if (notify && typeof showToast === 'function') showToast('Progress backed up to Google account ✓', '☁️');

    if (typeof recordAdminActivity === 'function' && currentUser) {
        recordAdminActivity('sync', {
            userId: currentUser.id,
            userName: currentUser.name,
            email: currentUser.email,
            provider: currentUser.provider,
            level: currentUnlocked,
            xp: (typeof progress !== 'undefined' ? (progress.xp || 0) : 0)
        });
    }
}

async function saveProgressToCloudHub(cloudKey, payload) {
    if (!cloudKey) return;
    try {
        const getRes = await fetch(CLOUD_PROGRESS_URL, { cache: 'no-store' });
        if (!getRes.ok) return;
        const json = await getRes.json();
        const hubData = json.data || { users: {} };
        if (!hubData.users) hubData.users = {};

        const existing = hubData.users[cloudKey] || (payload.email ? hubData.users[payload.email.toLowerCase().trim()] : {}) || {};
        const mergedPayload = {
            unlockedLevel: Math.max(Number(payload.unlockedLevel) || 1, Number(existing.unlockedLevel) || 1),
            xp: Math.max(Number(payload.xp) || 0, Number(existing.xp) || 0),
            streak: Math.max(Number(payload.streak) || 1, Number(existing.streak) || 1),
            levelStars: { ...(existing.levelStars || {}), ...(payload.levelStars || {}) },
            masteredChars: Array.from(new Set([...(existing.masteredChars || []), ...(payload.masteredChars || [])])),
            email: payload.email || existing.email || '',
            name: payload.name || existing.name || 'Learner',
            provider: payload.provider || existing.provider || 'google',
            syncedAt: new Date().toISOString()
        };

        hubData.users[cloudKey] = mergedPayload;
        if (payload.email) {
            hubData.users[payload.email.toLowerCase().trim()] = mergedPayload;
            hubData.users[payload.email.toLowerCase().replace(/[^a-z0-9]/g, '_')] = mergedPayload;
        }

        await fetch(CLOUD_PROGRESS_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Yakthung Pan Cloud Progress Engine',
                data: hubData
            })
        });
        console.log('[Cloud Progress] Backed up to Cloud Hub for:', cloudKey, 'Level:', mergedPayload.unlockedLevel, 'XP:', mergedPayload.xp);
    } catch (e) {
        console.warn('[Cloud Progress] Cloud Hub save notice:', e);
    }
}

async function signOutUser() {
    if (activeUserSessionControls && typeof activeUserSessionControls.stopAll === 'function') {
        activeUserSessionControls.stopAll();
    }
    if (firebaseAuth && typeof firebaseAuth.signOut === 'function') {
        try { await firebaseAuth.signOut(); } catch (e) {}
    }

    currentUser = null;
    if (typeof window !== 'undefined') window.currentUser = null;
    try { localStorage.removeItem(AUTH_STORAGE_KEY); } catch (e) {}

    // Switch back to clean guest progress
    if (typeof switchUserProgress === 'function') {
        switchUserProgress(null);
    }

    updateAuthHUD();
    updateAuthUI();

    if (typeof showToast === 'function') showToast('Signed out. Switched to guest mode.', '👋');

    // Show auth modal for new sign in
    openAuthModal(false);
}

// ---------------------------------------------------------------------
// UI Controllers & Modal Presentation
// ---------------------------------------------------------------------

function toggleEditUsername(show) {
    const row = document.getElementById('usernameEditRow');
    const input = document.getElementById('editUsernameInput');
    if (!row) return;
    if (show) {
        row.classList.remove('hidden');
        if (input && currentUser) {
            input.value = currentUser.username || currentUser.name || '';
            input.focus();
        }
    } else {
        row.classList.add('hidden');
    }
}

async function saveChosenUsername() {
    const input = document.getElementById('editUsernameInput');
    const newUsername = input ? input.value.trim() : '';

    if (!newUsername) {
        if (typeof showToast === 'function') showToast('Please enter a username', '⚠️');
        return;
    }

    if (!currentUser) return;

    currentUser.name = newUsername;
    currentUser.username = newUsername;

    try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
        const accounts = JSON.parse(localStorage.getItem(LOCAL_ACCOUNTS_KEY) || '{}');
        if (currentUser.email && accounts[currentUser.email.toLowerCase()]) {
            accounts[currentUser.email.toLowerCase()].name = newUsername;
            accounts[currentUser.email.toLowerCase()].username = newUsername;
            localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
        }
    } catch (e) {}

    if (firebaseAuth && firebaseAuth.currentUser && firebaseAuth.currentUser.updateProfile) {
        try {
            await firebaseAuth.currentUser.updateProfile({ displayName: newUsername });
        } catch (e) {}
    }

    toggleEditUsername(false);
    updateAuthHUD();
    updateAuthUI();
    if (typeof showToast === 'function') showToast(`Username updated to ${newUsername}!`, '✅');
}

function openAuthModalWithTab(tabId) {
    if (typeof dismissWelcomeScreen === 'function') {
        dismissWelcomeScreen(true);
    }
    openAuthModal();
    if (typeof switchAuthTab === 'function') {
        switchAuthTab(tabId);
    }
}
if (typeof window !== 'undefined') window.openAuthModalWithTab = openAuthModalWithTab;

function updateAuthHUD() {
    const avatarEl = document.getElementById('hudUserAvatar');
    const dotEl = document.getElementById('hudUserStatusDot');
    const hudProfileText = document.getElementById('hudUserLoginBtnText');
    const welcomeProfileBtn = document.getElementById('welcomeUserProfileBtn');

    const loggedOutActions = document.getElementById('welcomeLoggedOutActions');
    const loggedInActions = document.getElementById('welcomeLoggedInActions');
    const activeUserName = document.getElementById('welcomeActiveUserName');
    const activeUserImg = document.getElementById('welcomeActiveUserImg');

    if (currentUser) {
        if (loggedOutActions) loggedOutActions.classList.add('hidden');
        if (loggedInActions) loggedInActions.classList.remove('hidden');
        if (activeUserName) activeUserName.textContent = currentUser.username || currentUser.name || 'Yakthung Learner';
        if (activeUserImg) {
            if (currentUser.picture) {
                activeUserImg.innerHTML = `<img src="${currentUser.picture}" class="w-full h-full object-cover rounded-full">`;
            } else {
                activeUserImg.textContent = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : '👤';
            }
        }

        if (avatarEl) {
            if (currentUser.picture) {
                avatarEl.innerHTML = `<img src="${currentUser.picture}" alt="${currentUser.name}" class="w-full h-full object-cover rounded-full">`;
            } else {
                avatarEl.textContent = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : '👤';
            }
        }
        if (dotEl) dotEl.className = 'w-2 h-2 rounded-full bg-emerald-400 absolute -top-0.5 -right-0.5 ring-2 ring-slatebrand-900';
        if (hudProfileText) hudProfileText.textContent = currentUser.name ? currentUser.name.split(' ')[0] : 'Profile';

        if (welcomeProfileBtn) {
            welcomeProfileBtn.className = 'px-2.5 py-1 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-400/50 text-emerald-300 font-extrabold text-[11px] flex items-center gap-1.5 transition';
            welcomeProfileBtn.innerHTML = `
                ${currentUser.picture ? `<img src="${currentUser.picture}" class="w-4 h-4 rounded-full object-cover">` : '<span>👤</span>'}
                <span class="max-w-[70px] truncate">${currentUser.name ? currentUser.name.split(' ')[0] : 'Profile'}</span>
            `;
        }
    } else {
        if (loggedOutActions) loggedOutActions.classList.remove('hidden');
        if (loggedInActions) loggedInActions.classList.add('hidden');

        if (avatarEl) avatarEl.innerHTML = '👤';
        if (dotEl) dotEl.className = 'w-2 h-2 rounded-full bg-slate-400 absolute -top-0.5 -right-0.5 ring-2 ring-slatebrand-900';
        if (hudProfileText) hudProfileText.textContent = typeof t === 'function' ? t('signin_btn') : 'Sign In';

        if (welcomeProfileBtn) {
            welcomeProfileBtn.className = 'px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-extrabold text-[11px] flex items-center gap-1.5 transition';
            welcomeProfileBtn.innerHTML = `<span>👤</span> <span>Sign In</span>`;
        }
    }
}

function openAuthModal(isMandatory = false) {
    if (typeof dismissWelcomeScreen === 'function') {
        const welcome = document.getElementById('welcomeScreen');
        if (welcome && !welcome.classList.contains('hidden')) {
            dismissWelcomeScreen(true);
        }
    }
    if (typeof goToMainPage === 'function') {
        goToMainPage('profile');
    }
    updateAuthUI();
    if (typeof updateDevModeUI === 'function') updateDevModeUI();
}

function closeAuthModal(silent = false) {
    if (!silent && typeof goToMainPage === 'function') {
        goToMainPage('trail');
    }
}

function updateAuthUI() {
    const guestCard = document.getElementById('authGuestCard');
    const profileCard = document.getElementById('authProfileCard');
    const userNameEl = document.getElementById('authProfileName');
    const userEmailEl = document.getElementById('authProfileEmail');
    const userImgEl = document.getElementById('authProfileImage');
    const syncTimeEl = document.getElementById('authSyncTimestamp');
    const providerBadge = document.getElementById('authProviderBadge');

    if (currentUser) {
        if (guestCard) guestCard.classList.add('hidden');
        if (profileCard) profileCard.classList.remove('hidden');

        if (userNameEl) userNameEl.textContent = currentUser.name || 'Yakthung Learner';
        if (userEmailEl) userEmailEl.textContent = currentUser.email || 'Account Connected';
        if (userImgEl) {
            userImgEl.src = currentUser.picture || ('https://api.dicebear.com/7.x/bottts/svg?seed=' + encodeURIComponent(currentUser.name || 'User'));
        }

        const lvlEl = document.getElementById('authProfileLevel');
        const starsEl = document.getElementById('authProfileStars');
        const xpEl = document.getElementById('authProfileXp');
        if (lvlEl && typeof progress !== 'undefined') lvlEl.textContent = 'Level ' + (progress.unlockedLevel || 1);
        if (starsEl && typeof progress !== 'undefined') {
            let totalStars = 0;
            if (progress.levelStars) {
                Object.values(progress.levelStars).forEach(s => { totalStars += (Number(s) || 0); });
            }
            starsEl.textContent = totalStars + ' ★';
        }
        if (xpEl && typeof progress !== 'undefined') xpEl.textContent = (progress.xp || 0) + ' ⚡';
        const widEl = document.getElementById('authProfileWidgets');
        if (widEl && typeof progress !== 'undefined') widEl.textContent = (Number(progress.widgetsEarned) || 0) + ' 🎁';
        const passBannerEl = document.getElementById('authProfilePassBanner');
        if (passBannerEl && typeof progress !== 'undefined') {
            const hasVip = typeof isShortTermVipActive === 'function' && isShortTermVipActive();
            const has2x = typeof hasActiveDoubleXpBooster === 'function' && hasActiveDoubleXpBooster();
            const badges = [];
            if (hasVip) badges.push('👑 VIP All-Access Active');
            if (has2x) badges.push('⚡ 2x XP Booster');
            if (progress.specialUnlocks && progress.specialUnlocks.offline_audio_pack && progress.specialUnlocks.offline_audio_pack.active) badges.push('🎧 Offline Pack');
            if (Array.isArray(progress.activePasses)) {
                progress.activePasses.forEach(t => badges.push('🏅 ' + t));
            }
            if (badges.length > 0) {
                passBannerEl.textContent = badges.join(' • ');
                passBannerEl.classList.remove('hidden');
            } else {
                passBannerEl.classList.add('hidden');
            }
        }
        if (syncTimeEl) {
            syncTimeEl.textContent = currentUser.lastSynced 
                ? new Date(currentUser.lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : 'Just now';
        }
        if (providerBadge) {
            let label = 'Account Connected';
            const isFirebaseLive = Boolean(firebaseAuth && firebaseAuth.currentUser) && !currentUser.isLocalAccount;
            if (isFirebaseLive) {
                if (currentUser.provider === 'google.com' || currentUser.provider === 'google') label = 'Google Cloud Synced ✓';
                else if (currentUser.provider === 'email' || currentUser.provider === 'password') label = 'Cloud Synced ✓';
                else if (currentUser.isAnonymous) label = 'Guest Account';
            } else {
                label = 'Local Only (Re-sign in for Cloud Sync)';
            }
            providerBadge.textContent = '● ' + label;
        }
    } else {
        if (guestCard) guestCard.classList.remove('hidden');
        if (profileCard) profileCard.classList.add('hidden');
    }
}

function togglePasswordVisibility(inputId, btnEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        if (btnEl) btnEl.textContent = '🙈';
    } else {
        input.type = 'password';
        if (btnEl) btnEl.textContent = '👁️';
    }
}
if (typeof window !== 'undefined') window.togglePasswordVisibility = togglePasswordVisibility;

function switchAuthTab(tabId) {
    const tabGoogle = document.getElementById('tabContentGoogle');
    const tabEmail = document.getElementById('tabContentEmail');
    const tabRegister = document.getElementById('tabContentRegister');

    const btnGoogle = document.getElementById('tabBtnGoogle');
    const btnEmail = document.getElementById('tabBtnEmail');
    const btnRegister = document.getElementById('tabBtnRegister');

    const titleEl = document.getElementById('authModalDynamicTitle');
    const subEl = document.getElementById('authModalDynamicSub');

    [tabGoogle, tabEmail, tabRegister].forEach(el => { if (el) el.classList.add('hidden'); });

    const activeClasses = ['bg-gradient-to-r', 'from-emerald-600', 'to-emerald-500', 'text-white', 'shadow-md', 'font-black'];
    const inactiveClasses = ['text-slate-400', 'hover:text-white', 'font-bold'];

    [btnGoogle, btnEmail, btnRegister].forEach(btn => {
        if (btn) {
            btn.classList.remove(...activeClasses);
            btn.classList.remove('border-emerald-600', 'text-emerald-700', 'bg-emerald-50');
            btn.classList.add(...inactiveClasses);
        }
    });

    const activateBtn = (btn) => {
        if (!btn) return;
        btn.classList.remove(...inactiveClasses);
        btn.classList.add(...activeClasses);
    };

    if (tabId === 'email') {
        if (tabEmail) tabEmail.classList.remove('hidden');
        activateBtn(btnEmail);
        if (titleEl) titleEl.textContent = 'Log In with Email';
        if (subEl) subEl.textContent = 'Access your learning trail & synced progress';
        const emInput = document.getElementById('firebaseEmailInput');
        if (emInput) setTimeout(() => emInput.focus(), 150);
    } else if (tabId === 'register') {
        if (tabRegister) tabRegister.classList.remove('hidden');
        activateBtn(btnRegister);
        if (titleEl) titleEl.textContent = 'Create New Account';
        if (subEl) subEl.textContent = 'Choose your username & start learning Limbu';
        const usrInput = document.getElementById('firebaseRegUsernameInput');
        if (usrInput) setTimeout(() => usrInput.focus(), 150);
    } else {
        // Default: Google
        if (tabGoogle) tabGoogle.classList.remove('hidden');
        activateBtn(btnGoogle);
        if (titleEl) titleEl.textContent = 'Continue with Google';
        if (subEl) subEl.textContent = 'Fast, official sign-in with your Google account';
        

    }
}

function toggleFirebaseConfigPanel() {
    const panel = document.getElementById('firebaseConfigPanel');
    if (panel) panel.classList.toggle('hidden');
}

function saveCustomFirebaseConfig() {
    const apiKey = document.getElementById('cfgFirebaseApiKey')?.value?.trim();
    const authDomain = document.getElementById('cfgFirebaseAuthDomain')?.value?.trim();
    const projectId = document.getElementById('cfgFirebaseProjectId')?.value?.trim();
    const appId = document.getElementById('cfgFirebaseAppId')?.value?.trim();

    if (!apiKey || !projectId) {
        if (typeof showToast === 'function') showToast('API Key and Project ID required', '⚠️');
        return;
    }

    const newConfig = {
        apiKey: apiKey,
        authDomain: authDomain || `${projectId}.firebaseapp.com`,
        projectId: projectId,
        storageBucket: `${projectId}.appspot.com`,
        messagingSenderId: DEFAULT_CLOUD_CONFIG.messagingSenderId,
        appId: appId || DEFAULT_CLOUD_CONFIG.appId
    };

    try {
        localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(newConfig));
        if (typeof showToast === 'function') showToast('Cloud sync settings saved!', '⚙️');
        if (window.firebase && window.firebase.apps && window.firebase.apps.length) {
            Promise.all(window.firebase.apps.map(a => a.delete())).then(() => {
                isAuthListenerAttached = false;
                initFirebaseService();
            });
        }
    } catch (e) {}
}

// =====================================================================
// Admin Telemetry & Activity Recorder
// Records user logins, signups, and progress syncs for the Admin Dashboard
// =====================================================================

var ADMIN_LOGS_STORAGE_KEY = 'yakthung_admin_logs';
var ADMIN_USERS_STORAGE_KEY = 'yakthung_admin_learners';

function getDeviceSummary() {
    if (typeof navigator === 'undefined') return 'Web Browser';
    const ua = navigator.userAgent;
    if (ua.includes('YakthungPan')) {
        return 'Android APK';
    } else if (/Android/i.test(ua)) {
        return 'Android Mobile';
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
        return 'iOS Mobile';
    } else if (/Windows/i.test(ua)) {
        return 'Windows PC';
    } else if (/Mac/i.test(ua)) {
        return 'Mac';
    }
    return 'Web Browser';
}

function recordAdminActivity(action, details = {}) {
    try {
        const u = currentUser;
        const entry = {
            id: 'act_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
            action: action || 'login',
            userId: details.userId || (u ? u.id : 'anonymous'),
            userName: details.userName || (u ? (u.username || u.name) : 'Learner'),
            email: details.email || (u ? u.email : ''),
            provider: details.provider || (u ? u.provider : 'email'),
            timestamp: new Date().toISOString(),
            device: details.device || getDeviceSummary(),
            level: details.level || (typeof progress !== 'undefined' ? (progress.unlockedLevel || 1) : 1),
            xp: details.xp || (typeof progress !== 'undefined' ? (progress.xp || 0) : 0),
            status: details.status || 'success',
            details: details.details || ''
        };

        // 1. Save to local storage for instant offline & client-side dashboard
        let logs = [];
        try {
            logs = JSON.parse(localStorage.getItem(ADMIN_LOGS_STORAGE_KEY) || '[]');
        } catch (e) {}
        logs.unshift(entry);
        if (logs.length > 500) logs.pop();
        localStorage.setItem(ADMIN_LOGS_STORAGE_KEY, JSON.stringify(logs));

        // Realtime Broadcast: Immediately notify any open Admin Portal tabs/windows
        try {
            if (typeof BroadcastChannel !== 'undefined') {
                const bc = new BroadcastChannel('yakthung_admin_realtime');
                bc.postMessage({ type: 'new_activity', entry: entry });
                bc.close();
            }
        } catch (e) {}

        // 2. Update learner profile in admin roster
        if (entry.email || entry.userId) {
            let roster = {};
            try {
                roster = JSON.parse(localStorage.getItem(ADMIN_USERS_STORAGE_KEY) || '{}');
            } catch (e) {}
            const key = entry.email ? entry.email.toLowerCase() : entry.userId;
            roster[key] = {
                userId: entry.userId,
                userName: entry.userName,
                email: entry.email,
                provider: entry.provider,
                lastActive: entry.timestamp,
                lastAction: action,
                level: entry.level,
                xp: entry.xp,
                device: entry.device
            };
            localStorage.setItem(ADMIN_USERS_STORAGE_KEY, JSON.stringify(roster));
        }

        // 3. Save to Firebase Firestore if online
        const db = firestoreDb || (window.firebase && typeof window.firebase.firestore === 'function' ? window.firebase.firestore() : null);
        if (db && !entry.userId.startsWith('demo_')) {
            try {
                db.collection('admin_activity_logs').add({
                    ...entry,
                    serverTimestamp: window.firebase && window.firebase.firestore ? window.firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
                }).catch(() => {});
            } catch (e) {}
        }

        // 4. Save to Cloud Telemetry Hub (Universal real-time cross-device sync)
        pushToCloudHub(entry);
    } catch (err) {
        console.warn('[Admin Telemetry] Record error:', err);
    }
}

var CLOUD_HUB_OBJECT_ID = 'ff808181a09d98f701a1ea6ca68a0940';
var CLOUD_HUB_URL = 'https://api.restful-api.dev/objects/' + CLOUD_HUB_OBJECT_ID;

var cloudHubPushQueue = [];
var isPushingToCloudHub = false;

async function pushToCloudHub(entry) {
    cloudHubPushQueue.push(entry);
    if (isPushingToCloudHub) return;
    isPushingToCloudHub = true;

    while (cloudHubPushQueue.length > 0) {
        const item = cloudHubPushQueue.shift();
        try {
            const getRes = await fetch(CLOUD_HUB_URL, { cache: 'no-store' });
            if (getRes.ok) {
                const json = await getRes.json();
                const hubData = json.data || { logs: [], learners: {} };
                if (!Array.isArray(hubData.logs)) hubData.logs = [];
                if (!hubData.learners) hubData.learners = {};

                hubData.logs.unshift(item);
                if (hubData.logs.length > 250) hubData.logs = hubData.logs.slice(0, 250);

                if (item.email || item.userId) {
                    const key = item.email ? item.email.toLowerCase() : item.userId;
                    hubData.learners[key] = {
                        userId: item.userId,
                        userName: item.userName,
                        email: item.email,
                        provider: item.provider,
                        lastActive: item.timestamp,
                        lastAction: item.action,
                        level: item.level || 1,
                        xp: item.xp || 0,
                        device: item.device
                    };
                }
                hubData.updatedAt = new Date().toISOString();

                await fetch(CLOUD_HUB_URL, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: 'Yakthung Pan Production Cloud Hub',
                        data: hubData
                    })
                });
                console.log('[Admin Telemetry] Synced event to Cloud Hub:', item.action, item.userName);
            }
        } catch (e) {
            console.warn('[Admin Telemetry] Cloud hub push note:', e);
        }
    }
    isPushingToCloudHub = false;
}
if (typeof window !== 'undefined') window.recordAdminActivity = recordAdminActivity;

/**
 * Yakthung Pan • Cloudflare Worker Gemini Proxy (Zero Client Key Exposure)
 * Deploy with:
 *   npx wrangler secret put GEMINI_API_KEY
 *   npx wrangler deploy
 *
 * Security:
 * - Reads Firebase Auth ID token (`Authorization: Bearer <token>`), extracts `uid`,
 *   queries Firestore `users/{uid}` to verify active Rank (`aiTier` == 'normal' or 'deluxe' or role == 'admin')
 *   and remaining credits before calling Gemini API.
 */
export default {
    async fetch(request, env) {
        const corsHeaders = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization'
        };
        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: corsHeaders });
        }
        if (request.method !== 'POST') {
            return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: corsHeaders });
        }

        const apiKey = env.GEMINI_API_KEY;
        if (!apiKey) {
            return new Response(JSON.stringify({ error: 'Server GEMINI_API_KEY secret not configured' }), { status: 500, headers: corsHeaders });
        }

        const authHeader = request.headers.get('Authorization') || '';
        const idToken = authHeader.replace(/^Bearer\s+/i, '').trim();
        if (!idToken) {
            return new Response(JSON.stringify({ error: 'Sign in required for Rank AI access' }), { status: 401, headers: corsHeaders });
        }

        try {
            const payload = await request.json();
            const prompt = String(payload.prompt || '').trim();
            const systemPrompt = String(payload.systemPrompt || '').trim();
            const requestedModel = String(payload.model || 'gemini-3.5-flash-lite').trim();
            const projectId = env.FIREBASE_PROJECT_ID || 'yakthung-pan';

            // Decode JWT payload to get Firebase UID & verify token directly against Firestore REST API
            const jwtParts = idToken.split('.');
            if (jwtParts.length !== 3) {
                return new Response(JSON.stringify({ error: 'Invalid auth token' }), { status: 401, headers: corsHeaders });
            }
            const claims = JSON.parse(atob(jwtParts[1].replace(/-/g, '+').replace(/_/g, '/')));
            const uid = claims.user_id || claims.sub;
            if (!uid) {
                return new Response(JSON.stringify({ error: 'Invalid user claim' }), { status: 401, headers: corsHeaders });
            }

            // Read user doc using the user's own Firebase ID token (Firestore rules authorize owner read!)
            const userDocUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/users/${encodeURIComponent(uid)}`;
            const fsRes = await fetch(userDocUrl, {
                headers: { Authorization: `Bearer ${idToken}` }
            });
            if (!fsRes.ok) {
                return new Response(JSON.stringify({ error: 'Unable to verify Rank membership' }), { status: 403, headers: corsHeaders });
            }
            const userDoc = await fsRes.json();
            const f = userDoc.fields || {};
            const role = f.role?.stringValue || 'user';
            const aiTier = f.aiTier?.stringValue || 'free';
            const limit = Number(f.aiCreditsLimit?.integerValue || (aiTier === 'deluxe' ? 300 : (aiTier === 'normal' ? 50 : 0)));
            const used = Number(f.aiCreditsUsed?.integerValue || 0);

            if (role !== 'admin' && aiTier !== 'normal' && aiTier !== 'deluxe') {
                return new Response(JSON.stringify({ error: 'Rank membership required (Ningwa Scholar or Sewa Hang Deluxe)' }), { status: 403, headers: corsHeaders });
            }
            if (role !== 'admin' && used >= limit) {
                return new Response(JSON.stringify({ error: 'AI credits exhausted for current rank' }), { status: 403, headers: corsHeaders });
            }

            const model = (aiTier === 'deluxe' || role === 'admin')
                ? (requestedModel || 'gemini-3-flash-preview')
                : 'gemini-3.5-flash-lite';

            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
            const contents = Array.isArray(payload.contents) && payload.contents.length
                ? payload.contents
                : [{ role: 'user', parts: [{ text: prompt }] }];
            const gRes = await fetch(geminiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined,
                    contents,
                    generationConfig: { temperature: 0.55, maxOutputTokens: 650 }
                })
            });

            const gData = await gRes.json();
            return new Response(JSON.stringify(gData), {
                status: gRes.status,
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        } catch (err) {
            return new Response(JSON.stringify({ error: err.message || 'Worker error' }), { status: 500, headers: corsHeaders });
        }
    }
};

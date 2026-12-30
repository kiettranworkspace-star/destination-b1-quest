// HiNo English — Optional Cloudflare Worker Gemini AI Proxy (v219)
// Deploy with: cd workers && npx wrangler secret put GEMINI_API_KEY && npx wrangler deploy
// Keeps the Gemini API key 100% server-side and enforces CORS + per-IP rate limiting + model allowlist.

const ALLOWED_ORIGINS = new Set([
  'https://kiettranworkspace-star.github.io',
  'http://localhost:8080',
  'http://127.0.0.1:8080'
]);

// v221: Future-proof allowlist (accepts new Gemini 3.x / 4.x / 5.x text & TTS models automatically; blocks non-text/veo/imagen)
const ALLOWED_MODEL_RE = /^gemini-[a-z0-9.\-]{2,48}$/i;
const BLOCKED_MODEL_RE = /embedding|imagen|veo|image|banana|lyria|robotics|computer-use|deep-research|argon/i;
function isAllowedGeminiModel(m) {
  return ALLOWED_MODEL_RE.test(m) && !BLOCKED_MODEL_RE.test(m);
}

const RATE_WINDOW_MS = 60_000;
const MAX_REQ_PER_MIN = 20;
const ipHits = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const bucket = ipHits.get(ip) || [];
  const fresh = bucket.filter(ts => now - ts < RATE_WINDOW_MS);
  if (fresh.length >= MAX_REQ_PER_MIN) return false;
  fresh.push(now);
  ipHits.set(ip, fresh);
  return true;
}

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://kiettranworkspace-star.github.io';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-HiNo-Client',
    'Vary': 'Origin'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: { message: 'Method not allowed' } }), {
        status: 405,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ error: { message: 'Origin not allowed' } }), {
        status: 403,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!checkRateLimit(clientIp)) {
      return new Response(JSON.stringify({ error: { message: 'Too many requests (proxy rate limit)' } }), {
        status: 429,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: { message: 'Worker missing GEMINI_API_KEY secret' } }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const url = new URL(request.url);
    const model = (url.searchParams.get('model') || 'gemini-3.8-flash').trim();
    if (!isAllowedGeminiModel(model)) {
      return new Response(JSON.stringify({ error: { message: `Model not allowed: ${model}` } }), {
        status: 400,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const upstream = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
    const bodyText = await request.text();
    const upstreamRes = await fetch(upstream, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: bodyText
    });

    const outText = await upstreamRes.text();
    return new Response(outText, {
      status: upstreamRes.status,
      headers: { ...headers, 'Content-Type': 'application/json' }
    });
  }
};

// Amel Defteri bildirim sunucusu (Cloudflare Worker) — sürüm 2: yüksek öncelikli bildirim
// Gizli değişken: FIREBASE_SA = Firebase hizmet hesabı JSON dosyasının tüm içeriği
// Uygulama bu adrese {tokens:[...], title, body} gönderir; worker bildirimleri FCM ile yollar.

const ALLOWED_ORIGINS = ["https://batuhantemiz95-pixel.github.io"];
const APP_URL = "https://batuhantemiz95-pixel.github.io/amel-defteri/";

let cachedToken = null;
let cachedUntil = 0;

function cors(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function b64url(data) {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < cachedUntil - 60) return cachedToken;
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(header + "." + claim));
  const jwt = header + "." + claim + "." + b64url(sig);
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=" + jwt,
  });
  const j = await r.json();
  if (!j.access_token) throw new Error("token alınamadı: " + JSON.stringify(j));
  cachedToken = j.access_token;
  cachedUntil = now + (j.expires_in || 3600);
  return cachedToken;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const h = cors(origin);
    if (request.method === "OPTIONS") return new Response(null, { headers: h });
    if (request.method !== "POST") return new Response("Amel Defteri bildirim sunucusu çalışıyor.", { headers: h });
    if (!ALLOWED_ORIGINS.includes(origin)) return new Response("izin yok", { status: 403, headers: h });

    let body;
    try { body = await request.json(); } catch { return new Response("geçersiz istek", { status: 400, headers: h }); }
    const tokens = Array.isArray(body.tokens) ? [...new Set(body.tokens.filter((t) => typeof t === "string" && t.length < 400))].slice(0, 30) : [];
    const title = String(body.title || "Amel Defteri").slice(0, 80);
    const text = String(body.body || "").slice(0, 200);
    if (!tokens.length) return Response.json({ sent: 0, invalid: [] }, { headers: h });

    const sa = JSON.parse(env.FIREBASE_SA);
    const at = await accessToken(sa);
    const url = `https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`;
    const invalid = [];
    const errors = [];
    let sent = 0;
    await Promise.all(tokens.map(async (token) => {
      const r = await fetch(url, {
        method: "POST",
        headers: { Authorization: "Bearer " + at, "Content-Type": "application/json" },
        body: JSON.stringify({
          message: {
            token,
            webpush: {
              headers: { Urgency: "high", TTL: "86400" },
              notification: { title, body: text, icon: APP_URL + "icon-192.png", badge: APP_URL + "icon-192.png" },
              fcm_options: { link: APP_URL },
            },
          },
        }),
      });
      if (r.ok) { sent++; return; }
      const err = await r.text();
      if (r.status === 404 || /UNREGISTERED|registration token/i.test(err)) invalid.push(token);
      else errors.push(r.status + " " + err.slice(0, 120));
    }));
    return Response.json({ sent, invalid, errors: errors.slice(0, 3) }, { headers: h });
  },
};

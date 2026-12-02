/* DriftX Cloudflare Worker.
   Serves the static site (via the ASSETS binding) and a small MDQ API:
     POST /api/mdq/submit   — store one questionnaire submission (public)
     GET  /api/mdq/list     — list submissions (admin, Bearer MDQ_ADMIN_KEY)
     GET  /api/mdq/get?id=   — one full submission (admin, Bearer MDQ_ADMIN_KEY)
   Submissions live in the MDQ_KV namespace, inside your own Cloudflare account. */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === "/api/mdq/submit" && request.method === "POST") return submit(request, env);
    if (p === "/api/mdq/list" && request.method === "GET") return listSubs(request, env);
    if (p === "/api/mdq/get" && request.method === "GET") return getOne(request, env, url);
    if (p.startsWith("/api/")) return json({ ok: false, error: "not found" }, 404);
    return env.ASSETS.fetch(request);
  },
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function authed(request, env) {
  const key = env.MDQ_ADMIN_KEY || "";
  if (!key) return false;
  const pw = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (pw.length !== key.length) return false;
  let diff = 0;
  for (let i = 0; i < pw.length; i++) diff |= pw.charCodeAt(i) ^ key.charCodeAt(i);
  return diff === 0;
}

async function submit(request, env) {
  if (!env.MDQ_KV) return json({ ok: false, error: "store not configured" }, 500);
  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: "bad json" }, 400); }
  if (body && body.botcheck) return json({ ok: true }); // honeypot — silently accept, don't store
  const details = (body && body.details) || {};
  const answers = (body && body.answers) || null;
  if (!answers || typeof answers !== "object") return json({ ok: false, error: "no answers" }, 400);
  const s = (body && body.summary) || {};
  const now = new Date().toISOString();
  const id = now.replace(/[:.]/g, "-") + "_" + Math.random().toString(36).slice(2, 8);
  const value = JSON.stringify({ d: details, a: answers, t: body.submittedAt || now });
  const metadata = {
    biz: str(s.biz, 80), name: str(s.name, 80), phone: str(s.phone, 40), email: str(s.email, 80),
    score: s.score | 0, verdict: str(s.verdict, 8), primary: str(s.primary, 2), secondary: str(s.secondary, 2),
    date: body.submittedAt || now,
  };
  await env.MDQ_KV.put("sub:" + id, value, { metadata });
  return json({ ok: true, id: id });
}

async function listSubs(request, env) {
  if (!authed(request, env)) return json({ ok: false, error: "unauthorized" }, 401);
  if (!env.MDQ_KV) return json({ ok: false, error: "store not configured" }, 500);
  const items = [];
  let cursor;
  do {
    const r = await env.MDQ_KV.list({ prefix: "sub:", cursor: cursor, limit: 1000 });
    r.keys.forEach(function (k) { items.push(Object.assign({ id: k.name.slice(4) }, k.metadata || {})); });
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  items.sort(function (a, b) { return (a.date < b.date ? 1 : a.date > b.date ? -1 : 0); });
  return json({ ok: true, items: items });
}

async function getOne(request, env, url) {
  if (!authed(request, env)) return json({ ok: false, error: "unauthorized" }, 401);
  if (!env.MDQ_KV) return json({ ok: false, error: "store not configured" }, 500);
  const id = url.searchParams.get("id") || "";
  if (!/^[0-9A-Za-z_-]+$/.test(id)) return json({ ok: false, error: "bad id" }, 400);
  const v = await env.MDQ_KV.get("sub:" + id);
  if (v == null) return json({ ok: false, error: "not found" }, 404);
  return new Response(v, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

function str(v, max) { return String(v == null ? "" : v).slice(0, max); }

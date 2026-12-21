// Netlify Function — read the anonymous statistics for /admin → Estatísticas.
// POST { password, days }  (same ADMIN_PASSWORD as the admin)  → { days:[{ day, ...counters }] }
import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || body.password !== pw) return json({ error: "Wrong password" }, 401);
  const n = Math.max(1, Math.min(120, parseInt(body.days, 10) || 30));
  const store = getStore({ name: "stats", consistency: "strong" });
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const day = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    days.push(day);
  }
  const out = await Promise.all(days.map(async (day) => ({ day, ...((await store.get(`day/${day}`, { type: "json" })) || {}) })));
  return json({ days: out });
};

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const config = { path: "/api/stats" };

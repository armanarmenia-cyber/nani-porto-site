// Netlify Function — anonymous site statistics (no cookies, no personal data).
// The pages send small events with navigator.sendBeacon to /api/hit:
//   { t:"pv" }                         page view
//   { t:"reserve", to:"thefork" }      click on a booking link (thefork | phone | whatsapp)
//   { t:"order", to:"uber" }           click on a delivery app (uber | bolt)
//   { t:"postal", a:"open|share|download", n:3, ch:"native|whatsapp" }
// Each event only increases counters in one document per day (Netlify Blobs,
// store "stats", key "day/YYYY-MM-DD"). No IP address, cookie or identifier is kept.
import { getStore } from "@netlify/blobs";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|headless|lighthouse|pingdom|uptime/i;
const ok = () => new Response(null, { status: 204 });
const clean = (v, n = 40) => String(v ?? "").toLowerCase().replace(/[^a-z0-9/_-]/g, "").slice(0, n);

function source(ref, query, host) {
  const q = new URLSearchParams(String(query || "").slice(0, 300));
  const utm = clean(q.get("utm_source"), 24);
  if (q.get("utm_medium") === "postal") return "postal:" + (utm || "link");
  if (utm) return utm;
  let h = "";
  try { h = new URL(ref).hostname.replace(/^www\.|^m\.|^l\.|^lm\./, ""); } catch { return "direto"; }
  if (!h) return "direto";
  if (h === host || h.endsWith(".naniporto.pt")) return "interno";
  for (const [k, re] of [["google", /google\./], ["instagram", /instagram\.com/], ["facebook", /facebook\.com|fb\.com/],
    ["tripadvisor", /tripadvisor\./], ["thefork", /thefork\.|lafourchette/], ["bing", /bing\.com/], ["timeout", /timeout\./],
    ["chatgpt", /chatgpt\.com|openai\.com/], ["whatsapp", /whatsapp\./], ["duckduckgo", /duckduckgo\./]])
    if (re.test(h)) return k;
  return clean(h, 40) || "outro";
}

const inc = (o, k, by = 1) => { if (k !== undefined && k !== "") o[k] = (o[k] || 0) + by; };

export default async (req, context) => {
  if (req.method !== "POST") return new Response("POST only", { status: 405 });
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return ok();
  let b;
  try { b = JSON.parse((await req.text()).slice(0, 2000)); } catch { return ok(); }
  if (!["pv", "reserve", "order", "postal"].includes(b?.t)) return ok();

  const host = new URL(req.url).hostname.replace(/^www\./, "");
  const day = new Date().toISOString().slice(0, 10);
  const store = getStore({ name: "stats", consistency: "strong" });
  const key = `day/${day}`;

  const apply = (s) => {
    s.v = 1;
    if (b.t === "pv") {
      s.pv = (s.pv || 0) + 1;
      inc((s.pages ||= {}), clean(b.p, 60) || "/");
      inc((s.src ||= {}), source(b.r, b.q, host));
      inc((s.dev ||= {}), /Mobi|Android|iPhone|iPad/i.test(ua) ? "telemóvel" : "computador");
      inc((s.lang ||= {}), String(b.l || "").startsWith("en") ? "EN" : "PT");
      const c = context?.geo?.country?.code;
      if (c) inc((s.country ||= {}), clean(c, 2).toUpperCase());
    } else if (b.t === "reserve") {
      inc((s.reserve ||= {}), ["thefork", "phone", "whatsapp"].includes(b.to) ? b.to : "outro");
    } else if (b.t === "order") {
      inc((s.order ||= {}), ["uber", "bolt"].includes(b.to) ? b.to : "outro");
    } else if (b.t === "postal") {
      const a = ["open", "share", "download"].includes(b.a) ? b.a : null;
      const n = Math.max(0, Math.min(99, parseInt(b.n, 10) || 0));
      if (a && n) {
        const p = ((s.postal ||= {})[a] ||= {});
        inc(p, String(n));
        if (a === "share") inc((s.postal_ch ||= {}), clean(b.ch, 12) || "outro");
      }
    }
    return s;
  };

  // Read-modify-write with a conditional write; retry if two visits land at once.
  for (let i = 0; i < 6; i++) {
    const cur = await store.getWithMetadata(key, { type: "json" });
    const next = apply(cur?.data || {});
    try {
      const res = cur
        ? await store.setJSON(key, next, { onlyIfMatch: cur.etag })
        : await store.setJSON(key, next, { onlyIfNew: true });
      if (res?.modified !== false) return ok();
    } catch { /* older runtime without conditional writes: last write wins */ await store.setJSON(key, next); return ok(); }
  }
  return ok();
};

export const config = { path: "/api/hit" };

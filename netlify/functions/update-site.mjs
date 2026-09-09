// Netlify Function — Nani Bistrot admin backend.
// Validates one team password, then commits to GitHub:
//   • data/site.json  (whole content object from /admin)
//   • photos/<name>   (uploaded images, base64)
//
// Env vars (Netlify → Site configuration → Environment variables):
//   ADMIN_PASSWORD   team password used by /admin
//   GITHUB_TOKEN     GitHub Personal Access Token with `repo` scope
//   GITHUB_REPO      e.g. armanarmenia-cyber/nani-porto-site
//   GITHUB_BRANCH    default 'main'
//
// POST JSON bodies:
//   { password, probe:true }                      → 200 if password ok
//   { password, site:{...} }                      → commits data/site.json
//   { password, upload:{ name, base64 } }         → commits photos/<name>, returns { path }

const SITE_PATH = "data/site.json";

export default async (req) => {
  if (req.method === "OPTIONS") return cors(null, 204);
  if (req.method !== "POST") return json({ error: "POST only" }, 405);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }

  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return json({ error: "ADMIN_PASSWORD not set" }, 500);
  if (!body.password || body.password !== pw) return json({ error: "Wrong password" }, 401);
  if (body.probe) return json({ ok: true });

  const token = process.env.GITHUB_TOKEN, repo = process.env.GITHUB_REPO, branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repo) return json({ error: "GITHUB_TOKEN / GITHUB_REPO not set" }, 500);
  const gh = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "nani-admin/1.0",
  };
  const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");

  // ---------- photo upload ----------
  if (body.upload) {
    const { name, base64 } = body.upload;
    if (!name || !base64) return json({ error: "upload.name / upload.base64 missing" }, 400);
    const safe = name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
    if (!/\.(jpe?g|png|webp)$/.test(safe)) return json({ error: "Only jpg/png/webp" }, 400);
    if (base64.length > 6_000_000) return json({ error: "Image too large (max ~4.5 MB)" }, 413);
    const path = `photos/${safe}`;
    const url = `https://api.github.com/repos/${repo}/contents/${path}`;
    // existing? need sha to overwrite
    let sha;
    const g = await fetch(`${url}?ref=${branch}`, { headers: gh });
    if (g.ok) sha = (await g.json()).sha;
    const put = await fetch(url, {
      method: "PUT", headers: { ...gh, "Content-Type": "application/json" },
      body: JSON.stringify({ message: `admin: upload ${safe} — ${stamp}`, content: base64, branch, ...(sha ? { sha } : {}) }),
    });
    if (!put.ok) return json({ error: `GitHub PUT ${put.status}: ${(await put.text()).slice(0, 300)}` }, 500);
    return json({ ok: true, path });
  }

  // ---------- site.json save ----------
  if (!body.site || typeof body.site !== "object" || !body.site.menu) return json({ error: "site missing" }, 400);
  const url = `https://api.github.com/repos/${repo}/contents/${SITE_PATH}`;
  const g = await fetch(`${url}?ref=${branch}`, { headers: gh });
  if (!g.ok) return json({ error: `GitHub GET ${g.status}: ${(await g.text()).slice(0, 300)}` }, 500);
  const info = await g.json();

  // merge: keep any top-level keys the admin doesn't know about
  let current = {};
  try {
    const bytes = Uint8Array.from(atob(info.content.replace(/\n/g, "")), c => c.charCodeAt(0));
    current = JSON.parse(new TextDecoder("utf-8").decode(bytes));
  } catch {}
  const next = { ...current, ...body.site };

  const text = JSON.stringify(next, null, 2) + "\n";
  let bin = ""; new TextEncoder().encode(text).forEach(b => (bin += String.fromCharCode(b)));
  const put = await fetch(url, {
    method: "PUT", headers: { ...gh, "Content-Type": "application/json" },
    body: JSON.stringify({ message: `admin: update site content — ${stamp}`, content: btoa(bin), sha: info.sha, branch }),
  });
  if (!put.ok) return json({ error: `GitHub PUT ${put.status}: ${(await put.text()).slice(0, 400)}` }, 500);
  return json({ ok: true, message: "Saved" });
};

function json(b, status = 200) { return cors(JSON.stringify(b), status, { "Content-Type": "application/json" }); }
function cors(body, status, extra = {}) {
  return new Response(body, { status, headers: {
    "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type", ...extra } });
}

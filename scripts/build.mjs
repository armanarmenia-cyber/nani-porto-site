#!/usr/bin/env node
// Nani Bistrot — static build.
// Reads data/site.json (edited in /admin) and writes complete HTML into dist/:
//   /            PT homepage        /en/         EN homepage
//   /menu/       PT menu            /en/menu/    EN menu
//   sitemap.xml, robots.txt, and copies of photos/, data/, admin/.
// Netlify runs this on every push (including every "Publicar" in /admin).
// If it throws, Netlify keeps the last successful deploy online.
// No dependencies: plain Node 18+.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { homePage, menuPage, winePage, xmasPage, postalPage, ORIGIN } from "../src/pages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");
const warnings = [];
const warn = (m) => { warnings.push(m); console.warn("⚠︎ " + m); };

// ---------- load + normalise data ----------
const raw = JSON.parse(fs.readFileSync(path.join(ROOT, "data/site.json"), "utf8"));
const site = decodeEntities(raw);
validate(site);
// Dishes marked "Ocultar no site" in /admin (hidden: true) stay in site.json but are not published.
site.menu.sections = site.menu.sections
  .map((s) => ({ ...s, dishes: (s.dishes || []).filter((x) => !x.hidden) }))
  .filter((s) => s.dishes.length);

const postaisCss = fs.readFileSync(path.join(ROOT, "src/css/postais.css"), "utf8");
const css = {
  home: fs.readFileSync(path.join(ROOT, "src/css/home.css"), "utf8") + postaisCss,
  menu: fs.readFileSync(path.join(ROOT, "src/css/menu.css"), "utf8") + postaisCss,
};

// ---------- output ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const pages = {
  "index.html": homePage(site, "pt", css.home, warn),
  "en/index.html": homePage(site, "en", css.home, warn),
  "menu/index.html": menuPage(site, "pt", css.menu),
  "en/menu/index.html": menuPage(site, "en", css.menu),
};
const hasWine = site.wine_list?.sections?.some((s) => s.items?.length);
if (hasWine) {
  pages["vinhos/index.html"] = winePage(site, "pt", css.menu);
  pages["en/wine/index.html"] = winePage(site, "en", css.menu);
}
const hasXmas = site.christmas?.menus?.length > 0;
if (hasXmas) {
  pages["natal/index.html"] = xmasPage(site, "pt", css.menu);
  pages["en/christmas/index.html"] = xmasPage(site, "en", css.menu);
  // One small page per postcard (its link preview is the postcard), not in the sitemap.
  (site.christmas.postcards || []).forEach((_, i) => {
    pages[`postal/${i + 1}/index.html`] = postalPage(site, "pt", i + 1, css.menu);
    pages[`en/postcard/${i + 1}/index.html`] = postalPage(site, "en", i + 1, css.menu);
  });
}
for (const [rel, html] of Object.entries(pages)) write(rel, html);

write("sitemap.xml", sitemap([
  "/", "/menu/", "/en/", "/en/menu/",
  ...(hasWine ? ["/vinhos/", "/en/wine/"] : []),
  ...(hasXmas ? ["/natal/", "/en/christmas/"] : []),
]));
write("robots.txt", [
  "User-agent: *",
  "Disallow: /admin/",
  "Allow: /",
  "",
  `Sitemap: ${ORIGIN}/sitemap.xml`,
  "",
].join("\n"));

copyDir("photos", (f) => f !== "_manifest.txt");
copyDir("data");
copyDir("admin");

console.log(`✓ built ${Object.keys(pages).length} pages → dist/` + (warnings.length ? ` (${warnings.length} warning(s))` : ""));

// ---------- helpers ----------
function write(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

function copyDir(rel, filter = () => true) {
  const from = path.join(ROOT, rel);
  if (!fs.existsSync(from)) return;
  fs.cpSync(from, path.join(OUT, rel), {
    recursive: true,
    filter: (src) => filter(path.basename(src)),
  });
}

function sitemap(paths) {
  const urls = paths.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Some imported strings were stored HTML-escaped ("Fresh Vegetables &amp; Herbs").
// Templates escape everything on output, so decode the common entities first.
function decodeEntities(v) {
  if (typeof v === "string")
    return v.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  if (Array.isArray(v)) return v.map(decodeEntities);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, decodeEntities(x)]));
  return v;
}

function validate(d) {
  const need = (cond, msg) => { if (!cond) throw new Error("site.json: " + msg); };
  need(d.site?.name, "site.name missing");
  need(d.contact?.address && d.contact?.phone && d.contact?.email, "contact.address / phone / email missing");
  need(/^https?:\/\//.test(d.contact?.thefork || ""), "contact.thefork must be a URL");
  need(Array.isArray(d.hours?.lines_pt) && d.hours.lines_pt.length, "hours.lines_pt empty");
  need(Array.isArray(d.menu?.sections) && d.menu.sections.length, "menu.sections empty");
  const ids = new Set();
  for (const s of d.menu.sections) {
    need(s.id && /^[a-z0-9-]+$/.test(s.id), `section "${s.name_pt}" has invalid id "${s.id}"`);
    need(!ids.has(s.id), `duplicate section id "${s.id}"`);
    ids.add(s.id);
    for (const x of s.dishes || []) {
      if (!x.name_pt) warn(`dish without PT name in "${s.name_pt}"`);
      if (!x.price) warn(`dish "${x.name_pt}" has no price`);
      if (x.photo && !fs.existsSync(path.join(ROOT, x.photo))) warn(`photo not found: ${x.photo} (dish "${x.name_pt}")`);
    }
  }
  for (const s of d.wine_list?.sections || [])
    for (const it of s.items || [])
      if (!(it.price || it.glass || it.bottle)) warn(`wine list: "${it.name || it.name_pt}" has no price`);
  if (d.christmas) {
    need(/^\d{4}-\d{2}-\d{2}$/.test(d.christmas.until || ""), "christmas.until must be YYYY-MM-DD");
    need(d.christmas.pt?.title && d.christmas.en?.title, "christmas.pt / christmas.en missing");
    for (const m of d.christmas.menus || []) {
      need(m.id && /^[a-z0-9-]+$/.test(m.id), `christmas menu "${m.name_pt}" has invalid id`);
      if (m.photo && !fs.existsSync(path.join(ROOT, m.photo))) warn(`photo not found: ${m.photo} (christmas menu "${m.name_pt}")`);
    }
    for (const k of ["og_photo_pt", "og_photo_en"])
      if (d.christmas[k] && !fs.existsSync(path.join(ROOT, d.christmas[k]))) warn(`photo not found: ${d.christmas[k]}`);
  }
  if (!ids.has("khinkali")) warn('no section with id "khinkali" — the khinkali guide will not be shown');
}

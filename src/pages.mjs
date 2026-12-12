// Page templates for the static build. Markup and class names mirror the
// previous JS-rendered pages so the existing CSS applies unchanged; each
// language now has its own URL instead of a client-side toggle.

export const ORIGIN = "https://naniporto.pt";

const URLS = {
  pt: { home: "/", menu: "/menu/", wine: "/vinhos/", xmas: "/natal/" },
  en: { home: "/en/", menu: "/en/menu/", wine: "/en/wine/", xmas: "/en/christmas/" },
};
const HTML_LANG = { pt: "pt-PT", en: "en" };
const OG_LOCALE = { pt: "pt_PT", en: "en_GB" };
const GUIDE_ID = { pt: "como-comer-khinkali", en: "how-to-eat-khinkali" };

// Fixed copy (not editable in /admin on purpose: titles, descriptions and the
// subtitle are the stable SEO strings agreed in the spec).
const T = {
  pt: {
    subtitle: "Restaurante arménio e georgiano no Porto",
    homeTitle: "Nani Bistrot | Restaurante arménio e georgiano no Porto",
    homeDesc: "Restaurante arménio e georgiano na Rua da Torrinha, no Porto. Khinkali, khachapuri, grelhados arménios e vinhos do Cáucaso.",
    menuTitle: "Ementa do Nani Bistrot | Khinkali, khachapuri e grelhados",
    menuDesc: "Consulte a ementa do Nani Bistrot no Porto: pratos arménios e georgianos, opções vegan e vegetarianas, descrições e preços.",
    menuH1: "Ementa",
    cuisine: ["Arménia", "Georgiana"],
    about: "Sobre", menu: "Ementa", wine: "Vinhos", contact: "Contactos",
    reserve: "Reservar", reserveTable: "Reservar Mesa", viewMenu: "Ver Ementa", viewFullMenu: "Ver Ementa Completa",
    kAbout: "sobre", kMenu: "ementa", kWine: "vinhos", kKitchen: "da nossa cozinha", kContact: "contactos",
    address: "Morada", hours: "Horário", reservations: "Reservas",
    family: "Da mesma família:", langLabel: "Idioma", home: "Nani Bistrot — página inicial",
    sections: "Secções da ementa", mapTitle: "Nani Bistrot — mapa",
    guideEyebrow: "Guia rápido", guideTitle: "Como comer Khinkali corretamente",
    guideSub: "4 passos. Sem garfo, sem pressa, sem perder o caldo.", guideRead: "Ler", guideClose: "Fechar",
    guideHouse: "Guia da casa", guidePanelTitle: "Como comer Khinkali",
    guideIntro: "Pequeno ritual georgiano em 4 passos. Faça como se tivesse nascido em Tbilisi.",
    guideFoot: "გაიხარეთ! · Բարի ախորժակ! — saúde & bom apetite",
    pricesNote: "Preços em euros, IVA incluído.",
    wineTitle: "Vinhos arménios e georgianos no Porto | Nani Bistrot",
    wineDesc: "Carta de vinhos do Nani Bistrot no Porto: vinhos da Arménia e da Geórgia, laranjas de qvevri e karas, tintos de Saperavi e Areni. A copo e à garrafa.",
    wineH1: "Carta de vinhos",
    wineTagline: "Vinhos da Arménia e da Geórgia",
    wineIntro: "Pequenos produtores da Arménia e da Geórgia, duas das terras mais antigas do vinho: brancos de altitude, laranjas feitos em qvevri e karas, tintos de Saperavi e Areni. A copo ou à garrafa.",
    wineCta: "Ver carta de vinhos", wineSections: "Secções da carta de vinhos",
    glass: "copo", bottle: "garrafa", dose: "dose",
    pressKicker: "imprensa", pressTitle: "Na imprensa",
    vegan: "vegan", vegetarian: "vegetariano",
    veganLegend: "sem produtos de origem animal", vegLegend: "sem carne nem peixe",
    textUs: "Mensagem no WhatsApp", xmasMenus: "Menus de Natal",
  },
  en: {
    subtitle: "Armenian and Georgian restaurant in Porto",
    homeTitle: "Nani Bistrot | Armenian and Georgian Restaurant in Porto",
    homeDesc: "Armenian and Georgian restaurant on Rua da Torrinha in Porto. Explore khinkali, khachapuri, Armenian barbecue and Caucasus wines.",
    menuTitle: "Nani Bistrot Menu | Khinkali, Khachapuri and Armenian BBQ",
    menuDesc: "Explore the Nani Bistrot menu in Porto: Armenian and Georgian dishes, vegan and vegetarian options, descriptions and prices.",
    menuH1: "Menu",
    cuisine: ["Armenian", "Georgian"],
    about: "About", menu: "Menu", wine: "Wine", contact: "Contact",
    reserve: "Book", reserveTable: "Book a Table", viewMenu: "View Menu", viewFullMenu: "View Full Menu",
    kAbout: "about", kMenu: "menu", kWine: "wine", kKitchen: "from our kitchen", kContact: "contact",
    address: "Address", hours: "Hours", reservations: "Reservations",
    family: "From the same family:", langLabel: "Language", home: "Nani Bistrot — home",
    sections: "Menu sections", mapTitle: "Nani Bistrot — map",
    guideEyebrow: "Quick guide", guideTitle: "How to eat Khinkali properly",
    guideSub: "4 steps. No fork, no rush, don't spill the broth.", guideRead: "Read", guideClose: "Close",
    guideHouse: "House guide", guidePanelTitle: "How to eat Khinkali",
    guideIntro: "A small Georgian ritual in 4 steps. Do it like you were born in Tbilisi.",
    guideFoot: "გაიხარეთ! · Բარի ախորժակ! — cheers & bon appétit",
    pricesNote: "Prices in euros, VAT included.",
    wineTitle: "Armenian and Georgian Wines in Porto | Nani Bistrot",
    wineDesc: "The Nani Bistrot wine list in Porto: Armenian and Georgian wines, qvevri and karas orange wines, Saperavi and Areni reds, by the glass or bottle.",
    wineH1: "Wine list",
    wineTagline: "Wines from Armenia and Georgia",
    wineIntro: "Small producers from Armenia and Georgia, two of the oldest wine lands on earth: high-altitude whites, orange wines made in qvevri and karas, Saperavi and Areni reds. By the glass or bottle.",
    wineCta: "View wine list", wineSections: "Wine list sections",
    glass: "glass", bottle: "bottle", dose: "shot",
    pressKicker: "press", pressTitle: "In the press",
    vegan: "vegan", vegetarian: "vegetarian",
    veganLegend: "no animal products", vegLegend: "no meat or fish",
    textUs: "Text us on WhatsApp", xmasMenus: "Christmas menus",
  },
};

// ---------- small helpers ----------
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const L = (obj, key, lang) => (obj?.[`${key}_${lang}`] || obj?.[`${key}_pt`] || "");
const src = (p) => (p ? "/" + String(p).replace(/^\/+/, "") : "");
const tel = (phone) => "tel:" + String(phone).replace(/[^\d+]/g, "");
const igUrl = (h) => "https://instagram.com/" + String(h).replace(/^@/, "");
const phoneText = (p) => esc(p).replace(/ /g, "&nbsp;");
const lines = (arr) => (arr || []).map(esc).join("<br>");
const jsonForScript = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const ldScript = (data) => `<script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, "\\u003c")}\n</script>\n`;
// On Netlify, photos go through the Netlify Image CDN (resized; WebP/AVIF when the
// browser supports it). Locally (no NETLIFY env) the original files are used.
const CDN = process.env.NETLIFY === "true" || process.env.IMG_CDN === "1";
const img = (p, w) => {
  const s = src(p);
  if (!s || !CDN || !/\.(jpe?g|png|webp)$/i.test(s)) return s;
  return `/.netlify/images?url=${encodeURIComponent(s)}&w=${w}&q=75`;
};
const money = (v, lang) => (lang === "pt" ? String(v).replace(".", ",") : String(v)) + " €";
const priceNumber = (v) => { const m = String(v ?? "").match(/\d+(?:[.,]\d+)?/); return m ? m[0].replace(",", ".") : null; };
// Christmas (site.christmas): the page stays online; the homepage pill and the
// menu banner are left out of builds after "until" and removed in the browser
// after that day too (the site is only rebuilt when someone publishes).
const xmasEnd = (d) => (d.christmas?.until ? `${d.christmas.until}T23:59:59` : null);
const xmasLive = (d) => !!(d.christmas && xmasEnd(d) && Date.now() <= Date.parse(xmasEnd(d) + "Z"));
const UNTIL_SCRIPT = `document.querySelectorAll('[data-until]').forEach(function(e){if(Date.now()>Date.parse(e.getAttribute('data-until')))e.remove()});`;
const xmasBanner = (d, lang, cls, href = URLS[lang].xmas) => {
  if (!xmasLive(d)) return "";
  const x = d.christmas[lang];
  return `<a class="${cls}" href="${href}" data-until="${xmasEnd(d)}"><span class="xb-k">${esc(x.title)}</span><span class="xb-t">${esc(x.banner)}</span><span class="xb-cta">${esc(x.banner_cta)} <span aria-hidden="true">&rarr;</span></span></a>`;
};
const waLink = (d, text) => {
  const n = String(d.contact.whatsapp || d.contact.phone || "").replace(/\D/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};
const DIET_URL = { vegan: "https://schema.org/VeganDiet", vegetarian: "https://schema.org/VegetarianDiet" };
const dietPill = (diet, lang) =>
  diet === "vegan" ? ` <small class="ddiet">${T[lang].vegan}</small>`
  : diet === "vegetarian" ? ` <small class="ddiet veg">${T[lang].vegetarian}</small>` : "";

function head({ lang, title, desc, path, altPath, css, extra = "", themeColor, ogImage = "/photos/hero.jpg" }) {
  const other = lang === "pt" ? "en" : "pt";
  const ptPath = lang === "pt" ? path : altPath;
  const enPath = lang === "en" ? path : altPath;
  return `<!DOCTYPE html>
<html lang="${HTML_LANG[lang]}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${ORIGIN}${path}">
<link rel="alternate" hreflang="pt-PT" href="${ORIGIN}${ptPath}">
<link rel="alternate" hreflang="en" href="${ORIGIN}${enPath}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${ptPath}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nani Bistrot">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${ORIGIN}${path}">
<meta property="og:image" content="${ORIGIN}${ogImage}">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:locale:alternate" content="${OG_LOCALE[other]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${themeColor}">
<link rel="icon" href="/photos/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${extra}<style>
${css}</style>
</head>`;
}

// PT/EN switch as real links to the equivalent page; a tiny script carries the
// current #anchor across (and maps the localized guide anchor).
function langLinks(lang, ptPath, enPath, cls) {
  const a = (l, href) =>
    `<a href="${href}" hreflang="${HTML_LANG[l]}" lang="${HTML_LANG[l]}" data-lang-link${l === lang ? ' class="active" aria-current="page"' : ""}>${l.toUpperCase()}</a>`;
  return `<div class="${cls}" role="group" aria-label="${esc(T[lang].langLabel)}">${a("pt", ptPath)}${a("en", enPath)}</div>`;
}
const LANG_LINK_SCRIPT = `document.querySelectorAll('[data-lang-link]').forEach(function(a){a.addEventListener('click',function(){var h=location.hash;if(!h)return;var en=a.getAttribute('hreflang')==='en';if(h==='#como-comer-khinkali'&&en)h='#how-to-eat-khinkali';else if(h==='#how-to-eat-khinkali'&&!en)h='#como-comer-khinkali';a.href=a.href.split('#')[0]+h;})});`;

// ---------- opening hours: parse the admin-editable lines ----------
// Supports "Toda a semana · 12:00–16:30 · 18:30–23:00", "Todos os dias …",
// "Seg–Sex · 12:00–15:00", "Sáb, Dom · …", "Dom · Encerrado". If any line with
// times can't be understood, hours are left out of JSON-LD (never wrong data).
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_PT = { seg: 0, ter: 1, qua: 2, qui: 3, sex: 4, sab: 5, "sáb": 5, dom: 6 };
export function parseHours(linesPt) {
  const specs = [];
  for (const line of linesPt || []) {
    const ranges = [...line.matchAll(/(\d{1,2})[:h](\d{2})\s*[–—-]\s*(\d{1,2})[:h](\d{2})/g)].map((m) => [
      `${m[1].padStart(2, "0")}:${m[2]}`, `${m[3].padStart(2, "0")}:${m[4]}`,
    ]);
    if (!ranges.length) continue; // e.g. "Dom · Encerrado"
    let days;
    if (/toda a semana|todos os dias|diariamente|todos los d/i.test(line)) days = [...DAYS];
    else {
      const head = line.toLowerCase().split(/\d/)[0];
      const set = new Set();
      for (const part of head.split(/[,;e]\s+|·/)) {
        const toks = [...part.matchAll(/(seg|ter|qua|qui|sex|s[áa]b|dom)/g)].map((m) => DAY_PT[m[1]]);
        if (toks.length === 2 && /[–—-]|a /.test(part)) for (let i = toks[0]; i <= toks[1]; i++) set.add(i);
        else toks.forEach((i) => set.add(i));
      }
      if (!set.size) return null;
      days = [...set].sort().map((i) => DAYS[i]);
    }
    for (const [opens, closes] of ranges) specs.push({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes });
  }
  return specs.length ? specs : null;
}

function parseAddress(address) {
  // "Rua da Torrinha 86A, 4050-609 Porto" → street / postal code / locality
  const m = String(address).match(/^(.*?),\s*(\d{4}-\d{3})\s+([^,]+)/);
  if (m) return { streetAddress: m[1].trim(), postalCode: m[2], addressLocality: m[3].trim() };
  const [street, city] = String(address).split(",").map((s) => s.trim());
  return { streetAddress: street, addressLocality: city || "Porto" };
}

function restaurantJsonLd(d, lang, warn) {
  const hours = parseHours(d.hours.lines_pt);
  if (!hours) warn?.("hours.lines_pt could not be parsed — openingHoursSpecification omitted from JSON-LD");
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${ORIGIN}/#restaurant`,
    name: d.site.name,
    url: ORIGIN + URLS[lang].home,
    image: `${ORIGIN}/photos/hero.jpg`,
    logo: `${ORIGIN}/photos/logo.png`,
    servesCuisine: T[lang].cuisine,
    telephone: tel(d.contact.phone).slice(4),
    email: d.contact.email,
    menu: ORIGIN + URLS[lang].menu,
    acceptsReservations: true,
    address: { "@type": "PostalAddress", ...parseAddress(d.contact.address), addressCountry: "PT" },
    hasMap: d.contact.maps || undefined,
    sameAs: d.contact.instagram ? [igUrl(d.contact.instagram)] : undefined,
    openingHoursSpecification: hours || undefined,
  };
  return ldScript(data);
}

// =====================================================================
// HOMEPAGE
// =====================================================================
export function homePage(d, lang, css, warn) {
  const t = T[lang], u = URLS[lang], c = d.contact;
  const fonts = `<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=DM+Serif+Display:ital@0;1&family=Inconsolata:wght@400;500;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">\n`;
  const ig = igUrl(c.instagram);
  const fork = esc(c.thefork);
  const typewriter = (lang === "en" ? d.hero.typewriter_en : d.hero.typewriter_pt) || [];
  const nav = `
    <a href="#about">${t.about}</a>
    <a href="${u.menu}">${t.menu}</a>
    <a href="#wine">${t.wine}</a>
    <a href="#gallery">Instagram</a>
    <a href="#contact">${t.contact}</a>`;

  return `${head({
    lang, title: t.homeTitle, desc: t.homeDesc, path: u.home,
    altPath: URLS[lang === "pt" ? "en" : "pt"].home, css, themeColor: "#06332D",
    extra: fonts + `<link rel="preload" as="image" href="${esc(img(d.hero.photo, 1800))}" fetchpriority="high">\n` + restaurantJsonLd(d, lang, warn),
  })}
<body>

<header class="site-header" id="siteHeader">
  <nav class="nav-left" aria-label="Primary">${nav}
  </nav>
  <a href="${u.home}" aria-label="${esc(t.home)}"><img class="header-logo" src="/photos/logo.png" alt="Nani Bistrot"></a>
  <div class="nav-right">
    ${langLinks(lang, URLS.pt.home, URLS.en.home, "lang-switch")}
    <a href="${fork}" target="_blank" rel="noopener" class="btn-reserve">${t.reserve}</a>
  </div>
</header>

<section class="hero" id="top">
  <div class="hero-bg" aria-hidden="true" style="background-image:url('${esc(img(d.hero.photo, 1800))}')"></div>
  <div class="hero-content">
    <h1 class="hero-title" data-text="${esc(d.site.name)}">${esc(d.site.name)}</h1>
    <p class="hero-lede">${esc(t.subtitle)}</p>
    <p class="hero-sub"><span class="typewriter" id="typewriter">${esc(typewriter[0] || "")}</span></p>
    <div class="hero-ctas">
      <a href="${fork}" target="_blank" rel="noopener" class="hero-cta">${t.reserveTable} <span class="arr" aria-hidden="true">&rarr;</span></a>
      <a href="${u.menu}" class="hero-cta ghost">${t.viewMenu}</a>
    </div>
    ${xmasBanner(d, lang, "hero-xmas", "#natal")}
  </div>
  <div class="scroll-cue" aria-hidden="true"><div class="mouse"></div></div>
</section>

${xmasHomeSection(d, lang)}
<section class="section about" id="about">
  <div class="section-ghost" aria-hidden="true">SOBRE</div>
  <div class="story-grid">
    <div class="story-photo">
      <img src="${esc(img(d.about.photo, 1000))}" alt="${esc(d.site.name)} — ${esc(L(d.about, "title", lang))}" loading="lazy">
      <div class="story-photo-tag"><span>${esc(d.about.photo_tag || "")}</span><span>Torrinha 86A</span></div>
    </div>
    <div class="story-text">
      <span class="kicker">${t.kAbout}</span>
      <h2 class="section-title">${esc(L(d.about, "title", lang))}</h2>
      <span class="cursive-accent">~ ${esc(L(d.about, "cursive", lang))}</span>
      ${(d.about[`paragraphs_${lang}`] || d.about.paragraphs_pt || []).map((p) => `<p class="story-para">${esc(p)}</p>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section menu-section" id="menu">
  <div class="section-ghost" aria-hidden="true">EMENTA</div>
  <div class="menu-wrap">
    <span class="kicker center">${t.kMenu}</span>
    <h2 class="section-title">${esc(L(d.menu_cta, "title", lang))}</h2>
    <span class="cursive-accent">~ ${esc(L(d.menu_cta, "cursive", lang))}</span>
    <p class="menu-cta-text">${esc(L(d.menu_cta, "text", lang))}</p>
    <a href="${u.menu}" class="menu-cta-button">${t.viewFullMenu} <span class="arr">&rarr;</span></a>
    <div class="menu-teaser">${d.menu.sections.map((s) => `<a href="${u.menu}#${esc(s.id)}" style="color:inherit;text-decoration:none">${esc(L(s, "name", lang))}</a>`).join('<span class="dot">·</span>')}</div>
  </div>
</section>

<section class="section wine" id="wine">
  <div class="section-ghost" aria-hidden="true">8.000</div>
  <div class="wine-wrap">
    <span class="kicker center">${t.kWine}</span>
    <h2 class="section-title">${esc(L(d.wine, "title", lang))}</h2>
    <span class="cursive-accent">~ ${esc(L(d.wine, "cursive", lang))}</span>
    <p class="wine-quote">${esc(L(d.wine, "quote", lang))}</p>
    <div class="wine-highlights">${(d.wine.regions || []).map((r) => `
      <div class="wine-region"><span class="wine-region-flag">${esc(r.region)}</span><h3 class="wine-region-name">${esc(r.name)}</h3><p class="wine-region-desc">${esc(L(r, "desc", lang))}</p></div>`).join("")}
    </div>
    ${d.wine_list ? `<div class="wine-cta"><a href="${u.wine}" class="menu-cta-button">${t.wineCta} <span class="arr">&rarr;</span></a></div>` : ""}
  </div>
</section>
${pressSection(d, lang)}
<section class="section instagram" id="gallery">
  <div class="section-ghost" aria-hidden="true">@NANIBISTROT</div>
  <div class="ig-head">
    <span class="kicker center">${t.kKitchen}</span>
    <h2 class="section-title">@${esc(c.instagram)}</h2>
    <span class="cursive-accent">~ ${esc(L(d.instagram, "title", lang))}</span>
  </div>
  <div class="ig-grid">${(d.instagram.photos || []).filter(Boolean).map((p) => `
    <a class="ig-tile" href="${ig}" target="_blank" rel="noopener" aria-label="Instagram @${esc(c.instagram)}"><img src="${esc(img(p, 500))}" alt="" loading="lazy"><span class="ig-tile-icon">view ↗</span></a>`).join("")}
  </div>
  <div class="ig-foot"><a href="${ig}" class="ig-follow" target="_blank" rel="noopener"><span>@${esc(c.instagram)}</span> <span class="arr">↗</span></a></div>
</section>

<section class="section contact" id="contact">
  <div class="section-ghost" aria-hidden="true">PORTO</div>
  <div class="contact-grid">
    <div class="contact-text">
      <span class="kicker">${t.kContact}</span>
      <h2 class="section-title">${esc(L(c, "title", lang))}</h2>
      <span class="cursive-accent">~ ${esc(String(c.address).replace(/\s*\d{4}-\d{3}\s*/, " "))}</span>
      ${contactAndFooter(d, lang, typewriter)}`;
}

function contactAndFooter(d, lang, typewriter) {
  const t = T[lang], u = URLS[lang], c = d.contact;
  const ig = igUrl(c.instagram), fork = esc(c.thefork);
  const mapSrc = "https://www.google.com/maps?q=" + encodeURIComponent(c.address) + "&output=embed";
  return `<div class="contact-rows">
        <div class="contact-row">
          <h4>${t.address}</h4>
          <a href="${esc(c.maps)}" target="_blank" rel="noopener">${esc(c.address)}</a>
          <small>${esc(L(c, "address_note", lang))}</small>
        </div>
        <div class="contact-row">
          <h4>${t.hours}</h4>
          <p>${lines(d.hours[`lines_${lang}`] || d.hours.lines_pt)}</p>
        </div>
        <div class="contact-row">
          <h4>${t.reservations}</h4>
          <a href="${tel(c.phone)}">${phoneText(c.phone)}</a>
          <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>
        </div>
        <div class="contact-row">
          <h4>Instagram</h4>
          <a href="${ig}" target="_blank" rel="noopener">@${esc(c.instagram)}</a>
        </div>
      </div>
      <div class="contact-ctas">
        <a href="${fork}" target="_blank" rel="noopener" class="hero-cta">${t.reserveTable} <span class="arr" aria-hidden="true">&rarr;</span></a>
        <a href="${u.menu}" class="hero-cta ghost">${t.viewMenu}</a>
      </div>
    </div>
    <div class="contact-map">
      <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen src="${esc(mapSrc)}" title="${esc(t.mapTitle)}"></iframe>
      <span class="map-tag">Nani · Torrinha 86A</span>
    </div>
  </div>
</section>

<footer class="site-footer">
  <div class="footer-top">
    <a href="#top" aria-label="Nani Bistrot"><img src="/photos/logo.png" alt="Nani Bistrot" loading="lazy"></a>
    <nav class="footer-nav" aria-label="Footer">
      <a href="#about">${t.about}</a>
      <a href="${u.menu}">${t.menu}</a>
      <a href="#wine">${t.wine}</a>
      <a href="#gallery">Instagram</a>
      <a href="#contact">${t.contact}</a>
    </nav>
    <a href="${fork}" target="_blank" rel="noopener" class="btn-reserve">${t.reserve}</a>
  </div>
  <div class="footer-bottom">
    <span>© ${esc(d.site.year)} Nani Porto · ${esc(L(d.site, "tagline", lang))}</span>
    <span class="sisters">${t.family} <a href="https://altoporto.pt" target="_blank" rel="noopener">alto porto</a></span>
    <a href="https://www.livroreclamacoes.pt/" target="_blank" rel="noopener">Livro de Reclamações</a>
  </div>
</footer>

<script>
(function(){
  var h=document.getElementById('siteHeader');
  var u=function(){h.classList.toggle('scrolled',window.scrollY>80)}; u(); addEventListener('scroll',u,{passive:true});
})();
(function(){
  var phrases=${jsonForScript(typewriter)}, el=document.getElementById('typewriter');
  if(!el||!phrases.length||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var p=0,c=phrases[0].length,del=true;
  function tick(){ var t=phrases[p%phrases.length];
    if(!del){ c++; el.textContent=t.substring(0,c); if(c>=t.length){del=true; setTimeout(tick,1800); return;} setTimeout(tick,70+Math.random()*40); }
    else { c--; el.textContent=t.substring(0,c)||'\\u00a0'; if(c<=0){del=false; p++; setTimeout(tick,500); return;} setTimeout(tick,35); } }
  setTimeout(tick,2400);
})();
${UNTIL_SCRIPT}
${LANG_LINK_SCRIPT}
</script>
</body>
</html>
`;
}

// =====================================================================
// MENU
// =====================================================================
export function menuPage(d, lang, css) {
  const t = T[lang], u = URLS[lang], c = d.contact;
  const fonts = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">\n`;
  const ig = igUrl(c.instagram), fork = esc(c.thefork);
  const sections = d.menu.sections;

  const dish = (x) => {
    const name = L(x, "name", lang), tag = L(x, "tag", lang), desc = L(x, "desc", lang);
    const photo = x.photo
      ? `<div class="ph-wrap"><img class="ph" loading="lazy" src="${esc(img(x.photo, 800))}" alt="${esc(name)}"></div>`
      : `<div class="ph-wrap"><div class="ph empty" aria-hidden="true"></div></div>`;
    return `<article class="dish">${photo}<div class="dish-text"><div class="dname-row"><h3 class="dname">${esc(name)}${tag ? ` <small class="dtag">${esc(tag)}</small>` : ""}${dietPill(x.diet, lang)}</h3><span class="dprice">${esc(x.price)}</span></div>${desc ? `<p class="ddesc">${esc(desc)}</p>` : ""}</div></article>`;
  };

  const guide = () => {
    const steps = d.khinkali_guide?.steps || [];
    if (!steps.length) return "";
    return `
<details class="howto" id="${GUIDE_ID[lang]}">
  <summary class="howto-banner">
    <span class="howto-icon" aria-hidden="true">&#x1F95F;</span>
    <span class="howto-text"><span class="howto-eyebrow" style="display:block">${t.guideEyebrow}</span>
      <span class="howto-title">${t.guideTitle}</span>
      <span class="howto-sub" style="display:block">${esc(t.guideSub)}</span></span>
    <span class="howto-cta"><span class="when-closed">${t.guideRead}</span><span class="when-open">${t.guideClose}</span> <span class="howto-arrow" aria-hidden="true">&rarr;</span></span>
  </summary>
  <div class="howto-panel">
    <div class="modal-head">
      <div class="modal-eyebrow">${t.guideHouse}</div>
      <h3 class="howto-panel-title">${t.guidePanelTitle}</h3>
      <p>${esc(t.guideIntro)}</p>
    </div>
    <div class="modal-body">
      <ol class="steps">${steps.map((st, i) => `
        <li class="step"><div class="step-img"><span class="nani-num">${i + 1}</span>${st.photo ? `<img src="${esc(img(st.photo, 900))}" alt="${esc(L(st, "title", lang))}" loading="lazy">` : ""}</div><h4>${esc(L(st, "title", lang))}</h4><p>${esc(L(st, "text", lang))}</p></li>`).join("")}
      </ol>
      <div class="modal-footnote">${esc(t.guideFoot)}</div>
    </div>
  </div>
</details>`;
  };

  const section = (s) => {
    const note = L(s, "note", lang) ? `<p class="course-note">${esc(L(s, "note", lang))}<b>${esc(s.note_price)}</b></p>` : "";
    const dishes = s.dishes || [];
    const single = dishes.length === 1 && !dishes[0].photo;
    const body = single
      ? `<div class="dishes" style="display:flex;justify-content:center"><article class="dish" style="max-width:640px;text-align:center;display:block"><div class="dish-text" style="align-items:center"><div class="dname-row" style="justify-content:center;gap:14px"><h3 class="dname" style="flex:none">${esc(L(dishes[0], "name", lang))}</h3><span class="dprice">${esc(dishes[0].price)}</span></div><p class="ddesc" style="text-align:center;margin-top:8px">${esc(L(dishes[0], "desc", lang))}</p></div></article></div>`
      : `<div class="dishes">${dishes.map(dish).join("")}</div>`;
    const sub = L(s, "sub", lang);
    return `
<section class="course" id="${esc(s.id)}"><div class="course-head"><h2 class="course-title">${esc(L(s, "name", lang))}</h2>${sub ? `<div class="course-sub">${esc(sub)}</div>` : ""}</div>${body}${note}${s.id === "khinkali" ? guide() : ""}</section>`;
  };

  const hasDiet = sections.some((s) => s.dishes.some((x) => x.diet));
  const legend = hasDiet
    ? `\n<p class="diet-legend"><small class="ddiet">${t.vegan}</small> ${esc(t.veganLegend)} &nbsp;·&nbsp; <small class="ddiet veg">${t.vegetarian}</small> ${esc(t.vegLegend)}</p>`
    : "";
  const wineLink = d.wine_list
    ? `\n<section class="course wine-teaser" id="vinhos"><div class="course-head"><h2 class="course-title">${t.wine}</h2><div class="course-sub">${esc(t.wineTagline)}</div></div><p class="wine-teaser-text">${esc(t.wineIntro)}</p><p class="wine-teaser-cta"><a class="nani-btn" href="${u.wine}">${t.wineCta} <span aria-hidden="true">&rarr;</span></a></p></section>`
    : "";

  return `${head({
    lang, title: t.menuTitle, desc: t.menuDesc, path: u.menu,
    altPath: URLS[lang === "pt" ? "en" : "pt"].menu, css, themeColor: "#0E5751", extra: fonts + menuJsonLd(d, lang),
  })}
<body>
${subHeader(d, lang, "menu", t.menuH1, t.subtitle)}

<nav class="catnav" aria-label="${esc(t.sections)}"><div class="catnav-inner">${sections.map((s) => `<a href="#${esc(s.id)}">${esc(L(s, "name", lang))}</a>`).join("")}${d.wine_list ? `<a href="${u.wine}">${t.wine} &rarr;</a>` : ""}</div></nav>

<main class="nani-wrap">${xmasBanner(d, lang, "xmas-banner")}${legend}${sections.map(section).join("")}${wineLink}
<p class="course-note" style="border-top:0">${esc(t.pricesNote)}</p>
</main>
${subFooter(d, lang)}
<script>
(function(){
  // Open the khinkali guide when the URL points at it (also old #howto-khinkali links).
  var ids=['como-comer-khinkali','how-to-eat-khinkali','howto-khinkali'];
  function sync(){ var h=decodeURIComponent(location.hash.slice(1)); if(ids.indexOf(h)<0) return;
    var g=document.querySelector('details.howto'); if(!g) return; g.open=true; g.scrollIntoView(); }
  sync(); addEventListener('hashchange',sync);
})();
${UNTIL_SCRIPT}
${LANG_LINK_SCRIPT}
</script>
</body>
</html>
`;
}

// Header/footer shared by the menu and the wine list.
function subHeader(d, lang, page, h1, tagline) {
  const t = T[lang], u = URLS[lang], c = d.contact;
  return `
<header class="nani-hero">
  <div class="nani-hero-top">
    <div class="nani-hero-info"><a href="${esc(c.maps)}" target="_blank" rel="noopener">${esc(c.address)}</a></div>
    ${langLinks(lang, URLS.pt[page], URLS.en[page], "nani-lang")}
  </div>
  <h1 class="nani-hero-logo"><a href="${u.home}" aria-label="${esc(t.home)}"><img src="/photos/logo.png" alt="${esc(d.site.name)} · ${esc(h1)}" /></a></h1>
  <p class="nani-hero-tagline">${esc(tagline)}</p>
</header>`;
}

function subFooter(d, lang) {
  const t = T[lang], c = d.contact;
  const ig = igUrl(c.instagram), fork = esc(c.thefork);
  return `
<footer>
  <div class="footer-mark">Nani Bistrot</div>
  <div class="footer-grid">
    <div><h4>${t.address}</h4><p><a href="${esc(c.maps)}" target="_blank" rel="noopener">${esc(c.address)}</a></p><p>${lines(d.hours[`lines_${lang}`] || d.hours.lines_pt)}</p></div>
    <div><h4>${t.reservations}</h4><p><a href="${tel(c.phone)}">${phoneText(c.phone)}</a><br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p></div>
    <div><h4>Instagram</h4><p><a href="${ig}" target="_blank" rel="noopener">@${esc(c.instagram)}</a></p></div>
  </div>
  <div class="footer-cta"><a class="footer-reserve" href="${fork}" target="_blank" rel="noopener">${t.reserveTable} <span aria-hidden="true">&rarr;</span></a></div>
  <div class="copyright">© ${esc(d.site.year)} Nani Porto · ${esc(L(d.site, "tagline", lang))}</div>
</footer>
`;
}

// schema.org Menu: sections, dishes, prices and vegan/vegetarian flags.
function menuJsonLd(d, lang) {
  const u = URLS[lang];
  return ldScript({
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${ORIGIN}${u.menu}#menu`,
    name: lang === "pt" ? "Ementa do Nani Bistrot" : "Nani Bistrot menu",
    url: ORIGIN + u.menu,
    inLanguage: HTML_LANG[lang],
    hasMenuSection: d.menu.sections.map((s) => ({
      "@type": "MenuSection",
      name: L(s, "name", lang),
      hasMenuItem: s.dishes.map((x) => {
        const price = priceNumber(x.price);
        return {
          "@type": "MenuItem",
          name: L(x, "name", lang),
          description: L(x, "desc", lang) || undefined,
          offers: price ? { "@type": "Offer", price, priceCurrency: "EUR" } : undefined,
          suitableForDiet: DIET_URL[x.diet],
        };
      }),
    })),
  });
}

// =====================================================================
// PRESS (homepage section)
// =====================================================================
function pressSection(d, lang) {
  const t = T[lang], items = d.press || [];
  if (!items.length) return "";
  return `
<section class="section press" id="press">
  <div class="press-wrap">
    <span class="kicker center">${t.pressKicker}</span>
    <h2 class="section-title">${t.pressTitle}</h2>
    <ul class="press-list">${items.map((p) => `
      <li><a class="press-item" href="${esc(p.url)}" target="_blank" rel="noopener" hreflang="pt"><span class="press-outlet">${esc(p.outlet)}${p.year ? ` · ${esc(p.year)}` : ""}</span><span class="press-title">${esc(L(p, "title", lang))}</span><span class="press-arr" aria-hidden="true">↗</span></a></li>`).join("")}
    </ul>
  </div>
</section>
`;
}

// =====================================================================
// WINE LIST
// =====================================================================
export function winePage(d, lang, css) {
  const t = T[lang], u = URLS[lang];
  const fonts = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">\n`;
  const sections = d.wine_list.sections;
  const price = (it, kind) => {
    const g = it.glass, b = it.bottle;
    const small = kind === "spirit" ? t.dose : t.glass;
    if (g && b) return `${small} ${money(g, lang)} · ${t.bottle} ${money(b, lang)}`;
    if (b) return `${t.bottle} ${money(b, lang)}`;
    return money(g ?? it.price, lang);
  };
  const row = (it, kind) => {
    const name = it.name || L(it, "name", lang);
    const notes = L(it, "notes", lang);
    return `<li class="wrow"><div class="wtop"><h3 class="wname">${esc(name)}</h3><span class="wprice">${esc(price(it, kind))}</span></div>${notes ? `<p class="wnote">${esc(notes)}</p>` : ""}</li>`;
  };
  const section = (s) => {
    const sub = L(s, "sub", lang);
    return `
<section class="course" id="${esc(s.id)}"><div class="course-head"><h2 class="course-title">${esc(L(s, "name", lang))}</h2>${sub ? `<div class="course-sub">${esc(sub)}</div>` : ""}</div><ul class="wlist">${s.items.map((it) => row(it, s.kind)).join("")}</ul></section>`;
  };
  return `${head({
    lang, title: t.wineTitle, desc: t.wineDesc, path: u.wine,
    altPath: URLS[lang === "pt" ? "en" : "pt"].wine, css, themeColor: "#0E5751", extra: fonts,
  })}
<body>
${subHeader(d, lang, "wine", t.wineH1, t.wineTagline)}

<nav class="catnav" aria-label="${esc(t.wineSections)}"><div class="catnav-inner">${sections.map((s) => `<a href="#${esc(s.id)}">${esc(L(s, "name", lang))}</a>`).join("")}<a href="${u.menu}">${t.menu} &rarr;</a></div></nav>

<main class="nani-wrap">
<p class="wine-intro">${esc(t.wineIntro)}</p>${sections.map(section).join("")}
<p class="wine-teaser-cta"><a class="nani-btn" href="${u.menu}">${t.viewFullMenu} <span aria-hidden="true">&rarr;</span></a></p>
<p class="course-note" style="border-top:0">${esc(t.pricesNote)}</p>
</main>
${subFooter(d, lang)}
<script>
${LANG_LINK_SCRIPT}
</script>
</body>
</html>
`;
}

// =====================================================================
// CHRISTMAS (site.christmas)
// =====================================================================
export function xmasPage(d, lang, css) {
  const t = T[lang], u = URLS[lang], c = d.contact, x = d.christmas[lang];
  const fork = esc(c.thefork);
  const fonts = `<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">\n`;
  const ctas = `<p class="xmas-ctas"><a class="nani-btn" href="${fork}" target="_blank" rel="noopener">${t.reserveTable} <span aria-hidden="true">&rarr;</span></a><a class="nani-btn ghost" href="${esc(waLink(d, x.wa_text))}" target="_blank" rel="noopener">${t.textUs}</a></p>`;
  const card = (m, i) => `
<article class="xmas-card" id="${esc(m.id)}">
  ${m.photo ? `<div class="ph-wrap"><img class="ph" loading="lazy" src="${esc(img(m.photo, 800))}" alt="${esc(L(m, "name", lang))}"></div>` : ""}
  <div class="xmas-card-body">
    <div class="xmas-num">${String(i + 1).padStart(2, "0")}</div>
    <h3 class="xmas-name">${esc(L(m, "name", lang))}</h3>
    <div class="xmas-tag">${esc(x.tag)}</div>
    <ul class="xmas-items">${m.items.map((it) => `
      <li><span class="xi-name">${esc(L(it, "name", lang))}</span><span class="xi-desc">${esc(L(it, "desc", lang))}</span></li>`).join("")}
    </ul>
  </div>
</article>`;

  return `${head({
    lang, title: x.meta_title, desc: x.meta_desc, path: u.xmas,
    altPath: URLS[lang === "pt" ? "en" : "pt"].xmas, css, themeColor: "#0E5751", extra: fonts,
    ogImage: src(d.christmas[`og_photo_${lang}`]) || "/photos/hero.jpg",
  })}
<body>
${subHeader(d, lang, "xmas", x.title, t.subtitle)}

<nav class="catnav" aria-label="${esc(t.xmasMenus)}"><div class="catnav-inner">${d.christmas.menus.map((m) => `<a href="#${esc(m.id)}">${esc(L(m, "name", lang))}</a>`).join("")}<a href="${u.menu}">${t.menu} &rarr;</a></div></nav>

<main class="nani-wrap">
<section class="xmas-intro">
  <h2 class="xmas-title">${esc(x.title)}</h2>
  <p class="xmas-when">${esc(x.when)}</p>
  <p class="xmas-lede">${esc(x.lede)}</p>
  <p class="xmas-price"><span class="xp">${esc(x.price)}</span><span class="xp-per">${esc(x.per)}</span></p>
  ${ctas}
</section>

<section class="xmas-menus" aria-label="${esc(t.xmasMenus)}">${d.christmas.menus.map(card).join("")}
</section>

<div class="xmas-band"><span class="xb-k">${esc(x.included_label)}</span><span class="xb-t">${esc(x.included)}</span></div>

<ul class="xmas-notes">${(x.notes || []).map((n) => `
  <li>${esc(n)}</li>`).join("")}
</ul>
${ctas}
</main>
${subFooter(d, lang)}
<script>
${LANG_LINK_SCRIPT}
</script>
</body>
</html>
`;
}

// Homepage block (shown until christmas.until, like the pill).
function xmasHomeSection(d, lang) {
  if (!xmasLive(d)) return "";
  const t = T[lang], u = URLS[lang], c = d.contact, x = d.christmas[lang];
  const card = (m, i) => `
      <a class="xh-card" href="${u.xmas}#${esc(m.id)}">
        ${m.photo ? `<div class="xh-ph"><img src="${esc(img(m.photo, 700))}" alt="${esc(L(m, "name", lang))}" loading="lazy"></div>` : ""}
        <div class="xh-body">
          <span class="xh-num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="xh-name">${esc(L(m, "name", lang))}</h3>
          <ul class="xh-items">${m.items.map((it) => `<li>${esc(L(it, "name", lang))}</li>`).join("")}</ul>
        </div>
      </a>`;
  return `
<section class="section xmas-home" id="natal" data-until="${xmasEnd(d)}">
  <div class="section-ghost" aria-hidden="true">24·25</div>
  <div class="xh-wrap">
    <span class="kicker center">${esc(x.kicker)}</span>
    <h2 class="section-title">${esc(x.title)}</h2>
    <span class="cursive-accent">~ ${esc(x.when_long)}</span>
    <p class="xh-lede">${esc(x.lede)}</p>
    <p class="xh-price"><span>${esc(x.price)}</span><small>${esc(x.per)}</small></p>
    <div class="xh-grid">${d.christmas.menus.map(card).join("")}
    </div>
    <p class="xh-band"><span class="xb-k">${esc(x.included_label)}</span><span>${esc(x.included)}</span></p>
    <div class="xh-ctas">
      <a href="${esc(c.thefork)}" target="_blank" rel="noopener" class="hero-cta">${t.reserveTable} <span class="arr" aria-hidden="true">&rarr;</span></a>
      <a href="${esc(waLink(d, x.wa_text))}" target="_blank" rel="noopener" class="hero-cta ghost">${t.textUs}</a>
    </div>
    <a class="xh-more" href="${u.xmas}">${esc(x.more)} <span aria-hidden="true">&rarr;</span></a>
  </div>
</section>`;
}

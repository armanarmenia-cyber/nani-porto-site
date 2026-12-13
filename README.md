# Nani Bistrot — site

Static site on Netlify. All editable content lives in `data/site.json`;
the team edits it at `/admin` (password) → Netlify Function commits to GitHub →
Netlify runs the build → new HTML is online in about a minute.

## Build

`node scripts/build.mjs` (no dependencies, Node 18+) reads `data/site.json` and writes `dist/`:

| URL          | Page                     |
|--------------|--------------------------|
| `/`          | homepage, Portuguese     |
| `/en/`       | homepage, English        |
| `/menu/`     | menu, Portuguese         |
| `/en/menu/`  | menu, English            |
| `/vinhos/`   | wine list, Portuguese    |
| `/en/wine/`  | wine list, English       |
| `/natal/`    | Christmas menus, Portuguese |
| `/en/christmas/` | Christmas menus, English |

plus `sitemap.xml`, `robots.txt` and copies of `photos/`, `data/`, `admin/`.
Every page is complete HTML (dishes, prices, hours, contacts, khinkali guide) and works without JavaScript.
If the build fails (e.g. broken `site.json`), Netlify keeps the last good version online.

Local preview: `node scripts/build.mjs && npx serve dist` (or `python3 -m http.server -d dist`).

## Files

- `src/pages.mjs` — page templates, SEO titles/descriptions, JSON-LD (Restaurant), hreflang
- `src/css/home.css`, `src/css/menu.css` — styles (unchanged design)
- `scripts/build.mjs` — build + data checks
- `admin/index.html` — team editor
- `netlify/functions/update-site.mjs` — save + photo upload
- `photos/` — all images

## Rules worth knowing

- Section `id`s in `site.json` are the `#anchors` used in links (`/menu/#khinkali`, `/menu/#grill`).
  The admin keeps them fixed when a section is renamed. The section with id `khinkali` shows the guide
  (`/menu/#como-comer-khinkali`, `/en/menu/#how-to-eat-khinkali`).
- Opening hours for Google (JSON-LD) are read from the PT hours lines in the admin, e.g.
  `Toda a semana · 12:00–16:30 · 18:30–23:00` or `Seg–Sex · 12:00–15:00` / `Sáb, Dom · 12:00–23:00`.
  If a line can't be understood, the build leaves hours out of JSON-LD and prints a warning.
- Address format: `Rua da Torrinha 86A, 4050-609 Porto` (the postal code goes into JSON-LD).
- SEO titles, descriptions and the subtitle under the logo are fixed in `src/pages.mjs`.
- Dishes: "Ocultar no site" hides a dish (seasonal); "Dieta" marks it vegan / vegetarian
  (shown as a label on the menu and as `suitableForDiet` in the Menu JSON-LD).
- Wine list (`wine_list` in `site.json`) and press links (`press`) are not in the admin yet:
  edit them in `site.json`. Prices: `glass` / `bottle`, or `price` for a single price.
- On Netlify, photos are served through the Netlify Image CDN (`/.netlify/images?...`),
  resized and in WebP/AVIF. Local builds use the original files (`IMG_CDN=1` to test the URLs).

## Christmas page

`christmas` in `site.json` (not in the admin): PT/EN copy, the three menus and
`until` (YYYY-MM-DD). While it exists, `/natal/` and `/en/christmas/` are built.
The homepage shows a Christmas block right after the hero (`#natal`, the hero pill
scrolls to it) and the menu has a banner; both disappear after `until` (left out of
new builds and removed in the browser). "Text us on WhatsApp" uses `contact.whatsapp`
and the ready message `christmas.<lang>.wa_text`.
Preview images for shared links: `photos/natal-og-pt.jpg`, `photos/natal-og-en.jpg`.
Next year: update `until`, the copy and the menus; delete the block to remove the pages.

## Brand fonts (Maltiner Display, Altone)

The Christmas headings, menu names, price and small labels use the brand fonts
of the printed menu. The fonts are licensed for desktop use, so their files are
**not** on the site: `scripts/brand-type.py` turns those strings into SVG
outlines (`src/brand-type.json`), and the build inlines them with the real text
next to them for Google and screen readers. After changing the Christmas copy,
run (on the Mac with the fonts installed):

    pip3 install fonttools uharfbuzz
    python3 scripts/brand-type.py ~/Library/Fonts/MaltinerDisplay.ttf ~/Library/Fonts/Altone-Regular.ttf

A string without outlines falls back to plain text and the build prints a warning.
Never commit the font files.

## Reviews line and holiday hours

- `proof` (admin → Página inicial): Google rating + review count, Tripadvisor rating and the
  Time Out link, shown as one line under the hero buttons. Update the numbers about once a month;
  an empty Tripadvisor rating hides it.
- `hours.special` (admin → Contactos & Horário): days with different hours —
  `closed`, `lunch` (first interval only), `dinner` (last interval only), `open` (normal hours).
  Shown under the hours on every page and as `specialOpeningHoursSpecification` in JSON-LD;
  past days drop out of new builds and disappear in the browser after their date.

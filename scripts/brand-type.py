#!/usr/bin/env python3
"""Brand type as vector outlines (no font files on the site).

Maltiner Display and Altone are licensed for desktop use; their font files are
not published on the website. Instead, the few short strings set in these fonts
(Christmas headings, menu names, price, labels) are converted to SVG outlines
here and saved in src/brand-type.json. The build inlines them (see bt() in
src/pages.mjs), with the real text next to them for search engines and screen
readers.

Run it locally after changing the Christmas copy in data/site.json:

    pip install fonttools uharfbuzz
    python3 scripts/brand-type.py ~/Library/Fonts/MaltinerDisplay.ttf ~/Library/Fonts/Altone-Regular.ttf

The font files themselves must never be committed.
"""
import json, sys, pathlib
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.roundingPen import RoundingPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
TRACK = {"m": 0.0, "a": 0.14}  # letter-spacing in em, as on the printed menu


def strings(site):
    """Which strings are drawn in which font ("m" Maltiner, "a" Altone)."""
    out = set()
    x = site.get("christmas")
    if not x:
        return out
    for lang in ("pt", "en"):
        c = x[lang]
        out.add(("m", c["title"].upper()))
        out.add(("m", c["price"]))
        for m in x["menus"]:
            out.add(("m", (m.get(f"name_{lang}") or m["name_pt"]).upper()))
        for k in ("when", "tag", "included_label", "per"):
            out.add(("a", c[k].upper()))
        for k in ("band_title", "postcards_title", "faq_title"):
            if c.get(k):
                out.add(("m", c[k].upper()))
        if c.get("postcards_kicker"):
            out.add(("a", c["postcards_kicker"].upper()))
    return out


def outline(path, items):
    tt = TTFont(path)
    upm = tt["head"].unitsPerEm
    asc, desc = tt["hhea"].ascent, tt["hhea"].descent
    gs = tt.getGlyphSet()
    order = tt.getGlyphOrder()
    blob = hb.Blob.from_file_path(path)
    font = hb.Font(hb.Face(blob))
    res = {}
    for key, text in items:
        buf = hb.Buffer()
        # Maltiner joins "HE" into one ligature that, after an L, reads like "LIE"
        # ("GUARDAMOS-LHE"): a zero-width non-joiner keeps H and E apart there.
        buf.add_str(text.replace("LHE", "LH\u200cE"))
        buf.guess_segment_properties()
        hb.shape(font, buf, {"kern": True, "liga": True})
        track = round(TRACK[key] * upm)
        pen = SVGPathPen(gs)
        x = 0
        n = len(buf.glyph_infos)
        for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
            name = order[info.codepoint]
            if pos.x_advance == 0 and name == "space":
                continue  # the hidden zero-width non-joiner
            tp = TransformPen(RoundingPen(pen), (1, 0, 0, -1, x + pos.x_offset, -pos.y_offset))
            gs[name].draw(tp)
            x += pos.x_advance + (track if i < n - 1 else 0)
        res[f"{key}|{text}"] = {"w": x, "asc": asc, "desc": desc, "upm": upm, "d": pen.getCommands()}
    return res


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    site = json.load(open(ROOT / "data/site.json", encoding="utf-8"))
    items = strings(site)
    out = {}
    out.update(outline(sys.argv[1], sorted(i for i in items if i[0] == "m")))
    out.update(outline(sys.argv[2], sorted(i for i in items if i[0] == "a")))
    dest = ROOT / "src/brand-type.json"
    dest.write_text(json.dumps(dict(sorted(out.items())), ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{len(out)} strings -> {dest.relative_to(ROOT)} ({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()

"""Pembantu penulisan spesifikasi visual Farmakologi (menghasilkan content/visual/<id>.json dan memetakan ke bagian bab).
V(id, bab, bagian, jenis, judul, caption, cek=[...], luar='', **spec)
jenis: alur | banding | tahap | kurva | pohon | hierarki | zona | simulasi | skema | kalkulator | pasangan
Fungsi SVG (untuk jenis 'skema'): svg, rect, circ, ell, line, arrow, text, path, tolak, kotak_label, grup."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VIS, PETA = [], {}
def n(t, d="", nada=""): return {"t": t, "d": d, "nada": nada}
def cab(*xs): return {"cabang": list(xs)}
def V(id, bab, bagian, jenis, judul, caption, cek=(), luar="", **spec):
    VIS.append(dict(id=id, jenis=jenis, judul=judul, caption=caption, statusVisual="dicek-sumber", dibuatOleh="claude",
                    sumberCek="Dibuat dari isi bab ini (slide dosen + soal) dan farmakologi baku (Katzung 14e)", luarBab=luar, cek=list(cek), **spec))
    PETA.setdefault(bab, {}).setdefault(bagian, []).append(id)
def tulis():
    d = os.path.join(ROOT, "content", "visual"); os.makedirs(d, exist_ok=True)
    for v in VIS: json.dump(v, open(os.path.join(d, v["id"] + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(PETA, open(os.path.join(d, "_peta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(VIS), "visual,", sum(len(x) for x in PETA.values()), "bagian terpasang")
# ---------------------------------------------------------------- SVG
_C = {"fg": "var(--fg)", "muted": "var(--muted)", "line": "var(--line)", "surface": "var(--surface)", "surface2": "var(--surface2)", "blue": "var(--blue)", "green": "var(--green)", "red": "var(--red)", "amber": "var(--amber)", "accent": "var(--accent)", "none": "none"}
def c(x, soft=False):
    if x is None: return "none"
    if x.endswith("_s"): return "color-mix(in srgb, %s 28%%, var(--surface))" % _C[x[:-2]]
    return _C.get(x, x)
def _tip(tip): return (' data-tip="%s"' % tip.replace('"', "&quot;")) if tip else ""
def svg(w, h, *els): return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" font-family="inherit">%s</svg>' % (w, h, "".join(els))
def rect(x, y, w, h, fill="surface", stroke="line", rx=8, sw=2, tip=None): return '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" style="fill:%s;stroke:%s;stroke-width:%s"%s/>' % (x, y, w, h, rx, c(fill), c(stroke), sw, _tip(tip))
def circ(cx, cy, r, fill="surface", stroke="line", sw=2, tip=None): return '<circle cx="%s" cy="%s" r="%s" style="fill:%s;stroke:%s;stroke-width:%s"%s/>' % (cx, cy, r, c(fill), c(stroke), sw, _tip(tip))
def ell(cx, cy, rx, ry, fill="surface", stroke="line", sw=2, tip=None, rot=0): return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" transform="rotate(%s %s %s)" style="fill:%s;stroke:%s;stroke-width:%s"%s/>' % (cx, cy, rx, ry, rot, cx, cy, c(fill), c(stroke), sw, _tip(tip))
def line(x1, y1, x2, y2, col="muted", w=2, dash=None): return '<line x1="%s" y1="%s" x2="%s" y2="%s" style="stroke:%s;stroke-width:%s%s"/>' % (x1, y1, x2, y2, c(col), w, (";stroke-dasharray:" + dash) if dash else "")
def path(d, fill="none", stroke="fg", sw=2, tip=None, dash=None): return '<path d="%s" style="fill:%s;stroke:%s;stroke-width:%s%s;stroke-linecap:round;stroke-linejoin:round"%s/>' % (d, c(fill), c(stroke), sw, (";stroke-dasharray:" + dash) if dash else "", _tip(tip))
def text(x, y, s, size=14, col="fg", anchor="start", weight=500): return '<text x="%s" y="%s" text-anchor="%s" style="fill:%s;font-size:%spx;font-weight:%s">%s</text>' % (x, y, anchor, c(col), size, weight, s)
def arrow(x1, y1, x2, y2, col="fg", w=3, dash=None):
    import math
    a = math.atan2(y2 - y1, x2 - x1); L = 11; p1 = (x2 - L * math.cos(a - .45), y2 - L * math.sin(a - .45)); p2 = (x2 - L * math.cos(a + .45), y2 - L * math.sin(a + .45))
    return line(x1, y1, x2 - 3 * math.cos(a), y2 - 3 * math.sin(a), col, w, dash) + '<polygon points="%s,%s %s,%s %s,%s" style="fill:%s"/>' % (x2, y2, round(p1[0], 1), round(p1[1], 1), round(p2[0], 1), round(p2[1], 1), c(col))
def tolak(x, y, s=16, col="red"): return line(x - s, y - s, x + s, y + s, col, 5) + line(x - s, y + s, x + s, y - s, col, 5)
def kotak_label(x, y, w, h, s, fill="surface2", stroke="line", size=14, col="fg", tip=None, rx=8):
    lines = s.split("\n"); lh = size + 3; y0 = y + h / 2 - (len(lines) - 1) * lh / 2 + size * .35
    return rect(x, y, w, h, fill, stroke, rx, 2, tip) + "".join(text(x + w / 2, y0 + i * lh, l, size, col, "middle", 600) for i, l in enumerate(lines))
def grup(*els, tip=None): return "<g%s>%s</g>" % (_tip(tip), "".join(els))

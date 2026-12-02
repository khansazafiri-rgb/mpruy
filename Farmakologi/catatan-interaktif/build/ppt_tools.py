#!/usr/bin/env python3
"""Alat baca PPT/PPTX dosen TANPA LibreOffice/Keynote (Python murni).

Dua keluaran:
  1) PDF hasil rekonstruksi  : <nama>.pdf di samping berkasnya (satu slide = satu halaman; teks, tabel, grafik-sebagai-data,
     dan gambar ditaruh di posisi aslinya; warna/latar tidak dirender, teks selalu hitam di latar putih).
  2) Teks per slide (markdown): _ekstrak/<id-bab>/teks-slide.md   (juga untuk PDF dosen, supaya satu format untuk semua)

Pakai (dari folder catatan-interaktif):
  python3 build/ppt_tools.py pdf  "<berkas .ppt/.pptx>" [...]   # buat PDF rekonstruksi
  python3 build/ppt_tools.py teks <id-bab>                      # tulis _ekstrak/<id-bab>/teks-slide.md (sumber dari BAB_SUMBER di bawah)
  python3 build/ppt_tools.py semua                              # pdf + teks untuk semua berkas dan semua bab

Batasan jujur (dicatat juga di halaman PDF yang terdampak):
  * PPTX: warna, latar, bentuk dekoratif, animasi tidak ikut; SmartArt dibaca teksnya saja; EMF/WMF tidak bisa dirender.
  * PPT lama (.ppt): nomor slide dan urutan teks dibaca dari struktur biner; gambar tidak punya posisi per slide, jadi
    ditaruh di halaman lampiran di akhir PDF (img001, img002, ...).
Kalau kamu butuh tampilan slide asli (warna, diagram), ekspor PDF dari PowerPoint/Keynote lalu timpa berkas PDF-nya.
"""
import os, sys, re, io, json, struct, glob, zipfile, hashlib
import fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # catatan-interaktif/
FOLDER = os.path.dirname(ROOT)                                          # folder kuliah
FONT = next((f for f in ("/System/Library/Fonts/Supplemental/Arial Unicode.ttf", "/Library/Fonts/Arial Unicode.ttf",
                         "/System/Library/Fonts/Supplemental/Arial.ttf") if os.path.exists(f)), None)
EMU = 12700.0

# ---------------------------------------------------------------- bantu
_PUA = {0xF0E0: "→", 0xF0E8: "→", 0xF0F0: "→", 0xF0DE: "⇒", 0xF0DF: "⇔", 0xF0FC: "✓", 0xF0FB: "✗", 0xF0B7: "•", 0xF0A7: "▪", 0xF0A8: "•", 0xF0D8: "➢", 0xF0B2: "≥", 0xF0A3: "≤",
        0xF0AE: "→", 0xF0AC: "←", 0xF0AD: "↑", 0xF0AF: "↓", 0xF0B1: "±", 0xF0B0: "°", 0xF0A0: " ", 0xF0E7: "←", 0xF0EA: "↑", 0xF0EB: "↓", 0xF0F1: "→"}

def clean(t):
    t = "".join(_PUA.get(ord(c), "" if 0xE000 <= ord(c) <= 0xF8FF else c) for c in t)   # simbol Wingdings/Symbol -> unicode biasa
    t = t.replace("\x0b", "\n").replace("\r", "\n").replace("\x00", "").replace(" ", "\n")
    t = re.sub(r"[\x01-\x08\x0c\x0e-\x1f]", "", t)
    return re.sub(r"[ \t]+\n", "\n", t).strip()

def put_text(page, rect, text, size=18, minsize=6):
    """Tulis teks dalam rect, kecilkan huruf sampai muat; bila tetap tak muat, perlebar ke bawah (teks tidak boleh hilang)."""
    if not text.strip(): return
    rect = fitz.Rect(rect)
    if rect.width < 12: rect.x1 = rect.x0 + 12
    if rect.height < 10: rect.y1 = rect.y0 + 10
    kw = dict(fontfile=FONT, fontname="uni") if FONT else dict(fontname="helv")
    s = float(size)
    while s >= minsize:
        if page.insert_textbox(rect, text, fontsize=s, color=(0, 0, 0), **kw) >= 0: return
        s -= 1 if s > 10 else 0.5
    r2 = fitz.Rect(rect.x0, rect.y0, rect.x1, max(rect.y1, page.rect.height))
    page.insert_textbox(r2, text, fontsize=minsize, color=(0, 0, 0), **kw)

def img_bytes(blob, crop=None, maxpx=1280):
    im = Image.open(io.BytesIO(blob)); im.load()
    if crop and any(crop):
        w, h = im.size; l, t, r, b = crop
        im = im.crop((int(w * l), int(h * t), int(w * (1 - r)), int(h * (1 - b))))
    if max(im.size) > maxpx: im.thumbnail((maxpx, maxpx))
    out = io.BytesIO()
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        if im.getchannel("A").getextrema()[0] < 250: im.save(out, "PNG", optimize=True); return out.getvalue()
    im.convert("RGB").save(out, "JPEG", quality=78, optimize=True)
    return out.getvalue()

# ---------------------------------------------------------------- PPTX
def _xfrm_of(g):
    x = g._element.grpSpPr.find("{http://schemas.openxmlformats.org/drawingml/2006/main}xfrm")
    if x is None: return None
    ns = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
    o, e, co, ce = (x.find(ns + t) for t in ("off", "ext", "chOff", "chExt"))
    if None in (o, e, co, ce) or int(ce.get("cx")) == 0 or int(ce.get("cy")) == 0: return None
    return (int(e.get("cx")) / int(ce.get("cx")), int(o.get("x")) - int(co.get("x")) * int(e.get("cx")) / int(ce.get("cx")),
            int(e.get("cy")) / int(ce.get("cy")), int(o.get("y")) - int(co.get("y")) * int(e.get("cy")) / int(ce.get("cy")))

def _smartart_text(shape):
    try:
        ns_r = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
        for el in shape._element.iter():
            if el.tag.endswith("relIds"):
                part = shape.part.related_part(el.get(ns_r + "dm"))
                return clean(" / ".join(re.findall(r"<a:t>([^<]*)</a:t>", part.blob.decode("utf8", "ignore"))))
    except Exception:
        pass
    return ""

def _buka_pptx(path):
    """.ppsx (slideshow) = pptx dengan content-type berbeda; python-pptx menolaknya, jadi ganti content-type di salinan memori."""
    if not path.lower().endswith(".ppsx"): return path
    zi = zipfile.ZipFile(path); bio = io.BytesIO()
    with zipfile.ZipFile(bio, "w", zipfile.ZIP_DEFLATED) as zo:
        for it in zi.infolist():
            b = zi.read(it.filename)
            if it.filename == "[Content_Types].xml": b = b.replace(b"presentationml.slideshow.main+xml", b"presentationml.presentation.main+xml")
            zo.writestr(it, b)
    bio.seek(0); return bio

def read_pptx(path):
    """-> (lebar_pt, tinggi_pt, [slide])  ; slide = {items:[...], teks:[...], notes:str, peringatan:[...]}"""
    from pptx import Presentation
    from pptx.enum.shapes import MSO_SHAPE_TYPE as T
    prs = Presentation(_buka_pptx(path)); W, H = prs.slide_width / EMU, prs.slide_height / EMU; slides = []
    for sl in prs.slides:
        items, teks, warn = [], [], []
        def walk(shapes, tf):
            sx, ox, sy, oy = tf
            for s in shapes:
                try:
                    if s.left is None or s.width is None: l = t = w = h = 0
                    else:
                        l = (s.left * sx + ox) / EMU; t = (s.top * sy + oy) / EMU; w = s.width * sx / EMU; h = s.height * sy / EMU
                except Exception:
                    l = t = w = h = 0
                rect = (l, t, l + w, t + h)
                st = s.shape_type
                if st == T.GROUP:
                    g = _xfrm_of(s); a, b, c, d = g if g else (1, 0, 1, 0)
                    walk(s.shapes, (sx * a, b * sx + ox, sy * c, d * sy + oy)); continue
                if st == T.PICTURE:
                    try:
                        ext = s.image.ext.lower()
                        if ext in ("emf", "wmf"): warn.append("gambar %s tidak bisa dirender" % ext.upper()); items.append(("note", rect, "[gambar %s]" % ext.upper())); continue
                        items.append(("img", rect, img_bytes(s.image.blob, (s.crop_left, s.crop_top, s.crop_right, s.crop_bottom))))
                    except Exception as e:
                        warn.append("gambar gagal dibaca: %s" % e)
                    continue
                if getattr(s, "has_chart", False) and s.has_chart:
                    ch = s.chart; lines = ["[GRAFIK %s]" % str(ch.chart_type).split(".")[-1].split(" ")[0]]
                    try:
                        if ch.has_title: lines.append(clean(ch.chart_title.text_frame.text))
                        for pl in ch.plots:
                            cats = [str(c) for c in pl.categories]
                            for se in pl.series:
                                lines.append("%s: %s" % (se.name, "; ".join("%s=%s" % (c, v) for c, v in zip(cats, se.values))))
                    except Exception: pass
                    items.append(("txt", rect, "\n".join(lines), 11, "")); teks.append("\n".join(lines)); continue
                if getattr(s, "has_table", False) and s.has_table:
                    tb = s.table; cw = [c.width * sx / EMU for c in tb.columns]; rh = [r.height * sy / EMU for r in tb.rows]
                    rows = []; y = t
                    for ri, row in enumerate(tb.rows):
                        x = l; cells = []
                        for ci, c in enumerate(row.cells):
                            cells.append(clean(c.text) if not c.is_spanned else "")
                            items.append(("cell", (x, y, x + cw[ci], y + rh[ri]), cells[-1])); x += cw[ci]
                        rows.append(cells); y += rh[ri]
                    teks.append("\n".join("| " + " | ".join(c.replace("\n", " / ") for c in r) + " |" for r in rows)); continue
                if getattr(s, "has_text_frame", False) and s.has_text_frame and s.text_frame.text.strip():
                    paras = []; size = None; ph = getattr(s, "is_placeholder", False) and s.placeholder_format.type is not None
                    ptype = str(s.placeholder_format.type) if ph else ""
                    for p in s.text_frame.paragraphs:
                        tx = clean(p.text)
                        if not tx: continue
                        for r in p.runs:
                            if r.font.size and size is None: size = r.font.size.pt
                        pre = ("    " * p.level) + ("• " if (p.level > 0 or ("BODY" in ptype) or ("OBJECT" in ptype)) else "")
                        paras.append(pre + tx)
                    txt = "\n".join(paras); isT = "TITLE" in ptype
                    items.append(("txt", rect, txt, size or (28 if isT else 18), "title" if isT else ""))
                    teks.append(("# " if isT else "") + txt); continue
                if st is not None and str(st).startswith("None") or getattr(s, "has_text_frame", True) is False:
                    sa = _smartart_text(s)
                    if sa: items.append(("txt", rect, sa, 14, "")); teks.append("[SmartArt] " + sa); warn.append("SmartArt dibaca teksnya saja")
        walk(sl.shapes, (1.0, 0.0, 1.0, 0.0))
        notes = ""
        if sl.has_notes_slide and sl.notes_slide.notes_text_frame is not None: notes = clean(sl.notes_slide.notes_text_frame.text)
        slides.append({"items": items, "teks": teks, "notes": notes, "peringatan": sorted(set(warn))})
    return W, H, slides

def pptx_to_pdf(path, out):
    W, H, slides = read_pptx(path); doc = fitz.open()
    for i, s in enumerate(slides, 1):
        pg = doc.new_page(width=W, height=H)
        for it in s["items"]:
            kind, rect = it[0], fitz.Rect(it[1])
            if kind == "img":
                try: pg.insert_image(rect & pg.rect if not (rect & pg.rect).is_empty else rect, stream=it[2], keep_proportion=False)
                except Exception: pass
            elif kind == "cell":
                pg.draw_rect(rect, color=(0.6, 0.6, 0.6), width=0.4); put_text(pg, rect + (2, 1, -2, -1), it[2], 11, 5)
            elif kind == "note": put_text(pg, rect, it[2], 9)
            else: put_text(pg, rect, it[2], min(it[3], 40))
    try: doc.subset_fonts()
    except Exception as e: print("  (subset font gagal: %s)" % e)
    doc.save(out, garbage=3, deflate=True); doc.close()
    return len(slides)

# ---------------------------------------------------------------- PPT biner
def read_ppt(path):
    """-> (slides[{teks:[(jenis,teks)]}], gambar[(nama, bytes)]) dari berkas .ppt lama."""
    import olefile
    ole = olefile.OleFileIO(path); buf = ole.openstream("PowerPoint Document").read()
    def recs(a, b):
        p = a
        while p + 8 <= b:
            vi, rt, rl = struct.unpack_from("<HHI", buf, p)
            if p + 8 + rl > b + 1: return
            yield p, vi & 0xF, rt, rl; p += 8 + rl
    def texts(a, b, acc):
        for p, ver, rt, rl in recs(a, b):
            if ver == 0xF: texts(p + 8, p + 8 + rl, acc)
            elif rt == 0x0FA0: acc.append(("t", buf[p + 8:p + 8 + rl].decode("utf-16-le", "ignore")))
            elif rt == 0x0FA8: acc.append(("t", buf[p + 8:p + 8 + rl].decode("cp1252", "ignore")))
            elif rt == 0x0F9F and rl >= 4: acc.append(("h", struct.unpack_from("<I", buf, p + 8)[0]))
    # 1) teks placeholder dalam SlideListWithText (instance 0 = slide), dipisah SlidePersistAtom
    groups = []; slide_cont = []
    for p, ver, rt, rl in recs(0, len(buf)):
        if rt == 0x03E8:   # Document
            for q, v2, r2, l2 in recs(p + 8, p + 8 + rl):
                if r2 == 0x0FF0 and ((struct.unpack_from("<H", buf, q)[0] >> 4) == 0):
                    cur = None
                    for z, v3, r3, l3 in recs(q + 8, q + 8 + l2):
                        if r3 == 0x03F3: cur = []; groups.append(cur)
                        elif cur is not None:
                            acc = []
                            if v3 == 0xF: texts(z + 8, z + 8 + l3, acc)
                            elif r3 == 0x0FA0: acc.append(("t", buf[z + 8:z + 8 + l3].decode("utf-16-le", "ignore")))
                            elif r3 == 0x0FA8: acc.append(("t", buf[z + 8:z + 8 + l3].decode("cp1252", "ignore")))
                            elif r3 == 0x0F9F and l3 >= 4: acc.append(("h", struct.unpack_from("<I", buf, z + 8)[0]))
                            cur += acc
        elif rt == 0x03EE:  # Slide
            acc = []; texts(p + 8, p + 8 + rl, acc); slide_cont.append(acc)
    n = max(len(groups), len(slide_cont)); slides = []
    for i in range(n):
        items = []; seen = set(); head = None
        for src in ((groups[i] if i < len(groups) else []), (slide_cont[i] if i < len(slide_cont) else [])):
            for k, v in src:
                if k == "h": head = v; continue
                t = clean(v)
                if t and t not in seen: seen.add(t); items.append(("judul" if head in (0, 6) else "teks", t))
                head = None
        slides.append({"teks": items})
    # 2) gambar: pindai byte JPEG/PNG (nomor slide tidak diketahui)
    d = open(path, "rb").read(); seen = set(); imgs = []
    starts = sorted([(m.start(), "jpg") for m in re.finditer(rb"\xff\xd8\xff[\xe0\xe1\xdb]", d)] + [(m.start(), "png") for m in re.finditer(rb"\x89PNG\r\n\x1a\n", d)])
    for i, (s, ext) in enumerate(starts):
        seg = d[s:(starts[i + 1][0] if i + 1 < len(starts) else len(d))]
        e = seg.rfind(b"\xff\xd9") if ext == "jpg" else seg.find(b"IEND")
        if e < 0: continue
        seg = seg[:e + 2] if ext == "jpg" else seg[:e + 8]; h = hashlib.md5(seg).hexdigest()
        if h in seen: continue
        try: im = Image.open(io.BytesIO(seg)); im.load()
        except Exception: continue
        if im.width < 120 or im.height < 120: continue
        seen.add(h); imgs.append(("img%03d.%s" % (len(imgs) + 1, ext), seg))
    return slides, imgs

def ppt_to_pdf(path, out):
    slides, imgs = read_ppt(path); doc = fitz.open(); W, H = 960, 540
    for i, s in enumerate(slides, 1):
        pg = doc.new_page(width=W, height=H); y = 30
        jd = [t for k, t in s["teks"] if k == "judul"]; bd = [t for k, t in s["teks"] if k != "judul"]
        if jd: put_text(pg, (40, 20, W - 40, 90), jd[0], 28); y = 100
        put_text(pg, (40, y, W - 40, H - 30), "\n".join(("• " + t.replace("\n", "\n   ")) for t in bd), 18)
    for nm, blob in imgs:
        pg = doc.new_page(width=W, height=H)
        put_text(pg, (20, 6, W - 20, 30), "Lampiran gambar %s (urutan di berkas .ppt; nomor slide tidak diketahui)" % nm, 11)
        im = Image.open(io.BytesIO(blob)); r = min((W - 40) / im.width, (H - 50) / im.height)
        pg.insert_image(fitz.Rect(20, 36, 20 + im.width * r, 36 + im.height * r), stream=blob)
    try: doc.subset_fonts()
    except Exception as e: print("  (subset font gagal: %s)" % e)
    doc.save(out, garbage=3, deflate=True); doc.close()
    return len(slides), len(imgs)

# ---------------------------------------------------------------- teks per slide (markdown)
def teks_md(path, judul):
    low = path.lower(); out = ["# Teks per slide: %s\n" % judul, "Sumber: `%s`\n" % os.path.basename(path)]
    if low.endswith(".pdf"):
        d = fitz.open(path)
        for i, p in enumerate(d, 1):
            t = re.sub(r"\n{3,}", "\n\n", p.get_text().strip())
            out.append("\n## Halaman %d%s\n%s" % (i, "" if len(t) >= 40 else "  (⚠️ teks sedikit: kemungkinan slide berupa gambar; lihat visual)", t))
        return "\n".join(out), len(d)
    if low.endswith((".pptx", ".ppsx")):
        W, H, sl = read_pptx(path)
        for i, s in enumerate(sl, 1):
            body = "\n\n".join(s["teks"]); extra = ""
            if s["notes"]: extra += "\n\n> Catatan pembicara: " + s["notes"].replace("\n", " ")
            if s["peringatan"]: extra += "\n\n> ⚠️ " + "; ".join(s["peringatan"])
            out.append("\n## Slide %d%s\n%s%s" % (i, "" if body.strip() else "  (⚠️ tanpa teks: slide gambar)", body, extra))
        return "\n".join(out), len(sl)
    sl, imgs = read_ppt(path)
    for i, s in enumerate(sl, 1):
        body = "\n\n".join(("# " if k == "judul" else "") + t for k, t in s["teks"])
        out.append("\n## Slide %d%s\n%s" % (i, "" if body.strip() else "  (⚠️ tanpa teks)", body))
    out.append("\n---\n.ppt lama: %d gambar ditemukan (img001..), tanpa nomor slide. Lihat halaman lampiran di PDF." % len(imgs))
    return "\n".join(out), len(sl)

# ---------------------------------------------------------------- CLI
def _bab_sumber():
    sys.path.insert(0, os.path.join(ROOT, "build")); import bab_daftar
    return bab_daftar.BAB

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "semua"
    if cmd == "pdf":
        for f in sys.argv[2:]:
            f = f if os.path.isabs(f) else os.path.join(FOLDER, f); out = os.path.splitext(f)[0] + ".pdf"
            r = pptx_to_pdf(f, out) if f.lower().endswith((".pptx", ".ppsx")) else ppt_to_pdf(f, out)
            print(os.path.basename(f), "->", os.path.basename(out), r, "%.1f MB" % (os.path.getsize(out) / 1e6), flush=True)
    elif cmd in ("teks", "semua"):
        if cmd == "semua":
            for f in sorted(glob.glob(os.path.join(FOLDER, "*.ppt")) + glob.glob(os.path.join(FOLDER, "*.pptx")) + glob.glob(os.path.join(FOLDER, "*.ppsx"))):
                out = os.path.splitext(f)[0] + ".pdf"
                if os.path.exists(out): print("lewati (PDF sudah ada):", os.path.basename(out)); continue
                r = pptx_to_pdf(f, out) if f.lower().endswith((".pptx", ".ppsx")) else ppt_to_pdf(f, out)
                print(os.path.basename(f), "->", os.path.basename(out), r, flush=True)
        for b in _bab_sumber():
            if cmd == "teks" and len(sys.argv) > 2 and b["id"] not in sys.argv[2:]: continue
            if not b["pdf"]: print("tanpa sumber berkas (lewati teks):", b["id"]); continue
            src = os.path.join(FOLDER, b["pdf"])
            if not os.path.exists(src): print("BELUM ADA PDF:", b["pdf"]); continue
            md, n = teks_md(src, b["judul"])
            d = os.path.join(ROOT, "_ekstrak", b["id"]); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, "teks-slide.md"), "w", encoding="utf-8").write(md)
            print("teks:", b["id"], "(%d slide/halaman)" % n, flush=True)

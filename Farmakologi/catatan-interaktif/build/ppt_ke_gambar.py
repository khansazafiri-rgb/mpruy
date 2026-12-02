#!/usr/bin/env python3
"""Ubah SEMUA PPT/PPTX/PPSX dosen jadi GAMBAR (Python murni, tanpa PowerPoint/Keynote/LibreOffice).

Dua keluaran per berkas, di  _ekstrak/gambar-ppt/<slug>/ :
  slide-001.png ...   : setiap slide dirender sebagai gambar PNG (dari PDF rekonstruksi `ppt_tools.py`; warna/latar tidak dirender,
                        tetapi teks, tabel, grafik-sebagai-data dan foto/diagram ada di posisi aslinya).
  media/sNNN_k.ext    : gambar ASLI yang tertanam di slide itu (foto, diagram, kurva) dalam resolusi asli; .pptx/.ppsx tahu nomor slide pastinya.
                        .ppt lama: gambar dipindai dari byte berkas (tanpa nomor slide) -> media/img001.ext ...
  sheet-NN.png        : lembar kontak 12 slide per lembar (untuk melihat sekilas).
  INDEKS.json         : daftar slide dan media.

Pakai:
  build/.venv/bin/python build/ppt_ke_gambar.py            # semua berkas PPT di folder kuliah
  build/.venv/bin/python build/ppt_ke_gambar.py "Drug 2026.pptx" [...]
"""
import os, sys, re, io, json, glob, zipfile, hashlib, fitz
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); FOLDER = os.path.dirname(ROOT)
sys.path.insert(0, HERE)
MIN = 100; DPI = 110

def slug(name):
    s = re.sub(r"[^A-Za-z0-9]+", "-", os.path.splitext(name)[0]).strip("-").lower()
    return s[:60] or "ppt"

def media_pptx(path, out):
    z = zipfile.ZipFile(path); names = set(z.namelist()); items = []; seen = {}
    ks = sorted(int(re.findall(r"\d+", n)[0]) for n in names if re.fullmatch(r"ppt/slides/slide\d+\.xml", n))
    # urutan slide sebenarnya = urutan di presentation.xml.rels/sldIdLst
    order = ks
    try:
        pres = z.read("ppt/presentation.xml").decode("utf8", "ignore"); rels = z.read("ppt/_rels/presentation.xml.rels").decode("utf8", "ignore")
        rid2t = dict(re.findall(r'<Relationship [^>]*?Id="(rId\d+)"[^>]*?Target="([^"]+)"', rels)); rid2t.update({a: b for b, a in re.findall(r'<Relationship [^>]*?Target="([^"]+)"[^>]*?Id="(rId\d+)"', rels)})
        ids = re.findall(r'<p:sldId [^>]*?r:id="(rId\d+)"', pres)
        o = [int(re.findall(r"slide(\d+)\.xml", rid2t[i])[0]) for i in ids if i in rid2t and "slides/slide" in rid2t[i].replace("\\", "/") or (i in rid2t and "slide" in rid2t[i])]
        if o: order = o
    except Exception:
        pass
    for pos, k in enumerate(order, 1):
        rel = f"ppt/slides/_rels/slide{k}.xml.rels"
        if rel not in names: continue
        targets = re.findall(r'Target="\.\./media/([^"]+)"', z.read(rel).decode("utf8", "ignore")); n = 0
        for t in dict.fromkeys(targets):
            try: data = z.read("ppt/media/" + t)
            except KeyError: continue
            ext = t.rsplit(".", 1)[-1].lower()
            if ext in ("emf", "wmf"):
                items.append({"slide": pos, "file": None, "aviso": "gambar %s tidak bisa dirender" % ext.upper(), "asal": t}); continue
            try: im = Image.open(io.BytesIO(data)); im.load()
            except Exception: continue
            if im.width < MIN or im.height < MIN: continue
            h = hashlib.md5(data).hexdigest()
            if h in seen: items.append({"slide": pos, "file": seen[h], "duplikat": True, "w": im.width, "h": im.height}); continue
            n += 1; fn = "media/s%03d_%d.%s" % (pos, n, ext); open(os.path.join(out, fn), "wb").write(data); seen[h] = fn
            items.append({"slide": pos, "file": fn, "w": im.width, "h": im.height})
    return items

def media_ppt(path, out):
    import ppt_tools
    _, imgs = ppt_tools.read_ppt(path); items = []
    for nm, blob in imgs:
        open(os.path.join(out, "media", nm), "wb").write(blob); im = Image.open(io.BytesIO(blob))
        items.append({"slide": None, "file": "media/" + nm, "w": im.width, "h": im.height, "catatan": ".ppt lama: nomor slide tidak diketahui"})
    return items

def proses(path):
    import ppt_tools
    pdf = os.path.splitext(path)[0] + ".pdf"
    if not os.path.exists(pdf):
        r = ppt_tools.pptx_to_pdf(path, pdf) if path.lower().endswith((".pptx", ".ppsx")) else ppt_tools.ppt_to_pdf(path, pdf)
    out = os.path.join(ROOT, "_ekstrak", "gambar-ppt", slug(os.path.basename(path))); os.makedirs(os.path.join(out, "media"), exist_ok=True)
    d = fitz.open(pdf); paths = []
    for i, p in enumerate(d, 1):
        f = os.path.join(out, "slide-%03d.png" % i); p.get_pixmap(dpi=DPI).save(f); paths.append(f)
    tw, cols, per = 440, 4, 12
    for s in range(0, len(paths), per):
        chunk = paths[s:s + per]; rows = (len(chunk) + cols - 1) // cols; ims = [Image.open(f).convert("RGB") for f in chunk]
        th = int(tw * ims[0].height / ims[0].width); sheet = Image.new("RGB", (cols * tw, rows * (th + 18)), "white"); dr = ImageDraw.Draw(sheet)
        for j, im in enumerate(ims):
            im.thumbnail((tw - 4, th)); x = (j % cols) * tw; y = (j // cols) * (th + 18); sheet.paste(im, (x + 2, y + 16)); dr.text((x + 4, y + 2), "SLIDE %d" % (s + j + 1), fill="red")
        sheet.save(os.path.join(out, "sheet-%02d.png" % (s // per + 1)))
    med = media_pptx(path, out) if path.lower().endswith((".pptx", ".ppsx")) else media_ppt(path, out)
    json.dump({"berkas": os.path.basename(path), "pdf": os.path.basename(pdf), "slide": len(d), "dpi": DPI, "media": med,
               "peringatan": "slide dirender dari PDF rekonstruksi: warna/latar tidak ikut; media/ berisi gambar asli resolusi penuh"},
              open(os.path.join(out, "INDEKS.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return len(d), len([m for m in med if m.get("file")])

if __name__ == "__main__":
    fs = [a if os.path.isabs(a) else os.path.join(FOLDER, a) for a in sys.argv[1:]] or sorted(
        glob.glob(os.path.join(FOLDER, "*.ppt")) + glob.glob(os.path.join(FOLDER, "*.pptx")) + glob.glob(os.path.join(FOLDER, "*.ppsx")))
    for f in fs:
        n, m = proses(f); print("%-55s slide=%3d  gambar-asli=%3d  -> _ekstrak/gambar-ppt/%s" % (os.path.basename(f)[:55], n, m, slug(os.path.basename(f))), flush=True)

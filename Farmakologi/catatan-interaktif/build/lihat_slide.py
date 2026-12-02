#!/usr/bin/env python3
"""Lihat slide sebagai gambar (untuk slide yang teksnya sedikit/berupa gambar, atau memilih gambar @img).
Pakai:  build/.venv/bin/python build/lihat_slide.py <id-bab> <halaman> [<halaman> ...]     (rentang boleh: 5-12)
        build/.venv/bin/python build/lihat_slide.py <id-bab> semua                         (lembar kontak seluruh slide, 12 per lembar)
Keluaran: _ekstrak/_lihat/<id-bab>-<n>.png (lembar kontak berlabel nomor halaman). Buka PNG itu dengan tool baca gambar.
Opsi: --dpi=70 (default 55; naikkan untuk membaca teks kecil), --kolom=3"""
import sys, os, fitz
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
from bab_daftar import BAB
args = [a for a in sys.argv[1:] if not a.startswith("--")]; opt = dict(a[2:].split("=") for a in sys.argv[1:] if a.startswith("--") and "=" in a)
b = next(x for x in BAB if x["id"] == args[0]); d = fitz.open(os.path.join(os.path.dirname(ROOT), b["pdf"]))
pages = []
for a in args[1:]:
    if a == "semua": pages = list(range(1, len(d) + 1))
    elif "-" in a: x, y = a.split("-"); pages += range(int(x), int(y) + 1)
    else: pages.append(int(a))
dpi = int(opt.get("dpi", 55)); cols = int(opt.get("kolom", 3)); per = 12; out = os.path.join(ROOT, "_ekstrak", "_lihat"); os.makedirs(out, exist_ok=True)
for k in range(0, len(pages), per):
    ims = []
    for p in pages[k:k + per]:
        pm = d[p - 1].get_pixmap(dpi=dpi); im = Image.frombytes("RGB", (pm.width, pm.height), pm.samples)
        c = Image.new("RGB", (im.width + 4, im.height + 20), (235, 235, 235)); c.paste(im, (2, 18)); ImageDraw.Draw(c).text((6, 3), "hal %d" % p, fill=(200, 0, 0)); ims.append(c)
    w, h = max(i.width for i in ims), max(i.height for i in ims); rows = (len(ims) + cols - 1) // cols
    sh = Image.new("RGB", (w * cols, h * rows), "white")
    for i, c in enumerate(ims): sh.paste(c, ((i % cols) * w, (i // cols) * h))
    f = os.path.join(out, "%s-%d.png" % (b["id"], k // per + 1)); sh.save(f); print(f, "(halaman %d-%d)" % (pages[k], pages[min(k + per, len(pages)) - 1]))

#!/usr/bin/env python3
"""Buat pdf-per-bab/NN-<id>.pdf untuk SEMUA bab: menggabungkan berkas dosen (dan potongan bab Katzung bila perlu) sesuai field `sumber`
di bab_daftar.py, supaya nomor halaman PDF = nomor slide yang dipakai bab.md (s=, @img, total=). Aman diulang.
Tulis juga pdf-per-bab/PETA_SLIDE.md (halaman PDF bab -> berkas/halaman asal)."""
import os, sys, fitz
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); F = os.path.dirname(ROOT); OUT = os.path.join(F, "pdf-per-bab")
sys.path.insert(0, HERE)
from bab_daftar import BAB, KATZUNG, DUA_SLIDE
import json
os.makedirs(OUT, exist_ok=True); cache = {}; PETA_JSON = {}
def tambah(out, d, a, z, dua):
    """Salin halaman a..z. Bila `dua`: berkas handout 2 slide per halaman (gambar) dipecah: SETIAP SLIDE jadi satu halaman 16:9 (gambar), supaya nomor halaman = nomor slide."""
    if not dua: out.insert_pdf(d, from_page=a - 1, to_page=z - 1); return z - a + 1
    n = 0
    for i in range(a - 1, z):
        pg = d[i]; W, H = pg.rect.width, pg.rect.height
        # satu slide bisa terdiri dari beberapa potongan gambar: gabungkan potongan yang tengahnya di paruh atas / paruh bawah halaman
        big = [fitz.Rect(x["bbox"]) & pg.rect for x in pg.get_image_info() if x["bbox"][2] - x["bbox"][0] > 0.3 * W]
        boxes = []
        for half in (lambda r: (r.y0 + r.y1) / 2 < H / 2, lambda r: (r.y0 + r.y1) / 2 >= H / 2):
            grp = [r for r in big if half(r)]
            if grp:
                u = grp[0]
                for r in grp[1:]: u |= r
                boxes.append(u)
        if not boxes: boxes = [fitz.Rect(.10 * W, .10 * H, .90 * W, .46 * H), fitz.Rect(.10 * W, .55 * H, .90 * W, .91 * H)]
        for r in boxes:
            pm = pg.get_pixmap(dpi=int(min(260, 1400 / r.width * 72)), clip=r)
            np_ = out.new_page(width=960, height=960 * r.height / r.width); np_.insert_image(np_.rect, pixmap=pm); n += 1
    return n
def op(p):
    if p not in cache: cache[p] = fitz.open(p)
    return cache[p]
peta = ["# Peta halaman PDF per bab -> berkas asal\n", "Halaman PDF bab = nomor slide di bab.md. `wajib` = jumlah halaman pertama yang berasal dari SLIDE DOSEN dan wajib tercakup (= `total=` di header bab.md); halaman sesudahnya = buku Katzung (rujukan, tidak wajib tercakup semua).\n"]
bad = []
for b in BAB:
    if not b["sumber"]: peta.append("\n## %02d %s (%s)\nTANPA sumber berkas.\n" % (b["no"], b["id"], b["ujian"])); continue
    out = fitz.open(); pos = 1; wajib = 0
    peta += ["\n## %02d %s (%s) -> %s (wajib=%d)\n" % (b["no"], b["id"], b["ujian"], os.path.basename(b["pdf"]), b["wajib"]), "| halaman PDF bab | berkas asal | halaman asal |", "|---|---|---|"]
    for src, a, z in b["sumber"]:
        p = src if os.path.isabs(src) else os.path.join(F, src)
        if not os.path.exists(p): bad.append((b["id"], src)); continue
        d = op(p); z = z or len(d); dua = os.path.basename(p) in DUA_SLIDE; n = tambah(out, d, a, z, dua)
        peta.append("| %d-%d | %s%s | %d-%d |" % (pos, pos + n - 1, "Katzung 14e (buku)" if p == KATZUNG else os.path.basename(src), " (handout 2 slide/hal dipecah jadi 1 slide/hal; teks tidak ada, lihat sebagai gambar)" if dua else "", a, z)); pos += n
        if p != KATZUNG: wajib += n
    out.save(os.path.join(F, b["pdf"]), garbage=3, deflate=True); n = len(out); out.close(); PETA_JSON[b["id"]] = {"halaman": n, "wajib": wajib}
    print("%02d %-34s %3d halaman (slide dosen wajib=%d)" % (b["no"], b["id"], n, wajib), flush=True)
json.dump(PETA_JSON, open(os.path.join(HERE, "peta.json"), "w"), indent=1)
open(os.path.join(OUT, "PETA_SLIDE.md"), "w", encoding="utf-8").write("\n".join(peta) + "\n")
if bad: print("BERKAS TIDAK ADA:", bad); sys.exit(1)

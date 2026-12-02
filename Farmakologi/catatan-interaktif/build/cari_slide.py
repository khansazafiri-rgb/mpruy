#!/usr/bin/env python3
"""Cari kata kunci di _ekstrak/<bab>/teks-slide.md. Pakai: cari_slide.py <bab> kata1 kata2 ... [--n=8]  (cetak halaman + potongan)"""
import sys, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bab = sys.argv[1]; n = int(next((a[4:] for a in sys.argv if a.startswith("--n=")), 8)); kws = [a for a in sys.argv[2:] if not a.startswith("--")]
t = open(os.path.join(R, "_ekstrak", bab, "teks-slide.md"), encoding="utf-8").read()
pages = re.split(r"(?m)^## (?:Halaman|Slide) ", t)[1:]; c = 0
for p in pages:
    num = p.split()[0]; body = p.split("\n", 1)[1] if "\n" in p else ""
    for kw in kws:
        for m in re.finditer(kw, body, re.I):
            s = max(0, m.start() - 110); e = min(len(body), m.end() + 170); print("[hal %s] ...%s..." % (num, re.sub(r"\s+", " ", body[s:e]))); c += 1
            break
        if c >= n: break
    if c >= n: break

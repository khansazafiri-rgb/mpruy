#!/usr/bin/env python3
"""Cetak soal satu/lebih bab secara ringkas untuk QC kunci: nomor, tipe, stem, opsi, kunci, pembahasan (dipotong).
Pakai: build/.venv/bin/python build/tampil_soal.py <id-bab> [<id-bab> ...] [--pj=260]"""
import sys, os, json, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pj = int(next((a[5:] for a in sys.argv if a.startswith("--pj=")), 260))
for bid in [a for a in sys.argv[1:] if not a.startswith("--")]:
    f = glob.glob(os.path.join(R, "content/soal", "*-%s.json" % bid))[0]; d = json.load(open(f, encoding="utf-8"))
    print("=== %s (%d soal)" % (bid, d["jumlah"]))
    for q in d["soal"]:
        print("#%d [%s] %s" % (q["nomorAsli"], q["tipe"], q["stem"].replace("\n", " / ")))
        for k, v in q["opsi"].items(): print("   %s%s %s" % ("*" if k == q["kunci"] else " ", k, v.replace("\n", " ")))
        print("   >> %s" % q["pembahasan"]["benar"][:pj].replace("\n", " "))

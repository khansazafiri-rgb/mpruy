#!/usr/bin/env python3
"""Cetak ringkas soal satu bab untuk QC kunci. Pakai: qc_cetak.py <id-bab> [dari] [sampai]  (nomor urut dalam file, 1-based)"""
import sys, os, json, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
f = glob.glob(os.path.join(R, "content/soal", "*-%s.json" % sys.argv[1]))[0]; d = json.load(open(f, encoding="utf-8"))
a = int(sys.argv[2]) if len(sys.argv) > 2 else 1; z = int(sys.argv[3]) if len(sys.argv) > 3 else len(d["soal"])
for q in d["soal"][a - 1:z]:
    o = " ".join("%s%s.%s" % ("*" if k == q["kunci"] else "", k, v.replace("\n", " ")) for k, v in q["opsi"].items())
    print("#%d [%s] %s || %s%s" % (q["nomorAsli"], q["tipe"][:2], q["stem"].replace("\n", " "), o, ("  >>KUNCITEKS: " + q["pembahasan"]["benar"]) if not q["opsi"] else ""))

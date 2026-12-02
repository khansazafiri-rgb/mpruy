#!/usr/bin/env python3
"""Simpan hasil QC kunci ke build/qc_kunci.json.
Pakai: qc_simpan.py <id-bab> 'nomor|verdict|catatan|usulan' ...   (verdict: setuju-catatan | cek-slide | meragukan | salah ; soal yang tidak disebut = setuju)
       qc_simpan.py <id-bab> --kosong     (bab sudah diperiksa, tidak ada catatan)
nomor = nomorAsli di bab itu. 'salah' = kunci jelas salah menurut penalaran/slide (kunci TIDAK diubah; usulan dicatat)."""
import sys, os, json
f = os.path.join(os.path.dirname(os.path.abspath(__file__)), "qc_kunci.json")
d = json.load(open(f, encoding="utf-8")) if os.path.exists(f) else {"diperiksa": [], "catatan": {}}
bid = sys.argv[1]
if bid not in d["diperiksa"]: d["diperiksa"].append(bid)
for a in sys.argv[2:]:
    if a == "--kosong": continue
    n, v, c, *u = a.split("|"); d["catatan"]["%s-%03d" % (bid, int(n))] = {"bab": bid, "n": int(n), "v": v, "c": c, "usul": (u[0] if u else "")}
json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(bid, "disimpan;", len(d["diperiksa"]), "bab diperiksa,", len(d["catatan"]), "catatan")

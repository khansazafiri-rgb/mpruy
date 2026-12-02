#!/usr/bin/env python3
"""Terapkan hasil QC kunci (build/qc_kunci.json + build/qc_terv.json) ke content/soal/*.json dan tulis content/soal/QC_KUNCI_LAPORAN.md. Idempotent.
Per soal -> field qcKunci {hasil, catatan, usulan}; status_kunci:
  terverifikasi-sumber : kunci cocok dengan slide dosen (sumber disebut di qc_terv.json: {"<id soal>": "slide X hal N ..."})
  dari-pengguna        : kunci masuk akal secara medis, belum dicocokkan ke slide (default)
  disimpulkan          : perlu dicek ke slide  -> lencana 'kunci belum terverifikasi'
  meragukan            : soal ambigu/rusak atau kunci patut dipertanyakan (termasuk verdict 'salah') -> lencana 'soal meragukan'
Kunci (field 'kunci') TIDAK diubah; usulan hanya dicatat."""
import json, glob, os, collections
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = os.path.join(R, "build")
Q = json.load(open(os.path.join(B, "qc_kunci.json"), encoding="utf-8"))["catatan"]
TV = os.path.join(B, "qc_terv.json"); TERV = json.load(open(TV, encoding="utf-8")) if os.path.exists(TV) else {}
TAG = " | QC kunci 2026-12-02 (Claude): "; lap = collections.defaultdict(list); cnt = collections.Counter()
for f in sorted(glob.glob(os.path.join(R, "content/soal/[0-9]*.json"))):
    d = json.load(open(f, encoding="utf-8"))
    for q in d["soal"]:
        q["sumberKunci"] = q["sumberKunci"].split(TAG)[0]; q.pop("qcKunci", None)
        if q.get("catatan") and q["catatan"].startswith("[QC kunci]"): q.pop("catatan")
        e = Q.get(q["id"]); hasil, cat, us = "setuju", "", ""
        if e: hasil, cat, us = e["v"], e["c"], e.get("usul", "")
        status = q["status_kunci"] if q["status_kunci"] == "meragukan" and q["tipe"] == "short" and hasil == "setuju" else "dari-pengguna"
        if hasil in ("meragukan", "salah"): status = "meragukan"
        elif hasil == "cek-slide": status = "disimpulkan"
        if q["id"] in TERV and hasil in ("setuju", "setuju-catatan"):
            status = "terverifikasi-sumber"; q["sumberKunci"] += TAG + "cocok dengan " + TERV[q["id"]]
        elif hasil == "setuju": q["sumberKunci"] += TAG + "kunci sesuai penalaran farmakologi; belum dicocokkan dengan slide dosen"
        else: q["sumberKunci"] += TAG + {"setuju-catatan": "kunci sesuai, ada catatan", "cek-slide": "perlu dicek ke slide", "meragukan": "meragukan", "salah": "kunci kemungkinan salah"}[hasil]
        q["status_kunci"] = status; q["qcKunci"] = {"hasil": hasil, "catatan": cat, "usulan": us, "diperiksa": "2026-12-02"}
        if cat: q["catatan"] = "[QC kunci] " + cat + ((" Usulan kunci: " + us + ".") if us else "")
        cnt[status] += 1; cnt["hasil:" + hasil] += 1
        if hasil != "setuju": lap[hasil].append((d["bab"], q["nomorAsli"], q["kunci"] or "-", cat, us))
    json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
rep = ["# QC kunci jawaban soal Farmakologi (UTB + UAB), Claude, 2026-12-02\n",
       "**Metode**: tiap soal dibaca bersama kunci dari file skimming, dinilai dengan penalaran farmakologi baku (Katzung 14e dan isi slide dosen), dan soal yang dicurigai dicocokkan dengan teks slide di `_ekstrak/<bab>/teks-slide.md`. Kunci (`kunci`) **tidak diubah**; usulan hanya dicatat. Kunci skimming tidak punya pembahasan.\n",
       "**Hasil**: " + ", ".join("%s %d" % (k, v) for k, v in sorted(cnt.items()) if not k.startswith("hasil:")) + " | verdict: " + ", ".join("%s %d" % (k[6:], v) for k, v in sorted(cnt.items()) if k.startswith("hasil:")) + "\n"]
for h, jud in (("salah", "Kunci kemungkinan SALAH (periksa dulu)"), ("meragukan", "Soal meragukan / ambigu / rusak"), ("cek-slide", "Perlu dicek ke slide dosen"), ("setuju-catatan", "Kunci sesuai, ada catatan")):
    if lap[h]:
        rep += ["\n## %s (%d)\n" % (jud, len(lap[h])), "| bab | # | kunci | catatan | usulan |", "|---|---|---|---|---|"]
        rep += ["| %s | %d | %s | %s | %s |" % (b, n, k, c.replace("|", "/"), u or "-") for b, n, k, c, u in lap[h]]
open(os.path.join(R, "content/soal/QC_KUNCI_LAPORAN.md"), "w", encoding="utf-8").write("\n".join(rep) + "\n")
print("terapkan selesai;", dict(cnt))

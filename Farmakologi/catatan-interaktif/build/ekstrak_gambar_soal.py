#!/usr/bin/env python3
"""Ekstrak gambar yang tertanam di sel Excel tabulasi (soal berupa gambar) -> sumber/gambar-soal-<ujian>/<kolom>-baris<N>.<ext> + INDEKS.json
(kolom = huruf kolom Excel + nama topik; baris = baris Excel; soal tetangga di kolom yang sama ikut dicatat supaya mudah dipasangkan)."""
import os, sys, json, re, io, openpyxl
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
for f, tag, hr in [("Tabulasi Farmakologi UTB 2026.xlsx", "utb", 4), ("Tabulasi UAB faramako.xlsx", "uab", 2)]:
    ws = openpyxl.load_workbook(os.path.join(ROOT, "sumber", f)).active; imgs = getattr(ws, "_images", []); out = os.path.join(ROOT, "sumber", "gambar-soal-" + tag)
    if not imgs: print(f, ": tidak ada gambar"); continue
    os.makedirs(out, exist_ok=True); idx = []
    for k, im in enumerate(imgs, 1):
        c, r = im.anchor._from.col + 1, im.anchor._from.row + 1; col = openpyxl.utils.get_column_letter(c); topik = str(ws.cell(row=hr, column=c).value or "").strip()
        data = im._data(); ext = (im.format or "png").lower(); fn = "%s-baris%03d-%d.%s" % (col, r, k, ext); open(os.path.join(out, fn), "wb").write(data)
        near = {}
        for rr in (r - 2, r - 1, r, r + 1, r + 2):
            v = ws.cell(row=rr, column=c).value
            if v: near[rr] = str(v).replace("\n", " ")[:90]
        idx.append({"file": fn, "kolom": col, "topik": topik, "baris": r, "tetanggaSel": near})
    json.dump(idx, open(os.path.join(out, "INDEKS.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f, ":", len(idx), "gambar ->", out)
    for x in idx: print("  ", x["file"], x["topik"][:34], "| sel dekat:", list(x["tetanggaSel"].values())[:1])

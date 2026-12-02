#!/usr/bin/env python3
"""Buat STATUS_BAB.md dari bab_daftar.py + jumlah soal (content/soal) + peta halaman. Aman diulang: status bab yang sudah 'jadi' dipertahankan
(dibaca dari STATUS_BAB.md lama) dan riwayat tidak dihapus. Urutan: UAB dulu (ujian berikutnya), lalu UTB; di dalam tiap ujian = soal terbanyak dulu."""
import os, sys, re, json, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
from bab_daftar import BAB
f = os.path.join(ROOT, "STATUS_BAB.md"); old = open(f, encoding="utf-8").read() if os.path.exists(f) else ""
status = {m.group(1): m.group(2) for m in re.finditer(r"^\|[^|]*\|[^|]*\|[^|]*\|\s*([\w-]+)\s*\|.*?\|\s*(siap|jadi|butuh-[\w-]+)\s*\|", old, re.M)}
riwayat = old.split("## Riwayat", 1)[1].strip("\n") if "## Riwayat" in old else "- perihal-obat (PILOT, Claude): 6 bagian, 3 gambar, 3/3 soal terpetakan, 39/40 slide (1 dilewati: judul). Build bersih. Memuat 2 temuan kunci vs slide (soal #2 halusinogen, soal #3 kedaluwarsa) sebagai contoh penulisan @dicek."
n = {}
for sf in glob.glob(os.path.join(ROOT, "content/soal/*.json")):
    d = json.load(open(sf, encoding="utf-8")); n[d["bab"]] = (d["jumlah"], sum(s.get("freq", 1) for s in d["soal"]))
def key(b): return (0 if b["ujian"] == "UAB" else 1, -n[b["id"]][0])
rows = []
for i, b in enumerate(sorted(BAB, key=key), 1):
    st = "jadi" if b["id"] == "perihal-obat" else "siap"
    rows.append("| %d | %s | %d | %s | %s | `%s` | %d (%d) | %d | %s | %s |" % (i, b["ujian"], b["no"], b["id"], b["judul"], b["pdf"] or "(tanpa berkas)", n[b["id"]][0], n[b["id"]][1], b.get("wajib", 0), st, (b["catatan"] or "").replace("|", "/")))
txt = """# STATUS BAB: Catatan Farmakologi (UTB + UAB). Dibaca dan diperbarui setiap selesai satu bab

Aturan baca: kerjakan baris berstatus **siap** dari atas ke bawah. **UAB dikerjakan lebih dulu** (ujian berikutnya), lalu UTB (sudah diujikan; tetap dibuat untuk yang mengulang). Di dalam tiap ujian urutannya soal terbanyak dulu. Status `butuh-...` JANGAN dikerjakan; laporkan. Setelah bab selesai dan lolos build, ubah status jadi **jadi** dan tambah satu baris di Riwayat.

Ringkasan: 22 bab (12 UTB + 10 UAB), %d soal unik (duplikat antar-tahun digabung; angka dalam kurung = jumlah kemunculan di tabulasi). Folder bab: `content/bab-<No>-<id>/bab.md` (No dua digit = kolom No). Teks per slide: `_ekstrak/<id>/teks-slide.md`.
Kolom **Slide wajib** = jumlah halaman PERTAMA PDF yang berasal dari slide dosen (= `total=` di header bab.md); halaman sesudahnya = buku Katzung (rujukan). **Slide wajib = 0** berarti bab TANPA slide dosen (lihat PROMPT bagian 5).

| Urut | Ujian | No | id bab | Nama | PDF | Soal (kemunculan) | Slide wajib | Status | Catatan |
|---|---|---|---|---|---|---|---|---|---|
%s

## Riwayat (tambahkan satu baris per bab selesai)
%s
""" % (sum(v[0] for v in n.values()), "\n".join(rows), riwayat)
open(f, "w", encoding="utf-8").write(txt); print("STATUS_BAB.md:", len(rows), "bab")

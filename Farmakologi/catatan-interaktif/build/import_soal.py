#!/usr/bin/env python3
"""Impor soal Farmakologi: file skimming HTML (kunci dari pengguna; memuat soal UTB kode A-L dan UAB kode M-V) -> content/soal/NN-<id-bab>.json (satu file per bab, 22 file)
+ gambar soal (base64 di HTML) -> assets/soal/<id>.png.
Pakai:  build/.venv/bin/python build/import_soal.py [sumber/skimming_...html]
Aturan:
  * Bab = field `kode` di bab_daftar.py (huruf topik skimming). Nomor soal (`nomorAsli`) = nomor di tabulasi, unik DI DALAM bab (bukan global).
  * Duplikat antar-tahun (isDup=true di skimming) TIDAK diimpor; soal aslinya membawa `freq` (berapa kali muncul) dan `idDuplikat`.
    Penekanan 🔴🟡🟢 di build.py dihitung dari jumlah freq.
  * Kunci dipakai apa adanya (status_kunci='dari-pengguna'), kecuali: kunci kosong / teks jawaban berisi catatan 'tidak terlampir/tidak lengkap' -> tipe 'short' (tanpa pilihan; pilihan dipindah ke teks soal) dan status 'meragukan'.
  * Menjalankan ulang MENIMPA field dasar tetapi mempertahankan 'subtopik', 'tautanBagian', 'pembahasan.opsi', 'qc', 'catatan' yang sudah ada."""
import json, sys, os, re, glob, base64, collections
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
from bab_daftar import BAB
html = sys.argv[1] if len(sys.argv) > 1 else glob.glob(os.path.join(ROOT, "sumber", "skimming*.html"))[0]
src = open(html, encoding="utf-8").read()
def grab(name):
    i = src.index("const " + name + " =") + len("const " + name + " =")
    return json.JSONDecoder().raw_decode(src[i:].lstrip())[0]
Q = grab("QUESTIONS"); IMG = grab("IMAGES")
by_kode = {b["kode"]: b for b in BAB}
assert {q["code"] for q in Q} == set(by_kode), {q["code"] for q in Q} ^ set(by_kode)
norm = lambda t: re.sub(r"\W+", "", t.lower())
RAGU = re.compile(r"tidak (terlampir|tercantum|ada di opsi|lengkap)|belum (ada|lengkap)|lupa", re.I)
old = {}
for sf in glob.glob(os.path.join(ROOT, "content/soal/*.json")):
    for x in json.load(open(sf, encoding="utf-8"))["soal"]: old[x["id"]] = x
os.makedirs(os.path.join(ROOT, "assets/soal"), exist_ok=True)
L = "ABCDE"; out = collections.defaultdict(list); dups = collections.defaultdict(list); skipped = 0
# kelompokkan duplikat ke soal pertama dalam topik yang sama
first = {}
for q in Q:
    k = (q["code"], norm(q["stem"]))
    if q["isDup"] and k in first: dups[first[k]["id"]].append(q["id"]); skipped += 1; continue
    first.setdefault(k, q)
    b = by_kode[q["code"]]; num = q["num"]; sid = "%s-%03d" % (b["id"], num)
    stem = re.sub(r"\s+", " ", q["stem"]).strip(); letters = [o[0].upper() for o in q["opts"]]
    ans = (q.get("ans") or "").upper(); ok = ans in letters and bool(ans)
    tipe = "sebab_akibat" if re.search(r"\bSEBAB\b", stem) else ("1234" if re.search(r"\(1\)", stem) and re.search(r"\(2\)", stem) and any(re.match(r"\(?\d\)?[,\s]", o[1]) for o in q["opts"]) else "mcq")
    s = {"id": sid, "bab": b["id"], "ujian": b["ujian"], "nomorAsli": num, "kodeSkimming": q["id"], "tipe": tipe, "subtopik": None, "stem": stem,
         "opsi": {L[i]: o[1] for i, o in enumerate(q["opts"][:5])}, "kunci": ans if ok else "", "status_kunci": "dari-pengguna",
         "sumberKunci": "Kunci dari file skimming pengguna (skimming_cepat_tabulasi_farmakologi_utb_2026.html); belum dicocokkan dengan slide dosen",
         "pembahasan": {"benar": ("Jawaban: " + q["ansText"]) if q.get("ansText") else "", "opsi": {}}, "tautanBagian": None, "freq": q.get("freq", 1), "idDuplikat": []}
    if not ok:   # tanpa kunci huruf yang valid: jadikan soal 'short' (pilihan ditempel ke teks soal)
        s["tipe"] = "short"; s["status_kunci"] = "meragukan"
        if s["opsi"]: s["stem"] += "  [Pilihan di tabulasi: " + "; ".join("%s. %s" % (k, v) for k, v in s["opsi"].items()) + "]"
        s["opsi"] = {}
        s["catatanSoal"] = "Kunci berupa teks bebas (tidak cocok dengan satu pilihan huruf): " + (q.get("ansText") or "(kosong)")
    elif RAGU.search(q.get("ansText", "")):
        s["status_kunci"] = "meragukan"; s["catatanSoal"] = "Catatan pada kunci: " + q["ansText"]
    img = q.get("img")
    if img and img in IMG:
        fn = "assets/soal/%s.png" % sid; open(os.path.join(ROOT, fn), "wb").write(base64.b64decode(IMG[img].split(",", 1)[1])); s["gambar"] = fn
    o = old.get(sid)
    if o:
        for k in ("subtopik", "tautanBagian", "status_kunci", "sumberKunci", "catatan", "qc", "qcKunci"):
            if o.get(k) is not None: s[k] = o[k]
        if o["pembahasan"].get("opsi"): s["pembahasan"]["opsi"] = o["pembahasan"]["opsi"]
    out[b["id"]].append(s)
for sid_, ids in dups.items():
    for lst in out.values():
        for s in lst:
            if s["id"] == sid_: s["idDuplikat"] = ids
os.makedirs(os.path.join(ROOT, "content/soal"), exist_ok=True)
for b in BAB:
    xs = sorted(out[b["id"]], key=lambda s: s["nomorAsli"])
    json.dump({"bab": b["id"], "ujian": b["ujian"], "judul": b["judul"], "jumlah": len(xs), "soal": xs}, open(os.path.join(ROOT, "content/soal", "%02d-%s.json" % (b["no"], b["id"])), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
tot = sum(len(v) for v in out.values())
print(tot, "soal unik ->", len(BAB), "file; duplikat dilewati:", skipped, "; total di HTML:", len(Q))
for b in BAB:
    xs = out[b["id"]]; print("%02d %-4s %-34s %3d soal  (freq=%d, short=%d, meragukan=%d)" % (b["no"], b["ujian"], b["id"], len(xs), sum(s["freq"] for s in xs), sum(s["tipe"] == "short" for s in xs), sum(s["status_kunci"] == "meragukan" for s in xs)))

#!/usr/bin/env python3
"""Format ringkas bab: content/<folder>/bab.md  ->  bab.json + <bagian>.json + gambar.json + glosarium-<id>.json + assets/<id>/*.webp
Pakai (butuh PyMuPDF/Pillow): venv/bin/python build/chapter.py content/bab-04-tissue-repair
Sintaks (satu baris = satu perintah; baris biasa = isi 'standar' dalam markdown):
  # id=.. | no=.. | judul=.. | judulId=.. | pdf=file.pdf | total=N | skip=1:judul;2:daftar pustaka | kolom=nama kolom tabulasi
  @pembuka bagianId | pertanyaan
  ## id | Judul | s=3-7,9 | q=72,73          (s = slide tercakup, q = nomor soal tabulasi yang dibahas bagian ini)
  ? pemicu              ~ paragraf 'Dari nol'      @r poin ringkas
  @img 25 | caption | lihat     atau  @img 25:x0,y0,x1,y1 | caption   (crop fraksi halaman)
  @rantai  (baris: '- langkah | kenapa'  atau '- tanya ?? langkah | kenapa'; diakhiri baris kosong)
  @tabel Judul  (baris: 'a | b | c', baris pertama = header; diakhiri baris kosong)
  @kotak intuisi|mikroskop|klinis|ujian|cek: teks      @cek tanya || jawab      @kartu depan || belakang
  @g kunci | Istilah | arti     @tautan bab#bagian, bab2      @dicek teks
"""
import sys, os, re, json
FD = sys.argv[1].rstrip("/"); ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FD = FD if os.path.isabs(FD) else os.path.join(ROOT, FD)
lines = open(os.path.join(FD, "bab.md"), encoding="utf-8").read().split("\n")

def kv(s):
    o = {}
    for part in s.split("|"):
        if "=" in part: k, v = part.split("=", 1); o[k.strip()] = v.strip()
    return o
def slides(s):
    o = []
    for p in s.split(","):
        p = p.strip()
        if not p: continue
        if "-" in p: a, b = p.split("-"); o += list(range(int(a), int(b) + 1))
        else: o.append(int(p))
    return o

bab = {}; sections = []; reg = {}; gloss = []; cur = None; i = 0; pembuka = None
def new_sec(id_, judul, opt):
    return {"id": id_, "judul": judul, "slides": slides(opt.get("s", "")), "soal": [int(x) for x in opt.get("q", "").split(",") if x.strip()],
            "_std": [], "dariNol": [], "ringkas": [], "rantai": [], "tabel": [], "kotak": [], "cekDiri": [], "flashcard": [], "istilah": [], "tautan": [], "perluDicek": [], "pemicu": ""}
def block(i, cond):
    out = []
    while i < len(lines) and lines[i].strip() and cond(lines[i].strip()): out.append(lines[i].strip()); i += 1
    return out, i
while i < len(lines):
    ln = lines[i]; i += 1
    if ln.startswith("# "): bab = kv(ln[2:]); continue
    if ln.startswith("## "):
        p = [x.strip() for x in ln[3:].split("|")]; cur = new_sec(p[0], p[1], kv("|".join(p[2:]))); sections.append(cur); continue
    if ln.startswith("@pembuka"):
        a, q = ln[8:].split("|", 1); pembuka = {"pertanyaan": q.strip(), "jawabanDiBagian": a.strip()}; continue
    if cur is None: continue
    if ln.startswith("? "): cur["pemicu"] = ln[2:].strip()
    elif ln.startswith("~ "):
        (cur["_std"] if cur["_std"] else cur["dariNol"]).append(ln[2:].strip())
    elif ln.startswith("@r "): cur["ringkas"].append(ln[3:].strip())
    elif ln.startswith("@img "):
        p = [x.strip() for x in ln[5:].split("|")]; sl = p[0]; clip = None
        if sl.startswith("src:"):   # gambar dari berkas hasil extract_ppt_images.py (_ekstrak/<id-bab>/<nama>)
            nm = sl[4:].strip(); mm = re.match(r"s(\d+)_", nm); gid = "x" + re.sub(r"\W", "", os.path.splitext(nm)[0])
            reg[gid] = {"src": nm, "slide": int(mm.group(1)) if mm else "tanpa nomor", "clip": None, "alt": p[1], "caption": p[1], "lihat": p[2] if len(p) > 2 else ""}
            cur["_std"].append("{{img:%s}}" % gid); continue
        if ":" in sl: sl, c = sl.split(":"); clip = [float(x) for x in c.split(",")]
        gid = f"s{sl}" + ("c" if clip else ""); reg[gid] = {"slide": int(sl), "clip": clip, "alt": p[1], "caption": p[1], "lihat": p[2] if len(p) > 2 else ""}
        cur["_std"].append("{{img:%s}}" % gid)
    elif ln.startswith("@rantai"):
        b, i = block(i, lambda x: x.startswith("- ")); steps = []
        for x in b:
            x = x.lstrip("- ").strip(); tanya = None
            if "??" in x: tanya, x = [y.strip() for y in x.split("??", 1)]
            l, _, k = x.partition("|"); st = {"langkah": l.strip(), "kenapa": k.strip()}
            if tanya: st["tanya"] = tanya
            steps.append(st)
        cur["rantai"] = steps; cur["_std"].append("{{rantai:0}}")
    elif ln.startswith("@tabel"):
        b, i = block(i, lambda x: "|" in x and not x.startswith("@")); rows = [[c.strip() for c in r.split("|")] for r in b]
        cur["tabel"].append({"judul": ln[6:].strip(), "kolom": rows[0], "baris": rows[1:]}); cur["_std"].append("{{tabel:%d}}" % (len(cur["tabel"]) - 1))
    elif ln.startswith("@kotak"):
        j, _, t = ln[6:].partition(":"); cur["kotak"].append({"jenis": j.strip(), "isi": t.strip()}); cur["_std"].append("{{kotak:%d}}" % (len(cur["kotak"]) - 1))
    elif ln.startswith("@viz "):   # visual interaktif: spesifikasi di content/visual/<id>.json
        vid = ln[5:].strip().split("|")[0].strip(); cur.setdefault("_viz", []).append(vid); cur["_std"].append("{{viz:%s}}" % vid)
    elif ln.startswith("@cek "): q, _, a = ln[5:].partition("||"); cur["cekDiri"].append({"tanya": q.strip(), "jawab": a.strip()})
    elif ln.startswith("@kartu "): q, _, a = ln[7:].partition("||"); cur["flashcard"].append({"depan": q.strip(), "belakang": a.strip()})
    elif ln.startswith("@g "):
        k, t, a = [x.strip() for x in ln[3:].split("|", 2)]; gloss.append({"k": k, "t": t, "a": a, "cari": [t.split(" (")[0]]}); cur["istilah"].append(k)
    elif ln.startswith("@tautan "): cur["tautan"] += [x.strip() for x in ln[8:].split(",") if x.strip()]
    elif ln.startswith("@dicek "): cur["perluDicek"].append(ln[7:].strip())
    else: cur["_std"].append(ln)

# tulis
for f in os.listdir(FD):
    if f.endswith(".json"): os.remove(os.path.join(FD, f))
def W(name, obj): json.dump(obj, open(os.path.join(FD, name), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
skip = {}
for x in bab.get("skip", "").split(";"):
    if ":" in x: a, b = x.split(":", 1); skip[a.strip()] = b.strip()
W("bab.json", {"id": bab["id"], "no": int(bab["no"]), "judul": bab["judul"], "judulId": bab.get("judulId", ""), "sumberPpt": bab["pdf"], "kolomSoal": bab.get("kolom", bab["judul"]),
               "pembuka": pembuka, "urutan": [s["id"] for s in sections], "slideTotal": int(bab["total"]), "slideDilewati": skip, "peta": None, "ppt": bab["pdf"]})
for s in sections:
    o = {"id": s["id"], "judul": s["judul"], "slides": s["slides"], "soal": s["soal"], "pemicu": s["pemicu"], "dariNol": "\n\n".join(s["dariNol"]),
         "standar": "\n".join(s["_std"]), "ringkas": s["ringkas"], "rantai": s["rantai"], "kotak": s["kotak"], "tabel": s["tabel"], "cekDiri": s["cekDiri"], "flashcard": s["flashcard"],
         "istilah": s["istilah"], "tautan": s["tautan"], "perluDicek": s["perluDicek"], "visual": [{"id": v, "tipe": "spec", "file": "content/visual/%s.json" % v} for v in s.get("_viz", [])]}
    W(s["id"] + ".json", o)
W("gambar.json", reg)
json.dump({"istilah": gloss}, open(os.path.join(os.path.dirname(FD), "glosarium-%s.json" % bab["id"]), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# ekspor gambar dari PDF
try:
    import fitz
    from PIL import Image
except ImportError:
    print("PyMuPDF/Pillow tidak ada: lewati ekspor gambar"); sys.exit(0)
pdf = os.path.join(os.path.dirname(ROOT), bab["pdf"]); out = os.path.join(ROOT, "assets", bab["id"]); os.makedirs(out, exist_ok=True)
d = fitz.open(pdf) if (os.path.exists(pdf) and any(not g.get("src") for g in reg.values())) else None; meta = {}
LAYOUT = bab.get("layout", "")
for gid, g in reg.items():
    if g.get("src"):
        im = Image.open(os.path.join(ROOT, "_ekstrak", bab["id"], g["src"])).convert("RGB"); im.thumbnail((1280, 1280))
        im.save(os.path.join(out, gid + ".webp"), "WEBP", quality=80, method=6); meta[gid] = {"slide": g["slide"], "w": im.width, "h": im.height}; continue
    if LAYOUT == "2up":   # 1 halaman PDF = 2 slide bertumpuk (atas = slide ganjil)
        p = d[(g["slide"] + 1) // 2 - 1]; W_, H_ = p.rect.width, p.rect.height; top = g["slide"] % 2 == 1
        reg_ = fitz.Rect(.205 * W_, (.135 if top else .565) * H_, .795 * W_, (.478 if top else .915) * H_)
        if g["clip"]: r = fitz.Rect(reg_.x0 + g["clip"][0] * reg_.width, reg_.y0 + g["clip"][1] * reg_.height, reg_.x0 + g["clip"][2] * reg_.width, reg_.y0 + g["clip"][3] * reg_.height)
        else:
            rs = [fitz.Rect(x["bbox"]) & reg_ for x in p.get_image_info()]; rs = [x for x in rs if not x.is_empty and 0.03 < x.width * x.height / (reg_.width * reg_.height) < 0.92]
            if rs:
                r = rs[0]
                for x in rs[1:]: r |= x
                r = fitz.Rect(max(reg_.x0, r.x0 - 3), max(reg_.y0, r.y0 - 3), min(reg_.x1, r.x1 + 3), min(reg_.y1, r.y1 + 3))
            else: r = reg_
    else:
        p = d[g["slide"] - 1]; W_, H_ = p.rect.width, p.rect.height
        if g["clip"]: r = fitz.Rect(g["clip"][0] * W_, g["clip"][1] * H_, g["clip"][2] * W_, g["clip"][3] * H_)
        else:
            rs = [fitz.Rect(x["bbox"]) for x in p.get_image_info()]; rs = [x for x in rs if 0.003 < x.width * x.height / (W_ * H_) < 0.80]
            if rs:
                r = rs[0]
                for x in rs[1:]: r |= x
                r = fitz.Rect(max(0, r.x0 - 3), max(0, r.y0 - 3), min(W_, r.x1 + 3), min(H_, r.y1 + 3))
            else: r = p.rect
    pix = p.get_pixmap(dpi=int(min(220, 1280 / r.width * 72)), clip=r)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples); im.save(os.path.join(out, gid + ".webp"), "WEBP", quality=80, method=6)
    meta[gid] = {"slide": g["slide"], "w": im.width, "h": im.height}
json.dump(meta, open(os.path.join(out, "_meta.json"), "w"), indent=1)
print(bab["id"], len(sections), "bagian;", len(reg), "gambar")

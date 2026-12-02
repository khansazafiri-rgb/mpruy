"""Menghasilkan content/visual/*.json dari build/vdata/*.py, lalu memasang '@viz' ke bab.md (atau ke JSON bagian untuk cell-injury).
Pemakaian: python3 build/buat_visual.py"""
import sys, os, glob, json, re, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "vdata"))
import vh
for f in sorted(glob.glob(os.path.join(HERE, "vdata", "p*.py"))): importlib.import_module(os.path.basename(f)[:-3])
vh.tulis()
ROOT = vh.ROOT
for bid, secs in vh.PETA.items():
    folder = [d for d in glob.glob(os.path.join(ROOT, "content", "bab-*-" + bid))][0]; md = os.path.join(folder, "bab.md")
    if not os.path.exists(md):   # bab tanpa bab.md (cell-injury): tulis ke JSON bagian
        for sid, ids in secs.items():
            fp = os.path.join(folder, sid + ".json"); d = json.load(open(fp, encoding="utf-8"))
            d["visual"] = [v for v in d.get("visual", []) if v.get("tipe") != "spec"] + [{"id": i, "tipe": "spec", "file": f"content/visual/{i}.json"} for i in ids]
            json.dump(d, open(fp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        continue
    lines = open(md, encoding="utf-8").read().split("\n")
    lines = [l for l in lines if not l.startswith("@viz ")]   # idempoten: semua @viz dimiliki generator ini
    out = []; cur = None; pending = []
    def flush():
        global pending
        if pending: out.extend("@viz " + i for i in pending); pending = []
    for l in lines:
        if l.startswith("## "): flush(); cur = l[3:].split("|")[0].strip(); pending = list(secs.get(cur, []))
        elif pending and re.match(r"@(g|r|cek|kartu|dicek|tautan)\b", l): flush()
        out.append(l)
    flush(); open(md, "w", encoding="utf-8").write("\n".join(out))
    import subprocess; subprocess.run([sys.executable, os.path.join(HERE, "chapter.py"), folder], stdout=subprocess.DEVNULL)

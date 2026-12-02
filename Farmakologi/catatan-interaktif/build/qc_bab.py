"""QC otomatis semua bab: angka ber-satuan di bab.md yang TIDAK ada di teks slide / soal / dan tidak berlabel ⚠️.
Pakai: build/.venv/bin/python build/qc_bab.py [id-bab ...]      -> content/QC_ANGKA.md + ringkasan di layar.
Tujuan: menandai kandidat 'angka tidak bersumber' (bisa salah baca grafik, salah ketik, atau karangan). Bukan bukti salah."""
import os, re, sys, glob, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAT = r"(?:%|mg/dL|mg/L|mg|g/dL|g/L|g|dL|mL|µL|ul|uL|fL|pg|mmHg|mmol/L|mEq/L|mIU/mL|IU/mL|IU/L|U/L|IU|/µL|/mm3|/mm³|10\^?\d+|jam|menit|detik|hari|minggu|bulan|tahun|°C|oC|rpm|kali|x|tetes|nm|µm|cm|mm|kDa)"
NUM = re.compile(r"(?<![\w.,])(\d+(?:[.,]\d+)?)\s*(?:-|–|—|sampai|hingga|s/d)?\s*(\d+(?:[.,]\d+)?)?\s*(" + SAT + r")(?![\w])", re.I)
def norm(t):
    t = t.lower().replace("µ", "u").replace("°", "").replace("³", "3").replace("–", "-").replace("—", "-")
    t = re.sub(r"(\d),(\d)", r"\1.\2", t); return re.sub(r"\s+", "", t)
def toks(text):
    s = set()
    for m in NUM.finditer(text):
        a, b, u = m.group(1), m.group(2), m.group(3)
        s.add(norm(a + u))
        if b: s.add(norm(b + u))
    return s
def main():
    ids = sys.argv[1:]; rows = []; tot = 0
    for folder in sorted(glob.glob(os.path.join(ROOT, "content", "bab-*"))):
        nm = os.path.basename(folder); bid = nm.split("-", 2)[2]
        if ids and bid not in ids: continue
        md = open(os.path.join(folder, "bab.md"), encoding="utf-8").read()
        tp = os.path.join(ROOT, "_ekstrak", bid, "teks-slide.md"); sl = open(tp, encoding="utf-8").read() if os.path.exists(tp) else ""
        sp = os.path.join(ROOT, "content", "soal", "%02d-%s.json" % (int(nm.split("-")[1]), bid)); so = ""
        if os.path.exists(sp): so = json.dumps(json.load(open(sp, encoding="utf-8")), ensure_ascii=False)
        sumber = norm(sl + " " + so); unk = []
        bare = set(re.findall(r"\d+(?:\.\d+)?", re.sub(r"(\d),(\d)", r"\1.\2", (sl + " " + so).replace(".", "") if False else re.sub(r"(\d)\.(\d{3})", r"\1\2", sl + " " + so))))
        bare |= set(re.findall(r"\d+(?:\.\d+)?", re.sub(r"(\d),(\d)", r"\1.\2", sl + " " + so)))
        for i, ln in enumerate(md.split("\n"), 1):
            if ln.startswith(("#", "@img", "@pembuka")) and not ln.startswith("@pembuka"): continue
            if "⚠️" in ln or "menurut kunci" in ln.lower() or ln.startswith("@dicek"): continue
            for m in NUM.finditer(ln):
                a, b, u = m.group(1), m.group(2), m.group(3)
                for x in [a] + ([b] if b else []):
                    k = re.sub(r"(\d),(\d)", r"\1.\2", x).replace(".", "") if re.fullmatch(r"\d{1,3}(\.\d{3})+", x) else re.sub(r"(\d),(\d)", r"\1.\2", x)
                    if k not in bare: unk.append((i, m.group(0).strip(), ln.strip()[:170]))
        seen = set(); u2 = []
        for i, t, l in unk:
            if (i, t) not in seen: seen.add((i, t)); u2.append((i, t, l))
        rows.append((bid, len(u2), u2)); tot += len(u2)
    out = ["# QC angka tak-bersumber (otomatis)\n", "Angka ber-satuan di bab.md yang tidak ditemukan di teks slide/soal dan tidak berlabel ⚠️. Kandidat untuk dicek, bukan bukti salah (slide gambar tak terbaca mesin).\n"]
    for bid, n, u in sorted(rows, key=lambda r: -r[1]):
        out.append(f"\n## {bid} — {n} kandidat\n")
        for i, t, l in u: out.append(f"- baris {i}: `{t}` — {l}")
    open(os.path.join(ROOT, "content", "QC_ANGKA.md"), "w", encoding="utf-8").write("\n".join(out))
    for bid, n, _ in sorted(rows, key=lambda r: -r[1]): print(f"{n:4d}  {bid}")
    print("total", tot)
main()

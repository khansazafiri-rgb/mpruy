#!/usr/bin/env python3
"""QC otomatis soal Farmakologi: opsi kembar, kunci di luar opsi, soal tanpa kunci, bias huruf kunci, cueing (kunci jauh lebih panjang),
dan KONSISTENSI: soal yang sama (stem+opsi hampir identik) di bab berbeda/di dalam bab tetapi KUNCI BERBEDA. Hasil -> build/qc_auto.json + cetak."""
import json, glob, re, difflib, collections, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = []
for f in sorted(glob.glob(os.path.join(ROOT, "content/soal/[0-9]*.json"))): S += json.load(open(f, encoding="utf-8"))["soal"]
norm = lambda t: re.sub(r"[^a-z0-9 ]", "", t.lower())
flags = collections.defaultdict(list)
for s in S:
    ops = s["opsi"]; i = s["id"]
    if not ops: flags[i].append("tanpa pilihan/kunci huruf"); continue
    if len({norm(v) for v in ops.values()}) < len(ops): flags[i].append("opsi kembar")
    if s["kunci"] not in ops: flags[i].append("kunci di luar opsi")
    lens = {L: len(v) for L, v in ops.items()}
    if len(lens) > 2 and s["kunci"] == max(lens, key=lens.get) and lens[s["kunci"]] > 1.6 * sorted(lens.values())[-2]: flags[i].append("kunci jauh lebih panjang dari opsi lain (cueing)")
txt = lambda q: norm(q["stem"] + " " + " ".join(q["opsi"].values()))
kt = lambda q: norm(q["opsi"].get(q["kunci"], ""))
for a in range(len(S)):
    for b in range(a + 1, len(S)):
        x, y = txt(S[a]), txt(S[b])
        if len(x) > 50 and abs(len(x) - len(y)) < 40 and difflib.SequenceMatcher(None, x, y).ratio() > 0.9:
            if S[a]["opsi"] and S[b]["opsi"] and kt(S[a]) != kt(S[b]): flags[S[a]["id"]].append("SOAL KEMBAR dengan %s tetapi KUNCI BEDA (%s vs %s)" % (S[b]["id"], S[a]["kunci"], S[b]["kunci"])); flags[S[b]["id"]].append("SOAL KEMBAR dengan %s tetapi KUNCI BEDA" % S[a]["id"])
dist = collections.Counter(s["kunci"] for s in S if s["kunci"]); print("Distribusi kunci:", dict(sorted(dist.items())))
for b in sorted({s["bab"] for s in S}):
    c = collections.Counter(s["kunci"] for s in S if s["bab"] == b and s["kunci"]); n = sum(c.values())
    if n >= 15 and max(c.values()) / n > 0.45: print("  bias huruf", b, dict(c))
print("Soal bertanda:", len(flags))
for i in sorted(flags): print(i + ":", "; ".join(flags[i]))
json.dump(flags, open(os.path.join(ROOT, "build/qc_auto.json"), "w"), ensure_ascii=False, indent=1)

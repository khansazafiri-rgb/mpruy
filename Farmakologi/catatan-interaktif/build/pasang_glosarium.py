#!/usr/bin/env python3
"""Pasang baris `@g` dari gloss_data.py ke bab.md (idempoten: baris @g yang sudah ada dengan kunci yang sama dilewati).
Istilah dipasang di bagian pertama yang teksnya memuat istilah itu (tanpa membedakan huruf besar/kecil)."""
import os, re, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
from gloss_data import G
tot = 0
for bid, items in G.items():
    f = glob.glob(os.path.join(ROOT, "content", "bab-*-" + bid, "bab.md"))[0]; L = open(f, encoding="utf-8").read().split("\n")
    heads = [i for i, l in enumerate(L) if l.startswith("## ")] + [len(L)]
    have = {l[3:].split("|")[0].strip() for l in L if l.startswith("@g ")}; add = {}
    for key, ist, arti in items:
        if key in have: continue
        for a, b in zip(heads, heads[1:]):
            body = "\n".join(l for l in L[a:b] if not l.startswith("@g ")).lower()
            if ist.lower() in body: add.setdefault(a, []).append("@g %s | %s | %s" % (key, ist, arti)); break
    for a in sorted(add, reverse=True):
        end = heads[heads.index(a) + 1]
        while end > a and not L[end - 1].strip(): end -= 1
        L[end:end] = add[a]; tot += len(add[a])
    open(f, "w", encoding="utf-8").write("\n".join(L))
print("glosarium dipasang:", tot, "istilah")

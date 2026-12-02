#!/usr/bin/env python3
"""Rakit content/ + template -> index.html, dan validasi (tautan, gambar, soal, cakupan slide).
Pakai:  python3 build/build.py   (tanpa library tambahan)
Keluaran: index.html, build/laporan_build.json
"""
import json, os, re, sys, glob, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def P(*a): return os.path.join(ROOT, *a)
def load(p):
    with open(P(p), encoding="utf-8") as f: return json.load(f)


sys.path.insert(0, os.path.join(ROOT, "build"))
from bab_daftar import BAB
BAB_LIST = [(b["id"], b["judul"], b["asli"]) for b in BAB]
UJIAN = {b["id"]: b["ujian"] for b in BAB}
PRAKTIKUM_LIST = []   # Farmakologi tidak punya modul praktikum foto-preparat
N_SOAL = None   # dihitung dari content/soal/*.json (field jumlah)

err, warn, info = [], [], []

def main():
    import glob
    gloss = {}
    for gf in sorted(glob.glob(P("content/glosarium*.json"))):
        for g in json.load(open(gf, encoding="utf-8"))["istilah"]: gloss[g["k"]] = g
    gloss = list(gloss.values()); gkeys = {g["k"] for g in gloss}
    soal = []; soal_files = []
    for sf in sorted(glob.glob(P("content/soal/*.json"))):
        sd = json.load(open(sf, encoding="utf-8")); soal_files.append((sf, sd)); soal += sd["soal"]
    bynum = {(s["bab"], s["nomorAsli"]): s for s in soal}
    babs = {}; order = []
    for fd in sorted(glob.glob(P("content/bab-*/bab.json"))):
        d = os.path.dirname(fd); meta = json.load(open(fd, encoding="utf-8")); bid = meta["id"]
        reg = json.load(open(os.path.join(d, "gambar.json"), encoding="utf-8")); reg.pop("_info", None)
        mp = P("assets", bid, "_meta.json"); imgmeta = json.load(open(mp)) if os.path.exists(mp) else {}
        sects = [json.load(open(os.path.join(d, s + ".json"), encoding="utf-8")) for s in meta["urutan"]]
        # petakan soal ke bagian (field 'soal' di bagian = nomor soal tabulasi)
        for sc in sects:
            for n in sc.get("soal", []):
                if (bid, n) not in bynum: err.append(f"{bid}/{sc['id']}: soal {n} tidak ada di bab ini (nomor soal = nomor di tabulasi, per bab)")
                else: bynum[(bid, n)]["subtopik"] = sc["id"]; bynum[(bid, n)]["tautanBagian"] = bid + "#" + sc["id"]; bynum[(bid, n)]["bab_dipetakan"] = bid
        babs[bid] = (meta, sects, reg, imgmeta); order.append(bid)
    allids = {}
    out_bab = {}; used_slides_all = {}; freqs = {}; visuals = []
    for bid in order:
        meta, bagian, reg, imgmeta = babs[bid]; ids = [b["id"] for b in bagian]; allids[bid] = ids
        sbab = [s for s in soal if s["bab"] == bid]
        for s in sbab:
            if s["subtopik"] not in ids: err.append(f"{bid}: soal #{s['nomorAsli']} belum dipetakan ke bagian (subtopik={s['subtopik']})")
        freq = {i: sum(s.get("freq", 1) for s in sbab if s["subtopik"] == i) for i in ids}; freqs[bid] = freq   # freq = berapa kali soal itu muncul di tabulasi (duplikat antar-tahun digabung)
        _avg = (sum(freq.values()) / max(len(ids), 1)) or 1
        def level(n): return "sering" if (n >= 3 and n >= 1.5 * _avg) else ("penting" if (n >= 2 and n >= 0.75 * _avg) else "dasar")   # relatif terhadap rata-rata bab: bab 144 soal dan bab 3 soal sama-sama punya bagian 🔴🟡🟢
        import unicodedata
        def _n(t): return unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
        chapter_text = _n(json.dumps(bagian, ensure_ascii=False))
        used = set()
        ppt = meta.get("ppt") or meta.get("sumberPpt", "")
        def _strs(o):
            if isinstance(o, str): yield o
            elif isinstance(o, dict):
                for v in o.values(): yield from _strs(v)
            elif isinstance(o, list):
                for v in o: yield from _strs(v)
        for b in bagian:   # aplikasi tidak punya renderer matematika: LaTeX akan tampil mentah
            if any(re.search(r"\$\$|\$\\|\\(text|frac|times|alpha|beta|to)\b", x) for x in _strs(b)): err.append(f"{bid}/{b['id']}: memakai LaTeX ($...$ atau \\frac/\\text); tulis rumus dengan teks biasa/Unicode, mis. MCV = (PCV × 10) ÷ RBC, Fe²⁺, α₂β₂")
        for b in bagian:
            n = freq[b["id"]]; b["frekuensiSoal"] = n; b["penekanan"] = level(n); b.setdefault("visual", [])
            txt = (b.get("dariNol", "") + "\n" + b.get("standar", ""))
            gids = []
            for m in re.finditer(r"\{\{img:([\w-]+)\}\}", txt):
                if m.group(1) not in gids: gids.append(m.group(1))
            b["gambar"] = []
            for g in gids:
                if g not in reg or g not in imgmeta: err.append(f"{bid}/{b['id']}: gambar {g} belum terdaftar/diekspor"); continue
                r = reg[g]; fpath = f"assets/{bid}/{g}.webp"
                if not os.path.exists(P(fpath)): err.append(f"file gambar hilang: {fpath}")
                if not r.get("alt") or not r.get("caption"): err.append(f"gambar {g}: alt/caption kosong")
                b["gambar"].append({"id": g, "file": fpath, "alt": r["alt"], "caption": r["caption"], "sumber": f"PPT {ppt}, slide {imgmeta[g]['slide']}", "lihat": r.get("lihat", ""), "w": imgmeta[g]["w"], "h": imgmeta[g]["h"]})
            for v in b["visual"]:
                fp = P(v["file"])
                if not os.path.exists(fp): err.append(f"visual hilang: {v['file']}")
                elif v.get("tipe") == "spec":
                    sp = json.load(open(fp, encoding="utf-8")); v["spec"] = sp
                    for k_ in ("judul", "caption", "statusVisual", "dibuatOleh", "sumberCek"): v[k_] = sp.get(k_, "")
                    for k_ in ("judul", "caption", "statusVisual", "jenis"):
                        if not sp.get(k_): err.append(f"visual {v['id']}: field {k_} kosong")
                    if sp.get("statusVisual") not in ("dicek-sumber", "perlu-dicek"): err.append(f"visual {v['id']}: statusVisual tidak valid")
                    miss_ = [t for t in sp.get("cek", []) if _n(t) not in chapter_text]   # istilah kunci visual harus ada di teks bab
                    v["luarBab"] = sp.get("luarBab", "")
                    if miss_ or not sp.get("cek"):
                        v["statusVisual"] = "perlu-dicek"; v["istilahHilang"] = miss_
                        warn.append(f"visual {v['id']} ({bid}/{b['id']}): istilah tidak ada di bab: {miss_}")
                else: v["html"] = open(fp, encoding="utf-8").read()
                visuals.append({"bagian": b["id"], "id": v["id"], "status": v["statusVisual"], "oleh": v["dibuatOleh"]})
            for m in re.finditer(r"\{\{(rantai|tabel|kotak):(\d+)\}\}", txt):
                k, i = m.group(1), int(m.group(2)); n_ = len(b.get(k, []))
                if (k == 'rantai' and n_ == 0) or (k != 'rantai' and i >= n_): err.append(f"{b['id']}: token {k}:{i} tanpa data")
            for m in re.finditer(r"\{\{viz:([\w-]+)\}\}", txt):
                if m.group(1) not in [v["id"] for v in b["visual"]]: err.append(f"{b['id']}: token viz:{m.group(1)} tanpa data")
            for t in b.get("istilah", []):
                if t not in gkeys: err.append(f"{b['id']}: istilah '{t}' tidak ada di glosarium")
            for t in b.get("tautan", []):
                bb, _, sec = t.partition("#")
                if bb in babs and sec and sec not in allids.get(bb, [x for x in babs[bb][0]["urutan"]]): err.append(f"{b['id']}: tautan {t} putus")
                if bb not in [x[0] for x in BAB_LIST]: err.append(f"{b['id']}: tautan bab {bb} tidak dikenal")
            used.update(b.get("slides", []))
        dil = {int(k): v for k, v in meta["slideDilewati"].items()}
        miss = [i for i in range(1, meta["slideTotal"] + 1) if i not in used and i not in dil]
        used_slides_all[bid] = {"total": meta["slideTotal"], "tercakup": len(used), "dilewati": dil, "belumTercakup": miss}
        if miss: warn.append(f"{bid}: slide belum tercakup {miss}")
        for sc in bagian: sc.pop("soal", None)
        ob = {k: meta[k] for k in ("id", "no", "judul", "judulId", "sumberPpt", "pembuka") if k in meta}
        ob["peta"] = meta.get("peta"); ob["bagian"] = bagian; out_bab[bid] = ob
    # --- soal ---
    keys = set()
    for s in soal:
        s.pop("bab_dipetakan", None)
        if s["id"] in keys: err.append("id soal ganda " + s["id"])
        keys.add(s["id"])
        if s["opsi"] and s["kunci"] not in s["opsi"] and s.get("tipe") != "short": err.append(f"{s['id']}: kunci di luar opsi")
        if not s["opsi"] and s.get("tipe") != "short": err.append(f"{s['id']}: soal tanpa opsi harus bertipe short")
        if s["status_kunci"] not in ("terverifikasi-sumber", "disimpulkan", "meragukan", "dari-pengguna"): err.append(f"{s['id']}: status_kunci tidak valid")
        if s.get("gambar") and not os.path.exists(P(s["gambar"])): err.append(f"{s['id']}: gambar soal hilang")
    for sf, sd in soal_files:   # simpan pemetaan subtopik/tautanBagian ke file soal per bab
        json.dump(sd, open(sf, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    n_expect = sum(sd["jumlah"] for _, sd in soal_files)
    if len(soal) != n_expect or len({(s["bab"], s["nomorAsli"]) for s in soal}) != n_expect: err.append(f"jumlah/nomor soal tidak {n_expect} unik per bab (ada {len(soal)})")
    # --- praktikum ---
    prak = {}
    for pid, _pj in PRAKTIKUM_LIST:
        if os.path.exists(P(f"content/praktikum-{pid}.json")): prak[pid] = load(f"content/praktikum-{pid}.json")
    for pid, pm in prak.items():
      for l in pm["lesi"]:
        for g in l.get("gambar", []):
            if not os.path.exists(P(g["file"])): err.append(f"foto hilang {g['file']}")
            if not g.get("caption") or not g.get("lihat"): err.append(f"foto {g['file']} tanpa caption/lihat")
        pb = l.get("pembanding")
        if pb:
            for k in ("normal", "patologis"):
                if not os.path.exists(P(pb[k])): err.append(f"pembanding hilang {pb[k]}")
        if not os.path.exists(P(l["spot"]["gambar"])): err.append(f"spot hilang {l['spot']['gambar']}")
        for v in l.get("visual", []):
            fp = P(v["file"])
            if not os.path.exists(fp): err.append(f"visual hilang: {v['file']}")
            else: v["html"] = open(fp, encoding="utf-8").read()

    # ukuran aset
    total_bytes = 0
    for dp, _, fs in os.walk(P("assets")):
        for f in fs: total_bytes += os.path.getsize(os.path.join(dp, f))

    visuals += [{"bagian": l["id"], "id": v["id"], "status": v["statusVisual"], "oleh": v["dibuatOleh"]} for pm in prak.values() for l in pm["lesi"] for v in l.get("visual", [])]
    content = {
        "versi": "farmakologi-1",
        "babList": [{"id": i, "judul": j, "ppt": k, "ada": i in out_bab, "no": n + 1, "ujian": UJIAN[i]} for n, (i, j, k) in enumerate(BAB_LIST)],
        "bab": out_bab, "soal": soal,
        "soalBab": [{"id": i, "judul": "[" + UJIAN[i] + "] " + j, "ujian": UJIAN[i], "n": sum(1 for s in soal if s["bab"] == i)} for i, j in [(x[0], x[1]) for x in BAB_LIST] if any(s["bab"] == i for s in soal)],
        "glosarium": gloss,
        "praktikum": {"daftar": [{"id": i, "judul": j, "ada": i in prak} for i, j in PRAKTIKUM_LIST], "mod": prak},
    }
    total_bytes = 0
    for dp, _, fs in os.walk(P("assets")):
        for f in fs: total_bytes += os.path.getsize(os.path.join(dp, f))
    data = json.dumps(content, ensure_ascii=False, separators=(",", ":"))
    data = data.replace("</", "<\\/")  # aman di dalam <script>
    css = open(P("build/app.css"), encoding="utf-8").read()
    js = open(P("build/app.js"), encoding="utf-8").read()
    tpl = open(P("build/template.html"), encoding="utf-8").read()
    out = tpl.replace("/*__CSS__*/", css).replace("/*__JS__*/", js).replace("/*__CONTENT__*/null", data)
    full = '<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body style="margin:0">\n' + out + '\n</body></html>\n'
    open(P("index.html"), "w", encoding="utf-8").write(full)          # untuk dibuka lokal (offline kecuali font Google)
    os.makedirs(P("publish"), exist_ok=True)
    open(P("publish/index.html"), "w", encoding="utf-8").write(out)  # fragmen untuk tool artifact (dibungkus skeleton saat publish)

    rep = {"error": err, "peringatan": warn, "cakupan": used_slides_all, "soal": len(soal), "frekuensi": freqs,
           "penekanan": {bid: {b["id"]: b["penekanan"] for b in out_bab[bid]["bagian"]} for bid in out_bab}, "asetMB": round(total_bytes / 1e6, 2),
           "indexKB": round(len(full.encode()) / 1024), "visual": visuals,
           "perluDicek": {b["id"]: b["perluDicek"] for bid in out_bab for b in out_bab[bid]["bagian"] if b.get("perluDicek")},
           "perluDicekPraktikum": {pid + ":" + l["id"]: l["perluDicek"] for pid, pm in prak.items() for l in pm["lesi"] if l.get("perluDicek")},
           "kunciStatus": {k: sum(1 for s in soal if s["status_kunci"] == k) for k in ("terverifikasi-sumber","disimpulkan","meragukan","dari-pengguna")}}
    json.dump(rep, open(P("build/laporan_build.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps({k: rep[k] for k in ("error","peringatan","soal","frekuensi","penekanan","asetMB","indexKB","kunciStatus")}, ensure_ascii=False, indent=1))
    for k, v in used_slides_all.items(): print("cakupan", k, v["total"], "slide;", v["tercakup"], "tercakup;", len(v["dilewati"]), "dilewati; belum:", v["belumTercakup"])
    return 1 if err else 0

if __name__ == "__main__":
    sys.exit(main())

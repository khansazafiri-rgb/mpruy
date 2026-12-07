#!/usr/bin/env python3
"""Glosarium Catatan DM: istilah yang bisa diketuk di dalam catatan.

Dua sumber, keduanya dari konten yang sudah ada (tidak ada definisi karangan):
  1. Judul butir (penyakit/keterampilan): definisinya = kalimat pertama ringkasannya, dengan tautan ke butir itu.
  2. Singkatan yang ditulis lengkap di catatan, mis. "imunoglobulin E (IgE)": arti = bentuk panjangnya.

Pemakaian: python3 tools/catatan-dm/glosarium.py [--out apps/pocketbase/content/catatan-dm]
(dipanggil juga otomatis di akhir build_dm.py). Menulis glosarium.json: [{t, d, b?, e?, s?}], s=1 untuk singkatan.
"""
import argparse, collections, glob, json, os, re

REF = re.compile(r'\s*\[\d+(?:\s*[,–-]\s*\d+)*\]')
KECIL = {'dan', 'atau', 'pada', 'dari', 'di', 'ke', 'yang', 'of', 'the', 'and', 'for', 'in', 'to', 'with', 'untuk'}
SINGKATAN = re.compile(r'((?:[\w’\'-]+\s+){1,9}?)\(([A-Z][A-Za-z0-9-]{1,8})\)')
UMUM = {'Biopsi', 'Fistula', 'Lipoma', 'Intubasi', 'Asfiksia', 'Erosi', 'Inflamasi', 'Keganasan', 'Palpasi', 'Perkusi',
        'Aspirasi', 'Tenggelam', 'Kanker'}  # judul terlalu umum untuk ditandai di catatan lain


def bersih(s):
    return re.sub(r'\s+', ' ', REF.sub('', str(s or '')).replace('**', '').replace('__', '')).strip()


def kalimat_pertama(s, maks=260):
    s = bersih(s)
    m = re.match(r'(.+?[.!?])(\s|$)', s)
    out = m.group(1) if m else s
    return out if len(out) <= maks else out[:maks - 1].rsplit(' ', 1)[0] + '…'


def varian(judul):
    j = re.sub(r'\s*\((?:butir ganda|[^)]*)\)\s*', ' ', judul).strip()
    out = []
    for v in re.split(r'\s*/\s*', j) if '/' in j and len(j.split()) <= 3 else [j]:
        v = v.strip(' ,.-')
        satu_kata_kecil = v[:1].islower()  # potongan 'a/b' seperti 'termal', 'vagina', 'tanpa panik'
        if 5 <= len(v) <= 48 and not satu_kata_kecil and not re.search(r'[()\[\]:;]', v) and v not in UMUM:
            out.append(v)
    return out


def inisial(words):
    return ''.join(w[0] for w in words if w.lower() not in KECIL and w[:1].isalpha()).lower()


def bentuk_panjang(depan, abbr):
    huruf = ''.join(c for c in abbr if c.isalpha()).lower()
    kata = depan.split()
    for k in range(1, min(len(kata), len(huruf) + 4) + 1):
        cand = kata[-k:]
        ini = inisial(cand)
        if ini and (ini == huruf or (len(huruf) >= 3 and ini.startswith(huruf[:3]) and len(ini) <= len(huruf) + 1)):
            if cand[0].lower() in KECIL:
                continue
            return ' '.join(cand).strip(' ,')
    return ''


def teks_bab(bab):
    for e in bab.get('butir', []):
        for s in e.get('bagian', []):
            for b in s.get('blok', []) or []:
                if b.get('x'):
                    yield b['x']
                for it in b.get('items', []) or []:
                    yield it
            for it in s.get('items', []) or []:
                yield it if isinstance(it, str) else ' '.join(str(v) for v in it.values()) if isinstance(it, dict) else ''


def bangun(out):
    cari = json.load(open(os.path.join(out, 'cari.json'), encoding='utf-8'))
    hasil, dipakai = [], set()
    for r in cari:
        d = kalimat_pertama(r.get('r', ''))
        if not d:
            continue
        for v in varian(r['j']):
            k = v.lower()
            if k in dipakai:
                continue
            dipakai.add(k)
            hasil.append({'t': v, 'd': d, 'b': r['b'], 'e': r['e']})
    pasangan = collections.defaultdict(collections.Counter)
    for f in sorted(glob.glob(os.path.join(out, 'bab', '*.json'))):
        for x in teks_bab(json.load(open(f, encoding='utf-8'))):
            for m in SINGKATAN.finditer(bersih(x)):
                abbr = m.group(2)
                if sum(c.isupper() for c in abbr) < 2 or len(abbr) < 3:  # 2 huruf (TB, RS, PP) terlalu ambigu
                    continue
                panjang = bentuk_panjang(m.group(1), abbr)
                if panjang and len(panjang) <= 80:
                    pasangan[abbr][panjang] += 1
    for abbr, cnt in sorted(pasangan.items()):
        if abbr.lower() in dipakai:
            continue
        panjang, _ = cnt.most_common(1)[0]
        dipakai.add(abbr.lower())
        hasil.append({'t': abbr, 'd': panjang, 's': 1})
    json.dump(hasil, open(os.path.join(out, 'glosarium.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return hasil


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default='apps/pocketbase/content/catatan-dm')
    a = ap.parse_args()
    h = bangun(a.out)
    print(f"glosarium: {sum(1 for x in h if not x.get('s'))} istilah, {sum(1 for x in h if x.get('s'))} singkatan")

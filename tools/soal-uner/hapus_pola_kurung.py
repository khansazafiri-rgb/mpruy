#!/usr/bin/env python3
"""Hapus pola jawaban "keterangan dalam kurung" di soal Paket UNER (PA, PK, Farmakologi).

Masalah: pada sebagian soal, opsi yang benar adalah satu-satunya opsi yang punya keterangan dalam kurung
(mis. "Frozen section (potong beku)" di antara opsi polos). Itu pola yang bisa ditebak tanpa paham materi.

Aturan (per soal):
- Keterangan dalam kurung dihitung hanya bila berisi kata (>= 2 huruf); tanda seperti (+), (-), (1) dibiarkan.
- Bila sebagian opsi (tidak semua) punya keterangan seperti itu, keterangan kurung di SEMUA opsi soal itu dihapus.
  Soal dilewati bila hasilnya membuat opsi kosong atau kembar baru (mis. "Tes cepat molekuler (PCR)" vs "(TCM)").
- Bila isi kurung pada opsi yang benar belum disebut di pembahasan, pembahasan diawali "Jawaban lengkap: ...",
  supaya informasinya tidak hilang.
- Penanda kunci yang bocor di pertanyaan sebab-akibat ("SEBAB\\n(B) ...") dihapus.
Terjemahan Inggris (X.en.json) ikut disesuaikan, termasuk hash sumbernya (sha1[:8]).

Pakai:  python3 -I tools/soal-uner/hapus_pola_kurung.py [--cek]   (--cek: hanya hitung, tidak menulis)
Idempoten: menjalankan ulang tidak mengubah apa-apa lagi.
"""
import glob, hashlib, json, os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..'))
CONTENT = os.path.join(ROOT, 'apps', 'pocketbase', 'content')
POLA = [
    *sorted(glob.glob(os.path.join(CONTENT, 'catatan-*', 'skimming', '*.json'))),
    *sorted(glob.glob(os.path.join(CONTENT, 'catatan-*', 'content', 'soal', '*.json'))),
    # sumber penulis Farmakologi (disalin oleh scripts/sync-catatan-fk.mjs): ikut diubah supaya salinan tetap sama
    *sorted(glob.glob(os.path.join(ROOT, 'Farmakologi', 'catatan-interaktif', 'content', 'soal', '*.json'))),
]
KURUNG = re.compile(r'\s*\(([^()]*)\)')
HURUF = re.compile(r'[^\W\d_]', re.UNICODE)
BOCOR = re.compile(r'(\nSEBAB\n)\(([A-E])\)\s*')
BOCOR_EN = re.compile(r'(\n[^\n]*\n)\(([A-E])\)\s*')


def keterangan(isi):
    return len(HURUF.findall(isi)) >= 2


def ada_ket(s):
    return any(keterangan(m) for m in KURUNG.findall(s or ''))


def buang(s):
    """Hapus keterangan kurung (yang berisi kata), termasuk kurung bersarang."""
    while True:
        t = KURUNG.sub(lambda m: '' if keterangan(m.group(1)) else m.group(0), s)
        if t == s:
            return re.sub(r'\s{2,}', ' ', t).strip()
        s = t


def sha8(s):
    return hashlib.sha1(s.encode('utf-8')).hexdigest()[:8]


def gaya(raw):
    """Tebak format tulis berkas supaya diff hanya baris yang berubah."""
    data = json.loads(raw)
    for kw in ({'indent': 1}, {'indent': 2}, {'separators': (',', ':')}):
        out = json.dumps(data, ensure_ascii=False, **kw)
        for akhir in ('', '\n'):
            if out + akhir == raw:
                return kw, akhir
    raise SystemExit(f'format tidak dikenal, tidak ditulis: {raw[:60]!r}')


def akses(q):
    """(daftar (kunci, teks) opsi, kunci jawaban, nama field pembahasan, penulis opsi)."""
    if 'options' in q:
        return [(o['label'], o['text']) for o in q['options']], q.get('answer'), 'explanation', 'options'
    return list((q.get('opsi') or {}).items()), q.get('kunci'), 'pembahasan', 'opsi'


def ptr_opsi(base, q, i, label):
    return f'{base}/options/{i}/text' if 'options' in q else f'{base}/opsi/{label}'


def proses(path, tulis):
    raw = open(path, encoding='utf-8').read()
    kw, akhir = gaya(raw)
    data = json.loads(raw)
    key = 'questions' if 'questions' in data else 'soal'
    en_path = path[:-5] + '.en.json'
    ov = None
    if os.path.exists(en_path):
        en_raw = open(en_path, encoding='utf-8').read()
        en_kw, en_akhir = gaya(en_raw)
        ov = json.loads(en_raw)
    s_en = (ov or {}).get('s', {})
    h_en = (ov or {}).get('h', {})
    ubah = {}  # pointer -> teks Indonesia baru

    n_soal = n_bocor = n_lengkap = n_lewat = 0
    for qi, q in enumerate(data[key]):
        base = f'/{key}/{qi}'
        m = BOCOR.search(q.get('stem') or '')
        if m:
            q['stem'] = BOCOR.sub(r'\1', q['stem'])
            ubah[f'{base}/stem'] = q['stem']
            if f'{base}/stem' in s_en:
                s_en[f'{base}/stem'] = BOCOR_EN.sub(r'\1', s_en[f'{base}/stem'])
            n_bocor += 1
        opsi, kunci, f_bahas, _ = akses(q)
        if not opsi:
            continue
        punya = [ada_ket(t) for _, t in opsi]
        if not any(punya) or all(punya):
            continue
        baru = [buang(t) for _, t in opsi]
        if not all(baru) or len(set(baru)) < len({t for _, t in opsi}):  # jangan sampai membuat opsi kembar baru
            n_lewat += 1
            continue
        n_soal += 1
        teks_kunci = dict(opsi).get(kunci, '')
        en_kunci = None
        for i, ((label, lama), t) in enumerate(zip(opsi, baru)):
            if t == lama:
                continue
            p = ptr_opsi(base, q, i, label)
            if label == kunci:
                en_kunci = s_en.get(p)
            if 'options' in q:
                q['options'][i]['text'] = t
            else:
                q['opsi'][label] = t
            ubah[p] = t
            if p in s_en:
                s_en[p] = buang(s_en[p])
        # isi kurung jawaban benar yang belum disebut di pembahasan -> "Jawaban lengkap: ..."
        # pembahasan bisa teks, atau objek {benar, opsi} (latihan per bab)
        wadah, kunci_b, p = (q[f_bahas], 'benar', f'{base}/{f_bahas}/benar') if isinstance(q.get(f_bahas), dict) else (q, f_bahas, f'{base}/{f_bahas}')
        bahas = wadah.get(kunci_b) or ''
        isi = [x for x in KURUNG.findall(teks_kunci) if keterangan(x)]
        if isi and any(x.lower() not in bahas.lower() for x in isi) and not bahas.startswith('Jawaban lengkap:'):
            wadah[kunci_b] = f'Jawaban lengkap: {teks_kunci}.' + (f' {bahas}' if bahas else '')
            ubah[p] = wadah[kunci_b]
            if p in s_en and en_kunci:
                s_en[p] = f'Full answer: {en_kunci}. {s_en[p]}'
            n_lengkap += 1

    # hash sumber di overlay mengikuti teks Indonesia yang baru
    for p, t in ubah.items():
        if p in h_en:
            h_en[p] = sha8(t)
    rel = os.path.relpath(path, ROOT)
    print(f'{rel}: {n_soal} soal dirapikan, {n_lengkap} pembahasan + jawaban lengkap, {n_bocor} kunci bocor dihapus, {n_lewat} dilewati')
    if tulis and ubah:
        open(path, 'w', encoding='utf-8').write(json.dumps(data, ensure_ascii=False, **kw) + akhir)
        if ov is not None:
            open(en_path, 'w', encoding='utf-8').write(json.dumps(ov, ensure_ascii=False, **en_kw) + en_akhir)
    return n_soal


if __name__ == '__main__':
    tulis = '--cek' not in sys.argv
    total = sum(proses(p, tulis) for p in POLA if not p.endswith('.en.json'))
    print('total soal dirapikan:', total)

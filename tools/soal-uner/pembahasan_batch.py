#!/usr/bin/env python3
"""Alat bantu menulis ulang pembahasan soal skimming Paket UNER (PA, PK, Farmakologi UTB/UAB).

  python3 -I pembahasan_batch.py dump  <paket> <mulai> <jumlah>   # cetak soal (nomor urut, bukan id) untuk ditulis ulang
  python3 -I pembahasan_batch.py dump  <paket> --ids id1,id2,...
  python3 -I pembahasan_batch.py apply <paket> berkas1.json [berkas2.json ...]   # {"<id soal>": "pembahasan baru"}
  python3 -I pembahasan_batch.py status <paket>                   # berapa soal yang sudah memakai format baru

paket: pa | pk | utb | uab

Format pembahasan baru (teks dengan **tebal** dan baris baru, dirender RichContent):
  **Kenapa benar:** <konsep + mekanisme: KENAPA jawaban itu benar, bukan sekadar menyebut ulang jawabannya>
  **Opsi lain:** <satu klausa spesifik per opsi: kenapa salah / itu milik apa>
(Jawabannya sendiri sudah tampil di atas pembahasan, jadi tidak diulang.) Tidak ada kalimat pembuka umum tentang
bab/materi. Penanda format baru: teks diawali "**Kenapa benar:**".

`apply` juga mencabut terjemahan Inggris (X.en.json) untuk pembahasan yang diganti, karena sumbernya berubah
(string tanpa terjemahan tampil dalam bahasa Indonesia sampai diterjemahkan ulang dengan translate.py).
"""
import hashlib, json, os, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..'))
C = os.path.join(ROOT, 'apps', 'pocketbase', 'content')
PAKET = {
    'pa': os.path.join(C, 'catatan-pa', 'skimming', 'semua.json'),
    'pk': os.path.join(C, 'catatan-pk', 'skimming', 'semua.json'),
    'utb': os.path.join(C, 'catatan-fk', 'skimming', 'utb.json'),
    'uab': os.path.join(C, 'catatan-fk', 'skimming', 'uab.json'),
}
BARU = '**Kenapa benar:**'


def gaya(raw):
    data = json.loads(raw)
    for kw in ({'indent': 1}, {'indent': 2}, {'separators': (',', ':')}):
        out = json.dumps(data, ensure_ascii=False, **kw)
        for akhir in ('', '\n'):
            if out + akhir == raw:
                return kw, akhir
    raise SystemExit('format berkas tidak dikenal')


def muat(p):
    path = PAKET[p]
    raw = open(path, encoding='utf-8').read()
    return path, raw, json.loads(raw)


def dump(p, args):
    _, _, d = muat(p)
    qs = d['questions']
    if args and args[0] == '--ids':
        want = args[1].split(',')
        pick = [(i, q) for i, q in enumerate(qs) if q['id'] in want]
    else:
        a, n = int(args[0]), int(args[1])
        pick = [(i, q) for i, q in enumerate(qs) if i >= a and i < a + n]
    for i, q in pick:
        st = q['status'] if q.get('status') else ''
        print(f"### [{i}] {q['id']} · {q.get('topic', '')} {('· STATUS ' + st) if st else ''}")
        print(q['stem'].strip())
        for o in q['options']:
            print(f"  {o['label']}. {o['text']}{'   <== KUNCI' if o['label'] == q['answer'] else ''}")
        lama = q['explanation'].strip()
        if lama.startswith(BARU):
            print('  [SUDAH FORMAT BARU]')
        else:
            if p in ('pa', 'pk') and '. ' in lama:  # kalimat pertama = pembuka umum template, tidak informatif
                lama = lama.split('. ', 1)[1]
            print('  LAMA:', lama[:360].replace('\n', ' '))
        print()


def apply(p, files):
    path, raw, d = muat(p)
    kw, akhir = gaya(raw)
    idx = {q['id']: i for i, q in enumerate(d['questions'])}
    baru = {}
    for f in files:
        baru.update(json.load(open(f, encoding='utf-8')))
    salah = [k for k in baru if k not in idx]
    if salah:
        raise SystemExit(f'id tidak dikenal: {salah[:5]}')
    for k, t in baru.items():
        t = t.strip()
        if not t.startswith(BARU):
            raise SystemExit(f'{k}: harus diawali "{BARU}"')
        if len(t.split()) < 25:
            raise SystemExit(f'{k}: terlalu pendek ({len(t.split())} kata)')
        d['questions'][idx[k]]['explanation'] = t
    open(path, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, **kw) + akhir)
    en = path[:-5] + '.en.json'
    if os.path.exists(en):
        er = open(en, encoding='utf-8').read()
        ekw, eakhir = gaya(er)
        ov = json.loads(er)
        cabut = 0
        for k in baru:
            ptr = f'/questions/{idx[k]}/explanation'
            for bag in ('s', 'h'):
                if ptr in ov.get(bag, {}):
                    del ov[bag][ptr]; cabut += (bag == 's')
        open(en, 'w', encoding='utf-8').write(json.dumps(ov, ensure_ascii=False, **ekw) + eakhir)
        print(f'{p}: {len(baru)} pembahasan diganti, {cabut} terjemahan Inggris dicabut')
    else:
        print(f'{p}: {len(baru)} pembahasan diganti')


def status(p):
    _, _, d = muat(p)
    n = sum(1 for q in d['questions'] if q['explanation'].strip().startswith(BARU))
    print(f'{p}: {n}/{len(d["questions"])} sudah format baru')


if __name__ == '__main__':
    cmd, p = sys.argv[1], sys.argv[2]
    if cmd == 'dump': dump(p, sys.argv[3:])
    elif cmd == 'apply': apply(p, sys.argv[3:])
    elif cmd == 'status': status(p)
    else: raise SystemExit(__doc__)

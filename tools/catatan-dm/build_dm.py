#!/usr/bin/env python3
"""Bangun konten Catatan Dokter Muda (DM) dari docx + katalog SKDI.

Pemakaian:
  python3 tools/catatan-dm/build_dm.py --docx DIR_DOCX --csv-penyakit X.csv --csv-prosedur Y.csv \
      --katalog stase_catalog.json [--out apps/pocketbase/content/catatan-dm] [--tanpa-gambar]

Keluaran (folder --out):
  index.json          daftar stase -> bab -> butir (ringan)
  cari.json           korpus pencarian (judul, ringkasan, tanya-jawab)
  glosarium.json      istilah yang bisa diketuk (judul butir + singkatan; lihat glosarium.py)
  cakupan.json        seluruh butir SKDI (penyakit + keterampilan) dan butir catatan yang menutupinya
  bab/<id>.json       satu bab utuh (semua butir, bagian bertipe, gambar)
  aset/<id>/<n>.webp  gambar (maks 1600 px, webp)
Teks inline memakai penanda: **tebal**, __miring__, [n,m] = rujukan Sumber, [SUMBER BERBEDA].
"""
import argparse, csv, json, os, re, sys, zipfile
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO

import docx
from docx.table import Table
from docx.text.paragraph import Paragraph
from PIL import Image

NS_A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
NS_R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
NS_W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

SECTION_KEYS = {
    'Ringkasan 5 poin': 'ringkasan', 'Yang akan kamu hadapi di stase': 'stase', 'Vinyet kasus': 'vinyet',
    'Pertanyaan yang sering muncul': 'faq', 'Jebakan dan high-yield': 'jebakan', 'Daftar tilik OSCE': 'tilik',
    'Skenario OSCE': 'skenario', 'Sumber': 'sumber', 'Terkait di stase lain': 'terkait', 'Gambar': 'gambar',
    'Kesalahan yang sering terjadi': 'jebakan', 'Langkah prosedur': 'langkah', 'Diagnosis banding': 'banding',
    'Tatalaksana': 'tatalaksana', 'Manifestasi klinis': 'klinis', 'Alur berpikir klinis': 'alur',
}


EXTRA = {'FAR': 'Farmakologi dan Terapi'}


def slug(s):
    s = re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
    return s[:60].strip('-')


def runs_text(p):
    """Isi paragraf dengan penanda inline (tebal/miring); gabungkan run bergaya sama."""
    out = []
    for r in p.runs:
        t = r.text
        if not t:
            continue
        if r.bold and r.italic:
            t = f'**__{t}__**' if t.strip() else t
        elif r.bold:
            t = f'**{t}**' if t.strip() else t
        elif r.italic:
            t = f'__{t}__' if t.strip() else t
        out.append(t)
    s = ''.join(out)
    s = s.replace('****', '').replace('____', '').replace('**__**', '').replace('__****__', '')
    s = re.sub(r'\*\*(\s*)\*\*', r'\1', s)
    s = re.sub(r'(?<=\*\*)\*\*', '', s) if False else s
    # gabung penanda yang terputus antar run: **a****b** -> **ab**
    s = s.replace('****', '')
    s = s.replace('____', '')
    return s.strip()


def plain(s):
    return re.sub(r'\*\*|__', '', s)


def cell_text(c):
    return '\n'.join(runs_text(p) for p in c.paragraphs if p.text.strip()).strip()


def table_obj(t):
    rows = [[cell_text(c) for c in r.cells] for r in t.rows]
    if not rows:
        return None
    return {'t': 'table', 'head': [plain(h) for h in rows[0]], 'rows': rows[1:]}


def image_blobs(d, ch):
    """rId -> (nama berkas di word/media)."""
    return {rid: rel.target_ref for rid, rel in d.part.rels.items() if 'image' in rel.reltype}


def split_qa(txt, prefix_re):
    m = re.match(prefix_re, txt)
    body = txt[m.end():].strip() if m else txt
    q_end = -1
    # pertanyaan berakhir di tanda tanya pertama (jika cukup dekat), atau titik kalimat pertama
    qm = re.search(r'\?(\s|$)', body[:260])
    if qm:
        q_end = qm.end()
    else:
        sm = re.search(r'[.:](\s)', body[:220])
        q_end = sm.end() if sm else len(body)
    return body[:q_end].strip(), body[q_end:].strip()


def bold_qa(x):
    """Satu paragraf berisi beberapa pasangan **pertanyaan** jawaban -> daftar {q,a}."""
    out = []
    parts = re.split(r'\*\*(.+?)\*\*', x)
    # parts: [teks_sebelum, q1, a1, q2, a2, ...]
    for i in range(1, len(parts) - 1, 2):
        out.append({'q': parts[i].strip(), 'a': parts[i + 1].strip()})
    return out


def parse_pq(x):
    """'Pertanyaan N: q? a' (boleh berlapis penanda tebal/miring) -> (q, a) atau None."""
    m = re.match(r'^(?:__|\*\*)\s*Pertanyaan(?: penguji)?\s*\d+\s*:\s*(.+?)(?:__|\*\*)\s*(.*)$', x, re.S)
    if m:
        return m.group(1).strip(), m.group(2).strip()
    if re.match(r'^Pertanyaan(?: penguji)?\s+\d+\s*:', x):
        return split_qa(x, r'^Pertanyaan(?: penguji)?\s+\d+\s*:\s*')
    return None


def parse_meta(line):
    meta = {}
    parts = [x.strip() for x in line.split('·')]
    if parts:
        meta['id'] = parts[0]
    for x in parts[1:]:
        if x.startswith('SKDI 2026:'):
            meta['skdi2026'] = x.split(':', 1)[1].strip()
        elif x.startswith('SKDI 2012:'):
            meta['skdi2012'] = x.split(':', 1)[1].strip()
        elif x.startswith('kedalaman:'):
            meta['kedalaman'] = x.split(':', 1)[1].strip()
        elif x.startswith('tingkat modul:'):
            meta['tingkat'] = x.split(':', 1)[1].strip()
        elif x.startswith('tingkat Miller'):
            meta.setdefault('tingkat', x.replace('tingkat Miller', '').strip())
        elif x.startswith('tipe:'):
            meta['tipe'] = x.split(':', 1)[1].strip()
        elif x.startswith('paket'):
            meta['paket'] = x.replace('paket', '').strip()
    return meta


def finish_section(sec):
    """Ubah blok mentah suatu bagian menjadi struktur bertipe sesuai jenisnya."""
    k = sec['key']
    bl = sec.pop('_raw')
    paras = [b for b in bl if b['t'] in ('p', 'li', 'ol')]
    if k == 'ringkasan':
        sec['items'] = [re.sub(r'^\d+\.\s*', '', b['x']) for b in bl if b['t'] in ('ol', 'p', 'li')]
    elif k in ('stase', 'terkait'):
        sec['teks'] = '\n\n'.join(b['x'] for b in paras)
    elif k == 'jebakan':
        sec['items'] = [b['x'] for b in paras]
    elif k == 'faq':
        qa = []
        for b in paras:
            m = re.match(r'^\*\*(.+?)\*\*\s*(.*)$', b['x'], re.S)
            if m:
                qa.append({'q': m.group(1).strip(), 'a': m.group(2).strip()})
            else:
                q, a = split_qa(b['x'], r'^$')
                qa.append({'q': q, 'a': a})
        sec['items'] = qa
    elif k == 'sumber':
        src = []
        for b in paras:
            m = re.match(r'^\[(\d+)\]\s*(.*)$', b['x'], re.S)
            if m:
                src.append({'n': int(m.group(1)), 'x': m.group(2)})
            elif re.match(r'^\*\*Terkait', b['x']):
                sec['_terkait'] = re.sub(r'^\*\*Terkait:\s*\*\*\s*', '', b['x']).strip()
            elif src:
                src[-1]['x'] += ' ' + b['x']
        sec['items'] = src
    elif k == 'vinyet':
        kasus, pemb, tanya = [], [], []
        mode_v = 'kasus'
        for b in bl:
            if b['t'] == 'h3':
                mode_v = 'pemb'
                continue
            if b['t'] not in ('p', 'li', 'ol'):
                continue
            x = b['x']
            pq = parse_pq(x)
            if pq:
                tanya.append({'q': pq[0], 'a': pq[1]})
                mode_v = 'tanya'
            elif re.match(r'^\*\*Pembahasan\.?\*\*', x):
                pemb.append(re.sub(r'^\*\*Pembahasan\.?\*\*\s*', '', x))
                mode_v = 'pemb'
            elif x.startswith('**') and mode_v != 'kasus' or (mode_v == 'tanya' and x.startswith('**')):
                tanya.extend(bold_qa(x))
                mode_v = 'tanya'
            elif mode_v == 'kasus':
                kasus.append(re.sub(r'^\*\*Kasus simulasi untuk belajar\.?\*\*\s*', '', x))
            else:
                pemb.append(x)
        sec['kasus'] = '\n\n'.join(kasus)
        sec['pembahasan'] = pemb
        sec['tanya'] = tanya
    elif k == 'skenario':
        skn, harap, tanya = [], '', []
        for b in paras:
            x = b['x']
            pq = parse_pq(x)
            if re.match(r'^(?:\*\*|__)?\s*Yang diharapkan penguji', x):
                harap = re.sub(r'^(?:\*\*|__)?\s*Yang diharapkan penguji\.?\s*(?:\*\*|__)?\s*', '', x)
            elif pq:
                tanya.append({'q': pq[0], 'a': pq[1]})
            else:
                skn.append(x)
        sec['skenario'] = '\n\n'.join(skn)
        sec['harapan'] = harap
        sec['tanya'] = tanya
    elif k == 'tilik':
        tb = next((b for b in bl if b['t'] == 'table'), None)
        sec['tabel'] = tb
    else:
        sec['blok'] = bl
    return sec


def parse_doc(path, chid, media_out, convert):
    d = docx.Document(path)
    rels = image_blobs(d, chid)
    body = list(d.element.body.iterchildren())
    state = {'title': None, 'intro': [], 'skdi_table': None, 'singkatan': None}
    mode = 'biasa'
    entries, cur, sec = [], None, None
    pre = True
    img_n = [0]
    last_img = [None]
    in_toc = False

    def close_sec():
        nonlocal sec
        if sec is not None and cur is not None:
            fin = finish_section(sec)
            cur['bagian'].append(fin)
            tk = fin.pop('_terkait', None)
            if tk:
                cur['bagian'].append({'key': 'terkait', 'judul': 'Terkait di stase lain', 'teks': tk})
        sec = None

    for ch in body:
        tag = ch.tag.split('}')[1]
        if tag == 'tbl':
            t = Table(ch, d)
            tb = table_obj(t)
            if tb is None:
                continue
            if cur is None:
                if tb['head'][:2] == ['Singkatan', 'Sumber']:
                    state['singkatan'] = tb
                elif state['skdi_table'] is None and tb['head'][:2] in (['No', 'Penyakit'], ['No', 'Keterampilan']):
                    state['skdi_table'] = tb
                continue
            if sec is not None:
                sec['_raw'].append(tb)
            continue
        if tag != 'p':
            continue
        p = Paragraph(ch, d)
        style = p.style.name
        txt = runs_text(p)
        has_img = ch.findall('.//' + NS_A + 'blip')
        if style == 'Title':
            state['title'] = p.text.strip()
            continue
        if style == 'Heading 1':
            t1 = p.text.strip()
            if t1 == 'Daftar isi':
                in_toc = True
                continue
            if t1.startswith('Yang harus dipelajari'):
                in_toc = False
                continue
            in_toc = False
            close_sec()
            pre = False
            if t1 == 'Materi':
                mode = 'materi'
                cur = None
                continue
            if t1 in ('Pertanyaan untuk dokter', 'Singkatan sumber') or re.match(r'^(Daftar\s+(\d+\s+)?keterampilan|Daftar\s+\d+|Peta tautan)', t1, re.I):
                mode = 'lewati'
                cur = None
                continue
            mode = 'biasa'
            cur = {'judul': t1, 'meta': {}, 'bagian': [], 'catatan': []}
            entries.append(cur)
            continue
        if pre:
            if txt and not txt.startswith('Catatan dokter muda'):
                state['intro'].append(txt)
            continue
        if in_toc:
            continue
        if mode == 'materi' and style == 'Heading 2':
            close_sec()
            cur = {'judul': p.text.strip(), 'meta': {}, 'bagian': [], 'catatan': []}
            entries.append(cur)
            continue
        if cur is None:
            if mode == 'lewati' and txt and not state.get('pertanyaan') and txt.startswith('Jumlah:'):
                state['pertanyaan'] = txt
            continue
        if style == 'Heading 2' or (style == 'Normal' and p.text.startswith('### ')):
            close_sec()
            title = p.text.strip()[4:].strip() if p.text.startswith('### ') else p.text.strip()
            key = SECTION_KEYS.get(title, 'umum')
            sec = {'key': key, 'judul': title, '_raw': []}
            continue
        if sec is None:
            # baris meta di bawah judul butir
            pt = plain(txt)
            if txt and re.match(r'^[PS]\d\d\.', pt):
                cur['meta'] = parse_meta(pt)  # baris terakhir menang
            elif txt and re.match(r'^ID\s+[PS]\d\d\.', pt):
                parts = [x.strip() for x in pt.split('·')]
                cur['meta']['id'] = parts[0][3:].strip()
                if len(parts) > 1:
                    cur['meta']['kedalaman'] = parts[1]
            elif txt and pt.startswith('SKDI 2026:'):
                cur['meta']['skdi2026'] = pt.split(':', 1)[1].strip()
            elif txt:
                cur['catatan'].append(txt)
            continue
        if style == 'Heading 3':
            sec['_raw'].append({'t': 'h3', 'x': p.text.strip()})
            continue
        if has_img:
            rid = has_img[0].get(NS_R + 'embed')
            src = rels.get(rid)
            img_n[0] += 1
            fn = f'{img_n[0]:03d}'
            ext_cx = ch.find('.//{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}extent')
            ref = {'t': 'img', 'src': f'{chid}/{fn}.webp', 'cap': '', '_media': src, '_fn': fn}
            sec['_raw'].append(ref)
            last_img[0] = ref
            continue
        if style == 'Caption':
            if last_img[0] is not None and not last_img[0]['cap']:
                last_img[0]['cap'] = re.sub(r'^Gambar\s+\d+\.\s*', '', plain(txt))
                last_img[0]['no'] = (re.match(r'^Gambar\s+(\d+)', p.text.strip()) or [None, ''])[1]
            continue
        if not txt:
            continue
        numbered = bool(re.match(r'^\d+\.\t', p.text)) or bool(re.match(r'^\d+\.\s', p.text) and sec['key'] in ('ringkasan', 'langkah'))
        if numbered:
            sec['_raw'].append({'t': 'ol', 'x': re.sub(r'^\d+\.\s*', '', txt)})
        elif 'numPr' in ch.xml[:4000] if hasattr(ch, 'xml') else False:
            sec['_raw'].append({'t': 'li', 'x': txt})
        else:
            sec['_raw'].append({'t': 'p', 'x': txt})
    close_sec()
    return d, state, entries


def pack_blocks(entry):
    """Gabungkan baris ol/li berurutan menjadi satu daftar; hanya untuk bagian umum."""
    for sec in entry['bagian']:
        if 'blok' not in sec:
            continue
        out = []
        for b in sec['blok']:
            if b['t'] in ('ol', 'li'):
                kind = 'ol' if b['t'] == 'ol' else 'ul'
                if out and out[-1]['t'] == kind:
                    out[-1]['items'].append(b['x'])
                else:
                    out.append({'t': kind, 'items': [b['x']]})
            elif b['t'] == 'p':
                out.append({'t': 'p', 'x': b['x']})
            else:
                out.append(b)
        sec['blok'] = out
        if sec['key'] == 'langkah':
            sec['langkah'] = [b['items'] for b in out if b['t'] == 'ol'][:1]
            sec['langkah'] = sec['langkah'][0] if sec['langkah'] else []
            sec['blok'] = [b for b in out if b['t'] != 'ol']


def convert_image(args):
    zpath, member, dest, maxw = args
    with zipfile.ZipFile(zpath) as z:
        data = z.read('word/' + member if not member.startswith('word/') else member)
    im = Image.open(BytesIO(data))
    im.load()
    if im.mode in ('P', 'LA'):
        im = im.convert('RGBA')
    if im.mode == 'RGBA':
        bg = Image.new('RGB', im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    elif im.mode != 'RGB':
        im = im.convert('RGB')
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    im.save(dest, 'WEBP', quality=80, method=4)
    return dest, im.width, im.height


def read_csv(p):
    with open(p, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--docx', required=True)
    ap.add_argument('--csv-penyakit', required=True)
    ap.add_argument('--csv-prosedur', required=True)
    ap.add_argument('--katalog', required=True)
    ap.add_argument('--out', default='apps/pocketbase/content/catatan-dm')
    ap.add_argument('--tanpa-gambar', action='store_true')
    a = ap.parse_args()

    kat = json.load(open(a.katalog, encoding='utf-8'))
    stase_by = {s['kode']: s for s in kat['stase']}
    pen = {r['id']: r for r in read_csv(a.csv_penyakit)}
    pro = {r['id']: r for r in read_csv(a.csv_prosedur)}
    skdi = {**pen, **pro}

    files = sorted([f for f in os.listdir(a.docx) if f.endswith('.docx')], key=lambda f: (f.split('-')[0], int(re.search(r'-(\d+)', f).group(1))))
    os.makedirs(os.path.join(a.out, 'bab'), exist_ok=True)
    jobs = []
    index_stase = {}
    cari, covered = [], {}
    seen_entry_ids = {}

    for f in files:
        base = f[:-5]
        stk, no = base.split('-')
        chid = f'{stk.lower()}-{int(no):02d}'
        d, state, entries = parse_doc(os.path.join(a.docx, f), chid, None, None)
        title = state['title'] or base
        m = re.match(r'^(.*?)\s+(\d+)\s*[:\u2014\u2013-]\s*(.*)$', title)
        judul_full = m.group(3) if m else title
        pm = re.match(r'^(.*?)\s*\((.*)\)\s*$', judul_full)
        judul = pm.group(1).strip() if pm else judul_full
        ket = pm.group(2).strip() if pm else ''
        jenis = 'keterampilan' if (state['skdi_table'] and state['skdi_table']['head'][1] == 'Keterampilan') else 'penyakit'
        # peta gambar
        rels = image_blobs(d, chid)
        bab_entries = []
        for e in entries:
            pack_blocks(e)
            meta = e['meta']
            sid = meta.get('id', '')
            eid = slug(sid) if sid else slug(e['judul'])
            if eid in seen_entry_ids:
                eid = f'{eid}-{chid}'
            seen_entry_ids[eid] = chid
            e['id'] = eid
            e['jenis'] = jenis
            e['skdi'] = sid
            row = skdi.get(sid)
            if row:
                e['sistem'] = row.get('sistem') or ''
                e['gawat'] = bool((row.get('gawat_darurat') or '').strip())
                e['stase_lain'] = [x for x in (row.get('stase_lain') or '').split(';') if x]
                e['bagian_utama'] = row.get('bagian_utama') or ''
                if not meta.get('tingkat'):
                    meta['tingkat'] = row.get('tingkat_2012') or row.get('tingkat_miller_2012') or ''
                if not meta.get('skdi2026'):
                    meta['skdi2026'] = row.get('kategori_2026') or ''
            # gambar -> antrian konversi
            for sec in e['bagian']:
                for b in sec.get('blok', []):
                    if b['t'] == 'img':
                        media = b.pop('_media', None)
                        fn = b.pop('_fn')
                        dest = os.path.join(a.out, 'aset', chid, fn + '.webp')
                        b['src'] = f'{chid}/{fn}.webp'
                        if media and not a.tanpa_gambar:
                            jobs.append((os.path.join(a.docx, f), media, dest, 1600, b))
            covered[sid] = f'{chid}/{eid}'
            ring = next((s for s in e['bagian'] if s['key'] == 'ringkasan'), None)
            faq = next((s for s in e['bagian'] if s['key'] == 'faq'), None)
            vin = next((s for s in e['bagian'] if s['key'] == 'vinyet'), None)
            osc = next((s for s in e['bagian'] if s['key'] == 'tilik'), None)
            nimg = sum(1 for s in e['bagian'] for b in s.get('blok', []) if b['t'] == 'img')
            bab_entries.append({
                'id': eid, 'judul': e['judul'], 'skdi': sid, 'tingkat': meta.get('tingkat') or str(meta.get('skdi2012', '')).replace('tingkat ', '').replace('Miller ', ''),
                'kategori': meta.get('skdi2026', ''), 'sistem': e.get('sistem', ''), 'gawat': e.get('gawat', False),
                'faq': len(faq['items']) if faq else 0, 'kasus': len(vin['tanya']) if vin else 0,
                'tilik': len(osc['tabel']['rows']) if osc and osc.get('tabel') else 0, 'gambar': nimg,
            })
            cari.append({'b': chid, 'e': eid, 'j': e['judul'], 'i': sid, 'r': ' '.join(plain(x) for x in (ring['items'] if ring else []))[:600],
                         'q': [plain(x['q']) for x in (faq['items'] if faq else [])][:8]})
        bab = {
            'id': chid, 'stase': stk, 'no': int(no), 'judul': judul, 'ket': ket, 'jenis': jenis,
            'pengantar': state['intro'], 'skdi': state['skdi_table'], 'butir': entries,
        }
        with open(os.path.join(a.out, 'bab', chid + '.json'), 'w', encoding='utf-8') as fo:
            json.dump(bab, fo, ensure_ascii=False, separators=(',', ':'))
        index_stase.setdefault(stk, []).append({
            'id': chid, 'no': int(no), 'judul': judul, 'ket': ket, 'jenis': jenis, 'butir': bab_entries,
        })
        print(chid, len(entries), 'butir', file=sys.stderr)

    # konversi gambar paralel + isi lebar/tinggi
    if jobs:
        print('konversi', len(jobs), 'gambar...', file=sys.stderr)
        with ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as ex:
            res = list(ex.map(convert_image, [j[:4] for j in jobs]))
        # tulis ulang JSON bab dengan w/h (blok img sudah dirujuk di memori, tetapi JSON sudah ditulis; tulis lagi)
        by_bab = {}
        for (zp, mem, dest, mw, blk), (dd, w, h) in zip(jobs, res):
            blk['w'], blk['h'] = w, h
    # tulis ulang bab bila gambar dikonversi (w/h)
    # (parse_doc dipanggil sekali per berkas; kita simpan ulang dari struktur di memori)
    return finalize(a, kat, stase_by, index_stase, cari, covered, pen, pro, files)


def finalize(a, kat, stase_by, index_stase, cari, covered, pen, pro, files):
    # Tulis ulang bab dengan ukuran gambar: baca kembali file bab dan isi w/h dari berkas webp
    for f in files:
        base = f[:-5]
        stk, no = base.split('-')
        chid = f'{stk.lower()}-{int(no):02d}'
        p = os.path.join(a.out, 'bab', chid + '.json')
        bab = json.load(open(p, encoding='utf-8'))
        for e in bab['butir']:
            for s in e['bagian']:
                for b in s.get('blok', []):
                    if b['t'] == 'img':
                        fp = os.path.join(a.out, 'aset', b['src'])
                        if os.path.exists(fp):
                            with Image.open(fp) as im:
                                b['w'], b['h'] = im.size
        json.dump(bab, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    stase_list = []
    urut = [s['kode'] for s in kat['stase']] + [k for k in index_stase if k not in stase_by]
    for kode in urut:
        if kode in index_stase:
            s = stase_by.get(kode) or {'nama': EXTRA.get(kode, kode), 'singkatan': kode, 'jenis': 'lainnya'}
            stase_list.append({'kode': kode, 'nama': s['nama'], 'singkatan': s['singkatan'], 'jenis': s['jenis'], 'bab': index_stase[kode]})
    index = {'v': 1, 'dibuat': '2026-12-07', 'stase': stase_list}
    json.dump(index, open(os.path.join(a.out, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(cari, open(os.path.join(a.out, 'cari.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

    rows = []
    for jenis, src in (('penyakit', pen), ('keterampilan', pro)):
        for r in src.values():
            rid = r['id']
            rows.append({
                'id': rid, 'n': r['nama'], 'j': jenis[0], 's': r.get('sistem', ''), 'st': r.get('stase_utama', ''),
                'sl': r.get('stase_utama_lengkap', ''), 'si': r.get('stase_utama_inti-saja', ''),
                'tk': r.get('tingkat_2012') or r.get('tingkat_miller_2012') or '', 'k': r.get('kategori_2026', ''),
                'gd': 1 if (r.get('gawat_darurat') or '').strip() else 0, 'c': covered.get(rid, ''),
            })
    json.dump({'stase': {k: v['nama'] for k, v in stase_by.items()}, 'profil': kat['profil'], 'baris': rows},
              open(os.path.join(a.out, 'cakupan.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    tot = len(rows)
    cov = sum(1 for r in rows if r['c'])
    print(f'cakupan: {cov}/{tot} butir SKDI punya catatan', file=sys.stderr)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import glosarium
    g = glosarium.bangun(a.out)
    print(f'glosarium: {len(g)} entri', file=sys.stderr)


if __name__ == '__main__':
    main()

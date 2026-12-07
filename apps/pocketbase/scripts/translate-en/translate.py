#!/usr/bin/env python3
"""Terjemahan Inggris untuk konten Paket UNER (catatan eksklusif FK UNAIR).

Menulis berkas "overlay" di samping tiap JSON sumber:  X.json -> X.en.json
    {"v": 1, "s": {"/questions/12/explanation": "…English…", …}}
Sumber (bahasa Indonesia) TIDAK diubah. Server menimpa string sumber dengan overlay saat ?lang=en;
bila sebuah string tidak ada di overlay, yang tampil tetap bahasa Indonesia.

Pemakaian (butuh: pip install ctranslate2 sentencepiece, model NLLB yang sudah dikonversi):
    python3 translate.py --model /path/nllb-ct2 --tok /path/nllb-hf-snapshot --only catatan-fk/skimming
    python3 translate.py ... --stats          # hitung saja, tanpa menerjemahkan
Hasil kalimat disimpan di --cache (JSON) sehingga bisa dilanjutkan dan string yang sama tidak diterjemahkan dua kali.
"""
import argparse, glob, json, os, re, sys, time, hashlib

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..', 'content'))
SUBJECT_DIRS = ['catatan-pa', 'catatan-pk', 'catatan-fk']

# Kunci yang berisi teks bacaan (disalin dari sensus kunci di data). Kunci lain (id, kode, url, kunci jawaban, svg) dibiarkan.
PROSE_KEYS = {
    'explanation', 'stem', 'standar', 'ringkas', 'dariNol', 'benar', 'isi', 'caption', 'alt', 'pemicu', 'jawab', 'lihat',
    'tanya', 'catatan', 'judul', 'judulId', 'label', 'text', 'baris', 'a', 't', 'belakang', 'depan', 'langkah', 'kenapa',
    'mikro', 'makro', 'klinis', 'nilai', 'butir', 'kolom', 'deskripsi', 'alasan', 'pertanyaan', 'note', 'imageNote',
    'pembuka', 'ciriKunci', 'nama', 'organ', 'kelompok', 'description', 'name', 'title',
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'pesan', 'tip', 'ket', 'keterangan', 'hint', 'petunjuk', 'topic',
}
# Dikecualikan walau terlihat seperti teks: catatan internal peninjau, nama berkas, kutipan referensi.
SKIP_KEYS = {'perluDicek', 'sumberCek', 'luarBab', 'svg', 'id', 'k', 'key', 'img', 'src', 'url', 'href', 'material',
             'tautanBagian', 'subtopik', 'bab', 'mk', 'status', 'status_kunci', 'kind', 'tipe', 'jenis', 'nada', 'diperiksa',
             'questionId', 'kodeSkimming', 'exam', 'ujian', 'code', 'answer', 'kunci', 'slides', 'cari', 'references'}

STOP = set('yang dan di ke dari pada untuk dengan adalah atau ini itu tidak karena sebagai dapat oleh akan juga lebih saat ada antara bisa '
           'jika bila saja sudah belum maka sehingga serta dalam hanya setelah sebelum kembali bukan seperti terhadap '
           'tetapi namun pasien penyakit kasus soal jawaban benar salah paling tepat'.split())


# Istilah yang sering salah diterjemahkan mesin (mis. "hati" -> "heart"). Diganti ke bahasa Inggris SEBELUM diterjemahkan,
# sehingga model hanya menyalin istilahnya. Kunci dicocokkan sebagai kata utuh, huruf besar-kecil mengikuti sumber.
GLOSSARY = {
    'hati': 'liver', 'limpa': 'spleen', 'KGB': 'lymph nodes', 'kelenjar getah bening': 'lymph node', 'ginjal': 'kidney',
    'jantung': 'heart', 'usus': 'intestine', 'lambung': 'stomach', 'paru-paru': 'lungs', 'paru': 'lung', 'otak': 'brain',
    'tulang': 'bone', 'sumsum tulang': 'bone marrow', 'otot': 'muscle', 'kulit': 'skin', 'empedu': 'bile', 'darah': 'blood',
    'pembuluh darah': 'blood vessel', 'sel darah merah': 'red blood cell', 'sel darah putih': 'white blood cell', 'urin': 'urine',
    'syok': 'shock', 'hemoragi': 'hemorrhage', 'perdarahan': 'bleeding', 'radang': 'inflammation', 'peradangan': 'inflammation',
    'ganas': 'malignant', 'jinak': 'benign', 'luka': 'wound', 'demam': 'fever', 'nyeri': 'pain', 'mual': 'nausea',
    'muntah': 'vomiting', 'batuk': 'cough', 'sesak napas': 'shortness of breath', 'diare': 'diarrhea', 'kejang': 'seizure',
    'payudara': 'breast', 'rahim': 'uterus', 'jejas': 'injury', 'parut': 'scar', 'minggu-bulan': 'weeks to months',
    'dosen': 'lecturer', 'dicocokkan': 'matched', 'pembahasan': 'explanation', 'kadar': 'level', 'obat': 'drug',
    'penghambat': 'inhibitor', 'pengguna': 'user', 'edema': 'edema', 'hepar': 'liver', 'ulu hati': 'epigastrium', 'tulang rawan': 'cartilage', 'SSP': 'CNS', 'basiler': 'bacillary', 'ruam kulit': 'skin rash', 'soal': 'question', 'kerja sedang': 'intermediate-acting', 'ginjal-': 'kidney-',
}
_GL = sorted(GLOSSARY, key=len, reverse=True)
_GL_RE = re.compile(r'(?<![\w-])(' + '|'.join(re.escape(k) for k in _GL) + r')(?![\w-])', re.I)


def glossed(s):
    def sub(m):
        w = m.group(1); en = GLOSSARY.get(w) or GLOSSARY.get(w.lower()) or GLOSSARY.get(w.upper())
        if en is None:
            return w
        return en[0].upper() + en[1:] if w[:1].isupper() and w != w.upper() or (w.isupper() and len(w) == 1) else en
    return _GL_RE.sub(sub, s)

# Karakter yang tidak dikenal model (jadi "⁇") dipetakan ke ASCII sebelum diterjemahkan.
ASCII_MAP = {'–': '-', '—': ' - ', '⁺': '+', '⁻': '-', '’': "'", '‘': "'", '”': '"', '“': '"', '…': '...', '↔': '<->', '⇌': '<=>',
             '²': '^2', '³': '^3', '¹': '^1', '⁴': '^4', '⁶': '^6', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '½': '1/2',
             'µ': 'μ', 'º': '°', '⚠': '', '\ufe0f': ''}


def ascii_safe(s):
    import unicodedata
    out = []
    for ch in s:
        if ch in ASCII_MAP:
            out.append(ASCII_MAP[ch])
        elif ord(ch) > 0x2000 and unicodedata.category(ch).startswith(('L', 'N')) and unicodedata.normalize('NFKC', ch) != ch:
            out.append(unicodedata.normalize('NFKC', ch))
        else:
            out.append(ch)
    return re.sub(r'  +', ' ', ''.join(out)).strip()


# Teks asal-usul/kode yang bukan bahan belajar (tidak diterjemahkan).
SKIP_TEXT = re.compile(r'^(HTML|PDF|Repo|Slide|Sheet|Kunci dari|Kunci dan pembahasan dari|Bank soal|Sumber:)\b|·\s*(Q|R|N)\d+|\.(pdf|html|docx|pptx)\b', re.I)

TOKEN = re.compile(r'(\{\{[a-z]+:[^}]*\}\}| \| )')
BULLET = re.compile(r'^(\s*(?:[-*+]|\d+[.)])\s+)(.*)$', re.S)


def is_candidate(key, s):
    if key in SKIP_KEYS or key not in PROSE_KEYS or not isinstance(s, str):
        return False
    t = s.strip()
    if len(t) < 2 or not re.search(r'[A-Za-zÀ-ÿ]{2}', t):
        return False
    if SKIP_TEXT.search(t):
        return False
    if re.match(r'^(https?://|data:|<svg)', t) or re.match(r'^[\w./#:-]+$', t) and ' ' not in t and key not in ('label', 'text', 'A', 'B', 'C', 'D', 'E', 'F', 't', 'nama', 'kolom', 'baris', 'name', 'title'):
        return False
    return True


def walk(obj, path, out, key=None):
    if isinstance(obj, str):
        if is_candidate(key, obj):
            out.append(('/' + '/'.join(map(str, path)), obj))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            walk(v, path + [i], out, key)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            if k in SKIP_KEYS and k != 'topic':
                continue
            walk(v, path + [k], out, k)


def segments(text):
    """Pecah string menjadi bagian yang diterjemahkan dan bagian yang dibiarkan (token {{…}}, spasi/barisbaru)."""
    parts = []
    for line in re.split(r'(\n)', text):
        if line == '\n':
            parts.append(('keep', line)); continue
        for piece in TOKEN.split(line):
            if not piece:
                continue
            if TOKEN.fullmatch(piece):
                parts.append(('keep', piece)); continue
            m = BULLET.match(piece)
            lead, body = (m.group(1), m.group(2)) if m else ('', piece)
            if lead:
                parts.append(('keep', lead))
            lead_ws = re.match(r'^\s*', body).group(0)
            trail_ws = re.search(r'\s*$', body).group(0)
            core = body.strip()
            if lead_ws:
                parts.append(('keep', lead_ws))
            if core:
                for sent in split_sentences(core):
                    parts.append(('tr', sent))
                    parts.append(('keep', ' '))
                parts.pop()
            if trail_ws:
                parts.append(('keep', trail_ws))
    return parts


def split_sentences(s):
    out = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9*(\[“"])', s)
    # gabungkan potongan yang terlalu pendek (singkatan seperti "mis." atau "dr.")
    merged = []
    for p in out:
        if merged and (len(merged[-1]) < 12 or re.search(r'\b(mis|dr|dll|dsb|vs|no|sp|ca|tbc|spp|Gambar|Tabel|Sel|Fig)\.$', merged[-1])):
            merged[-1] += ' ' + p
        else:
            merged.append(p)
    return merged


class Engine:
    def __init__(self, model, tok, beam=3):
        import ctranslate2, sentencepiece as spm
        self.tr = ctranslate2.Translator(model, device='cpu', inter_threads=1, intra_threads=os.cpu_count() or 4)
        self.sp = spm.SentencePieceProcessor(os.path.join(tok, 'sentencepiece.bpe.model'))
        self.beam = beam

    def run(self, sents):
        return self._run(sents)

    def _run(self, sents):
        src = [['ind_Latn'] + self.sp.encode(ascii_safe(glossed(s)), out_type=str) + ['</s>'] for s in sents]
        order = sorted(range(len(src)), key=lambda i: len(src[i]))
        res = self.tr.translate_batch([src[i] for i in order], target_prefix=[['eng_Latn']] * len(src), beam_size=self.beam,
                                      max_decoding_length=512, max_batch_size=1536, batch_type='tokens', repetition_penalty=1.1, no_repeat_ngram_size=0)
        out = [None] * len(src)
        for rank, i in enumerate(order):
            toks = res[rank].hypotheses[0]
            if toks and toks[0] == 'eng_Latn':
                toks = toks[1:]
            out[i] = self.sp.decode(toks)
        return out


NUMWORDS = {'zero': 0, 'one': 1, 'once': 1, 'two': 2, 'twice': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
            'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15, 'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19,
            'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50, 'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90, 'hundred': 100, 'half': 0.5}


def numbers_kept(src, dst):
    """Setiap angka di sumber harus muncul di terjemahan (sebagai angka atau kata bilangan); angka tambahan di terjemahan diabaikan."""
    norm = lambda t: str(float(t.replace(',', '.'))).rstrip('0').rstrip('.')
    have = {norm(t) for t in re.findall(r'\d+(?:[.,]\d+)?', dst)}
    for w in re.findall(r'[a-z]+', dst.lower()):
        if w in NUMWORDS:
            have.add(norm(str(NUMWORDS[w])))
    if 'twenty' in dst.lower() or 'thirty' in dst.lower():
        have |= {norm(str(a + b)) for a in (20, 30, 40, 50, 60, 70, 80, 90) for b in range(1, 10)}
    return all(norm(t) in have for t in re.findall(r'\d+(?:[.,]\d+)?', ascii_safe(src)))


def clean(src, dst):
    """Rapikan keluaran mesin yang menambah kalimat karangan: bila sumber satu kalimat, buang kalimat tambahan; satu kata tidak diberi 'The'."""
    if not re.search(r'[.!?]\s+\S', src.strip()):
        m = re.match(r'(.+?[a-z0-9)\]][.!?])\s+[A-Z]', dst.strip(), re.S)
        if m and not re.search(r'\b(?:e\.g|i\.e|vs|Dr|approx)\.$', m.group(1)):
            dst = m.group(1)
            if not re.search(r'[.!?]$', src.strip()):
                dst = dst.rstrip('.')
    if len(src.split()) == 1 and dst.startswith('The ') and not src.startswith('The'):
        dst = dst[4:]
        dst = dst[:1].upper() + dst[1:]
    return dst


def valid(src, dst):
    """Tolak hasil yang kemungkinan rusak: kalimat hilang/ditambah, angka berubah, sisa kata Indonesia, karakter tak dikenal."""
    if not dst.strip() or '\u2047' in dst:
        return False
    plain = lambda x: re.sub(r'[*`_]', '', x)
    ratio = len(plain(dst)) / max(len(plain(src)), 1)
    if len(plain(src)) > 8 and not (0.5 <= ratio <= 2.3):
        return False
    if len(re.findall(r'\b(?:yang|dan|pada|untuk|dengan|adalah|karena|dari|dalam|tidak|atau)\b', dst)) >= 2 and len(dst) > 20:
        return False
    if not numbers_kept(src, dst):
        return False
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--model'); ap.add_argument('--tok')
    ap.add_argument('--only', action='append', help='awalan jalur relatif terhadap content/, mis. catatan-fk/skimming')
    ap.add_argument('--cache', default='/tmp/uner-translate-cache.json')
    ap.add_argument('--stats', action='store_true')
    ap.add_argument('--retry-failed', action='store_true', help='coba lagi kalimat yang sebelumnya gagal validasi')
    ap.add_argument('--beam', type=int, default=3)
    ap.add_argument('--missing', action='store_true', help='hanya string yang belum punya terjemahan (atau sumbernya berubah); overlay lama dipertahankan dan digabung')
    a = ap.parse_args()

    files = []
    for sub in SUBJECT_DIRS:
        for f in glob.glob(os.path.join(ROOT, sub, '**', '*.json'), recursive=True):
            rel = os.path.relpath(f, ROOT)
            if f.endswith('.en.json') or '/assets/' in f or '/referensi/' in f or '/_' in f or os.path.basename(f) in ('_meta.json', '_peta.json'):
                continue
            if a.only and not any(rel.startswith(p) for p in a.only):
                continue
            files.append(f)
    files.sort()

    plan = {}
    todo = {}
    for f in files:
        try:
            data = json.load(open(f))
        except Exception:
            continue
        found = []
        walk(data, [], found)
        if a.missing:  # lewati string yang sudah diterjemahkan dan sumbernya belum berubah
            en = f[:-5] + '.en.json'
            old = json.load(open(en)) if os.path.exists(en) else {}
            hs0 = old.get('h', {})
            found = [(p, s) for p, s in found if hs0.get(p) != hashlib.sha1(s.encode()).hexdigest()[:8] and not (p in old.get('s', {}) and p not in hs0)]
        if found:
            plan[f] = found
            for _, s in found:
                for kind, seg in segments(s):
                    if kind == 'tr':
                        todo[seg] = None
    words = sum(len(s.split()) for s in todo)
    print(f'{len(files)} berkas, {len(plan)} berisi teks, {len(todo)} kalimat unik, ±{words} kata', file=sys.stderr)
    if a.stats:
        return

    cache = json.load(open(a.cache)) if os.path.exists(a.cache) else {}
    eng = Engine(a.model, a.tok, a.beam)
    pending = [s for s in todo if s not in cache or (a.retry_failed and cache[s] is None)]
    print(f'{len(pending)} kalimat belum diterjemahkan', file=sys.stderr)
    t0 = time.time(); CH = 400; done = 0
    for i in range(0, len(pending), CH):
        batch = pending[i:i + CH]
        for s, d in zip(batch, eng.run(batch)):
            d = clean(s, d)
            cache[s] = d if valid(s, d) and s.count('**') == d.count('**') and s.count('*') == d.count('*') else ('RETRY' if valid(s, d) else None)
        retry = [s for s in batch if cache[s] == 'RETRY']
        if retry:  # penanda tebal/miring rusak: terjemahkan tanpa penanda (isi tetap benar, hanya tanpa cetak tebal)
            for s, d in zip(retry, eng.run([re.sub(r'[*]+', '', x) for x in retry])):
                cache[s] = d if valid(re.sub(r'[*]+', '', s), d) else None
        done += len(batch)
        json.dump(cache, open(a.cache + '.tmp', 'w'), ensure_ascii=False); os.replace(a.cache + '.tmp', a.cache)
        el = time.time() - t0
        print(f'{done}/{len(pending)} kalimat, {el/60:.1f} menit, sisa ±{(len(pending)-done)*el/done/60:.0f} menit', file=sys.stderr, flush=True)

    kept = dropped = 0
    for f, found in plan.items():
        ov = {}; hs = {}
        if a.missing:
            en = f[:-5] + '.en.json'
            old = json.load(open(en)) if os.path.exists(en) else {}
            ov = dict(old.get('s', {})); hs = dict(old.get('h', {}))
        for path, s in found:
            parts = segments(s); rebuilt = []; ok = True
            for kind, seg in parts:
                if kind == 'keep':
                    rebuilt.append(seg)
                else:
                    d = cache.get(seg)
                    d = clean(seg, d) if isinstance(d, str) else d
                    if d is None or d == 'RETRY' or not valid(seg, d):
                        ok = False; break
                    rebuilt.append(d)
            if ok:
                text = ''.join(rebuilt)
                if text != s:
                    ov[path] = text; hs[path] = hashlib.sha1(s.encode()).hexdigest()[:8]; kept += 1
            else:
                dropped += 1
        if ov:
            with open(f[:-5] + '.en.json', 'w') as fh:
                json.dump({'v': 1, 's': ov, 'h': hs}, fh, ensure_ascii=False, separators=(',', ':'))
    print(f'overlay: {kept} string diterjemahkan, {dropped} dipertahankan Indonesia (validasi gagal)', file=sys.stderr)


if __name__ == '__main__':
    main()

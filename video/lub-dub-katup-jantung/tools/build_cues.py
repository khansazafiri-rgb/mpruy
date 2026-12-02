"""Membuat cues.json (jadwal bersama panggung + audio), takarir SRT/VTT, dan DAFTAR PERISTIWA S1/S2 dari SATU fase siklus bersama.
Waktu kata = ASR faster-whisper atas narasi Google AI Studio asli (audio/asr.json). TEKS takarir = naskah pemesan (ASR salah dengar "statuskop", "lup-dup", "tricuspit", "bilis", dll.).
Fase siklus: Phi(t) (detik-siklus; satu siklus = 0,80 dtk; S1 saat Phi = 0,8 n; S2 saat Phi = 0,8 n + 0,33). Phi dibangun dari kunci (t, Phi) linear + sedikit variasi denyut (RSA) pada segmen laju-normal.
Semua visual (katup, tekanan, aliran) dan SEMUA bunyi S1/S2 dihitung dari Phi yang sama. Peristiwa bunyi yang jatuh di jeda narasi diberi level penuh; yang jatuh di bawah suara narator diberi level rendah.
Pemakaian: python3 tools/build_cues.py"""
import json, math, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CUT = 89.48; EDU_DUR = 91.10; OUTRO_DUR = 16.20; DUR = EDU_DUR + OUTRO_DUR
CYC, TS2 = 0.80, 0.33
# ---- kunci fase: (t, Phi); dua kunci dengan t sama = lompatan (potongan adegan). rsa = (t0, t1, amplitudo, periode) pada segmen laju-normal
KEYS = [(0.0, -0.20), (7.90, 7.70), (7.90, 8.43), (8.10, 8.43), (18.38, 8.76), (25.10, 8.80), (35.86, 8.89), (40.82, 9.04), (44.28, 9.10), (47.20, 9.115), (49.45, 9.13), (52.60, 9.23), (54.30, 9.50), (69.20, 24.40), (71.20, 24.80), (73.40, 25.60), (77.00, 26.40), (81.00, 27.20), (84.90, 27.98),
        (84.90, 27.93), (91.30, 34.33)]
RSA = [(0.0, 7.90, 0.020, 3.3), (54.30, 69.20, 0.020, 3.7), (84.90, 91.30, 0.018, 3.1)]
def phi(t):
    base = None
    for i in range(len(KEYS) - 1):
        (t0, p0), (t1, p1) = KEYS[i], KEYS[i + 1]
        if t1 > t0 and t0 <= t <= t1: base = p0 + (p1 - p0) * (t - t0) / (t1 - t0); break
    if base is None: base = KEYS[-1][1] if t > KEYS[-1][0] else KEYS[0][1]
    for r0, r1, a, per in RSA:
        if r0 <= t <= r1:
            u = (t - r0) / (r1 - r0); base += a * math.sin(2 * math.pi * (t - r0) / per) * math.sin(math.pi * u) ** 0.5; break
    return base
def events():
    ev = []
    for i in range(len(KEYS) - 1):
        (t0, p0), (t1, p1) = KEYS[i], KEYS[i + 1]
        if t1 <= t0: continue
        n0 = math.floor(p0 / CYC) - 1; n1 = math.ceil(p1 / CYC) + 1
        for n in range(n0, n1 + 1):
            for kind, off in (('S1', 0.0), ('S2', TS2)):
                target = CYC * n + off
                if not (min(p0, p1) < target <= max(p0, p1) + 1e-9): continue
                lo, hi = t0, t1
                for _ in range(60):   # bagi dua pada phi(t) (termasuk RSA)
                    mid = (lo + hi) / 2
                    if phi(mid) < target: lo = mid
                    else: hi = mid
                ev.append({'kind': kind, 'n': n, 't': round(hi, 3), 'slow': (p1 - p0) / (t1 - t0) < 0.5})
    ev.sort(key=lambda e: (e['t'], e['kind'])); out = []
    for e in ev:
        if not out or abs(out[-1]['t'] - e['t']) > 0.05 or out[-1]['kind'] != e['kind']: out.append(e)
    return out
# ---- kata dan jeda narasi (dari ASR)
asr = json.load(open(os.path.join(H, 'audio', 'asr.json')))
words = [(w['s'], w['e']) for s in asr for w in s['words']]
def level(t):
    """1,0 = bunyi jatuh di jeda narasi; 0,6 = hanya menyentuh tepi kata (awal atau akhir); 0,3 = di bawah suara narator"""
    a, b = t - 0.03, t + 0.12; ov = [(s, e) for s, e in words if s < b and e > a]
    if not ov: return 1.0
    if all((s > t + 0.04) or (e < t + 0.03) for s, e in ov): return 0.6
    return 0.3
EV = events()
for e in EV: e['level'] = level(e['t']); e['free'] = e['level'] >= 0.99; e['mute'] = 69.2 <= e['t'] < 84.9    # contoh patologi: tanpa bunyi dan tanpa getaran (tidak ada rekaman murmur/bunyi patologis berlisensi)
W = {'saat': 0.0, 'lup': 2.96, 'apa': 4.62, 'dalam': 8.10, 'siklus': 9.12, 'darah': 10.34, 'serambi': 11.36, 'bilik': 11.94, 'terisi': 13.18,
     'katup1': 14.18, 'mitral1': 14.44, 'tricuspid1': 15.02, 'terbuka': 15.52, 'ketika1': 18.38, 'bilik2': 18.76, 'berkontraksi': 19.30, 'tekanannya1': 20.40, 'naik': 20.70,
     'katup2': 21.50, 'mitral2': 21.88, 'tricuspid2': 22.48, 'menutup1': 22.94, 'penutupan': 25.68, 'getaran': 26.36, 's1a': 30.62, 'lup2': 31.76,
     'tekanan': 33.14, 'membuka': 35.16, 'aorta1': 35.86, 'pulmonal1': 36.48, 'darah3': 37.70, 'dipompa': 38.16, 'tubuh': 38.88,
     'ketika2': 40.82, 'relaksasi': 41.88, 'tekanannya2': 42.92, 'turun': 43.28, 'sempat': 44.68, 'kembali': 45.72, 'menutup2': 48.96, 'getaran2': 49.94, 's2a': 52.78, 'dub': 53.80,
     'urutannya': 55.18, 's1b': 56.94, 'sistol': 58.10, 's2b': 59.50, 'diastol': 61.80, 'karena': 62.70, 'antara': 66.08, 'setelah': 67.70,
     'patologis': 69.58, 'menyempit': 71.00, 'maju': 72.40, 'bocor': 74.32, 'balik': 75.64, 'bising': 79.26, 'namun': 79.90, 'waktu': 85.36}
CAP = [
 (0.00, 1.30, 'Saat stetoskop ditempelkan ke dada,'), (2.28, 4.16, 'kita mendengar "lub-dub".'), (4.60, 6.22, 'Apa yang terjadi di jantung'), (6.24, 7.34, 'pada masing-masing bunyi itu?'),
 (8.08, 10.30, 'Dalam satu siklus jantung,'), (10.32, 12.22, 'darah mengalir dari serambi ke bilik'), (12.24, 13.50, 'saat bilik sedang terisi.'),
 (14.16, 15.88, 'Katup mitral dan trikuspid terbuka'), (15.90, 17.66, 'untuk memungkinkan aliran itu.'),
 (18.36, 20.38, 'Ketika bilik mulai berkontraksi,'), (20.40, 21.02, 'tekanannya naik.'),
 (21.48, 23.38, 'Katup mitral dan trikuspid menutup'), (23.40, 25.02, 'agar darah tidak kembali ke serambi.'),
 (25.66, 27.56, 'Penutupan dan getaran struktur jantung'), (27.58, 28.86, 'serta darah di sekitarnya'), (28.84, 32.34, 'menghasilkan bunyi pertama, S1 atau "lub".'),
 (33.12, 34.86, 'Tekanan bilik kemudian cukup tinggi'), (34.88, 37.10, 'untuk membuka katup aorta dan pulmonal.'), (37.68, 39.95, 'Darah dipompa menuju tubuh dan paru-paru.'),
 (40.80, 42.90, 'Ketika bilik mulai relaksasi,'), (42.92, 43.66, 'tekanannya turun.'), (44.26, 46.04, 'Darah sempat cenderung bergerak kembali'), (46.06, 46.90, 'dari pembuluh besar,'), (47.18, 49.40, 'sehingga katup aorta dan pulmonal menutup.'),
 (49.92, 51.16, 'Getaran pada peristiwa ini'), (51.18, 54.32, 'menghasilkan bunyi kedua, S2 atau "dub".'),
 (55.16, 56.92, 'Urutannya penting:'), (56.94, 58.86, 'S1 menandai awal sistol bilik,'), (59.08, 60.46, 'sedangkan S2 menandai'), (60.48, 62.34, 'akhir sistol dan awal diastol.'),
 (62.68, 64.56, 'Karena itu, kita dapat mendengar'), (64.58, 66.30, 'apakah bunyi tambahan terjadi'), (66.32, 68.38, 'di antara S1 dan S2, atau setelah S2.'),
 (69.14, 70.68, 'Secara patologis,'), (70.70, 71.40, 'katup yang menyempit'), (71.42, 72.82, 'dapat mengganggu aliran maju,'), (73.30, 74.68, 'sedangkan katup yang bocor'), (74.70, 76.04, 'memungkinkan aliran balik.'),
 (76.58, 78.40, 'Aliran dan getaran yang berubah'), (78.42, 79.92, 'dapat menghasilkan bising jantung.'),
 (79.90, 82.12, 'Namun, satu bunyi tambahan saja'), (82.14, 83.54, 'belum cukup untuk'), (83.56, 84.96, 'menetapkan penyakit tertentu;'),
 (85.34, 87.10, 'waktu, lokasi,'), (87.12, 89.20, 'dan pemeriksaan lain tetap diperlukan.'),
]
cues = {'dur': round(DUR, 2), 'edu_dur': EDU_DUR, 'outro_dur': OUTRO_DUR, 'cut': CUT, 'cyc': CYC, 'ts2': TS2, 'keys': KEYS, 'rsa': RSA, 'events': EV, 'w': W, 'cap': [[a, b, t] for a, b, t in CAP]}
OUT = os.path.join(H, 'audio', 'asr-outro.json')
outro_lines = [(EDU_DUR + s['start'], EDU_DUR + s['end'], s['text']) for s in json.load(open(OUT))] if os.path.exists(OUT) else []
def ts(t, sep): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s - int(s)) * 1000)):03d}'
rows = [(a, b, t) for a, b, t in CAP] + outro_lines
json.dump(cues, open(os.path.join(H, 'cues.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(H, 'takarir.srt'), 'w') as f:
    for i, (a, b, t) in enumerate(rows, 1): f.write(f'{i}\n{ts(a, ",")} --> {ts(b, ",")}\n{t}\n\n')
with open(os.path.join(H, 'takarir.vtt'), 'w') as f:
    f.write('WEBVTT\n\n')
    for a, b, t in rows: f.write(f'{ts(a, ".")} --> {ts(b, ".")}\n{t}\n\n')
print('dur', cues['dur'], 'cap edu', len(CAP), 'cap outro', len(outro_lines), 'events', len(EV))
for e in EV:
    if e['level'] >= 0.6: print(e['kind'], e['t'], e['level'])

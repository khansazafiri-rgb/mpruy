"""Membuat cues.json (jadwal bersama panggung + audio) dan takarir SRT/VTT.
Waktu kata = ASR faster-whisper atas narasi Google AI Studio asli (audio/asr.json, model small, bahasa id).
TEKS takarir = naskah pemesan (ASR salah dengar: "gatal"->"gatel", "sel mast"->"selmas", "memperoleh"->"memprolek", "saraf"->"sarap",
"pembuluh"->"pembulu/pemburu", "air liur"->"airliur"), jadi kalimat diambil dari NASKAH.md, bukan dari ASR.
Audio asli = 77,53 dtk; narator selesai 77,26 dtk. Edukasi = audio utuh + ekor penutup bersih sampai EDU_DUR. Master outro (16,20 dtk) ditempel utuh sesudahnya.
Pemakaian: python3 tools/build_cues.py"""
import json, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CUT = 77.53; EDU_DUR = 78.00; OUTRO_DUR = 16.20; DUR = EDU_DUR + OUTRO_DUR
W = {  # detik (ASR, kata kunci)
 'pergi': 0.60, 'gatal1': 2.34, 'membentol': 2.80, 'kenapa': 3.90, 'digigit': 5.56,
 'normalnya': 6.74, 'penghalang': 8.26, 'luar': 9.42, 'jaringan': 9.92,
 'saat': 11.46, 'betina': 11.96, 'mengambil': 12.32, 'darah1': 12.72, 'alat': 13.50, 'menembus': 14.12, 'memasukkan': 15.04, 'airliur1': 15.54,
 'komponen1': 16.82, 'membantu': 18.04, 'memperoleh': 18.76, 'darah2': 19.10,
 'tetapi': 19.90, 'tubuh': 20.56, 'dikenali': 22.06, 'asing': 22.94,
 'dikulit': 23.94, 'pernah': 24.70, 'terpapar': 24.96, 'sebagian': 25.92, 'cepat': 26.88,
 'protein': 27.26, 'airliur2': 28.44, 'memicu': 29.32, 'selmas1': 29.74, 'antaralain': 30.46, 'antibodi': 31.34, 'ige': 31.70,
 'selmas2': 32.66, 'kemudian': 33.36, 'melepaskan': 33.70, 'histamin1': 34.14, 'mediator1': 34.66,
 'pembuluh1': 35.92, 'melebar': 36.70, 'dindingnya': 37.74, 'mudah': 38.18, 'cairan': 38.80, 'terbentuklah': 39.88, 'kemerahan1': 40.42, 'bentol1': 41.10,
 'histamin2': 42.02, 'merangsang': 43.72, 'ujung': 44.14, 'saraf1': 44.36, 'gatal2': 45.04,
 'sinyalnya': 46.04, 'berjalan': 46.68, 'sistem': 47.48, 'pusat': 47.96, 'disitulah': 48.70, 'merasakan': 49.56, 'menggaruk1': 50.64,
 'adapula': 51.64, 'lebihlambat': 52.98, 'selimun': 53.52, 'imun': 54.44, 'berkumpul': 54.70, 'gigitan': 55.52, 'benjolan': 56.64, 'gatal3': 57.12, 'bertahan': 57.90, 'pergi2': 58.90,
 'besarnya': 59.86, 'berbeda': 60.66, 'setiaporang': 61.34,
 'kalau': 62.50, 'berlebihan': 63.18, 'bengkak': 64.22, 'kemerahan2': 64.70, 'meluas': 65.30,
 'menggaruk2': 66.34, 'lecet': 67.14, 'merusak': 67.72, 'penghalang2': 68.12, 'infeksi': 69.84,
 'jadi': 70.86, 'bentolnya': 71.72, 'hasil': 72.38, 'airliur3': 73.16, 'respons': 74.26, 'imun2': 74.58, 'pembuluh2': 75.48, 'saraf2': 76.60, 'gatal4': 76.90,
}
CAP = [
 (0.00, 1.32, 'Nyamuknya sudah pergi,'), (1.36, 2.72, 'tapi kulit baru terasa gatal'), (2.72, 3.60, 'dan membentol.'),
 (3.88, 5.16, 'Kenapa reaksinya justru muncul'), (5.16, 6.15, 'setelah digigit?'),
 (6.72, 8.72, 'Normalnya, kulit menjadi penghalang'), (8.74, 9.72, 'antara lingkungan luar'), (9.72, 11.25, 'dan jaringan di bawahnya.'),
 (11.44, 13.42, 'Saat nyamuk betina mengambil darah,'), (13.48, 14.98, 'alat mulutnya menembus kulit'), (14.98, 16.50, 'dan memasukkan air liur.'),
 (16.80, 18.00, 'Komponen dalam air liur'), (18.00, 19.70, 'membantu nyamuk memperoleh darah.'),
 (19.88, 21.20, 'Tetapi bagi tubuh,'), (21.20, 22.90, 'komponen itu dapat dikenali'), (22.90, 23.60, 'sebagai zat asing.'),
 (23.92, 25.80, 'Di kulit yang sudah pernah terpapar,'), (25.80, 27.20, 'sebagian respons terjadi cepat.'),
 (27.24, 29.20, 'Protein dari air liur'), (29.20, 30.42, 'dapat memicu sel mast,'), (30.44, 32.45, 'antara lain melalui antibodi IgE.'),
 (32.64, 34.40, 'Sel mast kemudian melepaskan'), (34.40, 35.65, 'histamin dan mediator lain.'),
 (35.90, 37.60, 'Pembuluh darah kecil melebar,'), (37.62, 39.60, 'dindingnya lebih mudah dilalui cairan'), (39.62, 41.75, 'dan terbentuklah kemerahan serta bentol.'),
 (42.00, 43.70, 'Histamin dan mediator lain juga'), (43.70, 45.60, 'merangsang ujung saraf pendeteksi gatal.'),
 (46.00, 48.50, 'Sinyalnya berjalan ke sistem saraf pusat;'), (48.66, 50.46, 'di situlah kita merasakan'), (50.46, 51.40, 'dorongan untuk menggaruk.'),
 (51.60, 53.45, 'Ada pula respons yang muncul lebih lambat:'), (53.48, 55.95, 'sel-sel imun berkumpul di lokasi gigitan'), (55.98, 57.90, 'sehingga benjolan dan gatal dapat'), (57.92, 59.50, 'bertahan setelah nyamuk pergi.'),
 (59.84, 61.16, 'Besarnya respons berbeda'), (61.16, 62.20, 'pada setiap orang.'),
 (62.48, 64.20, 'Kalau reaksinya berlebihan,'), (64.20, 66.05, 'bengkak dan kemerahan dapat meluas.'),
 (66.32, 67.70, 'Menggaruk sampai kulit lecet juga'), (67.70, 68.90, 'merusak penghalang kulit'), (68.90, 70.60, 'dan meningkatkan peluang infeksi.'),
 (70.84, 72.70, 'Jadi, bentolnya adalah hasil'), (72.70, 74.22, 'interaksi air liur nyamuk,'), (74.24, 76.45, 'respons imun, pembuluh darah,'), (76.48, 77.60, 'dan saraf gatal.'),
]
cues = {'dur': round(DUR, 2), 'edu_dur': EDU_DUR, 'outro_dur': OUTRO_DUR, 'cut': CUT, 'w': W, 'cap': [[a, b, t] for a, b, t in CAP]}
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
print('dur', cues['dur'], 'cap edu', len(CAP), 'cap outro', len(outro_lines))

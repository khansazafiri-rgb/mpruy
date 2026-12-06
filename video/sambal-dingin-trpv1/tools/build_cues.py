"""Membuat cues.json dan takarir SRT/VTT. Waktu kata = ASR faster-whisper atas narasi Google AI Studio asli (audio/asr.json); TEKS takarir = naskah pemesan.
Audio asli 42,96 dtk (narasi selesai ±42,8). Edukasi = audio utuh + kartu identitas MEDCOEL sampai EDU_DUR. TIDAK ada master outro pada versi ini (permintaan pemesan).
Pemakaian: python3 tools/build_cues.py"""
import json, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CUT = 42.96; EDU_DUR = 46.0; DUR = EDU_DUR
W = {'dingin': 0.58, 'suap': 2.20, 'kebakar': 3.82, 'kok': 4.80, 'cabai': 6.80, 'kapsaisin1': 8.32, 'menyentuh': 9.84, 'mulut': 10.54, 'kapsaisin2': 11.28, 'mengaktifkan': 12.00, 'trpv1': 13.40, 'ujung': 14.64, 'saraf': 14.88,
     'kanal2': 15.98, 'panas': 17.24, 'tinggi': 18.24, 'begitu': 19.34, 'terbuka': 19.96, 'ion': 20.88, 'positif': 21.44, 'masuk': 21.98, 'muatannya': 23.48, 'berubah': 23.82,
     'kalau': 24.22, 'cukup': 25.56, 'besar': 25.76, 'sinyal': 27.02, 'otak': 27.68, 'terbakar': 30.00, 'jadi': 31.06, 'panas2': 32.14, 'sambalnya': 32.92,
     'makanan': 33.90, 'suhu': 34.28, 'kapsaisin3': 35.10, 'pemicu': 36.26, 'mengaktifkan2': 37.54, 'sama': 38.54, 'itu': 39.28, 'dingin2': 40.52, 'menyengat': 42.10}
CAP = [(0.00, 1.30, 'Sambalnya sudah dingin,'), (1.34, 2.92, 'tapi baru satu suap,'), (2.94, 4.50, 'mulutmu rasanya kayak kebakar.'), (4.78, 5.60, 'Kok bisa?'),
 (6.18, 8.96, 'Di cabai ada zat bernama kapsaisin.'),
 (9.50, 11.26, 'Saat menyentuh bagian dalam mulut,'), (11.28, 12.96, 'kapsaisin bisa mengaktifkan kanal'), (12.98, 15.66, 'bernama TRPV1 di ujung saraf sensorik.'),
 (15.96, 17.22, 'Kanal ini juga bisa aktif'), (17.24, 18.62, 'saat terkena panas yang cukup tinggi.'),
 (19.32, 20.86, 'Begitu kanalnya terbuka,'), (20.88, 22.72, 'ion bermuatan positif masuk'), (22.74, 24.20, 'ke ujung saraf. Muatannya berubah.'),
 (24.20, 25.98, 'Kalau perubahannya cukup besar,'), (26.00, 28.46, 'saraf mengirim sinyal menuju otak,'), (28.48, 30.60, 'dan kamu merasakan sensasi terbakar.'),
 (31.04, 33.36, 'Jadi, yang panas belum tentu sambalnya.'),
 (33.88, 35.88, 'Makanan bersuhu tinggi dan kapsaisin'), (35.90, 37.20, 'adalah dua pemicu berbeda'), (37.22, 38.82, 'yang bisa mengaktifkan kanal yang sama.'),
 (39.26, 41.50, 'Itu sebabnya, sambal dingin pun'), (41.52, 42.96, 'bisa terasa seperti menyengat.')]
json.dump({'dur': DUR, 'edu_dur': EDU_DUR, 'cut': CUT, 'w': W, 'cap': [[a, b, t] for a, b, t in CAP]}, open(os.path.join(H, 'cues.json'), 'w'), ensure_ascii=False, indent=1)
def ts(t, sep): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s - int(s)) * 1000)):03d}'
with open(os.path.join(H, 'takarir.srt'), 'w') as f:
    for i, (a, b, t) in enumerate(CAP, 1): f.write(f'{i}\n{ts(a, ",")} --> {ts(b, ",")}\n{t}\n\n')
with open(os.path.join(H, 'takarir.vtt'), 'w') as f:
    f.write('WEBVTT\n\n')
    for a, b, t in CAP: f.write(f'{ts(a, ".")} --> {ts(b, ".")}\n{t}\n\n')
print('dur', DUR, 'cap', len(CAP))

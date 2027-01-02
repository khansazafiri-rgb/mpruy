"""Membuat cues.json dan takarir SRT/VTT. Waktu kata = ASR faster-whisper atas narasi Google AI Studio asli (audio/asr.json); TEKS takarir = naskah pemesan.
Audio asli 34,21 dtk (narasi selesai ±33,9). Video = 40,0 dtk: audio utuh + tahan kartu logo MEDCOEL sampai DUR. Tanpa outro promo kedua.
Pemakaian: python3 tools/build_cues.py"""
import json, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CUT = 34.21; DUR = 40.0
W = {'benar': 0.42, 'kenapa': 2.42, 'pilihB': 3.16, 'cuma': 4.12, 'nebak': 5.34, 'pas': 7.22, 'medcoel': 8.46, 'catet': 9.28, 'satuhal': 9.52, 'cekjawab': 10.26,
     'yakin': 11.44, 'ragu': 12.66, 'bener2': 14.08, 'ragu2': 14.98, 'geser': 16.08, 'baca': 16.92, 'pembahasan': 17.26, 'cari': 18.62, 'petunjuk': 19.06, 'lainnya': 21.90,
     'dicatatan': 23.50, 'tulis': 24.10, 'petunjuknya': 24.64, 'bukan': 25.56, 'hurufnya': 25.72, 'berubah': 27.50, 'tapi2': 27.94, 'dipakai': 30.22, 'coba': 31.06, 'url': 33.04}
CAP = [(0.00, 1.24, 'Jawabanmu benar.'), (1.26, 3.66, 'Tapi kalau aku tanya kenapa kamu pilih B,'), (3.70, 4.80, 'jawabannya cuma,'), (4.96, 6.40, '“Tadi nebak.”'),
 (7.22, 9.26, 'Pas latihan soal di MEDCOEL,'), (9.28, 11.00, 'catat satu hal sebelum cek jawaban:'), (11.22, 13.30, 'kamu yakin atau masih ragu?'),
 (13.54, 15.60, 'Kalau ternyata benar tapi tadi ragu,'), (15.66, 17.20, 'jangan langsung geser.'), (17.22, 18.55, 'Baca pembahasannya.'),
 (18.62, 20.50, 'Cari satu petunjuk yang bikin jawaban itu'), (20.52, 22.90, 'lebih masuk akal daripada pilihan yang lain.'),
 (23.50, 25.50, 'Di catatanmu, tulis petunjuknya,'), (25.54, 26.70, 'bukan hurufnya.'), (26.80, 27.90, 'Soalnya bisa berubah.'),
 (27.94, 29.70, 'Tapi cara kamu mengenali petunjuk itu'), (29.72, 30.95, 'masih bisa dipakai.'), (31.06, 32.90, 'Coba di sesi latihan berikutnya,'), (32.92, 34.21, 'di medcoel.com')]
json.dump({'dur': DUR, 'cut': CUT, 'w': W, 'cap': [[a, b, t] for a, b, t in CAP]}, open(os.path.join(H, 'cues.json'), 'w'), ensure_ascii=False, indent=1)
def ts(t, sep): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s - int(s)) * 1000)):03d}'
with open(os.path.join(H, 'takarir.srt'), 'w') as f:
    for i, (a, b, t) in enumerate(CAP, 1): f.write(f'{i}\n{ts(a, ",")} --> {ts(b, ",")}\n{t}\n\n')
with open(os.path.join(H, 'takarir.vtt'), 'w') as f:
    f.write('WEBVTT\n\n')
    for a, b, t in CAP: f.write(f'{ts(a, ".")} --> {ts(b, ".")}\n{t}\n\n')
print('dur', DUR, 'cap', len(CAP))

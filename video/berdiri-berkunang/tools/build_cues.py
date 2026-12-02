"""Membuat cues.json (jadwal bersama panggung + audio) dan takarir SRT/VTT.
Waktu kata = ASR faster-whisper atas narasi Google AI Studio asli (audio/asr.json). TEKS takarir = naskah pemesan
(ASR salah dengar "kipa" -> "kita", "dengut" -> "denyut", "sarap" -> "saraf", "orthostatic" -> "ortostatik", dll.).
Audio asli = 84,70 dtk, seluruhnya naskah edukasi; narator selesai 84,3 dtk. Edukasi = audio utuh + ekor penutup bersih sampai EDU_DUR.
Master outro (16,20 dtk) ditempel utuh sesudahnya. Pemakaian: python3 tools/build_cues.py"""
import json, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CUT = 84.70; EDU_DUR = 86.30; OUTRO_DUR = 16.20; DUR = EDU_DUR + OUTRO_DUR
W = {'berdiri': 0.92, 'berkunang': 2.80, 'apa': 3.80, 'duduk': 7.14, 'darah1': 7.80, 'jantung': 9.06, 'mudah': 10.00,
     'ketika': 10.96, 'berdiri2': 11.58, 'gravitasi': 12.56, 'menggeser': 13.14, 'tungkai': 14.32, 'perut': 14.88,
     'darah2': 15.62, 'vena': 16.70, 'berkurang': 17.04, 'sementara1': 17.54,
     'bilik': 18.58, 'sedikit': 19.84, 'volume': 21.10, 'denyut': 22.36, 'turun1': 22.82,
     'tekanan1': 23.90, 'turun2': 25.04, 'sesaat': 25.30,
     'jika': 25.72, 'aliran': 27.04, 'otak1': 27.62, 'menurun': 27.96, 'sebelum': 28.84, 'melayang': 31.44, 'menggelap': 32.74, 'berkunang2': 33.72,
     'tubuh': 35.16, 'mekanisme': 36.10, 'kompensasi1': 36.56,
     'reseptor': 37.78, 'sinus': 38.78, 'karotis': 38.96, 'lengkung': 39.68, 'aorta': 39.98, 'mendeteksi': 40.34, 'penurunan': 41.26,
     'sinyal': 42.66, 'pusat': 43.74, 'batang': 45.02, 'otak2': 45.22,
     'aktivitas': 46.22, 'simpatik': 47.00, 'meningkat': 47.42, 'denyut2': 48.38, 'kekuatan': 48.86, 'naik': 49.82, 'pembuluh': 50.94, 'menyempit': 51.42,
     'dengan': 51.82, 'tekanan2': 53.46, 'kembali': 55.44, 'terjaga': 55.76,
     'pada': 56.90, 'patologis': 57.82, 'kompensasi2': 58.84, 'mencukupi': 59.90,
     'misalnya': 60.86, 'volume2': 61.86, 'obat': 64.28, 'otonom': 66.24, 'terganggu': 66.62,
     'tekanan3': 67.64, 'rendah': 68.76, 'ini': 70.00, 'hipotensi': 70.58, 'kriteria': 72.52,
     'jadi': 74.24, 'semata': 76.00, 'kaki': 77.56, 'gejala': 77.98, 'perpindahan': 79.68, 'lebih': 81.06, 'cepat': 81.26, 'kemampuan': 82.10, 'otak3': 83.88}
CAP = [
 (0.00, 1.62, 'Dari duduk langsung berdiri,'), (1.64, 3.60, 'lalu pandangan sesaat berkunang-kunang.'), (3.78, 5.62, 'Apa yang berubah dalam beberapa detik itu?'),
 (6.44, 8.10, 'Saat duduk, darah masih dapat'), (8.12, 10.40, 'kembali ke jantung dengan relatif mudah.'),
 (10.94, 12.50, 'Ketika kita berdiri,'), (12.54, 14.30, 'gravitasi menggeser sebagian darah'), (14.32, 15.25, 'ke tungkai dan perut.'),
 (15.60, 17.95, 'Darah yang kembali melalui vena berkurang sementara.'),
 (18.56, 20.45, 'Bilik jantung terisi lebih sedikit,'), (20.48, 22.20, 'sehingga volume darah yang dipompa'), (22.22, 23.30, 'tiap denyut dapat turun.'),
 (23.88, 25.70, 'Tekanan darah pun bisa ikut turun sesaat.'),
 (25.70, 28.80, 'Jika aliran darah ke otak menurun cukup besar'), (28.82, 30.70, 'sebelum tubuh menyesuaikan diri,'), (30.84, 32.30, 'muncul rasa melayang,'), (32.32, 33.30, 'pandangan menggelap'), (33.32, 34.60, 'atau berkunang-kunang.'),
 (35.14, 37.20, 'Tubuh punya mekanisme kompensasi.'),
 (37.76, 39.60, 'Reseptor regang di sinus karotis'), (39.62, 41.25, 'dan lengkung aorta mendeteksi'), (41.26, 42.30, 'penurunan tekanan.'),
 (42.64, 44.00, 'Sinyal diteruskan ke pusat'), (44.02, 45.65, 'pengatur sirkulasi di batang otak.'),
 (46.20, 47.95, 'Aktivitas saraf simpatik meningkat:'), (48.00, 49.90, 'denyut dan kekuatan pompa jantung naik,'), (49.95, 51.78, 'sementara pembuluh darah menyempit.'),
 (51.80, 53.40, 'Dengan begitu, tekanan dan aliran'), (53.42, 56.20, 'darah ke otak biasanya kembali terjaga.'),
 (56.88, 58.80, 'Pada keadaan patologis,'), (58.82, 60.60, 'kompensasi ini bisa tidak mencukupi.'),
 (60.84, 63.50, 'Misalnya ketika volume cairan tubuh berkurang,'), (63.60, 65.20, 'ada pengaruh obat tertentu,'), (65.22, 67.30, 'atau sistem saraf otonom terganggu.'),
 (67.62, 69.60, 'Tekanan darah dapat tetap rendah saat berdiri.'),
 (69.98, 71.70, 'Ini disebut hipotensi ortostatik'), (71.72, 73.60, 'bila memenuhi kriteria pemeriksaan.'),
 (74.22, 76.55, 'Jadi, rasa berkunang-kunang bukan semata-mata'), (76.56, 77.95, 'karena "darah turun ke kaki".'),
 (77.96, 80.60, 'Gejalanya muncul ketika perpindahan darah'), (80.62, 82.50, 'terjadi lebih cepat daripada kemampuan'), (82.52, 84.45, 'sirkulasi menjaga aliran ke otak.'),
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

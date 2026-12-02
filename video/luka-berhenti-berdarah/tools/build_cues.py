"""Membuat cues.json (jadwal bersama panggung + audio) dan takarir SRT/VTT untuk "Kenapa luka berhenti berdarah?".
Waktu kata = ASR faster-whisper atas narasi Google AI Studio asli (audio/asr.json, model small, bahasa id).
TEKS takarir = naskah pemesan (ASR salah dengar: "pembuluh"->"pembulu", "von Willebrand"->"phone wille brand", "fibrin"->"vibrin", "perdarahan"->"perdaraan", "trombosit"->"terhombosit"), jadi kalimat diambil dari NASKAH.md, bukan dari ASR.
Audio asli = 88,29 dtk; narator selesai ~88,2 dtk. Sesudahnya ada ekor 3,2 dtk (hanya musik) untuk rangkuman visual bersama Raka. Edukasi = audio utuh + ekor penutup bersih sampai EDU_DUR. Master outro (16,20 dtk) ditempel utuh sesudahnya.
Pemakaian: python3 tools/build_cues.py"""
import json, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CUT = 88.29; EDU_DUR = 91.50; OUTRO_DUR = 16.20; DUR = EDU_DUR + OUTRO_DUR
W = {  # detik (ASR, kata kunci)
 'jari': 0.00, 'darah1': 1.30, 'berhenti': 2.64, 'apa': 4.12, 'darah2': 5.98,
 'saat': 7.74, 'utuh': 8.76, 'lapisan': 9.50, 'mengalir': 11.76, 'sembarangan': 13.38,
 'ketika': 14.56, 'terluka': 15.46, 'jaringan': 16.32, 'terbuka': 17.24, 'menyempit': 19.38, 'berkurang': 20.94,
 'tahap': 22.34, 'primer': 23.78, 'faktor': 24.74, 'vwf': 25.20, 'menempel': 26.70, 'cedera': 28.22,
 'berubah': 29.66, 'aktif': 30.56, 'merekrut': 31.46, 'mereka': 33.02, 'berikatan': 33.60, 'sumbatan1': 34.62, 'cepat': 36.40, 'belum': 37.64,
 'lalu': 38.98, 'sekunder': 39.84, 'rangkaian': 41.74, 'trombin1': 43.36, 'trombin2': 44.32, 'fibrinogen': 45.36, 'larut': 46.10, 'benang': 47.36, 'fibrin1': 47.72,
 'fibrin2': 48.62, 'jaring': 49.56, 'menstabilkan': 50.12, 'menahan': 52.06, 'luka': 53.30,
 'setelah': 54.52, 'diperbaiki': 55.54, 'selamanya': 58.36, 'sistem': 59.42, 'fibrinolisis': 59.78, 'mengurai': 61.04, 'diperlukan': 62.40,
 'mekanisme': 63.96, 'pola': 65.74, 'jika1': 67.42, 'trombosit2': 67.72, 'sulit': 69.40, 'perdarahan1': 70.60, 'kulit': 71.20, 'selaput': 71.86,
 'jika2': 74.12, 'faktor2': 74.48, 'penguatan': 76.04, 'perdarahan2': 78.02, 'dalam': 81.28,
 'sebaliknya': 81.50, 'pembekuan': 83.12, 'pembuluh': 84.52, 'tanpa': 85.00, 'trombosis': 87.36,
}
CAP = [
 (0.00, 1.25, 'Jari tergores.'), (1.28, 3.25, 'Darah keluar, lalu berhenti.'),
 (4.10, 5.52, 'Apa yang mencegah tubuh'), (5.52, 6.70, 'terus kehilangan darah?'),
 (7.72, 9.42, 'Saat pembuluh masih utuh,'), (9.46, 10.90, 'lapisan dalamnya membantu'), (10.92, 12.50, 'menjaga darah tetap mengalir'), (12.50, 14.20, 'tanpa membentuk bekuan sembarangan.'),
 (14.54, 16.26, 'Ketika dinding pembuluh terluka,'), (16.28, 18.10, 'jaringan di bawah lapisan itu terbuka.'),
 (18.44, 20.20, 'Pembuluh segera menyempit'), (20.20, 21.85, 'sehingga aliran yang keluar berkurang.'),
 (22.30, 24.30, 'Tahap berikutnya adalah hemostasis primer.'),
 (24.72, 26.70, 'Faktor von Willebrand membantu'), (26.70, 28.50, 'trombosit menempel pada area pembuluh yang cedera.'),
 (28.52, 31.20, 'Trombosit berubah bentuk, aktif,'), (31.22, 32.70, 'dan merekrut trombosit lain.'),
 (33.00, 34.50, 'Mereka saling berikatan'), (34.50, 35.50, 'membentuk sumbatan awal.'),
 (35.78, 37.60, 'Sumbatan ini cepat terbentuk,'), (37.60, 38.70, 'tetapi belum cukup kuat.'),
 (38.96, 41.40, 'Lalu hemostasis sekunder memperkuatnya.'),
 (41.72, 43.10, 'Rangkaian faktor pembekuan'), (43.10, 44.15, 'menghasilkan trombin.'),
 (44.30, 46.20, 'Trombin mengubah fibrinogen'), (46.20, 47.20, 'yang larut dalam darah'), (47.20, 48.40, 'menjadi benang fibrin.'),
 (48.60, 50.00, 'Fibrin membentuk jaring'), (50.00, 51.60, 'yang menstabilkan sumbatan trombosit'), (51.64, 53.75, 'dan menahan sel darah di lokasi luka.'),
 (54.50, 56.45, 'Setelah pembuluh diperbaiki,'), (56.48, 59.10, 'tubuh tidak membiarkan bekuan itu menetap selamanya.'),
 (59.40, 61.00, 'Sistem fibrinolisis membantu'), (61.00, 63.10, 'mengurai fibrin yang sudah tidak diperlukan.'),
 (63.94, 65.70, 'Mekanisme ini juga menjelaskan'), (65.70, 67.10, 'pola gangguan perdarahan.'),
 (67.40, 69.00, 'Jika trombosit bermasalah,'), (69.00, 70.25, 'sumbatan awal sulit terbentuk,'), (70.34, 72.00, 'dan perdarahan dari kulit'), (72.00, 73.70, 'atau selaput lendir lebih mudah terjadi.'),
 (74.10, 75.90, 'Jika faktor pembekuan bermasalah,'), (75.90, 77.35, 'penguatan fibrin terganggu,'), (77.44, 80.00, 'sehingga perdarahan bisa berlangsung lebih lama'), (80.00, 81.60, 'atau muncul di jaringan yang lebih dalam.'),
 (81.48, 84.20, 'Sebaliknya, pembekuan yang terjadi'), (84.20, 86.00, 'di dalam pembuluh tanpa cedera'), (86.00, 88.29, 'yang semestinya dapat menjadi trombosis.'),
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

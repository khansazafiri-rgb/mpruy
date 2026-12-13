# QA: promo "Benar, tapi tadi nebak"

| Pemeriksaan | Hasil |
|---|---|
| Format | MP4 1080x1920, 30 fps, H.264 + AAC 48 kHz, 40,00 dtk (1200 frame). |
| Audio asli | ASR (faster-whisper) pada audio asli dan pada audio MP4 hasil: kalimat cocok naskah, urutan utuh, waktu tiap kalimat sama (selisih < 0,1 dtk). Resample 24 -> 48 kHz dan fade 80 ms saja; tempo/nada tidak diubah. Naskah dibaca "med cool" oleh narator; di layar selalu tertulis MEDCOEL. |
| Loudness | ±-14,4 LUFS terintegrasi, puncak sampel -2,2 dBFS. |
| Frame pertama | Sudah ada centang B (selisih frame 0 -> 1 = 0,9, bukan layar kosong). |
| Aksi "tandai dulu, lalu cek" | Centang dan lingkar B (0 dtk), post-it YAKIN/RAGU ditulis dan RAGU dilingkari (9 - 13,5 dtk) sebelum pembahasan dibuka (17,2 dtk). |
| Post-it bukan fitur MEDCOEL | Post-it, kartu, lembar, spidol berupa properti fisik tulisan tangan. Nama MEDCOEL hanya sebagai teks kecil "di MEDCOEL" (8,3 - 10,9 dtk), takarir, dan kartu akhir. Tidak ada tombol, tangkapan web, atau tampilan aplikasi. |
| Isi medis | Tidak ada soal atau pembahasan karangan: soal/pembahasan hanyalah batang abu. |
| Tulisan tidak tertutup takarir | Seluruh aksi berada di atas y ≈ 1260; takarir y 1306 - 1402. Dicek pada still 270 dan 360 px. |
| CTA | Kartu logo dan "medcoel.com" muncul 32,3 - 40,0 dtk (±6 dtk terbaca), sesuai "Coba ... di medcoel.com". Tidak ada angka soal, harga, janji lulus. |
| Peralihan | Zoom kamera 7,0 - 7,9 dan 13,5 - 14,4 dtk mulus (lonjakan selisih frame wajar untuk zoom cepat); kartu akhir lewat iris 31,6 - 32,5 dtk. |
| Jeda / diam | Hening sengaja pada "Tadi nebak." (musik ditekan 4,2 - 6,0 dtk). Kartu akhir hampir statis ±6 dtk (hanya geser pelan dan kilau garis); disengaja untuk menahan CTA. |
| Outro | Tidak ada outro promo kedua. |

## Batas yang jujur
- Saya tidak mendengar audio ini dengan telinga; yang diperiksa adalah ASR, pengukuran loudness, dan pengaturan waktu efek terhadap animasi. Bunyi sintetis (pena, kertas, spidol, post-it, musik) belum diaudisi.
- Tangan dan lengan overlay (pena, spidol, penggeser kartu) digambar sederhana di atas lengan Raka yang dipotong di tepi meja; pada beberapa frame peralihan (±14,0, 21,6 dtk) tangan tampak transparan sesaat saat memudar.

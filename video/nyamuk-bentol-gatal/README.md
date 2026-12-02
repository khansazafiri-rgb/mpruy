# Kenapa nyamuk sudah pergi, tapi bentol dan gatalnya muncul?
Video edukasi vertikal MEDCOEL (1080x1920, 30 fps, **94,20 dtk**): satu gigitan nyamuk yang sama dari kulit utuh sampai komplikasi. Raka resmi melihat bentol di lengannya → kamera masuk ke titik gigitan → **kulit utuh sebagai sawar → putar balik: nyamuk betina menembus kulit, saliva masuk lewat saluran sendiri sementara darah naik lewat saluran lain → saliva dikenali sebagai zat asing → salah satu jalur respons cepat: protein saliva + IgE di sel mast → granula melepas histamin dan mediator lain → pembuluh melebar, cairan keluar, jaringan terangkat = kemerahan dan bentol (kamera keluar ke lengan Raka) → mediator merangsang ujung saraf → pulsa ke sumsum tulang belakang dan otak (inset tubuh) → Raka ingin menggaruk → "WAKTU BERLALU" → respons lambat (sel imun berkumpul) → reaksi berbeda antarorang → patologi: A. respons berlebihan, B. garukan merusak sawar dan risiko infeksi sekunder → Raka dan rangkaian saliva → imun → pembuluh + saraf → bentol + gatal → master outro MEDCOEL utuh (16,20 dtk)**. Bentol dan gatal dijelaskan sebagai dua akibat dengan jalur berbeda (pembuluh/jaringan untuk bentol, ujung saraf/otak untuk gatal).

**Hasil**: `nyamuk-bentol-gatal_final.mp4` · cover `cover/cover.png` · takarir `takarir.srt/.vtt` · `NASKAH.md` · `SUMBER.md` · `QA.md` · cuplikan `still/`.

| Bagian | Detik | Isi |
|---|---|---|
| Edukasi | 0 - 78,0 | Narasi Google AI Studio asli utuh (77,53 dtk; seluruhnya naskah edukasi, narator selesai 77,26 dtk) + ekor penutup bersih 0,47 dtk |
| Master outro | 78,0 - 94,2 | `brand/video/outro/medcoel-outro-master.mp4`, ditempel utuh satu kali (potongan keras ke frame Atlas 3D) |

Durasi mengikuti audio asli (perkiraan awal 80-105 dtk; audio sebenarnya 77,53 dtk).

## Peta ruang (satu lokasi gigitan di seluruh video)
Dunia luar: Raka di kiri layar menghadap kanan, lengan kanan-layar disilangkan di depan badan; titik gigitan = satu titik pada lengan bawah itu (indeks 31 dari 41 bulatan lengan, `stage/world.js`). Penampang: permukaan kulit di atas (y = 600 di titik gigitan x = 540), dermis di bawah; pembuluh kecil koral di kiri-bawah titik gigitan, **satu** sel mast di kiri, saraf emas dari kanan-bawah dengan ujung bebas dekat permukaan. Peralihan lensa selalu berpusat di titik yang sama. Warna: kulit hangat, saraf emas, pembuluh koral, mediator ungu (histamin = bulatan, mediator lain = belah ketupat), saliva hijau lemon (tetes + butir protein), IgE biru (huruf Y), cairan biru muda, sel imun biru-indigo, mikroorganisme batang zaitun.

## Struktur (dapat diedit)
- `stage/` panggung HTML/SVG deterministik: `world.js` (Raka, lengan dengan bentol, hook, selingan bentol, dorongan menggaruk, penutup), `skin.js` (penampang: lapisan kulit, pembuluh, sel mast, IgE, saliva, mediator, cairan, saraf, sel imun, garukan, mikroorganisme), `mosq.js` (nyamuk), `inset.js` (inset orientasi tubuh pada Raka resmi), `ui.js` (penanda fase, legenda, perbesaran, putar balik, WAKTU BERLALU, kartu perbedaan, rangkaian penutup), `scenes.js` (kamera + label + transisi lensa), `common.js`/`lib.js`/`core.js`. Raka **hanya** lewat `rakaSvg()` dari `brand/characters/raka/raka.js` (tidak diubah).
- `tools/build_cues.py` → `cues.json` (waktu kata, takarir) + `takarir.srt/.vtt`.
- `audio/audio_mix.py` → narasi + musik + efek → `audio/mix.wav` (78,0 dtk, -14,4 LUFS). `audio/sumber-asli.wav` = audio asli dari pemesan (tidak diubah). `audio/asr.json` = waktu kata hasil ASR.
- `render.mjs`, `encode.sh`, `shot.mjs`, `cover/make_cover.mjs`; `tools/page.mjs` menyajikan berkas repo ke Chromium lewat `page.route` (tanpa server terpisah; `python3 -m http.server 8135` dari akar repo juga bisa).

## Membuat ulang
```bash
python3 video/nyamuk-bentol-gatal/tools/build_cues.py && python3 video/nyamuk-bentol-gatal/audio/audio_mix.py
node video/nyamuk-bentol-gatal/render.mjs video/nyamuk-bentol-gatal/out/fr 0 2339 4 && video/nyamuk-bentol-gatal/encode.sh
node video/nyamuk-bentol-gatal/cover/make_cover.mjs
```
Butuh Node + Playwright (Chromium), ffmpeg, Python 3 dengan numpy dan scipy (`faster-whisper` hanya untuk `audio/asr.py`). Hasil di `out/nyamuk-bentol-gatal.mp4` (salinan: `nyamuk-bentol-gatal_final.mp4`).

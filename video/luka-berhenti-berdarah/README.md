# Kenapa luka bisa berhenti berdarah?
Video edukasi vertikal MEDCOEL (1080x1920, 30 fps, **107,70 dtk**): satu goresan pada jari Raka dari cedera pembuluh sampai pemulihan, lalu tiga pola gangguan. Raka resmi tergores → kamera masuk ke luka → **endotel utuh (darah kiri → kanan, tanpa bekuan sembarangan) → dinding atas pembuluh terluka, subendotel terbuka, darah keluar → pembuluh menyempit → HEMOSTASIS PRIMER: adhesi (vWF + GPIb pada kolagen) → aktivasi → agregasi menjadi sumbatan awal yang belum stabil → HEMOSTASIS SEKUNDER: faktor → Xa/Va → trombin → fibrinogen menjadi benang fibrin yang menjalin sumbatan → WAKTU BERLALU → dinding diperbaiki → fibrinolisis (plasmin) → jari pulih → POLA UMUM pada model dan sudut yang sama: A. trombosit bermasalah, B. faktor pembekuan bermasalah, C. trombosis → Raka dan rangkuman empat langkah → master outro MEDCOEL utuh (16,20 dtk)**.

**Hasil**: `luka-berhenti-berdarah_final.mp4` · cover `cover/cover.png` · takarir `takarir.srt/.vtt` · `NASKAH.md` · `SUMBER.md` · `QA.md` · cuplikan `still/`.

| Bagian | Detik | Isi |
|---|---|---|
| Edukasi | 0 - 91,5 | Narasi Google AI Studio asli utuh (88,29 dtk; seluruhnya naskah edukasi) + ekor 3,2 dtk hanya musik untuk rangkuman visual Raka (adegan 8) |
| Master outro | 91,5 - 107,7 | `brand/video/outro/medcoel-outro-master.mp4`, ditempel utuh satu kali (potongan keras ke frame Atlas 3D) |

Durasi mengikuti audio asli (perkiraan awal 95 - 120 dtk; audio sebenarnya 88,29 dtk).

## Peta ruang (satu luka, satu sudut)
Dunia luar: Raka di kiri layar menghadap kanan; goresan pada jari telunjuk kanan-layar (dekat kamera). Penampang: kulit di atas (permukaan y = 520), jaringan di bawah, pembuluh horizontal (sumbu y = 900), darah SELALU mengalir kiri → kanan; luka = celah pada dinding ATAS pembuluh di x = 640 dengan lorong ke permukaan; peralihan lensa dan kamera selalu berpusat di luka itu (layar tengah). Pola A, B, C memakai model dan kamera yang sama. Warna: kulit hangat; dinding pembuluh cokelat muda dan endotel biru pucat; **eritrosit koral (cakram)**; **trombosit ungu**, lebih kecil (aktif = bulat berduri); vWF = rantai manik hijau; **fibrinogen = batang biru langit (larut)**; **fibrin = benang emas**; trombin merah-oranye; plasmin tosca.

## Struktur (dapat diedit)
- `stage/` panggung HTML/SVG deterministik: `vessel.js` (model penampang + keadaan per mode: normal, A, B, C), `mol.js` (lensa molekul: Xa/Va → trombin → fibrin; jembatan fibrinogen GPIIb/IIIa), `world.js` (Raka, goresan, hook, jari pulih, penutup), `ui.js` (penanda perbesaran, legenda, WAKTU BERLALU, kartu pola, rangkaian penutup), `scenes.js` (kamera + label + transisi lensa), `common.js`/`lib.js`/`core.js`. Raka **hanya** lewat `rakaSvg()` dari `brand/characters/raka/raka.js` (tidak diubah).
- `tools/build_cues.py` → `cues.json` (waktu kata, takarir) + `takarir.srt/.vtt`.
- `audio/audio_mix.py` → narasi + musik + efek → `audio/mix.wav` (91,5 dtk, -14,5 LUFS). `audio/sumber-asli.wav` = audio asli dari pemesan (tidak diubah). `audio/asr.json` = waktu kata hasil ASR.
- `render.mjs`, `encode.sh`, `shot.mjs`, `cover/make_cover.mjs`; `tools/page.mjs` menyajikan berkas repo ke Chromium lewat `page.route` (tanpa server terpisah; `python3 -m http.server 8135` dari akar repo juga bisa).

## Membuat ulang
```bash
python3 video/luka-berhenti-berdarah/tools/build_cues.py && python3 video/luka-berhenti-berdarah/audio/audio_mix.py
node video/luka-berhenti-berdarah/render.mjs video/luka-berhenti-berdarah/out/fr 0 2744 4 && video/luka-berhenti-berdarah/encode.sh
node video/luka-berhenti-berdarah/cover/make_cover.mjs
```
Butuh Node + Playwright (Chromium), ffmpeg, Python 3 dengan numpy dan scipy (`faster-whisper` hanya untuk `audio/asr.py`). Hasil di `out/luka-berhenti-berdarah.mp4` (salinan: `luka-berhenti-berdarah_final.mp4`).

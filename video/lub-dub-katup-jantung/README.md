# Lub-dub: S1, S2, dan bising jantung
Video edukasi FK vertikal MEDCOEL (1080x1920, 30 fps, **107,30 dtk**): Raka menempelkan stetoskop ke dada dan terdengar "lub-dub" → kamera masuk ke **model jantung anatomis 2D yang sedang bergerak** (tampak depan; jantung kanan di KIRI layar, jantung kiri di KANAN layar; empat ruang dan empat katup selalu di posisi yang sama) → **pengisian** (serambi → bilik lewat katup mitral lalu trikuspid yang terbuka; tekanan serambi > bilik) → **S1**: bilik berkontraksi, tekanan bilik melampaui serambi, katup AV menutup, getaran menyebar halus (semua katup sesaat tertutup) → **ejeksi**: tekanan bilik melampaui pembuluh keluar, katup aorta dan pulmonal membuka (katup AV tetap tertutup) → **S2**: bilik relaksasi, aliran balik sesaat, katup semilunar menutup → pengisian kembali → **dengar dan lihat**: dua siklus pada kecepatan istirahat dengan garis waktu S1 → SISTOL → S2 → DIASTOL → S1 → **patologi pada model dan skala sama**: A katup normal, B CONTOH stenosis aorta, C CONTOH regurgitasi mitral (tanpa suara murmur) → "SATU BUNYI TAMBAHAN BELUM CUKUP UNTUK DIAGNOSIS" → Raka mendengarkan lagi → **master outro MEDCOEL utuh (16,20 dtk)**.

**Hasil**: `lub-dub-katup-jantung_final.mp4` · cover `cover/cover.png` · takarir `takarir.srt/.vtt` · `NASKAH.md` · `SUMBER.md` · `QA.md` · cuplikan `still/`.

| Bagian | Detik | Isi |
|---|---|---|
| Edukasi | 0 - 91,1 | Narasi Google AI Studio asli utuh (89,48 dtk; tidak dipercepat) + ekor penutup bersih 1,62 dtk |
| Master outro | 91,1 - 107,3 | `brand/video/outro/medcoel-outro-master.mp4`, ditempel utuh satu kali (potongan keras) |

## Satu fase siklus bersama
`tools/build_cues.py` membangun fungsi fase Φ(t) (kunci waktu di `cues.json`) dan daftar peristiwa S1/S2 dari fase yang sama; `stage/cycle.js` membaca fase itu untuk katup, tekanan, volume, aliran, getaran, dan penanda waktu; `audio/audio_mix.py` membaca daftar peristiwa itu untuk bunyi. Satu siklus = 0,80 dtk; S1 saat Φ = 0,8 n; S2 saat Φ = 0,8 n + 0,33 (sistol ≈ 0,33 dtk, diastol ≈ 0,47 dtk). Adegan 2 - 5 dan 7 memperlambat fase ("ILUSTRASI DIPERLAMBAT"); adegan 1, 6, dan 8 berjalan pada kecepatan istirahat dengan variasi kecil antar denyut (interval S1–S2 dan S2–S1 tidak sama panjang dan tidak konstan).

## Audio
Empat jalur terpisah: **suara** (narasi asli), **jantung** (S1/S2 **sintetis = ilustrasi audio, bukan rekaman pasien**; CC0), **musik** (sintetis, CC0, turun saat bunyi jantung diperagakan), **efek** (sapuan lensa, tik label; tidak ada "ting" pada penutupan katup). Bunyi yang jatuh di jeda narasi berlevel penuh; yang jatuh di bawah suara narator berlevel rendah. Tanpa murmur. Lihat `SUMBER.md`.

## Struktur (dapat diedit)
- `stage/` panggung HTML/SVG deterministik: `cycle.js` (fase bersama + fisiologi ilustratif), `heart.js` (jantung anatomis: ruang, katup, korda, aliran, getaran; kontur `HP` dari `video/ekg-garis-layar`), `panels.js` (batang tekanan, garis waktu), `rk.js` (Raka + stetoskop), `scenes.js`, `common.js`/`lib.js`/`core.js`. Raka **hanya** lewat `rakaSvg()` dari `brand/characters/raka/raka.js` (tidak diubah).
- `tools/build_cues.py` → `cues.json` (fase, peristiwa, kata, takarir) + `takarir.srt/.vtt`.
- `audio/audio_mix.py` → `audio/stem-*.wav`, `audio/mix.wav` (91,1 dtk, ±-14,6 LUFS), `audio/events.json`. `audio/sumber-asli.wav` = audio asli dari pemesan (tidak diubah). `audio/asr.json` = waktu kata hasil ASR.
- `render.mjs`, `encode.sh`, `shot.cjs`, `cover/make_cover.cjs`.

## Membuat ulang
```bash
python3 -m http.server 8135            # dari akar repo
python3 video/lub-dub-katup-jantung/tools/build_cues.py && python3 video/lub-dub-katup-jantung/audio/audio_mix.py
node video/lub-dub-katup-jantung/render.mjs video/lub-dub-katup-jantung/out/fr 0 2732 4 && video/lub-dub-katup-jantung/encode.sh
node video/lub-dub-katup-jantung/cover/make_cover.cjs
```
Butuh Node + Playwright (Chromium), ffmpeg, Python 3 dengan numpy dan scipy (`faster-whisper` hanya untuk `audio/asr.py`).

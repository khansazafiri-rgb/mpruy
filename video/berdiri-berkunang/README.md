# Berdiri cepat, kok berkunang-kunang?
Video edukasi FK vertikal MEDCOEL (1080x1920, 30 fps, **102,50 dtk**): Raka bangkit dari kursi dan pandangannya berkunang (vignette ringan) → model tubuh: **duduk vs berdiri (darah bergeser ke vena tungkai dan perut)** → **venous return ↓ → pengisian bilik ↓ → stroke volume ↓ → tekanan ↓** (bilik jantung besar, sudut dan skala tetap) → **perfusi otak turun relatif** (inset pandangan Raka) → **barorefleks**: reseptor regang di sinus karotis dan lengkung aorta, impuls aferen makin jarang, jalur ke batang otak, keluaran eferen simpatik ↑/vagal ↓ (panel terpisah) → **kompensasi terlihat** (denyut sedikit lebih cepat, kontraksi menguat, pembuluh menyempit, tekanan dan aliran otak pulih) → **perbandingan patologi A/B/C pada model yang sama** (volume cairan berkurang, obat tertentu, otonom terganggu; kurva tekanan lebih menetap rendah) "GEJALA ≠ DIAGNOSIS" → Raka merangkum rantai → **master outro MEDCOEL utuh (16,20 dtk)**.

**Hasil**: `berdiri-berkunang_final.mp4` · cover `cover/cover.png` · takarir `takarir.srt/.vtt` · `NASKAH.md` · `SUMBER.md` · `QA.md` · cuplikan `still/`.

| Bagian | Detik | Isi |
|---|---|---|
| Edukasi | 0 - 86,3 | Narasi Google AI Studio asli utuh (84,70 dtk; seluruhnya naskah edukasi, tidak dipercepat) + ekor penutup bersih 1,6 dtk |
| Master outro | 86,3 - 102,5 | `brand/video/outro/medcoel-outro-master.mp4`, ditempel utuh satu kali (potongan keras) |

## Konvensi tetap
Satu model tubuh (Raka resmi tembus pandang + sirkulasi), satu skala indikator (**TEKANAN**, **ALIRAN OTAK**; garis putus = sebelum berdiri), satu model hemodinamik (`stage/model.js`, nilai relatif tanpa angka pasien). Gravitasi selalu ke bawah layar. **Arteri**: merah, partikel bulat, panah segitiga penuh (keluar jantung). **Vena**: biru, partikel chevron, panah chevron berongga (kembali ke jantung); biru hanyalah kode. Impuls aferen teal; simpatik jingga; vagal ungu.

## Struktur (dapat diedit)
- `stage/` panggung HTML/SVG deterministik: `model.js` (rantai hemodinamik sebagai fungsi waktu + skenario patologi), `vasc.js` (pembuluh di tubuh Raka), `body.js`, `hook.js`, `heart.js`, `brain.js`, `baro.js`, `gauges.js`, `ui.js`, `scenes.js`, `seat.js`, `common.js`/`lib.js`/`core.js`. Raka **hanya** lewat `rakaSvg()` dari `brand/characters/raka/raka.js` (tidak diubah).
- `tools/build_cues.py` → `cues.json` + `takarir.srt/.vtt`.
- `audio/audio_mix.py` → narasi + musik + efek → `audio/mix.wav` (86,3 dtk, -14,5 LUFS). `audio/sumber-asli.wav` = audio asli dari pemesan (tidak diubah). `audio/asr.json` = waktu kata hasil ASR.
- `render.mjs`, `encode.sh`, `shot.cjs`, `cover/make_cover.cjs`.

## Membuat ulang
```bash
python3 -m http.server 8135            # dari akar repo
python3 video/berdiri-berkunang/tools/build_cues.py && python3 video/berdiri-berkunang/audio/audio_mix.py
node video/berdiri-berkunang/render.mjs video/berdiri-berkunang/out/fr 0 2588 4 && video/berdiri-berkunang/encode.sh
node video/berdiri-berkunang/cover/make_cover.cjs
```
Butuh Node + Playwright (Chromium), ffmpeg, Python 3 dengan numpy dan scipy (`faster-whisper` hanya untuk `audio/asr.py`).

# Promo "Benar, tapi tadi nebak"

`promo-benar-tapi-nebak.mp4`: 1080x1920, 30 fps, 40,0 dtk, H.264 + AAC 48 kHz (±-14,4 LUFS). Narasi = audio asli Google AI Studio (tidak diganti, tidak dipercepat). Raka dari `brand/characters/raka` lewat `rakaSvg()`; kartu akhir memakai logo asli.

## Isi
- `stage/`: panggung HTML/SVG; `renderFrame(t)` deterministik. `scenes.js` = seluruh adegan (meja, lembar, kartu, post-it, tangan, kamera, kartu akhir), `common.js`/`lib.js`/`core.js` = pembantu bersama.
- `tools/build_cues.py` -> `cues.json`, `takarir.srt`, `takarir.vtt` (waktu kata dari `audio/asr.json`). `tools/route.cjs` menyajikan berkas repo ke Chromium lewat route Playwright (tanpa membuka port).
- `audio/`: `asr.py` (cek audio cocok naskah), `audio_mix.py` (suara asli + musik tipis + efek meja, ducking, `events.json`).
- `cover/`: `make_cover.cjs`, `cover.png` ("BENAR, TAPI NEBAK?"), `cover-360px.png`. `still/`: preview 360 px dan lembar kontak.
- `NASKAH.md`, `SUMBER.md`, `QA.md`.

## Render ulang
1. Taruh audio asli di `audio/sumber-asli.wav`; `python3 audio/asr.py audio/sumber-asli.wav audio/asr.json`.
2. `python3 tools/build_cues.py` lalu `python3 audio/audio_mix.py`.
3. `node render.mjs out/fr 0 1199 4` (JPEG per frame), `bash encode.sh` -> `out/promo-benar-tapi-nebak.mp4`.
4. Cover: `node cover/make_cover.cjs`. Still sembarang waktu: `node shot.cjs keluaran.png 12.5`.

MP4/WAV tidak disimpan di git (lihat `.gitignore`).

# Kenapa sambal dingin terasa membakar?
Video edukasi vertikal MEDCOEL (1080x1920, 30 fps, **46,0 dtk**): Raka menyuap sambal dingin → cut ke sambal tanpa uap → cabai dan **kapsaisin** → sisi lidah → penampang mukosa (ujung saraf tepat di bawah permukaan) → **membran ujung saraf dengan kanal TRPV1** (luar sel di atas, dalam sel di bawah) → kanal membuka, **ion positif masuk**, muatan berubah, ambang terlampaui → **sinyal saraf menuju otak** → split screen **kapsaisin vs panas tinggi, kanal yang sama** → "TERASA PANAS ≠ SUHU NAIK" → kartu identitas MEDCOEL. **Tanpa master outro** (permintaan pemesan).

**Hasil**: `sambal-dingin-trpv1_final.mp4` · cover `cover/cover.png` ("SAMBAL DINGIN, KOK PANAS?") · takarir `takarir.srt/.vtt` · preview 360 px `still/preview-360px.png`, `cover/cover-360px.png` · `NASKAH.md` · `SUMBER.md` · `QA.md`.

## Struktur (dapat diedit)
`stage/` (HTML/SVG deterministik: `membrane.js` kanal, kapsaisin, ion; `scenes.js` adegan; `common.js`/`lib.js`/`core.js`), `tools/build_cues.py` → `cues.json` + takarir, `audio/audio_mix.py` → `audio/mix.wav` (46,0 dtk, ±-14,2 LUFS), `render.mjs`, `encode.sh`, `shot.cjs`, `cover/make_cover.cjs`.
```bash
python3 -m http.server 8135            # dari akar repo
python3 video/sambal-dingin-trpv1/tools/build_cues.py && python3 video/sambal-dingin-trpv1/audio/audio_mix.py
node video/sambal-dingin-trpv1/render.mjs video/sambal-dingin-trpv1/out/fr 0 1379 4 && video/sambal-dingin-trpv1/encode.sh
node video/sambal-dingin-trpv1/cover/make_cover.cjs
```

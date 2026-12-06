# Sumber dan asal-usul
## Audio
| Berkas | Asal | Lisensi / catatan |
|---|---|---|
| `audio/sumber-asli.wav` | Narasi Google AI Studio dari pemesan (`Generated_Audio_December_06_2026_-_10_37AM.wav`), 24 kHz mono, 42,96 dtk; isi dicek lewat ASR dan cocok dengan naskah. Header WAV tidak baku, didekode lewat ffmpeg. | Dari pemesan. Tidak diubah, tidak dipercepat. |
| `audio/mix.wav` | Suara asli utuh + musik lembut + ambience warung tipis + efek ion lembut + sapuan peralihan, semua musik/efek disintesis dari kode (numpy/scipy). | **CC0 1.0**. Daftar efek + waktu: `audio/events.json`. |
## Gambar
Semua dari kode (`stage/*.js`). Raka hanya lewat `rakaSvg()` (`brand/characters/raka/raka.js`, tidak diubah; pose lengan netral, sendok digambar sebagai lapisan). Logo `apps/web/src/assets/logo-full.webp` (kartu akhir dan cover). Font `video/kopi-kafein-adenosin/stage/fonts`. Tidak ada gambar referensi pihak ketiga.
## Sumber isi
- **Caterina MJ et al. 1997, "The capsaicin receptor: a heat-activated ion channel in the pain pathway", Nature** ([nature.com/articles/39807](https://www.nature.com/articles/39807); abstrak dibuka langsung 2026-12-06): kapsaisin, komponen pedas utama cabai, menimbulkan sensasi nyeri terbakar dengan mengaktifkan secara selektif neuron sensorik yang membawa informasi rangsang noksius; reseptor kapsaisin adalah kanal kation non-selektif (keluarga TRP) yang juga diaktifkan oleh kenaikan suhu pada rentang noksius.
- **Smutzer G et al. 2018, "Detection and modulation of capsaicin perception in the human oral cavity", Physiol Behav 194:120-131** (PMID 29751045; [DOI 10.1016/j.physbeh.2018.05.004](https://doi.org/10.1016/j.physbeh.2018.05.004)): menurut PubMed (abstrak via alat PubMed; halaman web diblokir tantangan browser dan tidak diakali), kapsaisin menimbulkan sensasi terbakar/pedas saat bersentuhan dengan neuron trigeminal pada lidah; kapsaisin sukar larut dalam air. Dipakai hanya untuk lokasi (neuron sensorik di rongga mulut). Detail membran (ion positif masuk, perubahan muatan, ambang sinyal) mengikuti narasi pemesan dan pengetahuan umum fisiologi kanal TRP; **tidak diverifikasi baris-per-baris ke teks penuh kedua artikel**.
## Penyederhanaan yang disengaja
- Jumlah kanal, ion, dan kapsaisin sangat sedikit dan tidak berskala; ion digambar sebagai satu jenis "ion positif" (tidak disebut Na+/Ca2+). Penampang mukosa dan membran skematis (diberi bingkai "SKEMA"); sudut pandang kanal sama di semua adegan.
- Kapsaisin **tidak** menaikkan suhu makanan dan tidak ikut ke otak; sinyal baru muncul setelah kanal terbuka dan ambang muatan terlampaui. Tidak ada angka suhu, saran terapi, atau api.
- Master outro MEDCOEL 16,20 dtk **sengaja tidak ditempel** (permintaan pemesan: fitur di master belum terverifikasi untuk rilis); akhir berupa kartu logo.

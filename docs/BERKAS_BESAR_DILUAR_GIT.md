# Berkas besar di luar git

Video hasil render, audio, serta PDF/PPT bahan kuliah Farmakologi tidak lagi disimpan di git karena membuat clone, staging, dan update server membengkak (±1,5 GB). Naskah, skrip render, README, dan gambar tetap di repo. Berkas aslinya masih ada di riwayat git sampai commit `11f7a5fe`; ambil dengan:

```sh
git show 11f7a5fe:video/<folder>/<berkas>.mp4 > <berkas>.mp4
git checkout 11f7a5fe -- video brand/video Farmakologi   # semuanya sekaligus (besar)
```

Simpan cadangan di Drive sebelum menarik (pull) perubahan ini ke komputer sendiri: git akan menghapus berkas-berkas ini dari folder lokal.

Daftar yang dikeluarkan (ukuran dalam MB):

| Berkas | MB |
| --- | ---: |
| `brand/video/ad/out/medcoel-iklan-75s-v1.mp4` | 21.0 |
| `brand/video/ad/out/medcoel-iklan-75s-v2-DRAF-suara-pockettts.mp4` | 31.5 |
| `brand/video/ad/out/medcoel-iklan-75s-v2-FINAL.mp4` | 31.5 |
| `brand/video/ad2/out/medcoel-video2-simulasi.mp4` | 27.9 |
| `brand/video/ad3/out/medcoel-video3-latihan-soal.mp4` | 24.4 |
| `brand/video/outro/medcoel-outro-master.mp4` | 6.4 |
| `video/ada-satu-yang-kamu-lupa/ada_satu_yang_kamu_lupa.mp4` | 14.6 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N1.wav` | 0.8 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N2.wav` | 0.9 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N3.wav` | 0.9 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N4.wav` | 1.0 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N5.wav` | 0.6 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N6.wav` | 0.6 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N7.wav` | 1.4 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N8.wav` | 0.5 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/N9.wav` | 0.8 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/R1.wav` | 0.2 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/R2.wav` | 0.4 |
| `video/ada-satu-yang-kamu-lupa/audio/clips/R3.wav` | 0.1 |
| `video/ada-satu-yang-kamu-lupa/audio/sumber-baru.mp3` | 1.6 |
| `video/ada-satu-yang-kamu-lupa/preview/pratinjau_ada_satu_yang_kamu_lupa.mp4` | 2.3 |
| `video/autoinjektor-anafilaksis/audio/narasi-edukasi.wav` | 2.7 |
| `video/autoinjektor-anafilaksis/autoinjektor-anafilaksis_final.mp4` | 22.5 |
| `video/bangun-tapi-tak-bisa-bergerak/audio/source/NARATOR-ElevenLabs.mp3` | 1.4 |
| `video/bangun-tapi-tak-bisa-bergerak/bangun-tapi-tak-bisa-bergerak_final.mp4` | 17.8 |
| `video/bangun-tapi-tak-bisa-bergerak/bangun-tapi-tak-bisa-bergerak_pratinjau.mp4` | 3.0 |
| `video/bawang-mata-berair/audio/mix.wav` | 4.7 |
| `video/bawang-mata-berair/audio/sumber-asli.wav` | 1.6 |
| `video/bawang-mata-berair/bawang-mata-berair_final.mp4` | 11.0 |
| `video/bayangin-jadi-anak-fk/audio/clips/N01.wav` | 0.4 |
| `video/bayangin-jadi-anak-fk/audio/clips/N02.wav` | 0.7 |
| `video/bayangin-jadi-anak-fk/audio/clips/N03.wav` | 1.5 |
| `video/bayangin-jadi-anak-fk/audio/clips/N04.wav` | 0.9 |
| `video/bayangin-jadi-anak-fk/audio/clips/N05.wav` | 1.2 |
| `video/bayangin-jadi-anak-fk/audio/clips/N06.wav` | 0.6 |
| `video/bayangin-jadi-anak-fk/audio/clips/N07.wav` | 2.2 |
| `video/bayangin-jadi-anak-fk/audio/clips/N08.wav` | 0.3 |
| `video/bayangin-jadi-anak-fk/audio/clips/R01.wav` | 0.1 |
| `video/bayangin-jadi-anak-fk/audio/clips/R02.wav` | 0.1 |
| `video/bayangin-jadi-anak-fk/audio/clips/R03.wav` | 0.1 |
| `video/bayangin-jadi-anak-fk/audio/clips/R04.wav` | 0.3 |
| `video/bayangin-jadi-anak-fk/audio/clips/R05.wav` | 0.2 |
| `video/bayangin-jadi-anak-fk/audio/clips/R06.wav` | 0.3 |
| `video/bayangin-jadi-anak-fk/audio/sumber-narator-dan-raka.mp3` | 1.7 |
| `video/bayangin-jadi-anak-fk/bayangin_jadi_anak_fk.mp4` | 22.6 |
| `video/bayangin-jadi-anak-fk/preview/pratinjau_awal.mp4` | 0.9 |
| `video/bayangin-jadi-anak-fk/preview/pratinjau_medcoel.mp4` | 1.5 |
| `video/bayangin-jadi-anak-fk/preview/pratinjau_tengah.mp4` | 1.0 |
| `video/berdiri-berkunang/audio/mix.wav` | 15.8 |
| `video/berdiri-berkunang/audio/sumber-asli.wav` | 3.9 |
| `video/berdiri-berkunang/berdiri-berkunang_final.mp4` | 19.6 |
| `video/besok-praktikum-anatomi/audio/narator.mp3` | 1.0 |
| `video/besok-praktikum-anatomi/medcoel-besok-praktikum-anatomi.mp4` | 20.1 |
| `video/bius-lokal-mekanisme/audio/narasi-edukasi.wav` | 2.7 |
| `video/bius-lokal-mekanisme/bius-lokal-mekanisme_final.mp4` | 16.6 |
| `video/cegukan-hik/audio/mix.wav` | 5.5 |
| `video/cegukan-hik/audio/sumber-asli.wav` | 1.8 |
| `video/cegukan-hik/cegukan-hik_final.mp4` | 10.7 |
| `video/crt-kuku-pucat/audio/narasi-edukasi.wav` | 1.8 |
| `video/crt-kuku-pucat/crt-kuku-pucat_final.mp4` | 17.2 |
| `video/ct-mri-perbedaan-citra/assets/live-4d-lab.mp4` | 0.9 |
| `video/ct-mri-perbedaan-citra/assets/materi-soal.mp4` | 4.3 |
| `video/ct-mri-perbedaan-citra/audio/narasi-google-ai-studio.wav` | 3.1 |
| `video/ct-mri-perbedaan-citra/audio/narasi-timeline.wav` | 3.5 |
| `video/ct-mri-perbedaan-citra/out/MEDCOEL-CT-MRI-FINAL.mp4` | 8.5 |
| `video/dingin-pengen-pipis/audio/source/NARATOR-ElevenLabs.mp3` | 1.3 |
| `video/dingin-pengen-pipis/dingin-pengen-pipis_final.mp4` | 15.8 |
| `video/dingin-pengen-pipis/dingin-pengen-pipis_pratinjau.mp4` | 3.1 |
| `video/dok-saya-kenapa/audio/bian2.mp3` | 1.3 |
| `video/dok-saya-kenapa/dok-saya-kenapa.mp4` | 19.1 |
| `video/dok-saya-kenapa/rekam/rekaman-web.mp4` | 8.1 |
| `video/dunia-tanpa-cuci-tangan/audio/dakocan.mp3` | 0.9 |
| `video/dunia-tanpa-cuci-tangan/audio/pratama.mp3` | 0.1 |
| `video/dunia-tanpa-cuci-tangan/medcoel-dunia-tanpa-cuci-tangan.mp4` | 15.8 |
| `video/dunia-tanpa-oralit/audio/source/ORALIT-NARATOR.mp3` | 1.1 |
| `video/dunia-tanpa-oralit/audio/source/ORALIT-ORANGTUA.mp3` | 0.2 |
| `video/dunia-tanpa-oralit/medcoel-dunia-tanpa-oralit.mp4` | 14.4 |
| `video/ekg-garis-layar/audio/narasi-edukasi.wav` | 2.1 |
| `video/ekg-garis-layar/audio/narasi-outro.wav` | 0.5 |
| `video/ekg-garis-layar/ekg-garis-layar_final.mp4` | 11.4 |
| `video/ekg-garis-layar/rekam/outro-web.mp4` | 1.7 |
| `video/ekg-jeda-pr/audio/narasi-edukasi.wav` | 1.2 |
| `video/ekg-jeda-pr/ekg-jeda-pr_final.mp4` | 13.6 |
| `video/gas-air-mata/audio/narator.mp3` | 1.8 |
| `video/gas-air-mata/medcoel-gas-air-mata.mp4` | 32.5 |
| `video/hb-satu-tetes/audio/medcoel-outro-master.wav` | 0.5 |
| `video/hb-satu-tetes/audio/narasi-edukasi.wav` | 3.9 |
| `video/hb-satu-tetes/hb-satu-tetes_final.mp4` | 24.0 |
| `video/human-anatomy-3d/audio/narator.mp3` | 0.8 |
| `video/human-anatomy-3d/medcoel-3d-anatomy.mp4` | 25.0 |
| `video/inhaler-waktu-tarikan/audio/narasi-edukasi.wav` | 2.4 |
| `video/inhaler-waktu-tarikan/inhaler-waktu-tarikan_final.mp4` | 15.0 |
| `video/introvert-ekstrovert/audio/narator.mp3` | 1.7 |
| `video/introvert-ekstrovert/medcoel-introvert-ekstrovert.mp4` | 16.1 |
| `video/jamu-alami-aman/audio/medcoel-outro-master.wav` | 0.5 |
| `video/jamu-alami-aman/audio/narasi-edukasi.wav` | 3.9 |
| `video/jamu-alami-aman/jamu-alami-aman_draf.mp4` | 12.3 |
| `video/kaki-kesemutan-ketindihan/audio/mix.wav` | 9.0 |
| `video/kaki-kesemutan-ketindihan/audio/sumber-asli.wav` | 2.2 |
| `video/kaki-kesemutan-ketindihan/kaki-kesemutan-ketindihan_final.mp4` | 11.1 |
| `video/kenapa-kulit-merinding/audio/narasi-edukasi.wav` | 2.4 |
| `video/kenapa-kulit-merinding/kenapa-kulit-merinding_final.mp4` | 14.9 |
| `video/kenapa-memar-berubah-warna/audio/mix.wav` | 5.5 |
| `video/kenapa-memar-berubah-warna/audio/sumber-asli.wav` | 1.3 |
| `video/kenapa-memar-berubah-warna/kenapa-memar-berubah-warna_final.mp4` | 11.4 |
| `video/kopi-kafein-adenosin/audio/source/NARATOR-ElevenLabs.mp3` | 1.4 |
| `video/kopi-kafein-adenosin/kopi-kafein-adenosin_final.mp4` | 15.2 |
| `video/kopi-kafein-adenosin/kopi-kafein-adenosin_pratinjau.mp4` | 3.0 |
| `video/kuis-anatomi-3d/audio/source/NARATOR-ElevenLabs.mp3` | 0.8 |
| `video/kuis-anatomi-3d/kuis-anatomi-3d_final.mp4` | 11.2 |
| `video/kuis-anatomi-3d/kuis-anatomi-3d_pratinjau.mp4` | 2.5 |
| `video/lub-dub-katup-jantung/audio/mix.wav` | 16.7 |
| `video/lub-dub-katup-jantung/audio/sumber-asli.wav` | 4.1 |
| `video/lub-dub-katup-jantung/lub-dub-katup-jantung_final.mp4` | 24.8 |
| `video/luka-berhenti-berdarah/audio/mix.wav` | 16.8 |
| `video/luka-berhenti-berdarah/audio/sumber-asli.wav` | 4.0 |
| `video/luka-berhenti-berdarah/luka-berhenti-berdarah_final.mp4` | 24.2 |
| `video/malam-lapar/audio/narator.mp3` | 1.5 |
| `video/malam-lapar/medcoel-malam-lapar.mp4` | 13.6 |
| `video/masih-berputar-setelah-berhenti/audio/mix.wav` | 9.4 |
| `video/masih-berputar-setelah-berhenti/audio/sumber-asli.wav` | 2.3 |
| `video/masih-berputar-setelah-berhenti/masih-berputar-setelah-berhenti_final.mp4` | 15.2 |
| `video/masih-dua-minggu/audio/bian.mp3` | 1.1 |
| `video/masih-dua-minggu/medcoel-masih-dua-minggu.mp4` | 26.3 |
| `video/masih-dua-minggu/rekam/rekaman-web.mp4` | 4.3 |
| `video/mekanisme-keringat/audio/narasi-edukasi.wav` | 3.1 |
| `video/mekanisme-keringat/mekanisme-keringat_final.mp4` | 19.2 |
| `video/mekanisme-varises/audio/narasi-edukasi.wav` | 1.3 |
| `video/mekanisme-varises/mekanisme-varises_final.mp4` | 11.7 |
| `video/nyamuk-bentol-gatal/audio/mix.wav` | 14.3 |
| `video/nyamuk-bentol-gatal/audio/sumber-asli.wav` | 3.5 |
| `video/nyamuk-bentol-gatal/nyamuk-bentol-gatal_final.mp4` | 21.4 |
| `video/outro-master/audio/outro-baru.wav` | 0.5 |
| `video/parasetamol-nyeri-kepala/assets/materi-soal.mp4` | 4.3 |
| `video/parasetamol-nyeri-kepala/assets/simulasi-dokter.mp4` | 8.1 |
| `video/parasetamol-nyeri-kepala/audio/narasi-google-ai-studio.wav` | 3.3 |
| `video/parasetamol-nyeri-kepala/audio/narasi-timeline.wav` | 3.6 |
| `video/parasetamol-nyeri-kepala/out/MEDCOEL-parasetamol-FINAL.mp4` | 7.0 |
| `video/pasien-tidak-sadar-di-igd/audio/source/NARATOR-ElevenLabs.mp3` | 1.4 |
| `video/pasien-tidak-sadar-di-igd/pasien-tidak-sadar-di-igd_final.mp4` | 18.5 |
| `video/pasien-tidak-sadar-di-igd/pasien-tidak-sadar-di-igd_pratinjau.mp4` | 3.1 |
| `video/refleks-lutut/audio/mix.wav` | 5.4 |
| `video/refleks-lutut/audio/sumber-asli.wav` | 1.3 |
| `video/refleks-lutut/refleks-lutut_final.mp4` | 10.8 |
| `video/spo2-pulse-oximeter/audio/medcoel-outro-master.wav` | 0.5 |
| `video/spo2-pulse-oximeter/audio/narasi-edukasi.wav` | 4.3 |
| `video/spo2-pulse-oximeter/rekam/outro-web.mp4` | 3.3 |
| `video/spo2-pulse-oximeter/spo2-pulse-oximeter_final.mp4` | 17.7 |
| `video/tab-dua-puluh/tab_dua_puluh_v2.mp4` | 27.1 |
| `video/telinga-penuh-pop/audio/narasi-edukasi.wav` | 1.5 |
| `video/telinga-penuh-pop/telinga-penuh-pop_final.mp4` | 12.5 |
| `video/termometer-raksa-tertahan/audio/medcoel-outro-master.wav` | 0.5 |
| `video/termometer-raksa-tertahan/audio/narasi-edukasi.wav` | 3.3 |
| `video/termometer-raksa-tertahan/rekam/outro-web.mp4` | 3.3 |
| `video/termometer-raksa-tertahan/termometer-raksa-tertahan_final.mp4` | 12.9 |
| `video/test-pack-dua-garis/audio/narasi-edukasi.wav` | 2.5 |
| `video/test-pack-dua-garis/test-pack-dua-garis_final.mp4` | 21.3 |
| `video/usg-gema-gambar/audio/narasi-edukasi.wav` | 2.3 |
| `video/usg-gema-gambar/audio/outro-baru.wav` | 0.5 |
| `video/usg-gema-gambar/rekam/outro-web.mp4` | 2.1 |
| `video/usg-gema-gambar/usg-gema-gambar_final.mp4` | 12.5 |
| `Farmakologi/.claude/launch.json` | 0.0 |
| `Farmakologi/15. Farmakologi Endokrin.pdf` | 7.4 |
| `Farmakologi/2. FARMAKOLOGI UMUM_Baru.pdf` | 5.8 |
| `Farmakologi/2026 TK DOSE LAT SOAL.pdf` | 0.8 |
| `Farmakologi/2026_ ROUTE OF ADMINISTRATION.pdf` | 0.9 |
| `Farmakologi/2026_ ROUTE OF ADMINISTRATION.pptx` | 16.7 |
| `Farmakologi/2026_LATIHAN MENULIS RESEP 3 BSO.pdf` | 0.1 |
| `Farmakologi/2026_LATIHAN MENULIS RESEP 3 BSO.pptx` | 0.0 |
| `Farmakologi/2026_TK Liquid Dosage Forms.pdf` | 0.8 |
| `Farmakologi/2026_TK Liquid Dosage Forms.pptx` | 7.1 |
| `Farmakologi/2026_TK SOLID DOSAGE FORM.pdf` | 0.3 |
| `Farmakologi/2026_TK SOLID DOSAGE FORM.pptx` | 2.0 |
| `Farmakologi/2026_TK Semi Solid.pdf` | 0.2 |
| `Farmakologi/2026_TK Semi Solid.pptx` | 0.9 |
| `Farmakologi/3. Rational Drug Use.pdf` | 4.1 |
| `Farmakologi/AKRP Antihypertensive agents S1 FKUA 2026 SBRI (1).pdf` | 6.2 |
| `Farmakologi/AKRP antiangina, HF, Antiarrhythmics S1 FK 2026 SBRI.pdf` | 4.4 |
| `Farmakologi/Antidepressants_2026.pdf` | 0.1 |
| `Farmakologi/Antidepressants_2026.pptx` | 0.1 |
| `Farmakologi/Antifungal 2026.pdf` | 1.3 |
| `Farmakologi/Antimicroba IUP .pdf` | 1.2 |
| `Farmakologi/Antimicroba IUP .ppsx` | 2.8 |
| `Farmakologi/Antiparkinsonian_Drugs_2026.pdf` | 0.1 |
| `Farmakologi/Antiparkinsonian_Drugs_2026.pptx` | 0.1 |
| `Farmakologi/Antipsychotic Agents.pdf` | 0.2 |
| `Farmakologi/Antipsychotic Agents.pptx` | 0.3 |
| `Farmakologi/Antitrombotik, HemostatikFK2021 2.pdf` | 1.0 |
| `Farmakologi/Antivirus 2026.pdf` | 1.6 |
| `Farmakologi/Autonomic Pharmacology .pdf` | 9.7 |
| `Farmakologi/Bronchodilators & asthma controller.pdf` | 0.6 |
| `Farmakologi/Bronchodilators & asthma controller.pptx` | 1.5 |
| `Farmakologi/DOSe in precribing.pdf` | 16.2 |
| `Farmakologi/Drug 2026.pdf` | 0.2 |
| `Farmakologi/Drug 2026.pptx` | 0.8 |
| `Farmakologi/Drug_Interactions_.pdf` | 0.8 |
| `Farmakologi/OPIOID.pdf` | 0.2 |
| `Farmakologi/OPIOID.pptx` | 0.6 |
| `Farmakologi/PK AKRP PPDS 2026 SBRI.pdf` | 5.6 |
| `Farmakologi/PROMPT_Antigravity_Lanjutkan_Bab.md` | 0.0 |
| `Farmakologi/Principles of prescription writing 2026.pdf` | 1.4 |
| `Farmakologi/Pulmonary pharmacology2026.pdf` | 0.1 |
| `Farmakologi/Pulmonary pharmacology2026.pptx` | 1.3 |
| `Farmakologi/Rev.EFEK SAMPING OBAT INTERAKSI OBAT.pdf` | 0.5 |
| `Farmakologi/Rev.EFEK SAMPING OBAT INTERAKSI OBATÂ .pptx` | 2.1 |
| `Farmakologi/S1 Maulana_Anti-Histamine_compressed 2.pdf` | 4.3 |
| `Farmakologi/Tabulasi Farmakologi UTB 2026.xlsx` | 1.6 |
| `Farmakologi/Tabulasi UAB faramako.xlsx` | 0.1 |
| `Farmakologi/XRespiratory System [Autosaved] [Autosaved] 2.pdf` | 0.4 |
| `Farmakologi/XRespiratory System [Autosaved] [Autosaved].pdf` | 0.4 |
| `Farmakologi/dyslipidemiafk2020.pdf` | 3.6 |
| `Farmakologi/pdf-per-bab/01-farmakologi-umum.pdf` | 44.2 |
| `Farmakologi/pdf-per-bab/02-interaksi-obat.pdf` | 1.2 |
| `Farmakologi/pdf-per-bab/03-sistem-saraf-otonom.pdf` | 9.7 |
| `Farmakologi/pdf-per-bab/04-kardiovaskular.pdf` | 68.8 |
| `Farmakologi/pdf-per-bab/05-respirasi.pdf` | 5.3 |
| `Farmakologi/pdf-per-bab/06-antibiotik.pdf` | 1.2 |
| `Farmakologi/pdf-per-bab/07-bentuk-sediaan-obat.pdf` | 1.2 |
| `Farmakologi/pdf-per-bab/08-cara-waktu-pemberian.pdf` | 0.9 |
| `Farmakologi/pdf-per-bab/09-dosis.pdf` | 16.9 |
| `Farmakologi/pdf-per-bab/10-penggunaan-obat-rasional.pdf` | 7.1 |
| `Farmakologi/pdf-per-bab/11-penulisan-resep.pdf` | 1.2 |
| `Farmakologi/pdf-per-bab/12-perihal-obat.pdf` | 0.2 |
| `Farmakologi/pdf-per-bab/13-obat-git.pdf` | 1.3 |
| `Farmakologi/pdf-per-bab/14-obat-cns.pdf` | 3.9 |
| `Farmakologi/pdf-per-bab/15-antibiotik-antimikobakterial.pdf` | 1.8 |
| `Farmakologi/pdf-per-bab/16-antiviral-antiparasit-antijamur.pdf` | 3.6 |
| `Farmakologi/pdf-per-bab/17-obat-endokrin.pdf` | 7.3 |
| `Farmakologi/pdf-per-bab/18-obat-antikanker.pdf` | 1.2 |
| `Farmakologi/pdf-per-bab/19-interaksi-obat-uab.pdf` | 1.5 |
| `Farmakologi/pdf-per-bab/21-farmakoimunologi.pdf` | 1.1 |
| `Farmakologi/pdf-per-bab/22-lain-lain-gtau.pdf` | 2.5 |
| `Farmakologi/pdf-per-bab/PETA_SLIDE.md` | 0.0 |
| `Farmakologi/pharmacology of central nerve system.pdf` | 0.9 |
| `Farmakologi/pharmacology of central nerve system.pptx` | 2.1 |
| `Farmakologi/skimming_cepat_tabulasi_farmakologi_utb_2026.html` | 0.7 |

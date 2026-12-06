# QA: "Kenapa sambal dingin terasa membakar?"
MP4 1080x1920, 30 fps, **46,00 dtk** (1380 frame), H.264 + AAC 48 kHz. Narasi asli utuh 42,96 dtk + ekor; **tanpa master outro** (disengaja).

## Diperiksa
- **Aset**: audio narator asli ada (ASR cocok naskah); Raka resmi tidak diubah. Durasi mengikuti audio, bukan 52 dtk di brief.
- **Frame pertama**: sendok sudah menyentuh mulut Raka (selisih frame 0 -> 1 = 1,0; 0 -> 3 = 2,9). Sambal di mangkuk tanpa uap; tidak ada lidah terbakar, tidak ada api.
- **Uji adegan membran tanpa suara** (`still/lembar-270px.png`, frame 14,8 - 26,3): lokasi kanal = di tengah membran bilayer, dengan tag LUAR SEL (atas) / DALAM SEL (bawah); kapsaisin (jingga bercincin + ekor, menempel di sisi kanal) berbeda dari ion (ungu bulat bertanda +); arah ion = dari luar ke atas pori ke bawah (tag "ION POSITIF MASUK ↓", ion tampak jatuh ke dalam); awal sinyal = cincin teal + tag "AMBANG TERLAMPAUI" pada 25,95 dtk, **sesudah** kanal membuka (19,3) dan indikator muatan melewati ambang; sinyal tidak muncul sebelum itu.
- **Kanal pada membran saraf, bukan kuncup pengecap**: pada penampang mukosa kuncup pengecap digambar terpisah dan diberi label; titik kanal ada di ujung saraf.
- **Kapsaisin tidak ke otak**: pada jalur saraf hanya pulsa teal berjalan (label "SINYAL SARAF (BUKAN KAPSAISIN)"); kapsaisin tidak digambar di sana. Tidak ada klaim kapsaisin menaikkan suhu makanan.
- **Split screen**: kanal, ukuran, dan sudut pandang identik (tag SKEMA · SUDUT PANDANG SAMA, LUAR/DALAM SEL di kedua panel); pemicu dibedakan bentuk (molekul jingga vs garis panas merah) dan label; "KANAL SAMA: TRPV1". Kembali ke warung pada kalimat akhir; "TERASA PANAS ≠ SUHU NAIK".
- **Sinkron kata (ASR)**: "kapsaisin" 8,32 -> label 8,3; "mulut" 10,54 -> titik kontak; "TRPV1" 13,40 -> label kanal 13,4; "panas yang cukup tinggi" 17,2 - 18,6 -> garis panas; "terbuka" 19,96 -> kanal membuka 19,3 - 20,3; "ion ... positif masuk" 20,9 - 22,7 -> ion jatuh; "muatannya berubah" 23,5 -> indikator; "cukup besar" 25,6 - 25,8 -> ambang 25,95; "sinyal menuju otak" 27,0 - 27,7 -> pulsa; "terbakar" 30,0 -> otak berpendar (29,0); "kapsahisin"/"bersuhu tinggi" 34,3 - 35,1 -> panel; "kanal yang sama" 38,1 - 38,5 -> label.
- **Audio** (ebur128): -14,2 LUFS, puncak -1,9 dBFS. Ambience warung tipis hanya di adegan warung; efek ion lembut disinkronkan dengan ion yang melewati pori; musik rendah; narasi dominan. Tidak ada angka suhu, saran terapi, atau api dramatis.
- **Layar ponsel**: chip di atas y 250; takarir y 1306 - 1402 dan seluruh isi membran di atas y 1290, jadi **takarir tidak menutup kanal**; label ≥ 24 px (tag LUAR/DALAM SEL di split 24 px tipis pada 360 px). Preview: `still/preview-360px.png`.
- **Pacing**: tidak ada jeda diam > 0,5 dtk kecuali **kartu identitas akhir (±1,9 dtk, statis dengan zoom pelan)**, disengaja. Versi pertama punya jeda di adegan cabai dan mangkuk → ditambah gerak goyang/zoom.

## Putaran koreksi
Tag bingkai menimpa chip pada split screen → dipindah ke bawah; jeda diam pada cabai/mangkuk → ditambah gerak.

## Keterbatasan yang jujur
- **Saya belum memutar suara akhir** dan tidak dapat menonton pada kecepatan normal; sinkron diperiksa lewat ASR, selisih frame, dan lembar kontak. Efek ion dan ambience sintetis belum diaudisi telinga.
- Rincian membran mengikuti narasi pemesan; kedua artikel acuan tidak dibaca penuh (lihat SUMBER). Skema tidak berskala; hanya satu jenis ion.
- Brief menyebut cut ke warung pada kalimat akhir dan identitas tanpa master: dipenuhi dengan kartu logo; master outro tidak ditempel.

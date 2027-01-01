# Uji pemutar Praktikum PK (pilot: `pk1-hb-sahli`)

Cara menguji pemutar di Mac dan iPhone **tanpa** menyalakan Praktikum untuk pengguna produksi. Tidak ada yang perlu dideploy.

## Bagaimana pembatasannya

- `SHOW_PRAKTIKUM` tetap `false`. Build biasa (`npm run build`, dipakai skrip deploy) tidak menampilkan Praktikum dan tidak memuat kode uji.
- Hanya build/dev dengan mode Vite `uji-praktikum` yang menampilkan **satu** modul, `pk1-hb-sahli` (`apps/web/src/lib/visibility.js`). Modul lain ditolak, Praktikum PA tetap tersembunyi.
- Gerbang ini ada di tampilan web. API server tidak berubah: media tetap lewat token dan hanya untuk akun FK UNAIR.
- Skrip uji memakai database terpisah `apps/pocketbase/pb_data_uji` dan akun uji buatan sendiri. Server produksi tidak disentuh.

## Persiapan (sekali saja, di Mac)

```bash
git fetch origin claude/exciting-cori-g5lx6r
```
```bash
git checkout claude/exciting-cori-g5lx6r
```
```bash
npm run setup
```

`npm run setup` memasang dependensi dan mengunduh PocketBase. Untuk iPhone juga perlu **Node 24 atau lebih baru** dan Xcode.

## Safari di Mac

```bash
npm run uji:praktikum
```

Buka alamat yang dicetak (`http://127.0.0.1:3000`), masuk dengan akun uji yang dicetak, lalu buka modul PK1. Berhenti: `Ctrl+C`.

## iPhone (aplikasi Capacitor)

> **Perhatikan:** build uji memakai ID aplikasi yang sama (`com.medcoel.app`), jadi akan **menimpa** aplikasi MedCoel yang sudah terpasang di iPhone itu. Pasang ulang versi biasa setelah selesai.

1. Sambungkan Mac dan iPhone ke Wi-Fi yang sama (Wi-Fi yang kamu percaya: server uji terbuka di jaringan itu selama skrip berjalan).
2. ```bash
   npm run uji:praktikum -- --ios
   ```
3. Di terminal lain: `cd apps/web && npx cap open ios`, pilih iPhone, tekan **Run**. Bila Xcode meminta, pilih Team di *Signing & Capabilities* (perubahan pada berkas proyek itu jangan di-commit).
4. Di iPhone, bila ditanya akses "jaringan lokal", pilih **Izinkan**. Masuk dengan akun uji. Akun baru akan diminta memilih mata kuliah dulu; pilih apa saja.
5. Buka Kampusmu → Patologi Klinik → Praktikum → PK1.
6. Selesai: `Ctrl+C`. Sebelum rilis apa pun, bangun ulang seperti biasa (`npm run build --prefix apps/web`, lalu `npx cap sync ios`) karena proyek iOS masih berisi build uji.

Bila aplikasi tidak bisa menghubungi server: pastikan izin *Jaringan Lokal* menyala (Pengaturan → Privasi & Keamanan → Jaringan Lokal), dan firewall Mac mengizinkan `pocketbase`. Alamat bisa dipilih sendiri dengan `--ip 192.168.x.x`.

## Daftar uji

Isi kolom hasil dengan **Lulus**, **Gagal** (tulis yang terlihat), atau biarkan **belum diuji**.
Panel "Build uji" di bawah pemutar menunjukkan jenis layar penuh yang dipakai dan tombol untuk memaksa thumbnail gagal.

### Garis waktu

| # | Langkah | Yang diharapkan | Safari Mac | iPhone |
|---|---------|-----------------|------------|--------|
| 1 | Mac: arahkan kursor menyusuri garis waktu | Thumbnail + waktu di atas kursor; video tidak bergeser | belum diuji | – |
| 2 | Mac: klik, lalu geser dan lepas | Klik pindah; saat digeser pindah baru ketika dilepas | belum diuji | – |
| 3 | iPhone: sentuh, geser, angkat jari | Pratinjau selama jari menempel; video pindah saat diangkat; halaman tidak ikut tergulir | – | belum diuji |
| 4 | Ke ujung paling kiri dan kanan | Pratinjau tidak keluar dari pemutar | belum diuji | belum diuji |
| 5 | Mac: klik garis waktu, tekan ← → Home End | ±5 detik, awal, akhir | belum diuji | – |

### Layar penuh

| # | Langkah | Yang diharapkan | Safari Mac | iPhone |
|---|---------|-----------------|------------|--------|
| 6 | Tekan tombol layar penuh saat video diputar | Mac: kapsul MedCoel di bawah gambar. iPhone: pemutar bawaan iOS (tanpa thumbnail, memang begitu) | belum diuji | belum diuji |
| 7 | Diamkan beberapa detik, lalu gerakkan kursor / ketuk | Kontrol memudar lalu muncul; gambar tidak bergeser | belum diuji | belum diuji |
| 8 | Keluar (Mac: `Esc`; iPhone: Selesai/✕) | Kembali ke halaman, posisi video berlanjut | belum diuji | belum diuji |
| 9 | iPhone: buka layar penuh **sebelum** menekan putar | Terbuka. Bila tidak terjadi apa-apa, catat; coba lagi setelah putar | – | belum diuji |

### Subtitle

Video praktikum sudah punya teks yang menyatu dengan gambar. Subtitle `.vtt` karena itu mati sejak awal.

| # | Langkah | Yang diharapkan | Safari Mac | iPhone |
|---|---------|-----------------|------------|--------|
| 10 | Jeda di 0:06, lihat tepi bawah gambar (tegak dan mendatar) | Teks utuh, tidak tertutup kontrol | belum diuji | belum diuji |
| 11 | Sama, dalam layar penuh | Teks utuh | belum diuji | belum diuji |
| 12 | Tekan tombol Teks, lalu tekan lagi | Teks `.vtt` muncul (tampak dobel, wajar) lalu hilang | belum diuji | belum diuji |
| 13 | iPhone: nyalakan Teks, lalu layar penuh | Subtitle bawaan iOS muncul | – | belum diuji |

### Thumbnail gagal dimuat

| # | Langkah | Yang diharapkan | Safari Mac | iPhone |
|---|---------|-----------------|------------|--------|
| 14 | Tekan **Gambar gagal**, coba garis waktu | Hanya waktu; putar dan pindah posisi tetap jalan | belum diuji | belum diuji |
| 15 | Tekan **VTT gagal**, coba garis waktu | Sama | belum diuji | belum diuji |
| 16 | Tekan **Normal** | Thumbnail kembali | belum diuji | belum diuji |

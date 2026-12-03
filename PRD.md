# Product Requirements Document (PRD) — Plasterine

## 1. Ringkasan Produk

- **Nama Produk**: Plasterine *(sebelumnya menggunakan nama internal Garda Muda Sehat / GMS; masih terlihat pada namespace global `window.GMS` dan prefix kunci penyimpanan `gms-*`)*.
- **Deskripsi Singkat**: Situs web statis edukasi kesehatan remaja usia 12–21 tahun dengan bahasa yang santai, hangat, dan tidak menghakimi. Seluruh fitur pencatatan berjalan sepenuhnya di sisi klien (*client-side*) tanpa backend atau server penyimpanan data pribadi.
- **Maskot**: **Kasa** (`img/kasa-pink.png`, `img/kasa-biru.png`, `img/kasa-netral.png`), karakter plester yang menemani pengguna di berbagai topik.
- **Arsitektur Teknis**: HTML5 statis + CSS3 (`css/style.css`) + Vanilla JavaScript IIFE (`js/*.js`), tanpa framework atau build step, serta memuat Google Fonts (`Nunito`, `Rajdhani`, `Roboto`) dan `Material Symbols Outlined`.

---

## 2. Tujuan & Prinsip Produk

1. **Edukasi Kesehatan yang Mudah Dipahami**: Memberikan informasi umum mengenai pubertas, haid, kesehatan mental, gizi seimbang, kebersihan kulit, olahraga, dan tidur untuk remaja usia 12–21 tahun.
2. **Privasi Lokal (*Local-First / Zero-Server*)**: Semua catatan pengguna (cek harian, siklus haid, kebiasaan sehat, skor kuis, catatan Tanya Anonim) disimpan hanya di `localStorage` browser perangkat pengguna dan tidak dikirim ke server mana pun.
3. **Keamanan Pengguna Remaja**: Menyediakan fitur **Keluar Cepat (*Quick Exit*)** (`Esc` dua kali atau tombol di header) serta akses cepat nomor darurat resmi **112** dan **119**.
4. **Transparansi Medis & Data**:
   - Menegaskan bahwa konten bersifat edukasi umum dan bukan pengganti pemeriksaan tenaga kesehatan.
   - Tidak ada testimoni, statistik, atau klaim palsu; setiap artikel memiliki halaman **Sumber Informasi** (`sumber.html`) berisi penjelasan klinis lebih mendalam, profil dokter penulis, tanggal pembuatan, dan daftar rujukan.
   - Data faskes (`js/faskes-data.js`) ditandai secara eksplisit sebagai **data contoh dan belum terverifikasi**.

---

## 3. Target Pengguna

- **Pengguna Utama**: Remaja Indonesia usia **12–21 tahun** (dibagi secara ramah ke topik *Remaja Putri*, *Remaja Putra*, dan *Semua Remaja*, namun seluruh topik boleh diakses siapa saja).
- **Kelompok Usia pada Tanya Anonim**: `12-14 tahun`, `15-17 tahun`, dan `18-21 tahun`.
- **Konteks Penggunaan**: Perangkat seluler (mobile-first, sering dipakai di sekolah atau perangkat bersama) maupun desktop.

---

## 4. Arsitektur Halaman & Peta Situs (14 Halaman HTML)

| Halaman | File | `data-page` | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| Beranda | `index.html` | `beranda` | Hero + pencarian artikel, pilih topik (Putri/Putra/Semua), widget Cek Harian, pintasan Tanya Anonim & Darurat, Mitos vs Fakta, 3 artikel terbaru. |
| Topik Remaja Putri | `remaja-putri.html` | `topik` | Hero pink + pencarian, Kalkulator & Catatan Siklus Haid, Mitos vs Fakta putri, 3 artikel pilihan putri, panel bantuan. |
| Topik Remaja Putra | `remaja-putra.html` | `topik` | Hero biru + pencarian, Checklist Kebiasaan Sehat & Streak, Mitos vs Fakta putra, 3 artikel pilihan putra. |
| Topik Semua Remaja | `semua-remaja.html` | `topik` | Hero netral + pencarian, widget Cek Harian, Kuis Kesehatan 5 soal + lencana, Mitos vs Fakta, 3 artikel pilihan, panel bantuan. |
| Daftar Artikel | `artikel.html` | `artikel` | Pencarian real-time + filter chip 6 kategori (dengan jumlah per kategori), 1 artikel Sorotan (`unggulan: true`), grid artikel. |
| Baca Artikel | `baca.html` | `artikel` | Konten ringkas artikel berdasarkan `?slug=...`, tautan ke `sumber.html?slug=...`, kotak ringkasan *Intinya*, section *Baca juga* (3 artikel lain). |
| Sumber Informasi | `sumber.html` | `artikel` | Penjelasan medis lengkap oleh dokter penulis, spesialisasi, tanggal pembuatan, daftar rujukan klinis (`?slug=...`), atau daftar semua sumber bila tanpa `slug`. |
| Tanya Anonim | `konsultasi.html` | `konsultasi` | Tab *Tulis pertanyaan* (form catatan lokal + salin teks + daftar catatan tersimpan) dan tab *Pertanyaan umum* (FAQ akordeon), sidebar privasi & darurat. |
| Faskes Ramah Remaja | `faskes.html` | `faskes` | Pencarian faskes, filter jenis/layanan, hitung jarak & radius lewat Geolocation API (opsional), status buka real-time, embed Google Maps on-demand, tips kunjungan pertama, panel darurat. |
| Tentang | `tentang.html` | `info` | Tujuan situs, prinsip konten, penjelasan halaman sumber informasi, dan pengenalan maskot Kasa. |
| Kontak & Nomor Darurat | `kontak.html` | `info` | Hotline `112` & `119`, panduan mencari bantuan (sekolah/BK/UKS, puskesmas PKPR, Tanya Anonim), pernyataan belum adanya kanal kontak pengelola. |
| Kebijakan Privasi | `kebijakan-privasi.html` | `info` | Penjelasan penyimpanan `localStorage`, geolocation lokal, layanan pihak ketiga (Google Fonts & Maps), cara kerja Keluar Cepat, dan tombol **Hapus semua data**. |
| Syarat & Ketentuan | `syarat-ketentuan.html` | `info` | Ketentuan edukasi umum, bukan layanan darurat, batasan fitur pencatat/siklus, Tanya Anonim lokal, dan status data faskes contoh. |
| Halaman Tidak Ditemukan | `404.html` | `info` | Pesan error 404 dengan maskot Kasa serta tautan ke Beranda dan Daftar Artikel (`noindex, follow`). |

---

## 5. Spesifikasi Fitur Fungsional

### 5.1 Tata Letak Global, Navigasi & Keamanan (`js/layout.js`)
- **Header & Navigasi Tunggal**:
  - Logo `img/plasterin-logo.png` + wordmark **Plasterine** (`Plaste` biru muda, `rine` pink) mengarah ke `index.html`.
  - 4 menu navigasi utama: **Beranda** (`index.html`), **Artikel** (`artikel.html`), **Tanya Anonim** (`konsultasi.html`), **Faskes** (`faskes.html`). Ditampilkan sebagai *bottom navigation bar* pada `< 1024px` dan navigasi horizontal di header pada `>= 1024px`.
  - Aksi Header: tombol **Darurat** (`kontak.html#darurat`), **Topik** (`index.html#topik`), dan **Keluar cepat** (`#quick-exit`).
- **Keluar Cepat (*Quick Exit*)**:
  - Klik tombol **Keluar cepat** atau tekan tombol keyboard `Esc` **2 kali dalam 800 ms** akan memanggil `window.location.replace('https://www.google.com/search?q=cuaca+hari+ini')` sehingga halaman saat ini terganti tanpa menambah entri riwayat baru.
- **Footer**: Ringkasan Plasterine, tautan telepon darurat `112`/`119`, daftar tautan *Jelajahi* dan *Informasi*, serta pengingat pintasan `Esc 2x`.

### 5.2 Sistem Artikel & Sumber Informasi (`js/artikel-data.js`, `js/artikel.js`, `js/baca.js`, `js/sumber-data.js`, `js/sumber.js`)
- **Dataset Artikel**: 11 artikel terstruktur dengan field `slug`, `judul`, `ringkasan`, `kategori` (`gizi`, `mental`, `putra`, `reproduksi`, `kulit`, `tidur`), `jalur` (`putri`, `putra`, `semua`), `menit`, `tanggal`, `unggulan`, `ikon`, `intinya`, `isi`, dan `tinjauan`.
- **Pencarian & Filter (`artikel.html`)**:
  - Mendukung parameter URL `?q=` dari bilah pencarian di Beranda dan halaman topik.
  - Filter instan berdasarkan teks (`judul`, `ringkasan`, label `kategori`) dan chip kategori (`Semua`, `Gizi & Energi`, `Kesehatan Mental`, `Pubertas Putra`, `Haid & Reproduksi`, `Kulit & Kebersihan`, `Olahraga & Tidur`) dengan penghitung jumlah per kategori.
  - Menampilkan `article-featured` untuk artikel berstatus `unggulan: true` dan `no-articles-state` beserta tombol reset bila hasil kosong.
- **Widget Artikel Pilihan (`[data-artikel-pilihan]`)**:
  - Menampilkan artikel terbaru berdasarkan atribut `data-jalur`, `data-limit` (default `3`), dan `data-kecuali="url"` (mengecualikan artikel yang sedang dibuka).
- **Halaman Baca & Sumber Informasi (`baca.html` & `sumber.html`)**:
  - `baca.html?slug=...` merender versi ringkas + kotak **Intinya** + badge tautan ke `sumber.html?slug=...`.
  - `sumber.html?slug=...` merender penjelasan medis lengkap oleh dokter (`dokter`, `spesialisasi`, `dibuat`, `menit`, `isi`, `rujukan`). Jika dibuka tanpa parameter `slug`, menampilkan indeks seluruh sumber informasi artikel.
  - Menyediakan state error (`artikel-tidak-ada`, `artikel-gagal`, `sumber-tidak-ada`, `sumber-gagal`).

### 5.3 Cek Harian (`js/cek-harian.js`)
- **Lokasi**: `index.html` dan `semua-remaja.html` (melalui atribut `[data-cek-harian]`).
- **Input**:
  - Slider lama tidur semalam: `3`–`12` jam (step `0.5`, default `8`).
  - Stepper air putih hari ini: `0`–`15` gelas (default `0`).
  - Pilihan tunggal suasana hati: `Semangat`, `Tenang`, `Biasa`, `Lelah`, `Cemas`.
- **Output & Logika**:
  - Umpan balik kontekstual dari maskot Kasa sesuai kombinasi suasana hati, jam tidur (`< 8` jam), dan asupan air (`< 6` gelas). Jika mood `Cemas`, menampilkan tautan ke teknik grounding 5-4-3-2-1, Tanya Anonim, dan `tel:112`.
  - Data direset otomatis apabila tanggal berganti (`date !== today`).
  - Tombol **Hapus isian hari ini** menghapus kunci `gms-cek-harian`.

### 5.4 Perkiraan Siklus Haid & Catatan Harian (`js/siklus.js`)
- **Lokasi**: `remaja-putri.html` (`#cycle-tracker`).
- **Pengaturan Siklus (`gms-siklus`)**:
  - Input: Hari pertama haid terakhir (`date`, max hari ini), Panjang siklus (`21–45` hari, default `28`), Lama haid (`2–10` hari, default `5`).
  - Validasi rentang tanggal (tidak boleh di masa depan) dan batas angka siklus/lama haid.
- **Perhitungan & Tampilan**:
  - Menghitung hari ke berapa dalam siklus berjalan, fase perkiraan (*Masa haid*, *Fase folikular*, *Sekitar ovulasi (perkiraan)*, *Fase luteal*), tanggal perkiraan haid berikutnya, dan kalender 7 hari minggu berjalan (`.week`).
  - Menampilkan peringatan jika siklus berulang dari tanggal lama (`putaran > 0`) dan disclaimer bahwa perkiraan bukan alat kontrasepsi atau diagnosis.
- **Catatan Harian (`gms-siklus-log`)**:
  - Chip opsional per hari: Aliran darah (`Ringan`, `Sedang`, `Deras`, `Flek`), Kram (`Tidak kram`, `Kram ringan`, `Butuh istirahat`), Kondisi (`Senang`, `Sensitif`, `Lelah`, `Kembung`).
  - Menampilkan riwayat **7 hari terakhir** dan tombol **Hapus data siklus** untuk menghapus `gms-siklus` dan `gms-siklus-log`.

### 5.5 Checklist Kebiasaan Sehat & Streak (`js/habit.js`)
- **Lokasi**: `remaja-putra.html` (`#habit-tracker`).
- **Daftar Kebiasaan (5 item harian)**:
  1. Cuci muka 2x sehari (`cuci`)
  2. Bergerak/olahraga 15 menit (`olahraga`)
  3. Minum air putih (stepper `0–15` gelas dengan target yang dapat diatur `4–12` gelas, default `8`)
  4. Mandi & ganti pakaian (`mandi`)
  5. Tidur 8 jam atau lebih semalam (`tidur`)
- **Progres, Streak & Log Tambahan (`gms-habit`)**:
  - Progress bar persentase harian (`0/5` hingga `5/5`), penghitung *streak* hari berturut-turut saat seluruh 5 kebiasaan selesai, dan kalender status 7 hari minggu ini (*Semua selesai*, *Sebagian*, *Hari ini*).
  - Chip catatan opsional harian: **Energi hari ini** (`Bertenaga`, `Cukup`, `Lelah`) dan **Kondisi kulit wajah** (`Normal`, `Berminyak`, `Berjerawat`, `Kering`).
  - Tombol **Hapus catatan** untuk menghapus seluruh data `gms-habit`.

### 5.6 Mitos atau Fakta (`js/mitos.js`)
- **Lokasi**: `index.html`, `remaja-putri.html`, `remaja-putra.html`, `semua-remaja.html` (`[data-mitos]`).
- **Dataset**: 10 kartu mitos vs fakta yang difilter berdasarkan `data-jalur` (`semua`, `putri`, `putra`).
- **Interaksi**: Menampilkan sejumlah `data-awal` (default `2`) terlebih dahulu, lalu tombol **Tampilkan N mitos lainnya** untuk membuka sisanya dan memindahkan fokus aksesibilitas ke kartu baru pertama.

### 5.7 Kuis Edukasi Kesehatan (`js/kuis.js`)
- **Lokasi**: `semua-remaja.html` (`#kuis`).
- **Konten**: 5 soal pilihan ganda (topik: *Stres & waktu*, *Tidur*, *Gizi*, *Kulit*, *Pubertas*).
- **Mekanisme**:
  - Umpan balik langsung benar/salah beserta penjelasan singkat setiap selesai menjawab 1 soal.
  - Menyimpan skor terbaik di `gms-kuis`. Jika skor >= `4` dari `5`, meraih badge **Lencana Penjaga Keseimbangan**.
  - Tombol **Ulangi kuis** untuk mengulang dari soal pertama.

### 5.8 Tanya Anonim & FAQ (`js/konsultasi.js`, `konsultasi.html`)
- **Tab WAI-ARIA** (*Tulis pertanyaan* / *Pertanyaan umum*): mendukung navigasi keyboard `ArrowLeft`, `ArrowRight`, `Home`, `End`.
- **Form Catatan Lokal (`gms-tanya`)**:
  - Field: Kategori topik wajib (6 pilihan chip), Nama samaran opsional (max `25` karakter), Kelompok usia opsional (`12-14`, `15-17`, `18-21`), Pertanyaan wajib (max `500` karakter dengan penghitung karakter real-time), dan checkbox persetujuan bahwa catatan tidak dikirim ke pihak mana pun.
  - Setelah disimpan: menampilkan kartu konfirmasi + tombol **Salin teks catatan** (`navigator.clipboard.writeText`), serta daftar seluruh catatan tersimpan dengan fitur **Salin teks** dan **Hapus** per item.
- **Tab FAQ**: 4 pertanyaan akordeon `<details>` tentang mimpi basah, haid tidak teratur, membedakan stres vs cemas, dan kapan harus ke puskesmas.

### 5.9 Direktori Faskes Ramah Remaja (`js/faskes-data.js`, `js/faskes.js`, `faskes.html`)
- **Dataset**: 6 faskes contoh di Jakarta Selatan (`4` Puskesmas Kecamatan: Setiabudi, Tebet, Mampang Prapatan, Pasar Minggu; `2` RSUD: Pasar Minggu, Tebet) dengan status `terverifikasi: false`.
- **Fitur Pencarian & Filter**:
  - Pencarian teks (nama, area, layanan) + chip filter (`Semua`, `Puskesmas`, `Rumah sakit`, `Ada konseling`) dengan jumlah dinamis.
  - Tombol **Gunakan lokasi saya** menggunakan `navigator.geolocation.getCurrentPosition`: menghitung jarak garis lurus (Haversine) dalam km di perangkat pengguna tanpa menyimpan koordinat, mengaktifkan dropdown filter radius (`Semua jarak`, `2 km`, `5 km`, `10 km`), dan mengurutkan daftar dari yang terdekat.
  - Status **Buka sekarang / Tutup sekarang** dihitung real-time terhadap jadwal harian contoh dan jam sistem perangkat.
  - Kartu detail (`aria-expanded`) menampilkan catatan *Sebelum berkunjung*, tombol **Petunjuk arah** ke Google Maps, dan **Lihat di peta**.
- **Peta On-Demand**: Iframe Google Maps hanya dimuat setelah pengguna menekan **Tampilkan peta** atau **Lihat di peta** (menjaga privasi awal).
- **Tips Kunjungan**: Kartu *Pertama kali ke puskesmas?* berisi 3 langkah persiapan dengan kotak berborder per tips.

### 5.10 Manajemen Privasi (`js/privasi.js`, `kebijakan-privasi.html`)
- **Skema Penyimpanan `localStorage`**:
  - `gms-cek-harian`: `{ date, sleep, water, mood }`
  - `gms-siklus`: `{ start, siklus, lama }`
  - `gms-siklus-log`: `{ [isoDate]: { flow, kram, mood } }`
  - `gms-habit`: `{ target, days: { [isoDate]: { air, cuci, olahraga, mandi, tidur, energi, kulit } } }`
  - `gms-tanya`: `Array<{ id, kategori, usia, samaran, teks, waktu }>`
  - `gms-kuis`: `{ terbaik }`
- **Penghapusan Total**: Tombol **Hapus semua data** pada `kebijakan-privasi.html` meminta konfirmasi `window.confirm`, lalu menghapus seluruh kunci dengan prefix `gms-` dari `localStorage`.

---

## 6. Kebutuhan Non-Fungsional

1. **Aksesibilitas (WCAG / ARIA)**:
   - Skip link (`Lewati ke konten utama`), heading terstruktur, landmark semantik (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`).
   - Atribut `aria-pressed`, `aria-selected`, `aria-expanded`, `aria-controls`, `aria-live="polite"`, `role="status"`, `role="alert"`, `role="progressbar"`, dan indikator `:focus-visible` `3px solid #004acf`.
   - Target sentuh minimum `44px × 44px` (`48px` untuk tombol utama & input form).
2. **Performa & Ketahanan Offline/Error**:
   - Skrip dimuat dengan `defer`; gambar di bawah fold memakai `loading="lazy" decoding="async"`.
   - Setiap modul data memiliki fallback error state UI bila skrip data gagal dimuat atau `localStorage` tidak tersedia (`G.store.ok`).
   - Proteksi XSS pada seluruh input/data dinamis menggunakan helper `window.GMS.esc()`.
3. **Preferensi Gerak**: Mendukung `@media (prefers-reduced-motion: reduce)` dengan mematikan durasi animasi dan transisi.

---

## 7. Status Saat Ini & Batasan yang Diketahui

- **Data Faskes**: Masih berupa 6 entri contoh area Jakarta Selatan (`terverifikasi: false`).
- **Tanya Anonim & Kontak**: Belum ada backend untuk mengirim pesan ke konselor; kanal kontak resmi pengelola belum tersedia.
- **Gambar Artikel**: Kartu artikel saat ini masih menggunakan ikon Material Symbols + 3 variasi maskot Kasa (`kasaFor()`), belum menggunakan foto unik per artikel.
- **Penamaan Internal**: Beberapa nama kunci `localStorage` (`gms-*`), namespace (`window.GMS`), dan komentar awal masih memakai kode nama lama `GMS` meskipun brand tampilan sudah diperbarui menjadi **Plasterine**.

# Design System & UI Specification (`design.md`) — Plasterine

Dokumen ini mendeskripsikan sistem desain visual, token, tipografi, komponen antarmuka, dan pola responsif yang diimplementasikan pada [css/style.css](file:///c:/Users/acer/OneDrive/Documents/GitHub/DesWeb3/css/style.css) serta markup komponen di [js/layout.js](file:///c:/Users/acer/OneDrive/Documents/GitHub/DesWeb3/js/layout.js).

---

## 1. Arah & Karakter Desain

- **Audiens**: Remaja usia 12–21 tahun.
- **Nada Visual**: Hangat, tenang, bersahabat, dan tidak menghakimi. Menggunakan dasar krem hangat agar tidak terasa terlalu klinis seperti situs rumah sakit konvensional.
- **Dial Desain**:
  - **ENERGY 2**: Warna tegas hanya digunakan untuk aksi utama dan penanda status; permukaan konten menggunakan warna lembut.
  - **RHYTHM 2**: Jarak antarbagian lega dan konsisten menggunakan skala `--space-*`.
  - **MOTION 2**: Animasi singkat (`<= 250ms`), sekali jalan (`rise`), tanpa animasi loop dekoratif (kecuali `.spinner` saat loading), dan dinonaktifkan oleh `prefers-reduced-motion`.

---

## 2. Identitas Merek & Aset Visual

- **Wordmark**: **Plasterine** (`.brand__name`), terdiri dari dua warna aksen pastel di dalam header:
  - `.brand__plaste` (`Plaste`): `#87C9FC`
  - `.brand__rine` (`rine`): `#FC88A3`
- **Logo**: `img/plasterin-logo.png` (`1254 × 1254` px), ukuran responsif `clamp(1.75rem, 1.4rem + 2.2vw, 3rem)` (`1.5rem` pada `< 360px`), rata kiri di header (`margin-right: auto`).
- **Maskot (Kasa)**:
  - `img/kasa-netral.png`: Topik umum / semua remaja / beranda / 404.
  - `img/kasa-pink.png`: Topik remaja putri, tips puskesmas, kartu pink.
  - `img/kasa-biru.png`: Topik remaja putra, kartu biru.

---

## 3. Design Tokens (`:root`)

### 3.1 Palet Warna

Seluruh kombinasi teks dan latar dirancang memenuhi rasio kontras minimum `>= 4.5:1`.

| Kategori | Token | Nilai Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Latar & Permukaan** | `--c-bg` | `#fff8f5` | Latar utama halaman (krem hangat) & header |
| | `--c-surface` | `#ffffff` | Kartu utama, input, bottom nav, opsi kuis |
| | `--c-surface-2` | `#fff1e9` | Panel lembut, `.card--soft`, footer, `.check` |
| | `--c-surface-3` | `#ffe3d1` | Hero netral, badge default, map placeholder, icon button |
| | `--c-line` | `#ead6c8` | Garis tepi kartu, header, footer, pembatas daftar |
| **Teks (Ink)** | `--c-ink` | `#29180a` | Teks utama, heading, tombol Quick Exit, panel darurat |
| | `--c-ink-2` | `#4a3f38` | Paragraf `.lead`, isi kartu, tautan footer |
| | `--c-muted` | `#5c5048` | Keterangan tambahan, metadata, label sekunder |
| **Aksen Utama (Biru)** | `--c-blue` | `#004acf` | Tombol utama, tautan, tab/chip aktif, fokus ring |
| | `--c-blue-strong` | `#003cac` | Hover tautan/tombol biru, teks badge biru |
| | `--c-blue-soft` | `#dbe1ff` | `.card--blue`, `.hero--blue`, `.kasa-say`, `.notice--info` |
| **Aksen Kedua (Pink)** | `--c-pink` | `#974161` | Tombol pink, badge topik putri, nomor tips puskesmas |
| | `--c-pink-strong` | `#7a2a49` | Hover tombol pink, teks badge pink |
| | `--c-pink-soft` | `#ffd9e2` | `.card--pink`, `.hero--pink`, highlight teks (`::selection`) |
| **Status Semantik** | `--c-amber` / `--c-amber-soft` | `#7f2b00` / `#ffdbce` | Peringatan/catatan contoh (`.notice`, `.badge--amber`) |
| | `--c-red` / `--c-red-soft` | `#a8141a` / `#ffdad6` | Darurat, error, jawaban salah (`.btn-danger`, `.notice--error`) |
| | `--c-green` / `--c-green-soft` | `#1f6b3a` / `#d7f2df` | Sukses, status buka/terpenuhi, jawaban benar |
| **Fokus** | `--c-focus` | `#004acf` | Outline `:focus-visible` (`3px solid`) |

### 3.2 Tipografi

| Token / Elemen | Font Family | Ukuran & Bobot | Keterangan |
| :--- | :--- | :--- | :--- |
| `--font-head` | `'Rajdhani', 'Arial Narrow', sans-serif` | `600`, `700` | Seluruh heading (`h1`–`h4`), angka besar, statistik |
| `--font-body` | `'Roboto', system-ui, sans-serif` | `400`, `500`, `700` | Dasar `1rem` (`16px`), `line-height: 1.6` (`1.75` untuk `.prose`) |
| Brand Wordmark | `'Nunito', var(--font-head)` | `800` | `font-size: clamp(1.05rem, 0.9rem + 1vw, 1.65rem)` (`0.95rem` di `<= 359px`) |
| `h1` | `--font-head` | `clamp(1.9rem, 1.4rem + 2.4vw, 2.9rem)` | `line-height: 1.2`, `letter-spacing: -0.01em` |
| `h2` | `--font-head` | `clamp(1.45rem, 1.2rem + 1.1vw, 1.9rem)` | `line-height: 1.2` |
| `h3` | `--font-head` | `clamp(1.15rem, 1.05rem + 0.4vw, 1.35rem)` | `line-height: 1.2` |
| `h4` | `--font-head` | `1.1rem` | `line-height: 1.2` |
| `.lead` | `--font-body` | `clamp(1rem, 0.95rem + 0.3vw, 1.15rem)` | `max-width: 62ch`, warna `--c-ink-2` |
| `.small` | `--font-body` | `0.875rem` | Label meta & catatan kaki |
| Ikon (`.ms`) | `'Material Symbols Outlined'` | `1.25rem` (`1.5rem` di nav) | `font-feature-settings: 'liga'`, `.ms-fill` untuk `FILL: 1` |

### 3.3 Skala Jarak, Radius, Elevasi & Layout

- **Spacing**:
  - `--space-1`: `0.25rem` (4px)
  - `--space-2`: `0.5rem` (8px)
  - `--space-3`: `0.75rem` (12px)
  - `--space-4`: `1rem` (16px)
  - `--space-5`: `1.5rem` (24px)
  - `--space-6`: `2rem` (32px)
  - `--space-7`: `3rem` (48px)
  - `--space-8`: `4rem` (64px)
- **Border Radius**:
  - `--r-sm`: `0.5rem` (item kalender mingguan, kotak fakta mitos)
  - `--r-md`: `1rem` (kartu, input, notice, habit, tips)
  - `--r-lg`: `1.5rem` (hero, panel kalkulator/tracker, `.help-panel`, `.a-feature`)
  - `--r-pill`: `999px` (tombol, chip, search bar, badge, nav pill desktop)
- **Shadow**:
  - `--shadow-1`: `0 1px 2px rgba(41, 24, 10, 0.06), 0 4px 14px rgba(41, 24, 10, 0.06)` (khusus hover kartu interaktif `.a-card`, `.topic`, `.source-list-card`)
  - `--shadow-2`: `0 2px 16px rgba(41, 24, 10, 0.08)` (bottom navigation bar di mobile)
- **Layout Dimensions**:
  - `--container`: `75rem` (`1200px`)
  - `--gutter`: `clamp(1rem, 4vw, 2rem)` (`2.5rem` pada `>= 1280px`; `0.75rem` di header `<= 480px`)
  - `--header-h`: `4rem` (`4.5rem` pada `>= 1024px`)
  - `--nav-h`: `4.25rem` (tinggi kompensasi `padding-bottom` body saat bottom nav aktif `< 1024px`)

---

## 4. Sistem Grid & Breakpoint Responsif (Mobile-First)

| Breakpoint | Nama / Target | Perubahan Tata Letak Utama |
| :--- | :--- | :--- |
| `< 360px` | Ponsel sangat sempit | Logo `1.5rem`, `.brand__name` `0.95rem`, `.brand__sub` disembunyikan bila ada |
| `<= 480px` | Ponsel kecil–standar | Gutter header `0.75rem`, jarak aksi ringkas (`0.25rem`), tombol Quick Exit padat (`0.72rem`) |
| Dasar (`< 640px`) | Ponsel | Grid 1 kolom, `.site-nav` menempel di bawah layar (bottom nav), label `.icon-btn` selain Quick Exit disembunyikan |
| `>= 640px` | Tablet kecil | `.grid--2` & `.grid--3` menjadi 2 kolom, `.hero` & `.help-panel` 2 kolom, `.a-feature` split 2:3, label `.icon-btn` tampil, `.source-meta` 2 kolom |
| `>= 1024px` | Desktop | `.site-nav` pindah ke dalam `.site-header` sebagai pill horizontal (bottom nav hilang), `.grid--3` menjadi 3 kolom, `.split` rasio `7fr : 5fr`, `.split--even` `1fr : 1fr`, `.sticky` aktif, label `.icon-btn` (kecuali Quick Exit) disembunyikan kembali |
| `>= 1280px` | Desktop lebar | `--gutter: 2.5rem`, jarak antar-seksi meningkat ke `--space-8`, shortcut `<kbd>(Esc 2x)</kbd>` pada Quick Exit ditampilkan |

---

## 5. Katalog Komponen UI

### 5.1 Utilitas Layout
- `.stack` (`--space-4` antar anak) & `.stack-sm` (`--space-2` antar anak)
- `.row` (flex wrap, gap `--space-3`) & `.row-between` (justify `space-between`, align `flex-end`)
- `.reader` (`max-width: 44rem`, terpusat) & `.prose` (`max-width: 68ch`, `line-height: 1.75`)

### 5.2 Header & Navigasi
- **`.site-header`**: Fixed top, `z-index: 50`, latar `--c-bg`, border bawah `1px solid --c-line`.
- **`.site-nav`**:
  - Mobile (`< 1024px`): Fixed bottom, ikon di atas teks (`0.8rem`), item aktif memakai `FILL: 1` warna `--c-blue`.
  - Desktop (`>= 1024px`): Inline pill, item aktif berlatar `--c-blue-soft` teks `--c-blue-strong`.
- **`.icon-btn` & `.quick-exit`**: Tombol kapsul min `44×44px`; `.icon-btn--danger` untuk Darurat (`--c-red-soft`), `.quick-exit` kontras gelap (`--c-ink`, teks putih).

### 5.3 Tombol, Chip & Tab
- **`.btn`**: Kapsul `--r-pill`, tinggi minimum `48px`, `font-weight: 700`, efek tekan `scale(0.98)`. Variasi: `.btn-primary`, `.btn-pink`, `.btn-outline`, `.btn-danger`, `.btn-block`.
- **`.chip`**: Kapsul min tinggi `44px`, border `--c-line`. Mendukung horizontal scroll (`.chips--scroll` tanpa scrollbar terlihat), state terpilih `[aria-pressed="true"]` (biru atau `.chip--pink` pink), serta `.count`.
- **`.tabs`**: Wadah latar `--c-surface-3` berisi `[role="tab"]`; tab aktif `[aria-selected="true"]` berwarna `--c-blue` teks putih.

### 5.4 Kartu, Panel & Notifikasi
- **`.card`**: Padding `clamp(1rem, 3vw, 1.5rem)`, border `1px solid --c-line`, radius `--r-md`. Variasi latar lembut tanpa border: `.card--soft`, `.card--blue`, `.card--pink`.
- **`.panel`**: Wadah besar berlatar `--c-surface-2`, radius `--r-lg`, dipakai untuk blok interaktif *Siklus Haid* dan *Kebiasaan Sehat*.
- **`.hero`**: Banner pembuka 2 kolom (teks + maskot) berlatar `--c-surface-3`, `.hero--pink`, atau `.hero--blue`.
- **`.help-panel`**: Panel gelap kontras tinggi (`--c-ink`, teks putih & `#f3e6dc`) untuk bagian darurat & bantuan.
- **`.badge`**: Pill label kecil (`--badge--blue`, `--badge--pink`, `--badge--amber`, `--badge--green`, `--badge--red`, dan `.badge--link`).
- **`.notice`**: Kotak informasi/status (`flex`, `gap: --space-3`, `--r-md`), variasi `--info`, `--ok`, `--error`, default amber.

### 5.5 Form & Kontrol Interaktif
- **`.input`, `.textarea`, `.select`**: Tinggi minimum `48px`, border `1.5px solid #b9a596`, radius `--r-md`.
- **`.search`**: Input kapsul dengan ikon `search` di sisi kiri (`padding-left: 2.75rem`).
- **`.stepper`**: Tombol bulat `44×44px` (`remove` / `add`) mengapit `<output>` bergaya `--font-head` biru.
- **`.progress`**: Bar progres tinggi `0.75rem` berlatar `--c-surface-3` dengan isi `--c-blue`.
- **`.check`**: Checkbox `1.375rem` dalam kotak berlatar `--c-surface-2`.

### 5.6 Komponen Fitur Spesifik
- **Artikel (`.a-card`, `.a-cover`, `.a-feature`)**: Kartu artikel dengan sampul berwarna sesuai tone kategori (`.tone-pink`, `.tone-blue`, `.tone-amber`), ikon topik, dan maskot Kasa di kanan bawah; `.a-feature` menampilkan artikel sorotan secara horizontal di desktop.
- **Sumber Informasi (`.source-meta`, `.source-refs`, `.source-list-card`)**: Grid metadata penulis dokter & tanggal pembuatan 2 kolom (`>= 640px`).
- **Mitos, Kuis, FAQ (`.myth`, `.quiz-option`, `.faq`)**: Fakta mitos beraksen border kiri `4px solid --c-blue`; opsi kuis memiliki state `.is-correct` (hijau) & `.is-wrong` (merah); FAQ memakai elemen native `<details>` dengan rotasi ikon `expand_more`.
- **Kalender Minggu & Kebiasaan (`.week`, `.legend`, `.habit`, `.big-number`)**: Grid 7 kolom sama rata dengan penanda status `.is-period`, `.is-done`, `.is-partial`, dan outline `.is-today`.
- **Faskes & Tips (`.f-card`, `.map-box`, `.tips-list`)**: Kartu faskes dengan jarak garis lurus, status jadwal, dan embed peta `.map-box` (`min-height: 18rem` mobile, `28rem` desktop). `.tips-list` menampilkan item `<ol>` dalam kotak berborder `1px solid rgba(151, 65, 97, 0.35)` berlatar putih dengan nomor bulat warna `--c-pink`.
- **Maskot Bicara (`.kasa-say`)**: Kotak dialog biru lembut (`--c-blue-soft`) berisi avatar Kasa `3.5rem` dan pesan saran dinamis.
- **State Kosong & Loading (`.empty`, `.spinner`)**: Kontainer border putus-putus (`dashed #c9b3a3`) untuk hasil kosong/error, dan spinner rotasi CSS murni `0.8s`.

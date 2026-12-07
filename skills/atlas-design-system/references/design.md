# design.md — ATLAS Design System

Dokumentasi design system **ATLAS — ASYST Technology Language and Design System** untuk PT. Aero Systems Indonesia.

- Sumber: [ATLAS di Figma](https://www.figma.com/design/Oeq0K3lmF5FuUnL3ag1Acv).
- Tanggal peninjauan: **27 November 2026**.
- Cakupan: **38 dari 38 halaman**, variabel lokal, paint/text/effect styles, component sets, dan contoh visual representatif.
- Status: dokumentasi snapshot desain; bukan pernyataan bahwa seluruh komponen sudah published, production-ready, accessible, atau berfungsi secara interaktif.
- Bahasa istilah mengikuti sumber; nama token dan properti dipertahankan persis.

## 1. Cara menggunakan dokumen

1. Gunakan prinsip dan semantic tokens sebagai dasar keputusan desain.
2. Pilih komponen serta kombinasi varian yang benar-benar tersedia, bukan semua kemungkinan perkalian opsi.
3. Nilai pada tabel token berasal dari aset aktual. Jika label panduan berbeda, perbedaan dicatat; jangan mengubah sumber diam-diam.
4. Ukuran dinyatakan dalam px kecuali disebut lain. Width contoh yang bergantung pada teks bukan aturan fixed width universal.
5. Bagian rekomendasi implementasi adalah saran, bukan fitur yang telah dibuktikan tersedia.

## 2. Identitas dan prinsip

ATLAS adalah bahasa desain bersama untuk pengalaman digital yang konsisten, accessible, dan scalable. Sistem menyatukan prinsip, komponen, pola, serta guideline agar designer dan developer memiliki referensi yang sama.

**Prinsip yang dinyatakan sumber:** clarity, consistency, scalability, accessibility.

**Motto:** “One language. One foundation. Every experience.”

Panduan sumber menyatakan: “Use this as the only source of truth.” Dalam penerapan dokumen ini, rujuk aset Figma aktual dan catatan ketidakkonsistenan jika dokumentasi visual berbeda.

## 3. Inventaris semua halaman

Nama tampilan di bawah menghilangkan indentasi    `->`; ID dan urutan mengikuti sumber. Halaman kosong tidak dianggap komponen siap pakai.

| **No.** | **Halaman** | **Page ID** | **Isi / status** |
|---|---|---|---|
| 1 | Thumbnail | `0:1` | Cover ATLAS. |
| 2 | Changelog | `24:39442` | Widget Changeloger; isi riwayat tidak terbaca sebagai teks biasa. |
| 3 | ---- | `1:470` | Kosong; pemisah. |
| 4 | FOUNDATIONS | `1:471` | Kosong; judul kelompok. |
| 5 | Design Principle | `1:472` | Identitas, tujuan, empat prinsip. |
| 6 | Logo | `210:11669` | Showcase dan 15 guide frame. |
| 7 | Colors | `1:473` | Primitive dan semantic colors. |
| 8 | Typography | `1:1420` | Inter, Manrope, 18 text styles. |
| 9 | Sizing, Spacing, Radius | `15:3` | Size primitives, spacing, radius. |
| 10 | Icons, Logos, Flags | `15:1903` | 33 varian Icon, 233 flags, 277 brand logos. |
| 11 | Elevation | `15:1904` | Level 0–4; empat effect styles. |
| 12 | Avatar | `112:3636` | 330 varian Avatar. |
| 13 | CORE COMPONENTS (Alpha) | `15:1998` | Kosong; judul kelompok. |
| 14 | Buttons | `15:1999` | 135 varian Button. |
| 15 | Input, Text Area | `27:665` | Input, textarea, accessory, helper, label, separator. |
| 16 | Dropdown | `32:6205` | Base Dropdown dan Dropdown dengan slot. |
| 17 | Checkbox | `46:358` | Checkbox dan Base Checkbox. |
| 18 | Radio Button | `91:1428` | Radio Button dan Base Radio. |
| 19 | Tooltip | `74:1382` | 24 varian Tooltip. |
| 20 | Alert & Toast | `103:54` | 10 varian gabungan. |
| 21 | Chips | `111:2517` | Chips serta accessory Chips dan Badge. |
| 22 | Badge | `187:5643` | 63 varian Badge. |
| 23 | Switch | `111:2518` | Switch dan Base Switch; sebagian copy masih Radio Button. |
| 24 | Breadcrumbs | `187:5641` | Base dan assembly dengan slot. |
| 25 | Date Picker | `187:5636` | Single/Double, date cells, header, weekday, calendar. |
| 26 | Progress | `187:5634` | Progress dan Base Progress. |
| 27 | Spinner | `187:5638` | 15 varian Spinner Base. |
| 28 | Uploader | `187:5633` | Dua varian Uploader. |
| 29 | COMPONENTS (Beta) | `187:5632` | Kosong; judul kelompok. |
| 30 | QR Code | `187:5639` | Empat state desain QR. |
| 31 | Accordion | `145:9567` | Accordion dan dua base. |
| 32 | Pagination | `187:5635` | 96 varian; axis masih generik. |
| 33 | Slider | `187:5637` | Base Slider dan assembly bernama Component 1. |
| 34 | Modal | `187:5642` | Kosong; belum ada desain. |
| 35 | Stepper | `187:7157` | Isi aktual Breadcrumbs; stepper belum ditemukan. |
| 36 | --- | `27:4234` | Kosong; pemisah. |
| 37 | Exploration | `170:272` | Eksplorasi identitas, ilustrasi, dan komposisi terang/gelap. |
| 38 | Dump | `27:4233` | Meme dan Thumbnail (old); arsip, bukan pedoman. |

Enam halaman kosong: `----`, `FOUNDATIONS`, `CORE COMPONENTS (Alpha)`, `COMPONENTS (Beta)`, `Modal`, dan `---`. Empat judul/pemisah pertama bukan kekurangan komponen; Modal adalah halaman fitur yang belum berisi desain. Changelog hanya dapat dikonfirmasi sebagai widget, bukan riwayat perubahan substantif.

## 4. Fondasi

### 4.1 Logo dan identitas

- Mark ATLAS menggunakan bentuk outline kontinu: dua navigation arrow saling terkait, mengarah ke kanan atas; narasinya menghubungkan kesatuan, kolaborasi, desain, dan teknologi. Delapan directional points merepresentasikan arah mata angin.
- Struktur memakai foundation persegi **1:1**; simbol tidak harus memenuhi seluruh persegi. Selalu scale proporsional. Jangan stretch atau compress satu sumbu.
- Narasi konstruksi menyebut stroke **42 px** dan corner radius **42 px**; ini nilai konstruksi mark, bukan radius komponen UI.
- Gunakan full-color pada latar terang/netral; putih/terang pada latar gelap. Hindari warna serupa, pola ramai, serta gambar yang menurunkan keterbacaan. Solid container atau padding dapat membantu.
- Guide menampilkan contoh rasio `1.04:1` gagal dan `10.28:1` AAA. Angka ini label dari dokumentasi logo, bukan hasil audit aksesibilitas seluruh sistem.
- Tidak ditemukan aturan minimum size atau clear space numerik yang dapat ditetapkan sebagai standar dari temuan ini.

### 4.2 Arsitektur token

| **Koleksi** | **Tipe** | **Jumlah** | **Mode** |
|---|---|---|---|
| Color: Semantic | COLOR | 82 | Mode 1 |
| Color: Primitive | COLOR | 91 | Mode 1 |
| Size: Spacing | FLOAT | 18 | Mode 1 |
| Size: Primitive | FLOAT | 28 | Mode 1 |
| Size: Radius | FLOAT | 13 | Mode 1 |

Total **232 variables**, **80 paint styles**, **18 text styles**, dan **4 effect styles**. Setiap koleksi hanya memiliki **Mode 1**. Contoh gelap di Exploration tidak membuktikan dark-mode tokens tersedia.

Hierarki warna: primitive → semantic role (`surface`, `text`, `border`, `icon`) → komponen. Utamakan semantic token, bukan hex langsung. Slash pada tabel adalah nama variable aktual; dokumentasi visual juga memakai notasi bertitik yang tidak selalu sama persis.

### 4.3 Palet primitive

Primary disebut Azure dan Secondary disebut Teal. Anchor brand: **primary/500 = #3B58A7**, **secondary/500 = #009688**.

| **Keluarga** | **Peran dari panduan** |
|---|---|
| Neutral | Teks, background, border, struktur UI. |
| Primary | Aksi utama, link, active state, brand highlight. |
| Secondary | Aksi sekunder dan accent. |
| Info | Informasi dan tips. |
| Success | Hasil positif dan konfirmasi. |
| Warning | Perhatian dan pending action. |
| Danger | Aksi destruktif, error, kegagalan validasi. |

#### neutral

| **Token** | **HEX** |
|---|---|
| `neutral/0` | `#FFFFFF` |
| `neutral/25` | `#F8F9FD` |
| `neutral/50` | `#EFF1F8` |
| `neutral/100` | `#E1E4EA` |
| `neutral/150` | `#D2D5DC` |
| `neutral/200` | `#BCC0C7` |
| `neutral/300` | `#A2A6AE` |
| `neutral/400` | `#898C94` |
| `neutral/500` | `#70727B` |
| `neutral/600` | `#565961` |
| `neutral/700` | `#404145` |
| `neutral/800` | `#2A2C32` |
| `neutral/900` | `#1C1E26` |
| `neutral/950` | `#101218` |

#### primary

| **Token** | **HEX** |
|---|---|
| `primary/50` | `#EBF5FF` |
| `primary/100` | `#C2CBE4` |
| `primary/200` | `#A5B2D7` |
| `primary/300` | `#7C8FC4` |
| `primary/400` | `#6279B9` |
| `primary/500` | `#3B58A7` |
| `primary/600` | `#365098` |
| `primary/700` | `#2A3E77` |
| `primary/800` | `#20305C` |
| `primary/900` | `#192546` |
| `primary/950` | `#10182D` |

#### secondary

| **Token** | **HEX** |
|---|---|
| `secondary/50` | `#E6F5F3` |
| `secondary/100` | `#B0DEDA` |
| `secondary/200` | `#8ACFC8` |
| `secondary/300` | `#54B9AF` |
| `secondary/400` | `#33ABA0` |
| `secondary/500` | `#009688` |
| `secondary/600` | `#00897C` |
| `secondary/700` | `#006B61` |
| `secondary/800` | `#00534B` |
| `secondary/900` | `#003F39` |
| `secondary/950` | `#00332E` |

#### info

| **Token** | **HEX** |
|---|---|
| `info/50` | `#F0F7FF` |
| `info/100` | `#D6EAFF` |
| `info/200` | `#ADD4FF` |
| `info/300` | `#75B8FF` |
| `info/400` | `#3D9BFF` |
| `info/500` | `#0A7AFF` |
| `info/600` | `#0062DB` |
| `info/700` | `#004DB3` |
| `info/800` | `#003A8A` |
| `info/900` | `#002966` |
| `info/950` | `#001A42` |

#### success

| **Token** | **HEX** |
|---|---|
| `success/50` | `#F0FDF4` |
| `success/100` | `#DCFCE7` |
| `success/200` | `#BBF7D0` |
| `success/300` | `#86EFAC` |
| `success/400` | `#4ADE80` |
| `success/500` | `#22C55E` |
| `success/600` | `#16A34A` |
| `success/700` | `#15803D` |
| `success/800` | `#166534` |
| `success/900` | `#14532D` |
| `success/950` | `#052E16` |

#### warning

| **Token** | **HEX** |
|---|---|
| `warning/50` | `#FFFBEB` |
| `warning/100` | `#FEF3C7` |
| `warning/200` | `#FDE68A` |
| `warning/300` | `#FCD34D` |
| `warning/400` | `#FBBF24` |
| `warning/500` | `#F59E0B` |
| `warning/600` | `#D97706` |
| `warning/700` | `#B45309` |
| `warning/800` | `#92400E` |
| `warning/900` | `#78350F` |
| `warning/950` | `#451A03` |

#### danger

| **Token** | **HEX** |
|---|---|
| `danger/50` | `#FEF2F2` |
| `danger/100` | `#FEE2E2` |
| `danger/200` | `#FECACA` |
| `danger/300` | `#FCA5A5` |
| `danger/400` | `#F87171` |
| `danger/500` | `#EF4444` |
| `danger/600` | `#DC2626` |
| `danger/700` | `#B91C1C` |
| `danger/800` | `#991B1B` |
| `danger/900` | `#7F1D1D` |
| `danger/950` | `#450A0A` |

HEX dibulatkan ke sRGB 8-bit. Terdapat 11 primitive duplikat bernama `Primary/{50,100,200,300,400,500,600,700,800,900,950} 2`; nilainya sama dengan `primary/...`. Tabel utama mengecualikan duplikat, bukan menghapusnya dari sumber.

### 4.4 Semua semantic color tokens

Alias berikut adalah mapping aktual, bukan interpretasi nama tingkat intensitas.

#### text

| **Semantic variable** | **Primitive target** | **HEX** |
|---|---|---|
| `text/danger` | `danger/600` | `#DC2626` |
| `text/info` | `info/600` | `#0062DB` |
| `text/neutral/inverse` | `neutral/0` | `#FFFFFF` |
| `text/neutral/medium` | `neutral/500` | `#70727B` |
| `text/neutral/muted` | `neutral/300` | `#A2A6AE` |
| `text/neutral/strong` | `neutral/800` | `#2A2C32` |
| `text/neutral/weak` | `neutral/400` | `#898C94` |
| `text/primary` | `primary/800` | `#20305C` |
| `text/secondary` | `secondary/500` | `#009688` |
| `text/success` | `success/600` | `#16A34A` |
| `text/warning` | `warning/600` | `#D97706` |

#### icon

| **Semantic variable** | **Primitive target** | **HEX** |
|---|---|---|
| `icon/danger` | `danger/600` | `#DC2626` |
| `icon/info` | `info/600` | `#0062DB` |
| `icon/neutral/inverse` | `neutral/0` | `#FFFFFF` |
| `icon/neutral/medium` | `neutral/500` | `#70727B` |
| `icon/neutral/muted` | `neutral/300` | `#A2A6AE` |
| `icon/neutral/strong` | `neutral/800` | `#2A2C32` |
| `icon/neutral/weak` | `neutral/300` | `#A2A6AE` |
| `icon/primary` | `primary/800` | `#20305C` |
| `icon/secondary` | `secondary/500` | `#009688` |
| `icon/success` | `success/600` | `#16A34A` |
| `icon/warning` | `warning/600` | `#D97706` |

#### surface

| **Semantic variable** | **Primitive target** | **HEX** |
|---|---|---|
| `surface/danger/default` | `danger/100` | `#FEE2E2` |
| `surface/danger/medium` | `danger/200` | `#FECACA` |
| `surface/danger/strong` | `danger/600` | `#DC2626` |
| `surface/danger/weak` | `danger/50` | `#FEF2F2` |
| `surface/info/default` | `info/100` | `#D6EAFF` |
| `surface/info/medium` | `info/200` | `#ADD4FF` |
| `surface/info/strong` | `info/600` | `#0062DB` |
| `surface/info/weak` | `info/50` | `#F0F7FF` |
| `surface/neutral/default` | `neutral/50` | `#EFF1F8` |
| `surface/neutral/inverse` | `neutral/0` | `#FFFFFF` |
| `surface/neutral/medium` | `neutral/150` | `#D2D5DC` |
| `surface/neutral/muted` | `neutral/100` | `#E1E4EA` |
| `surface/neutral/strong` | `neutral/900` | `#1C1E26` |
| `surface/neutral/weak` | `neutral/25` | `#F8F9FD` |
| `surface/primary/default` | `primary/100` | `#C2CBE4` |
| `surface/primary/medium` | `primary/200` | `#A5B2D7` |
| `surface/primary/strong` | `primary/800` | `#20305C` |
| `surface/primary/weak` | `primary/50` | `#EBF5FF` |
| `surface/secondary/default` | `secondary/100` | `#B0DEDA` |
| `surface/secondary/medium` | `secondary/200` | `#8ACFC8` |
| `surface/secondary/strong` | `secondary/500` | `#009688` |
| `surface/secondary/weak` | `secondary/50` | `#E6F5F3` |
| `surface/success/default` | `success/100` | `#DCFCE7` |
| `surface/success/medium` | `success/200` | `#BBF7D0` |
| `surface/success/strong` | `success/600` | `#16A34A` |
| `surface/success/weak` | `success/50` | `#F0FDF4` |
| `surface/warning/default` | `warning/100` | `#FEF3C7` |
| `surface/warning/medium` | `warning/200` | `#FDE68A` |
| `surface/warning/strong` | `warning/600` | `#D97706` |
| `surface/warning/weak` | `warning/50` | `#FFFBEB` |

#### border

| **Semantic variable** | **Primitive target** | **HEX** |
|---|---|---|
| `border/danger/default` | `danger/200` | `#FECACA` |
| `border/danger/medium` | `danger/300` | `#FCA5A5` |
| `border/danger/strong` | `danger/600` | `#DC2626` |
| `border/danger/weak` | `danger/100` | `#FEE2E2` |
| `border/info/default` | `info/200` | `#ADD4FF` |
| `border/info/medium` | `info/300` | `#75B8FF` |
| `border/info/strong` | `info/600` | `#0062DB` |
| `border/info/weak` | `info/100` | `#D6EAFF` |
| `border/neutral/default` | `neutral/100` | `#E1E4EA` |
| `border/neutral/inverse` | `neutral/0` | `#FFFFFF` |
| `border/neutral/medium` | `neutral/200` | `#BCC0C7` |
| `border/neutral/muted` | `neutral/150` | `#D2D5DC` |
| `border/neutral/strong` | `neutral/900` | `#1C1E26` |
| `border/neutral/weak` | `neutral/50` | `#EFF1F8` |
| `border/primary/default` | `primary/200` | `#A5B2D7` |
| `border/primary/medium` | `primary/300` | `#7C8FC4` |
| `border/primary/strong` | `primary/800` | `#20305C` |
| `border/primary/weak` | `primary/100` | `#C2CBE4` |
| `border/secondary/default` | `secondary/100` | `#B0DEDA` |
| `border/secondary/medium` | `secondary/200` | `#8ACFC8` |
| `border/secondary/secondary` | `secondary/800` | `#00534B` |
| `border/secondary/weak` | `secondary/50` | `#E6F5F3` |
| `border/success/default` | `success/200` | `#BBF7D0` |
| `border/success/medium` | `success/300` | `#86EFAC` |
| `border/success/strong` | `success/600` | `#16A34A` |
| `border/success/weak` | `success/100` | `#DCFCE7` |
| `border/warning/default` | `warning/200` | `#FDE68A` |
| `border/warning/medium` | `warning/300` | `#FCD34D` |
| `border/warning/strong` | `warning/600` | `#D97706` |
| `border/warning/weak` | `warning/100` | `#FEF3C7` |

**Penting:** `border/secondary/secondary` adalah nama aktual, bukan `border/secondary/strong`. `icon/neutral/weak` dan `icon/neutral/muted` sama-sama menuju `neutral/300`, sementara `text/neutral/weak` menuju `neutral/400`. `surface/neutral/inverse` adalah putih; jangan menebak nilai dari kata inverse saja.

### 4.5 Typography

**Inter** untuk UI dan enterprise content. **Manrope** untuk display/marketing/high-impact. Body Medium adalah pilihan default untuk paragraf; Body Small untuk informasi sekunder, table cell, compact layout; Caption untuk metadata; Overline untuk label uppercase.

Tabel di bawah berasal dari text styles aktual. Tracking ditulis dalam persen, bukan px.

| **Text style** | **Font** | **Weight** | **Size / line height** | **Tracking** |
|---|---|---|---|---|
| Display/xl | Manrope | Bold | 112 / 120 | -1.2% |
| Display/lg | Manrope | Bold | 56 / 64 | -0.8% |
| Display/md | Manrope | Bold | 48 / 56 | -0.6% |
| Heading/lg | Inter | Semi Bold | 40 / 56 | -0.22% |
| Heading/md | Inter | Semi Bold | 32 / 42 | -0.21% |
| Heading/sm | Inter | Semi Bold | 24 / 34 | -0.19% |
| Title/md | Inter | Semi Bold | 20 / 28 | -0.17% |
| Title/sm | Inter | Semi Bold | 18 / 25 | -0.14% |
| Subtitle/md | Inter | Semi Bold | 16 / 22 | -0.11% |
| Subtitle/sm | Inter | Semi Bold | 14 / 20 | -0.06% |
| Body/lg | Inter | Regular | 20 / 28 | 0.17% |
| Body/md | Inter | Regular | 16 / 22 | 0.11% |
| Body/sm | Inter | Regular | 14 / 20 | 0.06% |
| Label/md | Inter | Medium | 14 / 20 | 0.06% |
| Label/sm | Inter | Medium | 12 / 17 | 0% |
| Caption/md | Inter | Regular | 12 / 16 | 0% |
| Caption/sm | Inter | Regular | 10 / 14 | 0.1% |
| Overline/base | Inter | Medium | 11 / 15 | 0.05% |

Perbedaan label: Display MD tertulis Semi Bold tetapi style/specimen aktual **Bold**; Heading SM tertulis `24/32`, style/specimen aktual **24/34**. Gunakan nilai aktual untuk reproduksi saat ini.

### 4.6 Size primitives, spacing, radius

Nilai berikut adalah px langsung. Jangan mengalikan suffix numerik dengan empat: contoh primitive `16` bernilai **16 px**, bukan 64 px. Bila dikonversi ke rem, `16px = 1rem` hanya dengan asumsi root font-size 16px.

**Size: Primitive**

| **Nama** | **Nilai px** |
|---|---|
| `null` | 0 |
| `1` | 1 |
| `2` | 2 |
| `4` | 4 |
| `8` | 8 |
| `12` | 12 |
| `16` | 16 |
| `20` | 20 |
| `24` | 24 |
| `32` | 32 |
| `40` | 40 |
| `48` | 48 |
| `56` | 56 |
| `64` | 64 |
| `72` | 72 |
| `80` | 80 |
| `96` | 96 |
| `128` | 128 |
| `160` | 160 |
| `192` | 192 |
| `224` | 224 |
| `256` | 256 |
| `320` | 320 |
| `384` | 384 |
| `512` | 512 |
| `640` | 640 |
| `768` | 768 |
| `max` | 999 |

`null` adalah nama literal untuk nilai 0; `max` bernilai 999, bukan ukuran tak terbatas.

**Alias spacing dan radius**

| **Nama** | **Size: Spacing (px)** | **Size: Radius (px)** |
|---|---|---|
| `null` | 0 | 0 |
| `4xs` | 2 | 2 |
| `8xl` | 128 | — |
| `3xs` | 4 | 4 |
| `7xl` | 96 | — |
| `6xl` | 80 | — |
| `5xl` | 64 | — |
| `4xl` | 56 | 56 |
| `3xl` | 48 | 48 |
| `2xl` | 40 | 40 |
| `xl` | 32 | 32 |
| `lg` | 24 | 24 |
| `md` | 20 | 20 |
| `sm` | 16 | 16 |
| `xs` | 12 | 12 |
| `2xs` | 8 | 8 |
| `max` | 999 | 999 |
| `9xl` | 256 | — |

Spacing digunakan untuk padding, margin, gap, dan sizing. Skala dominan berirama 4/8 px, tetapi memang mencakup 1 dan 2 px pada primitive. Spacing `9xl` melompat ke 256, bukan 160.

Radius pada panduan visual memakai prefix `border.` dan nama `full=999`; koleksi variable aktual bernama **Size: Radius**, dengan **max=999**. Panduan menyatakan **100% corner smoothing / squircle**. Ikuti bentuk komponen sumber, bukan menerapkan squircle pada semua artwork seperti avatar/radio.

### 4.7 Elevation

Warna shadow aktual `#1C1E26` (neutral/900). Spread semua level adalah 0.

| **Level/style** | **Penggunaan tertulis** | **Offset X / Y** | **Blur** | **Opacity** |
|---|---|---|---|---|
| 0 / Flat | Default surface | 0 / 0 | 0 | Tanpa shadow |
| level 1 | Cards, panels | 0 / 2 | 12 | 4% |
| level 2 | Dropdowns, hovercards | 0 / 4 | 8 | 6% |
| level 3 | Popovers, tooltips | 0 / 8 | 12 | 8% |
| level 4 | Modals, dialogs, notifications, toasts | 0 / 12 | 16 | 12% |

Blur level 1 = 12 dan level 2 = 8; pertahankan nilai aktual, jangan mengasumsikan blur selalu naik menurut level.

### 4.8 Icon, flag, brand logo

- Icon menggunakan **Material Symbols**. Panduan menjelaskan kemampuan fill, weight, grade, dan optical size; bukan berarti semuanya diekspos sebagai property komponen. Font perlu tersedia sebelum mengganti glyph.
- Set **Icon**: 33 varian; `Type = fill | outlined-light | outlined-regular`; `Size = 5xl | 4xl | 3xl | 2xl | xl | lg | md | sm | xs | 2xs | 3xs`. TEXT property `Icon Name`, default `Borg`.

| **Size** | **Dimensi** |
|---|---|
| 3xs | 8 × 8 |
| 2xs | 10 × 10 |
| xs | 12 × 12 |
| sm | 14 × 14 |
| md | 16 × 16 |
| lg | 18 × 18 |
| xl | 20 × 20 |
| 2xl | 24 × 24 |
| 3xl | 32 × 32 |
| 4xl | 40 × 40 |
| 5xl | 48 × 48 |

- **233 flags**, umumnya 24 × 24, dengan nama kode seperti AF, AX, AL, DZ.
- **277 brand logos**, sekitar 32 × 32; kategori Browser, Social Network, Messenger, Design, OS, Video, Music, Automotive, Productivity, Coding, Finance, Other.
- Total halaman: 543 component, terdiri dari 33 varian Icon + 510 standalone assets. Hak merek tetap pada pemiliknya; koleksi tidak menyiratkan endorsement.
- Skala icon berbeda dari spacing dengan nama sama: icon `md=16`, spacing `md=20`. Jangan menyatukan kedua namespace.

### 4.9 Avatar

Set **Avatar** berisi **330 varian**:

- `Variant`: Icon, Initial, Logo, Memoji, Picture.
- `State`: Danger, Info, Neutral, Primary, Success, Warning.
- `Size`: 16px, 20px, 24px, 32px, 36px, 40px, 48px, 56px, 64px, 72px, 80px.

Avatar dipakai untuk identitas/personalization dan membedakan user/role. Sample Initial berisi `AS`. Contoh visual circular; root radius 0 pada beberapa varian tidak berarti artwork-nya persegi. Gunakan komponen yang ada agar crop dan bentuk child terjaga.

## 5. Katalog komponen

Label **Alpha** dan **Beta** mengikuti pengelompokan halaman, bukan penilaian kestabilan. Jumlah adalah varian component aktual. Opsi axis tidak menjamin semua kombinasi tersedia.

### 5.1 Button — Alpha

**Button: 135 varian.**

- Color: Brand, Neutral.
- Type: Primary, Secondary, Tertiary, Danger, Warning, Success.
- State: Default, Disabled, Focused, Hover, Pressed.
- Size: Large, Medium, Small.
- BOOLEAN Right Icon, Left Icon, Show Text (default true); TEXT Text (default Button).

Kombinasi aktual: Brand/{Primary, Secondary, Tertiary, Danger, Warning, Success} dan Neutral/{Primary, Secondary, Tertiary}. Tidak ditemukan Neutral/Danger, Neutral/Warning, atau Neutral/Success.

| **Size** | **Tinggi boxed** | **Padding horizontal** | **Gap** | **Icon** | **Radius** |
|---|---|---|---|---|---|
| Large | 52 | 24 | 8 | 24 | 8 |
| Medium | 44 | 16 | 8 | 24 | 8 |
| Small | 36 | 12 | 8 | 20 | 8 |

Smoothing 100%. Primary filled, Secondary outline, Tertiary text-only. Tertiary memiliki tinggi konten Large/Medium/Small = **25/24/20**, tanpa padding, bukan tinggi boxed di atas. Sample Large memakai Inter Semi Bold 18/25. Width mengikuti konten; sample teks dengan dua icon bukan aturan width global.

### 5.2 Input dan Text Area — Alpha

| **Set** | **Varian** | **Axis aktual** |
|---|---|---|
| Input Field | 18 | Type: Default, Disabled, Error, Filled, Focused, Read-only; Size: Large, Medium, Small |
| Text Area | 6 | Property 1: Default, Disabled, Error, Filled, Focused, Read-only |
| Input Left Component | 4 | Component: Flag, Icon, Logo, https: |
| Input Right Component | 2 | Component: Button, Icon |
| Helper Text | 4 | State: Default, Danger; Size: md, sm |
| Label | 12 | Color: Default, Primary, Info, Warning, Danger, Weak; Size: md, sm |

Input/textarea menyediakan penggantian text serta visibility title/helper/accessory. Input Left Component memiliki instance swap flag/logo. Standalone **Separator**, sample 1008 × 1.

| **Input size** | **Field** | **Root beserta label/helper** | **Padding field** |
|---|---|---|---|
| Large | 416 × 52 | 416 × 104 | 0 vertikal, 12 horizontal |
| Medium | 416 × 44 | 416 × 96 | 0 vertikal, 12 horizontal |
| Small | 416 × 36 | 416 × 88 | 0 vertikal, 12 horizontal |

Radius 8; smoothing 100%; internal gap dan wrapper gap 8. Sample label Inter Semi Bold 14, placeholder Inter Regular 14, helper Inter Regular 12; icon 18 × 18. **416 adalah width sample**, bukan bukti aturan responsive width.

Textarea Default: root 416 × 152, field 416 × 100, padding 12 semua sisi, radius 8. Gunakan Error + helper untuk kegagalan validasi; aturan validasi bisnis tidak didefinisikan sumber.

### 5.3 Dropdown — Alpha

- **Base Dropdown: 6 varian**; Component = Item, Menu; State = Default, Hover, Selected, Danger, Header, Separator. Tidak semua perkalian axis tersedia.
- Properti Text, Left Icon, Right Icon.
- Standalone **Dropdown** menggunakan slot; panduan meminta menaruh konten Base Dropdown ke slot tanpa detach.
- Menu item Default 276 × 36, padding 8 vertikal/12 horizontal, gap 12, radius 8. Header 276 × 23, padding 4 vertikal/12 horizontal, radius 4.
- Assembly 284 × 212, padding 8, radius 8; slot 268 × 196.

Narasi menyebut click/hover untuk membuka daftar; wiring interaksi tidak diuji.

### 5.4 Checkbox — Alpha

Untuk memilih **lebih dari satu** opsi.

- **Checkbox: 32 varian**; Color = Primary, Danger, Neutral, Disabled; State = Unselected, Checked, Indeterminate, Focused; Size = md, sm.
- **Base Checkbox: 32 varian**; Color sama; State = Default, Checked, Indeterminate, Focused; Size = md, sm.
- Wrapper menyediakan Show Helper Text. State awal dinamai Unselected pada wrapper dan Default pada base.
- Base md 20 × 20, sm 16 × 16; radius 4. Gap label/helper 8. Sample wrapper md 160 × 38, sm 160 × 33.
- Panduan menunjukkan label-only list dan clickable selection card. Ini bukan bukti axis card tersendiri.

### 5.5 Radio Button — Alpha

Untuk memilih **satu** opsi dari daftar: form, filter/sorting, settings/preferences.

- **Radio Button: 32 varian**; Variant = Primary, Danger, Neutral, Disabled; State = Unselected, Checked; Size = md, sm; Focus Ring = Off, On.
- **Base Radio: 32 varian**; Property 1 = Default, Danger, Neutral, Disabled; **SIze** = md, sm; Clicked = Off, On; Focus Ring = Off, On.
- Base md 20 × 20 dengan center selected 8 × 8; sm 16 × 16 dengan center 6 × 6. Bentuk circular berasal dari ellipse, bukan radius root.
- Gap label 8; sample wrapper md 160 × 38, sm 160 × 33. Focus ring sample md 22 × 22; sm sekitar 17.6–18.

### 5.6 Tooltip — Alpha

Contextual overlay untuk hover/focus, berisi definisi/informasi tambahan.

- **Tooltip: 24 varian**; Color = Default, Inverse; Direction = Down, Left, Right, Up; Position = X, Y, Z.
- BOOLEAN Show Arrow, Show Icon, Show Description; default true.
- Sample Right placement 286 × 84: ukuran wrapper, bukan ukuran universal panel.
- Arti X/Y/Z tidak cukup jelas untuk diberi nama baru; pilih berdasarkan preview sumber.

### 5.7 Alert & Toast — Alpha

- **Alert & Toast: 10 varian**; Color = Neutral, Info, Warning, Success, Danger; CTA Position = Bottom, Right.
- BOOLEAN Close Icon, Description, CTA; default true.
- Sample Neutral/Bottom 500 × 166; Info/Bottom 500 × 146; radius 12, padding 12.
- Alert memberi pesan sistem/instruksi tanpa menghalangi tugas. Toast dijelaskan sebagai pesan singkat otomatis setelah aksi pengguna.
- Tidak ada axis Alert/Toast terpisah; satu komponen dimodifikasi sesuai penggunaan. Durasi, announcement, dan dismiss behavior belum dibuktikan.

### 5.8 Chips — Alpha

Untuk categorization, selection, filtering.

- **Chips: 90 varian**; Variant = Fill, Outline; Color = Neutral, Primary, Success, Warning, Danger; State = Default, Clicked, Focused; Size = lg, md, sm.
- Visibility left/right component dan TEXT default Chips.
- **Chips Left Component**, **Chips Right Component**: masing-masing 4 varian; Variant = Avatar, Flag, Icon, Logo (urutan Right berbeda).
- Halaman ini juga menyimpan **Badge Left Component** dan **Badge Right Component**, masing-masing 4 varian Icon, Logo, Flag, Avatar. Accessory mendukung swap flag/logo.

| **Size** | **Tinggi** | **Padding horizontal** | **Gap** | **Accessory** |
|---|---|---|---|---|
| lg | 44 | 16 | 8 | 24 |
| md | 36 | 12 | 8 | 20 |
| sm | 28 | 8 | 8 | 18 |

Radius 999/pill. Width sample 140/118/101 dengan teks dan dua accessory; bukan fixed requirement.

### 5.9 Badge — Alpha

Untuk status, count, penanda informasi seperti item cart/featured item.

- **Badge: 63 varian**; Color = Neutral, Brand-Primary, Info, Success, Warning, Danger, Brand-Secondary; Variant = Fill, Outline, Light; Size = lg, md, sm.
- Visibility left/right component dan TEXT default Badge. Accessory base ada di halaman Chips.

| **Size** | **Tinggi inner badge** | **Padding horizontal** | **Gap** | **Accessory** |
|---|---|---|---|---|
| lg | 28 | 8 | 4 | 20 |
| md | 24 | 4 | 2 | 18 |
| sm | 20 | 4 | 2 | 16 |

Radius visual 4. Sample width 107/91/81. Root radius 0 dan spacing 56 bukan metrik panel visual; ukur inner container.

### 5.10 Switch — Alpha

Untuk on/off satu pengaturan, bukan memilih satu opsi seperti radio.

- **Base Switch: 48 varian**; Color = Neutral, Attention, Primary; State = Default, Hover, Focused, Disabled; Size = md, sm; Toggle = Off, On.
- **Switch: 48 varian**; Variant = Attention, Neutral, Primary; State = Default, Hover, Disabled, Focused; Size = md, sm; Toggle = Off, On.
- md track 44 × 24, thumb 20 × 20. sm track 36 × 20, thumb 16 × 16. Radius track 999.
- Padding Off top/right/bottom/left = 2/8/2/2; On = 2/2/2/8. Gap label/helper 8.
- Primary sample neutral saat Off, biru saat On. Makna bisnis Attention tidak ditetapkan sumber.

### 5.11 Breadcrumbs — Alpha

Menunjukkan lokasi hierarki dan navigasi ke parent.

- **Base Breadcrumbs: 3 varian**; Variant = Active, Default, Hover. Show Icon dan TEXT default Breadcrumbs.
- Sample Default/Hover 113 × 20; Active 114 × 20; gap 4.
- Standalone **Breadcrumbs**: sample 364 × 20; property **Breadcrumbs Slot** bertipe SLOT. Gunakan slot tanpa detach.
- Halaman Stepper memuat salinan materi/base breadcrumb, bukan bukti stepper tersedia.

### 5.12 Date Picker — Alpha

Pemilihan tanggal melalui calendar browsing/input; bulan aktif, navigasi bulan, selected date.

| **Set** | **Varian** | **Axis aktual** |
|---|---|---|
| Date Picker | 6 | Variant: Single, Double; State: Default, Selected, Date Range |
| Base Date Number | 10 | Variant: Default, Hover, Muted, Range, Range End, Range Start, Selected, Today, Weekend, Weekend Today |
| Base Date | 5 | Variant: Default, Center-Full, Left-Full, Right-Nav, Left-Nav |
| Base Date Day | 2 | Variant: Weekday, Weekend |
| Base Date Calendar | 3 | Variant: Default, Select, Range |

Single 314 × 346; Double 634 × 346. Radius 20, padding 12; gap Single 16 dan Double 32. Master Base Date Number 52 × 52, radius 8: bukan ukuran semua instance kalender. Base Calendar sample 288 × 272, gap 8. Default text contoh 1, JAN 2026, Mon.

Visual menunjukkan weekend merah, tanggal luar bulan muted, navigasi biru, selected/today treatment. Locale, timezone, batas tanggal, keyboard behavior belum ditetapkan dari temuan ini.

### 5.13 Progress — Alpha

- **Progress: 2 varian**; Type = Vertical, Horizontal. BOOLEAN Show File Name, Show Percentage, Show Loading.
- **Base Progress: 33 varian**; Progress = 0,10,20,30,40,50,60,70,80,90,100; Color = Neutral, Danger, Info.
- Base sample 200 × 6, radius 4. Assembly Vertical 200 × 45, gap 4; Horizontal 288 × 31.
- Vertical/Horizontal adalah nama susunan assembly. Contoh Vertical tetap memiliki bar horizontal; jangan mengubah menjadi track tegak berdasarkan nama.
- Tidak ditemukan aturan persentase di luar kelipatan 10 atau indeterminate progress tersendiri.

### 5.14 Spinner — Alpha

- **Spinner Base: 15 varian**; Property 1 = xl, lg, md, sm, xs; Color = Neutral, Info, Danger.
- Ukuran persegi xl 128, lg 96, md 80, sm 56, xs 48.
- Aset visual tersedia; animasi belum dibuktikan diatur.

### 5.15 Uploader — Alpha

- **Uploader: 2 varian**; Variant = Active, Default.
- Keduanya 463 × 134, radius 16, padding top/right/bottom/left 24/32/24/32.
- Panduan menyebut button, drag-and-drop, file selector, progress, error notification. Set hanya membuktikan dua state di atas, bukan varian progress/error terpisah atau transfer file fungsional.
- Batas file size/type/count, retry, dan recovery perlu ditetapkan sesuai produk.

### 5.16 QR Code — Beta

- **QR Code: 4 varian**; Variant = Expired, Loading, QR Only, With Logo.
- Seluruhnya 282 × 282, root radius/padding 0. Teks Expired: QR code expired.
- Panduan menyebut konversi text menjadi QR dan custom color/logo. Yang dibuktikan hanya state desain, bukan generator atau hasil yang dapat dipindai.

### 5.17 Accordion — Beta

Collapsible content untuk informasi compact.

- **Accordion: 12 varian**; Property 1 = Default, Disable, Hover; Size = md, sm; Opened = On, Off.
- **Base Title Accordion: 3 varian**; Size = sm, md, **Size3**. BOOLEAN Show Left Icon.
- **Base Body Accordion: 2 varian**; Size = md, sm.
- Width sample 460, radius 24, padding 16, gap 12. md closed/open height 57/135; sm 54/126.
- Base title md 302 × 25; body md 300 × 88. FAQ e-commerce adalah konten contoh, bukan domain wajib ATLAS.
- Size3 masih placeholder. Opened tidak membuktikan wiring expand/collapse tersedia.

### 5.18 Pagination — Beta

- **Pagination: 96 varian**.
- Property 1 = Brand, Neutral, Plain.
- Property = Number, Icon.
- Property 2 = Default, Hover, Pressed, Selected.
- Property 3 = sm, md.
- Property 4 = off, on.
- sm 32 × 32; md 40 × 40; radius 8. Makna Property 4 belum jelas; jangan menamainya disabled/focus tanpa keputusan pemilik sistem.
- Aturan ellipsis, total item, page size, navigasi first/last belum ditetapkan.

### 5.19 Slider — Beta

Memilih value dalam range melalui handle pada track.

- Assembly **Component 1: 4 varian**; Property 1 = Horizontal Slider, Vertical Slider, Frame 4, Frame 6.
- **Base Slider: 5 varian**; Item = Frame, Touch, Progress; State = Default, Disabled.
- Kombinasi aktual: Frame/Default, Touch/Default, Touch/Disabled, Progress/Default, Progress/Disabled. Tidak ditemukan Frame/Disabled.
- Track/progress 200 × 6, radius 999; handle/Touch 10 × 10. Tiga assembly pertama bounding size 200 × 6; Frame 6 adalah 200 × 30 dengan gap 4.
- Panduan menyebut Range/Controlled, tetapi nama Frame 4/Frame 6 belum cukup jelas untuk diberi mapping baru. Nama Vertical Slider tidak sendiri membuktikan orientasi tegak.
- Min/max, step increment, keyboard behavior, value formatting belum ditentukan.

### 5.20 Modal dan Stepper

**Modal:** halaman ada tetapi kosong. Jangan menganggap ukuran/state/behavior modal tersedia.

**Stepper:** isi halaman adalah Breadcrumbs dan Base Breadcrumbs 3 varian. Tidak ditemukan desain stepper yang sesuai. Jangan gunakan sebagai progress-step indicator hanya berdasarkan nama halaman.

## 6. Pola komposisi dan pemilihan komponen

Bagian ini merangkum penggunaan yang didukung sumber. Saran penerapan tidak dianggap fitur yang sudah dibuktikan tersedia.

- Susun field dari label → input/control → helper text; sample input/selection controls menggunakan gap 8. Gunakan helper untuk penjelasan atau error, bukan placeholder saja.
- Checkbox untuk multi-select, radio untuk single-select, switch untuk satu pengaturan on/off, dropdown untuk daftar pilihan compact.
- Chips untuk filter/pilihan interaktif; Badge untuk status/count. Keduanya tidak identik hanya karena sama-sama compact.
- Gunakan slot Dropdown/Breadcrumbs dan nested accessory. Pertahankan instance daripada detach hanya untuk mengganti icon/logo/flag.
- Avatar, Badge, Tooltip, Radio dapat memiliki wrapper berbeda dari bentuk visual. Radius root bukan satu-satunya spesifikasi.
- Skala ukuran component-specific: button/input boxed 52/44/36, chips 44/36/28. Nama ukuran bukan nilai global.
- Lebar sample bukan breakpoint. Atur resizing/layout sesuai container produk dan uji teks panjang. Tidak ditemukan standar breakpoint/grid responsive yang cukup untuk ditetapkan sebagai aturan resmi.

## 7. Aksesibilitas — tujuan dan rekomendasi implementasi

Accessibility adalah prinsip resmi, **bukan bukti seluruh aset memenuhi WCAG**. Berikut rekomendasi untuk diuji pada produk, bukan fitur yang telah diverifikasi:

- Targetkan WCAG 2.2 AA: kontras teks normal minimal 4.5:1, teks besar 3:1, dan non-text UI/focus yang relevan minimal 3:1 terhadap warna bersebelahan.
- Jangan hanya mengandalkan warna untuk status; sertakan label, icon, atau penjelasan.
- Pastikan focus terlihat dan urutan keyboard logis. Hover bukan pengganti focus; Tooltip harus dapat diakses tanpa mouse.
- Beri accessible name pada icon-only button; hubungkan label dan helper/error ke field secara semantik.
- Bedakan Disabled dan Read-only; perilakunya harus ditentukan pada implementasi, bukan dari tampilan abu-abu saja.
- Ukuran icon/checkbox/handle bukan ukuran hit area. Evaluasi target minimum 24 × 24 CSS px beserta pengecualian WCAG; area lebih besar dapat dipilih untuk kebutuhan touch.
- Spinner/progress/upload/toast perlu status yang dapat diumumkan ke assistive technology. Hormati reduced-motion preference.
- Selected, expanded, checked, invalid, dan progress value perlu representasi semantik sesuai komponen runtime.

## 8. Batas implementasi dan hal yang belum dibuktikan

| **Area** | **Status dari peninjauan** |
|---|---|
| Theme | Lima koleksi variable hanya punya Mode 1. Eksplorasi light/dark ada, tetapi bukan bukti cakupan dark theme lengkap. |
| Responsive/grid | Exploration menampilkan label Grid & spacing, tetapi belum ditemukan spesifikasi grid/breakpoint resmi yang cukup. |
| Motion | Animasi, durasi, easing, reduced-motion behavior tidak dibuktikan. |
| Interaksi | Wiring prototype, keyboard navigation, overlay lifecycle, dan runtime behavior tidak diuji. |
| QR/upload | State desain tersedia; generator QR dan file transfer fungsional tidak dibuktikan. |
| Publishing | Local component bukan bukti published library/production readiness. |
| Implementasi | Tidak ada pemeriksaan repository aplikasi, parity implementasi, atau API component. |
| Changelog | Hanya widget terdeteksi; tidak ada versi rilis yang dapat dikutip dari teks biasa. |
| Modal/Stepper | Modal kosong; Stepper berisi breadcrumb. |

## 9. Ketidakkonsistenan sumber dan keputusan dokumentasi

Temuan dicatat tanpa memperbaiki token/komponen sumber.

| **Lokasi** | **Temuan** | **Keputusan dokumentasi** |
|---|---|---|
| Typography | Display MD tertulis Semi Bold, aktual Bold; Heading SM tertulis 24/32, aktual 24/34 | Tabel utama mengikuti style aktual. |
| Color variables | 11 duplikat Primary/... 2 | Catat duplikat; tabel utama memakai primary/.... |
| Semantic border | border/secondary/secondary, bukan strong | Pertahankan nama aktual. |
| Icon neutral | weak dan muted sama-sama neutral/300; text weak neutral/400 | Jangan menggeneralisasi antarperan. |
| Colors guide | Sebagian Danger memakai error.\\* | Gunakan variable aktual danger/... di tabel. |
| Color precision | Info/50 dan Secondary/950 paint style sedikit berbeda float dari variable, HEX 8-bit sama | Tabel mengutamakan variable; tidak identik secara float. |
| Radius | Guide border.full, variable Size: Radius/max | Bedakan nama dokumentasi dan variable. |
| Spacing | Narasi unit 4px ambigu; 9xl = 256 | Nilai px aktual menjadi acuan; jangan kali empat. |
| Icons | Guide l/m/s tanpa 3xs; actual lg/md/sm dengan 3xs | Opsi aktual menjadi acuan. |
| Buttons | Paragraf masih elevation/shadow | Jangan jadikan paragraf itu aturan button. |
| Switch | Sebagian frame/copy masih Radio Button | Jelaskan dari komponen aktual. |
| Spinner | Deskripsi masih Date Picker | Jangan salin deskripsi salah. |
| Stepper | Materi/komponen Breadcrumbs | Tandai stepper belum ditemukan. |
| Accordion | Label Base Dropdown, Size3, state Disable | Catat nama aktual dan placeholder. |
| Pagination | Axis Property dan Property 1–4 generik | Jangan menebak arti Property 4. |
| Slider | Component 1, Frame 4, Frame 6; copy Loader | Catat placeholder; jangan klaim mapping baru. |
| Base Radio | Axis SIze tidak konsisten kapitalisasi | Pertahankan untuk lookup akurat. |
| Accessory | Badge Left/Right Component ada di Chips | Catat lokasi lintas halaman. |

## 10. Exploration, arsip, dan pemeliharaan

**Exploration** berisi Asyst Ribbon, vector mark, atlas\_logo\_black/white, favicon, ilustrasi clarity/consistency/scalability/accessibility, illustration\_component, illustration\_foundation, ss-01-white/black. Dua komposisi terakhir menunjukkan top bar, sidebar, hero Foundations dan card kategori pada versi terang/gelap. Sebagian visual berupa image fills, bukan seluruhnya editable layout. Ada dua frame bernama atlas\_logo\_black. Ini eksplorasi, bukan standar theme atau halaman produk wajib.

**Dump** berisi le meme dan Thumbnail (old). Materi arsip/informal tidak menjadi guideline normatif.

**Prioritas tindak lanjut yang disarankan, bukan pekerjaan yang telah dilakukan:**

1. Selaraskan specimen/style/label typography; benahi copy template.
2. Putuskan naming canonical untuk duplicate primitive, border secondary, radius, property generik.
3. Isi Modal/Stepper bila masuk roadmap; pisahkan placeholder dari katalog siap pakai.
4. Tetapkan theme, responsive, motion, behavior sebelum mengklaim dukungan lengkap.
5. Uji kontras, keyboard, focus, assistive technology, state error/loading/empty pada produk.
6. Perbarui dokumentasi bersama token/komponen; tambahkan versi dan changelog terbaca.

### Checklist penggunaan pada desain baru

- [ ] Pakai semantic colors sesuai peran, bukan menebak hex.
- [ ] Gunakan font, size, line height, tracking dari style aktual.
- [ ] Pilih kombinasi varian tersedia; bedakan state sesuai komponen.
- [ ] Gunakan namespace spacing/radius yang benar; icon md tidak sama dengan spacing md.
- [ ] Pertahankan slot, nested accessory, dan bentuk artwork asli.
- [ ] Uji teks panjang, resizing, state non-default, dan aksesibilitas.
- [ ] Jangan menganggap Modal, Stepper, dark theme, animasi, atau runtime behavior tersedia tanpa bukti tambahan.

---

Dokumentasi disusun dari snapshot ATLAS pada 27 November 2026. Hal yang belum tersedia atau belum diuji ditandai eksplisit. Tidak ada perubahan pada token maupun komponen sumber.

# DESIGN.md — Banjoemas.com (redesign)

Dokumen ini adalah **sumber kebenaran tunggal** untuk tampilan. Jangan menciptakan nilai warna, font, ukuran, atau spacing di luar yang tertulis di sini. Kalau butuh nilai baru, berhenti dan tanyakan.

## 1. Karakter

Situs arsip sejarah lokal Banyumas Raya. Rasanya seperti **jurnal editorial + katalog museum**: tenang, lega, foto arsip jadi bintang, teks serif yang nyaman dibaca. Bukan blog template, bukan landing page startup.

Referensi visual ada di `/design-refs`:
- **Public Domain Review**: tipografi serif, daftar artikel (thumbnail persegi + label kategori + judul bergaris bawah), judul section dengan dua garis tipis, kolase foto arsip yang dipudarkan, panel abu-abu dengan foto berbingkai.
- **Rijksmuseum**: hero foto penuh dengan gradient gelap di bawah, teks putih kapital besar, satu tombol aksi warna kuat, penghitung slide "1 | 4" dengan tombol pause.

Tiru **logika layout dan nuansa**, jangan menyalin aset, teks, atau foto mereka.

## 2. Warna (CSS variables)

```css
:root {
  --paper: #FAF8F4;        /* background halaman */
  --panel: #F2EFEA;        /* panel/section berlatar abu hangat */
  --ink: #1F2933;          /* teks utama (slate gelap) */
  --muted: #52606D;        /* teks sekunder, caption, meta */
  --line: #D9D4CB;         /* garis tipis, border */
  --brick: #B5432A;        /* aksen utama: tombol, link hover, garis bawah judul */
  --brick-dark: #8F3320;   /* hover/active tombol */
  --overlay-from: rgba(15, 18, 22, 0.88); /* gradient hero, bawah */
  --overlay-to: rgba(15, 18, 22, 0);      /* gradient hero, atas */
  --on-dark: #FFFFFF;      /* teks di atas foto/overlay */
}
```

Aturan:
- Maksimal **satu warna aksen** (`--brick`). Tidak ada warna aksen kedua.
- Teks di atas `--paper` memakai `--ink`; teks sekunder memakai `--muted`.
- Tombol utama: latar `--brick`, teks `--on-dark`, hover `--brick-dark`.

## 3. Tipografi

Semua font dimuat lewat `next/font/google` (self-hosted, tanpa layout shift).

| Peran | Font | Catatan |
|---|---|---|
| Judul & isi | **Alegreya** (400, 500, 700, italic 400) | Serif humanis, angka gaya lama |
| Judul kapital / logo teks | **Alegreya SC** (700) | Small caps untuk judul section dan hero |
| Label, meta, tombol | **Alegreya Sans** (400, 500, 700) | Selalu UPPERCASE + letter-spacing |

Skala (mobile → desktop ≥ 768px):

| Token | Mobile | Desktop | Pemakaian |
|---|---|---|---|
| `--text-hero` | 34px / 1.1 | 64px / 1.05 | Judul hero, Alegreya SC 700, UPPERCASE |
| `--text-h1` | 32px / 1.15 | 48px / 1.1 | Judul halaman artikel |
| `--text-h2` | 28px / 1.2 | 36px / 1.2 | Judul section, UPPERCASE, rata tengah |
| `--text-h3` | 22px / 1.3 | 26px / 1.3 | Judul kartu artikel, Alegreya 500 |
| `--text-body` | 18px / 1.7 | 20px / 1.75 | Isi artikel |
| `--text-small` | 15px / 1.5 | 16px / 1.5 | Caption, keterangan |
| `--text-label` | 13px / 1.2 | 13px / 1.2 | Alegreya Sans, UPPERCASE, `letter-spacing: 0.12em` |

Aturan:
- Lebar baca isi artikel maksimal **66ch**.
- Angka di isi memakai angka gaya lama (`font-variant-numeric: oldstyle-nums`).
- Link di isi artikel: garis bawah 2px `--brick`, `text-underline-offset: 3px`, tanpa warna biru.
- Dilarang: Inter, Roboto, Arial, system-ui untuk judul atau isi.

## 4. Spacing, bentuk, bayangan

- Skala spacing (px): 4, 8, 12, 16, 24, 32, 48, 64, 96. Tidak ada nilai lain.
- Gutter samping mobile: **16px**; desktop: container maksimal **1120px**, rata tengah.
- Jarak antar-section vertikal: **64px** mobile, **96px** desktop.
- Radius: **0** untuk foto, kartu, panel (sudut tegas ala cetakan). Tombol: **2px**.
- Bayangan: hanya untuk foto berbingkai, `0 6px 18px rgba(0,0,0,0.12)`. Elemen lain tanpa bayangan.
- Pemisah: garis 1px `--line`.

## 5. Komponen

**Judul section.** UPPERCASE, Alegreya SC, rata tengah, diapit dua garis horizontal tipis (1px, `--line`) di kiri dan kanan. Contoh: ——— ARSIP TULISAN ———.

**Hero.** Foto penuh lebar, tinggi 80svh mobile / 70vh desktop. Gradient `--overlay-from` → `--overlay-to` di bagian bawah. Judul `--text-hero` putih di kiri bawah. Satu tombol utama. Di pojok bawah: penghitung "1 | 4", panah, dan tombol pause (aksesibel, ada `aria-label`). Slide berganti tiap 7 detik, berhenti jika pause ditekan atau `prefers-reduced-motion`.

**Kartu artikel (daftar).** Thumbnail persegi 1:1 (96px mobile, 160px desktop) di kiri; di kanan label rubrik (`--text-label`, `--muted`), judul `--text-h3` dengan garis bawah `--brick`, lalu satu baris meta (tahun · penulis). Desktop: dua kolom. Tanpa bayangan, tanpa radius.

**Panel foto berbingkai.** Latar `--panel`, foto di tengah dengan bingkai putih 12px dan bayangan foto. Dipakai untuk foto unggulan dan slider dulu-sekarang.

**Kolase arsip (Rumah Arsip).** Grid foto arsip berbagai rasio (10 sampai 12 foto), opacity 0.35 sebagai latar. Di tengah, pita `--paper` 85% opacity berisi judul UPPERCASE bold dan subjudul label. Satu tombol utama.

**Caption foto.** Format: `Koleksi Rumah Arsip Banjoemas · 1940`. Gaya `--text-small`, `--muted`, italic.

**Slider "dulu vs sekarang".** Dua foto ditumpuk, garis pembagi yang bisa digeser (mouse, sentuh, keyboard panah kiri/kanan). Label "Dulu · tahun" dan "Sekarang · tahun" di pojok.

## 6. Perlakuan foto

- Semua thumbnail: `object-fit: cover`, rasio 1:1. Foto hero: cover. Foto di isi artikel: rasio asli, lebar penuh container.
- Jangan mengubah warna foto arsip (tanpa filter, tanpa duotone). Foto sudah punya karakter sendiri.
- Gunakan `next/image` dengan `sizes` yang benar; tambahkan `blogger.googleusercontent.com` dan `lh3.googleusercontent.com` ke `remotePatterns`.
- Semua `<img>` wajib punya `alt` deskriptif berbahasa Indonesia.

## 7. Gerak

- Durasi 200 sampai 400ms, easing `ease-out`.
- Hanya: fade/slide-up 16px saat elemen masuk viewport (sekali), hover garis bawah, geser slider.
- Hormati `prefers-reduced-motion: reduce` (matikan semua animasi non-esensial).

## 8. Larangan keras

- Tidak ada gradient warna-warni, ungu, biru neon, atau efek glassmorphism.
- Tidak ada `rounded-xl` / `rounded-2xl` / pill; tidak ada kartu berbayangan tebal.
- Tidak ada emoji dan ikon dekoratif. Ikon hanya fungsional (panah, pause, cari, menu), satu set, garis tipis.
- Tidak ada font di luar tiga font di atas.
- Tidak mengubah konten, teks artikel, routing, data, atau SEO meta.
- Tidak menambah library baru tanpa izin eksplisit.
- Tidak menyalin foto, teks, atau aset dari situs referensi.

## 9. Aksesibilitas dan performa

- Kontras teks minimal WCAG AA (4.5:1).
- Semua elemen interaktif punya focus ring 2px `--brick` dengan offset 2px.
- Target sentuh minimal 44×44px.
- Uji di lebar **390px (mobile)** dulu, baru 768px dan 1280px.
- Gambar di bawah fold: `loading="lazy"`. Hanya gambar hero pertama yang `priority`.
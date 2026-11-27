# Banjoemas.com — Live Demo Redesign

Live page demo redesign editorial untuk **Banjoemas.com** (*Weblog Sejarah Lokal Banyumas Raya | BHHC*), dibangun dengan **Next.js 15**, **React 19**, dan **Tailwind CSS v4**.

## Fitur Utama Demo
- **Beranda Editorial Heritage (`/`)**: Masthead modern, sorotan tulisan terbaru, indeks arsip interaktif 2009–2025 (filter rubrik, tahun, dan pencarian), seri bacaan pilihan, dan etalase Rumah Arsip.
- **Halaman Baca Artikel (`/tulisan/[slug]`)**: 12 artikel asli dari `banjoemas.com`, pembanding foto arsip 1940 vs 2023 (*Sejarah Hotel Besar Purwokerto*), lightbox foto arsip, tombol salin kutipan sumber BHHC, dan formulir diskusi pembaca.
- **Rumah Arsip & Komunitas (`/rumah-arsip`)**: Katalog koleksi peta, foto, dan silsilah, galeri ruang arsip, tata tertib kunjungan, formulir janji temu, serta profil komunitas BHHC & Yayasan Lestari Banjoemas Raya.

## Menjalankan Lokal
```bash
pnpm install
pnpm run dev
```

## Build & Deploy
- **Vercel**: Impor repositori ini langsung di Vercel (otomatis terdeteksi sebagai Next.js).
- **GitHub Pages**: Workflow `.github/workflows/deploy-pages.yml` otomatis membangun static export ke `out/` setiap kali ada push ke branch `main`.

# Website Portofolio Laporan PKL: I Made Widya Wastu Kayana

Laporan Praktik Kerja Lapangan (PKL) sebagai **Frontend Developer Intern** di **SBX ONE STUDIO**, periode **Juli - Desember 2026**, dalam bentuk website.

Website ini dibuat agar hasil PKL bisa dibaca dari ponsel maupun laptop, lengkap dengan screenshot, demo, dan repositori proyek. Isinya profil peserta, gambaran perusahaan, tiga Academy Project, tech stack, poin pembelajaran, dan kesimpulan. Kode website ini sekaligus menjadi contoh penerapan materi frontend yang dipelajari selama magang.

## Sorotan Teknis dan Fitur Utama

- **Single Page Application.** Beranda (`/`) dan detail proyek (`/proyek/:slug`) berpindah tanpa memuat ulang halaman. Kode halaman detail baru diunduh saat dibuka.
- **Data terpisah dari tampilan.** Konten narasi dan data proyek berada di `src/data/`, komponen hanya mengatur cara menampilkannya.
- **Scroll-spy otomatis.** Menu navbar menyorot section yang sedang dibaca memakai `IntersectionObserver`.
- **Gambar WebP responsif.** Screenshot proyek tersedia dalam lebar 720px dan 1440px lewat `srcset`, dengan `width` dan `height` untuk mencegah pergeseran layout.
- **Aksesibilitas.** Ada tautan "Lewati ke konten", menu mobile yang bisa ditutup dengan tombol Escape, `aria-current` pada menu aktif, dan animasi yang dipersingkat bila pengguna memilih _reduced motion_.
- **Penanganan rute bermasalah.** Slug proyek yang tidak dikenal dialihkan ke `/#proyek`, sedangkan URL lain yang tidak dikenal dialihkan ke `/`.

## Teknologi yang Digunakan

| Teknologi                   | Versi di `package.json` | Peran di proyek                                                  |
| --------------------------- | ----------------------- | ---------------------------------------------------------------- |
| Vue 3 (`<script setup>`)    | `^3.5.47`               | Antarmuka berbasis Single File Component                         |
| Vue Router                  | `^5.6.1`                | Routing, route guard, pengaturan posisi scroll, dan meta dinamis |
| Tailwind CSS v4             | `^4.3.5`                | Utility class dan token desain di blok `@theme`                  |
| AOS (Animate On Scroll)     | `^2.3.4`                | Animasi kemunculan elemen saat halaman digulir                   |
| Vite (`@vitejs/plugin-vue`) | `^8.4.2` (`^6.1.1`)     | Dev server dan build produksi                                    |
| Prettier (plugin Tailwind)  | `^3.10.2` (`^0.8.1`)    | Format kode dan pengurutan class                                 |

## Struktur Direktori

```
.
├── public/                  # Disalin apa adanya ke hasil build
│   ├── assets/images/
│   │   ├── card/            # SVG pembentuk map pada kartu proyek
│   │   ├── projects/        # Screenshot proyek (.webp, 1440px dan 720px)
│   │   └── ...              # Foto profil dan logo SBX ONE STUDIO
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── home/            # Section beranda (Hero, Profil, Perusahaan, dan lainnya)
│   │   ├── icons/           # Ikon SVG sebagai komponen Vue
│   │   ├── layout/          # Navbar (SiteNav) dan footer (SiteFooter)
│   │   ├── project/         # Kartu proyek (ProjectCard)
│   │   └── ui/              # Komponen dasar yang dipakai ulang
│   ├── composables/         # Logika Composition API (useScrollSpy)
│   ├── data/                # Konten beranda (home.js) dan proyek (projects.js)
│   ├── router/              # Konfigurasi Vue Router
│   ├── styles/              # main.css: token desain, gaya dasar, utility kustom
│   ├── utils/               # Fungsi bantu murni (format.js, screenshot.js)
│   ├── views/               # HomeView dan ProjectDetailView
│   ├── App.vue              # Komponen akar: tautan lewati dan RouterView
│   └── main.js              # Titik masuk: mount Vue, router, dan AOS
├── index.html               # Template HTML, meta SEO dan Open Graph, font
├── vite.config.js           # Plugin Vite dan alias @/
├── jsconfig.json            # Alias @/ untuk editor
└── vercel.json              # Rewrite semua URL ke index.html
```

## Instalasi dan Menjalankan Proyek

**Prasyarat:** Node.js `^20.19.0` atau `>=22.12.0` (syarat Vite 8) dan [pnpm](https://pnpm.io/). Versi pnpm yang dipakai proyek ini tercatat di `package.json` (`pnpm@10.29.3`).

```bash
git clone https://github.com/Wastwo/pkl-showcase-2026.git
cd pkl-showcase-2026
pnpm install
```

| Perintah       | Fungsi                                        |
| -------------- | --------------------------------------------- |
| `pnpm dev`     | Dev server, secara bawaan di `localhost:5173` |
| `pnpm build`   | Build produksi ke folder `dist/`              |
| `pnpm preview` | Menjalankan hasil build secara lokal          |
| `pnpm format`  | Merapikan format kode dengan Prettier         |

## Dokumentasi Teknis

- [Arsitektur Sistem dan Alur Data](docs/ARCHITECTURE.md): pemisahan data dan tampilan, routing, styling, optimasi aset, dan komponen reusable.
- [Referensi Logika](docs/LOGIC-REFERENCE.md): bedah fungsi JavaScript dan interaksi komponen.

# Website Portofolio Laporan PKL — I Made Widya Wastu Kayana (SBX ONE STUDIO)

Website portofolio yang merangkum kegiatan Praktik Kerja Lapangan (PKL) sebagai Frontend Developer Intern di **SBX ONE STUDIO**.

## Tentang Proyek

Website ini menyajikan laporan PKL periode **Juli – Desember 2026** dalam bentuk halaman web, bukan hanya dokumen cetak. Isinya meliputi:

- **Profil** peserta PKL dan kartu identitas magang.
- **Perusahaan**, yaitu gambaran singkat SBX ONE STUDIO sebagai tempat PKL.
- **Proyek**, berisi tiga proyek yang dikerjakan selama PKL, masing-masing dengan halaman detail (`/proyek/:slug`), screenshot, demo, dan tautan repositori.
- **Tech Stack** yang dipakai sehari-hari selama magang.
- **Pembelajaran** dan penutup berupa kesimpulan serta motto.

Tujuannya adalah menyajikan hasil PKL secara ringkas, mudah diakses dari perangkat apa pun, dan sekaligus menjadi contoh nyata penerapan materi frontend yang dipelajari selama magang.

## Teknologi yang Digunakan

| Teknologi                    | Kegunaan                                                        |
| ---------------------------- | --------------------------------------------------------------- |
| **Vue 3** (`<script setup>`) | Membangun antarmuka berbasis komponen (Single File Component).  |
| **Vue Router**               | Navigasi antara beranda dan halaman detail proyek.              |
| **Tailwind CSS v4**          | Styling berbasis utility class dengan design token di `@theme`. |
| **AOS (Animate On Scroll)**  | Animasi kemunculan elemen saat halaman digulir.                 |
| **Vite**                     | Dev server dan bundler untuk build produksi.                    |

## Struktur Direktori

```
.
├── public/
│   ├── assets/images/
│   │   ├── card/          # Aset SVG untuk bentuk map pada kartu proyek
│   │   ├── projects/      # Screenshot proyek (.webp, versi 1440px & 720px)
│   │   └── ...            # Foto profil dan logo SBX ONE STUDIO
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── home/          # Section-section beranda (Hero, Profil, Perusahaan, dst.)
│   │   ├── icons/         # Ikon SVG sebagai komponen Vue
│   │   ├── layout/        # Navbar (SiteNav) dan footer (SiteFooter)
│   │   ├── project/       # Kartu proyek (ProjectCard)
│   │   └── ui/            # Komponen reusable (tombol, tautan, daftar metadata, dll.)
│   ├── composables/       # Logika reusable berbasis Composition API (useScrollSpy)
│   ├── data/              # Seluruh konten teks: beranda (home.js) dan proyek (projects.js)
│   ├── router/            # Konfigurasi Vue Router
│   ├── styles/            # main.css: design token Tailwind, gaya dasar, dan utility kustom
│   ├── utils/             # Fungsi bantu murni (format nomor, atribut screenshot)
│   ├── views/             # Halaman: HomeView dan ProjectDetailView
│   ├── App.vue            # Komponen akar: tautan "Lewati ke konten" dan <RouterView>
│   └── main.js            # Titik masuk aplikasi: mount Vue, router, dan inisialisasi AOS
├── index.html             # Template HTML, meta SEO/Open Graph, dan pemuatan font
├── vite.config.js         # Konfigurasi Vite, plugin, dan alias @/
├── jsconfig.json          # Pemetaan alias @/ untuk editor
└── vercel.json            # Rewrite SPA agar setiap URL diarahkan ke index.html
```

## Arsitektur & Penjelasan Logika Utama

### Pemisahan data (`src/data/`)

Semua konten teks disimpan terpisah dari template:

- `home.js` berisi konten beranda, misalnya daftar navigasi (`navLinks`), bio, metadata perusahaan, tech stack, poin pembelajaran, dan penutup. Kalimat yang sebagian teksnya diberi gaya khusus disimpan sebagai `{ before, highlight, after }`, sehingga gayanya ditentukan oleh template dan tidak perlu `v-html`.
- `projects.js` adalah sumber tunggal data tiga proyek. Data ini dipakai oleh panggung Hero, kartu proyek, halaman detail, dan footer. Urutan array menentukan urutan kartu dan nomor urut (01–03). Fungsi `findProject(slug)` mencari proyek berdasarkan slug URL.

Dengan begitu, mengubah isi website cukup dilakukan di folder `data/` tanpa menyentuh komponen.

### Konvensi path alias `@/`

Alias `@` dipetakan ke folder `src/` di `vite.config.js`:

```js
resolve: {
    alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
},
```

Semua import antar-file di dalam `src/` memakai alias ini, misalnya `@/components/ui/CtaButton.vue` atau `@/data/projects.js`. Proyek ini tidak memakai path relatif naik folder (`../`), jadi import tidak perlu diubah ketika sebuah file dipindahkan. `jsconfig.json` memetakan alias yang sama agar editor dapat melakukan autocomplete dan _go to definition_.

### Komponen reusable (`src/components/ui/`)

| Komponen        | Fungsi                                                                                                     |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| `CtaButton`     | Tombol aksi utama (pil teks + bulatan panah), dengan varian `small` dan `external`.                        |
| `ArrowLink`     | Tautan teks sekunder dengan panah; menjadi `<RouterLink>` bila diberi `to`, atau `<a>` biasa bila tidak.   |
| `ExternalLink`  | Tautan ke situs luar dengan `target="_blank"`, `rel="noopener noreferrer"`, dan teks khusus pembaca layar. |
| `DarkPlate`     | Bidang gelap bertekstur dengan efek terangkat dan kilau saat hover (kartu ID dan logo perusahaan).         |
| `MetaList`      | Daftar spesifikasi label–nilai (`<dl>`), dengan varian `dark` untuk latar gelap.                           |
| `SectionHeader` | Judul section (`<h2>`) beserta paragraf deskripsi opsional, dengan tata letak `split`.                     |

### `useScrollSpy` (`src/composables/useScrollSpy.js`)

Composable ini menerima daftar id section dan mengembalikan `ref` berisi id section yang sedang dibaca. Cara kerjanya memakai `IntersectionObserver` dengan `rootMargin: '-35% 0px -65% 0px'`, sehingga terbentuk garis deteksi di 35% tinggi layar. Section yang memotong garis itu dianggap aktif. `HomeView` meneruskan hasilnya ke `SiteNav` untuk menyorot tautan navbar yang sesuai. Observer diputus otomatis di `onBeforeUnmount`.

### `getScreenshotAttrs` (`src/utils/screenshot.js`)

Fungsi ini menghasilkan atribut `<img>` responsif untuk screenshot proyek berdasarkan `slug` dan `variant` (`desktop` atau `scroll`):

- `srcset` berisi varian 720w dan 1440w, sehingga peramban memilih ukuran sesuai layar.
- `sizes` diisi oleh komponen pemanggil sesuai lebar tampil gambar.
- `width` dan `height` (1440×900) mencegah _layout shift_.
- Atribut pemuatan opsional (`fetchpriority`, `loading`, `decoding`) diletakkan sebelum `src`. Contohnya, gambar pertama di Hero diunduh dengan prioritas tinggi.

Pola nama file: `/assets/images/projects/{slug}-{variant}.webp` dan `{slug}-{variant}-720.webp`.

### Konfigurasi router (`src/router/index.js`)

- **Rute:** `/` untuk beranda, `/proyek/:slug` untuk detail proyek, dan semua URL lain dialihkan ke `/`.
- **Lazy loading:** `ProjectDetailView` dimuat dengan `import()` dinamis, sehingga kodenya baru diunduh saat halaman dibuka.
- **Route guard:** `beforeEnter` memeriksa slug dengan `findProject`. Slug yang tidak dikenal dialihkan ke `/#proyek`.
- **`scrollBehavior`:** posisi gulir dipulihkan saat tombol Back/Forward ditekan. Tautan `#section` di halaman yang sama diserahkan ke smooth scroll CSS. Dari halaman lain, rute melompat ke section dikurangi `NAVBAR_OFFSET` (96px, sama dengan `scroll-padding-top` di CSS).
- **Meta dinamis:** `router.afterEach` memperbarui `document.title`, `meta description`, dan tag Open Graph sesuai halaman yang dibuka.

## Cara Menjalankan Proyek secara Lokal

**Prasyarat:** Node.js (versi LTS terbaru) dan [pnpm](https://pnpm.io/).

```bash
# 1. Instal dependensi
pnpm install

# 2. Jalankan dev server (default: http://localhost:5173)
pnpm dev

# 3. Build untuk produksi (hasil di folder dist/)
pnpm build

# 4. Pratinjau hasil build secara lokal
pnpm preview
```

Untuk merapikan format kode dengan Prettier, jalankan `pnpm format`.

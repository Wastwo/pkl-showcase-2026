# Arsitektur Sistem dan Alur Data

Aplikasi ini adalah Single Page Application statis. Tidak ada backend, database, maupun panggilan API. Seluruh konten ikut dibundel saat build.

## 1. Pemisahan Data dan Tampilan

```
src/data/home.js ----------+
src/data/projects.js ------+
                           |  import
                           v
          views/  ->  components/  ->  DOM
                           ^
                           |
          utils/ (format, atribut gambar)
          composables/ (section aktif)
```

Urutan saat aplikasi dibuka:

1. `index.html` memuat `src/main.js`.
2. `main.js` membuat aplikasi dari `App.vue`, memasang router, lalu me-mount ke `#app`. Setelah itu AOS diinisialisasi, dan `AOS.refresh()` dipanggil saat event `load` agar posisi pemicu animasi dihitung ulang setelah aset selesai dimuat.
3. `App.vue` menampilkan `<RouterView>`. Router memilih `HomeView` atau `ProjectDetailView`.
4. View dan komponen mengambil data dari `src/data/`, lalu Vue merendernya ke DOM.

### Isi lapisan data

| File          | Ekspor                                                                                                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `home.js`     | `navLinks`, `externalUrls`, `heroIntro`, `profileBio`, `profileCard`, `companyIntro`, `companyMeta`, `projectsIntro`, `techStackIntro`, `techStack`, `learningIntro`, `learningPoints`, `motto`, `conclusion` |
| `projects.js` | `projects` (array tiga proyek) dan `findProject(slug)`                                                                                                                                                        |

Setiap objek di `projects` memiliki field `slug`, `title`, `card` (`subtitle`, `meta`, dan `wide` opsional), `tagline`, `summary`, `demoUrl`, `repoUrl`, `repoPrivate`, dan `discussion`.

`projects` dipakai oleh `HeroSection`, `ProjectsSection`, `ClosingSection` (jumlah proyek), `SiteFooter` (tautan demo), `ProjectDetailView`, dan router. Urutan array menentukan urutan kartu serta nomor `01` sampai `03`.

### Alasan narasi dipisah dari template

- **Satu sumber data.** Judul dan URL proyek muncul di banyak tempat. Cukup diubah sekali di `projects.js`.
- **Template tetap pendek.** Paragraf pembahasan yang panjang tidak menutupi struktur HTML dan class.
- **Risiko kecil saat revisi.** Mengubah kalimat tidak perlu menyentuh komponen.
- **Siap dipindah ke API.** Bila kelak data datang dari server, yang berubah terutama cara mengambilnya, sedangkan bentuk objeknya bisa dipertahankan.

Sebagian kalimat butuh satu frasa dengan gaya khusus. Data seperti ini disimpan sebagai `{ before, highlight, after }` (`projectsIntro`, `learningIntro`, `conclusion.statement`), sehingga template yang menentukan gayanya dan `v-html` tidak diperlukan.

Tidak semua teks ada di `src/data/`. Label antarmuka dan judul section, misalnya "Lihat Proyek" atau "Tech stack sehari-hari.", ditulis langsung di template karena melekat pada tampilannya.

## 2. Routing dan Siklus Hidup Halaman

File: `src/router/index.js`. Router memakai `createWebHistory()`, sehingga URL tidak memakai tanda `#` untuk rute.

| Path               | Nama      | Komponen                                      |
| ------------------ | --------- | --------------------------------------------- |
| `/`                | `home`    | `HomeView`, masuk bundle utama                |
| `/proyek/:slug`    | `project` | `ProjectDetailView`, dimuat dengan `import()` |
| `/:pathMatch(.*)*` | (tanpa)   | `redirect: '/'`                               |

### Alur perpindahan dari beranda ke detail

```
Klik kartu (RouterLink ke /proyek/shopping-cart)
  -> beforeEnter: findProject('shopping-cart')
       ditemukan       : lanjut
       tidak ditemukan : alihkan ke /#proyek
  -> chunk ProjectDetailView diunduh (sekali saja)
  -> RouterView mengganti halaman
  -> afterEach memperbarui judul dan meta
  -> scrollBehavior mengatur posisi scroll
```

Beberapa hal yang menentukan siklus hidup halaman:

- `props: true` meneruskan parameter `slug` sebagai prop komponen, jadi `ProjectDetailView` tidak perlu membaca `$route`.
- `App.vue` memberi `:key="$route.path"` pada `RouterView`. Path yang berbeda membuat komponen dibuat ulang. Perubahan hash saja tidak membuat ulang halaman.
- Saat `HomeView` ditinggalkan, `useScrollSpy` memutus observer dan `SiteNav` melepas event listener di `document`.
- `ProjectDetailView` tidak memakai `SiteNav`. Navigasinya berupa tautan "Kembali ke Proyek" di header dan footer halaman.

### Route guard

`beforeEnter` berjalan saat pengguna masuk ke rute `project` dari rute lain atau saat URL dibuka langsung. Guard ini tidak dijalankan ulang bila hanya `:slug` yang berganti di dalam rute yang sama. Di aplikasi saat ini tidak ada tautan antarhalaman detail, sehingga kondisi tersebut tidak terjadi dari antarmuka.

### Meta dinamis

`router.afterEach` memanggil `setMetaContent` untuk memperbarui `meta[name="description"]`, `meta[property="og:title"]`, dan `meta[property="og:description"]`, serta mengubah `document.title`.

| Halaman       | Judul                                       | Deskripsi                    |
| ------------- | ------------------------------------------- | ---------------------------- |
| Detail proyek | `{project.title} · Proyek PKL Wastu Kayana` | `project.summary`            |
| Lainnya       | Nilai awal dari `index.html`                | Nilai awal dari `index.html` |

Nilai awal disimpan di `defaultMeta` sebelum ada navigasi, sehingga bisa dikembalikan saat pengguna kembali ke beranda.

Batasannya: perubahan ini terjadi lewat JavaScript. Layanan pratinjau tautan yang tidak menjalankan JavaScript hanya membaca meta bawaan di `index.html`.

### Hosting

`vercel.json` mengarahkan semua URL ke `index.html`. Tanpa rewrite ini, membuka atau me-refresh `/proyek/shopping-cart` di server akan menghasilkan 404 karena file dengan path tersebut tidak ada.

## 3. Styling dan Token Desain

File: `src/styles/main.css`. Tailwind CSS v4 dipasang lewat plugin `@tailwindcss/vite` dan diimpor dengan `@import 'tailwindcss'`. Konfigurasi ditulis di CSS, tanpa `tailwind.config.js`.

### Blok `@theme`

Setiap variabel di `@theme` menjadi CSS variable sekaligus menghasilkan utility class.

| Token di CSS     | Nilai      | Contoh class                  |
| ---------------- | ---------- | ----------------------------- |
| `--color-paper`  | `#f9f9f9`  | `bg-paper`, `text-paper`      |
| `--color-ink`    | `#1c1c1c`  | `bg-ink`, `text-ink`          |
| `--color-accent` | `#0066ff`  | `bg-accent`, `text-accent`    |
| `--font-display` | Geist      | `font-display` (judul)        |
| `--font-sans`    | Inter      | `font-sans` (teks isi)        |
| `--font-mono`    | Geist Mono | `font-mono` (label dan nomor) |

Token lain mencakup warna turunan (`ink-deep`, `ink-soft`, `muted`, `line`, `plate`, `brand`), ukuran teks (`text-hero`, `text-h2`, `text-label`), radius (`rounded-btn`, `rounded-card`, `rounded-plate`, `rounded-panel`), bayangan, easing, lebar `--container-site: 1200px`, dan animasi `menu-in`. Token `--drop-shadow-nav` ditulis di blok `@theme inline` terpisah.

File yang sama juga berisi:

- `@layer base`: smooth scroll, `scroll-padding-top: 96px` agar judul section tidak tertutup navbar, gaya `:focus-visible`, dan penanganan `prefers-reduced-motion`.
- `@utility wrap`: lebar konten `min(1200px, 100% - 40px)` di tengah halaman.
- `@utility bg-grid`: pola kisi pada latar gelap.

Font dimuat dari Google Fonts di `index.html` dengan `preload`, lalu diubah menjadi stylesheet setelah selesai diunduh agar tidak menahan render. Blok `noscript` menjadi cadangan bila JavaScript mati.

### Alasan memakai utility class di template

- Gaya berada di elemen yang diatur, jadi tidak perlu berpindah file.
- Tidak perlu menamai class, dan tidak ada CSS yatim setelah elemen dihapus.
- Nilai dibatasi token `@theme`, sehingga warna dan ukuran tetap seragam.
- Tailwind hanya menghasilkan CSS untuk class yang dipakai.

Konsekuensinya, atribut `class` bisa panjang. Class yang berulang disimpan sebagai konstanta di `<script setup>` (misalnya `sideCardClasses`, `sheetBaseClasses`, `pillClasses`) atau diangkat menjadi komponen.

## 4. Optimasi Aset dan Performa

### Format dan ukuran gambar

Semua gambar raster memakai WebP. Bentuk map pada kartu proyek memakai SVG.

| Aset             | Ukuran      |
| ---------------- | ----------- |
| Screenshot besar | 1440 x 900  |
| Screenshot kecil | 720 x 450   |
| Logo kecil       | 96 x 85     |
| Logo besar       | 1597 x 1409 |

Pola nama screenshot: `{slug}-{variant}.webp` dan `{slug}-{variant}-720.webp`, dengan `variant` bernilai `desktop` atau `scroll`. Menambah proyek berarti menyiapkan keempat file tersebut.

### `srcset` dan `sizes`

`getScreenshotAttrs` menulis `srcset` dengan deskriptor `720w` dan `1440w`. Komponen pemanggil mengisi `sizes` sesuai lebar tampil, lalu browser memilih file berdasarkan lebar tersebut dan kerapatan piksel layar.

### Pencegahan Cumulative Layout Shift

Atribut `width` dan `height` memberi browser rasio gambar sebelum file selesai diunduh, sehingga ruangnya sudah disediakan. Pada screenshot, class `aspect-16/10` mempertegas rasio yang sama.

### Prioritas pemuatan

| Gambar                               | Atribut                              |
| ------------------------------------ | ------------------------------------ |
| Kartu Hero pertama                   | `fetchpriority="high"`               |
| Screenshot utama halaman detail      | `fetchpriority="high"`               |
| Kartu Hero lainnya                   | `decoding="async"`                   |
| Screenshot kartu proyek              | `loading="lazy"`, `decoding="async"` |
| Foto profil, logo perusahaan, footer | `loading="lazy"`, `decoding="async"` |

Selain itu, `ProjectDetailView` dipecah menjadi chunk terpisah sehingga tidak ikut diunduh saat pertama membuka beranda.

## 5. Komponen Reusable

Folder `src/components/ui/` berisi pola yang muncul di lebih dari satu tempat. Perbaikan gaya atau aksesibilitas cukup dilakukan sekali (prinsip DRY, _Don't Repeat Yourself_).

| Komponen        | Props                  | Peran                                                                                                  | Dipakai di                                 |
| --------------- | ---------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `CtaButton`     | `small`, `external`    | Tombol utama berbentuk pil dengan bulatan panah. `external` menjadikannya `ExternalLink`.              | Hero, Profil, SiteNav, detail proyek       |
| `ArrowLink`     | `to`, `back`           | Tautan sekunder berpanah. Menjadi `RouterLink` bila ada `to`, selain itu `<a>`. `back` membalik panah. | Hero, Profil, Penutup, detail proyek       |
| `ExternalLink`  | (tanpa)                | `target="_blank"`, `rel="noopener noreferrer"`, dan teks "(membuka tab baru)" untuk pembaca layar.     | Profil, footer, detail proyek, `CtaButton` |
| `DarkPlate`     | `as` (bawaan `div`)    | Bidang gelap dengan efek terangkat dan kilau saat hover.                                               | Kartu ID di Profil, blok Perusahaan        |
| `MetaList`      | `items`, `dark`        | Daftar label dan nilai dengan elemen `<dl>`.                                                           | Profil, Perusahaan                         |
| `SectionHeader` | `id`, `title`, `split` | Judul `<h2>` dan paragraf pengantar dari slot.                                                         | Proyek, Tech Stack, Pembelajaran           |

Atribut seperti `href`, `class`, atau `aria-label` yang tidak dideklarasikan sebagai props otomatis diteruskan Vue ke elemen akar komponen (_fallthrough attributes_).

Ikon SVG berada di `src/components/icons/`. Ikon memakai `currentColor` sehingga warnanya mengikuti teks di sekitarnya.

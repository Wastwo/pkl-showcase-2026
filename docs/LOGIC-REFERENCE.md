# Referensi Logika

Penjelasan fungsi JavaScript dan interaksi komponen di proyek ini. Gambaran sistem secara umum ada di [ARCHITECTURE.md](ARCHITECTURE.md).

## Daftar Isi

1. [`useScrollSpy`](#1-usescrollspy)
2. [Router](#2-router)
3. [`getScreenshotAttrs`](#3-getscreenshotattrs)
4. [`toTwoDigits` dan `findProject`](#4-totwodigits-dan-findproject)
5. [Interaksi komponen](#5-interaksi-komponen)

## 1. `useScrollSpy`

File: `src/composables/useScrollSpy.js`

**Tujuan:** mengetahui section mana yang sedang dibaca agar menu navbar bisa disorot.

| Bagian          | Isi                                                                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------- |
| Parameter       | `sectionIds`: array id section, contohnya `['beranda', 'profil', ...]`                               |
| Nilai kembalian | `ref` bernama `activeId` berisi id section aktif. `HomeView` menampungnya sebagai `activeSectionId`. |

Pemakaian di `HomeView.vue`:

```js
const activeSectionId = useScrollSpy(navLinks.map(link => link.id));
```

### Langkah kerja

1. `activeId` diisi `sectionIds[0]`, yaitu `beranda`, sehingga menu sudah punya sorotan sejak awal.
2. Di `onMounted`, dibuat satu `IntersectionObserver`. Harus di `onMounted` karena elemen section belum ada di DOM sebelumnya.
3. Setiap id dicari dengan `document.getElementById`, lalu elemen yang ditemukan didaftarkan lewat `observer.observe`.
4. Saat status perpotongan sebuah section berubah, callback menerima daftar `entries`. Entry pertama dengan `isIntersecting` bernilai `true` diambil, dan id elemennya disimpan ke `activeId`.
5. Karena `activeId` reaktif, `SiteNav` langsung memperbarui sorotan.

### `rootMargin: '-35% 0px -65% 0px'`

`rootMargin` memperbesar atau memperkecil area pengamatan. Urutannya sama dengan margin CSS: atas, kanan, bawah, kiri.

- Atas `-35%`: area dipotong 35% dari atas.
- Bawah `-65%`: area dipotong 65% dari bawah.
- Totalnya 100%, sehingga yang tersisa hanya garis horizontal di 35% tinggi layar.

Section yang sedang melewati garis itu dianggap aktif. Karena section tersusun berurutan, umumnya hanya satu yang menyentuh garis pada satu waktu.

### `threshold`

Kode ini tidak menulis `threshold`, jadi berlaku nilai bawaan `0`: callback dipanggil begitu section mulai menyentuh atau meninggalkan area pengamatan, berapa pun persentasenya. Nilai ini tepat karena area pengamatan hanya berupa garis. Ambang seperti `0.5` tidak akan pernah tercapai.

### Alasan tidak memakai event `scroll`

| Event `scroll`                                                     | `IntersectionObserver`                      |
| ------------------------------------------------------------------ | ------------------------------------------- |
| Callback berjalan berkali-kali selama layar digulir                | Callback hanya berjalan saat status berubah |
| Posisi tiap section harus dihitung sendiri                         | Browser yang menghitung perpotongan         |
| Pembacaan `getBoundingClientRect` bisa memaksa hitung ulang layout | Tidak perlu membaca layout dari JavaScript  |
| Biasanya perlu `throttle` atau `debounce`                          | Tidak perlu                                 |

### Pembersihan memori

```js
onBeforeUnmount(() => observer?.disconnect());
```

Hook yang dipakai adalah `onBeforeUnmount`. Saat pengguna pindah ke halaman detail, `HomeView` akan dibongkar dan observer diputus agar tidak terus memegang referensi ke elemen lama. Tanda `?.` mencegah error bila observer belum sempat dibuat.

**Catatan:** section `penutup` tidak terdaftar di `navLinks`. Saat pengguna membaca bagian itu, sorotan tetap berada di "Pembelajaran".

## 2. Router

File: `src/router/index.js`

### `beforeEnter`

```js
beforeEnter: to => (findProject(to.params.slug) ? true : { name: 'home', hash: '#proyek' }),
```

1. `to.params.slug` adalah bagian `:slug` dari URL tujuan.
2. `findProject` mencari proyek dengan slug tersebut.
3. Bila ketemu, fungsi mengembalikan `true` dan navigasi berlanjut.
4. Bila tidak, fungsi mengembalikan objek lokasi. Vue Router mengalihkan pengguna ke beranda, tepat di section proyek.

Dengan guard ini, `ProjectDetailView` tidak pernah dirender dengan `project` bernilai `undefined` saat dimasuki.

### `scrollBehavior`

Fungsi ini menentukan posisi scroll setelah navigasi. Ada tiga kondisi khusus dan satu perilaku bawaan, diperiksa berurutan.

```js
scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash && from.matched.length && from.path === to.path) return false;
    if (to.hash) return { el: to.hash, top: NAVBAR_OFFSET, behavior: 'instant' };
    return { top: 0, behavior: 'instant' };
}
```

**Cabang 1: tombol Back atau Forward.** `savedPosition` berisi posisi scroll yang tersimpan di riwayat browser. Posisi itu dikembalikan sehingga pengguna mendarat di tempat terakhirnya.

**Cabang 2: hash di halaman yang sama.** Contohnya klik menu `#profil` saat sudah di beranda. `return false` berarti router tidak ikut menggulir. Browser yang melompat ke elemen, dan gerak halusnya berasal dari `scroll-behavior: smooth` di `main.css`. Jarak dari navbar diatur `scroll-padding-top: 96px`. Syarat `from.matched.length` memastikan cabang ini tidak berlaku pada pemuatan pertama, ketika belum ada halaman asal.

**Cabang 3: hash dari halaman lain.** Contohnya "Kembali ke Proyek" dari halaman detail (`/#proyek`), atau membuka URL ber-hash secara langsung. Router menggulir ke elemen tujuan dikurangi `NAVBAR_OFFSET = 96` agar judul tidak tertutup navbar. `behavior: 'instant'` membuat halaman langsung berada di posisi tujuan tanpa animasi panjang dari atas.

**Bawaan:** tanpa posisi tersimpan dan tanpa hash, halaman mulai dari paling atas.

Angka 96 ditulis di dua tempat (`NAVBAR_OFFSET` dan `scroll-padding-top`). Bila tinggi navbar berubah, keduanya harus diubah.

### `afterEach`

Setelah navigasi selesai, judul tab dan meta description diperbarui. Untuk rute `project`, isinya diambil dari data proyek. Untuk rute lain, dikembalikan ke `defaultMeta`. Fungsi `setMetaContent` memakai `?.` sehingga tidak error bila tag meta tidak ditemukan.

## 3. `getScreenshotAttrs`

File: `src/utils/screenshot.js`

```js
export const getScreenshotAttrs = (slug, variant, sizes, loadingAttrs = {}) => { ... };
```

| Parameter      | Arti                                                                  |
| -------------- | --------------------------------------------------------------------- |
| `slug`         | Slug proyek, contoh `shopping-cart`                                   |
| `variant`      | `desktop` atau `scroll`                                               |
| `sizes`        | Perkiraan lebar tampil gambar, ditulis sebagai media query            |
| `loadingAttrs` | Opsional: atribut seperti `fetchpriority`, `loading`, atau `decoding` |

Konstanta yang dipakai: `SCREENSHOT_WIDTH = 1440` dan `SCREENSHOT_HEIGHT = 900`.

Hasil untuk `getScreenshotAttrs('shopping-cart', 'desktop', '80vw', { loading: 'lazy' })`:

```js
{
    loading: 'lazy',
    sizes: '80vw',
    srcset: '/assets/images/projects/shopping-cart-desktop-720.webp 720w, /assets/images/projects/shopping-cart-desktop.webp 1440w',
    src: '/assets/images/projects/shopping-cart-desktop.webp',
    width: 1440,
    height: 900,
}
```

Objek ini dipasang sekaligus dengan `v-bind`:

```html
<img v-bind="getScreenshotAttrs(...)" alt="..." />
```

`loadingAttrs` disebar paling awal agar aturan pemuatan sudah terpasang sebelum `src` diisi.

### Cara browser memilih file

1. Browser membaca `sizes` untuk mengetahui lebar tampil gambar.
2. Lebar itu dikalikan kerapatan piksel layar (DPR).
3. Dari `srcset`, browser memilih file yang lebarnya paling sesuai.

| Situasi                                       | Kebutuhan      | File yang lazim dipilih |
| --------------------------------------------- | -------------- | ----------------------- |
| Kartu proyek di desktop, 369px, DPR 1         | sekitar 369px  | `720w`                  |
| Halaman detail di ponsel 390px (350px), DPR 3 | sekitar 1050px | `1440w`                 |

Keputusan akhir ada di browser. Contohnya, bila file besar sudah ada di cache, browser boleh tetap memakainya. `src` menjadi cadangan untuk browser yang tidak mendukung `srcset`.

Nilai `sizes` di proyek ini:

| Komponen            | `sizes`                                                    |
| ------------------- | ---------------------------------------------------------- |
| `HeroSection`       | `(min-width: 1064px) 390px, (min-width: 768px) 37vw, 80vw` |
| `ProjectCard`       | `(min-width: 1240px) 369px, (min-width: 768px) 34vw, 42vw` |
| `ProjectDetailView` | `(min-width: 1240px) 1200px, calc(100vw - 40px)`           |

## 4. `toTwoDigits` dan `findProject`

### `toTwoDigits`

File: `src/utils/format.js`

```js
export const toTwoDigits = number => String(number).padStart(2, '0');
```

Angka diubah menjadi string, lalu ditambah `0` di depan sampai panjangnya dua karakter: `1` menjadi `01`, `3` menjadi `03`, `12` tetap `12`. Dipakai di kartu Hero, daftar tech stack, poin pembelajaran, dan penanda `01 / 03` di halaman detail.

Indeks `v-for` mulai dari 0, sehingga pemanggilnya menulis `toTwoDigits(index + 1)`.

### `findProject`

File: `src/data/projects.js`

```js
export const findProject = slug => projects.find(project => project.slug === slug);
```

`Array.prototype.find` mengembalikan objek pertama yang slug-nya cocok, atau `undefined`. Dipakai oleh:

- `beforeEnter` untuk memvalidasi URL.
- `afterEach` untuk mengisi judul dan deskripsi.
- `ProjectDetailView` di dalam `computed`.
- `SiteFooter` untuk mengambil `demoUrl` Shopping Cart.

Di `ProjectDetailView`, nomor proyek dihitung dengan `projects.indexOf(project.value) + 1`.

## 5. Interaksi Komponen

### Panggung kartu di Hero

File: `src/components/home/HeroSection.vue`

Ketiga kartu adalah `RouterLink` yang dibuat dari `v-for` atas `projects`. Posisi tiap kartu ditentukan `cardPlacementClasses[index]`.

| Indeks | Proyek           | Posisi di desktop  | Gaya                                      |
| ------ | ---------------- | ------------------ | ----------------------------------------- |
| 0      | Shopping Cart    | Tengah (`order-2`) | Paling lebar (38%), paling depan (`z-20`) |
| 1      | Admin Dashboard  | Kiri (`order-1`)   | 35%, miring -2 derajat                    |
| 2      | Portofolio Wastu | Kanan (`order-3`)  | 35%, miring 2 derajat                     |

- Efek bertumpuk berasal dari jarak negatif (`md:-space-x-4`, `lg:-space-x-6`) yang membuat kartu saling menindih.
- Saat di-hover, kartu naik ke `z-30`, terangkat, membesar sedikit, dan kemiringannya hilang.
- Di ponsel tidak ada tumpukan. Wadahnya menjadi carousel geser dengan CSS scroll snap (`snap-x snap-mandatory`), tanpa JavaScript.
- Label nama proyek selalu terlihat di ponsel. Di desktop label muncul saat hover atau fokus keyboard.
- `getCardImageAttrs` memberi `fetchpriority: 'high'` pada kartu indeks 0 dan `decoding: 'async'` pada sisanya.

`cardPlacementClasses` hanya berisi tiga entri. Bila proyek ditambah, array ini perlu disesuaikan.

### Kartu proyek utama

File: `src/components/project/ProjectCard.vue`

```js
const isWide = computed(() => Boolean(props.project.card.wide));
```

Hanya Shopping Cart yang memiliki `card.wide: true`. Saat `isWide`, kartu memenuhi dua kolom (`md:col-span-full`), rasionya berubah dari `5/4` menjadi `2.2/1`, dan posisi tiap lapisan diatur ulang pada layar `md` ke atas.

**Container query.** Satuan `cqw` berarti 1% dari lebar kontainer terdekat, bukan lebar layar. Class `@container` pada `RouterLink` menjadikannya acuan, sehingga isi kartu mengecil dan membesar secara proporsional. Pada kartu lebar, pembungkus di dalamnya ikut menjadi kontainer (`md:@container`) dengan lebar maksimal `min(820px, 75cqw)` dan rasio `100/44`. Komposisinya tetap utuh di tengah kartu yang melebar.

**Lapisan kartu dari belakang ke depan:**

1. Bidang belakang map (`bg-plate-deep`) dan bayangan.
2. Dua screenshot dari `sheets`: varian `scroll` dan `desktop`, masing-masing sedikit miring.
3. Panel depan berbentuk map. Bentuknya dari `mask` SVG `folder-panel.svg` dan tepi terang `folder-panel-edge.svg`, berisi judul, subjudul, meta, dan tombol panah.

Saat hover atau fokus, lapisan screenshot terangkat dan panah berputar 45 derajat. Gambar diberi `alt=""` karena bersifat dekoratif, sedangkan nama tautan terbaca dari teks di panel.

`revealDelay` mengatur jeda animasi AOS. `ProjectsSection` memberi 100 ms pada kartu indeks 2 agar dua kartu yang bersebelahan tidak muncul serentak.

### Navbar dan menu mobile

File: `src/components/layout/SiteNav.vue`

**State dan referensi:**

- `isMenuOpen`: `ref(false)`, status menu mobile.
- `menuButton`, `menuPanel`: template ref ke tombol dan panel.
- Prop `activeSectionId`: hasil `useScrollSpy` dari `HomeView`.

**Buka dan tutup menu:**

| Aksi                          | Hasil                                                      |
| ----------------------------- | ---------------------------------------------------------- |
| Klik tombol Menu              | `isMenuOpen` dibalik                                       |
| Klik salah satu tautan        | `closeMenu()`                                              |
| Klik di luar tombol dan panel | `onDocumentClick` menutup menu                             |
| Tekan Escape                  | `onKeydown` menutup menu dan mengembalikan fokus ke tombol |

Listener `click` dan `keydown` dipasang di `onMounted` dan dilepas di `onBeforeUnmount`.

Satu nilai `isMenuOpen` mengatur tiga hal: atribut `hidden` pada panel, `aria-expanded` pada tombol, dan pergantian ikon menu ke ikon tutup lewat `group-aria-expanded:`.

**Sorotan menu aktif:**

```js
const isActive = index => navLinks[index].id === props.activeSectionId;
const showDivider = index => index > 0 && !isActive(index) && !isActive(index - 1);
```

Tautan aktif diberi `aria-current="location"`. Gayanya memakai selector `aria-[current]:`, sehingga tampilan dan informasi untuk pembaca layar berasal dari satu atribut. `showDivider` menyembunyikan garis pemisah di sisi kiri dan kanan tautan aktif. Menu desktop dan menu mobile membaca fungsi `isActive` yang sama.

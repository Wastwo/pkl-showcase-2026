export const projects = [
    {
        slug: 'shopping-cart',
        title: 'Shopping Cart',
        card: { subtitle: 'Toko daring Essentials dengan Vue 3 dan Pinia', meta: 'Academy Project · Utama', wide: true },
        tagline: 'Toko daring Essentials dengan keranjang belanja dan kode promo',
        summary:
            'Shopping Cart adalah aplikasi toko daring bernama Essentials yang saya kerjakan sendiri pada 31 Agustus sampai 5 September 2026. Saya memilihnya sebagai pembahasan utama karena hampir semua materi PKL terpakai di sini, seperti komponen Vue 3, state Pinia, routing, dan tampilan responsif dengan Tailwind CSS.',
        demoUrl: 'https://shopping-cart-sigma-two.vercel.app',
        repoUrl: 'https://github.com/Wastwo/shopping-cart',
        repoPrivate: false,
        discussion:
            'Sebagai latihan mandiri di Academy Project, saya membangun alur belanja daring yang utuh, mulai dari melihat katalog sampai meninjau ringkasan pesanan. Pembeli bisa menyaring produk per kategori, mencari dan mengurutkan produk, menyimpan barang ke wishlist, serta mengubah jumlah, menghapus, atau mengosongkan isi keranjang. Ringkasan di CartView menghitung subtotal, ongkos kirim yang gratis mulai 300 dolar, potongan 10 persen dari kode ESSENTIALS10, dan total akhir. Tampilannya saya pecah menjadi komponen kecil seperti ProductCard dan CartItem, yang menerima data lewat props dan memberi tahu halaman induk lewat emit ketika tombolnya diklik. Isi keranjang dikelola di Pinia store dengan totalItems dan totalPrice sebagai properti computed, lalu ikut disimpan ke localStorage agar tidak hilang saat halaman di-refresh. Vue Router menangani perpindahan halaman, dan Tailwind CSS mengatur grid produk menjadi satu kolom di ponsel serta empat kolom di desktop. Dari proyek ini saya belajar memisahkan tampilan dan logika, karena komponen cukup menampilkan data sementara isi keranjang beserta totalnya diurus di satu tempat.',
    },
    {
        slug: 'admin-dashboard',
        title: 'Admin Dashboard',
        card: { subtitle: 'Panel admin dengan KPI dan route guard', meta: 'Academy Project' },
        tagline: 'Panel admin dengan KPI, daftar pengguna, dan route guard',
        summary:
            'Panel admin dengan halaman login, kartu KPI, daftar pengguna yang bisa dicari, dan halaman detail pengguna bertab. Di sini saya belajar menata layout aplikasi yang isinya padat supaya tetap nyaman dibuka di layar kecil.',
        demoUrl: 'https://admin-dashboard-seven-rosy-61.vercel.app',
        repoUrl: 'https://github.com/Wastwo/admin-dashboard',
        repoPrivate: false,
        discussion:
            'Sidebar, header, angka ringkasan, dan tabel yang tampil bersamaan membuat panel admin cukup menantang untuk ditata, terutama di layar kecil. Saya mengerjakannya di Academy Project untuk berlatih mengatur layout yang padat sekaligus membatasi akses halaman. Setelah login, pengguna disambut kartu KPI, bisa mencari di daftar pengguna, lalu membuka halaman detail yang terbagi ke beberapa tab. Status login disimpan di localStorage, lalu route guard di Vue Router memeriksanya setiap kali halaman dibuka dan mengarahkan pengunjung yang belum login ke halaman login. Kolom pencarian memakai v-model, hasilnya disaring dengan computed, dan pesan kosong muncul lewat v-else saat tidak ada pengguna yang cocok. Tampilannya saya susun dengan Vue 3, Tailwind CSS, dan komponen dari DaisyUI, termasuk UserCard yang menerima data lewat props serta sidebar yang bisa dilipat. Melipat sidebar tanpa merusak konten di sebelahnya mengajarkan saya untuk lebih teliti memakai utility class responsif Tailwind CSS.',
    },
    {
        slug: 'portofolio-wastu',
        title: 'Portofolio Wastu',
        card: { subtitle: 'Website portofolio pribadi multi-halaman', meta: 'Academy Project' },
        tagline: 'Website portofolio pribadi multi-halaman',
        summary:
            'Website portofolio pribadi dengan halaman Home, About, dan Contact. Landing page-nya berisi bagian Hero, About, Featured Spotlight, Selected Builds, dan Toolchain dengan gaya editorial.',
        demoUrl: 'https://portofolio-wastu.vercel.app',
        repoUrl: 'https://github.com/Wastwo/Portofolio-Wastu',
        repoPrivate: true,
        discussion:
            'Website ini lahir di bulan Agustus sebagai salah satu Academy Project pertama saya, sekaligus tempat memajang hasil kerja selama PKL. Pengunjung bisa berpindah antara Home, About, dan Contact, melihat kartu pratinjau proyek, serta menelusuri timeline dan commit-log bergaya editorial. Di balik layar, Vue Router mengatur ketiga halaman tersebut, sedangkan Vite dipakai untuk menjalankan dan membangun proyeknya. Landing page yang panjang saya pecah menjadi komponen Vue per bagian supaya lebih mudah dirawat. Data timeline dan commit-log saya kirim ke komponennya lewat props, sehingga isinya bisa diperbarui tanpa mengutak-atik markup. Tantangan yang paling lama saya kerjakan adalah menjaga tipografi dan jarak antarbagian tetap seragam dengan Tailwind CSS. Dari proses itu saya belajar menyusun konten pribadi menjadi halaman yang enak dibaca dari atas sampai bawah.',
    },
];

export const findProject = slug => projects.find(project => project.slug === slug);

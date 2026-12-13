export const navLinks = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'profil', label: 'Profil' },
    { id: 'perusahaan', label: 'Perusahaan' },
    { id: 'proyek', label: 'Proyek' },
    { id: 'tech-stack', label: 'Tech Stack' },
    { id: 'pembelajaran', label: 'Pembelajaran' },
];

export const externalUrls = {
    githubProfile: 'https://github.com/Wastwo',
    githubOrganization: 'https://github.com/SBX-One',
};

export const heroIntro = 'Halaman ini merangkum enam bulan PKL saya di bagian frontend, dari Juli sampai Desember 2026. Isinya proyek yang saya kerjakan dan hal yang saya pelajari selama di studio.';

export const profileBio =
    'Selama menjalani PKL di bagian frontend, fokus utama saya adalah menerjemahkan rancangan antarmuka menjadi halaman web yang responsif dan interaktif menggunakan Vue.js 3, Pinia, dan Tailwind CSS. Untuk mengasah kemampuan sebelum menangani kebutuhan proyek, saya mengerjakan tiga Academy Project mandiri mulai dari aplikasi toko daring hingga website portofolio ini.';

export const profileCard = {
    avatar: '/assets/images/profile-wastu.webp',
    name: 'I Made Widya Wastu Kayana',
    role: 'Frontend Developer Intern',
    meta: [
        { term: 'Divisi', value: 'Frontend Development' },
        { term: 'Sekolah', value: 'SMK TI Bali Global (RPL)' },
        { term: 'Periode', value: 'Juli – Desember 2026' },
    ],
};

export const companyIntro =
    'Didirikan pada 15 Desember 2024 dengan nama awal Sharkbyte sebelum berkembang menjadi SBX ONE STUDIO, studio web ini berfokus pada desain UI/UX dan pembaruan website untuk bisnis menengah ke atas. Di sinilah saya menjalani PKL sebagai frontend developer dari Juli sampai Desember 2026.';

export const companyMeta = [
    { term: 'Berdiri', value: '15 Desember 2024' },
    { term: 'Nama awal', value: 'Sharkbyte' },
    { term: 'Layanan', value: 'Desain UI/UX & pembaruan website' },
];

export const projectsIntro = {
    before: 'Ketiganya adalah ',
    highlight: 'Academy Project',
    after: ' yang saya kerjakan sendiri selama PKL, yaitu toko daring, panel admin, dan website portofolio. Klik kartu untuk melihat detail tiap proyek.',
};

export const techStackIntro = 'Lima alat ini hampir selalu saya pakai, terutama saat mengerjakan proyek latihan selama PKL.';

export const techStack = [
    { name: 'Vue 3', note: 'Komponen & Composition API' },
    { name: 'Pinia', note: 'Menyimpan state bersama' },
    { name: 'Vue Router', note: 'Routing & route guard' },
    { name: 'Tailwind CSS', note: 'Styling & tampilan responsif' },
    { name: 'Git & GitHub', note: 'Version control & kerja tim' },
];

export const learningIntro = {
    before: 'Di sekolah, pekerjaan saya selesai begitu tugas dikumpulkan. Selama PKL, saya belajar membangun fitur yang ',
    highlight: 'benar-benar',
    after: ' siap dipakai tim.',
};

export const learningPoints = [
    {
        category: 'Arsitektur',
        title: 'Memecah tampilan jadi komponen kecil',
        description: 'Halaman saya bangun dari komponen terpisah agar mudah dipakai ulang dan diperbaiki. Data penting antarhalaman disimpan terpusat di Pinia supaya tidak berantakan.',
    },
    {
        category: 'Integrasi',
        title: 'Menyiapkan tampilan setiap kondisi API',
        description: 'Selain saat data berhasil muncul, aplikasi juga saya siapkan untuk kondisi memuat (loading), data kosong, dan error jaringan.',
    },
    {
        category: 'Kolaborasi',
        title: 'Memecah target & rutin lapor progres',
        description: 'Tugas besar saya bagi menjadi target harian agar selesai tepat waktu. Jika ada kendala, saya langsung sampaikan ke tim sejak awal.',
    },
    {
        category: 'Kualitas',
        title: 'Menguji tampilan sebelum diserahkan',
        description: 'Sebelum fitur dilaporkan selesai, saya cek dulu tampilannya di layar HP maupun laptop dan pastikan tidak ada bug dasar.',
    },
];

export const motto = {
    quote: 'Siapa pun dapat menulis kode yang dipahami oleh komputer. Pemrogram yang baik menulis kode yang dapat dipahami oleh manusia.',
    author: 'Martin Fowler',
    initials: 'MF',
    source: 'REFACTORING (1999)',
};

export const conclusion = {
    statement: {
        before: 'Selama enam bulan di SBX ONE STUDIO, saya belajar bekerja dengan tenggat dan ',
        highlight: 'terbiasa menerima masukan dari code review',
        after: '. Pengalaman bekerja dalam tim seperti ini belum pernah saya dapat di kelas.',
    },
    thanks: 'Terima kasih kepada SBX ONE STUDIO yang sudah menerima dan membimbing saya, serta SMK TI Bali Global Denpasar yang memberi kesempatan PKL ini.',
};

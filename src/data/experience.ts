export interface Experience {
    id: string;
    role: string;
    company: string;
    location: string;
    period: string;
    startDate: string;
    endDate: string | "Present";
    description: string[];
    techStack: string[];
}

export const experiences: Experience[] = [
    {
        id: "exp-rsup",
        role: "Fullstack Engineer & System Architect",
        company: "RSUP Makassar",
        location: "Makassar, Indonesia",
        period: "Jan 2025 - Sekarang",
        startDate: "2025-01",
        endDate: "Present",
        description: [
            "Membangun dan merilis sistem absensi rumah sakit (v1) berbasis PHP dalam 3 minggu yang stabil melayani 900+ pengguna aktif harian selama lebih dari satu tahun.",
            "Mengembangkan sistem absensi generasi terbaru (v2) menggunakan React, Express.js, dan Kotlin dengan autentikasi JWT, geofencing, dan face recognition.",
            "Mengelola infrastruktur SIMRS ber-high availability pada cluster Proxmox 4 node yang melayani 10.000+ pasien dengan tingkat ketersediaan tinggi.",
            "Memimpin integrasi sistem kesehatan nasional dengan BPJS, E-Klaim, dan SATUSEHAT untuk standarisasi dan keamanan pertukaran data medis.",
            "Merancang dan membangun sistem monitoring jaringan dan server untuk deteksi dini gangguan dan menjaga performa layanan tetap optimal.",
        ],
        techStack: [
            "React.js",
            "Express.js",
            "Node.js",
            "Kotlin",
            "PHP",
            "JWT",
            "Proxmox VE",
            "Linux Server",
            "Face Recognition",
            "REST API",
        ],
    },
    {
        id: "exp-naracode",
        role: "Website Developer",
        company: "Naracode",
        location: "Makassar, Indonesia",
        period: "Feb 2024 - Jan 2025",
        startDate: "2024-02",
        endDate: "2025-01",
        description: [
            "Mengarsiteki dan mengembangkan 3 sistem manajemen sekolah berbasis CodeIgniter untuk digitalisasi operasional institusi pendidikan usia dini.",
            "Membangun dan meluncurkan 50+ landing page kustom berkinerja tinggi menggunakan React dan TailwindCSS untuk berbagai klien.",
            "Mengembangkan platform e-commerce menggunakan WordPress/WooCommerce dan Shopify untuk klien internasional.",
            "Mengimplementasikan validasi absensi berbasis lokasi menggunakan rumus Haversine pada aplikasi Laravel.",
            "Mengelola server Linux produksi meliputi deployment aplikasi, optimasi performa, dan penguatan keamanan sistem.",
        ],
        techStack: [
            "PHP",
            "CodeIgniter",
            "Laravel",
            "React.js",
            "Tailwind CSS",
            "WordPress",
            "WooCommerce",
            "Shopify",
            "Linux Server",
        ],
    },
    {
        id: "exp-diskominfo",
        role: "Application Developer",
        company: "Dinas Komunikasi dan Informatika Kota Makassar",
        location: "Makassar, Indonesia",
        period: "Feb 2023 - Jan 2024",
        startDate: "2023-02",
        endDate: "2024-01",
        description: [
            "Mengembangkan dan memelihara 3 aplikasi utama pemerintahan serta membangun 5+ sistem baru menggunakan Node.js (Express) dan React.",
            "Melakukan pemeliharaan dan pengembangan fitur pada 10+ aplikasi layanan publik berbasis Laravel untuk menjaga stabilitas sistem.",
            "Menganalisis kebutuhan dan merancang arsitektur aplikasi menggunakan pemodelan ERD dan DFD terstruktur.",
            "Mengelola lingkungan deployment berbasis Linux Server serta memberikan dukungan teknis infrastruktur, jaringan, dan perangkat.",
            "Merencanakan dan mengimplementasikan integrasi data antar instansi untuk layanan publik yang aman dan andal.",
        ],
        techStack: [
            "Node.js",
            "Express.js",
            "React.js",
            "Laravel",
            "MySQL",
            "Linux Server",
            "System Architecture",
            "API Integration",
        ],
    },
    {
        id: "exp-rajawali",
        role: "IT Developer",
        company: "PT Rajawali Puncak Jayawijaya",
        location: "Jayapura, Indonesia",
        period: "Okt 2020 - Okt 2021",
        startDate: "2020-10",
        endDate: "2021-10",
        description: [
            "Menganalisis proses bisnis perusahaan untuk mendigitalisasi alur kerja operasional menjadi sistem terstruktur.",
            "Mengarsiteki dan mengembangkan sistem informasi RSI Rajawali secara end-to-end menggunakan Laravel, CodeIgniter, dan MySQL.",
            "Membangun sistem monitoring yang mengoptimalkan mobilitas dan kinerja 150+ driver serta alat berat melalui integrasi data batching plant.",
            "Merancang dan mengembangkan website resmi perusahaan sebagai representasi digital korporat.",
            "Melakukan deployment dan pemeliharaan penuh sistem internal pada lingkungan produksi perusahaan.",
        ],
        techStack: [
            "PHP",
            "Laravel",
            "CodeIgniter",
            "MySQL",
            "JavaScript",
            "Linux Server",
            "System Integration",
        ],
    },
];

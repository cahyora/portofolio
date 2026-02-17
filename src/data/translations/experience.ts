import { Experience } from "../experience";

export const experienceTranslations: Record<string, { en: Partial<Experience>, id: Partial<Experience> }> = {
    "exp-rsup": {
        en: {
            period: "Jan 2025 - Present",
            description: [
                "Architected and developed hospital attendance system (v1 & v2) serving 900+ active users with modern stack (React, Express, Kotlin) and advanced security features including geofencing and face recognition.",
                "Managed high-availability SIMRS infrastructure across 4 Proxmox cluster nodes serving 10,000+ patients with enterprise reliability.",
                "Led national health data integrations with BPJS, E-Klaim, and SATUSEHAT ensuring standardized and secure interoperability.",
                "Designed and implemented monitoring systems for network and server infrastructure enabling proactive issue detection and system stability.",
            ],
        },
        id: {
            period: "Jan 2025 - Sekarang",
            description: [
                "Membangun dan merilis sistem absensi rumah sakit (v1) berbasis PHP dalam 3 minggu yang stabil melayani 900+ pengguna aktif harian selama lebih dari satu tahun.",
                "Mengembangkan sistem absensi generasi terbaru (v2) menggunakan React, Express.js, dan Kotlin dengan autentikasi JWT, geofencing, dan face recognition.",
                "Mengelola infrastruktur SIMRS ber-high availability pada cluster Proxmox 4 node yang melayani 10.000+ pasien dengan tingkat ketersediaan tinggi.",
                "Memimpin integrasi sistem kesehatan nasional dengan BPJS, E-Klaim, dan SATUSEHAT untuk standarisasi dan keamanan pertukaran data medis.",
                "Merancang dan membangun sistem monitoring jaringan dan server untuk deteksi dini gangguan dan menjaga performa layanan tetap optimal.",
            ],
        },
    },
    "exp-naracode": {
        en: {
            period: "Feb 2024 - Jan 2025",
            description: [
                "Architected and built 3 school management systems using CodeIgniter to digitalize educational operations across multiple institutions.",
                "Developed 50+ high-performance custom landing pages using React and Tailwind for diverse clients.",
                "Built e-commerce platforms using WordPress/WooCommerce and Shopify for international clients.",
                "Implemented geolocation-based attendance validation using Haversine formula in Laravel applications.",
                "Managed Linux production servers for deployment, performance tuning, and security hardening.",
            ],
        },
        id: {
            period: "Feb 2024 - Jan 2025",
            description: [
                "Mengarsiteki dan mengembangkan 3 sistem manajemen sekolah berbasis CodeIgniter untuk digitalisasi operasional institusi pendidikan usia dini.",
                "Membangun dan meluncurkan 50+ landing page kustom berkinerja tinggi menggunakan React dan TailwindCSS untuk berbagai klien.",
                "Mengembangkan platform e-commerce menggunakan WordPress/WooCommerce dan Shopify untuk klien internasional.",
                "Mengimplementasikan validasi absensi berbasis lokasi menggunakan rumus Haversine pada aplikasi Laravel.",
                "Mengelola server Linux produksi meliputi deployment aplikasi, optimasi performa, dan penguatan keamanan sistem.",
            ],
        },
    },
    "exp-diskominfo": {
        en: {
            period: "Feb 2023 - Jan 2024",
            description: [
                "Developed and maintained 3 core government applications and built 5+ new systems using Node.js (Express) and React.",
                "Maintained and enhanced 10+ public service applications built with Laravel ensuring system stability.",
                "Analyzed requirements and designed application architectures using structured ERD and DFD modeling.",
                "Managed Linux-based deployment environments and provided infrastructure, network, and device technical support.",
                "Planned and executed inter-agency data integration strategies for secure and reliable public services.",
            ],
        },
        id: {
            period: "Feb 2023 - Jan 2024",
            description: [
                "Mengembangkan dan memelihara 3 aplikasi utama pemerintahan serta membangun 5+ sistem baru menggunakan Node.js (Express) dan React.",
                "Melakukan pemeliharaan dan pengembangan fitur pada 10+ aplikasi layanan publik berbasis Laravel untuk menjaga stabilitas sistem.",
                "Menganalisis kebutuhan dan merancang arsitektur aplikasi menggunakan pemodelan ERD dan DFD terstruktur.",
                "Mengelola lingkungan deployment berbasis Linux Server serta memberikan dukungan teknis infrastruktur, jaringan, dan perangkat.",
                "Merencanakan dan mengimplementasikan integrasi data antar instansi untuk layanan publik yang aman dan andal.",
            ],
        },
    },
    "exp-rajawali": {
        en: {
            period: "Oct 2020 - Oct 2021",
            description: [
                "Analyzed business processes to digitalize operational workflows into structured systems.",
                "Architected and developed RSI Rajawali information system end-to-end using Laravel, CodeIgniter, and MySQL.",
                "Built monitoring system optimizing mobility and performance of 150+ drivers and heavy equipment through batching plant data integration.",
                "Designed and developed company website as corporate digital representation.",
                "Performed full deployment and maintenance of internal systems in production environment.",
            ],
        },
        id: {
            period: "Okt 2020 - Okt 2021",
            description: [
                "Menganalisis proses bisnis perusahaan untuk mendigitalisasi alur kerja operasional menjadi sistem terstruktur.",
                "Mengarsiteki dan mengembangkan sistem informasi RSI Rajawali secara end-to-end menggunakan Laravel, CodeIgniter, dan MySQL.",
                "Membangun sistem monitoring yang mengoptimalkan mobilitas dan kinerja 150+ driver serta alat berat melalui integrasi data batching plant.",
                "Merancang dan mengembangkan website resmi perusahaan sebagai representasi digital korporat.",
                "Melakukan deployment dan pemeliharaan penuh sistem internal pada lingkungan produksi perusahaan.",
            ],
        },
    },
};

export const getExperienceTranslation = (id: string, lang: "en" | "id"): Partial<Experience> => {
    return experienceTranslations[id]?.[lang] || {};
};

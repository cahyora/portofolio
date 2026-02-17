import { Project } from "../projects";

export const projectTranslations: Record<string, { en: Partial<Project>, id: Partial<Project> }> = {
    "sistem-absensi-rs-v2": {
        en: {
            title: "Hospital Attendance System v2",
            description: "Modern attendance system for hospital environments with JWT authentication, workplace geofencing, and face recognition. Built with modern fullstack architecture serving 900+ active medical staff daily.",
        },
        id: {
            title: "Sistem Absensi Rumah Sakit v2",
            description: "Sistem absensi modern untuk lingkungan rumah sakit dengan autentikasi JWT, geofencing lokasi kerja, dan face recognition. Dibangun dengan arsitektur fullstack modern untuk melayani 900+ tenaga medis aktif setiap hari.",
        },
    },
    "sistem-absensi-rs-v1": {
        en: {
            title: "Hospital Attendance System v1",
            description: "Web-based attendance system for hospital employee attendance management that is stable and lightweight. Developed in 3 weeks and used for over a year by 900+ daily users.",
        },
        id: {
            title: "Sistem Absensi Rumah Sakit v1",
            description: "Sistem absensi berbasis web untuk manajemen kehadiran pegawai rumah sakit yang stabil dan ringan. Dikembangkan dalam 3 minggu dan digunakan lebih dari satu tahun oleh 900+ pengguna harian.",
        },
    },
    "simrs-infrastruktur-rs": {
        en: {
            title: "SIMRS & Hospital Cluster Infrastructure",
            description: "Implementation and management of high-availability SIMRS infrastructure using 4-node Proxmox cluster serving 10,000+ patients. Includes BPJS, E-Klaim, and SATUSEHAT integration.",
        },
        id: {
            title: "SIMRS & Infrastruktur Cluster RS",
            description: "Implementasi dan pengelolaan infrastruktur SIMRS ber-high availability menggunakan cluster Proxmox 4 node yang melayani 10.000+ pasien. Termasuk integrasi BPJS, E-Klaim, dan SATUSEHAT.",
        },
    },
    "monitoring-driver-alat-berat": {
        en: {
            title: "Driver & Heavy Equipment Monitoring System",
            description: "Operational monitoring system for 150+ drivers and heavy equipment based on batching plant data integration to improve mobility, efficiency, and company operational reporting.",
        },
        id: {
            title: "Sistem Monitoring Driver & Alat Berat",
            description: "Sistem monitoring operasional untuk 150+ driver dan alat berat berbasis integrasi data batching plant guna meningkatkan mobilitas, efisiensi, dan pelaporan operasional perusahaan.",
        },
    },
    "sistem-informasi-rsi-rajawali": {
        en: {
            title: "RSI Rajawali Information System",
            description: "Hospital information system for operational management and revenue reporting built end-to-end using Laravel and CodeIgniter with MySQL database.",
        },
        id: {
            title: "Sistem Informasi RSI Rajawali",
            description: "Sistem informasi rumah sakit untuk manajemen operasional dan pelaporan pendapatan yang dibangun end-to-end menggunakan Laravel dan CodeIgniter dengan database MySQL.",
        },
    },
    "sistem-manajemen-sekolah-playgroup": {
        en: {
            title: "Playgroup School Management System",
            description: "School management platform for student, teacher, and early childhood education operations administration used by several playgroup institutions.",
        },
        id: {
            title: "Sistem Manajemen Sekolah Playgroup",
            description: "Platform manajemen sekolah untuk administrasi siswa, guru, dan operasional pendidikan usia dini yang digunakan oleh beberapa institusi playgroup.",
        },
    },
    "makaverse-news-api": {
        en: {
            title: "Makaverse News API",
            description: "Laravel-based Makaverse news portal backend API providing structured news content services for frontend and digital platform consumption.",
        },
        id: {
            title: "Makaverse News API",
            description: "Backend API portal berita Makaverse berbasis Laravel yang menyediakan layanan konten berita terstruktur untuk konsumsi frontend dan platform digital.",
        },
    },
    "website-makassar-montessori": {
        en: {
            title: "Makassar Montessori School Website",
            description: "Makassar Montessori school profile website with modern and responsive design for educational institution information and promotion needs.",
        },
        id: {
            title: "Website Makassar Montessori School",
            description: "Website profil sekolah Montessori Makassar dengan desain modern dan responsif untuk kebutuhan informasi dan promosi institusi pendidikan.",
        },
    },
    "landing-page-kustom": {
        en: {
            title: "Custom Landing Pages (50+ Clients)",
            description: "Development of over 50 high-performance custom landing pages using React and TailwindCSS for various business sectors and digital campaigns.",
        },
        id: {
            title: "Landing Page Kustom (50+ Klien)",
            description: "Pengembangan lebih dari 50 landing page kustom berkinerja tinggi menggunakan React dan TailwindCSS untuk berbagai sektor bisnis dan kampanye digital.",
        },
    },
};

export const getProjectTranslation = (slug: string, lang: "en" | "id"): Partial<Project> => {
    return projectTranslations[slug]?.[lang] || {};
};

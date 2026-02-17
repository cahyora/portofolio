export const uiTranslations = {
    en: {
        // Header
        "header.search": "Search stack...",
        "header.notifications": "Notifications",
        "header.welcome": "Hi Welcome!",
        "header.welcomeMessage": "Welcome to your new portfolio dashboard. Explore and customize your profile.",

        // Sidebar
        "sidebar.editProfile": "Edit Profile",
        "sidebar.followers": "followers",
        "sidebar.following": "following",

        // Navigation
        "nav.overview": "Overview",
        "nav.projects": "Projects",
        "nav.experience": "Experience",
        "nav.skills": "Skills",
        "nav.certificates": "Certificates",
        "nav.contact": "Contact",

        // Overview Page
        "overview.pinnedProjects": "Pinned Projects",
        "overview.customizePins": "Customize pins",
        "overview.contributions": "contributions in the last year",
        "overview.contributionSettings": "Contribution settings",

        // Projects Page
        "projects.title": "Projects",
        "projects.subtitle": "Explore my latest work and side projects",
        "projects.all": "All",
        "projects.featured": "Featured",
        "projects.public": "Public",
        "projects.count": "Projects",

        // Experience Page
        "experience.title": "Professional Experience",
        "experience.subtitle": "My career journey and key technical contributions.",
        "experience.present": "Current",

        // Common
        "common.loading": "Loading...",
        "common.error": "Error",
        "common.save": "Save",
        "common.cancel": "Cancel",

        // Skills Page
        "skills.title": "Skills & Technologies",
        "skills.subtitle": "Technologies and tools I work with",

        // Certificates Page
        "certificates.title": "Certificates & Credentials",
        "certificates.subtitle": "Manage, showcase, and verify your professional achievements.",
        "certificates.verify": "Verify",
        "certificates.issued": "Issued",
        "certificates.credentialId": "Credential ID",
        "certificates.active": "Active",
        "certificates.expiring": "Expiring",
        "certificates.expired": "Expired",

        // Contact Page
        "contact.title": "Get in Touch",
        "contact.subtitle": "Let's build something amazing together",
    },
    id: {
        // Header
        "header.search": "Cari stack...",
        "header.notifications": "Notifikasi",
        "header.welcome": "Halo, Selamat Datang!",
        "header.welcomeMessage": "Selamat datang di dashboard portofolio Anda. Jelajahi dan sesuaikan profil Anda.",

        // Sidebar
        "sidebar.editProfile": "Edit Profil",
        "sidebar.followers": "pengikut",
        "sidebar.following": "mengikuti",

        // Navigation
        "nav.overview": "Ringkasan",
        "nav.projects": "Proyek",
        "nav.experience": "Pengalaman",
        "nav.skills": "Keahlian",
        "nav.certificates": "Sertifikat",
        "nav.contact": "Kontak",

        // Overview Page
        "overview.pinnedProjects": "Proyek Unggulan",
        "overview.customizePins": "Sesuaikan pin",
        "overview.contributions": "kontribusi dalam setahun terakhir",
        "overview.contributionSettings": "Pengaturan kontribusi",

        // Projects Page
        "projects.title": "Proyek",
        "projects.subtitle": "Jelajahi karya terbaru dan proyek sampingan saya",
        "projects.all": "Semua",
        "projects.featured": "Unggulan",
        "projects.public": "Publik",
        "projects.count": "Proyek",

        // Experience Page
        "experience.title": "Pengalaman",
        "experience.subtitle": "Perjalanan profesional dan pencapaian karir saya",
        "experience.present": "Sekarang",

        // Common
        "common.loading": "Memuat...",
        "common.error": "Kesalahan",
        "common.save": "Simpan",
        "common.cancel": "Batal",

        // Skills Page
        "skills.title": "Keahlian & Teknologi",
        "skills.subtitle": "Teknologi dan alat yang saya gunakan",

        // Certificates Page
        "certificates.title": "Sertifikat & Kredensial",
        "certificates.subtitle": "Kelola, tampilkan, dan verifikasi pencapaian profesional Anda.",
        "certificates.verify": "Verifikasi",
        "certificates.issued": "Diterbitkan",
        "certificates.credentialId": "ID Kredensial",
        "certificates.active": "Aktif",
        "certificates.expiring": "Akan Berakhir",
        "certificates.expired": "Kedaluwarsa",

        // Contact Page
        "contact.title": "Hubungi Saya",
        "contact.subtitle": "Mari membangun sesuatu yang luar biasa bersama",
    },
};

export const getUITranslation = (key: string, lang: "en" | "id"): string => {
    return uiTranslations[lang][key as keyof typeof uiTranslations.en] || key;
};

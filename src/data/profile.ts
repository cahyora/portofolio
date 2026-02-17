export interface Profile {
    name: string;
    handle: string;
    avatarUrl: string;
    cvUrl: string;
    status: {
        icon: string;
        text: string;
    };
    bio: string;
    stats: {
        followers: string;
        following: string;
    };
    details: {
        company: string;
        location: string;
        website: string;
        email: string;
        whatsapp: string;
    };
    socials: {
        github: string;
        linkedin: string;
        instagram: string;
        twitter: string;
    };
}

export const profile: Profile = {
    name: "Cahyono Romadloni A",
    handle: "@cahyora",
    avatarUrl: "/profile.png",
    cvUrl: "/CV-Cahyono-Romadloni.pdf",
    status: {
        icon: "⚡",
        text: "Building cool things",
    },
    bio: "Full Stack Engineer berpengalaman membangun 10+ aplikasi instansi dan sistem monitoring operasional yang melayani sektor kesehatan serta pemerintahan. Ahli dalam mengelola infrastruktur server berbasis Docker dan Proxmox yang menangani ribuan pasien serta integrasi sistem krusial seperti BPJS dan Satu Sehat. Menguasai berbagai framework modern seperti Laravel, React, dan Node.js dengan fokus utama pada performa, skalabilitas, dan keamanan skala enterprise.",
    stats: {
        followers: "1.2k",
        following: "452",
    },
    details: {
        company: "-",
        location: "Makassar",
        website: "cahyora.app.vercel",
        email: "cahyoralifian@gmail.com",
        whatsapp: "082188245344",
    },
    socials: {
        github: "https://github.com/cahyora",
        linkedin: "https://linkedin.com/in/cahyora",
        instagram: "https://instagram.com/cahyora",
        twitter: "https://twitter.com",
    },
};

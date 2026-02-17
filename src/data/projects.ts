export interface Project {
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Sistem Absensi Rumah Sakit v2",
    slug: "sistem-absensi-rs-v2",
    description:
      "Sistem absensi modern untuk lingkungan rumah sakit dengan autentikasi JWT, geofencing lokasi kerja, dan face recognition. Dibangun dengan arsitektur fullstack modern untuk melayani 900+ tenaga medis aktif setiap hari.",
    techStack: ["React.js", "Express.js", "Node.js", "Kotlin", "JWT", "Face Recognition"],
    imageUrl: "https://source.unsplash.com/random/800x600?technology",
    featured: true,
  },
  {
    title: "Sistem Absensi Rumah Sakit v1",
    slug: "sistem-absensi-rs-v1",
    description:
      "Sistem absensi berbasis web untuk manajemen kehadiran pegawai rumah sakit yang stabil dan ringan. Dikembangkan dalam 3 minggu dan digunakan lebih dari satu tahun oleh 900+ pengguna harian.",
    techStack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    imageUrl: "https://source.unsplash.com/random/800x600?server",
    featured: true,
  },
  {
    title: "SIMRS & Infrastruktur Cluster RS",
    slug: "simrs-infrastruktur-rs",
    description:
      "Implementasi dan pengelolaan infrastruktur SIMRS ber-high availability menggunakan cluster Proxmox 4 node yang melayani 10.000+ pasien. Termasuk integrasi BPJS, E-Klaim, dan SATUSEHAT.",
    techStack: ["Proxmox VE", "Linux Server", "Networking", "Virtualization", "Integration API"],
    imageUrl: "https://source.unsplash.com/random/800x600?datacenter",
    featured: true,
  },
  {
    title: "Sistem Monitoring Driver & Alat Berat",
    slug: "monitoring-driver-alat-berat",
    description:
      "Sistem monitoring operasional untuk 150+ driver dan alat berat berbasis integrasi data batching plant guna meningkatkan mobilitas, efisiensi, dan pelaporan operasional perusahaan.",
    techStack: ["PHP", "Laravel", "MySQL", "JavaScript", "System Integration"],
    imageUrl: "https://source.unsplash.com/random/800x600?industrial",
    featured: true,
  },
  {
    title: "Sistem Informasi RSI Rajawali",
    slug: "sistem-informasi-rsi-rajawali",
    description:
      "Sistem informasi rumah sakit untuk manajemen operasional dan pelaporan pendapatan yang dibangun end-to-end menggunakan Laravel dan CodeIgniter dengan database MySQL.",
    techStack: ["Laravel", "CodeIgniter", "MySQL", "PHP"],
    imageUrl: "https://source.unsplash.com/random/800x600?hospital",
    featured: true,
  },
  {
    title: "Sistem Manajemen Sekolah Playgroup",
    slug: "sistem-manajemen-sekolah-playgroup",
    description:
      "Platform manajemen sekolah untuk administrasi siswa, guru, dan operasional pendidikan usia dini yang digunakan oleh beberapa institusi playgroup.",
    techStack: ["CodeIgniter", "PHP", "MySQL", "Bootstrap"],
    imageUrl: "https://source.unsplash.com/random/800x600?education",
  },
  {
    title: "Makaverse News API",
    slug: "makaverse-news-api",
    description:
      "Backend API portal berita Makaverse berbasis Laravel yang menyediakan layanan konten berita terstruktur untuk konsumsi frontend dan platform digital.",
    techStack: ["Laravel", "REST API", "MySQL"],
    imageUrl: "https://source.unsplash.com/random/800x600?news",
  },
  {
    title: "Website Makassar Montessori School",
    slug: "website-makassar-montessori",
    description:
      "Website profil sekolah Montessori Makassar dengan desain modern dan responsif untuk kebutuhan informasi dan promosi institusi pendidikan.",
    techStack: ["WordPress", "PHP", "CSS", "JavaScript"],
    imageUrl: "https://source.unsplash.com/random/800x600?school",
  },
  {
    title: "Landing Page Kustom (50+ Klien)",
    slug: "landing-page-kustom",
    description:
      "Pengembangan lebih dari 50 landing page kustom berkinerja tinggi menggunakan React dan TailwindCSS untuk berbagai sektor bisnis dan kampanye digital.",
    techStack: ["React.js", "Tailwind CSS", "HTML", "JavaScript"],
    imageUrl: "https://source.unsplash.com/random/800x600?website",
  },
];

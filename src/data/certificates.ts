export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    imageUrl: string;
    verifyUrl: string;
    category: string;
    credentialId?: string;
    status: "Active" | "Expiring" | "Expired";
}

export const certificates: Certificate[] = [
    {
        id: "ceh",
        title: "Certified Ethical Hacker (CEH)",
        issuer: "IDN-Networks",
        date: "2025",
        imageUrl: "/certificates/ceh.jpg",
        verifyUrl: "#",
        category: "Cybersecurity",
        status: "Active",
    },
    {
        id: "cscu",
        title: "Certified Secure Computer User (CSCU)",
        issuer: "EC-Council",
        date: "2019",
        imageUrl: "/certificates/cscu.jpg",
        verifyUrl: "#",
        category: "Cybersecurity",
        status: "Active",
    },
    {
        id: "mtcna",
        title: "MikroTik Certified Network Associate (MTCNA)",
        issuer: "MikroTik",
        date: "2025",
        imageUrl: "/certificates/mtcna.jpg",
        verifyUrl: "#",
        category: "Networking",
        status: "Active",
    },
    {
        id: "proxmox",
        title: "Proxmox Advanced Virtualization & Infrastructure Management",
        issuer: "IDN-Networks",
        date: "2025",
        imageUrl: "/certificates/proxmox.jpg",
        verifyUrl: "#",
        category: "Virtualization",
        status: "Active",
    },
];

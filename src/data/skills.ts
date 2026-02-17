import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiVuedotjs,
    SiNodedotjs, SiPhp, SiLaravel, SiCodeigniter,
    SiPython, SiKotlin,
    SiMysql, SiPostgresql,
    SiDocker, SiLinux, SiNginx, SiApache, SiProxmox,
    SiFigma, SiPostman, SiGit
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { IconType } from "react-icons";

export interface Skill {
    name: string;
    icon: IconType;
    category: "Frontend" | "Backend" | "Database" | "DevOps" | "Tools";
    isCore?: boolean;
}

export const skills: Skill[] = [
    // ===== Frontend =====
    { name: "React.js", icon: SiReact, category: "Frontend", isCore: true },
    { name: "Next.js", icon: SiNextdotjs, category: "Frontend" },
    { name: "TypeScript", icon: SiTypescript, category: "Frontend" },
    { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend", isCore: true },
    { name: "Vue.js", icon: SiVuedotjs, category: "Frontend" },
    { name: "Kotlin (Android)", icon: SiKotlin, category: "Frontend" },

    // ===== Backend =====
    { name: "Node.js / Express.js", icon: SiNodedotjs, category: "Backend", isCore: true },
    { name: "PHP", icon: SiPhp, category: "Backend", isCore: true },
    { name: "Laravel", icon: SiLaravel, category: "Backend", isCore: true },
    { name: "CodeIgniter", icon: SiCodeigniter, category: "Backend" },
    { name: "Python", icon: SiPython, category: "Backend" },

    // ===== Database =====
    { name: "MySQL", icon: SiMysql, category: "Database", isCore: true },
    { name: "PostgreSQL", icon: SiPostgresql, category: "Database" },

    // ===== DevOps / Infra =====
    { name: "Linux Server", icon: SiLinux, category: "DevOps", isCore: true },
    { name: "Docker", icon: SiDocker, category: "DevOps" },
    { name: "Proxmox VE", icon: SiProxmox, category: "DevOps", isCore: true },
    { name: "Nginx", icon: SiNginx, category: "DevOps" },
    { name: "Apache", icon: SiApache, category: "DevOps" },
    { name: "REST API & Integration", icon: SiPostman, category: "DevOps", isCore: true },

    // ===== Tools =====
    { name: "Git", icon: SiGit, category: "Tools", isCore: true },
    { name: "Postman", icon: SiPostman, category: "Tools" },
    { name: "VS Code", icon: VscVscode, category: "Tools" },
    { name: "Figma", icon: SiFigma, category: "Tools" },
];

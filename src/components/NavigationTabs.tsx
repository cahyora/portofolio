"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { FiBookOpen, FiGrid, FiAward, FiCpu, FiMail, FiBriefcase } from "react-icons/fi";
import { useLanguage } from "@/contexts/LanguageContext";
import { getUITranslation } from "@/data/translations/ui";

const tabs = [
    { nameKey: "nav.overview", href: "/", icon: FiBookOpen },
    { nameKey: "nav.projects", href: "/projects", icon: FiGrid, count: 12 },
    { nameKey: "nav.experience", href: "/experience", icon: FiBriefcase },
    { nameKey: "nav.skills", href: "/skills", icon: FiCpu },
    { nameKey: "nav.certificates", href: "/certificates", icon: FiAward },
    { nameKey: "nav.contact", href: "/contact", icon: FiMail },
];

export function NavigationTabs() {
    const pathname = usePathname();
    const { language } = useLanguage();

    return (
        <div className="sticky top-0 z-40 bg-white dark:bg-[#0d1117] border-b border-slate-200 dark:border-slate-800 pt-4">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="flex gap-1 md:gap-8 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => {
                        const isActive = pathname === tab.href || (tab.href !== "/" && pathname.startsWith(tab.href));

                        return (
                            <Link
                                key={tab.nameKey}
                                href={tab.href}
                                className={clsx(
                                    "flex items-center gap-2 pb-3 px-2 transition-all whitespace-nowrap border-b-2 text-sm",
                                    isActive
                                        ? "border-[#fd8c73] text-slate-900 dark:text-white font-semibold"
                                        : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 font-medium"
                                )}
                            >
                                <tab.icon className={clsx("text-lg", isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-500")} />
                                <span>{getUITranslation(tab.nameKey, language)}</span>
                                {tab.count && (
                                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full text-xs font-medium">
                                        {tab.count}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}

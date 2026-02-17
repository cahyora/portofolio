"use client";

import React, { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { FiFilter } from "react-icons/fi";
import clsx from "clsx";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProjectTranslation } from "@/data/translations/projects";
import { getUITranslation } from "@/data/translations/ui";

export default function ProjectsPage() {
    const [filter, setFilter] = useState("All");
    const { language } = useLanguage();

    const categories = ["All", "React", "Next.js", "TypeScript", "Node.js"];

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(p => p.techStack.some(t => t.includes(filter)));

    return (
        <section>
            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0 w-full md:w-auto">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={clsx(
                                "px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300",
                                filter === cat
                                    ? "bg-primary text-white shadow-lg shadow-emerald-500/25 transform scale-105"
                                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full">
                    <FiFilter className="text-primary" />
                    <span className="text-sm font-medium">{filteredProjects.length} {getUITranslation("projects.count", language)}</span>
                </div>
            </div>

            {/* Projects Grid (List Style) */}
            <div className="flex flex-col gap-4">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.slug}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="text-center py-20 text-slate-500">
                    No projects found matching that filter.
                </div>
            )}
        </section>
    );
}

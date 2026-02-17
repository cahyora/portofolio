
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiExternalLink, FiFolder, FiStar } from "react-icons/fi";
import { Project } from "@/data/projects";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProjectTranslation } from "@/data/translations/projects";

export const ProjectCard = ({ project }: { project: Project }) => {
    const { language } = useLanguage();
    const translation = getProjectTranslation(project.slug, language);
    const title = translation.title || project.title;
    const description = translation.description || project.description;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="group flex flex-col md:flex-row items-start md:items-center justify-between p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md hover:border-emerald-500/30 transition-all duration-300"
        >
            {/* Left Side: Title & Description */}
            <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-slate-400 dark:text-slate-500">
                        <FiFolder size={16} />
                    </span>
                    <h3 className="text-base font-bold text-primary hover:underline truncate">
                        <Link href={`/projects/${project.slug}`}>
                            {title}
                        </Link>
                    </h3>
                    <span className="px-2 py-0.5 text-[10px] rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 font-medium">
                        Public
                    </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 line-clamp-1 max-w-2xl">
                    {description}
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    {project.techStack.length > 0 && (
                        <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            <span>{project.techStack[0]}</span>
                        </div>
                    )}
                    {project.repoUrl && (
                        <div className="flex items-center gap-1 hover:text-primary cursor-pointer">
                            <FiStar size={14} />
                            <span>12</span>
                        </div>
                    )}
                    <span className="text-slate-400">Updated 2 days ago</span>
                </div>
            </div>

            {/* Right Side: Action Button */}
            <div className="hidden md:flex items-center shrink-0">
                <div className="flex items-center gap-2">
                    <span className="cursor-pointer p-2 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1">
                        <FiStar size={14} /> Star
                    </span>
                    <Link
                        href={`/projects/${project.slug}`}
                        className="p-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors text-xs font-bold shadow-sm"
                    >
                        View Project
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

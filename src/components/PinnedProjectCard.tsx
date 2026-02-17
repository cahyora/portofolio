import React from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import { FiStar, FiGrid } from "react-icons/fi";
import { motion } from "framer-motion";

export const PinnedProjectCard = ({ project }: { project: Project }) => {
    // Helper to get color based on language (simulated)
    const getLanguageColor = (tech: string) => {
        switch (tech) {
            case "TypeScript": return "bg-blue-500";
            case "JavaScript": return "bg-yellow-400";
            case "Rust": return "bg-orange-600";
            case "Go": return "bg-cyan-500";
            case "Python": return "bg-blue-600";
            case "React": return "bg-cyan-400";
            default: return "bg-slate-400";
        }
    };

    const mainTech = project.techStack[0];

    return (
        <motion.div
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between p-4 h-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60 rounded-xl hover:shadow-lg hover:border-emerald-500/30 transition-all cursor-pointer group"
        >
            <div>
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-primary font-semibold group-hover:underline">
                        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" className="fill-slate-500 group-hover:fill-emerald-500 transition-colors">
                            <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path>
                        </svg>
                        <Link href={`/projects/${project.slug}`}>
                            <span className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">{project.title}</span>
                        </Link>
                        <span className="px-2 py-0.5 text-[10px] border border-slate-200 dark:border-slate-700 text-slate-500 rounded-full font-medium">Public</span>
                    </div>
                    <span className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <FiGrid />
                    </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-500">
                <div className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${getLanguageColor(mainTech)}`}></span>
                    <span>{mainTech}</span>
                </div>
                {/* Simulated Star Count */}
                <div className="flex items-center gap-1 hover:text-emerald-500 cursor-pointer transition-colors">
                    <FiStar size={14} />
                    <span>{Math.floor(Math.random() * 500) + 10}</span>
                </div>
                {/* Simulated Fork Count */}
                <div className="flex items-center gap-1 hover:text-blue-500 cursor-pointer transition-colors">
                    <svg aria-hidden="true" height="14" viewBox="0 0 16 16" version="1.1" width="14" data-view-component="true" className="fill-current">
                        <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"></path>
                    </svg>
                    <span>{Math.floor(Math.random() * 100) + 5}</span>
                </div>
            </div>
        </motion.div>
    );
};

"use client";

import React from "react";
import { experiences } from "@/data/experience";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";
import clsx from "clsx";
import { useLanguage } from "@/contexts/LanguageContext";
import { getExperienceTranslation } from "@/data/translations/experience";
import { getUITranslation } from "@/data/translations/ui";

export default function ExperiencePage() {
    const { language } = useLanguage();

    return (
        <section className="max-w-4xl mx-auto">
            <div className="mb-12">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{getUITranslation("experience.title", language)}</h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                    {getUITranslation("experience.subtitle", language)}
                </p>
            </div>

            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 md:ml-6 space-y-12 pb-12">
                {experiences.map((exp, index) => {
                    const isCurrent = exp.endDate === "Present";
                    const translation = getExperienceTranslation(exp.id, language);
                    const period = translation.period || exp.period;
                    const description = translation.description || exp.description;

                    return (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="ml-8 md:ml-12 relative"
                        >
                            {/* Timeline Dot */}
                            <span className={clsx(
                                "absolute -left-[43px] md:-left-[59px] top-0 flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-4 border-white dark:border-[#0d1117] transition-colors duration-300",
                                isCurrent
                                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                                    : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                            )}>
                                <FiBriefcase className="w-4 h-4 md:w-5 md:h-5" />
                            </span>

                            <div className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md hover:border-emerald-500/30 transition-all duration-300">
                                {/* Connector Line (Desktop only usually helpful, but simple border-l works) */}

                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                    <div>
                                        <div className="flex items-center gap-3 flex-wrap mb-1">
                                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                                {exp.role}
                                            </h3>
                                            {isCurrent && (
                                                <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900/30">
                                                    {getUITranslation("experience.present", language)}
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-slate-600 dark:text-slate-400 font-medium text-base">
                                            {exp.company} <span className="text-slate-300 dark:text-slate-600 mx-2">•</span> {exp.location}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500 text-sm font-semibold bg-slate-50 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-800 w-fit">
                                        <FiCalendar />
                                        <span>{period}</span>
                                    </div>
                                </div>

                                <ul className="space-y-4 mb-8">
                                    {(description as string[]).map((item: string, i: number) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                                            <span className="mt-1.5 min-w-[6px] h-[6px] rounded-full bg-slate-300 dark:bg-slate-600 group-hover:bg-primary transition-colors" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2">
                                    {exp.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 rounded-md text-sm font-medium border border-slate-200 dark:border-slate-800 group-hover:border-slate-300 dark:group-hover:border-slate-600 transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}

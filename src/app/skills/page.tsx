"use client";

import React from "react";
import { skills } from "@/data/skills";
import { motion } from "framer-motion";
import clsx from "clsx";

export default function SkillsPage() {
    const categories = ["Frontend", "Backend", "Database", "DevOps", "Tools"] as const;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="max-w-7xl mx-auto">
            <div className="mb-10 text-center md:text-left">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Technical Skills</h1>
                <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-lg">
                    A comprehensive overview of my technical expertise and the technologies I work with daily.
                </p>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
                {categories.map((category) => {
                    const categorySkills = skills.filter((s) => s.category === category);

                    return (
                        <motion.div
                            key={category}
                            variants={item}
                            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                        {category}
                                    </h3>
                                    <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800 w-full"></div>
                                </div>
                                <span className="text-slate-400 text-xs font-semibold px-2 py-1 rounded-md border border-slate-100 dark:border-slate-800">
                                    {categorySkills.length}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {categorySkills.map((skill) => (
                                    <div
                                        key={skill.name}
                                        className={clsx(
                                            "group flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 hover:scale-[1.02]",
                                            skill.isCore
                                                ? "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-emerald-500/50 hover:shadow-sm"
                                                : "bg-white dark:bg-transparent border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                                        )}
                                    >
                                        <div className={clsx(
                                            "p-1.5 rounded-md flex items-center justify-center shrink-0",
                                            skill.isCore
                                                ? "bg-white dark:bg-slate-900 text-primary shadow-sm ring-1 ring-slate-100 dark:ring-slate-800"
                                                : "bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-primary transition-colors"
                                        )}>
                                            <skill.icon className="text-lg" />
                                        </div>
                                        <span className={clsx(
                                            "text-sm font-medium truncate",
                                            skill.isCore
                                                ? "text-slate-900 dark:text-white"
                                                : "text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                                        )}>
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </section>
    );
}

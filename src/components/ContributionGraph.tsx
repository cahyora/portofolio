"use client";

import React from "react";
import { motion } from "framer-motion";

export const ContributionGraph = () => {
    // Generate simulated contribution data
    const weeks = 52;
    const daysPerWeek = 7;

    // Levels of contribution: 0 (none) to 4 (high)
    // Colors matching GitHub's green theme logic
    const getLevelColor = (level: number) => {
        // Light mode colors (GitHub style)
        // Dark mode: #0d1117 (bg), #161b22 (cell 0), #0e4429, #006d32, #26a641, #39d353
        switch (level) {
            case 0: return "bg-[#ebedf0] dark:bg-[#161b22]";
            case 1: return "bg-[#9be9a8] dark:bg-[#0e4429]";
            case 2: return "bg-[#40c463] dark:bg-[#006d32]";
            case 3: return "bg-[#30a14e] dark:bg-[#26a641]";
            case 4: return "bg-[#216e39] dark:bg-[#39d353]";
            default: return "bg-[#ebedf0] dark:bg-[#161b22]";
        }
    };

    // Create a grid of data
    const contributionData = Array.from({ length: weeks }, () =>
        Array.from({ length: daysPerWeek }, () => {
            // Randomly assign levels, weighted towards 0 and 1-2
            const rand = Math.random();
            if (rand > 0.9) return 4;
            if (rand > 0.75) return 3;
            if (rand > 0.5) return 2;
            if (rand > 0.3) return 1;
            return 0;
        })
    );

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-white dark:bg-slate-900/50 shadow-sm"
        >
            {/* Months Header - Simplified approximation */}
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-2 px-8">
                {months.map(m => <span key={m}>{m}</span>)}
            </div>

            <div className="flex gap-[3px]">
                {/* Day Labels */}
                <div className="flex flex-col justify-between text-[9px] text-slate-500 dark:text-slate-400 h-[88px] pb-1.5 pr-1">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                </div>

                {/* The Grid */}
                <div className="flex gap-[3px] overflow-hidden flex-1">
                    {contributionData.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-[3px]">
                            {week.map((level, dayIndex) => (
                                <motion.div
                                    key={`${weekIndex}-${dayIndex}`}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: weekIndex * 0.01 + dayIndex * 0.005 }}
                                    className={`w-[10px] h-[10px] rounded-[2px] ${getLevelColor(level)}`}
                                    title={`${level === 0 ? "No" : level * 3} contributions`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between mt-6 text-xs text-slate-500 dark:text-slate-400">
                <a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">Learn how we count contributions</a>
                <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <div className={`w-[10px] h-[10px] rounded-[2px] ${getLevelColor(0)}`}></div>
                    <div className={`w-[10px] h-[10px] rounded-[2px] ${getLevelColor(1)}`}></div>
                    <div className={`w-[10px] h-[10px] rounded-[2px] ${getLevelColor(2)}`}></div>
                    <div className={`w-[10px] h-[10px] rounded-[2px] ${getLevelColor(3)}`}></div>
                    <div className={`w-[10px] h-[10px] rounded-[2px] ${getLevelColor(4)}`}></div>
                    <span>More</span>
                </div>
            </div>
        </motion.div>
    );
};

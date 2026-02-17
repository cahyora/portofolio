"use client";

import React, { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { FiSearch, FiBell, FiPlus, FiMenu, FiX, FiTerminal, FiCpu } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { getUITranslation } from "@/data/translations/ui";

export const Header = () => {
    const [showNotification, setShowNotification] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const { language, setLanguage } = useLanguage();

    return (
        <header className="flex items-center justify-between whitespace-nowrap bg-white dark:bg-slate-900/80 backdrop-blur-md text-slate-900 dark:text-white px-4 py-4 lg:px-8 sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4 lg:gap-6">
                <button className="lg:hidden p-1 text-slate-500 dark:text-white hover:text-slate-700 dark:hover:text-gray-300">
                    <FiMenu size={24} />
                </button>

                <Link href="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/20">
                        <FiTerminal size={24} />
                    </div>
                    <span className="text-lg font-bold tracking-tight">CAHYO-RA</span>
                </Link>
            </div>

            <div className="flex items-center gap-3 lg:gap-4">
                <div className="hidden md:flex relative">
                    <div className="flex w-full items-center rounded-md border border-slate-300 dark:border-gray-600 bg-slate-100 dark:bg-[#24292f] px-3 py-1.5 focus-within:border-primary dark:focus-within:border-white focus-within:ring-1 focus-within:ring-primary dark:focus-within:ring-white transition-all w-[280px]">
                        <FiSearch className="text-slate-400 dark:text-gray-400 mr-2" />
                        <input
                            className="bg-transparent border-none focus:outline-none text-sm w-full text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400"
                            placeholder={getUITranslation("header.search", language)}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="hidden lg:block text-xs border border-slate-300 dark:border-gray-600 rounded px-1.5 text-slate-500 dark:text-gray-400">/</span>
                    </div>
                </div>

                <div className="h-6 w-px bg-gray-700 hidden md:block"></div>

                <div className="flex items-center gap-2">
                    {/* Language Toggle */}
                    <button
                        onClick={() => setLanguage(language === "en" ? "id" : "en")}
                        className="flex items-center justify-center w-8 h-8 rounded-md text-lg hover:bg-slate-100 dark:hover:bg-gray-700 transition-colors"
                        title={language === "en" ? "Switch to Indonesian" : "Ganti ke Bahasa Inggris"}
                    >
                        {language === "en" ? "🇬🇧" : "🇮🇩"}
                    </button>

                    <ThemeToggle />

                    <div className="relative">
                        <button
                            onClick={() => setShowNotification(!showNotification)}
                            className="flex items-center justify-center w-8 h-8 rounded-md text-slate-500 dark:text-white hover:bg-slate-100 dark:hover:bg-gray-700 transition-colors relative"
                        >
                            <FiBell size={18} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-[#24292f]"></span>
                        </button>

                        <AnimatePresence>
                            {showNotification && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden"
                                >
                                    <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                        <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                                        <button onClick={() => setShowNotification(false)} className="text-slate-400 hover:text-slate-600">
                                            <FiX />
                                        </button>
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0 border border-slate-300">
                                                <Image
                                                    src={profile.avatarUrl}
                                                    alt={profile.name}
                                                    width={40}
                                                    height={40}
                                                />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">Hi Welcome!</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                                    Welcome to your new portfolio dashboard. Explore and customize your profile.
                                                </p>
                                                <span className="text-[10px] text-slate-400 mt-2 block">Just now</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <button className="hidden sm:flex items-center gap-1 text-slate-500 dark:text-white hover:text-slate-700 dark:hover:text-gray-300">
                        <FiPlus size={20} />
                        <span className="sr-only">New</span>
                    </button>

                    <div className="w-8 h-8 rounded-full bg-slate-200 ml-2 overflow-hidden border border-gray-600 relative">
                        <Image
                            src={profile.avatarUrl}
                            alt={profile.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

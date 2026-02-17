"use client";

import React from "react";
import Image from "next/image";
import { FiMapPin, FiLink, FiUsers, FiMail, FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/data/profile";

export const Sidebar = () => {
    return (
        <aside className="w-full flex flex-col gap-4">
            {/* ... portrait image ... */}
            <div className="relative group mb-2">
                <div className="aspect-square w-full rounded-lg bg-gray-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 overflow-hidden relative shadow-sm">
                    <Image
                        src={profile.avatarUrl}
                        alt={profile.name}
                        fill
                        className="object-cover"
                        priority
                        unoptimized
                    />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-sm">{profile.status.icon}</span>
                        <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{profile.status.text}</span>
                    </div>
                </div>
            </div>

            <div className="mb-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{profile.name}</h1>
                <p className="text-xl text-slate-500 dark:text-slate-400 font-light">{profile.handle}</p>
            </div>

            <a
                href={profile.cvUrl}
                download
                className="w-full py-2 px-4 mb-2 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 border border-emerald-600 dark:border-emerald-500 rounded-md text-sm font-bold text-white transition-all shadow-sm shadow-emerald-500/20 active:scale-95 flex items-center justify-center"
            >
                Download CV
            </a>

            <div className="mb-4">
                <p className="text-sm leading-normal text-slate-800 dark:text-slate-300 mb-4 text-justify">
                    {profile.bio}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-1">
                    <FiUsers className="text-base" />
                    <span className="font-bold text-slate-900 dark:text-white">{profile.stats.followers}</span> followers
                    <span className="mx-1">·</span>
                    <span className="font-bold text-slate-900 dark:text-white">{profile.stats.following}</span> following
                </div>
            </div>

            <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                    <FiUsers className="text-slate-400 text-lg" />
                    <span>{profile.details.company}</span>
                </div>
                <div className="flex items-center gap-2">
                    <FiMapPin className="text-slate-400 text-lg" />
                    <span>{profile.details.location}</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                    <FiLink className="text-slate-400 text-lg shrink-0" />
                    <a href={`https://${profile.details.website}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">{profile.details.website}</a>
                </div>
                <div className="flex items-center gap-2 truncate">
                    <FiMail className="text-slate-400 text-lg shrink-0" />
                    <a href={`mailto:${profile.details.email}`} className="hover:text-primary truncate">{profile.details.email}</a>
                </div>
                <div className="flex items-center gap-2 truncate">
                    <FaWhatsapp className="text-emerald-500 text-lg shrink-0" />
                    <a
                        href={`https://wa.me/62${profile.details.whatsapp.substring(1)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-emerald-500 truncate"
                    >
                        {profile.details.whatsapp}
                    </a>
                </div>
            </div>
        </aside>
    );
};

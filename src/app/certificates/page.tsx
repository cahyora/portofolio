"use client";

import React, { useState } from "react";
import { certificates } from "@/data/certificates";
import Image from "next/image";
import { FiDownload, FiExternalLink, FiCheckCircle, FiClock, FiAlertCircle, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function CertificatesPage() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400";
            case 'Expiring': return "text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400";
            case 'Expired': return "text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400";
            default: return "text-slate-600 bg-slate-50";
        }
    };

    return (
        <section className="w-full">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Certificates & Credentials</h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Manage, showcase, and verify your professional achievements.
                </p>
            </div>



            {/* Grid Layout - Compact */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {certificates.map((cert, index) => (
                    <motion.div
                        key={cert.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group hover:border-emerald-500/30"
                    >
                        {/* Card Header (Image) - Compact */}
                        <div
                            className="relative h-32 bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800 cursor-pointer"
                            onClick={() => setSelectedImage(cert.imageUrl)}
                        >
                            <Image
                                src={cert.imageUrl}
                                alt={cert.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs font-semibold bg-black/50 px-3 py-1.5 rounded-full">
                                    Click to view
                                </span>
                            </div>
                            <div className="absolute top-2 right-2">
                                <span className={clsx(
                                    "px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider shadow-sm",
                                    getStatusColor(cert.status || 'Active')
                                )}>
                                    {cert.status || 'Active'}
                                </span>
                            </div>
                        </div>

                        {/* Card Body - Compact */}
                        <div className="p-4 flex-1 flex flex-col">
                            <div className="mb-3">
                                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight line-clamp-2 mb-1.5 group-hover:text-emerald-500 transition-colors" title={cert.title}>
                                    {cert.title}
                                </h3>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[9px] font-bold text-slate-500 dark:text-slate-400">
                                        {cert.issuer.charAt(0)}
                                    </div>
                                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                        {cert.issuer}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                <span className="text-[10px] text-slate-400 font-medium">
                                    {cert.date}
                                </span>
                                <a
                                    href={cert.verifyUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                                >
                                    Verify <FiExternalLink size={10} />
                                </a>
                            </div>
                        </div>


                    </motion.div>
                ))}
            </div>

            {/* Image Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm overflow-y-auto p-4 md:p-10 cursor-zoom-out"
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={() => setSelectedImage(null)}
                            className="fixed top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[60]"
                        >
                            <FiX size={24} />
                        </motion.button>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full my-auto cursor-default"
                        >
                            <div className="bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={selectedImage}
                                    alt="Certificate"
                                    width={1200}
                                    height={1600}
                                    className="w-full h-auto object-contain"
                                    priority
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

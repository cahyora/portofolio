"use client";

import React from "react";
import { FiMail, FiMapPin, FiTwitter, FiGithub, FiLinkedin, FiSend, FiInstagram } from "react-icons/fi";
import { profile } from "@/data/profile";

export default function ContactPage() {
    const [formData, setFormData] = React.useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const phoneNumber = "6282188245344"; // Correct format for international WhatsApp
        const text = `Halo Cahyora!%0A%0A*Nama:* ${formData.name}%0A*Email:* ${formData.email}%0A*Pesan:* ${formData.message}`;
        window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <section>
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Get in Touch</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                    Have a project in mind or want to collaborate? Feel free to reach out.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                    <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
                        <h3 className="font-bold text-lg mb-4">Contact Information</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-primary rounded-lg">
                                    <FiMail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Email</h3>
                                    <a href={`mailto:${profile.details.email}`} className="hover:text-primary transition-colors">{profile.details.email}</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-primary rounded-lg">
                                    <FiMapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Location</h3>
                                    <p>{profile.details.location}</p>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Socials</h3>
                                <div className="flex gap-4">
                                    <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-emerald-50 hover:text-primary transition-colors">
                                        <FiGithub size={20} />
                                    </a>
                                    <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-emerald-50 hover:text-primary transition-colors">
                                        <FiLinkedin size={20} />
                                    </a>
                                    <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-emerald-50 hover:text-primary transition-colors">
                                        <FiInstagram size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send Me a Message</h2>

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="Your Name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="your@email.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="Write your message here..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-2.5 bg-primary text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                        >
                            <FiSend /> Send via WhatsApp
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

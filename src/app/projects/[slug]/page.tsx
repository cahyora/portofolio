import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { FiGithub, FiExternalLink, FiArrowLeft } from "react-icons/fi";

interface Props {
    params: Promise<{ slug: string }>;
}

// Generate static params for all projects at build time
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectDetailsPage({ params }: Props) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="max-w-4xl">
            <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-6"
            >
                <FiArrowLeft /> Back to Projects
            </Link>

            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 mb-8 bg-slate-100 dark:bg-slate-800">
                {/* In a real app, use the actual project image. Using a placeholder for now if local image missing */}
                {project.imageUrl && (
                    <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                )}
                {!project.imageUrl && (
                    <div className="flex items-center justify-center h-full text-slate-400">
                        No Image Available
                    </div>
                )}
            </div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h1>
                    <div className="flex flex-wrap gap-2 text-sm">
                        <span className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded font-medium">
                            {project.techStack[0]}
                        </span>
                        <span className="px-2 py-1 text-slate-500">
                            •
                        </span>
                        <span className="px-2 py-1 text-slate-500">
                            Built in 2024
                        </span>
                    </div>
                </div>

                <div className="flex gap-3">
                    {project.repoUrl && (
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            <FiGithub /> Source
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
                        >
                            <FiExternalLink /> Live Demo
                        </a>
                    )}
                </div>
            </div>

            <div className="prose dark:prose-invert max-w-none">
                <h3 className="text-xl font-bold mb-4">About the Project</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-8">
                    {project.description}
                </p>

                <h3 className="text-xl font-bold mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map(tech => (
                        <span
                            key={tech}
                            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

"use client";

import React from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { PinnedProjectCard } from "@/components/PinnedProjectCard";
import { ContributionGraph } from "@/components/ContributionGraph";

export default function Home() {
  // Use first 6 projects as "Pinned" or filter by featured if preferred
  const pinnedProjects = projects.filter(p => p.featured).slice(0, 6);

  // If not enough featured, fill with others
  if (pinnedProjects.length < 4) {
    const remaining = projects.filter(p => !p.featured).slice(0, 4 - pinnedProjects.length);
    pinnedProjects.push(...remaining);
  }

  return (
    <div className="space-y-8 max-w-[1200px] mx-auto">
      {/* Pinned Projects Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-normal text-slate-900 dark:text-white">
            Pinned Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pinnedProjects.map(project => (
            <PinnedProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Contribution Graph Section */}
      <section>
        <div className="flex items-center justify-between mb-2 mt-8">
          <h2 className="text-base font-normal text-slate-900 dark:text-white">
            1,432 contributions in the last year
          </h2>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
            <span className="text-slate-900 dark:text-white px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-600">Contribution settings</span>
          </div>
        </div>
        <ContributionGraph />
      </section>


    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Eye, Star } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/types/portfolio";
import { resolveMediaUrl } from "@/lib/api";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { useToast } from "@/components/ToastProvider";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const handleMissingLink = (kind: "GitHub Repository" | "Live Demo") => {
    showToast({
      type: "info",
      title: `${kind} Belum Tersedia`,
      message: `Tautan ${kind} untuk proyek ini belum dipublikasikan dan dapat ditambahkan melalui Admin Dashboard.`,
    });
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#3B82F6]">
              Portofolio Karya
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#64748B] dark:text-slate-400">
            Proyek pengembangan aplikasi web, mobile, sistem database, dan data
            mining yang pernah saya kerjakan.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#0F172A] text-white dark:bg-[#3B82F6]"
                    : "border border-slate-200 bg-[#F8FAFC] text-[#64748B] hover:border-[#3B82F6] hover:text-[#0F172A] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/40 hover:shadow-xl dark:border-slate-800 dark:bg-[#0B1120]"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-[#0F172A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveMediaUrl(
                    project.image_url || project.image,
                    "/images/projects/go-samkel.svg"
                  )}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {project.category}
                  </span>
                </div>
                {project.featured && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#3B82F6] px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-[#0F172A] transition group-hover:text-[#3B82F6] dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#64748B] dark:text-slate-400">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1E293B] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#3B82F6] dark:bg-[#3B82F6] dark:hover:bg-blue-500"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Details</span>
                  </button>

                  {project.github_url ? (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka GitHub Repository"
                      aria-label={`GitHub Repository ${project.title}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMissingLink("GitHub Repository")}
                      title="GitHub Repository belum ditautkan"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-white/60 px-3 py-2 text-xs font-medium text-[#64748B] transition hover:border-slate-400 dark:border-slate-700 dark:bg-[#1E293B]/60 dark:text-slate-400"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </button>
                  )}

                  {project.demo_url ? (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka Live Demo"
                      aria-label={`Live Demo ${project.title}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMissingLink("Live Demo")}
                      title="Live Demo belum ditautkan"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-white/60 px-3 py-2 text-xs font-medium text-[#64748B] transition hover:border-slate-400 dark:border-slate-700 dark:bg-[#1E293B]/60 dark:text-slate-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Demo</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  Star,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/types/portfolio";
import { resolveMediaUrl } from "@/lib/api";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0F172A]"
          >
            {/* Header image */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveMediaUrl(
                  project.image_url || project.image,
                  "/images/projects/go-samkel.svg"
                )}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A]/80 text-white backdrop-blur-sm transition hover:bg-[#3B82F6]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <Layers className="h-3.5 w-3.5 text-[#3B82F6]" />
                  {project.category}
                </span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3B82F6] px-3 py-1 text-xs font-semibold text-white">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="text-2xl font-bold text-[#0F172A] dark:text-white"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base dark:text-slate-300">
                {project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-slate-200">
                    Fitur Utama
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-[#1E293B] dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-slate-200">
                  Teknologi yang Digunakan
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#1E293B] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex flex-wrap gap-2.5">
                  {project.github_url ? (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1E293B] dark:bg-slate-800 dark:hover:bg-slate-700"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs font-medium text-[#64748B] dark:border-slate-700 dark:text-slate-400">
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub Belum Ditautkan</span>
                    </span>
                  )}

                  {project.demo_url ? (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs font-medium text-[#64748B] dark:border-slate-700 dark:text-slate-400">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo Belum Ditautkan</span>
                    </span>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="text-xs font-semibold text-[#3B82F6] hover:underline"
                >
                  Buka Halaman Detail →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

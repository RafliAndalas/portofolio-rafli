"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Star,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/types/portfolio";
import { publicApi, resolveMediaUrl } from "@/lib/api";
import { DEFAULT_PROFILE, DEFAULT_PROJECTS } from "@/lib/defaultData";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useToast } from "@/components/ToastProvider";

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const { showToast } = useToast();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    async function loadProject() {
      setLoading(true);
      try {
        const res = await publicApi.get(`/projects/${slug}`);
        if (active && res.data?.data) {
          setProject(res.data.data);
          setLoading(false);
          return;
        }
      } catch {
        // Fallback to default dataset if backend is offline
      }

      if (active) {
        const fallback =
          DEFAULT_PROJECTS.find((item) => item.slug === slug) || null;
        setProject(fallback);
        setLoading(false);
      }
    }

    loadProject();
    return () => {
      active = false;
    };
  }, [slug]);

  const handleMissingLink = (kind: string) => {
    showToast({
      type: "info",
      title: `${kind} Belum Tersedia`,
      message: `Tautan ${kind} belum ditambahkan melalui Admin Dashboard.`,
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] transition hover:text-[#3B82F6] dark:text-slate-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Proyek</span>
        </Link>

        {loading ? (
          <div className="mt-12 flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
          </div>
        ) : !project ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0F172A]">
            <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white">
              Proyek Tidak Ditemukan
            </h1>
            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
              Proyek dengan slug tersebut tidak tersedia atau telah dihapus.
            </p>
            <Link
              href="/#projects"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Lihat Semua Proyek
            </Link>
          </div>
        ) : (
          <article className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
            <div className="relative aspect-video w-full bg-[#0F172A]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveMediaUrl(
                  project.image_url || project.image,
                  "/images/projects/go-samkel.svg"
                )}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6]/10 px-3 py-1 text-xs font-semibold text-[#3B82F6]">
                  <Layers className="h-3.5 w-3.5" />
                  {project.category}
                </span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0F172A] px-3 py-1 text-xs font-semibold text-white dark:bg-[#3B82F6]">
                    <Star className="h-3 w-3 fill-current" />
                    Featured Project
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
                {project.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#64748B] dark:text-slate-300">
                {project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                    Fitur Utama
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-[#1E293B] dark:border-slate-800 dark:bg-[#1E293B]/60 dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                  Teknologi yang Digunakan
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#1E293B] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                {project.github_url ? (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E293B] dark:bg-slate-800"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleMissingLink("GitHub Repository")}
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-5 py-3 text-sm font-medium text-[#64748B] dark:border-slate-700 dark:text-slate-400"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub Repository (Belum Tersedia)</span>
                  </button>
                )}

                {project.demo_url ? (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleMissingLink("Live Demo")}
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-5 py-3 text-sm font-medium text-[#64748B] dark:border-slate-700 dark:text-slate-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo (Belum Tersedia)</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        )}
      </main>
      <Footer profile={DEFAULT_PROFILE} />
    </div>
  );
}

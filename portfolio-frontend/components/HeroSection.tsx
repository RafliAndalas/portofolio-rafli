"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import type { Profile } from "@/types/portfolio";
import { resolveMediaUrl, triggerCvDownload } from "@/lib/api";
import { LINKEDIN_URL } from "@/lib/defaultData";
import { useToast } from "@/components/ToastProvider";

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const { showToast } = useToast();
  const [downloading, setDownloading] = useState(false);

  const profileImage = resolveMediaUrl(
    profile.profile_image_url || profile.profile_image,
    "/images/profile-placeholder.svg"
  );
  const linkedinHref = profile.linkedin_url || LINKEDIN_URL;

  const handleDownloadCv = async () => {
    setDownloading(true);
    const result = await triggerCvDownload();
    setDownloading(false);

    if (result.ok) {
      showToast({
        type: "success",
        title: "CV Diunduh",
        message: "File CV PDF berhasil diunduh.",
      });
    } else {
      showToast({
        type: "info",
        title: "CV Belum Tersedia",
        message:
          result.message ||
          "File CV PDF belum diunggah. Silakan hubungi saya langsung.",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      {/* Subtle architectural grid & ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-40 dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] dark:opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#3B82F6]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E293B] shadow-xs dark:border-[#3B82F6]/30 dark:bg-[#0F172A] dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>S1 Sistem Informasi • UIN Imam Bonjol Padang</span>
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1] dark:text-white">
            {profile.name.toUpperCase()}
          </h1>

          <h2 className="mt-3 text-lg font-semibold text-[#1E293B] sm:text-xl dark:text-slate-300">
            {profile.headline}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#64748B] dark:text-slate-400">
            Saya adalah mahasiswa Sistem Informasi semester 7 di UIN Imam Bonjol
            Padang yang memiliki ketertarikan dalam pengembangan aplikasi web,
            mobile development, database management, data mining, dan teknologi
            informasi. Saya senang membangun solusi digital yang fungsional,
            efisien, dan memberikan manfaat nyata.
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#3B82F6] dark:bg-[#3B82F6] dark:hover:bg-blue-500"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleDownloadCv}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-xs transition hover:-translate-y-0.5 hover:border-[#3B82F6] hover:text-[#3B82F6] disabled:opacity-60 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:hover:border-[#3B82F6]"
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>Download My CV</span>
            </button>
          </div>

          {/* Contact & LinkedIn Quick Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800">
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Rafli Andalas Putra"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition hover:-translate-y-0.5 hover:border-[#0A66C2] hover:text-[#0A66C2] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              <LinkedinIcon className="h-4 w-4 text-[#0A66C2] dark:text-[#60A5FA]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#64748B] transition hover:border-[#3B82F6] hover:text-[#0F172A] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-300 dark:hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#3B82F6]" />
              <span>{profile.email}</span>
            </a>

            <a
              href={`https://wa.me/62${profile.phone.replace(/^0/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#64748B] transition hover:border-[#3B82F6] hover:text-[#0F172A] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-300 dark:hover:text-white"
            >
              <Phone className="h-4 w-4 text-emerald-500" />
              <span>{profile.phone}</span>
            </a>

            <span className="inline-flex items-center gap-1.5 px-1 text-xs text-[#64748B] dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span>{profile.location}</span>
            </span>
          </div>
        </motion.div>

        {/* Right Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-[#0F172A]">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#0F172A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profileImage}
                  alt={`Foto profil ${profile.name}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F8FAFC] px-4 py-3 dark:bg-[#1E293B]">
                <div>
                  <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                    Focus Areas
                  </p>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    Web • Mobile • Data Mining
                  </p>
                </div>
                <span className="rounded-lg bg-[#3B82F6]/10 px-2.5 py-1 text-xs font-semibold text-[#3B82F6]">
                  Semester 7
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

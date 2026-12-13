"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Layers,
  Mail,
  Phone,
  Smartphone,
} from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import type { Profile } from "@/types/portfolio";
import { LINKEDIN_URL } from "@/lib/defaultData";

interface AboutSectionProps {
  profile: Profile;
}

const INTERESTS = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Membangun aplikasi web modern berbasis REST API menggunakan Laravel dan Next.js.",
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    desc: "Merancang aplikasi mobile lintas platform dengan Flutter untuk kebutuhan operasional.",
  },
  {
    icon: Database,
    title: "Database Management",
    desc: "Perancangan skema relasional, optimasi query, dan manajemen basis data MySQL & SQLite.",
  },
  {
    icon: BrainCircuit,
    title: "Data Mining & Machine Learning",
    desc: "Penerapan algoritma KNN dan Artificial Neural Network untuk klasifikasi dan prediksi.",
  },
  {
    icon: Layers,
    title: "Information Systems Analysis",
    desc: "Analisis kebutuhan bisnis, alur proses sistem, serta perancangan arsitektur perangkat lunak.",
  },
];

export function AboutSection({ profile }: AboutSectionProps) {
  const linkedinHref = profile.linkedin_url || LINKEDIN_URL;

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#3B82F6]">
            Tentang Saya
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
            About Me
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Bio & Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#1E293B]/60">
              <p className="text-base leading-relaxed text-[#1E293B] dark:text-slate-300">
                {profile.bio}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#3B82F6]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                      Pendidikan Saat Ini
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-[#0F172A] dark:text-white">
                      Universitas Islam Negeri Imam Bonjol Padang
                    </h3>
                    <p className="text-sm text-[#64748B] dark:text-slate-300">
                      Program Studi Sistem Informasi • Semester 7
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Contact & LinkedIn Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0B1120]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                Profil Profesional & Kontak
              </h3>
              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 px-4 py-2.5 text-sm text-[#1E293B] transition hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-800 dark:text-slate-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <a
                  href={`https://wa.me/62${profile.phone.replace(/^0/, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 px-4 py-2.5 text-sm text-[#1E293B] transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>WhatsApp: {profile.phone}</span>
                </a>
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#0A66C2]/25 bg-[#0A66C2]/5 px-4 py-2.5 text-sm font-semibold text-[#0A66C2] transition hover:bg-[#0A66C2] hover:text-white dark:border-[#3B82F6]/30 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA] dark:hover:bg-[#3B82F6] dark:hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <LinkedinIcon className="h-4 w-4 shrink-0" />
                    <span>LinkedIn: Rafli Andalas Putra</span>
                  </span>
                  <span className="text-xs opacity-80">↗</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Interests Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {INTERESTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition hover:border-[#3B82F6]/40 hover:shadow-md dark:border-slate-800 dark:bg-[#1E293B]/50 ${
                    idx === INTERESTS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-white dark:bg-[#3B82F6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B] dark:text-slate-400">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

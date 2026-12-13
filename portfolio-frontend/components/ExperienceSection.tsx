"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";
import type { Experience } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 dark:border-slate-800/80 dark:bg-[#0B1120]"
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
            Rekam Jejak
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
            Experience &amp; Education
          </h2>
          <p className="mt-3 text-sm text-[#64748B] dark:text-slate-400">
            Perjalanan akademik dan pengalaman kerja praktik di bidang sistem
            informasi dan pengembangan perangkat lunak.
          </p>
        </motion.div>

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-slate-200 md:before:left-6 dark:before:bg-slate-800">
          {experiences.map((item, idx) => {
            const isEducation =
              item.type === "education" ||
              item.title.toLowerCase().includes("s1") ||
              item.organization.toLowerCase().includes("universitas");
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative pl-14 md:pl-16"
              >
                <div
                  className={`absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-xl border shadow-xs md:h-12 md:w-12 ${
                    isEducation
                      ? "border-slate-200 bg-white text-[#0F172A] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#60A5FA]"
                      : "border-[#3B82F6]/30 bg-[#3B82F6] text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#3B82F6]/40 dark:border-slate-800 dark:bg-[#0F172A]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                        isEducation
                          ? "bg-slate-100 text-[#1E293B] dark:bg-slate-800 dark:text-slate-200"
                          : "bg-[#3B82F6]/10 text-[#3B82F6]"
                      }`}
                    >
                      {isEducation ? "Pendidikan" : "Pengalaman"}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                      <span>
                        {item.start_date}
                        {item.end_date
                          ? item.end_date !== item.start_date
                            ? ` – ${item.end_date}`
                            : ""
                          : item.is_current
                            ? " – Sekarang"
                            : ""}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[#3B82F6]">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

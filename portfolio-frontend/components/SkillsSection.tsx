"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Database,
  Layers,
  Wrench,
} from "lucide-react";
import type { Skill } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_ORDER = [
  "Programming",
  "Framework & Development",
  "Database",
  "Tools",
  "Data & Analytics",
];

function getCategoryIcon(category: string) {
  const normalized = category.toLowerCase();
  if (normalized.includes("program")) return Code2;
  if (normalized.includes("framework")) return Layers;
  if (normalized.includes("database")) return Database;
  if (normalized.includes("tool")) return Wrench;
  return BarChart3;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const grouped = useMemo(() => {
    const map = new Map<string, Skill[]>();
    for (const skill of skills) {
      const list = map.get(skill.category) || [];
      list.push(skill);
      map.set(skill.category, list);
    }

    const entries = Array.from(map.entries());
    entries.sort(([a], [b]) => {
      const ia = CATEGORY_ORDER.indexOf(a);
      const ib = CATEGORY_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return entries;
  }, [skills]);

  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#3B82F6]">
              Kompetensi Teknis
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
              Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#64748B] dark:text-slate-400">
            Kumpulan bahasa pemrograman, framework, basis data, dan tools yang
            saya gunakan dalam pengembangan sistem dan analisis data.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {grouped.map(([category, items], idx) => {
            const Icon = getCategoryIcon(category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#3B82F6]/40 hover:shadow-md dark:border-slate-800 dark:bg-[#0F172A]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#3B82F6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                      {category}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {items.length} keterampilan
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#1E293B] transition hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:border-[#3B82F6]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

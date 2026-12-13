"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FileText,
  FolderKanban,
  Loader2,
  Mail,
  UserCircle,
} from "lucide-react";
import type { DashboardStats } from "@/types/portfolio";
import { adminProxyApi } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await adminProxyApi.get("/dashboard");
        setStats(res.data?.data || res.data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Ringkasan statistik portofolio dan akses cepat pengelolaan konten"
    >
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : (
        <div className="space-y-8">
          {/* Stat Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Total Proyek
                </span>
                <FolderKanban className="h-5 w-5 text-[#3B82F6]" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#0F172A] dark:text-white">
                {stats?.total_projects ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                {stats?.featured_projects ?? 0} proyek featured
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Pesan Masuk
                </span>
                <Mail className="h-5 w-5 text-emerald-500" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#0F172A] dark:text-white">
                {stats?.total_messages ?? 0}
              </p>
              <p className="mt-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                {stats?.unread_messages ?? 0} belum dibaca
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Total Skills
                </span>
                <Code2 className="h-5 w-5 text-indigo-500" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#0F172A] dark:text-white">
                {stats?.total_skills ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Keahlian teknis aktif
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F172A]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Status CV PDF
                </span>
                <FileText className="h-5 w-5 text-[#3B82F6]" />
              </div>
              <p className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                {stats?.has_cv ? "Tersedia" : "Belum Diunggah"}
              </p>
              <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400">
                {stats?.total_experiences ?? 0} entri pengalaman &amp; pendidikan
              </p>
            </div>
          </div>

          {/* Quick Management Shortcuts */}
          <div>
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
              Aksi Cepat Pengelolaan
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  href: "/admin/projects",
                  icon: FolderKanban,
                  title: "Kelola Projects",
                  desc: "Tambah proyek baru, unggah thumbnail, atur GitHub/Demo & status featured.",
                },
                {
                  href: "/admin/messages",
                  icon: Mail,
                  title: "Pesan Pengunjung",
                  desc: "Baca detail pesan yang dikirim recruiter melalui formulir kontak.",
                },
                {
                  href: "/admin/cv",
                  icon: FileText,
                  title: "Upload / Ganti CV",
                  desc: "Unggah file CV PDF terbaru agar recruiter dapat mengunduhnya langsung.",
                },
                {
                  href: "/admin/skills",
                  icon: Code2,
                  title: "Kelola Skills",
                  desc: "Tambah atau ubah kategori keahlian teknis yang tampil di portofolio.",
                },
                {
                  href: "/admin/experience",
                  icon: Briefcase,
                  title: "Experience & Education",
                  desc: "Perbarui riwayat pendidikan dan pengalaman kerja praktik.",
                },
                {
                  href: "/admin/profile",
                  icon: UserCircle,
                  title: "Edit Profil & Foto",
                  desc: "Ubah bio, kontak, tautan LinkedIn, dan foto profil.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#3B82F6] hover:shadow-md dark:border-slate-800 dark:bg-[#0F172A]"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#3B82F6]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-[#0F172A] group-hover:text-[#3B82F6] dark:text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                        {card.desc}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#3B82F6]">
                      <span>Buka Modul</span>
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Loader2, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/components/ToastProvider";
import { triggerCvDownload } from "@/lib/api";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          "File CV PDF belum diunggah. Silakan coba lagi nanti.",
      });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-200/80 bg-[#F8FAFC]/85 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/85"
          : "border-b border-transparent bg-[#F8FAFC]/60 backdrop-blur-sm dark:bg-[#0B1120]/60"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="group flex items-center gap-2 text-lg font-bold tracking-tight text-[#0F172A] dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-sm font-extrabold text-white transition group-hover:bg-[#3B82F6] dark:bg-[#3B82F6] dark:group-hover:bg-blue-400">
            RA
          </span>
          <span>
            Rafli<span className="text-[#3B82F6]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#64748B] transition hover:bg-slate-200/60 hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Ubah tema gelap atau terang"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] transition hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:border-[#3B82F6]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadCv}
            disabled={downloading}
            className="hidden items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3B82F6] disabled:opacity-60 sm:inline-flex dark:bg-[#3B82F6] dark:hover:bg-blue-500"
          >
            {downloading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] md:hidden dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0F172A]">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleDownloadCv();
              }}
              disabled={downloading}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60"
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>Download CV</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

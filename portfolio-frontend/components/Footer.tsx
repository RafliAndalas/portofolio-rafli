"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import type { Profile } from "@/types/portfolio";
import { LINKEDIN_URL } from "@/lib/defaultData";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const linkedinHref = profile.linkedin_url || LINKEDIN_URL;

  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] py-12 text-slate-300 dark:border-slate-800 dark:bg-[#070B14]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-bold text-white">
              Rafli Andalas Putra<span className="text-[#3B82F6]">.</span>
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {profile.headline} • {profile.location}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            <a href="#home" className="transition hover:text-white">
              Home
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Rafli Andalas Putra"
              title={profile.email}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/60 text-slate-300 transition hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/62${profile.phone.replace(/^0/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Rafli Andalas Putra"
              title={`WhatsApp: ${profile.phone}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/60 text-slate-300 transition hover:border-emerald-500 hover:bg-emerald-500 hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Rafli Andalas Putra"
              title="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/60 text-slate-300 transition hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Rafli Andalas Putra. All Rights Reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Laravel REST API</p>
        </div>
      </div>
    </footer>
  );
}

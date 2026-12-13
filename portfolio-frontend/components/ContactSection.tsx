"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import type { Profile } from "@/types/portfolio";
import { publicApi } from "@/lib/api";
import { LINKEDIN_URL } from "@/lib/defaultData";
import { useToast } from "@/components/ToastProvider";

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  // Simple spam protection: honeypot + form timestamp
  const [honeypot, setHoneypot] = useState("");
  const startedAtRef = useRef<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    startedAtRef.current = Math.floor(Date.now() / 1000);
  }, []);

  const linkedinHref = profile.linkedin_url || LINKEDIN_URL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setSubmitting(true);

    try {
      const response = await publicApi.post("/messages", {
        name,
        email,
        subject,
        message,
        website: honeypot,
        form_started_at: startedAtRef.current,
      });

      const successText =
        response.data?.message ||
        "Pesan Anda berhasil dikirim dan tersimpan. Terima kasih telah menghubungi!";

      setStatusMessage({ type: "success", text: successText });
      showToast({
        type: "success",
        title: "Pesan Terkirim",
        message: successText,
      });

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      startedAtRef.current = Math.floor(Date.now() / 1000);
    } catch (err: unknown) {
      let errorText =
        "Gagal mengirim pesan. Periksa kembali isian formulir Anda atau coba beberapa saat lagi.";

      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof (err as { response?: { data?: { message?: string; errors?: Record<string, string[]> } } })
          .response?.data === "object"
      ) {
        const respData = (
          err as {
            response?: {
              data?: { message?: string; errors?: Record<string, string[]> };
            };
          }
        ).response?.data;
        if (respData?.errors) {
          const firstKey = Object.keys(respData.errors)[0];
          if (firstKey && respData.errors[firstKey]?.[0]) {
            errorText = respData.errors[firstKey][0];
          }
        } else if (respData?.message) {
          errorText = respData.message;
        }
      }

      setStatusMessage({ type: "error", text: errorText });
      showToast({
        type: "error",
        title: "Gagal Mengirim",
        message: errorText,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-white py-20 dark:bg-[#0F172A]"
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
            Hubungi Saya
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-sm text-[#64748B] dark:text-slate-400">
            Terbuka untuk peluang kerja, magang, kolaborasi proyek pengembangan
            aplikasi, maupun diskusi teknis.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#0B1120]">
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                Informasi Kontak
              </h3>

              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#3B82F6] dark:border-slate-800 dark:bg-[#1E293B]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#0F172A] dark:text-white">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/62${profile.phone.replace(/^0/, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-500 dark:border-slate-800 dark:bg-[#1E293B]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                      WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                      {profile.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0A66C2] dark:border-slate-800 dark:bg-[#1E293B]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] transition group-hover:bg-[#0A66C2] group-hover:text-white dark:text-[#60A5FA]">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-semibold text-[#0F172A] group-hover:text-[#0A66C2] dark:text-white dark:group-hover:text-[#60A5FA]">
                      Rafli Andalas Putra
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#1E293B]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0F172A] dark:bg-slate-700 dark:text-slate-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                      Lokasi
                    </p>
                    <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B1120]"
            >
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300"
                >
                  Subjek
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={150}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Contoh: Tawaran Kerja / Kolaborasi Proyek"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300"
                >
                  Isi Pesan
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  minLength={10}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan pesan atau detail kebutuhan Anda di sini..."
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              {statusMessage && (
                <div
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    statusMessage.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                  }`}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] dark:text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-[#3B82F6]" />
                  <span>Dilindungi validasi server &amp; anti-spam</span>
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3B82F6] disabled:opacity-60 dark:bg-[#3B82F6] dark:hover:bg-blue-500"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{submitting ? "Mengirim..." : "Kirim Pesan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

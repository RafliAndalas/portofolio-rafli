"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Save, Upload } from "lucide-react";
import { adminProxyApi, resolveMediaUrl } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";
import { useToast } from "@/components/ToastProvider";

export default function AdminProfilePage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(
    "/images/profile-placeholder.svg"
  );

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await adminProxyApi.get("/profile");
        const p = res.data?.data;
        if (p) {
          setName(p.name || "");
          setHeadline(p.headline || "");
          setBio(p.bio || "");
          setEmail(p.email || "");
          setPhone(p.phone || "");
          setLocation(p.location || "");
          setLinkedinUrl(p.linkedin_url || "");
          setImagePreview(
            resolveMediaUrl(
              p.profile_image_url || p.profile_image,
              "/images/profile-placeholder.svg"
            )
          );
        }
      } catch {
        showToast({
          type: "error",
          title: "Gagal Memuat",
          message: "Tidak dapat memuat profil dari server.",
        });
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, [showToast]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("_method", "PUT");
      formData.append("name", name);
      formData.append("headline", headline);
      formData.append("bio", bio);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("location", location);
      formData.append("linkedin_url", linkedinUrl);
      if (imageFile) {
        formData.append("profile_image", imageFile);
      }

      await adminProxyApi.post("/profile", formData);
      showToast({
        type: "success",
        title: "Profil Disimpan",
        message: "Data profil portofolio berhasil diperbarui.",
      });
    } catch {
      showToast({
        type: "error",
        title: "Gagal Menyimpan",
        message: "Tidak dapat memperbarui profil.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Manajemen Profil"
      subtitle="Ubah biodata, headline, tautan LinkedIn, dan foto profil utama"
    >
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F172A]"
        >
          <div className="flex flex-wrap items-center gap-6 border-b border-slate-200 pb-6 dark:border-slate-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Preview foto profil"
              className="h-24 w-24 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
            />
            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white">
                <Upload className="h-4 w-4 text-[#3B82F6]" />
                <span>Ganti Foto Profil</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
              <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400">
                Format PNG, JPG, WEBP, atau SVG. Maksimal 2MB.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                Headline
              </label>
              <input
                type="text"
                required
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
              Bio (About Me)
            </label>
            <textarea
              required
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                WhatsApp / Telepon
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                Lokasi
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                URL LinkedIn
              </label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>Simpan Profil</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}

"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Edit2,
  ExternalLink,
  Loader2,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/types/portfolio";
import { adminProxyApi, resolveMediaUrl } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";
import { useToast } from "@/components/ToastProvider";

const CATEGORIES = [
  "Web Development",
  "Mobile Application Development",
  "Data Mining & Machine Learning",
  "Data Mining",
  "Database Development",
];

interface ProjectFormState {
  title: string;
  slug: string;
  category: string;
  description: string;
  featuresText: string;
  technologiesText: string;
  github_url: string;
  demo_url: string;
  featured: boolean;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  category: "Web Development",
  description: "",
  featuresText: "",
  technologiesText: "",
  github_url: "",
  demo_url: "",
  featured: false,
};

export default function AdminProjectsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await adminProxyApi.get("/projects");
      setProjects(res.data?.data || []);
    } catch {
      showToast({
        type: "error",
        title: "Gagal Memuat",
        message: "Tidak dapat mengambil daftar proyek dari server.",
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    adminProxyApi
      .get("/projects")
      .then((res) => {
        if (active) setProjects(res.data?.data || []);
      })
      .catch(() => {
        if (active) {
          showToast({
            type: "error",
            title: "Gagal Memuat",
            message: "Tidak dapat mengambil daftar proyek dari server.",
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [showToast]);

  const openCreateModal = () => {
    setEditingProject(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setImagePreview(null);
    setModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    setForm({
      title: project.title,
      slug: project.slug,
      category: project.category,
      description: project.description,
      featuresText: (project.features || []).join("\n"),
      technologiesText: (project.technologies || []).join(", "),
      github_url: project.github_url || "",
      demo_url: project.demo_url || "",
      featured: Boolean(project.featured),
    });
    setImageFile(null);
    setImagePreview(
      project.image_url || project.image
        ? resolveMediaUrl(project.image_url || project.image)
        : null
    );
    setModalOpen(true);
  };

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
      const technologies = form.technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const features = form.featuresText
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);

      const formData = new FormData();
      formData.append("title", form.title);
      if (form.slug.trim()) formData.append("slug", form.slug.trim());
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("featured", form.featured ? "1" : "0");
      if (form.github_url.trim()) {
        formData.append("github_url", form.github_url.trim());
      } else {
        formData.append("github_url", "");
      }
      if (form.demo_url.trim()) {
        formData.append("demo_url", form.demo_url.trim());
      } else {
        formData.append("demo_url", "");
      }

      technologies.forEach((tech, idx) =>
        formData.append(`technologies[${idx}]`, tech)
      );
      features.forEach((feat, idx) =>
        formData.append(`features[${idx}]`, feat)
      );

      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (editingProject) {
        formData.append("_method", "PUT");
        await adminProxyApi.post(`/projects/${editingProject.id}`, formData);
        showToast({
          type: "success",
          title: "Proyek Diperbarui",
          message: `Proyek "${form.title}" berhasil diperbarui.`,
        });
      } else {
        await adminProxyApi.post("/projects", formData);
        showToast({
          type: "success",
          title: "Proyek Ditambahkan",
          message: `Proyek "${form.title}" berhasil ditambahkan.`,
        });
      }

      setModalOpen(false);
      await fetchProjects();
    } catch (err: unknown) {
      let msg = "Gagal menyimpan proyek. Periksa kembali input Anda.";
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        (err as { response?: { data?: { message?: string } } }).response?.data
          ?.message
      ) {
        msg = (err as { response?: { data?: { message?: string } } }).response!
          .data!.message!;
      }
      showToast({ type: "error", title: "Gagal Menyimpan", message: msg });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: Project) => {
    if (!confirm(`Hapus proyek "${project.title}" secara permanen?`)) return;

    try {
      await adminProxyApi.delete(`/projects/${project.id}`);
      showToast({
        type: "success",
        title: "Proyek Dihapus",
        message: `"${project.title}" telah dihapus.`,
      });
      await fetchProjects();
    } catch {
      showToast({
        type: "error",
        title: "Gagal Menghapus",
        message: "Terjadi kesalahan saat menghapus proyek.",
      });
    }
  };

  const handleToggleFeatured = async (project: Project) => {
    try {
      await adminProxyApi.put(`/projects/${project.id}`, {
        title: project.title,
        category: project.category,
        description: project.description,
        technologies: project.technologies,
        features: project.features || [],
        github_url: project.github_url || "",
        demo_url: project.demo_url || "",
        featured: !project.featured,
      });
      showToast({
        type: "success",
        title: "Status Diperbarui",
        message: `"${project.title}" ${
          !project.featured ? "ditandai Featured" : "dihapus dari Featured"
        }.`,
      });
      await fetchProjects();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat mengubah status featured.",
      });
    }
  };

  return (
    <AdminShell
      title="Kelola Projects"
      subtitle="Tambah, ubah deskripsi, unggah thumbnail, atur GitHub & Live Demo proyek"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#64748B] dark:text-slate-400">
          Total {projects.length} proyek tersimpan di database.
        </p>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Proyek Baru</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Belum ada proyek. Klik &quot;Tambah Proyek Baru&quot; untuk memulai.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0F172A]"
            >
              <div className="relative aspect-video bg-[#0F172A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveMediaUrl(
                    project.image_url || project.image,
                    "/images/projects/go-samkel.svg"
                  )}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleToggleFeatured(project)}
                  title="Klik untuk toggle Featured"
                  className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    project.featured
                      ? "bg-[#3B82F6] text-white"
                      : "bg-[#0F172A]/75 text-slate-300 hover:bg-[#0F172A]"
                  }`}
                >
                  <Star
                    className={`h-3 w-3 ${project.featured ? "fill-current" : ""}`}
                  />
                  <span>{project.featured ? "Featured" : "Standard"}</span>
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B82F6]">
                  {project.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0F172A] dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#1E293B] dark:bg-[#1E293B] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        project.github_url ? "text-emerald-600" : ""
                      }`}
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      {project.github_url ? "Ada" : "Kosong"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        project.demo_url ? "text-emerald-600" : ""
                      }`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {project.demo_url ? "Ada" : "Kosong"}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-[#0F172A] transition hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:text-slate-200"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 font-semibold text-red-600 transition hover:bg-red-500 hover:text-white dark:border-red-900/40 dark:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#0F172A]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
                {editingProject ? "Edit Proyek" : "Tambah Proyek Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                    Nama Proyek *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Contoh: GO-SAMKEL"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                    Kategori *
                  </label>
                  <input
                    type="text"
                    required
                    list="project-categories"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                  <datalist id="project-categories">
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Deskripsi Proyek *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Teknologi (pisahkan dengan koma) *
                </label>
                <input
                  type="text"
                  required
                  value={form.technologiesText}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      technologiesText: e.target.value,
                    }))
                  }
                  placeholder="Flutter, Laravel, PHP, MySQL"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Fitur Utama (opsional, satu baris per fitur)
                </label>
                <textarea
                  rows={3}
                  value={form.featuresText}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      featuresText: e.target.value,
                    }))
                  }
                  placeholder="Dashboard monitoring&#10;Rekap pendapatan"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                    GitHub URL (opsional)
                  </label>
                  <input
                    type="url"
                    value={form.github_url}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        github_url: e.target.value,
                      }))
                    }
                    placeholder="https://github.com/..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                    Live Demo URL (opsional)
                  </label>
                  <input
                    type="url"
                    value={form.demo_url}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, demo_url: e.target.value }))
                    }
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Gambar Thumbnail Proyek (PNG, JPG, WEBP, SVG - Maks 2MB)
                </label>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white">
                    <Upload className="h-4 w-4 text-[#3B82F6]" />
                    <span>Pilih Gambar</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  {imagePreview && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imagePreview}
                      alt="Preview thumbnail"
                      className="h-16 w-28 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                    />
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-1 text-sm font-medium text-[#0F172A] dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, featured: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-[#3B82F6]"
                />
                <span>Tandai sebagai Featured Project</span>
              </label>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-[#64748B] hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {editingProject ? "Simpan Perubahan" : "Tambah Proyek"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

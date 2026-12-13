"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit2, Loader2, Plus, Trash2, X } from "lucide-react";
import type { Experience } from "@/types/portfolio";
import { adminProxyApi } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";
import { useToast } from "@/components/ToastProvider";

interface ExpForm {
  type: "experience" | "education";
  title: string;
  organization: string;
  description: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
}

const EMPTY_EXP: ExpForm = {
  type: "experience",
  title: "",
  organization: "",
  description: "",
  start_date: "",
  end_date: "",
  is_current: false,
};

export default function AdminExperiencePage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [form, setForm] = useState<ExpForm>(EMPTY_EXP);
  const [saving, setSaving] = useState(false);

  const fetchItems = useCallback(async () => {
    try {
      const res = await adminProxyApi.get("/experiences");
      setItems(res.data?.data || []);
    } catch {
      showToast({
        type: "error",
        title: "Gagal Memuat",
        message: "Tidak dapat mengambil data pengalaman.",
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    adminProxyApi
      .get("/experiences")
      .then((res) => {
        if (active) setItems(res.data?.data || []);
      })
      .catch(() => {
        if (active) {
          showToast({
            type: "error",
            title: "Gagal Memuat",
            message: "Tidak dapat mengambil data pengalaman.",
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

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_EXP);
    setModalOpen(true);
  };

  const openEdit = (item: Experience) => {
    setEditing(item);
    setForm({
      type: item.type || "experience",
      title: item.title,
      organization: item.organization,
      description: item.description,
      start_date: item.start_date,
      end_date: item.end_date || "",
      is_current: Boolean(item.is_current),
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        end_date: form.is_current ? null : form.end_date || null,
      };
      if (editing) {
        await adminProxyApi.put(`/experiences/${editing.id}`, payload);
        showToast({
          type: "success",
          title: "Diperbarui",
          message: "Data pengalaman berhasil diperbarui.",
        });
      } else {
        await adminProxyApi.post("/experiences", payload);
        showToast({
          type: "success",
          title: "Ditambahkan",
          message: "Data pengalaman berhasil ditambahkan.",
        });
      }
      setModalOpen(false);
      await fetchItems();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat menyimpan data pengalaman.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: Experience) => {
    if (!confirm(`Hapus "${item.title}"?`)) return;
    try {
      await adminProxyApi.delete(`/experiences/${item.id}`);
      showToast({
        type: "success",
        title: "Dihapus",
        message: "Entri pengalaman berhasil dihapus.",
      });
      await fetchItems();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat menghapus entri.",
      });
    }
  };

  return (
    <AdminShell
      title="Kelola Experience & Education"
      subtitle="Atur riwayat kerja praktik, pekerjaan, dan pendidikan Anda"
    >
      <div className="mb-6 flex justify-end">
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Entri</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-start dark:border-slate-800 dark:bg-[#0F172A]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#3B82F6]/10 px-3 py-0.5 text-xs font-semibold text-[#3B82F6]">
                    {item.type === "education" ? "Pendidikan" : "Pengalaman"}
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">
                    {item.start_date}
                    {item.end_date
                      ? ` – ${item.end_date}`
                      : item.is_current
                        ? " – Sekarang"
                        : ""}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-[#3B82F6]">
                  {item.organization}
                </p>
                <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
                  {item.description}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-slate-200 p-2 text-[#0F172A] hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:text-slate-200"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-500 hover:text-white dark:border-red-900/40 dark:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#0F172A]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
                {editing ? "Edit Entri" : "Tambah Pengalaman / Pendidikan"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-[#64748B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Tipe
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      type: e.target.value as "experience" | "education",
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                >
                  <option value="experience">Pengalaman (Experience)</option>
                  <option value="education">Pendidikan (Education)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Judul / Posisi / Gelar *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Instansi / Universitas *
                </label>
                <input
                  type="text"
                  required
                  value={form.organization}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      organization: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                    Tahun / Tanggal Mulai *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.start_date}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        start_date: e.target.value,
                      }))
                    }
                    placeholder="Contoh: 2023"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                    Tahun / Tanggal Selesai
                  </label>
                  <input
                    type="text"
                    disabled={form.is_current}
                    value={form.end_date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, end_date: e.target.value }))
                    }
                    placeholder="Contoh: 2025"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm disabled:opacity-50 dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[#0F172A] dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.is_current}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      is_current: e.target.checked,
                    }))
                  }
                />
                <span>Masih berlangsung saat ini</span>
              </label>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
                  Deskripsi *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-[#64748B] dark:border-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-2 text-xs font-semibold text-white"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

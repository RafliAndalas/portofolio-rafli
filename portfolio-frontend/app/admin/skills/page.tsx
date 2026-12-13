"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit2, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import type { Skill } from "@/types/portfolio";
import { adminProxyApi } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";
import { useToast } from "@/components/ToastProvider";

const SKILL_CATEGORIES = [
  "Programming",
  "Framework & Development",
  "Database",
  "Tools",
  "Data & Analytics",
];

export default function AdminSkillsPage() {
  const { showToast } = useToast();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Programming");
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const fetchSkills = useCallback(async () => {
    try {
      const res = await adminProxyApi.get("/skills");
      setSkills(res.data?.data || []);
    } catch {
      showToast({
        type: "error",
        title: "Gagal Memuat",
        message: "Tidak dapat mengambil daftar skills.",
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    adminProxyApi
      .get("/skills")
      .then((res) => {
        if (active) setSkills(res.data?.data || []);
      })
      .catch(() => {
        if (active) {
          showToast({
            type: "error",
            title: "Gagal Memuat",
            message: "Tidak dapat mengambil daftar skills.",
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

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminProxyApi.post("/skills", { name, category });
      setName("");
      showToast({
        type: "success",
        title: "Skill Ditambahkan",
        message: `"${name}" berhasil ditambahkan ke kategori ${category}.`,
      });
      await fetchSkills();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat menambahkan skill.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEdit = async (id: number) => {
    try {
      await adminProxyApi.put(`/skills/${id}`, {
        name: editName,
        category: editCategory,
      });
      setEditingId(null);
      showToast({
        type: "success",
        title: "Skill Diperbarui",
        message: "Data skill berhasil diperbarui.",
      });
      await fetchSkills();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat memperbarui skill.",
      });
    }
  };

  const handleDelete = async (skill: Skill) => {
    if (!confirm(`Hapus skill "${skill.name}"?`)) return;
    try {
      await adminProxyApi.delete(`/skills/${skill.id}`);
      showToast({
        type: "success",
        title: "Skill Dihapus",
        message: `"${skill.name}" telah dihapus.`,
      });
      await fetchSkills();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat menghapus skill.",
      });
    }
  };

  return (
    <AdminShell
      title="Kelola Skills"
      subtitle="Tambah, ubah, dan kategorikan kompetensi teknis yang tampil di halaman utama"
    >
      {/* Add Form */}
      <form
        onSubmit={handleAdd}
        className="mb-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-end dark:border-slate-800 dark:bg-[#0F172A]"
      >
        <div className="flex-1">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
            Nama Skill
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: TypeScript"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
          />
        </div>
        <div className="sm:w-64">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E293B] dark:text-slate-300">
            Kategori
          </label>
          <input
            type="text"
            required
            list="skill-categories"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B] dark:text-white"
          />
          <datalist id="skill-categories">
            {SKILL_CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <span>Tambah</span>
        </button>
      </form>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F172A]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs uppercase tracking-wider text-[#64748B] dark:border-slate-800 dark:bg-[#1E293B] dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Skill</th>
                <th className="px-5 py-3.5">Kategori</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {skills.map((skill) => (
                <tr key={skill.id}>
                  <td className="px-5 py-3.5 font-medium text-[#0F172A] dark:text-white">
                    {editingId === skill.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-[#1E293B]"
                      />
                    ) : (
                      skill.name
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-[#64748B] dark:text-slate-300">
                    {editingId === skill.id ? (
                      <input
                        type="text"
                        list="skill-categories"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-[#1E293B]"
                      />
                    ) : (
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#1E293B] dark:bg-[#1E293B] dark:text-slate-200">
                        {skill.category}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    {editingId === skill.id ? (
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(skill.id)}
                          className="rounded-lg bg-emerald-500 p-1.5 text-white hover:bg-emerald-600"
                        >
                          <Save className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-slate-300 p-1.5 text-[#64748B] dark:border-slate-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(skill.id);
                            setEditName(skill.name);
                            setEditCategory(skill.category);
                          }}
                          className="rounded-lg border border-slate-200 p-1.5 text-[#0F172A] hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:text-slate-200"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(skill)}
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-500 hover:text-white dark:border-red-900/40 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}

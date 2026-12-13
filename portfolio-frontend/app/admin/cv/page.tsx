"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { adminProxyApi, triggerCvDownload } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";
import { useToast } from "@/components/ToastProvider";

export default function AdminCvPage() {
  const { showToast } = useToast();
  const [hasCv, setHasCv] = useState(false);
  const [cvPath, setCvPath] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const loadStatus = useCallback(async () => {
    try {
      const res = await adminProxyApi.get("/profile");
      const p = res.data?.data;
      setHasCv(Boolean(p?.cv_path));
      setCvPath(p?.cv_path || null);
    } catch {
      showToast({
        type: "error",
        title: "Gagal Memuat",
        message: "Tidak dapat memeriksa status CV.",
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    adminProxyApi
      .get("/profile")
      .then((res) => {
        if (!active) return;
        const p = res.data?.data;
        setHasCv(Boolean(p?.cv_path));
        setCvPath(p?.cv_path || null);
      })
      .catch(() => {
        if (active) {
          showToast({
            type: "error",
            title: "Gagal Memuat",
            message: "Tidak dapat memeriksa status CV.",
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

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("cv", selectedFile);

      await adminProxyApi.post("/cv", formData);
      setSelectedFile(null);
      showToast({
        type: "success",
        title: "CV Diperbarui",
        message: "File CV PDF berhasil diunggah dan langsung aktif di website.",
      });
      await loadStatus();
    } catch (err: unknown) {
      let msg = "Gagal mengunggah CV. Pastikan file berformat PDF maksimal 5MB.";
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
      showToast({ type: "error", title: "Gagal Upload", message: msg });
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteCv = async () => {
    if (!confirm("Hapus file CV PDF yang sedang aktif?")) return;
    try {
      await adminProxyApi.delete("/cv");
      showToast({
        type: "info",
        title: "CV Dihapus",
        message: "File CV PDF telah dihapus dari penyimpanan.",
      });
      await loadStatus();
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat menghapus file CV.",
      });
    }
  };

  const handleTestDownload = async () => {
    const res = await triggerCvDownload();
    if (!res.ok) {
      showToast({
        type: "info",
        title: "CV Belum Tersedia",
        message: res.message || "Belum ada file CV PDF.",
      });
    }
  };

  return (
    <AdminShell
      title="Manajemen CV (PDF)"
      subtitle="Unggah atau ganti file CV PDF yang dapat diunduh langsung oleh recruiter"
    >
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : (
        <div className="max-w-2xl space-y-6">
          {/* Status Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    hasCv
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  }`}
                >
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
                    {hasCv ? "CV PDF Aktif" : "Belum Ada File CV"}
                  </h2>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    {hasCv
                      ? `Tersimpan di storage: ${cvPath}`
                      : "Unggah file CV PDF di bawah ini agar tombol Download CV aktif."}
                  </p>
                </div>
              </div>

              {hasCv && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTestDownload}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6] dark:bg-[#3B82F6]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Unduh CV</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteCv}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-500 hover:text-white dark:border-red-900/40 dark:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Upload Form */}
          <form
            onSubmit={handleUpload}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A]"
          >
            <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
              {hasCv ? "Ganti File CV (PDF)" : "Unggah File CV (PDF)"}
            </h3>
            <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              File lama akan otomatis digantikan dengan file baru tanpa mengubah
              kode website.
            </p>

            <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-10 text-center transition hover:border-[#3B82F6] dark:border-slate-700 dark:bg-[#1E293B]/60">
              <Upload className="h-8 w-8 text-[#3B82F6]" />
              <span className="mt-3 text-sm font-semibold text-[#0F172A] dark:text-white">
                {selectedFile
                  ? selectedFile.name
                  : "Klik untuk memilih file CV (.pdf)"}
              </span>
              <span className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Hanya format PDF, ukuran maksimal 5 MB
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  Siap diunggah: {selectedFile.name} (
                  {(selectedFile.size / 1024).toFixed(1)} KB)
                </span>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={!selectedFile || uploading}
                className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-50"
              >
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <span>{uploading ? "Mengunggah..." : "Simpan CV PDF"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}

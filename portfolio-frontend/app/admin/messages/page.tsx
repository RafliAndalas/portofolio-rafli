"use client";

import React, { useEffect, useState } from "react";
import { CheckCheck, Loader2, Mail, MailOpen, Trash2 } from "lucide-react";
import type { ContactMessage } from "@/types/portfolio";
import { adminProxyApi } from "@/lib/api";
import { AdminShell } from "@/components/admin/AdminShell";
import { useToast } from "@/components/ToastProvider";

export default function AdminMessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminProxyApi
      .get("/messages")
      .then((res) => {
        if (active) setMessages(res.data?.data || []);
      })
      .catch(() => {
        if (active) {
          showToast({
            type: "error",
            title: "Gagal Memuat",
            message: "Tidak dapat mengambil pesan masuk.",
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

  const handleOpenMessage = async (msg: ContactMessage) => {
    setSelected(msg);
    try {
      const res = await adminProxyApi.get(`/messages/${msg.id}`);
      const detail: ContactMessage = res.data?.data || msg;
      setSelected(detail);
      if (!msg.is_read) {
        await adminProxyApi.put(`/messages/${msg.id}/read`);
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
        );
        setSelected((prev) => (prev ? { ...prev, is_read: true } : prev));
      }
    } catch {
      // Keep optimistic view
    }
  };

  const handleMarkRead = async (msg: ContactMessage) => {
    try {
      await adminProxyApi.put(`/messages/${msg.id}/read`);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
      );
      if (selected?.id === msg.id) {
        setSelected({ ...selected, is_read: true });
      }
      showToast({
        type: "success",
        title: "Ditandai Dibaca",
        message: "Status pesan diperbarui.",
      });
    } catch {
      showToast({
        type: "error",
        title: "Gagal",
        message: "Tidak dapat menandai pesan.",
      });
    }
  };

  const handleDelete = async (msg: ContactMessage) => {
    if (!confirm(`Hapus pesan dari "${msg.name}"?`)) return;
    try {
      await adminProxyApi.delete(`/messages/${msg.id}`);
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      if (selected?.id === msg.id) setSelected(null);
      showToast({
        type: "success",
        title: "Pesan Dihapus",
        message: "Pesan berhasil dihapus dari database.",
      });
    } catch {
      showToast({
        type: "error",
        title: "Gagal Menghapus",
        message: "Tidak dapat menghapus pesan.",
      });
    }
  };

  return (
    <AdminShell
      title="Pesan Masuk"
      subtitle="Daftar pesan yang dikirim pengunjung dan recruiter melalui form kontak"
    >
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#3B82F6]" />
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <Mail className="mx-auto h-10 w-10 text-[#64748B]" />
          <p className="mt-3 text-sm text-[#64748B] dark:text-slate-400">
            Belum ada pesan masuk saat ini.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="space-y-3 lg:col-span-5">
            {messages.map((msg) => {
              const active = selected?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleOpenMessage(msg)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#3B82F6] bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F172A]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white">
                      {msg.is_read ? (
                        <MailOpen className="h-4 w-4 text-[#64748B]" />
                      ) : (
                        <Mail className="h-4 w-4 text-[#3B82F6]" />
                      )}
                      {msg.name}
                    </span>
                    {!msg.is_read && (
                      <span className="rounded-full bg-[#3B82F6] px-2 py-0.5 text-[10px] font-bold text-white">
                        Baru
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-[#1E293B] dark:text-slate-300">
                    {msg.subject}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#64748B] dark:text-slate-400">
                    {msg.message}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-7">
            {selected ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F172A]">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
                      {selected.subject}
                    </h2>
                    <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                      Dari:{" "}
                      <span className="font-semibold text-[#0F172A] dark:text-white">
                        {selected.name}
                      </span>{" "}
                      ({selected.email})
                    </p>
                    <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                      Dikirim:{" "}
                      {new Date(selected.created_at).toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {!selected.is_read && (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(selected)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        <CheckCheck className="h-4 w-4" />
                        <span>Tandai Dibaca</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(selected)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-500 hover:text-white dark:border-red-900/40 dark:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[#1E293B] dark:text-slate-200">
                  {selected.message}
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(
                      selected.subject
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Balas via Email</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-[#0F172A]">
                <p className="text-sm text-[#64748B] dark:text-slate-400">
                  Pilih pesan di sebelah kiri untuk membaca detailnya.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}

"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: number;
  type: ToastType;
  title?: string;
  message: string;
}

interface ToastContextValue {
  showToast: (options: {
    type?: ToastType;
    title?: string;
    message: string;
  }) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({
      type = "info",
      title,
      message,
    }: {
      type?: ToastType;
      title?: string;
      message: string;
    }) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => {
        dismiss(id);
      }, 5000);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon =
              toast.type === "success"
                ? CheckCircle2
                : toast.type === "error"
                  ? AlertCircle
                  : Info;
            const accentClasses =
              toast.type === "success"
                ? "border-emerald-500/30 bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100"
                : toast.type === "error"
                  ? "border-red-500/30 bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100"
                  : "border-[#3B82F6]/30 bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-100";
            const iconColor =
              toast.type === "success"
                ? "text-emerald-500"
                : toast.type === "error"
                  ? "text-red-500"
                  : "text-[#3B82F6]";

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`flex items-start gap-3 rounded-xl border p-4 shadow-xl backdrop-blur-md ${accentClasses}`}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
                <div className="min-w-0 flex-1 text-sm">
                  {toast.title && (
                    <p className="font-semibold text-[#0F172A] dark:text-white">
                      {toast.title}
                    </p>
                  )}
                  <p className="text-[#64748B] dark:text-slate-300">
                    {toast.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  aria-label="Tutup notifikasi"
                  className="rounded-lg p-1 text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A] dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

import axios from "axios";

const rawApiUrl =
  process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "") || "";

export const API_BASE_URL =
  rawApiUrl ||
  (process.env.NODE_ENV !== "production" ? "http://localhost:8000" : "");

export const publicApi = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    Accept: "application/json",
  },
  timeout: 15000,
});

export const adminProxyApi = axios.create({
  baseURL: "/api/admin-proxy",
  headers: {
    Accept: "application/json",
  },
  timeout: 20000,
});

export function resolveMediaUrl(
  path: string | null | undefined,
  fallback = ""
): string {
  if (!path) return fallback;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/images/")) {
    return path;
  }
  if (path.startsWith("/storage/")) {
    return API_BASE_URL ? `${API_BASE_URL}${path}` : fallback || path;
  }
  return API_BASE_URL
    ? `${API_BASE_URL}/storage/${path.replace(/^\/+/, "")}`
    : fallback || `/storage/${path.replace(/^\/+/, "")}`;
}

export async function triggerCvDownload(): Promise<{
  ok: boolean;
  message?: string;
}> {
  if (!API_BASE_URL) {
    return {
      ok: false,
      message:
        "Konfigurasi API backend belum tersedia. Silakan hubungi saya melalui email atau WhatsApp.",
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/cv`, {
      method: "GET",
    });

    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || contentType.includes("application/json")) {
      const data = await response.json().catch(() => null);
      return {
        ok: false,
        message:
          data?.message ||
          "File CV PDF belum tersedia saat ini. Silakan hubungi saya melalui email atau WhatsApp.",
      };
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "CV-Rafli-Andalas-Putra.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        "Tidak dapat terhubung ke server untuk mengunduh CV. Pastikan backend aktif atau coba beberapa saat lagi.",
    };
  }
}

import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/ToastProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rafli Andalas Putra | Information Systems Student & Aspiring Software Developer",
  description:
    "Website portofolio resmi Rafli Andalas Putra — Mahasiswa S1 Sistem Informasi UIN Imam Bonjol Padang. Berfokus pada Web Development, Mobile Development, Database Management, dan Data Mining.",
  keywords: [
    "Rafli Andalas Putra",
    "Portfolio",
    "Software Developer",
    "Information Systems",
    "UIN Imam Bonjol Padang",
    "Laravel",
    "Next.js",
    "Flutter",
    "Data Mining",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-slate-100">
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

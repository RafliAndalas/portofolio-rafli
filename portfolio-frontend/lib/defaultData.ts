import type { Experience, Profile, Project, Skill } from "@/types/portfolio";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/rafli-andalas-putra-767694399";

export const DEFAULT_PROFILE: Profile = {
  id: 1,
  name: "Rafli Andalas Putra",
  headline: "Information Systems Student & Aspiring Software Developer",
  bio: "Saya adalah mahasiswa Sistem Informasi semester 7 di Universitas Islam Negeri Imam Bonjol Padang yang memiliki ketertarikan dalam pengembangan aplikasi web, mobile application development, database management, data mining & machine learning, serta information systems analysis. Saya senang membangun solusi digital yang fungsional, efisien, dan memberikan manfaat nyata.",
  email: "rflndls323@gmail.com",
  phone: "087771150533",
  location: "Padang, Sumatera Barat, Indonesia",
  linkedin_url: LINKEDIN_URL,
  cv_path: null,
  cv_url: null,
  profile_image: "/images/profile-placeholder.svg",
  profile_image_url: "/images/profile-placeholder.svg",
};

export const DEFAULT_SKILLS: Skill[] = [
  { id: 1, name: "PHP", category: "Programming" },
  { id: 2, name: "JavaScript", category: "Programming" },
  { id: 3, name: "Python", category: "Programming" },
  { id: 4, name: "Dart", category: "Programming" },
  { id: 5, name: "Laravel", category: "Framework & Development" },
  { id: 6, name: "Flutter", category: "Framework & Development" },
  { id: 7, name: "Next.js", category: "Framework & Development" },
  { id: 8, name: "React", category: "Framework & Development" },
  { id: 9, name: "MySQL", category: "Database" },
  { id: 10, name: "SQLite", category: "Database" },
  { id: 11, name: "Git & GitHub", category: "Tools" },
  { id: 12, name: "Visual Studio Code", category: "Tools" },
  { id: 13, name: "Postman", category: "Tools" },
  { id: 14, name: "Google Colab", category: "Tools" },
  { id: 15, name: "Data Mining", category: "Data & Analytics" },
  { id: 16, name: "Machine Learning", category: "Data & Analytics" },
  { id: 17, name: "KNN", category: "Data & Analytics" },
  { id: 18, name: "Artificial Neural Network", category: "Data & Analytics" },
  { id: 19, name: "Data Visualization", category: "Data & Analytics" },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 1,
    title: "GO-SAMKEL",
    slug: "go-samkel",
    category: "Mobile Application Development",
    description:
      "Aplikasi Mobile Dashboard Samsat Keliling untuk UPTD Samsat Padang, Bapenda Provinsi Sumatera Barat. Aplikasi ini dirancang untuk membantu monitoring pendapatan, transaksi pelayanan, jumlah kendaraan, serta performa lokasi Samsat Keliling melalui dashboard dan visualisasi data.",
    features: [
      "Dashboard monitoring",
      "Rekap pendapatan",
      "Statistik kendaraan roda dua dan roda empat",
      "Grafik pendapatan",
      "Monitoring lokasi pelayanan",
      "Filter data berdasarkan lokasi dan periode",
    ],
    technologies: ["Flutter", "Laravel", "PHP", "MySQL"],
    image: "/images/projects/go-samkel.svg",
    image_url: "/images/projects/go-samkel.svg",
    github_url: null,
    demo_url: null,
    featured: true,
  },
  {
    id: 2,
    title: "Website Sekolah SDN 33 Sawahan",
    slug: "website-sekolah-sdn-33-sawahan",
    category: "Web Development",
    description:
      "Website profil sekolah yang dirancang untuk menyediakan informasi sekolah, profil, kegiatan, dan informasi pendidikan kepada masyarakat.",
    features: [
      "Profil sekolah",
      "Informasi dan berita",
      "Galeri kegiatan",
      "Informasi pendidikan",
      "Halaman kontak",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "/images/projects/sdn-33-sawahan.svg",
    image_url: "/images/projects/sdn-33-sawahan.svg",
    github_url: null,
    demo_url: null,
    featured: true,
  },
  {
    id: 3,
    title: "Sistem Prediksi Risiko Penyakit Diabetes",
    slug: "sistem-prediksi-risiko-penyakit-diabetes",
    category: "Data Mining & Machine Learning",
    description:
      "Sistem prediksi risiko penyakit diabetes menggunakan pendekatan Data Mining dan Artificial Neural Network untuk mengolah data pasien dan menghasilkan prediksi risiko.",
    features: [
      "Input data pasien",
      "Prediksi risiko diabetes",
      "Hasil prediksi",
      "Riwayat prediksi",
      "Dashboard admin",
    ],
    technologies: ["Python", "Artificial Neural Network", "Laravel", "MySQL"],
    image: "/images/projects/diabetes-prediction.svg",
    image_url: "/images/projects/diabetes-prediction.svg",
    github_url: null,
    demo_url: null,
    featured: true,
  },
  {
    id: 4,
    title: "Student Achievement Classification",
    slug: "student-achievement-classification",
    category: "Data Mining",
    description:
      "Proyek klasifikasi tingkat pencapaian siswa menggunakan algoritma K-Nearest Neighbor berdasarkan beberapa indikator akademik.",
    features: null,
    technologies: ["Python", "Google Colab", "KNN"],
    image: "/images/projects/student-classification.svg",
    image_url: "/images/projects/student-classification.svg",
    github_url: null,
    demo_url: null,
    featured: false,
  },
  {
    id: 5,
    title: "Sistem Pemesanan Berbasis SQLite",
    slug: "sistem-pemesanan-berbasis-sqlite",
    category: "Database Development",
    description:
      "Aplikasi pemesanan dengan pengelolaan data menggunakan database SQLite.",
    features: null,
    technologies: ["SQLite"],
    image: "/images/projects/sqlite-ordering.svg",
    image_url: "/images/projects/sqlite-ordering.svg",
    github_url: null,
    demo_url: null,
    featured: false,
  },
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: 1,
    type: "experience",
    title: "Kerja Praktik – Perancangan Sistem Aplikasi Mobile Dashboard Samsat Keliling (GO-SAMKEL)",
    organization: "BAPENDA Provinsi Sumatera Barat, UPTD Samsat Padang",
    description:
      "Merancang dan mengembangkan sistem aplikasi mobile dashboard Samsat Keliling (GO-SAMKEL) untuk mendukung monitoring pendapatan, transaksi pelayanan, statistik kendaraan, serta performa lokasi layanan.",
    start_date: "2025",
    end_date: "2025",
    is_current: false,
  },
  {
    id: 2,
    type: "education",
    title: "S1 Sistem Informasi (Semester 7)",
    organization: "Universitas Islam Negeri Imam Bonjol Padang",
    description:
      "Menempuh pendidikan sarjana pada Program Studi Sistem Informasi dengan fokus pada pengembangan aplikasi web dan mobile, manajemen basis data, analisis sistem informasi, serta data mining dan machine learning.",
    start_date: "2023",
    end_date: null,
    is_current: true,
  },
];

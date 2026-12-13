# Personal Portfolio Website — Rafli Andalas Putra

Website portofolio profesional yang memisahkan **Frontend (Next.js + TypeScript + Tailwind CSS)** dan **Backend (Laravel REST API + Sanctum + MySQL)**.

## Struktur Folder

```text
PortoRafli/
├── portfolio-frontend/          # Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Axios
│   ├── app/
│   │   ├── page.tsx             # Halaman portofolio utama
│   │   ├── projects/[slug]/     # Halaman detail proyek
│   │   ├── admin/               # Admin Dashboard (/admin/login, dashboard, projects, skills, experience, messages, profile, cv)
│   │   └── api/                 # Secure BFF Auth & Admin Proxy (httpOnly cookie, tanpa localStorage token)
│   ├── components/              # Komponen UI modular (Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer)
│   ├── hooks/                   # Custom React hooks (useTheme)
│   ├── lib/                     # Konfigurasi Axios, helper media/CV, data default
│   ├── public/images/           # Foto profil placeholder & thumbnail proyek SVG
│   └── types/                   # TypeScript interfaces
│
├── portfolio-backend/           # Laravel RESTful API + Laravel Sanctum + MySQL
│   ├── app/Http/Controllers/    # PublicPortfolioController & Admin Controllers
│   ├── app/Http/Middleware/     # EnsureAdmin (otorisasi role admin)
│   ├── app/Models/              # User, Project, Skill, Experience, Message, Profile
│   ├── config/cors.php          # CORS whitelist berbasis FRONTEND_URL
│   ├── database/migrations/     # Migrasi MySQL (users, projects, skills, experiences, messages, profiles, sanctum)
│   ├── database/seeders/        # DatabaseSeeder data awal portofolio Rafli
│   └── routes/api.php           # Endpoint Public & Admin REST API
│
└── DEPLOYMENT_AND_ADMIN_GUIDE.md # Panduan Deployment (Vercel + PHP Hosting + MySQL) & Panduan Pengelolaan Admin
```

## Menjalankan di Lokal

### 1. Siapkan Database MySQL & Backend Laravel (`portfolio-backend`)

Pastikan MySQL berjalan di `127.0.0.1:3306` dan database `portfolio_rafli` sudah dibuat:

```sql
CREATE DATABASE IF NOT EXISTS portfolio_rafli CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Lalu masuk ke folder `portfolio-backend`:

```bash
cd portfolio-backend
php artisan storage:link
php artisan migrate --seed
php artisan serve --port=8000
```

> **Kredensial Admin Awal (ubah di `.env` sebelum production!):**
> - Email: `rflndls323@gmail.com`
> - Password default dari `.env`: `RafliAdmin@2026`

### 2. Jalankan Frontend Next.js (`portfolio-frontend`)

```bash
cd portfolio-frontend
npm run dev
```

Buka:
- Website Portofolio: `http://localhost:3000`
- Admin Dashboard: `http://localhost:3000/admin/login`

## Pengujian Otomatis

- **Backend (Laravel PHPUnit):**
  ```bash
  cd portfolio-backend
  php artisan test
  ```
- **Frontend (TypeScript Production Build & ESLint):**
  ```bash
  cd portfolio-frontend
  npm run build
  npm run lint
  ```

Lihat [DEPLOYMENT_AND_ADMIN_GUIDE.md](./DEPLOYMENT_AND_ADMIN_GUIDE.md) untuk panduan lengkap deployment ke Vercel & PHP Hosting serta panduan penggunaan Admin Dashboard.

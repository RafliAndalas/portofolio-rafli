# Panduan Deployment & Pengelolaan Admin Dashboard

Dokumen ini berisi panduan langkah demi langkah untuk:
1. **Deployment Production** (Frontend di Vercel, Backend Laravel di Hosting PHP, Database di MySQL).
2. **Pengelolaan Konten Portofolio** melalui Admin Dashboard tanpa mengubah kode program.

---

## BAGIAN A — PANDUAN DEPLOYMENT BERTAHAP

### Tahap 1: Siapkan Database MySQL Production
1. Masuk ke panel hosting (cPanel / Plesk / CloudPanel / Managed MySQL).
2. Buat database MySQL baru, misalnya: `u123456_portfolio_rafli`.
3. Buat user MySQL dan berikan hak akses **ALL PRIVILEGES** ke database tersebut. Catat:
   - `DB_HOST` (umumnya `localhost` jika di server yang sama dengan PHP, atau host remote jika terpisah)
   - `DB_PORT` (`3306`)
   - `DB_DATABASE`
   - `DB_USERNAME`
   - `DB_PASSWORD`

### Tahap 2: Deploy Backend Laravel (`portfolio-backend`) ke Hosting PHP
1. Pastikan hosting mendukung **PHP >= 8.3** dengan ekstensi: `pdo_mysql`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `json`, `fileinfo`.
2. Unggah isi folder `portfolio-backend` ke server hosting (misal via Git/SSH atau ZIP ke direktori di luar `public_html`, lalu arahkan document root domain/subdomain API seperti `https://api.domainanda.com` ke folder `portfolio-backend/public`).
3. Jalankan instalasi dependensi jika belum mengunggah `vendor/`:
   ```bash
   composer install --no-dev --optimize-autoloader
   ```
4. Buat file `.env` dari `.env.example` dan isi konfigurasi production:
   ```env
   APP_NAME="Rafli Portfolio API"
   APP_ENV=production
   APP_KEY=base64:ISI_DENGAN_HASIL_KEY_GENERATE
   APP_DEBUG=false
   APP_URL=https://api.domainanda.com
   FRONTEND_URL=https://domainanda.com,https://portfolio-rafli.vercel.app

   ADMIN_EMAIL=rflndls323@gmail.com
   ADMIN_DEFAULT_PASSWORD=GANTI_DENGAN_PASSWORD_KUAT_ANDA

   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=u123456_portfolio_rafli
   DB_USERNAME=u123456_dbuser
   DB_PASSWORD=PASSWORD_DB_ANDA
   ```
   > **Keamanan Penting:** Jangan pernah mengunggah file `.env` ke GitHub publik dan jangan menaruh kredensial database di frontend.
5. Jalankan perintah berikut di server backend:
   ```bash
   php artisan key:generate --force
   php artisan storage:link
   php artisan migrate --force
   php artisan db:seed --force
   php artisan config:cache
   php artisan route:cache
   ```
6. Pastikan SSL/HTTPS aktif pada domain API (`https://api.domainanda.com`).
7. Uji API publik melalui browser atau Postman:
   - `https://api.domainanda.com/api/projects`
   - `https://api.domainanda.com/api/profile`

### Tahap 3: Deploy Frontend Next.js (`portfolio-frontend`) ke Vercel
1. Push folder `portfolio-frontend` (atau seluruh repo dengan Root Directory diset ke `portfolio-frontend`) ke GitHub.
2. Buka [Vercel](https://vercel.com) → **Add New Project** → pilih repository Anda.
3. Pada **Root Directory**, pilih `portfolio-frontend`.
4. Tambahkan **Environment Variables** di Vercel:
   - `NEXT_PUBLIC_API_URL` = `https://api.domainanda.com` (tanpa trailing slash `/`)
   - `LARAVEL_API_URL` = `https://api.domainanda.com`
5. Klik **Deploy**.
6. Setelah mendapatkan domain Vercel (misalnya `https://rafli-portfolio.vercel.app`) atau menghubungkan custom domain Anda, pastikan domain tersebut sudah tercantum di `FRONTEND_URL` pada file `.env` Laravel backend, lalu jalankan `php artisan config:cache` di backend agar CORS mengizinkan domain frontend tersebut.

---

## BAGIAN B — PANDUAN PENGELOLAAN ADMIN DASHBOARD

Seluruh perubahan proyek, skills, pengalaman, foto profil, CV PDF, dan pesan masuk dapat dikelola langsung dari **Admin Dashboard** tanpa mengedit kode program.

### 1. Cara Login Admin
1. Buka URL tersembunyi: `https://domainanda.com/admin/login` (lokal: `http://localhost:3000/admin/login`).
2. Masukkan **Email Admin** dan **Password** yang sesuai dengan akun admin di database.
3. Klik **Masuk ke Dashboard**. Token autentikasi disimpan aman di server-side `httpOnly` cookie (tidak disimpan di `localStorage`).

### 2. Cara Menambahkan Proyek Baru
1. Pada menu sidebar kiri, klik **Projects** (`/admin/projects`).
2. Klik tombol **Tambah Proyek Baru**.
3. Isi **Nama Proyek**, **Kategori**, **Deskripsi Proyek**, **Teknologi** (pisahkan dengan koma, misal: `Flutter, Laravel, MySQL`), dan **Fitur Utama** (opsional, satu baris per fitur).
4. Jika sudah memiliki link, isi **GitHub URL** dan/atau **Live Demo URL** (kosongkan jika belum tersedia).
5. Klik **Pilih Gambar** untuk mengunggah thumbnail proyek (PNG/JPG/WEBP/SVG, maks 2MB).
6. Centang **Tandai sebagai Featured Project** jika ingin ditampilkan sebagai proyek unggulan.
7. Klik **Tambah Proyek**. Proyek langsung tampil di halaman utama portofolio.

### 3. Cara Mengubah Deskripsi, Gambar, atau Link GitHub & Live Demo
1. Buka menu **Projects** (`/admin/projects`).
2. Klik tombol **Edit** pada kartu proyek yang ingin diubah.
3. Perbarui deskripsi, teknologi, fitur, URL **GitHub Repository**, URL **Live Demo**, atau unggah gambar thumbnail baru.
4. Klik **Simpan Perubahan**.

### 4. Cara Menghapus Proyek
1. Buka menu **Projects** (`/admin/projects`).
2. Klik tombol ikon **Tempat Sampah (Hapus)** pada proyek yang ingin dihapus.
3. Konfirmasi penghapusan.

### 5. Cara Mengganti File CV (PDF)
1. Buka menu **CV (PDF)** (`/admin/cv`).
2. Klik area unggah file dan pilih file CV berformat `.pdf` (maksimal 5 MB).
3. Klik **Simpan CV PDF**.
4. Tombol **Download CV** di Navbar dan Hero Section akan otomatis mengunduh file PDF terbaru ini.

### 6. Cara Membaca & Mengelola Pesan Pengunjung
1. Buka menu **Messages** (`/admin/messages`).
2. Pesan baru ditandai dengan badge **Baru**.
3. Klik pesan di daftar sebelah kiri untuk membaca isi lengkapnya (pesan otomatis ditandai telah dibaca).
4. Anda dapat membalas langsung lewat tombol **Balas via Email** atau menghapus pesan dengan tombol **Hapus**.

### 7. Cara Mengelola Skills, Pengalaman, & Profil
- **Skills (`/admin/skills`):** Tambah skill baru beserta kategorinya, edit inline, atau hapus skill.
- **Experience (`/admin/experience`):** Tambah atau ubah riwayat **Pengalaman** (Kerja Praktik/Pekerjaan) dan **Pendidikan**.
- **Profile (`/admin/profile`):** Ubah nama, headline, bio About Me, email, WhatsApp, lokasi, URL LinkedIn, serta mengganti foto profil placeholder dengan foto asli Anda.

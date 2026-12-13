<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed Admin Account (password configurable via ADMIN_DEFAULT_PASSWORD in .env)
        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'rflndls323@gmail.com')],
            [
                'name' => 'Rafli Andalas Putra',
                'password' => Hash::make(env('ADMIN_DEFAULT_PASSWORD', 'RafliAdmin@2026')),
                'role' => 'admin',
            ]
        );

        // 2. Seed Owner Profile
        Profile::updateOrCreate(
            ['email' => 'rflndls323@gmail.com'],
            [
                'name' => 'Rafli Andalas Putra',
                'headline' => 'Information Systems Student & Aspiring Software Developer',
                'bio' => 'Saya adalah mahasiswa Sistem Informasi semester 7 di Universitas Islam Negeri Imam Bonjol Padang yang memiliki ketertarikan dalam pengembangan aplikasi web, mobile application development, database management, data mining & machine learning, serta information systems analysis. Saya senang membangun solusi digital yang fungsional, efisien, dan memberikan manfaat nyata.',
                'phone' => '087771150533',
                'location' => 'Padang, Sumatera Barat, Indonesia',
                'linkedin_url' => 'https://www.linkedin.com/in/rafli-andalas-putra-767694399',
                'cv_path' => null,
                'profile_image' => '/images/profile-placeholder.svg',
            ]
        );

        // 3. Seed Projects
        $projects = [
            [
                'title' => 'GO-SAMKEL',
                'slug' => 'go-samkel',
                'category' => 'Mobile Application Development',
                'description' => 'Aplikasi Mobile Dashboard Samsat Keliling untuk UPTD Samsat Padang, Bapenda Provinsi Sumatera Barat. Aplikasi ini dirancang untuk membantu monitoring pendapatan, transaksi pelayanan, jumlah kendaraan, serta performa lokasi Samsat Keliling melalui dashboard dan visualisasi data.',
                'features' => [
                    'Dashboard monitoring',
                    'Rekap pendapatan',
                    'Statistik kendaraan roda dua dan roda empat',
                    'Grafik pendapatan',
                    'Monitoring lokasi pelayanan',
                    'Filter data berdasarkan lokasi dan periode',
                ],
                'technologies' => ['Flutter', 'Laravel', 'PHP', 'MySQL'],
                'image' => '/images/projects/go-samkel.svg',
                'github_url' => null,
                'demo_url' => null,
                'featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Website Sekolah SDN 33 Sawahan',
                'slug' => 'website-sekolah-sdn-33-sawahan',
                'category' => 'Web Development',
                'description' => 'Website profil sekolah yang dirancang untuk menyediakan informasi sekolah, profil, kegiatan, dan informasi pendidikan kepada masyarakat.',
                'features' => [
                    'Profil sekolah',
                    'Informasi dan berita',
                    'Galeri kegiatan',
                    'Informasi pendidikan',
                    'Halaman kontak',
                ],
                'technologies' => ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
                'image' => '/images/projects/sdn-33-sawahan.svg',
                'github_url' => null,
                'demo_url' => null,
                'featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Sistem Prediksi Risiko Penyakit Diabetes',
                'slug' => 'sistem-prediksi-risiko-penyakit-diabetes',
                'category' => 'Data Mining & Machine Learning',
                'description' => 'Sistem prediksi risiko penyakit diabetes menggunakan pendekatan Data Mining dan Artificial Neural Network untuk mengolah data pasien dan menghasilkan prediksi risiko.',
                'features' => [
                    'Input data pasien',
                    'Prediksi risiko diabetes',
                    'Hasil prediksi',
                    'Riwayat prediksi',
                    'Dashboard admin',
                ],
                'technologies' => ['Python', 'Artificial Neural Network', 'Laravel', 'MySQL'],
                'image' => '/images/projects/diabetes-prediction.svg',
                'github_url' => null,
                'demo_url' => null,
                'featured' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Student Achievement Classification',
                'slug' => 'student-achievement-classification',
                'category' => 'Data Mining',
                'description' => 'Proyek klasifikasi tingkat pencapaian siswa menggunakan algoritma K-Nearest Neighbor berdasarkan beberapa indikator akademik.',
                'features' => null,
                'technologies' => ['Python', 'Google Colab', 'KNN'],
                'image' => '/images/projects/student-classification.svg',
                'github_url' => null,
                'demo_url' => null,
                'featured' => false,
                'sort_order' => 4,
            ],
            [
                'title' => 'Sistem Pemesanan Berbasis SQLite',
                'slug' => 'sistem-pemesanan-berbasis-sqlite',
                'category' => 'Database Development',
                'description' => 'Aplikasi pemesanan dengan pengelolaan data menggunakan database SQLite.',
                'features' => null,
                'technologies' => ['SQLite'],
                'image' => '/images/projects/sqlite-ordering.svg',
                'github_url' => null,
                'demo_url' => null,
                'featured' => false,
                'sort_order' => 5,
            ],
        ];

        foreach ($projects as $project) {
            Project::updateOrCreate(['slug' => $project['slug']], $project);
        }

        // 4. Seed Skills
        $skills = [
            ['name' => 'PHP', 'category' => 'Programming', 'sort_order' => 1],
            ['name' => 'JavaScript', 'category' => 'Programming', 'sort_order' => 2],
            ['name' => 'Python', 'category' => 'Programming', 'sort_order' => 3],
            ['name' => 'Dart', 'category' => 'Programming', 'sort_order' => 4],

            ['name' => 'Laravel', 'category' => 'Framework & Development', 'sort_order' => 5],
            ['name' => 'Flutter', 'category' => 'Framework & Development', 'sort_order' => 6],
            ['name' => 'Next.js', 'category' => 'Framework & Development', 'sort_order' => 7],
            ['name' => 'React', 'category' => 'Framework & Development', 'sort_order' => 8],

            ['name' => 'MySQL', 'category' => 'Database', 'sort_order' => 9],
            ['name' => 'SQLite', 'category' => 'Database', 'sort_order' => 10],

            ['name' => 'Git & GitHub', 'category' => 'Tools', 'sort_order' => 11],
            ['name' => 'Visual Studio Code', 'category' => 'Tools', 'sort_order' => 12],
            ['name' => 'Postman', 'category' => 'Tools', 'sort_order' => 13],
            ['name' => 'Google Colab', 'category' => 'Tools', 'sort_order' => 14],

            ['name' => 'Data Mining', 'category' => 'Data & Analytics', 'sort_order' => 15],
            ['name' => 'Machine Learning', 'category' => 'Data & Analytics', 'sort_order' => 16],
            ['name' => 'KNN', 'category' => 'Data & Analytics', 'sort_order' => 17],
            ['name' => 'Artificial Neural Network', 'category' => 'Data & Analytics', 'sort_order' => 18],
            ['name' => 'Data Visualization', 'category' => 'Data & Analytics', 'sort_order' => 19],
        ];

        foreach ($skills as $skill) {
            Skill::updateOrCreate(
                ['name' => $skill['name'], 'category' => $skill['category']],
                $skill
            );
        }

        // 5. Seed Experiences & Education
        $experiences = [
            [
                'type' => 'experience',
                'title' => 'Kerja Praktik – Perancangan Sistem Aplikasi Mobile Dashboard Samsat Keliling (GO-SAMKEL)',
                'organization' => 'BAPENDA Provinsi Sumatera Barat, UPTD Samsat Padang',
                'description' => 'Merancang dan mengembangkan sistem aplikasi mobile dashboard Samsat Keliling (GO-SAMKEL) untuk mendukung monitoring pendapatan, transaksi pelayanan, statistik kendaraan, serta performa lokasi layanan.',
                'start_date' => '2025',
                'end_date' => '2025',
                'is_current' => false,
                'sort_order' => 1,
            ],
            [
                'type' => 'education',
                'title' => 'S1 Sistem Informasi (Semester 7)',
                'organization' => 'Universitas Islam Negeri Imam Bonjol Padang',
                'description' => 'Menempuh pendidikan sarjana pada Program Studi Sistem Informasi dengan fokus pada pengembangan aplikasi web dan mobile, manajemen basis data, analisis sistem informasi, serta data mining dan machine learning.',
                'start_date' => '2023',
                'end_date' => null,
                'is_current' => true,
                'sort_order' => 2,
            ],
        ];

        foreach ($experiences as $exp) {
            Experience::updateOrCreate(
                ['title' => $exp['title'], 'organization' => $exp['organization']],
                $exp
            );
        }
    }
}

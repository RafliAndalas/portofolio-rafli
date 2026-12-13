<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Models\Message;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class PublicPortfolioController extends Controller
{
    public function projects(): JsonResponse
    {
        $projects = Project::orderByDesc('featured')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json([
            'data' => $projects,
        ]);
    }

    public function projectDetail(string $slug): JsonResponse
    {
        $project = Project::where('slug', $slug)->first();

        if (!$project) {
            return response()->json([
                'message' => 'Proyek tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'data' => $project,
        ]);
    }

    public function skills(): JsonResponse
    {
        $skills = Skill::orderBy('sort_order')->orderBy('id')->get();

        return response()->json([
            'data' => $skills,
        ]);
    }

    public function experiences(): JsonResponse
    {
        $experiences = Experience::orderBy('sort_order')
            ->orderByDesc('start_date')
            ->get();

        return response()->json([
            'data' => $experiences,
        ]);
    }

    public function profile(): JsonResponse
    {
        $profile = Profile::first();

        return response()->json([
            'data' => $profile,
        ]);
    }

    public function downloadCv(): StreamedResponse|JsonResponse
    {
        $profile = Profile::first();

        if (!$profile || !$profile->cv_path || !Storage::disk('public')->exists($profile->cv_path)) {
            return response()->json([
                'message' => 'File CV PDF belum tersedia saat ini. Silakan unggah melalui Admin Dashboard atau hubungi saya melalui email/WhatsApp.',
            ], 404);
        }

        return Storage::disk('public')->download(
            $profile->cv_path,
            'CV-Rafli-Andalas-Putra.pdf',
            ['Content-Type' => 'application/pdf']
        );
    }

    public function storeMessage(Request $request): JsonResponse
    {
        // Honeypot check
        if ($request->filled('website')) {
            return response()->json([
                'message' => 'Permintaan tidak valid.',
            ], 422);
        }

        // Minimum form fill time check (simple anti-bot protection)
        $startedAt = $request->input('form_started_at');
        if ($startedAt !== null && is_numeric($startedAt)) {
            if ((time() - (int) $startedAt) < 2) {
                return response()->json([
                    'message' => 'Mohon luangkan waktu sejenak sebelum mengirim pesan.',
                ], 422);
            }
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'email' => ['required', 'email', 'max:150'],
            'subject' => ['required', 'string', 'min:3', 'max:150'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
        ], [
            'name.required' => 'Nama lengkap wajib diisi.',
            'name.min' => 'Nama lengkap minimal 2 karakter.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'subject.required' => 'Subjek pesan wajib diisi.',
            'subject.min' => 'Subjek pesan minimal 3 karakter.',
            'message.required' => 'Isi pesan wajib diisi.',
            'message.min' => 'Isi pesan minimal 10 karakter.',
        ]);

        $saved = Message::create([
            'name' => strip_tags($validated['name']),
            'email' => $validated['email'],
            'subject' => strip_tags($validated['subject']),
            'message' => strip_tags($validated['message']),
            'is_read' => false,
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Pesan Anda berhasil dikirim dan tersimpan. Terima kasih telah menghubungi!',
            'data' => [
                'id' => $saved->id,
                'created_at' => $saved->created_at,
            ],
        ], 201);
    }
}

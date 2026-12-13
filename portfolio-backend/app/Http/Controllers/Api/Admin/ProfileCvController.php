<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProfileCvController extends Controller
{
    public function showProfile(): JsonResponse
    {
        $profile = Profile::first();

        return response()->json([
            'data' => $profile,
        ]);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $profile = Profile::firstOrCreate([], [
            'name' => 'Rafli Andalas Putra',
            'headline' => 'Information Systems Student & Aspiring Software Developer',
            'bio' => '',
            'email' => 'rflndls323@gmail.com',
            'phone' => '087771150533',
            'location' => 'Padang, Sumatera Barat, Indonesia',
        ]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'headline' => ['required', 'string', 'max:200'],
            'bio' => ['required', 'string', 'max:3000'],
            'email' => ['required', 'email', 'max:150'],
            'phone' => ['required', 'string', 'max:30'],
            'location' => ['required', 'string', 'max:150'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'profile_image' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        $imagePath = $profile->profile_image;
        if ($request->hasFile('profile_image')) {
            if ($profile->profile_image &&
                !str_starts_with($profile->profile_image, '/images/') &&
                Storage::disk('public')->exists($profile->profile_image)) {
                Storage::disk('public')->delete($profile->profile_image);
            }
            $imagePath = $request->file('profile_image')->store('profiles', 'public');
        }

        $profile->update([
            'name' => $validated['name'],
            'headline' => $validated['headline'],
            'bio' => $validated['bio'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'location' => $validated['location'],
            'linkedin_url' => $validated['linkedin_url'] ?? $profile->linkedin_url,
            'profile_image' => $imagePath,
        ]);

        return response()->json([
            'message' => 'Profil berhasil diperbarui.',
            'data' => $profile->fresh(),
        ]);
    }

    public function uploadCv(Request $request): JsonResponse
    {
        $request->validate([
            'cv' => ['required', 'file', 'mimes:pdf', 'max:5120'],
        ], [
            'cv.required' => 'Pilih file CV terlebih dahulu.',
            'cv.mimes' => 'File CV harus berformat PDF.',
            'cv.max' => 'Ukuran file CV maksimal 5 MB.',
        ]);

        $profile = Profile::firstOrCreate([], [
            'name' => 'Rafli Andalas Putra',
            'headline' => 'Information Systems Student & Aspiring Software Developer',
            'bio' => '',
            'email' => 'rflndls323@gmail.com',
            'phone' => '087771150533',
            'location' => 'Padang, Sumatera Barat, Indonesia',
        ]);

        if ($profile->cv_path && Storage::disk('public')->exists($profile->cv_path)) {
            Storage::disk('public')->delete($profile->cv_path);
        }

        $cvPath = $request->file('cv')->store('cv', 'public');
        $profile->update(['cv_path' => $cvPath]);

        return response()->json([
            'message' => 'File CV PDF berhasil diunggah.',
            'data' => $profile->fresh(),
        ]);
    }

    public function deleteCv(): JsonResponse
    {
        $profile = Profile::first();

        if ($profile && $profile->cv_path && Storage::disk('public')->exists($profile->cv_path)) {
            Storage::disk('public')->delete($profile->cv_path);
        }

        if ($profile) {
            $profile->update(['cv_path' => null]);
        }

        return response()->json([
            'message' => 'File CV berhasil dihapus.',
        ]);
    }
}

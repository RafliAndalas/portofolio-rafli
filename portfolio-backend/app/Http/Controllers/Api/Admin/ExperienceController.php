<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExperienceController extends Controller
{
    public function index(): JsonResponse
    {
        $experiences = Experience::orderBy('sort_order')
            ->orderByDesc('start_date')
            ->get();

        return response()->json([
            'data' => $experiences,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'in:experience,education'],
            'title' => ['required', 'string', 'max:200'],
            'organization' => ['required', 'string', 'max:200'],
            'description' => ['required', 'string', 'max:3000'],
            'start_date' => ['required', 'string', 'max:50'],
            'end_date' => ['nullable', 'string', 'max:50'],
            'is_current' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $experience = Experience::create([
            'type' => $validated['type'],
            'title' => $validated['title'],
            'organization' => $validated['organization'],
            'description' => $validated['description'],
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'] ?? null,
            'is_current' => (bool) ($validated['is_current'] ?? false),
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return response()->json([
            'message' => 'Pengalaman berhasil ditambahkan.',
            'data' => $experience,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $experience = Experience::find($id);
        if (!$experience) {
            return response()->json(['message' => 'Data tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'type' => ['required', 'in:experience,education'],
            'title' => ['required', 'string', 'max:200'],
            'organization' => ['required', 'string', 'max:200'],
            'description' => ['required', 'string', 'max:3000'],
            'start_date' => ['required', 'string', 'max:50'],
            'end_date' => ['nullable', 'string', 'max:50'],
            'is_current' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $experience->update([
            'type' => $validated['type'],
            'title' => $validated['title'],
            'organization' => $validated['organization'],
            'description' => $validated['description'],
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'] ?? null,
            'is_current' => (bool) ($validated['is_current'] ?? false),
            'sort_order' => $validated['sort_order'] ?? $experience->sort_order,
        ]);

        return response()->json([
            'message' => 'Pengalaman berhasil diperbarui.',
            'data' => $experience->fresh(),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $experience = Experience::find($id);
        if (!$experience) {
            return response()->json(['message' => 'Data tidak ditemukan.'], 404);
        }

        $experience->delete();

        return response()->json([
            'message' => 'Data pengalaman berhasil dihapus.',
        ]);
    }
}

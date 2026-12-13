<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    public function index(): JsonResponse
    {
        $skills = Skill::orderBy('sort_order')->orderBy('id')->get();

        return response()->json([
            'data' => $skills,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'category' => ['required', 'string', 'max:100'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $skill = Skill::create([
            'name' => $validated['name'],
            'category' => $validated['category'],
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return response()->json([
            'message' => 'Skill berhasil ditambahkan.',
            'data' => $skill,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $skill = Skill::find($id);
        if (!$skill) {
            return response()->json(['message' => 'Skill tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'category' => ['required', 'string', 'max:100'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $skill->update($validated);

        return response()->json([
            'message' => 'Skill berhasil diperbarui.',
            'data' => $skill->fresh(),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $skill = Skill::find($id);
        if (!$skill) {
            return response()->json(['message' => 'Skill tidak ditemukan.'], 404);
        }

        $skill->delete();

        return response()->json([
            'message' => 'Skill berhasil dihapus.',
        ]);
    }
}

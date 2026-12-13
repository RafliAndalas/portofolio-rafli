<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    public function index(): JsonResponse
    {
        $projects = Project::orderByDesc('featured')
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'data' => $projects,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'slug' => ['nullable', 'string', 'max:170'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string', 'max:5000'],
            'features' => ['nullable', 'array'],
            'features.*' => ['string', 'max:255'],
            'technologies' => ['required', 'array', 'min:1'],
            'technologies.*' => ['string', 'max:80'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'demo_url' => ['nullable', 'url', 'max:255'],
            'featured' => ['nullable', 'boolean'],
            'image' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        $slug = $this->generateUniqueSlug($validated['slug'] ?? $validated['title']);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('projects', 'public');
        }

        $project = Project::create([
            'title' => $validated['title'],
            'slug' => $slug,
            'category' => $validated['category'],
            'description' => $validated['description'],
            'features' => !empty($validated['features']) ? array_values($validated['features']) : null,
            'technologies' => array_values($validated['technologies']),
            'image' => $imagePath,
            'github_url' => $validated['github_url'] ?? null,
            'demo_url' => $validated['demo_url'] ?? null,
            'featured' => (bool) ($validated['featured'] ?? false),
        ]);

        return response()->json([
            'message' => 'Proyek berhasil ditambahkan.',
            'data' => $project,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $project = Project::find($id);
        if (!$project) {
            return response()->json(['message' => 'Proyek tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'slug' => ['nullable', 'string', 'max:170'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string', 'max:5000'],
            'features' => ['nullable', 'array'],
            'features.*' => ['string', 'max:255'],
            'technologies' => ['required', 'array', 'min:1'],
            'technologies.*' => ['string', 'max:80'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'demo_url' => ['nullable', 'url', 'max:255'],
            'featured' => ['nullable', 'boolean'],
            'image' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        $slug = $this->generateUniqueSlug(
            $validated['slug'] ?? $validated['title'],
            $project->id
        );

        $imagePath = $project->image;
        if ($request->hasFile('image')) {
            if ($project->image && !str_starts_with($project->image, '/images/') && Storage::disk('public')->exists($project->image)) {
                Storage::disk('public')->delete($project->image);
            }
            $imagePath = $request->file('image')->store('projects', 'public');
        }

        $project->update([
            'title' => $validated['title'],
            'slug' => $slug,
            'category' => $validated['category'],
            'description' => $validated['description'],
            'features' => !empty($validated['features']) ? array_values($validated['features']) : null,
            'technologies' => array_values($validated['technologies']),
            'image' => $imagePath,
            'github_url' => $validated['github_url'] ?? null,
            'demo_url' => $validated['demo_url'] ?? null,
            'featured' => (bool) ($validated['featured'] ?? false),
        ]);

        return response()->json([
            'message' => 'Proyek berhasil diperbarui.',
            'data' => $project->fresh(),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $project = Project::find($id);
        if (!$project) {
            return response()->json(['message' => 'Proyek tidak ditemukan.'], 404);
        }

        if ($project->image && !str_starts_with($project->image, '/images/') && Storage::disk('public')->exists($project->image)) {
            Storage::disk('public')->delete($project->image);
        }

        $project->delete();

        return response()->json([
            'message' => 'Proyek berhasil dihapus.',
        ]);
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source) ?: 'project';
        $slug = $base;
        $counter = 1;

        while (
            Project::where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}

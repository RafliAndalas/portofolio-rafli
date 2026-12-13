<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Project extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'description',
        'features',
        'technologies',
        'image',
        'github_url',
        'demo_url',
        'featured',
        'sort_order',
    ];

    protected $appends = ['image_url'];

    protected function casts(): array
    {
        return [
            'features' => 'array',
            'technologies' => 'array',
            'featured' => 'boolean',
        ];
    }

    public function getImageUrlAttribute(): ?string
    {
        if (!$this->image) {
            return null;
        }

        if (str_starts_with($this->image, 'http://') ||
            str_starts_with($this->image, 'https://') ||
            str_starts_with($this->image, '/images/')) {
            return $this->image;
        }

        return url(Storage::url($this->image));
    }
}

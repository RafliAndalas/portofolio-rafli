<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Profile extends Model
{
    protected $fillable = [
        'name',
        'headline',
        'bio',
        'email',
        'phone',
        'location',
        'linkedin_url',
        'cv_path',
        'profile_image',
    ];

    protected $appends = ['cv_url', 'profile_image_url'];

    public function getCvUrlAttribute(): ?string
    {
        if (!$this->cv_path || !Storage::disk('public')->exists($this->cv_path)) {
            return null;
        }

        return url('/api/cv');
    }

    public function getProfileImageUrlAttribute(): ?string
    {
        if (!$this->profile_image) {
            return '/images/profile-placeholder.svg';
        }

        if (str_starts_with($this->profile_image, 'http://') ||
            str_starts_with($this->profile_image, 'https://') ||
            str_starts_with($this->profile_image, '/images/')) {
            return $this->profile_image;
        }

        return url(Storage::url($this->profile_image));
    }
}

<?php

use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\ExperienceController;
use App\Http\Controllers\Api\Admin\MessageController;
use App\Http\Controllers\Api\Admin\ProfileCvController;
use App\Http\Controllers\Api\Admin\ProjectController;
use App\Http\Controllers\Api\Admin\SkillController;
use App\Http\Controllers\Api\PublicPortfolioController;
use Illuminate\Support\Facades\Route;

// Public Portfolio REST API
Route::middleware('throttle:api')->group(function () {
    Route::get('/projects', [PublicPortfolioController::class, 'projects']);
    Route::get('/projects/{slug}', [PublicPortfolioController::class, 'projectDetail']);
    Route::get('/skills', [PublicPortfolioController::class, 'skills']);
    Route::get('/experiences', [PublicPortfolioController::class, 'experiences']);
    Route::get('/profile', [PublicPortfolioController::class, 'profile']);
    Route::get('/cv', [PublicPortfolioController::class, 'downloadCv']);
});

Route::post('/messages', [PublicPortfolioController::class, 'storeMessage'])
    ->middleware('throttle:contact');

// Admin Authentication & Protected Management Endpoints
Route::prefix('admin')->group(function () {
    Route::post('/login', [AuthController::class, 'login'])
        ->middleware('throttle:login');

    Route::middleware(['auth:sanctum', 'admin', 'throttle:api'])->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/dashboard', [AuthController::class, 'dashboard']);

        // Projects CRUD
        Route::get('/projects', [ProjectController::class, 'index']);
        Route::post('/projects', [ProjectController::class, 'store']);
        Route::put('/projects/{id}', [ProjectController::class, 'update']);
        Route::delete('/projects/{id}', [ProjectController::class, 'destroy']);

        // Skills CRUD
        Route::get('/skills', [SkillController::class, 'index']);
        Route::post('/skills', [SkillController::class, 'store']);
        Route::put('/skills/{id}', [SkillController::class, 'update']);
        Route::delete('/skills/{id}', [SkillController::class, 'destroy']);

        // Experiences & Education CRUD
        Route::get('/experiences', [ExperienceController::class, 'index']);
        Route::post('/experiences', [ExperienceController::class, 'store']);
        Route::put('/experiences/{id}', [ExperienceController::class, 'update']);
        Route::delete('/experiences/{id}', [ExperienceController::class, 'destroy']);

        // Messages Management
        Route::get('/messages', [MessageController::class, 'index']);
        Route::get('/messages/{id}', [MessageController::class, 'show']);
        Route::put('/messages/{id}/read', [MessageController::class, 'markRead']);
        Route::delete('/messages/{id}', [MessageController::class, 'destroy']);

        // Profile & CV Management
        Route::get('/profile', [ProfileCvController::class, 'showProfile']);
        Route::put('/profile', [ProfileCvController::class, 'updateProfile']);
        Route::post('/cv', [ProfileCvController::class, 'uploadCv']);
        Route::delete('/cv', [ProfileCvController::class, 'deleteCv']);
    });
});

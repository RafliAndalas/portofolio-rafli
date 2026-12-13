<?php

namespace Tests\Feature;

use App\Models\Message;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_public_endpoints_return_seeded_portfolio_data(): void
    {
        $this->getJson('/api/profile')
            ->assertOk()
            ->assertJsonPath('data.name', 'Rafli Andalas Putra')
            ->assertJsonPath('data.linkedin_url', 'https://www.linkedin.com/in/rafli-andalas-putra-767694399');

        $this->getJson('/api/projects')
            ->assertOk()
            ->assertJsonCount(5, 'data');

        $this->getJson('/api/projects/go-samkel')
            ->assertOk()
            ->assertJsonPath('data.title', 'GO-SAMKEL');

        $this->getJson('/api/skills')
            ->assertOk()
            ->assertJsonCount(19, 'data');

        $this->getJson('/api/experiences')
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_cv_download_returns_404_when_not_uploaded(): void
    {
        $this->getJson('/api/cv')
            ->assertStatus(404)
            ->assertJsonStructure(['message']);
    }

    public function test_contact_message_validation_spam_protection_and_storage(): void
    {
        // Honeypot triggered
        $this->postJson('/api/messages', [
            'name' => 'Bot',
            'email' => 'bot@example.com',
            'subject' => 'Spam',
            'message' => 'This is an automated spam message.',
            'website' => 'https://spam.example.com',
        ])->assertStatus(422);

        // Too-fast submission check
        $this->postJson('/api/messages', [
            'name' => 'Fast Bot',
            'email' => 'fast@example.com',
            'subject' => 'Fast Spam',
            'message' => 'This message was submitted instantaneously.',
            'form_started_at' => time(),
        ])->assertStatus(422);

        // Valid submission
        $this->postJson('/api/messages', [
            'name' => 'HR Recruiter',
            'email' => 'hr@company.com',
            'subject' => 'Undangan Interview Software Developer',
            'message' => 'Halo Rafli, kami tertarik mengundang Anda untuk tahap interview.',
            'form_started_at' => time() - 10,
        ])->assertStatus(201);

        $this->assertDatabaseHas('messages', [
            'email' => 'hr@company.com',
            'is_read' => false,
        ]);
    }

    public function test_unauthenticated_and_non_admin_users_are_rejected(): void
    {
        // Unauthenticated blocked
        $this->getJson('/api/admin/dashboard')->assertStatus(401);

        // Non-admin user blocked
        $regularUser = User::create([
            'name' => 'Regular User',
            'email' => 'user@example.com',
            'password' => Hash::make('password123'),
            'role' => 'user',
        ]);
        $userToken = $regularUser->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$userToken}")
            ->getJson('/api/admin/dashboard')
            ->assertStatus(403);
    }

    public function test_admin_authentication_and_dashboard_access(): void
    {
        // Invalid credentials rejected
        $this->postJson('/api/admin/login', [
            'email' => 'rflndls323@gmail.com',
            'password' => 'wrong-password',
        ])->assertStatus(401);

        // Valid admin login
        $loginRes = $this->postJson('/api/admin/login', [
            'email' => 'rflndls323@gmail.com',
            'password' => env('ADMIN_DEFAULT_PASSWORD', 'RafliAdmin@2026'),
        ])->assertOk()
            ->assertJsonStructure(['token', 'user']);

        $token = $loginRes->json('token');

        $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/admin/dashboard')
            ->assertOk()
            ->assertJsonPath('data.total_projects', 5);
    }

    public function test_admin_crud_projects_skills_messages_and_cv(): void
    {
        Storage::fake('public');

        $loginRes = $this->postJson('/api/admin/login', [
            'email' => 'rflndls323@gmail.com',
            'password' => env('ADMIN_DEFAULT_PASSWORD', 'RafliAdmin@2026'),
        ])->assertOk();

        $headers = ['Authorization' => 'Bearer ' . $loginRes->json('token')];

        // Create Project
        $createProj = $this->withHeaders($headers)->post('/api/admin/projects', [
            'title' => 'Sistem Arsip Digital',
            'category' => 'Web Development',
            'description' => 'Aplikasi arsip dokumen berbasis web.',
            'technologies' => ['Laravel', 'MySQL'],
            'featured' => 1,
            'image' => UploadedFile::fake()->image('thumb.png', 600, 400),
        ])->assertStatus(201);

        $projectId = $createProj->json('data.id');
        $this->assertDatabaseHas('projects', ['id' => $projectId, 'title' => 'Sistem Arsip Digital']);

        // Update Project
        $this->withHeaders($headers)->putJson("/api/admin/projects/{$projectId}", [
            'title' => 'Sistem Arsip Digital v2',
            'category' => 'Web Development',
            'description' => 'Versi terbaru aplikasi arsip dokumen.',
            'technologies' => ['Laravel', 'Next.js', 'MySQL'],
            'featured' => false,
        ])->assertOk()
            ->assertJsonPath('data.title', 'Sistem Arsip Digital v2');

        // Delete Project
        $this->withHeaders($headers)->deleteJson("/api/admin/projects/{$projectId}")
            ->assertOk();
        $this->assertDatabaseMissing('projects', ['id' => $projectId]);

        // Upload & Download CV PDF
        $pdf = UploadedFile::fake()->create('cv-rafli.pdf', 120, 'application/pdf');
        $this->withHeaders($headers)->post('/api/admin/cv', [
            'cv' => $pdf,
        ])->assertOk();

        $this->get('/api/cv')
            ->assertOk()
            ->assertHeader('content-type', 'application/pdf');

        // Message read & delete
        $msg = Message::create([
            'name' => 'Tester',
            'email' => 'tester@example.com',
            'subject' => 'Hello',
            'message' => 'Pesan uji coba sistem.',
        ]);

        $this->withHeaders($headers)->putJson("/api/admin/messages/{$msg->id}/read")
            ->assertOk()
            ->assertJsonPath('data.is_read', true);

        $this->withHeaders($headers)->deleteJson("/api/admin/messages/{$msg->id}")
            ->assertOk();
        $this->assertDatabaseMissing('messages', ['id' => $msg->id]);
    }
}

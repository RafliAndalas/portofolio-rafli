<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\JsonResponse;

class MessageController extends Controller
{
    public function index(): JsonResponse
    {
        $messages = Message::orderByDesc('created_at')->get();

        return response()->json([
            'data' => $messages,
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $message = Message::find($id);
        if (!$message) {
            return response()->json(['message' => 'Pesan tidak ditemukan.'], 404);
        }

        return response()->json([
            'data' => $message,
        ]);
    }

    public function markRead(int $id): JsonResponse
    {
        $message = Message::find($id);
        if (!$message) {
            return response()->json(['message' => 'Pesan tidak ditemukan.'], 404);
        }

        $message->update(['is_read' => true]);

        return response()->json([
            'message' => 'Pesan ditandai telah dibaca.',
            'data' => $message->fresh(),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $message = Message::find($id);
        if (!$message) {
            return response()->json(['message' => 'Pesan tidak ditemukan.'], 404);
        }

        $message->delete();

        return response()->json([
            'message' => 'Pesan berhasil dihapus.',
        ]);
    }
}

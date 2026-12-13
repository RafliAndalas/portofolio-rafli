import { NextRequest, NextResponse } from "next/server";
import { getLaravelApiUrl, setAdminTokenCookie } from "@/lib/serverApi";

export async function POST(request: NextRequest) {
  try {
    const laravelApiUrl = getLaravelApiUrl();
    const body = await request.json();

    const backendResponse = await fetch(`${laravelApiUrl}/api/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await backendResponse.json().catch(() => ({}));

    if (!backendResponse.ok || !data?.token) {
      return NextResponse.json(
        {
          message:
            data?.message || "Email atau password tidak valid. Silakan periksa kembali.",
          errors: data?.errors || null,
        },
        { status: backendResponse.status || 401 }
      );
    }

    const response = NextResponse.json({
      message: data.message || "Login berhasil.",
      user: data.user,
    });

    setAdminTokenCookie(response, request, data.token);

    return response;
  } catch {
    return NextResponse.json(
      {
        message:
          "Tidak dapat terhubung ke server backend Laravel. Pastikan API backend berjalan.",
      },
      { status: 502 }
    );
  }
}

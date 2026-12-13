import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { clearAdminTokenCookie, getLaravelApiUrl } from "@/lib/serverApi";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const laravelApiUrl = getLaravelApiUrl();
    const backendResponse = await fetch(`${laravelApiUrl}/api/admin/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!backendResponse.ok) {
      const response = NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
      clearAdminTokenCookie(response, request);
      return response;
    }

    const data = await backendResponse.json();
    return NextResponse.json({
      authenticated: true,
      user: data.user || data.data || data,
    });
  } catch {
    return NextResponse.json(
      { authenticated: false, message: "Backend tidak dapat dihubungi." },
      { status: 502 }
    );
  }
}

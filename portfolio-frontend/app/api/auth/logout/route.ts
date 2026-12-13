import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { clearAdminTokenCookie, getLaravelApiUrl } from "@/lib/serverApi";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (token) {
    try {
      const laravelApiUrl = getLaravelApiUrl();
      await fetch(`${laravelApiUrl}/api/admin/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch {
      // Proceed to clear cookie even if backend is temporarily unreachable
    }
  }

  const response = NextResponse.json({ message: "Logout berhasil." });
  clearAdminTokenCookie(response, request);

  return response;
}

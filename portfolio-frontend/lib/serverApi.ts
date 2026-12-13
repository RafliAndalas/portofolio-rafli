import { NextRequest, NextResponse } from "next/server";

export function getLaravelApiUrl(): string {
  const configured = (
    process.env.LARAVEL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ""
  )
    .trim()
    .replace(/\/$/, "");

  if (configured) {
    return configured;
  }

  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:8000";
  }

  throw new Error(
    "Server API URL belum dikonfigurasi (NEXT_PUBLIC_API_URL / LARAVEL_API_URL)."
  );
}

export function isHttpsRequest(request: NextRequest): boolean {
  return (
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https"
  );
}

export function setAdminTokenCookie(
  response: NextResponse,
  request: NextRequest,
  token: string
): void {
  response.cookies.set("admin_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export function clearAdminTokenCookie(
  response: NextResponse,
  request: NextRequest
): void {
  response.cookies.set("admin_token", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });
}

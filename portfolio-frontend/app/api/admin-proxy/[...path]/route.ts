import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { clearAdminTokenCookie, getLaravelApiUrl } from "@/lib/serverApi";

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token) {
    return NextResponse.json(
      { message: "Sesi admin tidak ditemukan. Silakan login kembali." },
      { status: 401 }
    );
  }

  const { path } = await context.params;
  const subPath = path.join("/");
  const search = request.nextUrl.search || "";

  let targetUrl: string;
  try {
    targetUrl = `${getLaravelApiUrl()}/api/admin/${subPath}${search}`;
  } catch {
    return NextResponse.json(
      { message: "Konfigurasi API backend belum diatur di server." },
      { status: 502 }
    );
  }

  const headers: Record<string, string> = {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };

  let body: BodyInit | undefined;

  if (request.method !== "GET" && request.method !== "HEAD") {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      body = await request.formData();
    } else if (contentType.includes("application/json")) {
      headers["Content-Type"] = "application/json";
      body = await request.text();
    } else {
      const text = await request.text();
      if (text) {
        if (contentType) headers["Content-Type"] = contentType;
        body = text;
      }
    }
  }

  try {
    const backendResponse = await fetch(targetUrl, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });

    const respContentType = backendResponse.headers.get("content-type") || "";
    if (respContentType.includes("application/json")) {
      const json = await backendResponse.json().catch(() => ({}));
      if (backendResponse.status === 401) {
        const res = NextResponse.json(json, { status: 401 });
        clearAdminTokenCookie(res, request);
        return res;
      }
      return NextResponse.json(json, { status: backendResponse.status });
    }

    const buffer = await backendResponse.arrayBuffer();
    return new NextResponse(buffer, {
      status: backendResponse.status,
      headers: {
        "Content-Type": respContentType || "application/octet-stream",
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Gagal meneruskan permintaan ke API Laravel." },
      { status: 502 }
    );
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

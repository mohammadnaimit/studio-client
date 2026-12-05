import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

const cookieName = "studio_jwt";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/api/studio-backend",
  maxAge: 10 * 60,
};

async function proxy(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const expectedOrigin = new URL(
    process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  ).origin;
  if (request.headers.get("origin") !== expectedOrigin) {
    return NextResponse.json({ msg: "Forbidden" }, { status: 403 });
  }

  if (!(await auth.api.getSession({ headers: request.headers }))) {
    const response = NextResponse.json({ msg: "Unauthorized" }, { status: 401 });
    response.cookies.set(cookieName, "", { ...cookieOptions, maxAge: 0 });
    return response;
  }

  const { path } = await params;
  const route = path.join("/");
  const allowed =
    (request.method === "POST" &&
      (route === "add-studio" || route === "booking")) ||
    ((request.method === "PATCH" || request.method === "DELETE") &&
      /^studio\/[^/]+$/.test(route)) ||
    (request.method === "PATCH" && /^booking\/[^/]+$/.test(route));
  if (!allowed) return NextResponse.json({ msg: "Not found" }, { status: 404 });

  const backendBaseUrl =
    process.env.BACKEND_API_URL ?? process.env.NEXT_PUBLIC_API_URL;
  if (!backendBaseUrl) {
    return NextResponse.json(
      { msg: "Backend API URL is not configured" },
      { status: 500 },
    );
  }
  const backendUrl = new URL(
    path.map(encodeURIComponent).join("/"),
    `${backendBaseUrl.replace(/\/$/, "")}/`,
  );
  backendUrl.search = request.nextUrl.search;

  const body =
    request.method === "POST" || request.method === "PATCH"
      ? await request.text()
      : undefined;
  const headers = new Headers({
    "Content-Type": request.headers.get("content-type") ?? "application/json",
  });

  let token = request.cookies.get(cookieName)?.value;
  const refreshToken = async () =>
    (await auth.api.getToken({ headers: request.headers }))?.token;
  if (!token) token = await refreshToken();
  if (!token) return NextResponse.json({ msg: "Unauthorized" }, { status: 401 });

  const send = (accessToken: string) =>
    fetch(backendUrl, {
      method: request.method,
      headers: { ...Object.fromEntries(headers), authorization: `Bearer ${accessToken}` },
      body,
      cache: "no-store",
    });

  try {
    let result = await send(token);
    if (
      request.cookies.has(cookieName) &&
      (result.status === 401 || result.status === 403)
    ) {
      const refreshedToken = await refreshToken();
      if (refreshedToken) {
        token = refreshedToken;
        result = await send(token);
      }
    }

    const response = new NextResponse(result.body, {
      status: result.status,
      headers: {
        "Content-Type": result.headers.get("content-type") ?? "application/json",
      },
    });
    response.cookies.set(cookieName, token, cookieOptions);
    return response;
  } catch {
    return NextResponse.json(
      { msg: "Backend is unavailable" },
      { status: 502 },
    );
  }
}

export const POST = proxy;
export const PATCH = proxy;
export const DELETE = proxy;

import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

function secret() {
  const value = process.env.AUTH_SECRET ?? "frame-local-dev-secret-change-me-please-32b";
  return new TextEncoder().encode(value);
}

async function sessionFrom(request: NextRequest) {
  const token = request.cookies.get("frame_session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return {
      id: String(payload.sub),
      roles: (payload.roles as string[]) ?? [],
    };
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await sessionFrom(request);

  const protect = pathname.startsWith("/studio") || pathname.startsWith("/create") || pathname.startsWith("/admin");
  if (protect && !session) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/admin") && !session?.roles.includes("admin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (pathname.startsWith("/create") && !session?.roles.includes("creative")) {
    return NextResponse.redirect(new URL("/become-a-creative", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/studio", "/studio/:path*", "/create", "/create/:path*", "/admin", "/admin/:path*"],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protection des routes admin (sauf /admin-access)
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin-access")) {
    const adminCode = request.cookies.get("admin_code");
    if (!adminCode || adminCode.value !== "ok") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin-access";
      return NextResponse.redirect(url);
    }
  }

  // Protection de l'espace client ("me")
  if (pathname.startsWith("/me")) {
    const clientToken = request.cookies.get("client_token");
    if (!clientToken) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// Matcher : toutes les routes sauf fichiers statiques (_next, images, favicon, etc.)
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|logo.svg|robots.txt).*)",
  ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isDevPreview } from "./lib/dev-preview";
import { SESSION_COOKIE, verifySession } from "./lib/session-token";

// Optimistische Prüfung: Ohne gültiges Session-Cookie geht es zuerst zum Login.
export async function proxy(request: NextRequest) {
  if (isDevPreview()) return NextResponse.next();

  const { pathname } = request.nextUrl;
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  const isLoginPage = pathname === "/login";

  if (!session && !isLoginPage) {
    const loginUrl = new URL("/login", request.url);
    if (pathname !== "/") loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Alles außer Next-Interna und statischen Dateien
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)",
  ],
};

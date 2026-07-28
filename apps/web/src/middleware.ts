import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function middleware(request: NextRequest) {
  const isAuthenticated = Boolean(
    request.cookies.get("authjs.session-token") ?? request.cookies.get("__Secure-authjs.session-token")
  );
  const isLogin = request.nextUrl.pathname === "/login";

  if (!isAuthenticated && !isLogin) {
    const loginUrl = new URL("/login", request.nextUrl.origin);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthenticated && isLogin) {
    return NextResponse.redirect(new URL("/", request.nextUrl.origin));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"]
};

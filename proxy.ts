import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { APP_ROUTES, AUTH_ROUTES, PROTECTED_ROUTE_GROUPS } from "@/config/routes";
import { type Role, hasRequiredRole } from "@/domain/auth/guards";

const SESSION_COOKIE = "apni_session";

const parseRoleFromCookie = (request: NextRequest): Role => {
  const raw = request.cookies.get(SESSION_COOKIE)?.value;

  if (!raw) {
    return "guest";
  }

  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as { role?: Role };
    return parsed.role ?? "guest";
  } catch {
    return "guest";
  }
};

const redirectWithNext = (request: NextRequest, pathname: string) => {
  const url = new URL(pathname, request.url);
  url.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(url);
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = parseRoleFromCookie(request);
  const isAuthenticated = role !== "guest";

  if (AUTH_ROUTES.some((route) => pathname.startsWith(route)) && isAuthenticated) {
    return NextResponse.redirect(new URL(APP_ROUTES.postAuthHomeByRole[role], request.url));
  }

  for (const [segment, allowedRoles] of Object.entries(PROTECTED_ROUTE_GROUPS)) {
    if (pathname.startsWith(segment) && !hasRequiredRole(role, allowedRoles)) {
      if (!isAuthenticated) {
        return redirectWithNext(request, APP_ROUTES.login);
      }

      return NextResponse.redirect(new URL(`${APP_ROUTES.unauthorized}?from=${pathname}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
};

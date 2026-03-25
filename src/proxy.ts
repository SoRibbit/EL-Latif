import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { auth } from "./lib/auth";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;

  const isAdminRoute = path.startsWith("/ar/admin") || path === "/admin";
  const isAuthPage = path.includes("/admin/login");

  if (isAdminRoute && !isAuthPage) {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.redirect(new URL("/ar/admin/login", req.url));
    }
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ["/", "/(ar)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};

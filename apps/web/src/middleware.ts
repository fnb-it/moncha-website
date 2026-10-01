import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const supportedLocales = ["vi", "en"];
const defaultLocale = "vi";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if user is trying to access office page -> redirect to home
  const officeRegex = /^\/(?:(vi|en)\/)?office(?:\/.*)?$/;
  const officeMatch = pathname.match(officeRegex);
  if (officeMatch) {
    const targetLocale = officeMatch[1] || defaultLocale;
    return NextResponse.redirect(new URL(`/${targetLocale}`, request.url));
  }

  // Check if pathname already starts with a supported locale
  const pathnameHasLocale = supportedLocales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return NextResponse.next();

  // Ignore static assets, api routes, icons, and next internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/Farm") ||
    pathname.startsWith("/Content") ||
    pathname.includes(".") // e.g. favicon.ico, logo.png
  ) {
    return NextResponse.next();
  }

  // Redirect to default locale
  const redirectUrl = new URL(`/${defaultLocale}${pathname === "/" ? "" : pathname}`, request.url);
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};


import { NextRequest, NextResponse } from "next/server";

/**
 * Locale routing proxy (formerly "middleware" — renamed in Next.js 16).
 * - Prefixed paths (/ar/..., /en/...) pass through.
 * - Anything else is redirected to the preferred locale (cookie, then
 *   Accept-Language, then the store default: Arabic).
 */
const LOCALES = ["ar", "en"] as const;
const DEFAULT_LOCALE = "ar";
const COOKIE_NAME = "NEXT_LOCALE";

function detectLocale(request: NextRequest): string {
  const cookie = request.cookies.get(COOKIE_NAME)?.value;
  if (cookie && (LOCALES as readonly string[]).includes(cookie)) return cookie;

  const accept = request.headers.get("accept-language") ?? "";
  if (accept.toLowerCase().startsWith("en")) return "en";
  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) {
    // Remember the locale for the next visit.
    const current = pathname.split("/")[1];
    const response = NextResponse.next();
    if (current !== request.cookies.get(COOKIE_NAME)?.value) {
      response.cookies.set(COOKIE_NAME, current, { path: "/", maxAge: 60 * 60 * 24 * 365 });
    }
    return response;
  }

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Skip API, Next internals, and any path containing a file extension.
    "/((?!api|_next/static|_next/image|images|videos|logos|favicon.ico|.*\\..*).*)",
  ],
};

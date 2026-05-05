import { NextRequest, NextResponse } from "next/server";

const locales = ["en", "ar","tr"];

// Get the preferred locale
function getLocale(request: NextRequest): string {
  // Use the `Accept-Language` header to detect the preferred language
  const acceptLanguage = request.headers.get("accept-language");

  if (acceptLanguage) {
    const preferredLocales = acceptLanguage
      .split(",")
      .map((lang) => lang.split(";")[0].trim()); // Parse priority

    // Find the first supported locale in the preferred locales
    for (const locale of preferredLocales) {
      if (locales.includes(locale)) {
        return locale;
      }
    }
  }

  // Default locale if no match is found
  return "en";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the pathname already includes a supported locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) {
    // No need to redirect if a locale is already present
    return;
  }

  // Redirect if there is no locale in the URL
  const locale = getLocale(request);
  const newUrl = new URL(`/${locale}${pathname}`, request.url);

  return NextResponse.redirect(newUrl);
}

export const config = {
  matcher: [
    // Match all paths except for `_next`, static assets, and `public/images/*`
    // (otherwise `/images/foo.png` is redirected to `/en/images/foo.png` and 404s)
    "/((?!_next/static|_next/image|favicon.ico|images/).*)",
  ],
};

// Kept as middleware.ts (deprecated in Next 16) instead of proxy.ts: proxy runs
// on the Node.js runtime, which OpenNext for Cloudflare supports only
// experimentally, while middleware runs on the fully supported edge runtime.
import { NextRequest, NextResponse } from 'next/server';

const supportedLocales = ['en', 'es'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const parts = pathname.split('/').filter(Boolean);
  const first = parts[0];

  // `/en` is the internal target of the clean default-locale rewrite.
  if (first === 'en') return NextResponse.next();

  if (
    first &&
    /^[a-z]{2}(?:-[a-z]{2})?$/i.test(first) &&
    !supportedLocales.includes(first)
  ) {
    return NextResponse.redirect(new URL('/', request.url), 307);
  }

  if (first === 'es') return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)'],
};

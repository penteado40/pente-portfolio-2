import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_COOKIE, resolveLocale, routeLocale } from '@/i18n/locale';

export function proxy(request: NextRequest) {
  const preferred = resolveLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get('accept-language'),
  );
  const route = routeLocale(request.nextUrl.pathname, preferred);
  if (route.type === 'next') return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = route.pathname;
  if (route.type === 'rewrite') return NextResponse.rewrite(url);

  const response = NextResponse.redirect(url, route.permanent ? 308 : 307);
  // The language redirect depends on the visitor, so no cache may share it.
  if (!route.permanent) {
    response.headers.set('Vary', 'Cookie, Accept-Language');
    response.headers.set('Cache-Control', 'private, no-store');
  }
  return response;
}

export const config = {
  // Pages only: not the API, Next's own files, or anything with an extension.
  matcher: ['/((?!api/|_next/|.*\\.[^/]+$).*)'],
};

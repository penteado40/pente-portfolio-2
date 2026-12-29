export type Locale = 'en' | 'pt';

export const LOCALES: readonly Locale[] = ['en', 'pt'];

/** For `<html lang>`, hreflang and structured data. The Portuguese copy is Brazilian. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', pt: 'pt-BR' };

export const LOCALE_COOKIE = 'locale';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'pt';
}

/** The locale the language switcher offers: always the one not in use. */
export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'pt' : 'en';
}

/** A route's public path: English has no prefix, Portuguese lives under `/pt`. */
export function localePath(locale: Locale, path: string): string {
  if (locale === 'en') return path;
  return path === '/' ? '/pt' : `/pt${path}`;
}

/** The route without its locale prefix: `/pt/dev` and `/en/dev` give `/dev`. */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(en|pt)(?=\/|$)/, '') || '/';
}

/**
 * The cookie (set by the language switcher) wins. Without it, any `pt*`
 * language the browser accepts gives `pt`; everything else, including a
 * missing header (bots, link previews), gives `en`.
 */
export function resolveLocale(cookie: string | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(cookie)) return cookie;
  return acceptsPortuguese(acceptLanguage ?? '') ? 'pt' : 'en';
}

function acceptsPortuguese(acceptLanguage: string): boolean {
  return acceptLanguage.split(',').some((entry) => {
    const [tag, ...params] = entry.trim().toLowerCase().split(';');
    if (tag !== 'pt' && !tag.startsWith('pt-')) return false;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    return q === undefined || Number(q.slice(2)) > 0;
  });
}

export type LocaleRoute =
  | { type: 'next' }
  | { type: 'rewrite'; pathname: string }
  | { type: 'redirect'; pathname: string; permanent: boolean };

/**
 * What the proxy does with a page request (see docs/adr/0005). `/pt/*` always
 * renders Portuguese. An unprefixed path renders English, unless the visitor
 * prefers Portuguese. `/en/*` is internal and folds into the unprefixed URL.
 */
export function routeLocale(pathname: string, preferred: Locale): LocaleRoute {
  const [, first] = pathname.split('/');
  if (first === 'pt') return { type: 'next' };
  if (first === 'en') {
    // Next names the OG images after the internal route.
    if (pathname.includes('/opengraph-image')) return { type: 'next' };
    return { type: 'redirect', pathname: stripLocale(pathname), permanent: true };
  }
  if (preferred === 'pt') {
    return { type: 'redirect', pathname: localePath('pt', pathname), permanent: false };
  }
  return { type: 'rewrite', pathname: pathname === '/' ? '/en' : `/en${pathname}` };
}

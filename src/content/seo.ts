// Relative, not `@/`: seo.test.ts runs under plain `node --test`, which has no path aliases.
import type { Metadata } from 'next';
import { HTML_LANG, localePath, LOCALES, type Locale } from '../i18n/locale.ts';
import { PERSONAS, personaHref } from './personas.ts';

// With `www`: the domain without it redirects here (set in Vercel), and a
// canonical URL must not redirect.
export const SITE_URL = 'https://www.felipepenteado.com.br';

export const SITE_NAME = 'Felipe Penteado';

/** Every indexable route: the Hub, then the Personas. */
export const ROUTES = ['/', ...PERSONAS.map(personaHref)] as const;

export type Route = (typeof ROUTES)[number];

/** A route's `meta` section in its dictionary (`hub.json`, `audio.json`, `dev.json`). */
export type RouteMeta = { title: string; description: string };

const OG_LOCALES: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR' };

/** Matches the root layout's `title.template`. */
export function siteTitle(page: string): string {
  return `${SITE_NAME} · ${page}`;
}

/**
 * A route's hreflang alternates. `x-default` is English, the unprefixed URL
 * that also sends Portuguese speakers to `/pt`.
 */
export function languageAlternates(path: Route): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], localePath(l, path)])),
    'x-default': path,
  };
}

/** A path as an absolute URL, spelled like the canonical (the root has no trailing slash). */
export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * A route's metadata in the page's locale. The `og:image` comes from the
 * route's `opengraph-image`, and Twitter inherits title, description and
 * image from openGraph.
 */
export function routeMetadata(path: Route, meta: RouteMeta, locale: Locale): Metadata {
  const url = localePath(locale, path);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url,
      locale: OG_LOCALES[locale],
      title: siteTitle(meta.title),
      description: meta.description,
    },
  };
}

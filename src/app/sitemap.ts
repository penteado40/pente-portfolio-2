import type { MetadataRoute } from 'next';
import { absoluteUrl, languageAlternates, ROUTES } from '@/content/seo';
import { localePath, LOCALES } from '@/i18n/locale';

// One entry per route and language, each listing every language, as hreflang requires.
export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((route) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(route)).map(([lang, path]) => [lang, absoluteUrl(path)]),
    );
    return LOCALES.map((locale) => ({
      url: absoluteUrl(localePath(locale, route)),
      alternates: { languages },
    }));
  });
}

// Relative, not `@/`: jsonLd.test.ts runs under plain `node --test`, which has no path aliases.
import { HTML_LANG, localePath, type Locale } from '../i18n/locale.ts';
import type { AudioDictionary, DevDictionary, HubDictionary } from '../i18n/types';
import { links } from './links.ts';
import { personaHref, type PersonaId } from './personas.ts';
import { absoluteUrl, SITE_NAME, SITE_URL, siteTitle } from './seo.ts';

// One Person across every page and language: the shared `@id` tells search
// engines that the Hub and both Personas are about the same Felipe.
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const KNOWS_ABOUT: Record<Locale, readonly string[]> = {
  en: ['Live sound', 'FOH mixing', 'Studio mixing', 'Back-end development', 'APIs', 'Node.js', 'TypeScript', 'PostgreSQL'],
  pt: ['Som ao vivo', 'Mixagem de PA', 'Mixagem de estúdio', 'Desenvolvimento back-end', 'APIs', 'Node.js', 'TypeScript', 'PostgreSQL'],
};

function person(locale: Locale, jobTitle: string | string[]) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_NAME,
    url: SITE_URL,
    image: absoluteUrl('/photos/pente-portrait.jpg'),
    jobTitle,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cotia',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    knowsAbout: KNOWS_ABOUT[locale],
    knowsLanguage: ['pt-BR', 'en'],
    sameAs: [links.linkedin, links.github, links.instagram],
  };
}

export function hubJsonLd(locale: Locale, dict: Pick<HubDictionary, 'meta' | 'cards'>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: dict.meta.description,
        inLanguage: Object.values(HTML_LANG),
        publisher: { '@id': PERSON_ID },
      },
      person(locale, [dict.cards.audio.title, dict.cards.dev.title]),
    ],
  };
}

type PersonaDictionary = {
  meta: (AudioDictionary | DevDictionary)['meta'];
  hero: { role: string };
};

export function personaJsonLd(id: PersonaId, locale: Locale, dict: PersonaDictionary) {
  const url = absoluteUrl(localePath(locale, personaHref(id)));
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url,
    url,
    name: siteTitle(dict.meta.title),
    description: dict.meta.description,
    inLanguage: HTML_LANG[locale],
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: person(locale, dict.hero.role),
  };
}

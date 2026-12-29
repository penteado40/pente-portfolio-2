import 'server-only';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from './locale';
import type { DictionaryName } from './types';

// Loaders run on the server only; each layout passes its own slice to the
// client, so a route never ships the Hub's or another Persona's dictionary.
const common = {
  en: () => import('./en/common.json').then((m) => m.default),
  pt: () => import('./pt/common.json').then((m) => m.default),
};

const scoped = {
  hub: {
    en: () => import('./en/hub.json').then((m) => m.default),
    pt: () => import('./pt/hub.json').then((m) => m.default),
  },
  audio: {
    en: () => import('./en/audio.json').then((m) => m.default),
    pt: () => import('./pt/audio.json').then((m) => m.default),
  },
  dev: {
    en: () => import('./en/dev.json').then((m) => m.default),
    pt: () => import('./pt/dev.json').then((m) => m.default),
  },
};

/** The locale of the `[lang]` segment every page lives under. */
export async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export async function getDictionary<N extends DictionaryName>(locale: Locale, name: N) {
  const [commonDict, scopedDict] = await Promise.all([
    common[locale](),
    scoped[name][locale]() as Promise<Awaited<ReturnType<(typeof scoped)[N]['en']>>>,
  ]);
  return { ...commonDict, ...scopedDict };
}

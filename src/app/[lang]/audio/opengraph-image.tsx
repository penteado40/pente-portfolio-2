import { siteTitle } from '@/content/seo';
import { getDictionary, getLocale } from '@/i18n/dictionaries';
import { LOCALES } from '@/i18n/locale';
import { ogImage, OG_SIZE } from '@/lib/ogImage';

// Can't be translated (it is a static export), so it reads the same in both languages.
export const alt = siteTitle('Audio');
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const dict = await getDictionary(await getLocale(params), 'audio');
  return ogImage({ persona: 'audio', subtitle: dict.hero.role });
}

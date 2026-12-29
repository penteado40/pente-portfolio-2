import { SITE_NAME } from '@/content/seo';
import { getDictionary, getLocale } from '@/i18n/dictionaries';
import { LOCALES } from '@/i18n/locale';
import { ogImage, OG_SIZE } from '@/lib/ogImage';

// Can't be translated (it is a static export), so it reads the same in both languages.
export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Neutral, like the Hub: no persona gradient, just the name and the tagline.
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const dict = await getDictionary(await getLocale(params), 'hub');
  return ogImage({ subtitle: dict.intro.tagline });
}

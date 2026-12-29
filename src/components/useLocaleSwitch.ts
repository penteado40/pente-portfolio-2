'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from '@/i18n/LocaleProvider';
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localePath,
  otherLocale,
  stripLocale,
  type Locale,
} from '@/i18n/locale';

// Set before navigating: without it, the proxy would send a visitor whose
// browser prefers Portuguese straight back to `/pt`.
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

/**
 * The language switcher, the same in every top bar however it is drawn: it
 * offers the other locale, labelled "PT" or "EN", and leads to the same page
 * in that language, keeping the scroll position.
 */
export function useLocaleSwitch() {
  const { locale, dict } = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const next = otherLocale(locale);
  return {
    label: next.toUpperCase(),
    ariaLabel: dict.navbar.switchLocale,
    switchLocale: () => {
      rememberLocale(next);
      router.replace(localePath(next, stripLocale(pathname)), { scroll: false });
    },
  };
}

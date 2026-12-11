/**
 * Language helpers. English is the default language and has no URL prefix;
 * Spanish lives under /es/. Keep this in sync with `i18n` in astro.config.mjs.
 */
export const languages = { en: 'English', es: 'Español' } as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** Value for <html lang>: the copy is written in Rioplatense Spanish. */
export const htmlLang: Record<Lang, string> = { en: 'en', es: 'es-UY' };

/**
 * Value for hreflang (and the sitemap in astro.config.mjs). Generic language codes, so the
 * Spanish version is offered to every Spanish speaker, not only to users in Uruguay.
 */
export const hrefLang: Record<Lang, string> = { en: 'en', es: 'es' };

/** Value for og:locale. */
export const ogLocale: Record<Lang, string> = { en: 'en_US', es: 'es_UY' };

export function getLang(locale: string | undefined): Lang {
  return locale === 'es' ? 'es' : defaultLang;
}

/** Removes the language prefix from a pathname: "/es/apps/x/" -> "/apps/x/". */
export function stripLang(pathname: string): string {
  const stripped = pathname.replace(/^\/es(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

/** Builds the pathname of a page in a given language from its unprefixed pathname. */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Pathname of the current page in another language. */
export function translatePath(pathname: string, lang: Lang): string {
  return localizePath(stripLang(pathname), lang);
}

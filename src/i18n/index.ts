import type { Locale } from '../domain/value-objects/index.ts';
import es from './es.json';
import en from './en.json';

// Nested objects; keys are addressed as dotted paths ("hero.role").
type Dictionary = { readonly [key: string]: string | Dictionary };

const dictionaries: Record<Locale, Dictionary> = { es, en };

// Throws on a missing key so a typo fails the build instead of rendering the raw key.
export function t(locale: Locale, key: string): string {
  const value = key
    .split('.')
    .reduce<string | Dictionary | undefined>(
      (node, part) => (typeof node === 'object' ? node[part] : undefined),
      dictionaries[locale],
    );
  if (typeof value !== 'string') {
    throw new Error(`i18n: missing key "${key}" for locale "${locale}"`);
  }
  return value;
}

export function getLocaleFromUrl(url: URL): Locale {
  return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'es';
}

// Spanish is the default locale and has no prefix (see astro.config.mjs).
export function localizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'en' ? `/en${normalized}` : normalized;
}

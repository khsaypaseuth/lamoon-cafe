import type { Locale } from '@/i18n/routing';

/** A string localized into every supported language. */
export type Localized = Record<Locale, string>;

/** Helper to read a localized value with English fallback. */
export function t(value: Localized, locale: string): string {
  return (value as Record<string, string>)[locale] ?? value.en;
}

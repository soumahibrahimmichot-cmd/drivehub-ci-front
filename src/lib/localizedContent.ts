import type { AppLocale } from '@/i18n'

/**
 * Returns the English translation when available and the active locale is English,
 * otherwise falls back to the French (base) value — vehicle content is only
 * partially translated, so untranslated items must still display correctly.
 */
export function localizedField(locale: AppLocale, base: string, translated?: string | null): string
export function localizedField(locale: AppLocale, base: string | null, translated?: string | null): string | null
export function localizedField(locale: AppLocale, base: string | null, translated?: string | null): string | null {
  if (locale === 'en' && translated) return translated
  return base
}

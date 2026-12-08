import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { LOCALE_STORAGE_KEY, type AppLocale } from '@/i18n'

export function useLocale() {
  const { locale } = useI18n({ useScope: 'global' })

  const currentLocale = computed(() => locale.value as AppLocale)

  function setLocale(next: AppLocale) {
    locale.value = next
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // Stockage indisponible — le choix ne persistera pas au rechargement, sans casser le site.
    }
    document.documentElement.setAttribute('lang', next)
  }

  return { locale: currentLocale, setLocale }
}

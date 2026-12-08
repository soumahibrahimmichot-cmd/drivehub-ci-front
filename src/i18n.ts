import { createI18n } from 'vue-i18n'
import fr from '@/locales/fr.json'
import en from '@/locales/en.json'
import zh from '@/locales/zh.json'

export const LOCALE_STORAGE_KEY = 'dh_locale'
export type AppLocale = 'fr' | 'en' | 'zh'

export function detectInitialLocale(): AppLocale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
    if (stored === 'fr' || stored === 'en' || stored === 'zh') return stored
  } catch {
    // Stockage indisponible (navigation privée...) — on retombe sur la détection navigateur.
  }

  // Le mandarin n'est jamais auto-détecté depuis le navigateur : il n'est choisi
  // qu'explicitement via le sélecteur admin, pour ne pas surprendre un visiteur
  // du site public dont le navigateur serait configuré en chinois.
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'fr'
}

const i18n = createI18n({
  legacy: false,
  locale: detectInitialLocale(),
  fallbackLocale: 'fr',
  messages: { fr, en, zh },
})

export default i18n

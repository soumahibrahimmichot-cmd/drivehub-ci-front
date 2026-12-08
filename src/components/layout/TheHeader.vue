<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useWindowScroll } from '@vueuse/core'
import { CalendarCheck, Key, Menu, ShoppingCart, X } from 'lucide-vue-next'
import AnnouncementBar from './AnnouncementBar.vue'
import { useLocale } from '@/composables/useLocale'

const { t } = useI18n()
const { locale, setLocale } = useLocale()

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 8)

const isMenuOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  },
)

const navLinks = computed(() => [
  { label: t('nav.vente'), to: '/vente', icon: ShoppingCart },
  { label: t('nav.location'), to: '/location', icon: Key },
  { label: t('nav.apropos'), to: '/a-propos', icon: null },
  { label: t('nav.contact'), to: '/contact', icon: null },
])
</script>

<template>
  <AnnouncementBar />
  <header class="header" :class="{ 'is-scrolled': isScrolled }">
    <div class="header-inner">
      <RouterLink to="/" class="header-logo">DriveHub CI</RouterLink>

      <nav class="header-nav">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="header-link"
          active-class="is-active"
        >
          <component :is="link.icon" v-if="link.icon" class="h-4 w-4" />
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-3">
        <div class="header-lang-switch">
          <button
            type="button"
            class="header-lang-btn"
            :class="{ 'is-active': locale === 'fr' }"
            :aria-pressed="locale === 'fr'"
            @click="setLocale('fr')"
          >
            FR
          </button>
          <button
            type="button"
            class="header-lang-btn"
            :class="{ 'is-active': locale === 'en' }"
            :aria-pressed="locale === 'en'"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>

        <RouterLink to="/contact" class="header-appointment">
          <CalendarCheck class="h-4 w-4" />
          {{ t('nav.appointment') }}
        </RouterLink>

        <button
          type="button"
          class="header-menu-toggle"
          :aria-label="isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          @click="isMenuOpen = !isMenuOpen"
        >
          <X v-if="isMenuOpen" class="h-6 w-6" />
          <Menu v-else class="h-6 w-6" />
        </button>
      </div>
    </div>

    <Transition name="fade">
      <nav v-if="isMenuOpen" class="header-mobile-nav">
        <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to" class="header-mobile-link">
          <component :is="link.icon" v-if="link.icon" class="h-4 w-4" />
          {{ link.label }}
        </RouterLink>
        <RouterLink to="/contact" class="header-mobile-appointment">
          <CalendarCheck class="h-4 w-4" />
          {{ t('nav.appointment') }}
        </RouterLink>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: white;
  border-bottom: 1px solid transparent;
  transition: box-shadow var(--transition-base), border-color var(--transition-base);
}
.header.is-scrolled {
  box-shadow: var(--shadow-sm);
  border-bottom-color: var(--color-border);
}

.header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1rem;
  height: 4.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
@media (min-width: 640px) {
  .header-inner {
    padding-inline: 2rem;
  }
}

.header-logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-xl);
  color: var(--color-primary-700);
  letter-spacing: -0.01em;
}

.header-nav {
  display: none;
  align-items: center;
  gap: 2rem;
}
@media (min-width: 768px) {
  .header-nav {
    display: flex;
  }
}

.header-link {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}
.header-link:hover,
.header-link.is-active {
  color: var(--color-primary-700);
}

.header-lang-switch {
  display: flex;
  background: var(--color-bg-alt);
  border-radius: var(--radius-full);
  padding: 0.2rem;
}
.header-lang-btn {
  padding: 0.35rem 0.6rem;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  border-radius: var(--radius-full);
  color: var(--color-text-secondary);
  transition: background var(--transition-fast), color var(--transition-fast);
}
.header-lang-btn.is-active {
  background: var(--color-primary-700);
  color: white;
}

.header-appointment {
  display: none;
  align-items: center;
  gap: 0.5rem;
  background: var(--color-green-500);
  color: white;
  font-weight: 700;
  font-size: var(--text-xs);
  padding: 0.65rem 1.25rem;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-green);
  transition: all var(--transition-fast);
}
.header-appointment:hover {
  background: var(--color-green-600);
  transform: translateY(-1px);
}
@media (min-width: 640px) {
  .header-appointment {
    display: flex;
  }
}

.header-menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-lg);
  color: var(--color-primary-700);
  transition: background var(--transition-fast);
}
.header-menu-toggle:hover {
  background: var(--color-bg-alt);
}
@media (min-width: 768px) {
  .header-menu-toggle {
    display: none;
  }
}

.header-mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 1rem 1.25rem;
  border-top: 1px solid var(--color-border);
}
.header-mobile-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 0.75rem;
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-secondary);
}
.header-mobile-link:hover {
  background: var(--color-bg-alt);
}
.header-mobile-appointment {
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--color-green-500);
  color: white;
  font-weight: 700;
  font-size: var(--text-sm);
  padding: 0.85rem;
  border-radius: var(--radius-xl);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-fast);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

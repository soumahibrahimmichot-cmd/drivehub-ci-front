<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const STORAGE_KEY = 'dh_cookie_consent'

const isVisible = ref(false)

try {
  isVisible.value = !localStorage.getItem(STORAGE_KEY)
} catch {
  isVisible.value = false
}

function setConsent(value: 'accepted' | 'declined') {
  isVisible.value = false
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Stockage indisponible (navigation privée...) — la bannière réapparaîtra, sans casser le site.
  }
}
</script>

<template>
  <div
    v-if="isVisible"
    class="fixed inset-x-0 bottom-0 z-50 px-4 py-4 sm:px-8"
    style="background: white; border-top: 1px solid var(--color-border); box-shadow: var(--shadow-lg)"
  >
    <div class="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 sm:flex-row">
      <p class="text-sm" style="color: var(--color-text-secondary)">
        {{ t('cookieBanner.message') }}
      </p>
      <div class="flex shrink-0 gap-3">
        <button
          type="button"
          class="rounded-lg px-4 py-2 text-sm font-semibold"
          style="background: var(--color-bg-alt); color: var(--color-text-secondary)"
          @click="setConsent('declined')"
        >
          {{ t('cookieBanner.decline') }}
        </button>
        <button
          type="button"
          class="rounded-lg px-4 py-2 text-sm font-semibold text-white"
          style="background: var(--color-primary-700)"
          @click="setConsent('accepted')"
        >
          {{ t('cookieBanner.accept') }}
        </button>
      </div>
    </div>
  </div>
</template>

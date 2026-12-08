<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'

const { t } = useI18n()

defineProps<{
  eyebrow: string
  title: string
  updatedAt?: string
}>()
</script>

<template>
  <TheHeader />

  <section class="page-header">
    <div class="page-header-inner">
      <span class="t-label" style="color: var(--color-green-500)">{{ eyebrow }}</span>
      <h1 class="t-display-lg mt-1" style="color: var(--color-primary-700)">{{ title }}</h1>
      <p v-if="updatedAt" class="page-header-updated">{{ t('legal.updatedAt') }} : {{ updatedAt }}</p>
    </div>
  </section>

  <main class="legal-main">
    <div class="legal-content">
      <slot />
    </div>
  </main>

  <TheFooter />
</template>

<style scoped>
.page-header {
  background: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
  padding-block: 2rem;
}
@media (max-width: 639px) {
  .page-header {
    padding-block: 1.5rem;
  }
}
.page-header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1rem;
}
@media (min-width: 640px) {
  .page-header-inner {
    padding-inline: 2rem;
  }
}
.page-header-updated {
  margin-top: 0.75rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.legal-main {
  max-width: 820px;
  margin: 0 auto;
  padding: 2rem 1rem 3.5rem;
}
@media (min-width: 640px) {
  .legal-main {
    padding: 2.5rem 2rem 4rem;
  }
}
</style>

<style>
.legal-content h2 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--color-primary-700);
  margin-top: 2.5rem;
  margin-bottom: 0.85rem;
}
.legal-content h2:first-child {
  margin-top: 0;
}
.legal-content p {
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
  margin-bottom: 1rem;
}
.legal-content ul {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
  list-style: disc;
}
.legal-content li {
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
  margin-bottom: 0.5rem;
}
.legal-content strong {
  color: var(--color-text-primary);
  font-weight: 700;
}
.legal-content a {
  color: var(--color-primary-700);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.legal-content .legal-note {
  margin-top: 2.5rem;
  padding: 1.25rem 1.5rem;
  background: var(--color-bg-alt);
  border-radius: var(--radius-xl);
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}
</style>

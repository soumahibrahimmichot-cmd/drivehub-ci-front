<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LegalPageLayout from '@/components/layout/LegalPageLayout.vue'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => t('seo.politiqueCookies.title'),
  description: () => t('seo.politiqueCookies.description'),
})
</script>

<template>
  <LegalPageLayout :eyebrow="t('legal.eyebrow')" :title="t('legal.cookies.title')" updated-at="16 septembre 2026">
    <h2>{{ t('legal.cookies.whatTitle') }}</h2>
    <p>
      {{ t('legal.cookies.whatText') }}
    </p>

    <h2>{{ t('legal.cookies.typesTitle') }}</h2>
    <ul>
      <li><strong>{{ t('legal.cookies.essential') }}</strong> {{ t('legal.cookies.essentialText') }}</li>
      <li><strong>{{ t('legal.cookies.preference') }}</strong> {{ t('legal.cookies.preferenceText') }}</li>
      <li><strong>{{ t('legal.cookies.analytics') }}</strong> {{ t('legal.cookies.analyticsText') }}</li>
    </ul>

    <h2>{{ t('legal.cookies.manageTitle') }}</h2>
    <p>
      {{ t('legal.cookies.manageText') }}
    </p>

    <h2>{{ t('legal.cookies.retentionTitle') }}</h2>
    <p>
      {{ t('legal.cookies.retentionText') }}
    </p>

    <p class="legal-note">
      {{ t('legal.contactNote') }}
      <RouterLink to="/contact">{{ t('legal.contactPageLink') }}</RouterLink>.
    </p>
  </LegalPageLayout>
</template>

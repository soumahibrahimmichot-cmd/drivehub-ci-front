<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LegalPageLayout from '@/components/layout/LegalPageLayout.vue'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => t('seo.politiqueConfidentialite.title'),
  description: () => t('seo.politiqueConfidentialite.description'),
})
</script>

<template>
  <LegalPageLayout
    :eyebrow="t('legal.eyebrow')"
    :title="t('legal.privacy.title')"
    updated-at="16 septembre 2026"
  >
    <h2>{{ t('legal.privacy.introTitle') }}</h2>
    <p>
      {{ t('legal.privacy.introText') }}
    </p>

    <h2>{{ t('legal.privacy.collectTitle') }}</h2>
    <ul>
      <li>{{ t('legal.privacy.collectItem1') }}</li>
      <li>{{ t('legal.privacy.collectItem2') }}</li>
      <li>{{ t('legal.privacy.collectItem3') }}</li>
    </ul>

    <h2>{{ t('legal.privacy.useTitle') }}</h2>
    <p>{{ t('legal.privacy.useIntro') }}</p>
    <ul>
      <li>{{ t('legal.privacy.useItem1') }}</li>
      <li>{{ t('legal.privacy.useItem2') }}</li>
      <li>{{ t('legal.privacy.useItem3') }}</li>
      <li>{{ t('legal.privacy.useItem4') }}</li>
    </ul>

    <h2>{{ t('legal.privacy.sharingTitle') }}</h2>
    <p>
      {{ t('legal.privacy.sharingText') }}
    </p>

    <h2>{{ t('legal.privacy.retentionTitle') }}</h2>
    <p>
      {{ t('legal.privacy.retentionText') }}
    </p>

    <h2>{{ t('legal.privacy.rightsTitle') }}</h2>
    <p>
      {{ t('legal.privacy.rightsTextPrefix') }}
      <a href="mailto:contact@drivehub-ci.com">contact@drivehub-ci.com</a>.
    </p>

    <h2>{{ t('legal.privacy.securityTitle') }}</h2>
    <p>
      {{ t('legal.privacy.securityText') }}
    </p>

    <p class="legal-note">
      {{ t('legal.contactNote') }}
      <RouterLink to="/contact">{{ t('legal.contactPageLink') }}</RouterLink>.
    </p>
  </LegalPageLayout>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LegalPageLayout from '@/components/layout/LegalPageLayout.vue'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => t('seo.notrePolitique.title'),
  description: () => t('seo.notrePolitique.description'),
})
</script>

<template>
  <LegalPageLayout :eyebrow="t('legal.trustEyebrow')" :title="t('legal.policy.title')" updated-at="16 septembre 2026">
    <h2>{{ t('legal.policy.warrantyTitle') }}</h2>
    <p>
      {{ t('legal.policy.warrantyText') }}
    </p>

    <h2>{{ t('legal.policy.inspectionTitle') }}</h2>
    <p>
      {{ t('legal.policy.inspectionText') }}
    </p>

    <h2>{{ t('legal.policy.rentalTitle') }}</h2>
    <ul>
      <li>{{ t('legal.policy.rentalItem1') }}</li>
      <li>{{ t('legal.policy.rentalItem2') }}</li>
      <li>{{ t('legal.policy.rentalItem3') }}</li>
      <li>{{ t('legal.policy.rentalItem4') }}</li>
    </ul>

    <h2>{{ t('legal.policy.afterSalesTitle') }}</h2>
    <p>
      {{ t('legal.policy.afterSalesText') }}
    </p>

    <h2>{{ t('legal.policy.deliveryTitle') }}</h2>
    <p>
      {{ t('legal.policy.deliveryText') }}
    </p>

    <h2>{{ t('legal.policy.pricingTitle') }}</h2>
    <p>
      {{ t('legal.policy.pricingText') }}
    </p>

    <p class="legal-note">
      {{ t('legal.policy.contactNotePrefix') }}
      <RouterLink to="/contact">{{ t('legal.contactPageLink') }}</RouterLink>{{ t('legal.policy.contactNoteSuffix') }}
    </p>
  </LegalPageLayout>
</template>

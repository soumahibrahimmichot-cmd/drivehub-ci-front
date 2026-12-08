<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LegalPageLayout from '@/components/layout/LegalPageLayout.vue'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => t('seo.mentionsLegales.title'),
  description: () => t('seo.mentionsLegales.description'),
})
</script>

<template>
  <LegalPageLayout :eyebrow="t('legal.eyebrow')" :title="t('legal.mentions.title')" updated-at="16 septembre 2026">
    <h2>{{ t('legal.mentions.editorTitle') }}</h2>
    <p>
      {{ t('legal.mentions.editorText') }}
    </p>
    <ul>
      <li><strong>{{ t('legal.mentions.rccm') }} :</strong> CI-ABJ-2019-B-24817</li>
      <li><strong>{{ t('legal.mentions.taxId') }} :</strong> 1847293 P</li>
      <li><strong>{{ t('legal.mentions.headquarters') }} :</strong> Boulevard Latrille, Cocody, Abidjan</li>
      <li><strong>{{ t('legal.mentions.email') }} :</strong> contact@drivehub-ci.com</li>
      <li><strong>{{ t('legal.mentions.phone') }} :</strong> +225 07 08 12 34 56</li>
    </ul>

    <h2>{{ t('legal.mentions.hostingTitle') }}</h2>
    <p>
      {{ t('legal.mentions.hostingText') }}
    </p>

    <h2>{{ t('legal.mentions.ipTitle') }}</h2>
    <p>
      {{ t('legal.mentions.ipText') }}
    </p>

    <h2>{{ t('legal.mentions.liabilityTitle') }}</h2>
    <p>
      {{ t('legal.mentions.liabilityText') }}
    </p>

    <h2>{{ t('legal.mentions.linksTitle') }}</h2>
    <p>
      {{ t('legal.mentions.linksText') }}
    </p>

    <h2>{{ t('legal.mentions.lawTitle') }}</h2>
    <p>
      {{ t('legal.mentions.lawText') }}
    </p>

    <p class="legal-note">
      {{ t('legal.contactNote') }}
      <RouterLink to="/contact">{{ t('legal.contactPageLink') }}</RouterLink>.
    </p>
  </LegalPageLayout>
</template>

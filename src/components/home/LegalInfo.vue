<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { BadgeCheck, Building2, FileCheck2, MapPin, ShieldCheck } from 'lucide-vue-next'

const { t } = useI18n()

const items = computed(() => [
  {
    icon: FileCheck2,
    label: t('about.legalInfo.rccm'),
    value: 'CI-ABJ-2019-B-24817',
  },
  {
    icon: Building2,
    label: t('about.legalInfo.taxId'),
    value: '1847293 P',
  },
  {
    icon: MapPin,
    label: t('about.legalInfo.headquarters'),
    value: 'Boulevard Latrille, Cocody, Abidjan',
  },
  {
    icon: ShieldCheck,
    label: t('about.legalInfo.legalForm'),
    value: t('about.legalInfo.legalFormValue'),
  },
])
</script>

<template>
  <section class="legal-info">
    <div
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="legal-info-inner"
    >
      <div class="legal-info-panel">
        <div class="legal-info-badge">
          <BadgeCheck class="h-9 w-9" />
        </div>
        <p class="t-label" style="color: var(--color-green-400)">{{ t('about.legalInfo.eyebrow') }}</p>
        <h2 class="legal-info-title">{{ t('about.legalInfo.title') }}</h2>
        <p class="legal-info-subtitle">
          {{ t('about.legalInfo.subtitle') }}
        </p>
      </div>

      <div class="legal-info-grid">
        <div v-for="item in items" :key="item.label" class="legal-info-card">
          <component :is="item.icon" class="h-5 w-5" style="color: var(--color-primary-700)" />
          <div>
            <p class="legal-info-label">{{ item.label }}</p>
            <p class="legal-info-value">{{ item.value }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.legal-info {
  padding-block: 3.5rem;
  background: var(--color-bg-alt);
}
@media (max-width: 639px) {
  .legal-info {
    padding-block: 2.5rem;
  }
}
.legal-info-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding-inline: 1rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  border-radius: var(--radius-2xl, 1.5rem);
  overflow: hidden;
}
@media (min-width: 640px) {
  .legal-info-inner {
    padding-inline: 2rem;
  }
}
@media (min-width: 1024px) {
  .legal-info-inner {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 0;
    padding-inline: 0;
    box-shadow: var(--shadow-md);
    border-radius: var(--radius-2xl, 1.5rem);
  }
}

.legal-info-panel {
  background: linear-gradient(135deg, var(--color-primary-900), var(--color-primary-700));
  padding: 2.5rem 2rem;
  border-radius: var(--radius-2xl, 1.5rem);
}
@media (min-width: 1024px) {
  .legal-info-panel {
    border-radius: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 3rem 2.75rem;
  }
}

.legal-info-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 3.5rem;
  width: 3.5rem;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-green-400);
  margin-bottom: 1.25rem;
}

.legal-info-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.375rem, 2.2vw, 1.75rem);
  color: white;
  margin-top: 0.4rem;
  margin-bottom: 0.75rem;
}
.legal-info-subtitle {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
}

.legal-info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  background: white;
  padding: 2rem;
  border-radius: var(--radius-2xl, 1.5rem);
}
@media (min-width: 480px) {
  .legal-info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .legal-info-grid {
    border-radius: 0;
    height: 100%;
    align-content: center;
  }
}

.legal-info-card {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background: var(--color-bg-alt);
  border-radius: var(--radius-xl);
  padding: 1.1rem 1.25rem;
}
.legal-info-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin-bottom: 0.15rem;
}
.legal-info-value {
  font-weight: 700;
  font-size: 0.9375rem;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
}
</style>

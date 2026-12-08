<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useIntersectionObserver } from '@vueuse/core'
import { api } from '@/lib/api'
import { useCountUp } from '@/composables/useCountUp'

const { t } = useI18n()

const vehiclesTotal = ref(0)
const rentalsTotal = ref(0)
const brandsTotal = ref(0)

const vehiclesCounter = useCountUp(vehiclesTotal, 1800)
const rentalsCounter = useCountUp(rentalsTotal, 1800)
const brandsCounter = useCountUp(brandsTotal, 1800)

const sectionRef = ref<HTMLElement | null>(null)
const isDataLoaded = ref(false)
const isVisible = ref(false)
const hasAnimated = ref(false)

onMounted(async () => {
  try {
    const [vehiclesRes, rentalsRes, brandsRes] = await Promise.all([
      api.get('/vehicles', { params: { per_page: 1 } }),
      api.get('/rentals', { params: { per_page: 1 } }),
      api.get('/brands'),
    ])

    vehiclesTotal.value = vehiclesRes.data.meta.total
    rentalsTotal.value = rentalsRes.data.meta.total
    brandsTotal.value = brandsRes.data.data.length
  } catch {
    // Les compteurs restent à 0 si l'API est indisponible.
  } finally {
    isDataLoaded.value = true
  }
})

useIntersectionObserver(
  sectionRef,
  ([entry]) => {
    if (entry?.isIntersecting) isVisible.value = true
  },
  // Ne se déclenche que lorsque la section entre dans le tiers central de
  // l'écran, pour que le comptage soit visible et non déjà terminé.
  { threshold: 0, rootMargin: '-33% 0px -33% 0px' },
)

watch([isDataLoaded, isVisible], ([loaded, visible]) => {
  if (loaded && visible && !hasAnimated.value) {
    hasAnimated.value = true
    vehiclesCounter.start()
    rentalsCounter.start()
    brandsCounter.start()
  }
})
</script>

<template>
  <section ref="sectionRef" class="stats-bar">
    <div class="stats-bar-inner">
      <div class="stats-bar-item">
        <div class="stats-bar-value">{{ vehiclesCounter.value.value }}</div>
        <div class="stats-bar-label">{{ t('home.stats.vehicles') }}</div>
      </div>
      <div class="stats-bar-item has-divider">
        <div class="stats-bar-value">{{ rentalsCounter.value.value }}</div>
        <div class="stats-bar-label">{{ t('home.stats.rentals') }}</div>
      </div>
      <div class="stats-bar-item has-divider">
        <div class="stats-bar-value">{{ brandsCounter.value.value }}</div>
        <div class="stats-bar-label">{{ t('home.stats.brands') }}</div>
      </div>
      <div class="stats-bar-item has-divider">
        <div class="stats-bar-value">{{ t('home.stats.city') }}</div>
        <div class="stats-bar-label">{{ t('home.stats.basedIn') }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats-bar {
  background: linear-gradient(135deg, var(--color-primary-900), var(--color-primary-700));
  padding-block: 2.5rem;
}
@media (max-width: 639px) {
  .stats-bar {
    padding-block: 2rem;
  }
}
.stats-bar-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
@media (min-width: 640px) {
  .stats-bar-inner {
    padding-inline: 2rem;
    grid-template-columns: repeat(4, 1fr);
  }
}

.stats-bar-item {
  text-align: center;
  padding-inline: 0.5rem;
}
.stats-bar-item.has-divider {
  border-left: 1px solid rgba(255, 255, 255, 0.12);
}
@media (max-width: 639px) {
  .stats-bar-item:nth-child(2n + 1) {
    border-left: none;
  }
}

.stats-bar-value {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.375rem, 2.2vw, 1.875rem);
  color: white;
  font-variant-numeric: tabular-nums;
}
.stats-bar-label {
  margin-top: 0.3rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.55);
}
</style>

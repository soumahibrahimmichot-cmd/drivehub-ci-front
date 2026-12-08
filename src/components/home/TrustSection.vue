<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Clock, MapPin, ShieldCheck, Wallet } from 'lucide-vue-next'

const { t } = useI18n()

const points = computed(() => [
  { icon: ShieldCheck, text: t('home.trust.verified') },
  { icon: Wallet, text: t('home.trust.transparentPricing') },
  { icon: Clock, text: t('home.trust.fastResponse') },
  { icon: MapPin, text: t('home.trust.basedIn') },
])
</script>

<template>
  <section class="trust-strip">
    <div class="trust-strip-inner">
      <div v-for="point in points" :key="point.text" class="trust-strip-item">
        <component :is="point.icon" class="h-4 w-4" style="color: var(--color-primary-500)" />
        <span>{{ point.text }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-strip {
  background: white;
  border-block: 1px solid var(--color-border);
}
.trust-strip-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 1.1rem 1rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
@media (min-width: 640px) {
  .trust-strip-inner {
    padding-inline: 2rem;
    grid-template-columns: repeat(4, 1fr);
  }
}

.trust-strip-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  border-left: 1px solid var(--color-border);
}
.trust-strip-item:first-child {
  border-left: none;
}
@media (max-width: 639px) {
  .trust-strip-item:nth-child(2n + 1) {
    border-left: none;
  }
}
</style>

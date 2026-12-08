<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Fuel, Settings, Users } from 'lucide-vue-next'
import type { RentalVehicleListItem } from '@/types/rental'
import { useLocale } from '@/composables/useLocale'
import { localizedField } from '@/lib/localizedContent'

const { t } = useI18n()
const { locale } = useLocale()

const props = withDefaults(defineProps<{ vehicle: RentalVehicleListItem; hidePrice?: boolean }>(), {
  hidePrice: false,
})

const displayName = computed(() => localizedField(locale.value, props.vehicle.name, props.vehicle.name_en))

const isHovered = ref(false)
const imageFailed = ref(false)

function formatPrice(value: number): string {
  return new Intl.NumberFormat('fr-CI').format(value) + ' FCFA'
}
</script>

<template>
  <RouterLink
    :to="`/location/${vehicle.slug}`"
    class="vehicle-card"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="vehicle-card-media">
      <img
        v-if="vehicle.primary_image && !imageFailed"
        :src="vehicle.primary_image.url"
        :alt="vehicle.primary_image.alt_text || displayName"
        loading="lazy"
        class="vehicle-card-image"
        :class="{ 'is-hovered': isHovered }"
        @error="imageFailed = true"
      />
      <div v-else class="vehicle-card-placeholder">
        <span class="text-xs" style="color: var(--color-text-muted)">{{ t('vehicle.photoComingSoon') }}</span>
      </div>

      <div v-if="vehicle.primary_image && !imageFailed" class="vehicle-card-scrim" :class="{ 'is-hovered': isHovered }" />

      <span class="vehicle-card-badge" style="background: var(--color-green-500)">{{ t('vehicle.status.disponible') }}</span>

      <div class="vehicle-card-cta" :class="{ 'is-visible': isHovered }">
        <span class="vehicle-card-cta-button">{{ t('vehicle.bookNow') }}</span>
      </div>
    </div>

    <div class="vehicle-card-body">
      <span class="t-label" style="color: var(--color-primary-300)">{{ vehicle.brand.name }}</span>
      <h3 class="vehicle-card-title">{{ displayName }}</h3>

      <div class="vehicle-card-specs">
        <span><Users class="h-3.5 w-3.5" />{{ vehicle.seats }} {{ t('vehicle.seats') }}</span>
        <span><Fuel class="h-3.5 w-3.5" />{{ vehicle.fuel_type }}</span>
        <span><Settings class="h-3.5 w-3.5" />{{ vehicle.transmission }}</span>
      </div>

      <div v-if="!hidePrice" class="vehicle-card-footer vehicle-card-footer-split">
        <div>
          <span class="block text-xs" style="color: var(--color-text-muted)">{{ t('vehicle.from') }}</span>
          <span class="t-price">{{ formatPrice(vehicle.price_per_day) }}<span class="unit">{{ t('vehicle.perDay') }}</span></span>
        </div>
        <div v-if="vehicle.price_per_week" class="text-right">
          <span class="block text-xs" style="color: var(--color-text-muted)">{{ t('vehicle.perWeek') }}</span>
          <span class="text-sm font-semibold" style="color: var(--color-text-secondary)">
            {{ formatPrice(vehicle.price_per_week) }}
          </span>
        </div>
      </div>
      <div v-else class="vehicle-card-footer">
        <span class="vehicle-card-cta-text">{{ t('vehicle.seeDetails') }} →</span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.vehicle-card {
  display: block;
  background: var(--color-bg-card);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base), transform var(--transition-base);
}
.vehicle-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.vehicle-card-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-bg-alt);
}
.vehicle-card-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
.vehicle-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
}
.vehicle-card-image.is-hovered {
  transform: scale(1.08);
}

.vehicle-card-scrim {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 45%;
  background: linear-gradient(to top, rgba(15, 36, 86, 0.5), transparent);
  opacity: 1;
  transition: opacity var(--transition-base);
}
.vehicle-card-scrim.is-hovered {
  opacity: 0.4;
}

.vehicle-card-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  color: white;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-full);
}

.vehicle-card-cta {
  position: absolute;
  inset-inline: 0.75rem;
  bottom: 0.75rem;
  opacity: 0;
  transform: translateY(10px);
  transition: all var(--transition-base);
}
.vehicle-card-cta.is-visible {
  opacity: 1;
  transform: translateY(0);
}
.vehicle-card-cta-button {
  display: block;
  text-align: center;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  color: var(--color-primary-900);
  font-weight: 700;
  font-size: var(--text-sm);
  padding: 0.7rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.vehicle-card-body {
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.vehicle-card-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--color-text-primary);
  margin-bottom: 0.4rem;
}

.vehicle-card-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 0.75rem;
}
.vehicle-card-specs span {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.vehicle-card-footer {
  border-top: 1px solid var(--color-border);
  padding-top: 0.75rem;
}
.vehicle-card-cta-text {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-primary-700);
}
.vehicle-card-footer-split {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}
.unit {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 400;
  color: var(--color-text-muted);
  margin-left: 0.15rem;
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ChevronDown, SlidersHorizontal } from 'lucide-vue-next'
import type { Brand, Category, VehicleFiltersState } from '@/types/vehicle'

const { t } = useI18n()

const filters = defineModel<VehicleFiltersState>({ required: true })

defineProps<{ brands: Brand[]; categories: Category[] }>()

const isOpen = ref(false)

const activeCount = computed(() =>
  [filters.value.brand, filters.value.category, filters.value.fuel_type].filter(Boolean).length,
)

const fuelTypes = computed(() => [
  { value: 'essence', label: t('vehicle.fuelType.essence') },
  { value: 'diesel', label: t('vehicle.fuelType.diesel') },
  { value: 'electrique', label: t('vehicle.fuelType.electrique') },
  { value: 'hybride', label: t('vehicle.fuelType.hybride') },
])

const sortOptions = computed(() => [
  { value: 'recent', label: t('vehicleFilters.sortRecent') },
  { value: 'price_asc', label: t('vehicleFilters.sortPriceAsc') },
  { value: 'price_desc', label: t('vehicleFilters.sortPriceDesc') },
])
</script>

<template>
  <div>
    <button type="button" class="filters-toggle" @click="isOpen = !isOpen">
      <span class="filters-toggle-label">
        <SlidersHorizontal class="h-4 w-4" />
        {{ t('vehicleFilters.toggle') }}
        <span v-if="activeCount > 0" class="filters-toggle-badge">{{ activeCount }}</span>
      </span>
      <ChevronDown class="h-4 w-4 filters-toggle-chevron" :class="{ 'is-open': isOpen }" />
    </button>

    <div class="filters-bar" :class="{ 'is-open': isOpen }">
      <div class="filters-field">
        <label class="t-label" style="color: var(--color-text-muted)">{{ t('vehicleFilters.brand') }}</label>
        <select v-model="filters.brand" class="filters-select">
          <option :value="undefined">{{ t('vehicleFilters.all') }}</option>
          <option v-for="brand in brands" :key="brand.id" :value="brand.slug">{{ brand.name }}</option>
        </select>
      </div>

      <div class="filters-field">
        <label class="t-label" style="color: var(--color-text-muted)">{{ t('vehicleFilters.category') }}</label>
        <select v-model="filters.category" class="filters-select">
          <option :value="undefined">{{ t('vehicleFilters.all') }}</option>
          <option v-for="category in categories" :key="category.id" :value="category.slug">{{ category.name }}</option>
        </select>
      </div>

      <div class="filters-field">
        <label class="t-label" style="color: var(--color-text-muted)">{{ t('vehicleFilters.fuel') }}</label>
        <select v-model="filters.fuel_type" class="filters-select">
          <option :value="undefined">{{ t('vehicleFilters.allMasculine') }}</option>
          <option v-for="fuel in fuelTypes" :key="fuel.value" :value="fuel.value">{{ fuel.label }}</option>
        </select>
      </div>

      <div class="filters-field">
        <label class="t-label" style="color: var(--color-text-muted)">{{ t('vehicleFilters.sortBy') }}</label>
        <select v-model="filters.sort" class="filters-select">
          <option v-for="option in sortOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filters-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 0.85rem 1.1rem;
  font-weight: 600;
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}
.filters-toggle-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.filters-toggle-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding-inline: 0.3rem;
  border-radius: var(--radius-full);
  background: var(--color-primary-700);
  color: white;
  font-size: 0.6875rem;
  font-weight: 700;
}
.filters-toggle-chevron {
  transition: transform var(--transition-fast);
}
.filters-toggle-chevron.is-open {
  transform: rotate(180deg);
}
@media (min-width: 640px) {
  .filters-toggle {
    display: none;
  }
}

.filters-bar {
  display: none;
  flex-wrap: wrap;
  align-items: end;
  gap: 1.25rem;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 1.25rem;
  margin-top: 0.75rem;
}
.filters-bar.is-open {
  display: flex;
}
@media (max-width: 639px) {
  .filters-bar.is-open {
    flex-direction: column;
    align-items: stretch;
  }
  .filters-bar.is-open .filters-select {
    min-width: 0;
    width: 100%;
  }
}
@media (min-width: 640px) {
  .filters-bar {
    display: flex;
    margin-top: 0;
  }
}

.filters-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.filters-select {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 0.6rem 2.25rem 0.6rem 0.9rem;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
  min-width: 10rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%236b7280'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z' clip-rule='evenodd'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.65rem center;
  background-size: 1.1rem;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.filters-select:focus {
  outline: none;
  border-color: var(--color-primary-300);
  box-shadow: 0 0 0 3px var(--color-primary-100);
}
</style>

<script setup lang="ts">
import { onMounted, reactive, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'
import VehicleFilters from '@/components/vehicle/VehicleFilters.vue'
import { useBrandsAndCategories, useVehicleCatalogue } from '@/composables/useVehicles'
import { useSeo } from '@/composables/useSeo'
import type { VehicleFiltersState } from '@/types/vehicle'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

useSeo({
  title: () => t('seo.venteCatalogue.title'),
  description: () => t('seo.venteCatalogue.description'),
})

const { vehicles, meta, isLoading, error, fetch } = useVehicleCatalogue()
const { brands, categories, fetch: fetchTaxonomies } = useBrandsAndCategories()

const filters = reactive<VehicleFiltersState>({
  brand: (route.query.brand as string) || undefined,
  category: (route.query.category as string) || undefined,
  fuel_type: (route.query.fuel_type as string) || undefined,
  sort: (route.query.sort as VehicleFiltersState['sort']) || 'recent',
  page: route.query.page ? Number(route.query.page) : 1,
})

function load() {
  router.replace({ query: { ...filters, page: filters.page && filters.page > 1 ? filters.page : undefined } })
  fetch(filters)
}

function goToPage(page: number) {
  filters.page = page
  load()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(
  () => [filters.brand, filters.category, filters.fuel_type, filters.sort],
  () => {
    filters.page = 1
    load()
  },
)

onMounted(() => {
  fetchTaxonomies()
  load()
})
</script>

<template>
  <TheHeader />

  <section class="page-header">
    <div class="page-header-inner">
      <span class="t-label" style="color: var(--color-green-500)">{{ t('vente.catalogue.eyebrow') }}</span>
      <h1 class="t-display-lg mt-1" style="color: var(--color-primary-700)">{{ t('vente.catalogue.title') }}</h1>
    </div>
  </section>

  <main class="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
    <VehicleFilters v-model="filters" :brands="brands" :categories="categories" class="mb-8" />

    <p v-if="error" class="text-sm" style="color: var(--color-error)">{{ error }}</p>

    <div v-else-if="isLoading" class="py-20 text-center text-sm" style="color: var(--color-text-muted)">
      {{ t('vente.catalogue.loading') }}
    </div>

    <div v-else-if="vehicles.length === 0" class="py-20 text-center text-sm" style="color: var(--color-text-muted)">
      {{ t('vente.catalogue.empty') }}
    </div>

    <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
      <VehicleCard
        v-for="(vehicle, index) in vehicles"
        :key="vehicle.id"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 450, delay: Math.min(index * 60, 480) } }"
        :vehicle="vehicle"
      />
    </div>

    <div v-if="meta && meta.last_page > 1" class="pagination">
      <button
        v-for="page in meta.last_page"
        :key="page"
        class="pagination-item"
        :class="{ 'is-active': page === meta.current_page }"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>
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

.pagination {
  margin-top: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.pagination-item {
  height: 2.5rem;
  width: 2.5rem;
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 700;
  background: var(--color-bg-alt);
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}
.pagination-item:hover {
  background: var(--color-primary-100);
  color: var(--color-primary-700);
}
.pagination-item.is-active {
  background: var(--color-primary-700);
  color: white;
  box-shadow: var(--shadow-blue);
}
</style>

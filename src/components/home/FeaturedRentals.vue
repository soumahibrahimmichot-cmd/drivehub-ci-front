<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { register } from 'swiper/element/bundle'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { api } from '@/lib/api'
import RentalCard from '@/components/rental/RentalCard.vue'
import type { RentalVehicleListItem } from '@/types/rental'

const { t } = useI18n()

register()

const rentals = ref<RentalVehicleListItem[]>([])
const isLoading = ref(true)
const swiperEl = ref<(HTMLElement & { swiper: { slidePrev: () => void; slideNext: () => void } }) | null>(null)

onMounted(async () => {
  try {
    const { data } = await api.get<{ data: RentalVehicleListItem[] }>('/rentals/featured')
    rentals.value = data.data
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <section v-if="!isLoading && rentals.length > 0" class="featured-section" style="background: var(--color-bg-alt)">
    <div class="mx-auto max-w-[1440px] px-4 sm:px-8">
      <div class="mb-8 flex items-end justify-between">
        <div>
          <span class="t-label" style="color: var(--color-primary-300)">{{ t('home.featuredRentals.eyebrow') }}</span>
          <h2 class="t-heading mt-1" style="color: var(--color-primary-700)">
            {{ t('home.featuredRentals.title') }}
          </h2>
        </div>
        <RouterLink to="/location" class="hidden text-sm font-semibold sm:block" style="color: var(--color-primary-700)">
          {{ t('common.seeCatalogue') }} →
        </RouterLink>
      </div>

      <div class="carousel-row">
        <button
          type="button"
          class="carousel-arrow prev"
          :aria-label="t('home.featuredRentals.previous')"
          @click="swiperEl?.swiper.slidePrev()"
        >
          <ChevronLeft class="h-5 w-5" />
        </button>

        <swiper-container
          ref="swiperEl"
          slides-per-view="1.1"
          space-between="20"
          style="padding-block: 0.5rem 1.75rem"
          :breakpoints="{ 640: { slidesPerView: 2.2 }, 1024: { slidesPerView: 3.2 } }"
        >
          <swiper-slide v-for="rental in rentals" :key="rental.id">
            <RentalCard :vehicle="rental" hide-price />
          </swiper-slide>
        </swiper-container>

        <button
          type="button"
          class="carousel-arrow next"
          :aria-label="t('home.featuredRentals.next')"
          @click="swiperEl?.swiper.slideNext()"
        >
          <ChevronRight class="h-5 w-5" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.featured-section {
  padding-block: 3rem;
}
@media (max-width: 639px) {
  .featured-section {
    padding-block: 2.25rem;
  }
}

.carousel-row {
  position: relative;
}
.carousel-arrow {
  display: none;
  position: absolute;
  top: 42%;
  transform: translateY(-50%);
  z-index: 10;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-full);
  background: white;
  color: var(--color-primary-700);
  box-shadow: var(--shadow-md);
  transition: background var(--transition-fast), transform var(--transition-fast);
}
.carousel-arrow:hover {
  background: var(--color-primary-100);
  transform: translateY(-50%) scale(1.05);
}
.carousel-arrow.prev {
  left: -1.375rem;
}
.carousel-arrow.next {
  right: -1.375rem;
}
@media (min-width: 640px) {
  .carousel-arrow {
    display: flex;
  }
}
</style>

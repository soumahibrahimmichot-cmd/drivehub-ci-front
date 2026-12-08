<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { register } from 'swiper/element/bundle'
import {
  Award,
  CalendarCheck,
  FileCheck2,
  Fuel,
  IdCard,
  Palette,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
  Settings as GearIcon,
} from 'lucide-vue-next'
import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'
import ReservationForm from '@/components/rental/ReservationForm.vue'
import ImageLightbox from '@/components/ui/ImageLightbox.vue'
import VideoPlayer from '@/components/vehicle/VideoPlayer.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useRentalDetail } from '@/composables/useRentals'
import { trackEvent } from '@/lib/tracking'
import { useLocale } from '@/composables/useLocale'
import { localizedField } from '@/lib/localizedContent'
import { useSeo } from '@/composables/useSeo'
import { useCarSchema } from '@/composables/useSchemaOrg'

register()

const { t } = useI18n()
const { locale } = useLocale()
const route = useRoute()
const { rental, isLoading, notFound, fetch } = useRentalDetail()

const displayName = computed(() => (rental.value ? localizedField(locale.value, rental.value.name, rental.value.name_en) : ''))
const displayDescription = computed(() =>
  rental.value ? localizedField(locale.value, rental.value.description, rental.value.description_en) : null,
)
const displayShortDescription = computed(() =>
  rental.value ? localizedField(locale.value, rental.value.short_description, rental.value.short_description_en) : null,
)
const displayMetaTitle = computed(() =>
  rental.value ? localizedField(locale.value, rental.value.meta_title, rental.value.meta_title_en) : null,
)
const displayMetaDescription = computed(() =>
  rental.value ? localizedField(locale.value, rental.value.meta_description, rental.value.meta_description_en) : null,
)
const primaryImageUrl = computed(() => rental.value?.images.find((img) => img.is_primary)?.url ?? rental.value?.images[0]?.url)

useSeo({
  title: () => displayMetaTitle.value || displayName.value || t('seo.locationCatalogue.title'),
  description: () => displayMetaDescription.value || displayShortDescription.value || t('seo.locationCatalogue.description'),
  image: () => primaryImageUrl.value,
  type: 'product',
})

useCarSchema({
  name: () => displayName.value,
  description: () => displayShortDescription.value,
  image: () => primaryImageUrl.value,
  brand: () => rental.value?.brand.name ?? '',
  price: () => rental.value?.price_per_day ?? 0,
  availability: () => (rental.value?.is_active === false ? 'OutOfStock' : 'InStock'),
  businessFunction: 'LeaseOut',
})

watch(rental, (r) => {
  if (r) trackEvent.viewRental(r.name, r.price_per_day)
})

const activeIndex = ref(0)
const isLightboxOpen = ref(false)
const swiperEl = ref<(HTMLElement & { swiper: { slideTo: (index: number) => void } }) | null>(null)

function load() {
  fetch(route.params.slug as string)
}

watch(() => route.params.slug, load)
onMounted(load)

function openLightbox(index: number) {
  activeIndex.value = index
  isLightboxOpen.value = true
}

function goToImage(index: number) {
  activeIndex.value = index
  swiperEl.value?.swiper.slideTo(index)
}

function scrollToForm() {
  document.getElementById('reservation-form-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('fr-CI').format(value) + ' FCFA'
}
</script>

<template>
  <TheHeader />

  <main class="mx-auto max-w-[1440px] px-4 py-8 pb-28 sm:px-8 lg:pb-10">
    <div v-if="isLoading" class="py-20 text-center text-sm" style="color: var(--color-text-muted)">
      {{ t('location.show.loading') }}
    </div>

    <div v-else-if="notFound" class="py-20 text-center text-sm" style="color: var(--color-text-muted)">
      {{ t('location.show.notFound') }}
      <RouterLink to="/location" class="ml-1 font-semibold" style="color: var(--color-primary-700)">
        {{ t('location.show.backToCatalogue') }}
      </RouterLink>
    </div>

    <template v-else-if="rental">
      <nav class="breadcrumb">
        <RouterLink to="/">{{ t('location.show.home') }}</RouterLink>
        <span>/</span>
        <RouterLink to="/location">{{ t('location.show.location') }}</RouterLink>
        <span>/</span>
        <span class="breadcrumb-current">{{ displayName }}</span>
      </nav>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div
          v-motion
          :initial="{ opacity: 0, y: 16 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
          class="lg:col-span-2"
        >
          <div class="gallery-wrap">
            <swiper-container
              v-if="rental.images.length > 0"
              ref="swiperEl"
              class="cursor-zoom-in overflow-hidden rounded-2xl"
              style="box-shadow: var(--shadow-md)"
              navigation="true"
              @slidechange="(e: any) => { activeIndex = e.detail[0].activeIndex }"
            >
              <swiper-slide v-for="(image, index) in rental.images" :key="image.id">
                <img
                  :src="image.url"
                  :alt="image.alt_text || displayName"
                  class="aspect-16/10 w-full object-cover"
                  @click="openLightbox(index)"
                />
              </swiper-slide>
            </swiper-container>
            <div
              v-else
              class="flex aspect-16/10 items-center justify-center rounded-2xl text-sm"
              style="background: var(--color-bg-alt); color: var(--color-text-muted)"
            >
              {{ t('vehicle.photoComingSoon') }}
            </div>

            <span class="gallery-badge">{{ t('location.show.available') }}</span>
          </div>

          <div v-if="rental.images.length > 1" class="thumbnail-strip">
            <button
              v-for="(image, index) in rental.images"
              :key="image.id"
              type="button"
              class="thumbnail-item"
              :class="{ 'is-active': index === activeIndex }"
              @click="goToImage(index)"
            >
              <img :src="image.url" :alt="image.alt_text || displayName" />
            </button>
          </div>

          <span class="t-label mt-8 block" style="color: var(--color-primary-300)">{{ rental.brand.name }}</span>
          <h1 class="t-display-lg mt-1" style="color: var(--color-text-primary)">{{ displayName }}</h1>
          <div class="mt-3">
            <span class="t-price" style="font-size: clamp(1.5rem, 3vw, 2rem)">{{ formatPrice(rental.price_per_day) }}</span>
            <span class="text-sm font-normal" style="color: var(--color-text-muted)">{{ t('vehicle.perDay') }}</span>
          </div>

          <div class="mt-8 spec-grid">
            <div v-if="rental.year" class="spec-chip">
              <CalendarCheck class="h-4 w-4" />
              <div><span>{{ t('location.show.year') }}</span><p>{{ rental.year }}</p></div>
            </div>
            <div class="spec-chip">
              <Users class="h-4 w-4" />
              <div><span>{{ t('location.show.seats') }}</span><p>{{ rental.seats }}</p></div>
            </div>
            <div v-if="rental.fuel_type" class="spec-chip">
              <Fuel class="h-4 w-4" />
              <div><span>{{ t('location.show.fuel') }}</span><p class="capitalize">{{ rental.fuel_type }}</p></div>
            </div>
            <div v-if="rental.transmission" class="spec-chip">
              <GearIcon class="h-4 w-4" />
              <div><span>{{ t('location.show.transmission') }}</span><p class="capitalize">{{ rental.transmission }}</p></div>
            </div>
            <div v-if="rental.color" class="spec-chip">
              <Palette class="h-4 w-4" />
              <div><span>{{ t('location.show.color') }}</span><p class="capitalize">{{ rental.color }}</p></div>
            </div>
            <div class="spec-chip">
              <IdCard class="h-4 w-4" />
              <div><span>{{ t('location.show.minAge') }}</span><p>{{ rental.min_age }} {{ t('location.show.years') }}</p></div>
            </div>
          </div>

          <div class="trust-strip">
            <div class="trust-strip-item">
              <ShieldCheck class="h-4 w-4" />
              {{ t('location.show.inspected') }}
            </div>
            <div class="trust-strip-item">
              <FileCheck2 class="h-4 w-4" />
              {{ t('location.show.historyVerified') }}
            </div>
            <div class="trust-strip-item">
              <Award class="h-4 w-4" />
              {{ t('location.show.assistanceIncluded') }}
            </div>
          </div>

          <div class="mobile-inline-cta">
            <BaseButton class="w-full" variant="secondary" size="lg" @click="scrollToForm">
              {{ t('location.show.bookVehicle') }}
            </BaseButton>
          </div>

          <div v-if="rental.video_url" class="content-card mt-10">
            <h2 class="section-heading"><PlayCircle class="h-5 w-5" />{{ t('location.show.video') }}</h2>
            <VideoPlayer :url="rental.video_url" :title="displayName" />
          </div>

          <div v-if="displayDescription" class="content-card mt-6" :class="{ 'mt-10': !rental.video_url }">
            <h2 class="section-heading"><FileCheck2 class="h-5 w-5" />{{ t('location.show.description') }}</h2>
            <p class="whitespace-pre-line text-sm leading-relaxed" style="color: var(--color-text-secondary)">
              {{ displayDescription }}
            </p>
          </div>

          <div v-if="rental.features.length > 0" class="content-card mt-6">
            <h2 class="section-heading"><Sparkles class="h-5 w-5" />{{ t('location.show.features') }}</h2>
            <div class="flex flex-wrap gap-2">
              <span v-for="feature in rental.features" :key="feature" class="feature-pill">
                <Zap class="h-3.5 w-3.5" />
                {{ feature }}
              </span>
            </div>
          </div>

          <div class="content-card mt-6">
            <h2 class="section-heading"><CalendarCheck class="h-5 w-5" />{{ t('location.show.conditionsTitle') }}</h2>
            <ul class="space-y-1.5 text-sm" style="color: var(--color-text-secondary)">
              <li>• {{ t('location.show.minDuration') }} : {{ rental.min_rental_days }} {{ t('location.show.days') }}</li>
              <li v-if="rental.included_km_per_day">• {{ rental.included_km_per_day }} {{ t('location.show.kmIncluded') }}</li>
              <li v-if="rental.requires_driver_license">• {{ t('location.show.licenseRequired') }}</li>
              <li v-if="rental.conditions">• {{ rental.conditions }}</li>
            </ul>
          </div>
        </div>

        <div
          id="reservation-form-anchor"
          v-motion
          :initial="{ opacity: 0, y: 16 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 120 } }"
          class="lg:sticky lg:top-24 lg:self-start"
        >
          <ReservationForm :vehicle="rental" />
          <div class="trust-mini">
            <div><ShieldCheck class="h-4 w-4" style="color: var(--color-green-500)" /> {{ t('location.show.verified') }}</div>
            <div><CalendarCheck class="h-4 w-4" style="color: var(--color-primary-500)" /> {{ t('location.show.quickConfirmation') }}</div>
          </div>
        </div>
      </div>
    </template>

    <ImageLightbox
      v-if="isLightboxOpen && rental"
      :images="rental.images"
      :start-index="activeIndex"
      @close="isLightboxOpen = false"
    />

    <div v-if="rental" class="mobile-cta">
      <div>
        <p class="mobile-cta-label">{{ t('location.show.from') }}</p>
        <p class="mobile-cta-price">{{ formatPrice(rental.price_per_day) }}<span>{{ t('vehicle.perDay') }}</span></p>
      </div>
      <button type="button" class="mobile-cta-button" @click="scrollToForm">
        <CalendarCheck class="h-4 w-4" />
        {{ t('location.show.book') }}
      </button>
    </div>
  </main>

  <TheFooter />
</template>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}
.breadcrumb a {
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}
.breadcrumb a:hover {
  color: var(--color-primary-700);
}
.breadcrumb-current {
  color: var(--color-text-primary);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gallery-wrap {
  position: relative;
}
.gallery-badge {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  z-index: 2;
  background: var(--color-primary-700);
  color: white;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.4rem 0.8rem;
  border-radius: var(--radius-full);
}

.spec-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}
@media (min-width: 640px) {
  .spec-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
.spec-chip {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
  padding: 0.85rem 1rem;
  color: var(--color-primary-500);
}
.spec-chip span {
  display: block;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-bottom: 0.1rem;
}
.spec-chip p {
  font-weight: 700;
  color: var(--color-text-primary);
  font-size: 0.875rem;
}

.content-card {
  background: var(--color-bg-alt);
  border-radius: var(--radius-xl);
  padding: 1.5rem;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-xl);
  color: var(--color-primary-700);
  margin-bottom: 0.85rem;
}

.trust-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}
.trust-strip-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-green-600);
}

.feature-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  padding: 0.4rem 0.85rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-primary-700);
}

.trust-mini {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 1rem 1.25rem;
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
}
.trust-mini div {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.thumbnail-strip {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.6rem;
  margin-top: 0.75rem;
}
.thumbnail-item {
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 2px solid transparent;
  opacity: 0.6;
  transition: opacity var(--transition-fast), border-color var(--transition-fast);
}
.thumbnail-item.is-active {
  opacity: 1;
  border-color: var(--color-primary-500);
}
.thumbnail-item:hover {
  opacity: 1;
}
.thumbnail-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mobile-cta {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  background: white;
  border-top: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  padding: 0.85rem 1.25rem;
}
.mobile-inline-cta {
  display: block;
  margin-top: 2rem;
}
@media (min-width: 640px) {
  .mobile-cta,
  .mobile-inline-cta {
    display: none;
  }
}
.mobile-cta-label {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}
.mobile-cta-price {
  font-family: var(--font-display);
  font-weight: 800;
  color: var(--color-gold-dark);
  font-size: 1rem;
}
.mobile-cta-price span {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}
.mobile-cta-button {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: var(--color-primary-700);
  color: white;
  font-weight: 700;
  font-size: 0.8125rem;
  padding: 0.75rem 1.1rem;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-blue);
}
</style>

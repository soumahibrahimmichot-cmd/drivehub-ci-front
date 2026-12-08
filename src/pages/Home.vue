<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useSeo } from '@/composables/useSeo'
import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import StatsBar from '@/components/home/StatsBar.vue'
import FeaturedVehicles from '@/components/home/FeaturedVehicles.vue'
import FeaturedRentals from '@/components/home/FeaturedRentals.vue'
import TrustSection from '@/components/home/TrustSection.vue'
import CategoryGrid from '@/components/home/CategoryGrid.vue'
import CompanyStory from '@/components/home/CompanyStory.vue'
import CTASection from '@/components/home/CTASection.vue'
import BrandsStrip from '@/components/home/BrandsStrip.vue'

const { t } = useI18n()

useSeo({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
})
</script>

<template>
  <TheHeader />

  <main>
    <HeroSection />
    <TrustSection />
    <BrandsStrip />
    <FeaturedVehicles v-motion :initial="{ opacity: 0, y: 30 }" :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }" />
    <CategoryGrid v-motion :initial="{ opacity: 0, y: 30 }" :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }" />
    <FeaturedRentals v-motion :initial="{ opacity: 0, y: 30 }" :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }" />
    <StatsBar />
    <CompanyStory v-motion :initial="{ opacity: 0, y: 30 }" :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }" />
    <CTASection v-motion :initial="{ opacity: 0, y: 20 }" :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }" />
  </main>

  <TheFooter />
</template>

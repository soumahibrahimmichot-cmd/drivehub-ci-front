<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowRight, ShieldCheck } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()

const storyImage = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&h=700&fit=crop&q=75&auto=format'
</script>

<template>
  <section class="company-story">
    <div class="company-story-inner">
      <div class="company-story-image-wrap">
        <img :src="storyImage" alt="Showroom DriveHub CI" class="company-story-image" />
        <div class="company-story-badge">
          <ShieldCheck class="h-5 w-5" style="color: var(--color-green-500)" />
          <div>
            <p class="company-story-badge-title">{{ t('home.companyStory.badgeTitle') }}</p>
            <p class="company-story-badge-sub">{{ t('home.companyStory.badgeSub') }}</p>
          </div>
        </div>
      </div>

      <div class="company-story-content">
        <p class="t-label" style="color: var(--color-green-600)">{{ t('home.companyStory.eyebrow') }}</p>
        <h2 class="t-display-lg" style="color: var(--color-primary-700); margin-top: 0.4rem; margin-bottom: 1.1rem">
          {{ t('home.companyStory.title') }}
        </h2>
        <p class="company-story-text">
          {{ t('home.companyStory.paragraph1') }}
        </p>
        <p class="company-story-text">
          {{ t('home.companyStory.paragraph2') }}
        </p>
        <RouterLink to="/a-propos">
          <BaseButton variant="ghost" size="md">
            {{ t('home.companyStory.cta') }}
            <ArrowRight class="h-4 w-4" />
          </BaseButton>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.company-story {
  padding-block: 3rem;
  background: var(--color-bg);
}
@media (max-width: 639px) {
  .company-story {
    padding-block: 2.25rem;
  }
}
.company-story-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
}
@media (min-width: 640px) {
  .company-story-inner {
    padding-inline: 2rem;
  }
}
@media (min-width: 1024px) {
  .company-story-inner {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    padding-inline: 4rem;
  }
}

.company-story-image-wrap {
  position: relative;
}
.company-story-image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
}
.company-story-badge {
  position: absolute;
  left: 1.25rem;
  bottom: -1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: white;
  padding: 0.9rem 1.1rem;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}
.company-story-badge-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text-primary);
}
.company-story-badge-sub {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.company-story-text {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
  margin-bottom: 1.1rem;
}
</style>

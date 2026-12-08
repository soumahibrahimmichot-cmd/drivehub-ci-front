<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Key, ShoppingCart } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()

const heroImage = 'https://images.unsplash.com/photo-1739167378790-836fc651869c?w=1600&h=900&fit=crop&q=80&auto=format'
</script>

<template>
  <section class="hero">
    <div class="hero-media">
      <img :src="heroImage" alt="" class="hero-image" fetchpriority="high" loading="eager" />
      <div class="hero-scrim" />
    </div>

    <div class="hero-content">
      <h1
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="t-display-xl hero-title"
      >
        {{ t('home.hero.titleLine1') }}<br />
        <span class="hero-title-accent">{{ t('home.hero.titleAccent') }}</span>
      </h1>

      <p
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 150 } }"
        class="hero-subtitle"
      >
        {{ t('home.hero.subtitle') }}
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 300 } }"
        class="hero-actions"
      >
        <RouterLink to="/vente">
          <BaseButton variant="secondary" size="lg">
            <ShoppingCart class="h-4 w-4" />
            {{ t('home.hero.ctaVente') }}
          </BaseButton>
        </RouterLink>
        <RouterLink to="/location">
          <BaseButton variant="outline" size="lg">
            <Key class="h-4 w-4" />
            {{ t('home.hero.ctaLocation') }}
          </BaseButton>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  width: 100%;
  min-height: 560px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--color-primary-900);
}

.hero-media {
  position: absolute;
  inset: 0;
}
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 65%;
}
.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    rgba(15, 36, 86, 0.94) 0%,
    rgba(15, 36, 86, 0.82) 32%,
    rgba(15, 36, 86, 0.45) 62%,
    rgba(15, 36, 86, 0.25) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 4rem 1rem;
}
@media (min-width: 640px) {
  .hero-content {
    padding-inline: 2rem;
  }
}
@media (min-width: 1024px) {
  .hero-content {
    padding-inline: 4rem;
  }
}

.hero-title {
  color: white;
  margin-bottom: 1.1rem;
  max-width: 38rem;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.25);
}
.hero-title-accent {
  color: var(--color-gold);
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
  max-width: 30rem;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}
</style>

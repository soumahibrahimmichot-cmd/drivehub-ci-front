<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  CalendarCheck,
  Car,
  Handshake,
  MessageCircle,
  PhoneCall,
  Quote,
  Search,
  Star,
} from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'
import TrustSection from '@/components/home/TrustSection.vue'
import LegalInfo from '@/components/home/LegalInfo.vue'
import CTASection from '@/components/home/CTASection.vue'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => t('seo.aPropos.title'),
  description: () => t('seo.aPropos.description'),
})

const values = computed(() => [
  { title: t('about.values.confiance.title'), description: t('about.values.confiance.description') },
  { title: t('about.values.proximite.title'), description: t('about.values.proximite.description') },
  { title: t('about.values.transparence.title'), description: t('about.values.transparence.description') },
  { title: t('about.values.reactivite.title'), description: t('about.values.reactivite.description') },
  { title: t('about.values.qualite.title'), description: t('about.values.qualite.description') },
  { title: t('about.values.ancrageLocal.title'), description: t('about.values.ancrageLocal.description') },
])

const steps = computed(() => [
  { icon: Search, title: t('about.process.parcourez.title'), description: t('about.process.parcourez.description') },
  { icon: MessageCircle, title: t('about.process.contactezNous.title'), description: t('about.process.contactezNous.description') },
  { icon: Handshake, title: t('about.process.echangezValidez.title'), description: t('about.process.echangezValidez.description') },
  { icon: Car, title: t('about.process.prenezLaRoute.title'), description: t('about.process.prenezLaRoute.description') },
])

const testimonials = computed(() => [
  { name: t('about.testimonials.kouadio.name'), role: t('about.testimonials.kouadio.role'), quote: t('about.testimonials.kouadio.quote') },
  { name: t('about.testimonials.fatou.name'), role: t('about.testimonials.fatou.role'), quote: t('about.testimonials.fatou.quote') },
  { name: t('about.testimonials.yao.name'), role: t('about.testimonials.yao.role'), quote: t('about.testimonials.yao.quote') },
])
</script>

<template>
  <TheHeader />

  <main>
    <section class="about-hero">
      <div class="about-hero-media">
        <img
          src="https://images.unsplash.com/photo-1586016413664-864c0dd76f53?w=1600&h=800&fit=crop&q=75&auto=format"
          alt=""
          class="about-hero-image"
        />
        <div class="about-hero-scrim" />
      </div>
      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="about-hero-content"
      >
        <span class="t-label" style="color: var(--color-green-400)">{{ t('about.hero.eyebrow') }}</span>
        <h1 class="t-display-lg mt-2 mb-6 text-white">{{ t('about.hero.title') }}</h1>
        <p class="about-hero-text">
          {{ t('about.hero.text') }}
        </p>
        <div class="about-hero-actions">
          <RouterLink to="/vente" class="about-hero-primary">{{ t('about.hero.ctaCatalogue') }}</RouterLink>
          <RouterLink to="/contact" class="about-hero-secondary">
            <PhoneCall class="h-4 w-4" /> {{ t('about.hero.ctaContact') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <TrustSection />

    <section
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="values-section"
    >
      <div class="mx-auto max-w-[1440px] px-4 sm:px-8">
        <p class="t-label" style="color: var(--color-green-600); text-align: center">{{ t('about.values.eyebrow') }}</p>
        <h2 class="t-display-lg section-title">{{ t('about.values.title') }}</h2>
        <p class="section-subtitle">
          {{ t('about.values.subtitle') }}
        </p>
        <div class="values-list">
          <div v-for="(value, index) in values" :key="value.title" class="value-row">
            <span class="value-index">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3 class="value-title">{{ value.title }}</h3>
            <p class="value-description">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="mid-cta"
    >
      <div class="mid-cta-inner">
        <div>
          <p class="t-label" style="color: var(--color-green-300)">{{ t('about.midCta.eyebrow') }}</p>
          <h2 class="mid-cta-title">{{ t('about.midCta.title') }}</h2>
          <p class="mid-cta-text">
            {{ t('about.midCta.text') }}
          </p>
        </div>
        <div class="mid-cta-actions">
          <RouterLink to="/vente" class="mid-cta-btn-primary">
            <Car class="h-4 w-4" /> {{ t('about.midCta.ctaVente') }}
          </RouterLink>
          <RouterLink to="/contact" class="mid-cta-btn-secondary">
            <CalendarCheck class="h-4 w-4" /> {{ t('about.midCta.ctaContact') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <section
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="process-section"
    >
      <div class="mx-auto max-w-[1440px] px-4 sm:px-8">
        <p class="t-label" style="color: var(--color-green-600); text-align: center">{{ t('about.process.eyebrow') }}</p>
        <h2 class="t-display-lg section-title">{{ t('about.process.title') }}</h2>
        <p class="section-subtitle">{{ t('about.process.subtitle') }}</p>
        <div class="process-grid">
          <div v-for="(step, index) in steps" :key="step.title" class="process-card">
            <span class="process-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <div class="process-icon">
              <component :is="step.icon" class="h-6 w-6" />
            </div>
            <h3 class="process-title">{{ step.title }}</h3>
            <p class="process-description">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="testimonials-section"
    >
      <div class="mx-auto max-w-[1440px] px-4 sm:px-8">
        <p class="t-label" style="color: var(--color-green-400); text-align: center">{{ t('about.testimonials.eyebrow') }}</p>
        <h2 class="t-display-lg section-title section-title-light">{{ t('about.testimonials.title') }}</h2>
        <div class="testimonials-grid">
          <div v-for="testimonial in testimonials" :key="testimonial.name" class="testimonial-card">
            <Quote class="h-6 w-6" style="color: var(--color-green-500)" />
            <div class="testimonial-stars">
              <Star v-for="i in 5" :key="i" class="h-3.5 w-3.5" fill="currentColor" style="color: var(--color-gold)" />
            </div>
            <p class="testimonial-quote">{{ testimonial.quote }}</p>
            <div class="testimonial-author">
              <p class="testimonial-name">{{ testimonial.name }}</p>
              <p class="testimonial-role">{{ testimonial.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <LegalInfo />

    <CTASection />
  </main>

  <TheFooter />
</template>

<style scoped>
.about-hero {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: 460px;
}
@media (max-width: 639px) {
  .about-hero {
    min-height: 380px;
  }
}
.about-hero-media {
  position: absolute;
  inset: 0;
}
.about-hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.about-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, rgba(15, 36, 86, 0.94) 0%, rgba(15, 36, 86, 0.85) 45%, rgba(15, 36, 86, 0.55) 100%);
}
.about-hero-content {
  position: relative;
  z-index: 1;
  max-width: 700px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  text-align: center;
}
@media (max-width: 639px) {
  .about-hero-content {
    padding: 2rem 1.25rem;
  }
}
.about-hero-text {
  font-size: 1rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.82);
}
.about-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}
.about-hero-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--color-green-500);
  color: white;
  font-weight: 700;
  font-size: 0.9375rem;
  padding: 0.85rem 1.5rem;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-green);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.about-hero-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.about-hero-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  font-weight: 600;
  font-size: 0.9375rem;
  padding: 0.7rem 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: var(--radius-full);
  transition: background var(--transition-fast), border-color var(--transition-fast);
}
.about-hero-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.6);
}

.section-title {
  color: var(--color-primary-700);
  text-align: center;
  margin-top: 0.4rem;
  margin-bottom: 0.75rem;
}
.section-title-light {
  color: white;
}
.section-subtitle {
  text-align: center;
  max-width: 34rem;
  margin: 0 auto 2.25rem;
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
}

.values-section {
  padding-block: 3.5rem;
}
@media (max-width: 639px) {
  .values-section {
    padding-block: 2.5rem;
  }
}

.values-list {
  max-width: 60rem;
  margin: 0 auto;
  border-top: 1px solid var(--color-border);
}
@media (min-width: 768px) {
  .values-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 3rem;
    border-top: none;
  }
}

.value-row {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 1.25rem;
  align-items: baseline;
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}
@media (min-width: 768px) {
  .value-row {
    border-top: 1px solid var(--color-border);
    border-bottom: none;
  }
  .value-row:nth-last-child(-n + 2) {
    border-bottom: 1px solid var(--color-border);
  }
}

.value-index {
  grid-row: 1 / 3;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--color-green-500);
  line-height: 1;
}
.value-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.0625rem;
  color: var(--color-text-primary);
}
.value-description {
  grid-column: 2;
  margin-top: 0.4rem;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--color-text-secondary);
}

.mid-cta {
  background: linear-gradient(120deg, var(--color-primary-900), var(--color-primary-700));
  padding-block: 2.75rem;
}
.mid-cta-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  align-items: flex-start;
}
@media (min-width: 640px) {
  .mid-cta-inner {
    padding-inline: 2rem;
  }
}
@media (min-width: 1024px) {
  .mid-cta-inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }
}
.mid-cta-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  color: white;
  margin-top: 0.3rem;
  max-width: 30rem;
}
.mid-cta-text {
  margin-top: 0.75rem;
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.9375rem;
  max-width: 30rem;
  line-height: 1.6;
}
.mid-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  flex-shrink: 0;
}
.mid-cta-btn-primary,
.mid-cta-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 0.875rem;
  padding: 0.85rem 1.4rem;
  border-radius: var(--radius-full);
  white-space: nowrap;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.mid-cta-btn-primary {
  background: var(--color-green-500);
  color: white;
  box-shadow: var(--shadow-green);
}
.mid-cta-btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.mid-cta-btn-primary:hover,
.mid-cta-btn-secondary:hover {
  transform: translateY(-2px);
}

.process-section {
  padding-block: 3.5rem;
  background: var(--color-bg-alt);
}
@media (max-width: 639px) {
  .process-section {
    padding-block: 2.5rem;
  }
}
.process-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
@media (min-width: 640px) {
  .process-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .process-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
.process-card {
  position: relative;
  background: white;
  border-radius: var(--radius-xl);
  padding: 1.75rem 1.5rem;
  box-shadow: var(--shadow-sm);
}
.process-number {
  position: absolute;
  top: 1rem;
  right: 1.25rem;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--color-primary-100);
}
.process-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 3rem;
  width: 3rem;
  border-radius: var(--radius-lg);
  background: var(--color-green-100, #e6f5ea);
  color: var(--color-green-600);
  margin-bottom: 1rem;
}
.process-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.0625rem;
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}
.process-description {
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--color-text-secondary);
}

.testimonials-section {
  padding-block: 3.5rem;
  background: linear-gradient(135deg, var(--color-primary-900), var(--color-primary-700));
}
@media (max-width: 639px) {
  .testimonials-section {
    padding-block: 2.5rem;
  }
}
.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}
@media (min-width: 1024px) {
  .testimonials-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
.testimonial-card {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-xl);
  padding: 1.75rem 1.5rem;
}
.testimonial-stars {
  display: flex;
  gap: 0.15rem;
  margin: 0.85rem 0 0.75rem;
}
.testimonial-quote {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  min-height: 4.8em;
}
.testimonial-author {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.testimonial-name {
  font-weight: 700;
  color: white;
  font-size: 0.9375rem;
}
.testimonial-role {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.55);
}
</style>

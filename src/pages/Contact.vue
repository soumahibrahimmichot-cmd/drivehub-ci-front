<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-vue-next'
import TheFooter from '@/components/layout/TheFooter.vue'
import TheHeader from '@/components/layout/TheHeader.vue'
import ContactForm from '@/components/vehicle/ContactForm.vue'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
})

const infoItems = computed(() => [
  { icon: Phone, label: t('contact.phone'), value: '+225 07 08 12 34 56', href: 'tel:+2250708123456' },
  { icon: Mail, label: t('contact.email'), value: 'contact@drivehub-ci.com', href: 'mailto:contact@drivehub-ci.com' },
  { icon: MapPin, label: t('contact.address'), value: 'Boulevard Latrille, Cocody, Abidjan' },
  { icon: Clock, label: t('contact.hours'), value: t('contact.hoursValue') },
])
</script>

<template>
  <TheHeader />

  <section class="page-header">
    <div class="page-header-inner">
      <span class="t-label" style="color: var(--color-green-500)">{{ t('contact.eyebrow') }}</span>
      <h1 class="t-display-lg mt-1" style="color: var(--color-primary-700)">{{ t('contact.title') }}</h1>
      <p class="mt-2 text-sm" style="color: var(--color-text-secondary)">
        {{ t('contact.subtitle') }}
      </p>
    </div>
  </section>

  <main class="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10">
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div
        v-motion
        :initial="{ opacity: 0, x: -20 }"
        :visible-once="{ opacity: 1, x: 0, transition: { duration: 500 } }"
        class="contact-info-card lg:col-span-1"
      >
        <div v-for="item in infoItems" :key="item.label" class="contact-info-item">
          <div class="contact-info-icon">
            <component :is="item.icon" class="h-5 w-5" style="color: var(--color-primary-700)" />
          </div>
          <div>
            <p class="contact-info-label">{{ item.label }}</p>
            <a v-if="item.href" :href="item.href" class="contact-info-value contact-info-link">{{ item.value }}</a>
            <p v-else class="contact-info-value">{{ item.value }}</p>
          </div>
        </div>

        <a href="https://wa.me/2250708123456" target="_blank" rel="noopener" class="contact-whatsapp">
          <MessageCircle class="h-4 w-4" />
          {{ t('contact.whatsapp') }}
        </a>

        <iframe
          title="Localisation DriveHub CI"
          class="contact-map"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Boulevard+Latrille,+Cocody,+Abidjan&output=embed"
        ></iframe>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, x: 20 }"
        :visible-once="{ opacity: 1, x: 0, transition: { duration: 500, delay: 120 } }"
        class="lg:col-span-2"
      >
        <ContactForm />
      </div>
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

.contact-info-card {
  background: white;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-info-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}
.contact-info-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-lg);
  background: var(--color-primary-100);
  flex-shrink: 0;
}
.contact-info-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
}
.contact-info-value {
  font-weight: 700;
  font-size: 0.9375rem;
  color: var(--color-text-primary);
}
.contact-info-link:hover {
  color: var(--color-primary-700);
}

.contact-whatsapp {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #25d366;
  color: white;
  font-weight: 700;
  font-size: 0.875rem;
  padding: 0.8rem;
  border-radius: var(--radius-xl);
  transition: filter var(--transition-fast);
}
.contact-whatsapp:hover {
  filter: brightness(1.08);
}

.contact-map {
  width: 100%;
  height: 14rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
}
</style>

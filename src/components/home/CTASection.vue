<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { MessageCircle, ShoppingCart } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()

const props = defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <section class="cta-section">
    <div class="cta-inner">
      <h2 class="t-display-lg cta-title">{{ props.title ?? t('home.cta.title') }}</h2>
      <p class="cta-subtitle">{{ props.subtitle ?? t('home.cta.subtitle') }}</p>
      <div class="cta-actions">
        <RouterLink to="/vente">
          <BaseButton variant="secondary" size="lg">
            <ShoppingCart class="h-4 w-4" />
            {{ t('home.cta.ctaVente') }}
          </BaseButton>
        </RouterLink>
        <RouterLink to="/contact">
          <BaseButton variant="outline" size="lg">
            <MessageCircle class="h-4 w-4" />
            {{ t('home.cta.ctaContact') }}
          </BaseButton>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding-block: 3rem;
  text-align: center;
  background: linear-gradient(135deg, var(--color-primary-700), var(--color-primary-900));
}
@media (max-width: 639px) {
  .cta-section {
    padding-block: 2.25rem;
  }
}
.cta-inner {
  max-width: 700px;
  margin: 0 auto;
  padding-inline: 1rem;
}
@media (min-width: 640px) {
  .cta-inner {
    padding-inline: 2rem;
  }
}

.cta-title {
  color: white;
  margin-bottom: 0.75rem;
}
.cta-subtitle {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 2rem;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
}
</style>

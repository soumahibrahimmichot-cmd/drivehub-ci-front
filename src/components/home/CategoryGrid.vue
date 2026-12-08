<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { api } from '@/lib/api'
import type { Category } from '@/types/vehicle'

const { t } = useI18n()

const categories = ref<Category[]>([])

const categoryImages: Record<string, string> = {
  suv: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=600&fit=crop&q=75&auto=format',
  berline: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=500&h=600&fit=crop&q=75&auto=format',
  'pick-up': 'https://images.unsplash.com/photo-1586016413664-864c0dd76f53?w=500&h=600&fit=crop&q=75&auto=format',
  citadine: 'https://images.unsplash.com/photo-1756664825749-d481c5a94a57?w=500&h=600&fit=crop&q=75&auto=format',
}
const fallbackImage = 'https://images.unsplash.com/photo-1739167378790-836fc651869c?w=500&h=600&fit=crop&q=75&auto=format'

onMounted(async () => {
  const { data } = await api.get<{ data: Category[] }>('/categories')
  categories.value = data.data
})
</script>

<template>
  <section v-if="categories.length > 0" class="category-grid-section">
    <div class="category-grid-inner">
      <p class="t-label" style="color: var(--color-green-600)">{{ t('home.categoryGrid.eyebrow') }}</p>
      <h2 class="t-display-lg" style="color: var(--color-primary-700); margin-top: 0.4rem; margin-bottom: 2rem">
        {{ t('home.categoryGrid.title') }}
      </h2>

      <div class="category-grid">
        <RouterLink
          v-for="category in categories"
          :key="category.id"
          :to="`/vente?category=${category.slug}`"
          class="category-card"
        >
          <img :src="categoryImages[category.slug] || fallbackImage" :alt="category.name" class="category-card-image" />
          <div class="category-card-scrim" />
          <span class="category-card-label">{{ category.name }}</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.category-grid-section {
  padding-block: 3rem;
}
@media (max-width: 639px) {
  .category-grid-section {
    padding-block: 2.25rem;
  }
}
.category-grid-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1rem;
}
@media (min-width: 640px) {
  .category-grid-inner {
    padding-inline: 2rem;
  }
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
@media (min-width: 768px) {
  .category-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.category-card {
  position: relative;
  display: block;
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}
.category-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}
.category-card:hover .category-card-image {
  transform: scale(1.06);
}
.category-card-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(15, 36, 86, 0.75), transparent 55%);
}
.category-card-label {
  position: absolute;
  left: 0.9rem;
  bottom: 0.9rem;
  color: white;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9375rem;
}
</style>

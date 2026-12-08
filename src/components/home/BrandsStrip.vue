<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { api } from '@/lib/api'
import type { Brand } from '@/types/vehicle'

const { t } = useI18n()
import bydLogo from '@/assets/logos/byd.png'
import cheryLogo from '@/assets/logos/chery.png'
import havalLogo from '@/assets/logos/haval.png'
import mgLogo from '@/assets/logos/mg.png'

const logos: Record<string, string> = {
  byd: bydLogo,
  chery: cheryLogo,
  haval: havalLogo,
  mg: mgLogo,
}

const brands = ref<Brand[]>([])

onMounted(async () => {
  const { data } = await api.get<{ data: Brand[] }>('/brands')
  brands.value = data.data.filter((brand) => logos[brand.slug])
})
</script>

<template>
  <section v-if="brands.length > 0" class="brands-strip">
    <div class="brands-strip-inner">
      <p class="t-label" style="color: var(--color-text-muted); text-align: center; margin-bottom: 1.75rem">
        {{ t('home.brandsStrip.title') }}
      </p>
    </div>

    <div class="brands-marquee">
      <div class="brands-marquee-track">
        <span v-for="i in 3" :key="i" class="brands-marquee-group">
          <img
            v-for="brand in brands"
            :key="`${i}-${brand.id}`"
            :src="logos[brand.slug]"
            :alt="brand.name"
            class="brands-marquee-logo"
          />
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.brands-strip {
  padding-block: 3rem;
}
.brands-strip-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 1rem;
}
@media (min-width: 640px) {
  .brands-strip-inner {
    padding-inline: 2rem;
  }
}

.brands-marquee {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}
.brands-marquee-track {
  display: inline-flex;
  animation: brands-scroll 22s linear infinite;
}
.brands-marquee-group {
  display: inline-flex;
  align-items: center;
}
.brands-marquee-logo {
  height: 2rem;
  width: auto;
  object-fit: contain;
  margin-inline: 2.5rem;
  opacity: 0.6;
  filter: grayscale(1);
  transition: opacity var(--transition-fast), filter var(--transition-fast);
}
.brands-marquee-logo:hover {
  opacity: 1;
  filter: grayscale(0);
}

@keyframes brands-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-33.3333%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .brands-marquee-track {
    animation: none;
  }
}
</style>

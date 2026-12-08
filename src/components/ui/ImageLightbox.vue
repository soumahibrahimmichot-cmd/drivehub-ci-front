<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'

const props = defineProps<{
  images: { url: string; alt_text: string | null }[]
  startIndex: number
}>()

const emit = defineEmits<{ close: [] }>()

const currentIndex = ref(props.startIndex)

watch(
  () => props.startIndex,
  (value) => {
    currentIndex.value = value
  },
)

function prev() {
  currentIndex.value = currentIndex.value === 0 ? props.images.length - 1 : currentIndex.value - 1
}
function next() {
  currentIndex.value = currentIndex.value === props.images.length - 1 ? 0 : currentIndex.value + 1
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
  if (event.key === 'ArrowLeft') prev()
  if (event.key === 'ArrowRight') next()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.body.style.overflow = 'hidden'
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="lightbox-overlay" @click.self="emit('close')">
      <button type="button" class="lightbox-close" aria-label="Fermer" @click="emit('close')">
        <X class="h-6 w-6" />
      </button>

      <button
        v-if="images.length > 1"
        type="button"
        class="lightbox-nav lightbox-nav-prev"
        aria-label="Image précédente"
        @click="prev"
      >
        <ChevronLeft class="h-6 w-6" />
      </button>

      <img :src="images[currentIndex].url" :alt="images[currentIndex].alt_text || ''" class="lightbox-image" />

      <button
        v-if="images.length > 1"
        type="button"
        class="lightbox-nav lightbox-nav-next"
        aria-label="Image suivante"
        @click="next"
      >
        <ChevronRight class="h-6 w-6" />
      </button>

      <div v-if="images.length > 1" class="lightbox-counter">{{ currentIndex + 1 }} / {{ images.length }}</div>
    </div>
  </Teleport>
</template>

<style scoped>
.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(10, 15, 30, 0.94);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.lightbox-image {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: var(--radius-lg);
}

.lightbox-close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.12);
  color: white;
  transition: background var(--transition-fast);
}
.lightbox-close:hover {
  background: rgba(255, 255, 255, 0.22);
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.12);
  color: white;
  transition: background var(--transition-fast);
}
.lightbox-nav:hover {
  background: rgba(255, 255, 255, 0.22);
}
.lightbox-nav-prev {
  left: 1rem;
}
.lightbox-nav-next {
  right: 1rem;
}

.lightbox-counter {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8125rem;
  font-weight: 600;
}
</style>

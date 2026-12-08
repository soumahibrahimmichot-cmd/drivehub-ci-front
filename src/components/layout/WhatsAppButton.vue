<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useWindowScroll } from '@vueuse/core'
import { ArrowUp } from 'lucide-vue-next'

const route = useRoute()
const { y } = useWindowScroll()

const isScrolled = computed(() => y.value > 400)
const isRaised = computed(() => route.name === 'vente.show' || route.name === 'location.show')

const showTooltip = ref(false)
let showTimer: ReturnType<typeof setTimeout> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  showTimer = setTimeout(() => {
    showTooltip.value = true
    hideTimer = setTimeout(() => {
      showTooltip.value = false
    }, 6000)
  }, 2500)
})

onBeforeUnmount(() => {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
})

function dismissTooltip() {
  showTooltip.value = false
  clearTimeout(hideTimer)
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="fab-stack" :class="{ 'is-raised': isRaised }">
    <Transition name="fab">
      <button
        v-if="isScrolled"
        type="button"
        aria-label="Revenir en haut de la page"
        class="fab-button fab-top"
        @click="scrollToTop"
      >
        <ArrowUp class="h-5 w-5" />
      </button>
    </Transition>

    <div class="fab-whatsapp-wrap">
      <Transition name="tooltip">
        <div v-if="showTooltip" class="fab-tooltip">
          Une question ? Contactez-nous sur WhatsApp
          <button type="button" aria-label="Fermer" class="fab-tooltip-close" @click="dismissTooltip">×</button>
        </div>
      </Transition>

      <a
        href="https://wa.me/2250708123456"
        target="_blank"
        rel="noopener"
        aria-label="Contacter DriveHub CI sur WhatsApp"
        class="fab-button fab-whatsapp"
        @click="dismissTooltip"
      >
        <svg viewBox="0 0 32 32" class="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path
            d="M16.004 3C9.377 3 4 8.373 4 15.002c0 2.474.744 4.774 2.02 6.693L4.5 29l7.463-1.957a11.94 11.94 0 0 0 4.041.706h.005c6.627 0 12.003-5.373 12.003-12.002C28.012 8.373 22.636 3 16.004 3Zm0 21.837a9.8 9.8 0 0 1-4.995-1.367l-.358-.213-4.43 1.162 1.183-4.318-.234-.372a9.79 9.79 0 0 1-1.505-5.227c0-5.418 4.409-9.827 9.843-9.827 2.63 0 5.101 1.025 6.96 2.886a9.78 9.78 0 0 1 2.882 6.947c-.003 5.42-4.412 9.83-9.846 9.83Zm5.397-7.364c-.295-.148-1.75-.864-2.022-.963-.272-.099-.47-.148-.667.148-.198.297-.767.963-.94 1.161-.173.198-.347.223-.642.075-.296-.148-1.249-.46-2.38-1.469-.88-.785-1.474-1.754-1.646-2.05-.173-.297-.018-.457.13-.605.134-.133.297-.347.446-.52.148-.174.198-.297.297-.495.099-.198.05-.372-.025-.52-.074-.148-.667-1.607-.914-2.202-.24-.579-.485-.5-.667-.51l-.568-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.477s1.065 2.874 1.213 3.072c.148.198 2.096 3.2 5.077 4.489.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.75-.715 1.997-1.405.247-.69.247-1.281.173-1.405-.074-.124-.272-.198-.567-.347Z"
          />
        </svg>
      </a>
    </div>
  </div>
</template>

<style scoped>
.fab-stack {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
}
@media (max-width: 639px) {
  .fab-stack.is-raised {
    bottom: 6.5rem;
  }
}

.fab-button {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 3.5rem;
  width: 3.5rem;
  border-radius: var(--radius-full);
  color: white;
  box-shadow: var(--shadow-lg);
  transition: transform var(--transition-fast);
}
.fab-button:hover {
  transform: scale(1.08);
}

.fab-top {
  height: 2.75rem;
  width: 2.75rem;
  background: var(--color-primary-700);
}

.fab-whatsapp {
  background: #25d366;
}

.fab-whatsapp-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.fab-tooltip {
  position: absolute;
  right: calc(100% + 0.75rem);
  bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  color: var(--color-text-primary);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.35;
  padding: 0.75rem 0.9rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  width: max-content;
  max-width: 15rem;
  white-space: normal;
}
.fab-tooltip-close {
  flex-shrink: 0;
  color: var(--color-text-muted);
  font-size: 1rem;
  line-height: 1;
}

.fab-enter-active,
.fab-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}
.fab-enter-from,
.fab-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.tooltip-enter-active,
.tooltip-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}
.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
  transform: translateX(6px);
}
</style>

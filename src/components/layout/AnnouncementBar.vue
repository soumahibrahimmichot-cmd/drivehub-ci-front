<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const messages = computed(() => [
  t('home.announcementBar.verified'),
  t('home.announcementBar.response'),
  t('home.announcementBar.flexible'),
  t('home.announcementBar.based'),
])
</script>

<template>
  <div class="announcement-bar">
    <div class="announcement-track">
      <span v-for="i in 3" :key="i" class="announcement-group">
        <span v-for="(message, index) in messages" :key="index" class="announcement-item">{{ message }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.announcement-bar {
  background: var(--color-primary-900);
  color: rgba(255, 255, 255, 0.85);
  overflow: hidden;
  white-space: nowrap;
}
.announcement-track {
  display: inline-flex;
  animation: scroll-left 32s linear infinite;
}
.announcement-group {
  display: inline-flex;
}
.announcement-item {
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.5rem 2rem;
}

@keyframes scroll-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-33.3333%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .announcement-track {
    animation: none;
  }
}
</style>

<script setup lang="ts">
import WhatsAppButton from '@/components/layout/WhatsAppButton.vue'
import CookieBanner from '@/components/legal/CookieBanner.vue'
</script>

<template>
  <RouterView />
  <WhatsAppButton />
  <CookieBanner />
</template>

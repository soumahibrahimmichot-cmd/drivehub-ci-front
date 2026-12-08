<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ url: string; title: string }>()

const embedUrl = computed(() => {
  const youtubeMatch = props.url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]+)/)
  if (youtubeMatch) return `https://www.youtube.com/embed/${youtubeMatch[1]}`

  const vimeoMatch = props.url.match(/vimeo\.com\/(\d+)/)
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`

  return null
})
</script>

<template>
  <div class="video-frame">
    <iframe
      v-if="embedUrl"
      :src="embedUrl"
      :title="title"
      class="video-media"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    />
    <video v-else :src="url" class="video-media" controls preload="metadata" />
  </div>
</template>

<style scoped>
.video-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  background: black;
}
.video-media {
  width: 100%;
  height: 100%;
  border: none;
}
</style>

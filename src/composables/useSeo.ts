import { computed, type MaybeRefOrGetter, toValue } from 'vue'
import { useHead } from '@unhead/vue'

interface SeoOptions {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
  type?: MaybeRefOrGetter<'website' | 'product'>
}

const SITE_NAME = 'DriveHub CI'

export function useSeo(options: SeoOptions) {
  const url = computed(() => window.location.href)
  const title = computed(() => toValue(options.title))
  const description = computed(() => toValue(options.description))
  const image = computed(() => toValue(options.image))
  const type = computed(() => toValue(options.type) ?? 'website')

  useHead({
    title: () => `${title.value} — ${SITE_NAME}`,
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:url', content: url },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE_NAME },
      { name: 'twitter:card', content: () => (image.value ? 'summary_large_image' : 'summary') },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    link: [{ rel: 'canonical', href: url }],
  })
}

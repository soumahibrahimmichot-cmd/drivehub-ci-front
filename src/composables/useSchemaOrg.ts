import { type MaybeRefOrGetter, toValue } from 'vue'
import { useHead } from '@unhead/vue'

interface CarSchemaOptions {
  name: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string | null>
  image: MaybeRefOrGetter<string | undefined>
  brand: MaybeRefOrGetter<string>
  price: MaybeRefOrGetter<number>
  priceValidUntil?: MaybeRefOrGetter<string | undefined>
  availability: MaybeRefOrGetter<'InStock' | 'OutOfStock' | 'SoldOut'>
  businessFunction?: MaybeRefOrGetter<'Sell' | 'LeaseOut'>
}

const BUSINESS_FUNCTION_URI: Record<'Sell' | 'LeaseOut', string> = {
  Sell: 'http://purl.org/goodrelations/v1#Sell',
  LeaseOut: 'http://purl.org/goodrelations/v1#LeaseOut',
}

export function useCarSchema(options: CarSchemaOptions) {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        textContent: () =>
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Car',
            name: toValue(options.name),
            description: toValue(options.description) ?? undefined,
            image: toValue(options.image),
            brand: { '@type': 'Brand', name: toValue(options.brand) },
            offers: {
              '@type': 'Offer',
              url: window.location.href,
              priceCurrency: 'XOF',
              price: toValue(options.price),
              priceValidUntil: toValue(options.priceValidUntil),
              availability: `https://schema.org/${toValue(options.availability)}`,
              businessFunction: BUSINESS_FUNCTION_URI[toValue(options.businessFunction) ?? 'Sell'],
            },
          }),
      },
    ],
  })
}

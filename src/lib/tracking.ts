declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export const trackEvent = {
  viewVehicle(name: string, price: number) {
    window.fbq?.('track', 'ViewContent', { content_name: name, content_type: 'vehicle', currency: 'XOF', value: price })
    window.gtag?.('event', 'view_item', { currency: 'XOF', value: price, items: [{ item_name: name }] })
  },
  viewRental(name: string, pricePerDay: number) {
    window.fbq?.('track', 'ViewContent', { content_name: name, content_type: 'rental', currency: 'XOF', value: pricePerDay })
    window.gtag?.('event', 'view_item', { currency: 'XOF', value: pricePerDay, items: [{ item_name: name }] })
  },
  checkAvailability(name: string) {
    window.fbq?.('track', 'InitiateCheckout', { content_name: name, currency: 'XOF' })
    window.gtag?.('event', 'begin_checkout', { items: [{ item_name: name }] })
  },
  makeReservation(vehicleName: string, totalPrice: number) {
    window.fbq?.('track', 'Purchase', { value: totalPrice, currency: 'XOF', content_name: vehicleName })
    window.gtag?.('event', 'purchase', { currency: 'XOF', value: totalPrice })
  },
  requestInfo() {
    window.fbq?.('track', 'Lead')
    window.gtag?.('event', 'generate_lead')
  },
}

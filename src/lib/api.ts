import axios, { AxiosError, type AxiosAdapter } from 'axios'
import data from '@/demo/data.json'

// Version de démonstration : aucun serveur. Cet adaptateur répond à la place de
// l'API avec les données de src/demo/data.json. Rien n'est envoyé ni enregistré.

type Item = (typeof data.vehicles)[number] | (typeof data.rentals)[number]

const priceOf = (item: Item) => ('price_per_day' in item ? item.price_per_day : item.price)

function paginate(items: Item[], params: Record<string, any>) {
  const { brand, category, fuel_type, price_min, price_max, sort, page = 1 } = params
  const list = items.filter(
    (i) =>
      (!brand || i.brand.slug === brand) &&
      (!category || i.category.slug === category) &&
      (!fuel_type || i.fuel_type === fuel_type) &&
      (!price_min || priceOf(i) >= Number(price_min)) &&
      (!price_max || priceOf(i) <= Number(price_max)),
  )
  if (sort === 'price_asc') list.sort((a, b) => priceOf(a) - priceOf(b))
  if (sort === 'price_desc') list.sort((a, b) => priceOf(b) - priceOf(a))

  const perPage = 9
  const current = Number(page)
  return {
    data: list.slice((current - 1) * perPage, current * perPage),
    meta: { current_page: current, last_page: Math.max(1, Math.ceil(list.length / perPage)), total: list.length, per_page: perPage },
    links: { first: null, last: null, prev: null, next: null },
  }
}

function availability({ rental_vehicle_id, start_date, end_date }: Record<string, any>) {
  const rental = data.rentals.find((r) => r.id === rental_vehicle_id)!
  const days = Math.round((Date.parse(end_date) - Date.parse(start_date)) / 86_400_000)
  let total = days * rental.price_per_day
  if (rental.price_per_month && days >= 28) {
    total = Math.floor(days / 30) * rental.price_per_month + (days % 30) * rental.price_per_day
  } else if (rental.price_per_week && days >= 7) {
    total = Math.floor(days / 7) * rental.price_per_week + (days % 7) * rental.price_per_day
  }
  return { available: days > 0, total_days: days, total_price: total, price_per_day: rental.price_per_day }
}

function respond(method: string, url: string, params: Record<string, any>, body: Record<string, any>): unknown {
  if (method === 'post') {
    if (url === '/rentals/check-availability') return availability(body)
    if (url === '/reservations') return { data: { reservation_number: `DEMO-${Date.now().toString().slice(-6)}` } }
    if (url === '/contacts') return { data: {} }
    return undefined
  }

  if (url === '/brands') return { data: data.brands }
  if (url === '/categories') return { data: data.categories }

  const [, resource, slug] = url.split('/')
  if (resource !== 'vehicles' && resource !== 'rentals') return undefined
  const items: Item[] = data[resource]

  if (!slug) return paginate(items, params)
  if (slug === 'featured') return { data: items.filter((i) => i.is_featured).slice(0, 8) }
  const item = items.find((i) => i.slug === slug)
  return item && { data: item }
}

const demoAdapter: AxiosAdapter = async (config) => {
  const body = typeof config.data === 'string' ? JSON.parse(config.data) : {}
  const payload = respond(config.method ?? 'get', config.url ?? '', config.params ?? {}, body)
  const response = { data: payload, status: payload ? 200 : 404, statusText: '', headers: {}, config }
  if (!payload) throw new AxiosError('Not found', 'ERR_BAD_REQUEST', config, null, response)
  return response
}

export const api = axios.create({ adapter: demoAdapter })

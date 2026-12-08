import type { Brand, Category } from './vehicle'

export interface RentalVehicleImage {
  id: number
  url: string
  alt_text: string | null
  is_primary: boolean
}

export interface RentalVehicleListItem {
  id: number
  name: string
  name_en?: string | null
  slug: string
  year: number | null
  fuel_type: string | null
  transmission: string | null
  seats: number
  price_per_day: number
  price_per_week: number | null
  price_per_month: number | null
  is_featured: boolean
  is_active: boolean
  brand: Brand
  category: Category
  primary_image: RentalVehicleImage | null
}

export interface RentalVehicle extends Omit<RentalVehicleListItem, 'primary_image'> {
  color: string | null
  deposit_amount: number
  min_rental_days: number
  max_rental_days: number
  requires_driver_license: boolean
  min_age: number
  included_km_per_day: number | null
  extra_km_price: number
  description: string | null
  description_en?: string | null
  short_description: string | null
  short_description_en?: string | null
  features: string[]
  video_url: string | null
  conditions: string | null
  meta_title: string | null
  meta_title_en?: string | null
  meta_description: string | null
  meta_description_en?: string | null
  images: RentalVehicleImage[]
}

export interface RentalFiltersState {
  brand?: string
  category?: string
  fuel_type?: string
  price_min?: number
  price_max?: number
  sort?: 'recent' | 'price_asc' | 'price_desc'
  page?: number
}

export interface AvailabilityResult {
  available: boolean
  total_days: number
  total_price: number
  price_per_day: number
}

export interface Reservation {
  reservation_number: string
  status: string
  start_date: string
  end_date: string
  total_days: number
  total_price: number
  deposit_amount: number
  with_driver: boolean
  vehicle: RentalVehicleListItem
}

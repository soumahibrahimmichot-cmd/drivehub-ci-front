export interface Brand {
  id: number
  name: string
  slug: string
  logo: string | null
  is_active?: boolean
  sort_order?: number
}

export interface Category {
  id: number
  name: string
  slug: string
  image: string | null
  is_active?: boolean
  sort_order?: number
}

export interface VehicleImage {
  id: number
  url: string
  alt_text: string | null
  is_primary: boolean
}

export interface VehicleListItem {
  id: number
  name: string
  name_en?: string | null
  slug: string
  year: number | null
  price: number
  compare_price: number | null
  mileage: number
  fuel_type: string | null
  transmission: string | null
  seats: number
  status: 'disponible' | 'vendu' | 'reserve'
  is_featured: boolean
  is_active: boolean
  brand: Brand
  category: Category
  primary_image: VehicleImage | null
}

export interface Vehicle extends Omit<VehicleListItem, 'primary_image'> {
  color: string | null
  engine: string | null
  description: string | null
  description_en?: string | null
  short_description: string | null
  short_description_en?: string | null
  features: string[]
  video_url: string | null
  meta_title: string | null
  meta_title_en?: string | null
  meta_description: string | null
  meta_description_en?: string | null
  images: VehicleImage[]
}

export interface VehicleFiltersState {
  brand?: string
  category?: string
  fuel_type?: string
  price_min?: number
  price_max?: number
  sort?: 'recent' | 'price_asc' | 'price_desc'
  page?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    total: number
    per_page: number
  }
  links: {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
  }
}

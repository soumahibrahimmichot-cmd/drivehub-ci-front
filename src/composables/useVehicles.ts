import { ref } from 'vue'
import { api } from '@/lib/api'
import type {
  Brand,
  Category,
  PaginatedResponse,
  Vehicle,
  VehicleFiltersState,
  VehicleListItem,
} from '@/types/vehicle'

export function useVehicleCatalogue() {
  const vehicles = ref<VehicleListItem[]>([])
  const meta = ref<PaginatedResponse<VehicleListItem>['meta'] | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function fetch(filters: VehicleFiltersState = {}) {
    isLoading.value = true
    error.value = null

    try {
      const { data } = await api.get<PaginatedResponse<VehicleListItem>>('/vehicles', {
        params: filters,
      })
      vehicles.value = data.data
      meta.value = data.meta
    } catch {
      error.value = "Impossible de charger les véhicules pour le moment."
    } finally {
      isLoading.value = false
    }
  }

  return { vehicles, meta, isLoading, error, fetch }
}

export function useVehicleDetail() {
  const vehicle = ref<Vehicle | null>(null)
  const isLoading = ref(false)
  const notFound = ref(false)

  async function fetch(slug: string) {
    isLoading.value = true
    notFound.value = false

    try {
      const { data } = await api.get<{ data: Vehicle }>(`/vehicles/${slug}`)
      vehicle.value = data.data
    } catch {
      notFound.value = true
    } finally {
      isLoading.value = false
    }
  }

  return { vehicle, isLoading, notFound, fetch }
}

export function useBrandsAndCategories() {
  const brands = ref<Brand[]>([])
  const categories = ref<Category[]>([])

  async function fetch() {
    const [brandsRes, categoriesRes] = await Promise.all([
      api.get<{ data: Brand[] }>('/brands'),
      api.get<{ data: Category[] }>('/categories'),
    ])
    brands.value = brandsRes.data.data
    categories.value = categoriesRes.data.data
  }

  return { brands, categories, fetch }
}

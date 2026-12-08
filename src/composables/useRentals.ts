import { ref } from 'vue'
import { api } from '@/lib/api'
import type { PaginatedResponse } from '@/types/vehicle'
import type { RentalFiltersState, RentalVehicle, RentalVehicleListItem } from '@/types/rental'

export function useRentalCatalogue() {
  const rentals = ref<RentalVehicleListItem[]>([])
  const meta = ref<PaginatedResponse<RentalVehicleListItem>['meta'] | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function fetch(filters: RentalFiltersState = {}) {
    isLoading.value = true
    error.value = null

    try {
      const { data } = await api.get<PaginatedResponse<RentalVehicleListItem>>('/rentals', {
        params: filters,
      })
      rentals.value = data.data
      meta.value = data.meta
    } catch {
      error.value = 'Impossible de charger les véhicules pour le moment.'
    } finally {
      isLoading.value = false
    }
  }

  return { rentals, meta, isLoading, error, fetch }
}

export function useRentalDetail() {
  const rental = ref<RentalVehicle | null>(null)
  const isLoading = ref(false)
  const notFound = ref(false)

  async function fetch(slug: string) {
    isLoading.value = true
    notFound.value = false

    try {
      const { data } = await api.get<{ data: RentalVehicle }>(`/rentals/${slug}`)
      rental.value = data.data
    } catch {
      notFound.value = true
    } finally {
      isLoading.value = false
    }
  }

  return { rental, isLoading, notFound, fetch }
}

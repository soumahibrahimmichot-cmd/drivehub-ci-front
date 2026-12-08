import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useDebounceFn } from '@vueuse/core'
import { api } from '@/lib/api'
import type { AvailabilityResult, RentalVehicle } from '@/types/rental'

export const useReservationStore = defineStore('reservation', () => {
  const rentalVehicle = ref<RentalVehicle | null>(null)
  const startDate = ref<string>('')
  const endDate = ref<string>('')
  const totalDays = ref<number>(0)
  const totalPrice = ref<number>(0)
  const withDriver = ref<boolean>(false)
  const isAvailable = ref<boolean | null>(null)
  const isChecking = ref<boolean>(false)

  const formattedPrice = computed(
    () => new Intl.NumberFormat('fr-CI').format(totalPrice.value) + ' FCFA',
  )

  function setVehicle(vehicle: RentalVehicle) {
    rentalVehicle.value = vehicle
    startDate.value = ''
    endDate.value = ''
    isAvailable.value = null
    totalDays.value = 0
    totalPrice.value = 0
  }

  const checkAvailability = useDebounceFn(async () => {
    if (!rentalVehicle.value || !startDate.value || !endDate.value) return

    isChecking.value = true

    try {
      const { data } = await api.post<AvailabilityResult>('/rentals/check-availability', {
        rental_vehicle_id: rentalVehicle.value.id,
        start_date: startDate.value,
        end_date: endDate.value,
      })
      isAvailable.value = data.available
      totalDays.value = data.total_days
      totalPrice.value = data.total_price
    } catch {
      isAvailable.value = null
    } finally {
      isChecking.value = false
    }
  }, 500)

  watch([startDate, endDate], checkAvailability)

  return {
    rentalVehicle,
    startDate,
    endDate,
    totalDays,
    totalPrice,
    withDriver,
    isAvailable,
    isChecking,
    formattedPrice,
    setVehicle,
    checkAvailability,
  }
})

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import FlatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import { api } from '@/lib/api'
import { trackEvent } from '@/lib/tracking'
import { useReservationStore } from '@/stores/reservation'
import type { RentalVehicle } from '@/types/rental'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()

const props = defineProps<{ vehicle: RentalVehicle }>()

const store = useReservationStore()
store.setVehicle(props.vehicle)

watch(
  () => store.isAvailable,
  (available) => {
    if (available) trackEvent.checkAvailability(props.vehicle.name)
  },
)

const startConfig = computed(() => ({
  altInput: true,
  altFormat: 'd/m/Y',
  dateFormat: 'Y-m-d',
  minDate: 'today',
}))

const endConfig = computed(() => ({
  altInput: true,
  altFormat: 'd/m/Y',
  dateFormat: 'Y-m-d',
  minDate: store.startDate || 'today',
}))

const form = reactive({
  customer_name: '',
  customer_phone: '',
  customer_email: '',
  customer_license_number: '',
  pickup_location: '',
  notes: '',
  website: '',
})

const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const errors = ref<Record<string, string[]>>({})
const reservationNumber = ref<string | null>(null)

async function submit() {
  if (!store.isAvailable || !store.rentalVehicle) return

  status.value = 'sending'
  errors.value = {}

  try {
    const { data } = await api.post('/reservations', {
      ...form,
      rental_vehicle_id: store.rentalVehicle.id,
      start_date: store.startDate,
      end_date: store.endDate,
      with_driver: store.withDriver,
    })
    status.value = 'success'
    reservationNumber.value = data.data.reservation_number
    trackEvent.makeReservation(props.vehicle.name, store.totalPrice)
  } catch (e: any) {
    status.value = 'error'
    errors.value = e?.response?.data?.errors ?? {}
  }
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('fr-CI').format(value) + ' FCFA'
}
</script>

<template>
  <div class="reservation-card">
    <h3 class="reservation-title">{{ t('location.form.title') }}</h3>

    <div v-if="status === 'success'" class="reservation-success">
      <p class="reservation-success-title">{{ t('location.form.successTitle') }}</p>
      <p class="reservation-success-body">
        {{ t('location.form.successNumber') }} : <span class="font-bold">{{ reservationNumber }}</span>{{ t('location.form.successBody') }}
      </p>
    </div>

    <template v-else>
      <div class="mb-6 space-y-4">
        <div>
          <label class="field-label">{{ t('location.form.pickupDate') }}</label>
          <FlatPickr v-model="store.startDate" :config="startConfig" class="field-input" :placeholder="t('location.form.choosedate')" />
        </div>
        <div>
          <label class="field-label">{{ t('location.form.returnDate') }}</label>
          <FlatPickr v-model="store.endDate" :config="endConfig" class="field-input" :placeholder="t('location.form.choosedate')" />
        </div>
      </div>

      <div v-if="store.isChecking" class="reservation-status-checking">{{ t('location.form.checking') }}</div>

      <div v-else-if="store.isAvailable === true" class="reservation-status reservation-status-ok">
        <div class="reservation-status-headline">{{ t('location.form.available') }}</div>
        <div class="reservation-status-row">
          <span style="color: var(--color-text-secondary)">{{ t('location.form.duration') }}</span>
          <span class="font-semibold">{{ store.totalDays }} {{ t('location.form.days') }}</span>
        </div>
        <div class="reservation-status-row reservation-status-total">
          <span class="font-bold">{{ t('location.form.estimatedTotal') }}</span>
          <span class="t-price">{{ store.formattedPrice }}</span>
        </div>
      </div>

      <div v-else-if="store.isAvailable === false" class="reservation-status reservation-status-error">
        {{ t('location.form.unavailable') }}
      </div>

      <template v-if="store.isAvailable">
        <div class="mt-6 space-y-4">
          <div class="honeypot-field" aria-hidden="true">
            <label for="reservation-website">Website</label>
            <input id="reservation-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
          </div>

          <div>
            <label class="field-label">{{ t('location.form.fullName') }}</label>
            <input v-model="form.customer_name" type="text" required class="field-input" />
            <p v-if="errors.customer_name" class="field-error">{{ errors.customer_name[0] }}</p>
          </div>
          <div>
            <label class="field-label">{{ t('location.form.phone') }}</label>
            <input v-model="form.customer_phone" type="tel" required class="field-input" />
            <p v-if="errors.customer_phone" class="field-error">{{ errors.customer_phone[0] }}</p>
          </div>
          <div>
            <label class="field-label">{{ t('location.form.email') }}</label>
            <input v-model="form.customer_email" type="email" class="field-input" />
          </div>
          <div>
            <label class="field-label">{{ t('location.form.licenseNumber') }}</label>
            <input v-model="form.customer_license_number" type="text" required class="field-input" />
            <p v-if="errors.customer_license_number" class="field-error">{{ errors.customer_license_number[0] }}</p>
          </div>
          <div>
            <label class="field-label">{{ t('location.form.pickupLocation') }}</label>
            <input v-model="form.pickup_location" type="text" class="field-input" />
          </div>
        </div>

        <p v-if="status === 'error' && Object.keys(errors).length === 0" class="field-error mt-3">
          {{ t('location.form.genericError') }}
        </p>

        <BaseButton class="mt-6" full-width size="lg" :loading="status === 'sending'" @click="submit">
          {{ status === 'sending' ? t('location.form.sending') : t('location.form.confirm') }}
        </BaseButton>
      </template>

      <p v-if="vehicle.deposit_amount" class="reservation-deposit-note">
        {{ t('location.form.depositRequired') }} : {{ formatPrice(vehicle.deposit_amount) }}
      </p>
    </template>
  </div>
</template>

<style scoped>
.reservation-card {
  position: sticky;
  top: 6rem;
  background: white;
  border-radius: var(--radius-2xl);
  padding: 1.75rem;
  box-shadow: var(--shadow-lg);
}
.reservation-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-xl);
  color: var(--color-primary-700);
  margin-bottom: 1.5rem;
}

.reservation-success {
  background: var(--color-green-100);
  border-radius: var(--radius-xl);
  padding: 1rem;
  font-size: var(--text-sm);
}
.reservation-success-title {
  font-weight: 700;
  color: var(--color-green-600);
}
.reservation-success-body {
  margin-top: 0.25rem;
  color: var(--color-text-secondary);
}

.field-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}
.field-input {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 0.75rem 1rem;
  font-size: var(--text-sm);
  font-family: var(--font-body);
  outline: none;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.field-input:focus {
  border-color: var(--color-primary-300);
  box-shadow: 0 0 0 3px var(--color-primary-100);
}
.field-error {
  margin-top: 0.3rem;
  font-size: var(--text-xs);
  color: var(--color-error);
}

.reservation-status-checking {
  padding-block: 0.75rem;
  text-align: center;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.reservation-status {
  margin-bottom: 1.5rem;
  border-radius: var(--radius-xl);
  padding: 1rem;
  font-size: var(--text-sm);
}
.reservation-status-ok {
  background: var(--color-green-100);
}
.reservation-status-headline {
  font-weight: 700;
  color: var(--color-green-600);
  margin-bottom: 0.75rem;
}
.reservation-status-row {
  display: flex;
  justify-content: space-between;
  padding-block: 0.25rem;
}
.reservation-status-total {
  border-top: 1px solid var(--color-border);
  margin-top: 0.5rem;
  padding-top: 0.6rem;
}
.reservation-status-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: var(--color-error);
  font-weight: 600;
}

.reservation-deposit-note {
  margin-top: 1rem;
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
.honeypot-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
</style>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { api } from '@/lib/api'
import { trackEvent } from '@/lib/tracking'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()

const props = defineProps<{ vehicleId?: number }>()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  type: 'contact' as 'contact' | 'rendez_vous' | 'financement',
  preferred_date: '',
  message: '',
  website: '',
})

const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const errors = ref<Record<string, string[]>>({})

async function submit() {
  status.value = 'sending'
  errors.value = {}

  try {
    await api.post('/contacts', {
      ...form,
      vehicle_id: props.vehicleId,
      preferred_date: form.preferred_date || null,
    })
    status.value = 'success'
    trackEvent.requestInfo()
    form.name = ''
    form.phone = ''
    form.email = ''
    form.preferred_date = ''
    form.message = ''
  } catch (e: any) {
    status.value = 'error'
    errors.value = e?.response?.data?.errors ?? {}
  }
}
</script>

<template>
  <form class="form-card" @submit.prevent="submit">
    <h3 class="form-card-title">{{ t('contact.form.title') }}</h3>

    <div v-if="status === 'success'" class="form-success">
      {{ t('contact.form.success') }}
    </div>

    <div v-else class="space-y-4">
      <div class="honeypot-field" aria-hidden="true">
        <label for="contact-website">Website</label>
        <input id="contact-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div>
        <label class="field-label">{{ t('contact.form.name') }}</label>
        <input v-model="form.name" type="text" required class="field-input" />
        <p v-if="errors.name" class="field-error">{{ errors.name[0] }}</p>
      </div>

      <div>
        <label class="field-label">{{ t('contact.form.phone') }}</label>
        <input v-model="form.phone" type="tel" required class="field-input" />
        <p v-if="errors.phone" class="field-error">{{ errors.phone[0] }}</p>
      </div>

      <div>
        <label class="field-label">{{ t('contact.form.email') }}</label>
        <input v-model="form.email" type="email" class="field-input" />
        <p v-if="errors.email" class="field-error">{{ errors.email[0] }}</p>
      </div>

      <div>
        <label class="field-label">{{ t('contact.form.type') }}</label>
        <select v-model="form.type" class="field-input">
          <option value="contact">{{ t('contact.form.typeContact') }}</option>
          <option value="rendez_vous">{{ t('contact.form.typeAppointment') }}</option>
          <option value="financement">{{ t('contact.form.typeFinancing') }}</option>
        </select>
      </div>

      <div v-if="form.type === 'rendez_vous'">
        <label class="field-label">{{ t('contact.form.preferredDate') }}</label>
        <input v-model="form.preferred_date" type="date" class="field-input" />
      </div>

      <div>
        <label class="field-label">{{ t('contact.form.message') }}</label>
        <textarea v-model="form.message" rows="3" class="field-input"></textarea>
      </div>

      <p v-if="status === 'error' && Object.keys(errors).length === 0" class="field-error">
        {{ t('contact.form.genericError') }}
      </p>

      <BaseButton type="submit" :loading="status === 'sending'" full-width size="lg">
        {{ status === 'sending' ? t('contact.form.sending') : t('contact.form.submit') }}
      </BaseButton>
    </div>
  </form>
</template>

<style scoped>
.form-card {
  background: white;
  border-radius: var(--radius-2xl);
  padding: 1.75rem;
  box-shadow: var(--shadow-lg);
}
.form-card-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-xl);
  color: var(--color-primary-700);
  margin-bottom: 1.5rem;
}
.form-success {
  background: var(--color-green-100);
  color: var(--color-green-600);
  font-size: var(--text-sm);
  font-weight: 600;
  padding: 1rem;
  border-radius: var(--radius-xl);
}
.field-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.4rem;
}
.field-input {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 0.65rem 0.9rem;
  font-size: var(--text-sm);
  font-family: var(--font-body);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.field-input:focus {
  outline: none;
  border-color: var(--color-primary-300);
  box-shadow: 0 0 0 3px var(--color-primary-100);
}
.field-error {
  margin-top: 0.35rem;
  font-size: var(--text-xs);
  color: var(--color-error);
}
.honeypot-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
</style>

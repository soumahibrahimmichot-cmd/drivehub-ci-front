<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  type?: 'button' | 'submit'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  fullWidth: false,
  type: 'button',
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="base-button"
    :class="[variant, size, { 'w-full': fullWidth }]"
  >
    <svg v-if="loading" class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: var(--font-display);
  font-weight: 600;
  border-radius: var(--radius-full);
  transition: all var(--transition-base);
  cursor: pointer;
  border: none;
}

.base-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none !important;
}

.sm {
  padding: 0.5rem 1.1rem;
  font-size: 0.8125rem;
}
.md {
  padding: 0.65rem 1.4rem;
  font-size: 0.875rem;
}
.lg {
  padding: 0.85rem 1.75rem;
  font-size: 0.9375rem;
}
.xl {
  padding: 1rem 2.25rem;
  font-size: 1rem;
}

.primary {
  background: var(--color-primary-700);
  color: white;
  box-shadow: var(--shadow-blue);
}
.primary:not(:disabled):hover {
  background: var(--color-primary-900);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.secondary {
  background: var(--color-green-500);
  color: white;
  box-shadow: var(--shadow-green);
}
.secondary:not(:disabled):hover {
  background: var(--color-green-600);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.ghost {
  background: transparent;
  color: var(--color-primary-700);
}
.ghost:not(:disabled):hover {
  background: var(--color-primary-50);
}

.outline {
  background: transparent;
  color: white;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
}
.outline:not(:disabled):hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: white;
}
</style>

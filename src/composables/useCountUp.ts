import { type Ref, ref } from 'vue'

export function useCountUp(target: Ref<number>, duration = 1200) {
  const value = ref(0)
  let frame: number | null = null

  function start() {
    if (frame) cancelAnimationFrame(frame)
    const from = 0
    const to = target.value
    const startTime = performance.now()

    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      value.value = Math.round(from + (to - from) * eased)

      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
  }

  return { value, start }
}

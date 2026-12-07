import type { Ref } from 'vue'
import { demoBanks, rankedBankIds } from '~/data/marketing/request-demo'

export type DemoPhase = 'nearest' | 'ranking' | 'ranked' | 'confirmed'

// How long to wait before entering each phase, in ms.
const STEPS: { phase: DemoPhase, delay: number }[] = [
  { phase: 'ranking', delay: 900 },
  { phase: 'ranked', delay: 1100 },
  { phase: 'confirmed', delay: 1600 },
]

const byDistance = [...demoBanks].sort((a, b) => a.travelMinutes - b.travelMinutes)
const byRank = [...demoBanks].sort((a, b) => rankedBankIds.indexOf(a.id) - rankedBankIds.indexOf(b.id))

/**
 * Drives the request demo: banks first appear nearest-first, Hemogrid ranks them,
 * then the top bank confirms. Plays once when `target` scrolls into view; `replay` runs it again.
 */
export function useRequestDemo(target: Readonly<Ref<HTMLElement | null>>) {
  const phase = ref<DemoPhase>('nearest')
  const isRanked = computed(() => phase.value === 'ranked' || phase.value === 'confirmed')
  const banks = computed(() => (isRanked.value ? byRank : byDistance))

  let timers: ReturnType<typeof setTimeout>[] = []
  let observer: IntersectionObserver | undefined

  function clearTimers() {
    timers.forEach(clearTimeout)
    timers = []
  }

  function play() {
    clearTimers()

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      phase.value = 'confirmed'
      return
    }

    phase.value = 'nearest'
    let elapsed = 0
    for (const step of STEPS) {
      elapsed += step.delay
      timers.push(setTimeout(() => (phase.value = step.phase), elapsed))
    }
  }

  onMounted(() => {
    if (!target.value) return
    observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      play()
      observer?.disconnect()
    }, { threshold: 0.5 })
    observer.observe(target.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    clearTimers()
  })

  return { phase, isRanked, banks, replay: play }
}

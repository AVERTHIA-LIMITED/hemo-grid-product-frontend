import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Eased, momentum-style scrolling across the site. Skipped for people who ask for reduced motion.
export default defineNuxtPlugin(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // Anchor links stop just below the floating nav.
  new Lenis({ autoRaf: true, anchors: { offset: -96 } })
})

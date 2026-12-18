import type Lenis from "lenis"

let lenis: Lenis | null = null

export function registerLenis(instance: Lenis | null) {
  lenis = instance
}

export function scrollToId(id: string, onComplete?: () => void) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) return lenis.scrollTo(el, { onComplete })
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
  if (onComplete) setTimeout(onComplete, reduced ? 0 : 900)
}

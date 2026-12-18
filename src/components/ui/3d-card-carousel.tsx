"use client"

import * as React from "react"
import { ArrowUpRight, BadgeCheck } from "lucide-react"
import { cn } from "@/lib/utils"

/*
 * A vertical stack of 3D cards that flip over as they pass the front. Each card
 * is a link. Wheel, horizontal swipe and arrow keys move the stack, but only
 * while the pointer or focus is on it, and at the first/last card the wheel
 * goes back to the page.
 */

export interface CarouselCard {
  title: string
  eyebrow: string
  meta: string
  href: string
}

export interface CardCarouselProps {
  cards: CarouselCard[]
  /** Index of the front card. Changing it moves the stack there. */
  active?: number
  onActiveChange?: (index: number) => void
  label?: string
  className?: string
}

const THEMES = [
  { video: "/videos/light-trail.mp4", tint: "#3a2412" },
  { video: "/videos/blue-wave.mp4", tint: "#0f2a52" },
  { video: "/videos/purple-rays.mp4", tint: "#2a1748" },
]
const EDGES = [-0.73, 0, 0.73]
const FACE = 1.47
const PERSPECTIVE = 1350
const GAP = 36
const PEEK = -55

const ease = (t: number) => t * t * (3 - 2 * t)
const depthScale = (z: number) => PERSPECTIVE / (PERSPECTIVE - z)
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Distance below centre, depth and flip of a card `a` places behind the front one. */
function place(a: number, h: number, cardH: number) {
  const y1 = cardH + GAP
  const y2 = (h / 2 - PEEK) / depthScale(-60) - cardH / 2
  if (a <= 1) {
    const t = ease(a)
    return { y: t * y1, z: 400 - 180 * t, rot: 132 * t }
  }
  if (a <= 2) {
    const t = ease(a - 1)
    return { y: y1 + t * (y2 - y1), z: 220 - 280 * t, rot: 132 + 43 * t }
  }
  const t = ease(Math.min(a - 2, 1))
  const y3 = (h / 2 + 100) / depthScale(-250) + cardH / 2
  return { y: y2 + t * (y3 - y2), z: -60 - 190 * t, rot: 175 + 20 * t }
}

export function CardCarousel({ cards, active = 0, onActiveChange, label = "Cards", className }: CardCarouselProps) {
  const n = cards.length
  const rootRef = React.useRef<HTMLDivElement>(null)
  const cardRefs = React.useRef<(HTMLAnchorElement | null)[]>([])
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([])
  const onChange = React.useRef(onActiveChange)
  const st = React.useRef({ progress: active, target: active, shown: active, lastInput: 0, touchX: null as number | null })
  const [size, setSize] = React.useState({ cardW: 320, cardH: 201, h: 600 })
  const [front, setFront] = React.useState(active)

  React.useEffect(() => {
    onChange.current = onActiveChange
  })

  React.useEffect(() => {
    if (active === st.current.shown) return
    st.current.target = clamp(active, 0, n - 1)
    st.current.lastInput = performance.now()
  }, [active, n])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const ro = new ResizeObserver(([e]) => {
      const { width: w, height: h } = e.contentRect
      const cardW = Math.round(clamp(Math.min(w * 0.62, h * 0.34 * 1.5925), 180, 336))
      setSize({ cardW, cardH: Math.round(cardW / 1.5925), h })
    })
    ro.observe(root)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const s = st.current
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 }
    let touching = false
    let inView = false

    const move = (by: number) => {
      s.target = clamp(s.target + by, 0, n - 1)
      s.lastInput = performance.now()
    }

    const wheel = (e: WheelEvent) => {
      let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (e.deltaMode === 1) d *= 32
      else if (e.deltaMode === 2) d *= root.clientHeight
      const atEnd = (d < 0 && s.target <= 0) || (d > 0 && s.target >= n - 1)
      if (atEnd) return
      e.preventDefault()
      e.stopPropagation()
      move(d * 0.0018)
    }
    const touchStart = (e: TouchEvent) => {
      touching = true
      s.touchX = e.touches[0]?.clientX ?? null
    }
    const touchMove = (e: TouchEvent) => {
      const x = e.touches[0]?.clientX
      if (s.touchX === null || x === undefined) return
      move((s.touchX - x) * 0.0045)
      s.touchX = x
    }
    const touchEnd = () => {
      touching = false
      s.touchX = null
      s.lastInput = performance.now()
    }
    const key = (e: KeyboardEvent) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
      if (!step) return
      e.preventDefault()
      s.target = Math.round(s.target)
      move(step)
    }
    const pointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const r = root.getBoundingClientRect()
      tilt.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
      tilt.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
    }
    const pointerLeave = () => {
      tilt.tx = 0
      tilt.ty = 0
    }

    const playing = new Set<number>()
    const pauseAll = () => {
      videoRefs.current.forEach((v) => v?.pause())
      playing.clear()
    }
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      if (!inView) pauseAll()
    })
    io.observe(root)

    let raf = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!inView) return
      if (!touching && performance.now() - s.lastInput > 180) s.target += (Math.round(s.target) - s.target) * 0.08
      s.progress = reduced ? s.target : s.progress + (s.target - s.progress) * 0.1
      if (!reduced) {
        tilt.x += (tilt.tx - tilt.x) * 0.08
        tilt.y += (tilt.ty - tilt.y) * 0.08
      }

      const nearest = clamp(Math.round(s.progress), 0, n - 1)
      if (nearest !== s.shown) {
        s.shown = nearest
        setFront(nearest)
        onChange.current?.(nearest)
      }

      for (let i = 0; i < n; i++) {
        const card = cardRefs.current[i]
        const video = videoRefs.current[i]
        if (!card) continue
        const offset = i - s.progress
        const a = Math.abs(offset)

        const play = !reduced && a < 1.6
        if (video && play && !playing.has(i)) {
          playing.add(i)
          if (!video.getAttribute("src")) video.src = video.dataset.src ?? ""
          video.play().catch(() => {})
        } else if (video && !play && playing.delete(i)) video.pause()

        card.style.visibility = a > 3 ? "hidden" : "visible"
        if (a > 3) continue
        const sign = Math.sign(offset)
        const { y, z, rot } = place(a, size.h, size.cardH)
        const focus = Math.max(0, 1 - a)
        const rotX = sign * rot - tilt.y * 12 * focus
        const rotY = tilt.x * 15 * focus
        card.style.zIndex = String(Math.round(z))
        card.style.transform = `translateY(${(sign * y).toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(-3deg)`
      }
    }
    raf = requestAnimationFrame(frame)

    root.addEventListener("wheel", wheel, { passive: false })
    root.addEventListener("touchstart", touchStart, { passive: true })
    root.addEventListener("touchmove", touchMove, { passive: true })
    root.addEventListener("touchend", touchEnd)
    root.addEventListener("touchcancel", touchEnd)
    root.addEventListener("keydown", key)
    root.addEventListener("pointermove", pointer)
    root.addEventListener("pointerleave", pointerLeave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      pauseAll()
      root.removeEventListener("wheel", wheel)
      root.removeEventListener("touchstart", touchStart)
      root.removeEventListener("touchmove", touchMove)
      root.removeEventListener("touchend", touchEnd)
      root.removeEventListener("touchcancel", touchEnd)
      root.removeEventListener("keydown", key)
      root.removeEventListener("pointermove", pointer)
      root.removeEventListener("pointerleave", pointerLeave)
    }
  }, [n, size])

  const face = "absolute inset-0 overflow-hidden rounded-2xl border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,.15)] backface-hidden"

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn(
        "relative flex size-full touch-pan-y items-center justify-center overflow-hidden rounded-3xl outline-none select-none [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] focus-visible:ring-2 focus-visible:ring-orange-300/50",
        className,
      )}
      style={{ perspective: PERSPECTIVE }}
    >
      <div className="absolute transform-3d" style={{ width: size.cardW, height: size.cardH }}>
        {cards.map((card, i) => {
          const theme = THEMES[i % THEMES.length]
          return (
            <a
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              href={card.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={i === front ? 0 : -1}
              aria-label={`${card.title}, ${card.eyebrow}. Opens in a new tab`}
              draggable={false}
              className="group absolute inset-0 cursor-pointer outline-none transform-3d"
              style={{ fontSize: size.cardW / 20 }}
            >
              {EDGES.map((z) => (
                <div key={z} className="absolute inset-0 rounded-2xl bg-[#808080]" style={{ transform: `translateZ(${z}px)` }} />
              ))}

              <div className={face} style={{ transform: `translateZ(${FACE}px)`, background: `linear-gradient(135deg, ${theme.tint}, #0f0f0f)` }}>
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el
                  }}
                  data-src={theme.video}
                  muted
                  loop
                  playsInline
                  preload="none"
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-t from-black/85 via-black/25 to-black/20 p-[1.2em] text-white">
                  <div className="flex items-start justify-between gap-[0.5em]">
                    <span className="text-[0.7em] font-medium tracking-[0.14em] text-white/85 uppercase">{card.eyebrow}</span>
                    <BadgeCheck className="size-[1.4em] shrink-0 text-white/90" />
                  </div>
                  <div>
                    <p className="line-clamp-2 text-[1.05em] leading-tight font-semibold">{card.title}</p>
                    <p className="mt-[0.4em] flex items-center justify-between font-mono text-[0.65em] text-white/70">
                      {card.meta}
                      <span className="flex items-center gap-[0.3em] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        View <ArrowUpRight className="size-[1.3em]" />
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={face}
                style={{
                  transform: `translateZ(${-FACE}px) rotateX(180deg)`,
                  background: `radial-gradient(120% 90% at 30% 20%, ${theme.tint}, #0f0f0f)`,
                }}
              >
                <div className="absolute inset-x-0 top-[1.1em] h-[1.9em] bg-black/85" />
                <div className="absolute bottom-[1.1em] left-[1.2em] font-mono text-white">
                  <p className="text-[0.7em] tracking-[0.14em]">
                    {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  </p>
                  <p className="mt-[0.3em] text-[0.5em] tracking-wide text-white/70 uppercase">
                    {card.eyebrow} • {card.meta}
                  </p>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion"
import { SquareArrowOutUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export type CardStackItem = {
  id: string | number
  title: string
  href?: string
}

export type CardStackProps<T extends CardStackItem> = {
  items: T[]
  initialIndex?: number
  /** How many cards are visible around the active one (odd recommended) */
  maxVisible?: number
  cardWidth?: number
  cardHeight?: number
  /** How much cards overlap each other (0..0.8) */
  overlap?: number
  /** Total fan angle (deg) */
  spreadDeg?: number
  perspectivePx?: number
  depthPx?: number
  tiltXDeg?: number
  activeLiftPx?: number
  activeScale?: number
  inactiveScale?: number
  springStiffness?: number
  springDamping?: number
  loop?: boolean
  autoAdvance?: boolean
  intervalMs?: number
  pauseOnHover?: boolean
  showDots?: boolean
  className?: string
  renderCard: (item: T, state: { active: boolean }) => React.ReactNode
}

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0
  return ((n % len) + len) % len
}

/** Shortest signed offset from the active index to i, wrapping when looping. */
function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active
  if (!loop || len <= 1) return raw
  const alt = raw > 0 ? raw - len : raw + len
  return Math.abs(alt) < Math.abs(raw) ? alt : raw
}

export function CardStack<T extends CardStackItem>({
  items,
  initialIndex = 0,
  maxVisible = 7,
  cardWidth = 520,
  cardHeight = 320,
  overlap = 0.48,
  spreadDeg = 48,
  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,
  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,
  springStiffness = 280,
  springDamping = 28,
  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,
  showDots = true,
  className,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion()
  const len = items.length
  const [active, setActive] = React.useState(() => wrapIndex(initialIndex, len))
  const [hovering, setHovering] = React.useState(false)
  const pressedAt = React.useRef({ x: 0, y: 0 })
  const current = wrapIndex(active, len)

  const maxOffset = Math.max(0, Math.floor(maxVisible / 2))
  const cardSpacing = Math.max(10, Math.round(cardWidth * (1 - overlap)))
  const stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0
  const canGoPrev = loop || current > 0
  const canGoNext = loop || current < len - 1

  const prev = React.useCallback(() => {
    if (len && canGoPrev) setActive((a) => wrapIndex(a - 1, len))
  }, [canGoPrev, len])

  const next = React.useCallback(() => {
    if (len && canGoNext) setActive((a) => wrapIndex(a + 1, len))
  }, [canGoNext, len])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev()
    if (e.key === "ArrowRight") next()
    if (e.key === "Enter" && items[current]?.href) window.open(items[current].href, "_blank", "noopener,noreferrer")
  }

  React.useEffect(() => {
    if (!autoAdvance || reduceMotion || !len || (pauseOnHover && hovering)) return
    const id = window.setInterval(next, Math.max(700, intervalMs))
    return () => window.clearInterval(id)
  }, [autoAdvance, intervalMs, hovering, pauseOnHover, reduceMotion, len, next])

  if (!len) return null
  const activeItem = items[current]!

  return (
    <div className={cn("w-full", className)} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
      <div
        className="relative w-full outline-none focus-visible:ring-2 focus-visible:ring-orange-300/40"
        style={{ height: Math.max(380, cardHeight + 80) }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${activeItem.title}. Use left and right arrows to browse, Enter to open.`}
        onKeyDown={onKeyDown}
      >
        <div className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-48 w-[70%] rounded-full bg-white/5 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[76%] rounded-full bg-black/30 blur-3xl" aria-hidden />

        <div className="absolute inset-0 flex items-end justify-center" style={{ perspective: `${perspectivePx}px` }}>
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, current, len, loop)
              const abs = Math.abs(off)
              if (abs > maxOffset) return null

              const isActive = off === 0
              const x = off * cardSpacing
              const y = abs * 10
              const rotateZ = off * stepDeg
              const rotateX = isActive ? 0 : tiltXDeg
              const scale = isActive ? activeScale : inactiveScale
              const lift = isActive ? -activeLiftPx : 0

              const dragProps = isActive
                ? {
                    drag: "x" as const,
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.18,
                    onDragEnd: (_e: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
                      if (reduceMotion) return
                      const threshold = Math.min(160, cardWidth * 0.22)
                      if (info.offset.x > threshold || info.velocity.x > 650) prev()
                      else if (info.offset.x < -threshold || info.velocity.x < -650) next()
                    },
                  }
                : {}

              return (
                <motion.div
                  key={item.id}
                  className="absolute bottom-0 cursor-pointer overflow-hidden rounded-2xl border-4 border-white/10 shadow-xl will-change-transform select-none"
                  style={{ width: cardWidth, height: cardHeight, zIndex: 100 - abs, transformStyle: "preserve-3d" }}
                  initial={reduceMotion ? false : { opacity: 0, y: y + 40, x, rotateZ, rotateX, scale }}
                  animate={{ opacity: 1, x, y: y + lift, rotateZ, rotateX, scale }}
                  transition={{ type: "spring", stiffness: springStiffness, damping: springDamping }}
                  onPointerDown={(e) => {
                    pressedAt.current = { x: e.clientX, y: e.clientY }
                  }}
                  onClick={(e) => {
                    // a swipe also ends in a click: only treat a still press as one
                    if (Math.hypot(e.clientX - pressedAt.current.x, e.clientY - pressedAt.current.y) > 6) return
                    if (isActive && item.href) window.open(item.href, "_blank", "noopener,noreferrer")
                    else setActive(i)
                  }}
                  {...dragProps}
                >
                  <div className="size-full" style={{ transform: `translateZ(${-abs * depthPx}px)`, transformStyle: "preserve-3d" }}>
                    {renderCard(item, { active: isActive })}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {showDots && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            {items.map((it, idx) => (
              <button
                key={it.id}
                type="button"
                onClick={() => setActive(idx)}
                className={cn("size-2 rounded-full transition", idx === current ? "bg-foreground" : "bg-foreground/30 hover:bg-foreground/50")}
                aria-label={`Go to ${it.title}`}
                aria-current={idx === current}
              />
            ))}
          </div>
          {activeItem.href && (
            <a
              href={activeItem.href}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground transition hover:text-foreground"
              aria-label={`Open ${activeItem.title}`}
            >
              <SquareArrowOutUpRight className="size-4" />
            </a>
          )}
        </div>
      )}
    </div>
  )
}

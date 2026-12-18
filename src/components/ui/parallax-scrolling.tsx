"use client"

import * as React from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import back from "@/assets/parallax/back.webp"
import front from "@/assets/parallax/front.webp"
import middle from "@/assets/parallax/middle.webp"
import { registerLenis } from "@/lib/smooth-scroll"

// Back to front; `null` is the title. `depth` is how far (yPercent) a layer sinks while the header scrolls away.
const LAYERS = [
  { depth: 70, src: back },
  { depth: 55, src: middle },
  { depth: 40, src: null },
  { depth: 10, src: front },
]

export interface ParallaxComponentProps {
  title: React.ReactNode
  subtitle?: React.ReactNode
  /** Page content that scrolls up over the parallax header. */
  children?: React.ReactNode
}

export function ParallaxComponent({ title, subtitle, children }: ParallaxComponentProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis()
    registerLenis(lenis)
    const tick = (time: number) => lenis.raf(time * 1000)
    lenis.on("scroll", ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "[data-parallax-layers]", start: "top top", end: "bottom top", scrub: 0 },
      })
      LAYERS.forEach(({ depth }, i) =>
        tl.to(`[data-parallax-layer="${i}"]`, { yPercent: depth, ease: "none" }, i ? "<" : undefined),
      )
    }, ref)

    return () => {
      ctx.revert()
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      registerLenis(null)
      lenis.destroy()
    }
  }, [])

  return (
    <div ref={ref}>
      <header id="home" className="relative z-2 flex min-h-svh items-center justify-center">
        <div className="absolute inset-x-0 top-0 h-[120%]">
          <div data-parallax-layers className="absolute inset-0 overflow-hidden">
            {LAYERS.map(({ src }, i) =>
              src ? (
                <div key={i} data-parallax-layer={i} className="pointer-events-none absolute inset-x-0 -top-[17.5%] h-[117.5%]">
                  <Image src={src} alt="" fill preload sizes="100vw" className="object-cover" />
                </div>
              ) : (
                <div key={i} data-parallax-layer={i} className="absolute inset-x-0 top-0 flex h-svh flex-col items-center px-4 pt-[18svh] text-center sm:pt-[30svh]">
                  {subtitle && <p className="mb-4 text-base font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)] sm:text-2xl">{subtitle}</p>}
                  <h1 className="bg-linear-to-b from-white via-neutral-200 to-neutral-400 bg-clip-text text-[15vw] leading-[0.95] font-bold tracking-[-0.04em] text-transparent drop-shadow-[0_2px_16px_rgba(0,0,0,0.25)] sm:text-[7.5vw] sm:leading-none">
                    {title}
                  </h1>
                </div>
              ),
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 z-30 h-1/5 bg-linear-to-b from-transparent to-[#050506]" />
          <div className="absolute inset-x-0 -bottom-px z-20 h-0.5 bg-[#050506]" />
        </div>
      </header>
      {/* the header visuals run 20% past it, so leave room for them */}
      <div className="relative bg-[#050506] pt-[20svh]">{children}</div>
    </div>
  )
}

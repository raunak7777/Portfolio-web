"use client"

import * as React from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { CardCarousel } from "@/components/ui/3d-card-carousel"
import { certifications } from "@/lib/portfolio"
import { Section } from "../primitives"

const cards = certifications.map((c) => ({ title: c.name, eyebrow: c.issuer, meta: `Issued ${c.date}`, href: c.url }))
const pad = (i: number) => String(i).padStart(2, "0")
const step =
  "grid size-10 place-items-center rounded-full text-white/70 ring-1 ring-white/15 transition hover:bg-white/8 hover:text-white disabled:pointer-events-none disabled:opacity-25"

export function Certifications() {
  const [active, setActive] = React.useState(0)
  const last = cards.length - 1

  return (
    <Section id="certifications" index="07" kicker="Certifications" title="Courses & credentials" centered>
      <div className="relative mx-auto max-w-3xl">
        <div aria-hidden className="pointer-events-none absolute inset-x-[10%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="relative h-[460px] sm:h-[560px] lg:h-[640px]">
          <CardCarousel cards={cards} active={active} onActiveChange={setActive} label="Certifications" />
        </div>
        <div className="mt-6 flex items-center justify-center gap-5">
          <button type="button" onClick={() => setActive(active - 1)} disabled={active === 0} aria-label="Previous certification" className={step}>
            <ChevronUp className="size-4" />
          </button>
          <p className="w-20 text-center font-mono text-xs tracking-[0.2em] whitespace-nowrap text-white/60" aria-live="polite">
            {pad(active + 1)} / {pad(cards.length)}
          </p>
          <button type="button" onClick={() => setActive(active + 1)} disabled={active === last} aria-label="Next certification" className={step}>
            <ChevronDown className="size-4" />
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-white/35">Scroll or swipe through. Click a card to view the certificate.</p>
      </div>
    </Section>
  )
}

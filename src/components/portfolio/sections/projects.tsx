"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { CardStack } from "@/components/ui/card-stack"
import { projects } from "@/lib/portfolio"
import { cn } from "@/lib/utils"
import { Section } from "../primitives"

const items = projects.map((p, i) => ({ ...p, id: i }))
type Item = (typeof items)[number]

function ProjectCard({ item, active }: { item: Item; active: boolean }) {
  return (
    <div className="relative size-full bg-neutral-900">
      <Image src={item.image} alt="" fill sizes="(min-width: 640px) 520px, 85vw" draggable={false} className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/60 to-black/10" />
      <div className={cn("absolute inset-0 bg-black/45 transition-opacity duration-300", active && "opacity-0")} />
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/85 ring-1 ring-white/15 backdrop-blur-sm">
            {item.tag}
          </span>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-950 transition-opacity",
              active ? "opacity-100" : "opacity-0",
            )}
          >
            GitHub <ArrowUpRight className="size-3" />
          </span>
        </div>
        <div>
          <h3 className="text-lg leading-snug font-semibold text-white sm:text-xl">{item.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">{item.description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {item.highlights.map((h) => (
              <li key={h} className="rounded-md bg-orange-300/10 px-2 py-0.5 font-mono text-[11px] text-orange-200 ring-1 ring-orange-300/20">
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(0)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const cardWidth = Math.round(Math.min(520, width * 0.84))
  const cardHeight = Math.round(cardWidth * (width < 640 ? 0.95 : 0.66))

  return (
    <Section id="projects" index="03" kicker="Projects" title="Selected work" centered>
      <div
        ref={ref}
        className="-my-16 min-h-[560px] overflow-x-clip py-16 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        {width > 0 && (
          <CardStack
            items={items}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
            maxVisible={5}
            overlap={0.55}
            spreadDeg={30}
            autoAdvance
            intervalMs={5000}
            renderCard={(item, { active }) => <ProjectCard item={item} active={active} />}
          />
        )}
      </div>
    </Section>
  )
}

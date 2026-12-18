import Image, { type StaticImageData } from "next/image"
import { ArrowUpRight, Building2, Calendar, MapPin, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type TimelineItem = {
  title: string
  org: string
  period: string
  location?: string
  description?: string
  points?: string[]
  links?: { label: string; href: string }[]
  icon?: LucideIcon
  /** Shown instead of the icon. */
  logo?: StaticImageData
}

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <div className={cn("relative ml-3 max-w-3xl", className)}>
      <div aria-hidden className="absolute top-4 bottom-0 left-0 w-0.5 bg-linear-to-b from-orange-300/40 via-white/10 to-transparent" />

      {items.map(({ title, org, period, location, description, points, links, icon: Icon = Building2, logo }, index) => (
        <div className="relative pb-14 pl-8 last:pb-0 sm:pl-10" key={index}>
          <div aria-hidden className="absolute top-3 left-px size-3 -translate-x-1/2 rounded-full border-2 border-orange-300 bg-[#050506] ring-8 ring-[#050506]" />

          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              {logo ? (
                <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-white/15">
                  <Image src={logo} alt="" fill sizes="44px" className="object-contain" />
                </div>
              ) : (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/6 ring-1 ring-white/10">
                  <Icon className="size-4.5 text-white/60" aria-hidden />
                </div>
              )}
              <span className="text-base font-medium text-white/85">{org}</span>
            </div>

            <div>
              <h3 className="text-xl font-medium tracking-[-0.01em] text-balance text-white">{title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/50">
                <span className="flex items-center gap-2">
                  <Calendar className="size-4" aria-hidden />
                  {period}
                </span>
                {location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="size-4" aria-hidden />
                    {location}
                  </span>
                )}
              </div>
            </div>

            {description && <p className="text-sm text-pretty text-white/60 sm:text-base sm:leading-relaxed">{description}</p>}

            {points && (
              <ul className="space-y-2.5 text-sm text-pretty text-white/60 sm:text-base sm:leading-relaxed">
                {points.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-orange-300/70 sm:mt-[0.7em]" />
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {links && links.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-200 hover:text-white"
                  >
                    {link.label} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

"use client"

import * as React from "react"
import { Award, BookOpen, Briefcase, FolderGit2, GraduationCap, House, Layers, Send, User } from "lucide-react"
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button"
import { LiquidNavbar, type LiquidNavItem } from "@/components/ui/liquid-navbar"
import { scrollToId } from "@/lib/smooth-scroll"

const icon = (Icon: typeof House) => <Icon size={18} strokeWidth={1.8} aria-hidden />

const SECTIONS: (LiquidNavItem & { id: string })[] = [
  { id: "home", label: "Home", icon: icon(House), fx: "glow" },
  { id: "about", label: "About", icon: icon(User), fx: "wave" },
  { id: "experience", label: "Experience", icon: icon(Briefcase), fx: "pop" },
  { id: "projects", label: "Project", icon: icon(FolderGit2), fx: "spin" },
  { id: "skills", label: "Skills", icon: icon(Layers), fx: "pop" },
  { id: "education", label: "Education", icon: icon(GraduationCap), fx: "wave" },
  { id: "publications", label: "Publication", icon: icon(BookOpen), fx: "pop" },
  { id: "certifications", label: "Certification", icon: icon(Award), fx: "spin" },
  { id: "contact", label: "Contact", icon: icon(Send), fx: "plane" },
]
const LABELS = SECTIONS.map(({ id, label }) => ({ id, label }))

const WIDE = "(min-width: 1280px)"

/** Whether the labelled nav fits; null until known, so the WebGL pill only mounts once. */
function useIsWide() {
  return React.useSyncExternalStore<boolean | null>(
    (onChange) => {
      const mq = matchMedia(WIDE)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => matchMedia(WIDE).matches,
    () => null,
  )
}

/** Index of the section crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = React.useState(0)
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(SECTIONS.findIndex((s) => s.id === e.target.id))),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export function SiteNav() {
  const wide = useIsWide()
  const scrolled = useActiveSection()
  // while a click-scroll runs, hold the drop on the target instead of dragging it through every section
  const [target, setTarget] = React.useState<number | null>(null)

  if (wide === null) return null

  const go = (index: number) => {
    setTarget(index)
    scrollToId(SECTIONS[index].id, () => setTarget(null))
  }
  const getStarted = <LiquidMetalButton label="Get Started" width={128} height={42} onClick={() => scrollToId("about")} />

  return wide ? (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-3">
      <LiquidNavbar items={LABELS} active={target ?? scrolled} onChange={go} tone="dark" size="sm" compact={false} />
      {getStarted}
    </div>
  ) : (
    <>
      <div className="fixed top-4 right-4 z-50">{getStarted}</div>
      <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-2">
        <LiquidNavbar items={SECTIONS} active={target ?? scrolled} onChange={go} tone="dark" size="sm" compact />
      </div>
    </>
  )
}

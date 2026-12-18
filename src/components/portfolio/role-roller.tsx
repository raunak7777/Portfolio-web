"use client"

import * as React from "react"
import { MotionConfig } from "framer-motion"
import { TextRoll } from "@/components/ui/text-roll"

const STAGGER = 0.035
const DURATION = 0.4
const HOLD_MS = 2600
const shown = { rotateX: 0 }
const hidden = { rotateX: 90 }

/** Rolls each role in letter by letter, holds it, rolls it out, then the next one in. */
export function RoleRoller({ roles, className }: { roles: string[]; className?: string }) {
  const [index, setIndex] = React.useState(0)
  const [phase, setPhase] = React.useState<"in" | "out">("in")
  const text = roles[index]

  React.useEffect(() => {
    const rollMs = (DURATION + text.length * STAGGER) * 1000
    const id = setTimeout(
      () => {
        if (phase === "in") return setPhase("out")
        setIndex((i) => (i + 1) % roles.length)
        setPhase("in")
      },
      phase === "in" ? rollMs + HOLD_MS : rollMs,
    )
    return () => clearTimeout(id)
  }, [phase, text, roles.length])

  const variants =
    phase === "in"
      ? { enter: { initial: hidden, animate: hidden }, exit: { initial: hidden, animate: shown } }
      : { enter: { initial: shown, animate: hidden }, exit: { initial: hidden, animate: hidden } }

  return (
    <MotionConfig reducedMotion="user">
      <TextRoll
        key={`${index}-${phase}`}
        variants={variants}
        duration={DURATION}
        getEnterDelay={(i) => i * STAGGER}
        getExitDelay={(i) => i * STAGGER}
        transition={{ ease: "easeOut" }}
        className={className}
      >
        {text}
      </TextRoll>
    </MotionConfig>
  )
}

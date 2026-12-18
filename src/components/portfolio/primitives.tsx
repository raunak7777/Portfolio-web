import type * as React from "react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const linkButton = {
  primary: cn(buttonVariants({ size: "lg" }), "h-11 rounded-xl bg-white px-5 text-sm text-neutral-950 hover:bg-white/85"),
  ghost: cn(
    buttonVariants({ variant: "ghost", size: "lg" }),
    "h-11 rounded-xl bg-white/6 px-5 text-sm text-white ring-1 ring-white/15 hover:bg-white/12 hover:text-white",
  ),
}

export function Kicker({ index, label }: { index: string; label: string }) {
  return (
    <p className="font-mono text-xs tracking-[0.22em] text-white/55 uppercase">
      <span className="text-orange-300/90">{index}</span>
      <span className="mx-2 text-white/25">/</span>
      {label}
    </p>
  )
}

export function Section({
  id,
  index,
  kicker,
  title,
  centered,
  className,
  children,
}: {
  id: string
  index?: string
  kicker?: string
  title?: string
  centered?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 px-5 py-24 sm:px-8 md:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl">
        {title && (
          <header className={cn("mb-10 space-y-3 border-b border-white/10 pb-6 md:mb-14", centered && "text-center")}>
            {index && kicker && <Kicker index={index} label={kicker} />}
            <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">{title}</h2>
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export function Glass({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white/3 shadow-[inset_0_1px_0_0_rgba(255,255,255,.06)] ring-1 ring-white/10",
        className,
      )}
      {...props}
    />
  )
}

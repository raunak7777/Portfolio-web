import { ArrowUpRight, Mail } from "lucide-react"
import { profile } from "@/lib/portfolio"
import { Kicker, linkButton, Section } from "../primitives"

export function Contact() {
  return (
    <Section id="contact" className="pb-32 md:pb-40">
      <div className="relative isolate">
        {/* soft light behind the glass, so it has something to frost */}
        <div aria-hidden className="pointer-events-none absolute -z-10 inset-0">
          <div className="absolute top-[8%] left-[12%] size-56 rounded-full bg-orange-500/35 blur-3xl sm:size-72" />
          <div className="absolute right-[10%] bottom-[6%] size-64 rounded-full bg-orange-300/20 blur-3xl sm:size-80" />
        </div>
        <div className="overflow-hidden rounded-3xl bg-white/4 bg-linear-to-br from-white/10 via-white/2 to-transparent px-6 py-14 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,.18),0_30px_80px_-30px_rgba(0,0,0,.8)] ring-1 ring-white/15 backdrop-blur-2xl sm:px-12 md:py-20">
          <Kicker index="08" label="Contact" />
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-white md:text-6xl">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/65">
            I&apos;m open to new roles, collaborations and interesting problems. The quickest way to reach me is email.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className={linkButton.primary}>
              <Mail data-icon="inline-start" /> {profile.email}
            </a>
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={linkButton.ghost}>
                {l.label} <ArrowUpRight data-icon="inline-end" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

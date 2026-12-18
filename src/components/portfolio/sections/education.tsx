import Image from "next/image"
import { education } from "@/lib/portfolio"
import { Glass, Section } from "../primitives"

export function Education() {
  return (
    <Section id="education" index="05" kicker="Education" title="Education">
      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((e) => (
          <Glass key={e.school} className="flex flex-col overflow-hidden">
            <div className="flex h-32 items-center justify-center bg-white px-8 sm:h-36">
              <Image src={e.logo} alt={e.school} sizes="(min-width: 1024px) 360px, 80vw" className="max-h-16 w-auto object-contain sm:max-h-20" />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-white">{e.school}</h3>
              <p className="mt-1 text-white/70">{e.degree}</p>
              <p className="mt-4 font-mono text-xs text-white/45">
                {e.period} · {e.location}
              </p>
            </div>
          </Glass>
        ))}
      </div>
    </Section>
  )
}

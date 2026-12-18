import { Badge } from "@/components/ui/badge"
import { skills } from "@/lib/portfolio"
import { Section } from "../primitives"

export function Skills() {
  return (
    <Section id="skills" index="04" kicker="Skills" title="What I work with">
      <dl className="divide-y divide-white/10 border-y border-white/10">
        {skills.map((g, i) => (
          <div key={g.group} className="grid gap-4 py-6 md:grid-cols-[240px_1fr] md:gap-10 md:py-7">
            <dt className="flex items-baseline gap-3 text-base font-medium text-white/90">
              <span className="font-mono text-xs text-orange-300/80">{String(i + 1).padStart(2, "0")}</span>
              {g.group}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <Badge key={item} variant="outline" className="h-7 rounded-full border-white/12 bg-white/3 px-3 text-[13px] font-normal text-white/75">
                  {item}
                </Badge>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

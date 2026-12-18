import { BookOpen } from "lucide-react"
import { Timeline } from "@/components/ui/timeline"
import { publications } from "@/lib/portfolio"
import { Section } from "../primitives"

export function Publications() {
  return (
    <Section id="publications" index="06" kicker="Publications" title="Publications">
      <Timeline
        items={publications.map((p) => ({
          title: p.title,
          org: p.venue,
          period: p.date,
          links: [{ label: "Read on IEEE Xplore", href: p.href }],
          icon: BookOpen,
        }))}
      />
    </Section>
  )
}

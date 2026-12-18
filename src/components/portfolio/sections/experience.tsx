import { Timeline } from "@/components/ui/timeline"
import { experience } from "@/lib/portfolio"
import { Section } from "../primitives"

export function Experience() {
  return (
    <Section id="experience" index="02" kicker="Experience" title="Where I've worked">
      <Timeline
        items={experience.map((job) => ({ title: job.role, org: job.company, period: job.period, location: job.location, points: job.points, logo: job.logo }))}
      />
    </Section>
  )
}

import { about } from "@/lib/portfolio"
import { Glass, Section } from "../primitives"

/** Renders `**phrase**` as highlighted text. */
function highlight(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="text-white">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export function About() {
  const last = about.journey.length - 1

  return (
    <Section id="about" index="01" kicker="About" title={about.lead}>
      <p className="max-w-3xl text-lg leading-relaxed text-pretty text-white/55 sm:text-xl sm:leading-relaxed">{highlight(about.story)}</p>

      <ol className="mt-14 grid grid-cols-2 gap-y-8 border-t border-white/10 sm:grid-cols-4">
        {about.journey.map((place, i) => (
          <li key={place} className="relative pt-6 pr-4">
            <span
              aria-hidden
              className={`absolute -top-[5px] left-0 size-2.5 rounded-full ring-4 ring-[#050506] ${i === last ? "bg-orange-300" : "bg-white/30"}`}
            />
            <p className="font-mono text-xs tracking-[0.2em] text-white/35">{i === last ? "NOW" : String(i + 1).padStart(2, "0")}</p>
            <p className={`mt-2 text-lg font-medium sm:text-xl ${i === last ? "text-white" : "text-white/70"}`}>{place}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {[
          ["On paper", about.onPaper],
          ["In practice", about.inPractice],
        ].map(([label, text]) => (
          <Glass key={label} className="p-7 sm:p-8">
            <p className="font-mono text-xs tracking-[0.2em] text-orange-300/90 uppercase">{label}</p>
            <p className="mt-4 text-lg leading-relaxed text-white/85 sm:text-xl">{text}</p>
          </Glass>
        ))}
      </div>

      <p className="mt-14 max-w-2xl border-l-2 border-orange-300/60 pl-5 text-lg leading-relaxed text-white/70 italic sm:text-xl">{about.closing}</p>
    </Section>
  )
}

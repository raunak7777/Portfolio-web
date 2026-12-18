import { ParallaxComponent } from "@/components/ui/parallax-scrolling"
import { RoleRoller } from "@/components/portfolio/role-roller"
import { SiteNav } from "@/components/portfolio/site-nav"
import { About, Certifications, Contact, Education, Experience, Projects, Publications, Skills } from "@/components/portfolio/sections"
import { profile } from "@/lib/portfolio"

export default function Home() {
  return (
    <>
      <SiteNav />
      <ParallaxComponent title={profile.name} subtitle={<RoleRoller roles={profile.roles} className="text-orange-300" />}>
        <main className="text-white">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Publications />
          <Certifications />
          <Contact />
        </main>
      </ParallaxComponent>
    </>
  )
}

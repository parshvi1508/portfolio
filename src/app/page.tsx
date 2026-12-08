import { NavEditorial } from '@/components/nav/NavEditorial'
import { HeroCinematic } from '@/components/hero/HeroCinematic'
import { AboutCinematic } from '@/components/about/AboutCinematic'
import { ProjectsCinematic } from '@/components/projects/ProjectsCinematic'
import { InsightsCinematic } from '@/components/insights/InsightsCinematic'
import { ContactCinematic } from '@/components/contact/ContactCinematic'
import { AgentMascot } from '@/components/agent/AgentMascot'

export default function HomePage() {
  return (
    <>
      <NavEditorial />
      <main>
        <HeroCinematic />
        <AboutCinematic />
        <ProjectsCinematic />
        <InsightsCinematic />
      </main>
      <ContactCinematic />
      <AgentMascot />
    </>
  )
}

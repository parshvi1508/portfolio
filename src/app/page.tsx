import { Nav } from '@/components/nav/Nav'
import { HeroLab } from '@/components/hero/HeroLab'
import { Experience } from '@/components/experience/Experience'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { Achievements } from '@/components/achievements/Achievements'
import { Now } from '@/components/now/Now'
import { Education } from '@/components/education/Education'
import { Positions } from '@/components/positions/Positions'
import { Contact } from '@/components/contact/Contact'
import { DecisionGrid } from '@/components/decisions/DecisionGrid'
import { SectionDivider } from '@/components/ui/SectionDivider'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <div className="section-breathe"><HeroLab /></div>
        <SectionDivider />
        <div className="section-breathe"><Experience /></div>
        <SectionDivider />
        <div className="section-breathe"><ProjectGrid /></div>
        <SectionDivider />
        <div className="section-breathe"><Achievements /></div>
        <SectionDivider />
        <div className="section-breathe"><DecisionGrid /></div>
        <SectionDivider />
        <div className="section-breathe"><Now /></div>
        <SectionDivider />
        <div className="section-breathe"><Education /></div>
        <SectionDivider />
        <div className="section-breathe"><Positions /></div>
      </main>
      <Contact />
    </>
  )
}

import { NavEditorial } from '@/components/nav/NavEditorial'
import { HeroCinematic } from '@/components/hero/HeroCinematic'
import { AboutCinematic } from '@/components/about/AboutCinematic'
import { Experience } from '@/components/experience/Experience'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { Contact } from '@/components/contact/Contact'

export default function HomePage() {
  return (
    <>
      <NavEditorial />
      <main>
        <HeroCinematic />
        <AboutCinematic />
        <div className="section-editorial">
          <Experience />
        </div>
        <div className="divider-editorial" />
        <div id="work" className="section-editorial">
          <ProjectGrid />
        </div>
      </main>
      <div id="contact">
        <Contact />
      </div>
    </>
  )
}

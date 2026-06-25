import { Hero } from '@/components/home/hero'
import { Stats } from '@/components/home/stats'
import { About } from '@/components/home/about'
import { SkillsMatrix } from '@/components/home/skills-matrix'
import { Roadmap } from '@/components/home/roadmap'
import { Contact } from '@/components/home/contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <SkillsMatrix />
      <Roadmap />
      <Contact />
    </>
  )
}

import type { Metadata } from 'next'
import { Hero } from '@/components/home/hero'
import { Stats } from '@/components/home/stats'
import { About } from '@/components/home/about'
import { SkillsMatrix } from '@/components/home/skills-matrix'
import { Roadmap } from '@/components/home/roadmap'
import { Contact } from '@/components/home/contact'

export const metadata: Metadata = {
  title: '个人简介 — Yara',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <SkillsMatrix />
      <div className="section-divider" />
      <Roadmap />
      <div className="section-divider" />
      <Contact />
    </>
  )
}

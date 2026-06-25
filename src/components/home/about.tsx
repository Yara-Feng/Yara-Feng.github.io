import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { ABOUT_PARAGRAPHS } from '@/lib/constants'

export function About() {
  return (
    <section id="about" className="bg-[#FAFAFA]">
      <Container>
        <Reveal>
          <SectionTitle>关于我</SectionTitle>
        </Reveal>
        <div className="max-w-[720px] mx-auto">
          <Reveal>
            <p className="text-xl font-semibold text-heading mb-7 leading-[1.6]">
              {ABOUT_PARAGRAPHS[0]}
            </p>
          </Reveal>
          {ABOUT_PARAGRAPHS.slice(1).map((text, i) => (
            <Reveal key={i}>
              <p className="text-base text-body mb-5 leading-[1.9]">
                {text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

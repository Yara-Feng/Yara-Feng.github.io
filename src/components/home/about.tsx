import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { ABOUT_PARAGRAPHS } from '@/lib/constants'

export function About() {
  return (
    <section id="about" className="py-28">
      <Container>
        <Reveal>
          <SectionTitle>关于我</SectionTitle>
        </Reveal>

        <div className="max-w-[760px] mx-auto">
          {/* Lead paragraph — prominent */}
          <Reveal>
            <div className="relative mb-12 pl-8 border-l-[3px] border-accent">
              <p className="text-[20px] font-semibold text-heading leading-[1.65]">
                {ABOUT_PARAGRAPHS[0]}
              </p>
            </div>
          </Reveal>

          {/* Body paragraphs with decorative numbering */}
          {ABOUT_PARAGRAPHS.slice(1).map((text, i) => (
            <Reveal key={i}>
              <div className="flex gap-5 mb-5 group">
                <span className="flex-shrink-0 w-7 h-7 mt-0.5 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[11px] font-bold text-muted group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  {i + 2}
                </span>
                <p className="text-[15px] text-body leading-[1.9]">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

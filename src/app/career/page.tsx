import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { careers } from '@/lib/content'

export const metadata: Metadata = {
  title: '职业经历 — Yara',
}

export default function CareerPage() {
  return (
    <section className="pt-[calc(80px+80px)] pb-32">
      <Container>
        <Reveal>
          <SectionTitle>职业经历</SectionTitle>
        </Reveal>

        <div className="relative max-w-[800px] mx-auto pl-10">
          {/* Timeline line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-color-border" />

          {careers
            .sort((a, b) => a.order - b.order)
            .map((career) => (
              <Reveal key={career.slug}>
                <div className="relative mb-10">
                  {/* Timeline dot */}
                  <div className="absolute left-[-40px] top-7 w-6 h-6 rounded-full bg-bg border-2 border-accent flex items-center justify-center z-[2]">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>

                  {/* Career card */}
                  <Link
                    href={`/career/${career.slug}`}
                    className="block bg-bg rounded-card shadow-card p-8 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
                  >
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-6 flex-wrap">
                      <h3 className="text-[22px] font-bold">{career.company}</h3>
                      <span className="text-[15px] font-medium text-accent bg-accent/10 px-[14px] py-1 rounded-full">
                        {career.role}
                      </span>
                      {career.order === careers.length && (
                        <span className="text-xs font-semibold text-accent-aux bg-accent-aux/10 px-3 py-1 rounded-full ml-auto">
                          职业生涯起点
                        </span>
                      )}
                    </div>

                    {/* Body: highlights as two columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-5">
                      <div>
                        <h4 className="text-[13px] font-semibold text-muted uppercase tracking-[0.08em] mb-3">
                          主要职责
                        </h4>
                        <ul className="space-y-1">
                          {career.highlights.slice(0, Math.ceil(career.highlights.length / 2)).map((h: string) => (
                            <li key={h} className="text-sm text-body pl-4 relative before:content-[''] before:absolute before:left-0 before:top-3 before:w-1.5 before:h-1.5 before:rounded-full before:bg-color-border">
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[13px] font-semibold text-muted uppercase tracking-[0.08em] mb-3">
                          核心成果
                        </h4>
                        <ul className="space-y-1">
                          {career.highlights.slice(Math.ceil(career.highlights.length / 2)).map((h: string) => (
                            <li key={h} className="text-sm text-body pl-4 relative before:content-[''] before:absolute before:left-0 before:top-3 before:w-1.5 before:h-1.5 before:rounded-full before:bg-color-border">
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Note */}
                    {career.note && (
                      <p className="text-sm text-muted italic leading-[1.6]">
                        {career.note}
                      </p>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-color-border">
                      {career.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="inline-block text-xs font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full transition-colors duration-200 hover:bg-[#E8E8E8] hover:text-heading"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </div>
              </Reveal>
            ))}
        </div>
      </Container>
    </section>
  )
}

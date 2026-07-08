import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { careers } from '@/lib/content'

export const metadata: Metadata = {
  title: '职业经历 — Yara',
}

function formatPeriod(startDate: string, endDate?: string): string {
  if (!endDate) return `${startDate} — 至今`
  return `${startDate} — ${endDate}`
}

export default function CareerPage() {
  const sorted = [...careers].sort((a, b) => a.order - b.order)

  return (
    <section className="pt-[calc(80px+80px)] pb-32 min-h-screen">
      <Container>
        <Reveal>
          <SectionTitle>职业经历</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-14 max-w-[520px] mx-auto">
            从安全服务到 SOC 运营，逐步积累安全领域的深度与广度
          </p>
        </Reveal>

        <div className="relative max-w-[800px] mx-auto pl-12">
          {/* Timeline line */}
          <div className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/40 via-color-border to-color-border" />

          {sorted.map((career, index) => (
            <Reveal key={career.slug}>
              <div className="relative mb-8">
                {/* Timeline dot */}
                <div
                  className={`absolute left-[-48px] top-6 w-[13px] h-[13px] rounded-full border-2 z-[2] transition-colors duration-300 ${
                    index === 0
                      ? 'border-accent bg-accent shadow-[0_0_0_4px_rgba(79,140,255,0.15)]'
                      : 'border-color-border bg-white'
                  }`}
                />

                {/* Career card */}
                <Link
                  href={`/career/${career.slug}`}
                  className="group block bg-white rounded-card shadow-card border border-color-border/60 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover hover:border-accent/20"
                >
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-[20px] font-bold text-heading group-hover:text-accent transition-colors duration-200">
                        {career.company}
                      </h3>
                      <span className="text-[13px] font-medium text-accent bg-accent/[0.07] px-3 py-1 rounded-full">
                        {career.role}
                      </span>
                    </div>
                    <span className="text-[13px] text-muted font-medium whitespace-nowrap">
                      {formatPeriod(career.startDate, career.endDate)}
                    </span>
                  </div>

                  {/* Summary */}
                  {career.summary && (
                    <p className="text-sm text-muted mb-5 leading-[1.7]">
                      {career.summary}
                    </p>
                  )}

                  {/* Responsibilities & Achievements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    {career.responsibilities.length > 0 && (
                      <div>
                        <h4 className="text-[12px] font-semibold text-muted uppercase tracking-[0.08em] mb-3">
                          工作职责
                        </h4>
                        <ul className="space-y-1.5">
                          {career.responsibilities.slice(0, 3).map((r: string) => (
                            <li
                              key={r}
                              className="flex items-start gap-2.5 text-[13px] text-body"
                            >
                              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent/50 mt-[7px]" />
                              <span className="leading-[1.6]">{r}</span>
                            </li>
                          ))}
                          {career.responsibilities.length > 3 && (
                            <li className="text-[12px] text-muted pl-5">
                              +{career.responsibilities.length - 3} 项
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                    {career.achievements.length > 0 && (
                      <div>
                        <h4 className="text-[12px] font-semibold text-muted uppercase tracking-[0.08em] mb-3">
                          核心成就
                        </h4>
                        <ul className="space-y-1.5">
                          {career.achievements.slice(0, 3).map((a: string) => (
                            <li
                              key={a}
                              className="flex items-start gap-2.5 text-[13px] text-body"
                            >
                              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#2DA87A]/60 mt-[7px]" />
                              <span className="leading-[1.6]">{a}</span>
                            </li>
                          ))}
                          {career.achievements.length > 3 && (
                            <li className="text-[12px] text-muted pl-5">
                              +{career.achievements.length - 3} 项
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Note */}
                  {career.note && (
                    <p className="text-[13px] text-muted italic leading-[1.6] mb-4 pl-4 border-l-2 border-color-border">
                      {career.note}
                    </p>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-color-border">
                    {career.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="inline-block text-[12px] font-medium text-muted bg-[#F5F5F5] px-2.5 py-1 rounded-full transition-colors duration-200 hover:bg-[#E8E8E8] hover:text-heading"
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

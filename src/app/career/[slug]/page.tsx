import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { BackLink } from '@/components/shared/back-link'
import { careers } from '@/lib/content'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return careers.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const career = careers.find((c) => c.slug === params.slug)
  if (!career) return { title: '未找到' }
  return {
    title: `${career.company} — ${career.role} — Yara`,
  }
}

export default function CareerDetailPage({ params }: Props) {
  const career = careers.find((c) => c.slug === params.slug)
  if (!career) notFound()

  const period = career.endDate
    ? `${career.startDate} — ${career.endDate}`
    : `${career.startDate} — 至今`

  return (
    <article className="pt-[calc(80px+60px)] pb-32 min-h-screen">
      <Container>
        <BackLink href="/career" label="返回职业经历" />

        <div className="max-w-[760px]">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="text-[13px] font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full">
                {period}
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <h1 className="text-[36px] font-bold tracking-[-0.03em] text-heading">
                {career.company}
              </h1>
              <span className="text-[15px] font-semibold text-accent bg-accent/[0.07] px-4 py-1.5 rounded-full">
                {career.role}
              </span>
            </div>

            {career.summary && (
              <p className="text-[15px] text-muted leading-[1.8] max-w-[640px]">
                {career.summary}
              </p>
            )}
          </header>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-12">
            {career.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-[12px] font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 工作职责 */}
          {career.responsibilities.length > 0 && (
            <section className="mb-10">
              <h2 className="text-[20px] font-bold text-heading mb-5 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-accent inline-block" />
                工作职责
              </h2>
              <div className="bg-white rounded-card border border-color-border/60 p-7">
                <ul className="space-y-3">
                  {career.responsibilities.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-3 text-[15px] text-body leading-[1.7]"
                    >
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent/60 mt-[10px]" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* 核心成就 */}
          {career.achievements.length > 0 && (
            <section className="mb-10">
              <h2 className="text-[20px] font-bold text-heading mb-5 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#2DA87A] inline-block" />
                核心成就
              </h2>
              <div className="bg-white rounded-card border border-color-border/60 p-7">
                <ul className="space-y-3">
                  {career.achievements.map((a) => (
                    <li
                      key={a}
                      className="flex items-start gap-3 text-[15px] text-body leading-[1.7]"
                    >
                      <span className="flex-shrink-0 text-[#2DA87A] font-bold mt-0.5">✓</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Note */}
          {career.note && (
            <blockquote className="border-l-[3px] border-accent pl-6 py-2 my-8 text-[15px] text-muted italic leading-[1.7]">
              {career.note}
            </blockquote>
          )}
        </div>
      </Container>
    </article>
  )
}

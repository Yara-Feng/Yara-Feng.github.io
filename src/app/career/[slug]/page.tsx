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

  return (
    <article className="pt-[calc(80px+60px)] pb-32">
      <Container>
        <BackLink href="/career" label="返回职业经历" />

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <h1 className="text-[36px] font-bold tracking-[-0.03em]">
              {career.company}
            </h1>
            <span className="text-[15px] font-medium text-accent bg-accent/10 px-[14px] py-1 rounded-full">
              {career.role}
            </span>
          </div>
          <p className="text-base text-muted max-w-[720px]">{career.summary}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {career.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block text-xs font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Detail content — structured render of MDX body */}
        <div className="max-w-[720px] prose-styles">
          {/* Highlights */}
          {career.highlights.length > 0 && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-4 text-heading">核心成果</h2>
              <ul className="space-y-2">
                {career.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-body pl-5 relative before:content-[''] before:absolute before:left-0 before:top-3 before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Note */}
          {career.note && (
            <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 text-muted italic">
              {career.note}
            </blockquote>
          )}
        </div>
      </Container>
    </article>
  )
}

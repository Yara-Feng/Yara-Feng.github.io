import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { BackLink } from '@/components/shared/back-link'
import { aiLabProjects } from '@/lib/content'
import { cn } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return aiLabProjects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = aiLabProjects.find((p) => p.slug === params.slug)
  if (!project) return { title: '未找到' }
  return {
    title: `${project.title} — AI Lab — Yara`,
    description: project.summary,
  }
}

const badgeColorMap: Record<string, { text: string; bg: string }> = {
  blue: { text: 'text-accent', bg: 'bg-accent/10' },
  green: { text: 'text-[#2DA87A]', bg: 'bg-[#2DA87A]/10' },
  purple: { text: 'text-accent-aux', bg: 'bg-accent-aux/10' },
}

const borderColorMap: Record<string, string> = {
  blue: 'border-accent',
  green: 'border-[#2DA87A]',
  purple: 'border-accent-aux',
}

export default function AILabDetailPage({ params }: Props) {
  const project = aiLabProjects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  const colors = badgeColorMap[project.badgeColor] || badgeColorMap.blue

  return (
    <article className="pt-[calc(80px+60px)] pb-32 min-h-screen">
      <Container>
        <BackLink href="/ai-lab" label="返回 AI Lab" />

        {/* Header */}
        <div className="mb-10">
          <span
            className={cn(
              'inline-block font-en text-xs font-bold tracking-[0.06em] uppercase mb-4',
              colors.text
            )}
          >
            {project.badge}
          </span>
          <h1 className="text-[36px] font-bold tracking-[-0.03em] mb-3">
            {project.title}
          </h1>
          <p className="text-base text-muted max-w-[720px]">{project.summary}</p>
        </div>

        {/* Detail card */}
        <div
          className={cn(
            'max-w-[720px] bg-bg rounded-card shadow-card p-8',
            `border-t-[3px] ${borderColorMap[project.badgeColor] || borderColorMap.blue}`
          )}
        >
          {/* Features */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-heading mb-4">实现内容</h2>
            <div className="flex flex-wrap gap-2">
              {project.features.map((f) => (
                <span
                  key={f}
                  className="text-[13px] font-medium text-body bg-[#F8F8F8] px-3 py-1 rounded-full border border-color-border"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          {project.techStack.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-heading mb-4">技术栈</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Result */}
          <div>
            <h2 className="text-lg font-semibold text-heading mb-3">项目收获</h2>
            <p className="text-body leading-relaxed">{project.result}</p>
          </div>
        </div>
      </Container>
    </article>
  )
}

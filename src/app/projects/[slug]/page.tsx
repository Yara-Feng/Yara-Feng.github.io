import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { BackLink } from '@/components/shared/back-link'
import { projects } from '@/lib/content'
import { cn } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) return { title: '未找到' }
  return {
    title: `${project.title} — Yara`,
    description: project.summary,
  }
}

const categoryLabels: Record<string, { label: string; className: string }> = {
  security: { label: '安全项目', className: 'text-accent bg-accent/10' },
  development: { label: '开发项目', className: 'text-[#2DA87A] bg-[#2DA87A]/10' },
  ai: { label: 'AI 项目', className: 'text-accent-aux bg-accent-aux/10' },
}

const statusLabels: Record<string, { label: string; className: string }> = {
  completed: { label: '已完成', className: 'text-[#2DA87A] bg-[#2DA87A]/10' },
  'in-progress': { label: '进行中', className: 'text-accent bg-accent/10' },
  planned: { label: '规划中', className: 'text-muted bg-[#F5F5F5]' },
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  const cat = categoryLabels[project.category] || categoryLabels.security
  const status = statusLabels[project.status] || statusLabels.completed

  return (
    <article className="pt-[calc(80px+60px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <BackLink href="/projects" label="返回项目列表" />

        <div className="max-w-[760px]">
          {/* Header */}
          <header className="mb-10">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-accent/[0.07] flex items-center justify-center mb-6">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
            </div>

            <h1 className="text-[36px] font-bold tracking-[-0.03em] text-heading mb-3">
              {project.title}
            </h1>
            <p className="text-[15px] text-muted leading-[1.8] max-w-[640px]">
              {project.summary}
            </p>
          </header>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            <span className={cn('text-[12px] font-semibold px-3 py-1 rounded-full', cat.className)}>
              {cat.label}
            </span>
            <span className={cn('text-[12px] font-medium px-3 py-1 rounded-full', status.className)}>
              {status.label}
            </span>
            <span className="text-[13px] text-muted">{project.date}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-12">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-[12px] font-medium text-accent bg-accent/[0.06] px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Results */}
          <section className="mb-12">
            <h2 className="text-[20px] font-bold text-heading mb-5 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-[#2DA87A] inline-block" />
              项目成果
            </h2>
            <div className="bg-white rounded-card border border-color-border/60 p-7">
              <ul className="space-y-3">
                {project.results.map((r) => (
                  <li
                    key={r}
                    className="flex items-start gap-3 text-[15px] text-body leading-[1.7]"
                  >
                    <span className="flex-shrink-0 text-[#2DA87A] font-bold mt-0.5">✓</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Detail content */}
          <div className="bg-white rounded-card border border-color-border/60 p-8">
            <div className="space-y-8">
              <div>
                <h3 className="text-[17px] font-bold text-heading mb-3 flex items-center gap-2">
                  <span className="text-base">📋</span> 项目背景
                </h3>
                <p className="text-[15px] text-body leading-[1.8]">
                  该项目旨在解决安全运营过程中的实际痛点，通过系统化方法提升安全运营效率和效果。
                </p>
              </div>
              <div>
                <h3 className="text-[17px] font-bold text-heading mb-3 flex items-center gap-2">
                  <span className="text-base">💡</span> 解决方案
                </h3>
                <p className="text-[15px] text-body leading-[1.8]">
                  采用分阶段实施策略，结合自动化工具与流程优化，形成可持续运营的安全能力。
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </article>
  )
}

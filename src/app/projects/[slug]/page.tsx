import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { BackLink } from '@/components/shared/back-link'
import { projects } from '@/lib/content'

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

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  return (
    <article className="pt-[calc(80px+60px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <BackLink href="/projects" label="返回项目列表" />

        {/* Header */}
        <div className="mb-10">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </div>
          <h1 className="text-[36px] font-bold tracking-[-0.03em] mb-3">
            {project.title}
          </h1>
          <p className="text-base text-muted max-w-[720px]">{project.summary}</p>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
            {project.category === 'security' ? '安全项目' : project.category}
          </span>
          <span className="text-xs font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full">
            {project.status === 'completed' ? '已完成' : project.status}
          </span>
          <span className="text-xs text-muted">{project.date}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block text-xs font-medium text-accent bg-accent/10 px-2.5 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Results */}
        <div className="max-w-[720px] mb-12">
          <h2 className="text-2xl font-bold mb-4 text-heading">项目成果</h2>
          <ul className="space-y-2">
            {project.results.map((r) => (
              <li
                key={r}
                className="text-body pl-5 relative before:content-['✓'] before:absolute before:left-0 before:top-1 before:text-xs before:font-bold before:text-accent"
              >
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Detail sections from frontmatter */}
        <div className="max-w-[720px] bg-bg rounded-card shadow-card p-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-heading mb-3">项目背景</h3>
              <p className="text-body leading-relaxed">
                该项目旨在解决安全运营过程中的实际痛点，通过系统化方法提升安全运营效率和效果。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-3">解决方案</h3>
              <p className="text-body leading-relaxed">
                采用分阶段实施策略，结合自动化工具与流程优化，形成可持续运营的安全能力。
              </p>
            </div>
          </div>
        </div>
      </Container>
    </article>
  )
}

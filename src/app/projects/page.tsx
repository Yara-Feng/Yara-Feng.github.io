import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { projects } from '@/lib/content'

export const metadata: Metadata = {
  title: '项目作品 — Yara',
}

const categoryLabels: Record<string, { label: string; color: string }> = {
  security: { label: '安全项目', color: 'text-accent bg-accent/10' },
  development: { label: '开发项目', color: 'text-[#2DA87A] bg-[#2DA87A]/10' },
  ai: { label: 'AI 项目', color: 'text-accent-aux bg-accent-aux/10' },
}

const statusLabels: Record<string, string> = {
  completed: '已完成',
  'in-progress': '进行中',
  planned: '规划中',
}

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => a.order - b.order)

  return (
    <section className="pt-[calc(80px+80px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <Reveal>
          <SectionTitle>项目作品</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-14 max-w-[520px] mx-auto">
            安全运营实践中的核心项目，覆盖资产管理、漏洞运营与 SOC 优化
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((project) => {
            const cat = categoryLabels[project.category] || categoryLabels.security
            return (
              <Reveal key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block bg-white rounded-card shadow-card border border-color-border/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-accent/20"
                >
                  {/* Icon + Status */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-accent/[0.07] flex items-center justify-center transition-colors duration-300 group-hover:bg-accent">
                      <svg
                        width="26" height="26" viewBox="0 0 24 24" fill="none"
                        stroke="#4F8CFF" strokeWidth="1.5"
                        className="transition-colors duration-300 group-hover:stroke-white"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="9" y1="21" x2="9" y2="9" />
                      </svg>
                    </div>
                    <span className="text-[11px] font-semibold text-muted bg-[#F5F5F5] px-2.5 py-1 rounded-full">
                      {statusLabels[project.status] || project.status}
                    </span>
                  </div>

                  {/* Category + Date */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${cat.color}`}>
                      {cat.label}
                    </span>
                    <span className="text-[12px] text-muted">{project.date}</span>
                  </div>

                  {/* Title + Summary */}
                  <h3 className="text-lg font-bold text-heading mb-2.5 group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-[13px] text-muted leading-[1.7] mb-5">
                    {project.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.slice(0, 4).map((tag: string) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium text-accent bg-accent/[0.06] px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[11px] font-medium text-muted">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Results */}
                  <ul className="pt-4 border-t border-color-border space-y-1.5">
                    {project.results.slice(0, 3).map((r: string) => (
                      <li
                        key={r}
                        className="text-[13px] text-body pl-5 relative before:content-['✓'] before:absolute before:left-0 before:top-px before:text-[11px] before:font-bold before:text-[#2DA87A]"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

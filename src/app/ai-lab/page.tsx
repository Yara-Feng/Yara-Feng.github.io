import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { aiLabProjects } from '@/lib/content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'AI Lab — Yara',
}

const badgeConfig: Record<string, { text: string; bg: string; border: string; dot: string }> = {
  blue: {
    text: 'text-accent',
    bg: 'bg-accent/[0.06]',
    border: 'border-accent/30',
    dot: 'bg-accent',
  },
  green: {
    text: 'text-[#2DA87A]',
    bg: 'bg-[#2DA87A]/[0.06]',
    border: 'border-[#2DA87A]/30',
    dot: 'bg-[#2DA87A]',
  },
  purple: {
    text: 'text-accent-aux',
    bg: 'bg-accent-aux/[0.06]',
    border: 'border-accent-aux/30',
    dot: 'bg-accent-aux',
  },
}

export default function AILabPage() {
  const sorted = [...aiLabProjects].sort((a, b) => a.order - b.order)

  return (
    <section className="pt-[calc(80px+80px)] pb-32 min-h-screen">
      <Container>
        <Reveal>
          <SectionTitle>AI Lab</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-14 max-w-[520px] mx-auto">
            探索 AI 与安全的交叉领域，用 Agent 和自动化重塑工作流
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((project) => {
            const config = badgeConfig[project.badgeColor] || badgeConfig.blue
            return (
              <Reveal key={project.slug}>
                <Link
                  href={`/ai-lab/${project.slug}`}
                  className={cn(
                    'group block bg-white rounded-card shadow-card border border-color-border/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover',
                    `hover:${config.border.replace('/30', '/50')}`
                  )}
                  style={{ borderTopWidth: '3px', borderTopColor: 'var(--color-accent)' }}
                >
                  {/* Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className={cn('w-2 h-2 rounded-full', config.dot)} />
                    <span
                      className={cn(
                        'font-en text-[11px] font-bold tracking-[0.06em] uppercase',
                        config.text
                      )}
                    >
                      {project.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[17px] font-bold text-heading mb-3 group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </h3>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.features.slice(0, 4).map((f: string) => (
                      <span
                        key={f}
                        className="text-[12px] font-medium text-body bg-[#F8F8F8] px-2.5 py-1 rounded-full border border-color-border"
                      >
                        {f}
                      </span>
                    ))}
                    {project.features.length > 4 && (
                      <span className="text-[12px] text-muted self-center">
                        +{project.features.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Tech stack */}
                  {project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((t: string) => (
                        <span
                          key={t}
                          className="text-[11px] font-medium text-muted bg-[#F5F5F5] px-2.5 py-0.5 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Result */}
                  <p className="text-[13px] text-muted leading-[1.7] pt-4 border-t border-color-border">
                    {project.result}
                  </p>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

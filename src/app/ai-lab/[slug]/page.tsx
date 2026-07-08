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

const badgeConfig: Record<string, { text: string; bg: string; border: string; dot: string }> = {
  blue: {
    text: 'text-accent',
    bg: 'bg-accent/[0.06]',
    border: 'border-accent',
    dot: 'bg-accent',
  },
  green: {
    text: 'text-[#2DA87A]',
    bg: 'bg-[#2DA87A]/[0.06]',
    border: 'border-[#2DA87A]',
    dot: 'bg-[#2DA87A]',
  },
  purple: {
    text: 'text-accent-aux',
    bg: 'bg-accent-aux/[0.06]',
    border: 'border-accent-aux',
    dot: 'bg-accent-aux',
  },
}

export default function AILabDetailPage({ params }: Props) {
  const project = aiLabProjects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  const config = badgeConfig[project.badgeColor] || badgeConfig.blue

  return (
    <article className="pt-[calc(80px+60px)] pb-32 min-h-screen">
      <Container>
        <BackLink href="/ai-lab" label="返回 AI Lab" />

        <div className="max-w-[760px]">
          {/* Header */}
          <header className="mb-10">
            <div className="flex items-center gap-2.5 mb-4">
              <span className={cn('w-2.5 h-2.5 rounded-full', config.dot)} />
              <span
                className={cn(
                  'font-en text-[12px] font-bold tracking-[0.06em] uppercase',
                  config.text
                )}
              >
                {project.badge}
              </span>
            </div>

            <h1 className="text-[36px] font-bold tracking-[-0.03em] text-heading mb-3">
              {project.title}
            </h1>
            <p className="text-[15px] text-muted leading-[1.8] max-w-[640px]">
              {project.summary}
            </p>
          </header>

          {/* Detail card */}
          <div
            className={cn(
              'bg-white rounded-card border border-color-border/60 p-8 space-y-8'
            )}
            style={{ borderTopWidth: '3px', borderTopColor: 'var(--color-accent)' }}
          >
            {/* Features */}
            <section>
              <h2 className="text-[17px] font-bold text-heading mb-4 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-accent inline-block" />
                实现内容
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.features.map((f) => (
                  <span
                    key={f}
                    className="text-[13px] font-medium text-body bg-[#F8F8F8] px-3.5 py-1.5 rounded-lg border border-color-border"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </section>

            {/* Tech Stack */}
            {project.techStack.length > 0 && (
              <section>
                <h2 className="text-[17px] font-bold text-heading mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-accent-aux inline-block" />
                  技术栈
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-[12px] font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Result */}
            <section>
              <h2 className="text-[17px] font-bold text-heading mb-4 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#2DA87A] inline-block" />
                项目收获
              </h2>
              <div className="bg-[#FAFAFA] rounded-xl p-5">
                <p className="text-[15px] text-body leading-[1.8]">{project.result}</p>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </article>
  )
}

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

const badgeColorMap: Record<string, string> = {
  blue: 'text-accent',
  green: 'text-[#2DA87A]',
  purple: 'text-accent-aux',
}

export default function AILabPage() {
  return (
    <section className="pt-[calc(80px+80px)] pb-32 min-h-screen">
      <Container>
        <Reveal>
          <SectionTitle>AI Lab</SectionTitle>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiLabProjects
            .sort((a, b) => a.order - b.order)
            .map((project) => (
              <Reveal key={project.slug}>
                <Link
                  href={`/ai-lab/${project.slug}`}
                  className="block bg-bg rounded-card shadow-card p-8 border-t-[3px] border-accent transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Badge */}
                  <span
                    className={cn(
                      'inline-block font-en text-xs font-bold tracking-[0.06em] uppercase mb-4',
                      badgeColorMap[project.badgeColor] || badgeColorMap.blue
                    )}
                  >
                    {project.badge}
                  </span>

                  <h3 className="text-lg font-semibold mb-4">{project.title}</h3>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.map((f: string) => (
                      <span
                        key={f}
                        className="text-[13px] font-medium text-body bg-[#F8F8F8] px-3 py-1 rounded-full border border-color-border"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech stack */}
                  {project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((t: string) => (
                        <span
                          key={t}
                          className="text-xs font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Result */}
                  <p className="text-sm text-muted leading-[1.6]">{project.result}</p>
                </Link>
              </Reveal>
            ))}
        </div>
      </Container>
    </section>
  )
}

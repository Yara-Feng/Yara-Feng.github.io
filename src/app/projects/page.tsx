import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { projects } from '@/lib/content'

export const metadata: Metadata = {
  title: '项目作品 — Yara',
}

export default function ProjectsPage() {
  return (
    <section className="pt-[calc(80px+80px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <Reveal>
          <SectionTitle>核心项目</SectionTitle>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects
            .sort((a, b) => a.order - b.order)
            .map((project) => (
              <Reveal key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block bg-bg rounded-card shadow-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                  </div>

                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-sm text-muted leading-[1.7] mb-5">
                    {project.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Results */}
                  <ul className="pt-5 border-t border-color-border space-y-1">
                    {project.results.map((r: string) => (
                      <li
                        key={r}
                        className="text-sm text-body pl-5 relative before:content-['✓'] before:absolute before:left-0 before:top-1 before:text-xs before:font-bold before:text-accent"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            ))}
        </div>
      </Container>
    </section>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { blogs } from '@/lib/content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: '学习记录 — Yara',
}

const categoryConfig: Record<string, { label: string; color: string; icon: string }> = {
  security: { label: '网络安全', color: 'text-accent border-accent', icon: '🔐' },
  'ai-dev': { label: 'AI 开发', color: 'text-accent-aux border-accent-aux', icon: '🤖' },
  career: { label: '职业成长', color: 'text-[#2DA87A] border-[#2DA87A]', icon: '📈' },
}

export default function BlogPage() {
  const posts = blogs.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <section className="pt-[calc(80px+80px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <Reveal>
          <SectionTitle>学习沉淀</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-14 max-w-[520px] mx-auto">
            记录技术探索与职业成长中的思考，持续输出，以写促学
          </p>
        </Reveal>

        <div className="max-w-[900px] mx-auto">
          {(['security', 'ai-dev', 'career'] as const).map((cat) => {
            const catPosts = posts.filter((p) => p.category === cat)
            if (catPosts.length === 0) return null
            const config = categoryConfig[cat]

            return (
              <Reveal key={cat}>
                <div className="mb-10">
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-color-border">
                    <span className="text-lg">{config.icon}</span>
                    <h3 className={cn('text-[16px] font-bold', config.color.split(' ')[0])}>
                      {config.label}
                    </h3>
                    <span className="text-[12px] text-muted ml-auto">
                      {catPosts.length} 篇文章
                    </span>
                  </div>

                  {/* Post list */}
                  <div className="space-y-1">
                    {catPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex items-center gap-4 text-sm py-3 px-4 rounded-xl transition-all duration-200 hover:bg-white hover:shadow-sm"
                      >
                        {/* Date badge */}
                        <time className="flex-shrink-0 text-[12px] text-muted font-medium w-[92px]">
                          {post.date}
                        </time>

                        {/* Title */}
                        <span className="flex-1 text-body leading-[1.5] group-hover:text-heading transition-colors duration-200 font-medium">
                          {post.title}
                        </span>

                        {/* Arrow indicator */}
                        <svg
                          width="16" height="16" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2"
                          className="flex-shrink-0 text-color-border group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

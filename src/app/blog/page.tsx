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

const categoryLabels: Record<string, string> = {
  security: '网络安全',
  'ai-dev': 'AI 开发',
  career: '职业成长',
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
        </Reveal>

        <div className="max-w-[900px] mx-auto">
          {/* Group by category */}
          {(['security', 'ai-dev', 'career'] as const).map((cat) => {
            const catPosts = posts.filter((p) => p.category === cat)
            if (catPosts.length === 0) return null

            return (
              <Reveal key={cat}>
                <div className="mb-10">
                  <h3 className="text-[15px] font-bold text-heading mb-5 pb-3 border-b-2 border-heading">
                    {categoryLabels[cat]}
                  </h3>
                  <div className="space-y-1">
                    {catPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="block text-sm text-body py-2.5 px-3.5 rounded-[10px] transition-all duration-200 hover:bg-[#F0F0F0] hover:text-heading hover:pl-[18px] leading-[1.5]"
                      >
                        {post.title}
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

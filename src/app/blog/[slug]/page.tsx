import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { BackLink } from '@/components/shared/back-link'
import { blogs } from '@/lib/content'
import { cn } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogs.find((b) => b.slug === params.slug)
  if (!post) return { title: '未找到' }
  return {
    title: `${post.title} — Yara`,
    description: post.summary,
  }
}

const categoryConfig: Record<string, { label: string; color: string; icon: string }> = {
  security: { label: '网络安全', color: 'text-accent bg-accent/10', icon: '🔐' },
  'ai-dev': { label: 'AI 开发', color: 'text-accent-aux bg-accent-aux/10', icon: '🤖' },
  career: { label: '职业成长', color: 'text-[#2DA87A] bg-[#2DA87A]/10', icon: '📈' },
}

export default function BlogDetailPage({ params }: Props) {
  const post = blogs.find((b) => b.slug === params.slug)
  if (!post) notFound()

  const cat = categoryConfig[post.category] || categoryConfig.security

  return (
    <article className="pt-[calc(80px+60px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <BackLink href="/blog" label="返回学习记录" />

        <div className="max-w-[760px]">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className={cn('text-[12px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5', cat.color)}>
                <span>{cat.icon}</span>
                {cat.label}
              </span>
              <time className="text-[13px] text-muted font-medium">{post.date}</time>
            </div>

            <h1 className="text-[36px] font-bold tracking-[-0.03em] text-heading mb-4 leading-[1.2]">
              {post.title}
            </h1>
            <p className="text-[15px] text-muted leading-[1.8]">
              {post.summary}
            </p>
          </header>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-12">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block text-[12px] font-medium text-muted bg-white border border-color-border/80 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Article body */}
          <div className="bg-white rounded-card border border-color-border/60 p-8 md:p-10">
            <div className="prose-content">
              <p>
                本文详细记录了相关实践过程中的思考与总结。
              </p>
              <p>
                后续版本中，此区域将通过 Velite 编译的 MDX 内容自动填充，
                呈现完整的文章正文、代码示例与图表。
              </p>
            </div>
          </div>
        </div>
      </Container>
    </article>
  )
}

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { BackLink } from '@/components/shared/back-link'
import { blogs } from '@/lib/content'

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

const categoryLabels: Record<string, string> = {
  security: '网络安全',
  'ai-dev': 'AI 开发',
  career: '职业成长',
}

export default function BlogDetailPage({ params }: Props) {
  const post = blogs.find((b) => b.slug === params.slug)
  if (!post) notFound()

  return (
    <article className="pt-[calc(80px+60px)] pb-32 bg-[#FAFAFA] min-h-screen">
      <Container>
        <BackLink href="/blog" label="返回学习记录" />

        {/* Header */}
        <header className="mb-12 max-w-[720px]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
              {categoryLabels[post.category] || post.category}
            </span>
            <time className="text-sm text-muted">{post.date}</time>
          </div>
          <h1 className="text-[36px] font-bold tracking-[-0.03em] mb-4">
            {post.title}
          </h1>
          <p className="text-base text-muted">{post.summary}</p>
        </header>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-12">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs font-medium text-muted bg-[#F5F5F5] px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Article body */}
        <div className="max-w-[720px] bg-bg rounded-card shadow-card p-8 md:p-12">
          <div className="text-body leading-[1.9] space-y-6">
            <p>
              本文详细记录了相关实践过程中的思考与总结。
              后续版本中，此区域将通过 Velite 编译的 MDX 内容自动填充。
            </p>
          </div>
        </div>
      </Container>
    </article>
  )
}

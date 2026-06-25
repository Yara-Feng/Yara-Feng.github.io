import Link from 'next/link'
import { Container } from '@/components/layout/container'

export default function NotFound() {
  return (
    <section className="pt-[calc(80px+120px)] pb-32 min-h-screen text-center">
      <Container>
        <h1 className="text-[72px] font-bold text-heading mb-4">404</h1>
        <p className="text-lg text-muted mb-8">页面不存在</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center h-12 px-8 text-[15px] font-semibold font-en rounded-full bg-heading text-white transition-all duration-250 hover:bg-[#333]"
        >
          返回首页
        </Link>
      </Container>
    </section>
  )
}

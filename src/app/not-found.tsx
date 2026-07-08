import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center px-4">
        <h1 className="text-[72px] font-bold text-heading tracking-[-0.03em] mb-2">
          404
        </h1>
        <p className="text-[18px] text-muted mb-8">
          页面未找到
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[15px] font-medium bg-heading text-white hover:bg-heading/85 transition-all duration-200"
        >
          返回首页
        </Link>
      </div>
    </div>
  )
}

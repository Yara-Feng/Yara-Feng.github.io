import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Yara · Cyber Security Engineer · AI Builder · Continuous Learner',
  description:
    '从一线安全服务到安全运营管理，正在探索 AI 如何改变网络安全行业。',
  openGraph: {
    title: 'Yara · Cyber Security Engineer',
    description: '从一线安全服务到安全运营管理，正在探索 AI 如何改变网络安全行业。',
    type: 'website',
    locale: 'zh_CN',
  },
}

// ---- 导航组件（内联，保持简单）----

const NAV_ITEMS = [
  { id: 'about', label: '关于' },
  { id: 'career', label: '经历' },
  { id: 'projects', label: '项目' },
  { id: 'skills', label: '技能' },
  { id: 'contact', label: '联系' },
]

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[80px] bg-white/82 backdrop-blur-[20px] shadow-sm">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10 flex items-center justify-between h-full">
        <a href="#" className="text-[22px] font-bold text-[#111] tracking-[-0.02em]">
          Yara
        </a>
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-4 py-2 rounded-full text-[15px] font-medium text-[#555] hover:text-[#111] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="py-12 bg-white border-t border-[#eee]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10 text-center">
        <p className="text-[14px] text-[#888]">
          &copy; {new Date().getFullYear()} Yara. Built with Next.js
        </p>
      </div>
    </footer>
  )
}

// ---- 根布局 ----

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className="font-sans antialiased text-[#555] bg-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

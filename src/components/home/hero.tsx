import { Container } from '@/components/layout/container'
import { Reveal } from '@/components/shared/reveal'
import { Button } from '@/components/shared/button'

export function Hero() {
  return (
    <section className="pt-[calc(80px+100px)] pb-16 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-[-120px] right-[-80px] w-[500px] h-[500px] rounded-full bg-accent/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-100px] w-[350px] h-[350px] rounded-full bg-accent-aux/[0.04] blur-3xl pointer-events-none" />

      <Container className="relative z-[1]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 lg:gap-24 items-center">
            {/* Left — text content */}
            <div className="max-w-[600px]">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/[0.07] text-accent text-[13px] font-medium mb-8 tracking-[0.02em]">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                欢迎来到我的个人主页
              </div>

              <h1 className="text-[56px] font-bold leading-[1.12] tracking-[-0.04em] mb-8">
                <span className="block">Hi，我是</span>
                <span className="block text-accent">Yara</span>
              </h1>

              <p className="text-[17px] text-body leading-[1.9] mb-4">
                网络安全工程师 · AI Builder
              </p>
              <p className="text-[15px] text-muted leading-[1.8] mb-10 max-w-[520px]">
                拥有网络安全服务、SOC 运营、安全管理及安全产品实践经验。
                目前专注于 AI Agent、自动化工具开发以及网络安全与人工智能的结合方向，
                持续探索如何通过 AI 提升安全运营效率。
              </p>

              <div className="flex gap-4">
                <Button href="#" variant="primary">
                  下载简历
                </Button>
                <Button href="#contact" variant="outline">
                  联系我
                </Button>
              </div>
            </div>

            {/* Right — avatar card */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Decorative ring */}
                <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-accent/20 via-transparent to-accent-aux/20 blur-sm" />
                {/* Avatar placeholder */}
                <div className="relative w-[300px] h-[360px] rounded-[28px] bg-white shadow-card border-[1.5px] border-color-border flex flex-col items-center justify-center overflow-hidden">
                  {/* Gradient top strip */}
                  <div className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-accent/[0.08] to-transparent" />
                  <svg
                    width="100"
                    height="100"
                    viewBox="0 0 120 120"
                    fill="none"
                    className="opacity-30 relative z-[1]"
                  >
                    <circle cx="60" cy="42" r="22" stroke="#111" strokeWidth="2" />
                    <path d="M22 102 Q22 62 60 62 Q98 62 98 102" stroke="#111" strokeWidth="2" />
                  </svg>
                  <p className="text-[13px] text-muted mt-3 relative z-[1]">添加你的照片</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

import { Container } from '@/components/layout/container'
import { Reveal } from '@/components/shared/reveal'
import { Button } from '@/components/shared/button'

export function Hero() {
  return (
    <section className="pt-[calc(80px+80px)] pb-10">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-0 items-center">
            {/* Left — 60% area */}
            <div className="max-w-[600px]">
              <p className="text-lg font-medium text-muted mb-4 tracking-[0.02em]">
                Hi，我是 Yara
              </p>
              <h1 className="text-[56px] font-bold leading-[1.15] tracking-[-0.04em] mb-8">
                <span className="block">Cyber Security</span>
                <span className="block">Engineer</span>
                <span className="block text-accent">&amp; AI Builder</span>
              </h1>
              <p className="text-[17px] text-body leading-[1.9] mb-10">
                拥有网络安全服务、SOC 运营、安全管理及安全产品实践经验。
                <br />
                目前专注于 AI Agent、自动化工具开发以及网络安全与人工智能的结合方向。
                <br />
                持续探索如何通过 AI 提升安全运营效率。
              </p>
              <div className="flex gap-4">
                <Button href="#" variant="primary">
                  下载简历
                </Button>
                <Button href="/#contact" variant="outline">
                  联系我
                </Button>
              </div>
            </div>

            {/* Right — 40% area (avatar placeholder) */}
            <div className="flex justify-center lg:justify-center">
              <div className="w-[320px] h-[380px] rounded-[32px] bg-gradient-to-br from-[#F5F7FA] to-[#E8ECF1] flex items-center justify-center border-[1.5px] border-color-border overflow-hidden">
                <svg
                  width="120"
                  height="120"
                  viewBox="0 0 120 120"
                  fill="none"
                  className="opacity-35"
                >
                  <circle cx="60" cy="45" r="20" stroke="#111" strokeWidth="2" />
                  <path d="M25 100 Q25 65 60 65 Q95 65 95 100" stroke="#111" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

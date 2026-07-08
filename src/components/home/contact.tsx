import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { CONTACT_METHODS } from '@/lib/constants'

const iconMap: Record<string, React.ReactNode> = {
  email: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  github: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
    </svg>
  ),
  wechat: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  xiaohongshu: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
}

export function Contact() {
  return (
    <section id="contact" className="py-28 bg-[#FAFAFA]">
      <Container>
        <Reveal>
          <SectionTitle>联系我</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-12 max-w-[480px] mx-auto leading-[1.7]">
            欢迎交流以下方向：网络安全 · AI Agent · 自动化工作流 · 职业成长 · 技术学习
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-[860px] mx-auto">
          {CONTACT_METHODS.map((method) => (
            <Reveal key={method.key}>
              <a
                href={method.href}
                target={method.key === 'github' ? '_blank' : undefined}
                rel={method.key === 'github' ? 'noopener noreferrer' : undefined}
                className="group flex flex-col items-center text-center p-7 bg-white rounded-card border border-color-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-accent/25"
              >
                <div className="w-[48px] h-[48px] rounded-2xl bg-[#F8F8F8] flex items-center justify-center text-heading mb-3 transition-all duration-300 group-hover:bg-heading group-hover:text-white group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
                  {iconMap[method.key]}
                </div>
                <span className="text-[12px] font-semibold text-muted uppercase tracking-[0.08em] mb-1.5">
                  {method.label}
                </span>
                <span className="text-[13px] font-medium text-heading break-all">
                  {method.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

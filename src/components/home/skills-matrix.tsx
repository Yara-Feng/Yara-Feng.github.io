import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { SKILL_CATEGORIES } from '@/lib/constants'

const iconMap: Record<string, React.ReactNode> = {
  security: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  network: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
  development: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  ai: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="15" x2="12" y2="15" />
    </svg>
  ),
  management: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
}

const colorConfig: Record<string, { bg: string; text: string; border: string; hoverBg: string }> = {
  accent: {
    bg: 'bg-accent/[0.07]',
    text: 'text-accent',
    border: 'border-accent/20',
    hoverBg: 'group-hover:bg-accent',
  },
  'accent-aux': {
    bg: 'bg-accent-aux/[0.08]',
    text: 'text-accent-aux',
    border: 'border-accent-aux/20',
    hoverBg: 'group-hover:bg-accent-aux',
  },
}

export function SkillsMatrix() {
  return (
    <section id="skills" className="py-28 bg-[#FAFAFA]">
      <Container>
        <Reveal>
          <SectionTitle>技术能力</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-14 max-w-[520px] mx-auto">
            横跨安全、网络、开发、AI 与管理五大领域，持续拓宽技术边界
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1100px] mx-auto">
          {SKILL_CATEGORIES.map((cat) => {
            const colors = colorConfig[cat.color] || colorConfig.accent
            return (
              <Reveal key={cat.key}>
                <div className="group bg-white rounded-card shadow-card border border-color-border/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl ${colors.bg} ${colors.text} flex items-center justify-center transition-colors duration-300 ${colors.hoverBg} group-hover:text-white`}>
                      {iconMap[cat.key]}
                    </div>
                    <h3 className="text-[17px] font-bold text-heading">{cat.title}</h3>
                  </div>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block text-[13px] font-medium text-heading bg-[#F8F8F8] px-3 py-1.5 rounded-lg border border-color-border/80 transition-all duration-200 hover:bg-heading hover:text-white hover:border-heading cursor-default"
                      >
                        {skill}
                      </span>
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

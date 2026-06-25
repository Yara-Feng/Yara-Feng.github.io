import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { SKILL_CATEGORIES } from '@/lib/constants'

const iconMap: Record<string, React.ReactNode> = {
  security: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  network: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
  development: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  ai: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B58AF3" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="15" x2="12" y2="15" />
    </svg>
  ),
  management: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F8CFF" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
}

const iconBgMap: Record<string, string> = {
  accent: 'bg-accent/10',
  'accent-aux': 'bg-accent-aux/10',
}

export function SkillsMatrix() {
  return (
    <section id="skills">
      <Container>
        <Reveal>
          <SectionTitle>技能矩阵</SectionTitle>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <Reveal key={cat.key}>
              <div className="bg-bg rounded-card shadow-card p-8 transition-transform duration-300 hover:-translate-y-0.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                    iconBgMap[cat.color] || 'bg-accent/[0.06]'
                  }`}
                >
                  {iconMap[cat.key]}
                </div>
                <h3 className="text-lg font-bold mb-5">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block text-[13px] font-medium text-heading bg-[#F8F8F8] px-[14px] py-1.5 rounded-full border border-color-border transition-all duration-200 hover:bg-heading hover:text-white hover:border-heading"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

import { Container } from '@/components/layout/container'
import { Reveal } from '@/components/shared/reveal'
import { STATS } from '@/lib/constants'

const statIcons: Record<number, React.ReactNode> = {
  0: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  1: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  ),
  2: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  3: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="15" x2="12" y2="15" />
    </svg>
  ),
}

export function Stats() {
  return (
    <section className="pt-6 pb-24">
      <Container>
        <Reveal>
          <p className="text-center text-[13px] font-semibold text-muted uppercase tracking-[0.12em] mb-10">
            关键数据
          </p>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label}>
              <div className="group text-center py-9 px-5 rounded-card bg-white shadow-card border border-color-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-accent/20">
                <div className="w-10 h-10 mx-auto mb-4 rounded-xl bg-accent/[0.07] flex items-center justify-center text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  {statIcons[i]}
                </div>
                <span className="block font-en text-[44px] font-bold text-heading tracking-[-0.04em] leading-none mb-2">
                  {stat.number}
                  <span className="text-xl font-semibold text-accent">
                    {stat.plus}
                  </span>
                </span>
                <span className="block text-[14px] text-muted font-medium">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

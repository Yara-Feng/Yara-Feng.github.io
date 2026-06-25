import { Container } from '@/components/layout/container'
import { Reveal } from '@/components/shared/reveal'
import { STATS } from '@/lib/constants'

export function Stats() {
  return (
    <section className="pt-10 pb-20">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <Reveal key={stat.label}>
              <div className="text-center py-10 px-6 rounded-card bg-bg shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="block font-en text-[48px] font-bold text-heading tracking-[-0.04em] leading-none mb-2">
                  {stat.number}
                  <span className="text-2xl font-semibold text-accent">
                    {stat.plus}
                  </span>
                </span>
                <span className="block text-[15px] text-muted">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

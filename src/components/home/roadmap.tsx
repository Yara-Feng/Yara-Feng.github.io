import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { ROADMAP } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-[#FAFAFA]">
      <Container>
        <Reveal>
          <SectionTitle>成长路线图</SectionTitle>
        </Reveal>
        <div className="max-w-[480px] mx-auto text-center">
          {ROADMAP.map((item, i) => (
            <Reveal key={i}>
              <div>
                {/* Arrow between items */}
                {i > 0 && (
                  <div className="text-[22px] text-color-border py-1.5 font-light">
                    ↓
                  </div>
                )}

                {/* Roadmap item */}
                <div
                  className={cn(
                    'inline-flex items-center gap-3 py-4 px-6 rounded-full bg-bg border border-color-border transition-all duration-300',
                    item.highlight && 'bg-heading border-heading text-white',
                    item.accent && 'bg-accent/[0.08] border-accent',
                    item.future &&
                      'bg-gradient-to-br from-accent/[0.06] to-accent-aux/[0.06] border-2 border-dashed border-accent-aux py-5 px-7'
                  )}
                >
                  {item.year && (
                    <span
                      className={cn(
                        'font-en text-sm font-bold text-accent bg-accent/10 px-3 py-1 rounded-full',
                        item.future && 'bg-accent-aux/[0.15] text-accent-aux'
                      )}
                    >
                      {item.year}
                    </span>
                  )}
                  <span
                    className={cn(
                      'text-[15px] font-medium text-heading',
                      item.highlight && 'text-white',
                      item.accent && 'text-accent font-bold',
                      item.future && 'text-heading'
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

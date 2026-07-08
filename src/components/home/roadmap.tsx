import { Container } from '@/components/layout/container'
import { SectionTitle } from '@/components/shared/section-title'
import { Reveal } from '@/components/shared/reveal'
import { ROADMAP } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Roadmap() {
  return (
    <section id="roadmap" className="py-28">
      <Container>
        <Reveal>
          <SectionTitle>成长路线图</SectionTitle>
          <p className="text-center text-[15px] text-muted -mt-10 mb-14">
            从安全工程师到 AI Architect 的演进之路
          </p>
        </Reveal>

        <div className="max-w-[520px] mx-auto">
          {ROADMAP.map((item, i) => (
            <Reveal key={i}>
              <div className="flex items-start gap-5">
                {/* Left: connector column */}
                <div className="flex flex-col items-center self-stretch">
                  {/* Dot */}
                  <div
                    className={cn(
                      'w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 mt-[7px]',
                      item.future
                        ? 'border-accent-aux bg-accent-aux/20'
                        : item.highlight
                          ? 'border-heading bg-heading'
                          : item.accent
                            ? 'border-accent bg-accent'
                            : 'border-color-border bg-white'
                    )}
                  />
                  {/* Connector line */}
                  {i < ROADMAP.length - 1 && (
                    <div className="w-0.5 flex-1 min-h-[24px] bg-color-border my-1" />
                  )}
                </div>

                {/* Right: content */}
                <div
                  className={cn(
                    'flex-1 flex items-center gap-3 py-3 px-5 rounded-xl border transition-all duration-300',
                    item.highlight &&
                      'bg-heading border-heading text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)]',
                    item.accent &&
                      'bg-accent/[0.06] border-accent/30',
                    item.future &&
                      'bg-gradient-to-r from-accent/[0.05] to-accent-aux/[0.05] border-2 border-dashed border-accent-aux/40',
                    !item.highlight && !item.accent && !item.future &&
                      'bg-white border-color-border/80 hover:border-color-border hover:shadow-sm'
                  )}
                >
                  {item.year && (
                    <span
                      className={cn(
                        'flex-shrink-0 font-en text-xs font-bold px-2.5 py-1 rounded-full',
                        item.future
                          ? 'bg-accent-aux/[0.15] text-accent-aux'
                          : item.highlight
                            ? 'bg-white/20 text-white'
                            : 'bg-accent/10 text-accent'
                      )}
                    >
                      {item.year}
                    </span>
                  )}
                  <span
                    className={cn(
                      'text-[14px] font-medium',
                      item.highlight
                        ? 'text-white'
                        : item.accent
                          ? 'text-accent font-bold'
                          : item.future
                            ? 'text-heading font-semibold'
                            : 'text-body'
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

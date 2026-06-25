import { Container } from '@/components/layout/container'
import { FOOTER_TEXT } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="py-12 border-t border-color-border">
      <Container>
        <p className="text-center text-[13px] text-muted">
          {FOOTER_TEXT}
        </p>
      </Container>
    </footer>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { NAV_LINKS, SITE } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function isActive(href: string): boolean {
    if (href.startsWith('/#')) {
      // Hash links are only active on home page
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 h-nav z-[1000] glass-nav border-b border-color-border transition-shadow duration-300',
        scrolled && 'shadow-[0_1px_20px_rgba(0,0,0,0.06)]'
      )}
    >
      <Container className="h-full flex items-center justify-between">
        <Link
          href="/"
          className="font-en text-[22px] font-bold text-heading tracking-[-0.03em]"
        >
          {SITE.name}
        </Link>

        <ul className="hidden md:flex gap-1.5">
          {NAV_LINKS.map((link) => (
            <li key={link.href + link.label}>
              <Link
                href={link.href}
                className={cn(
                  'inline-block px-[18px] py-2 text-sm font-medium rounded-full transition-all duration-250',
                  'hover:text-heading hover:bg-black/4',
                  isActive(link.href)
                    ? 'bg-heading text-white'
                    : 'text-body'
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  )
}

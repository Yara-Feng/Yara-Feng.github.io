import { cn } from '@/lib/utils'
import Link from 'next/link'

type ButtonVariant = 'primary' | 'outline'

interface ButtonProps {
  href: string
  variant?: ButtonVariant
  children: React.ReactNode
  className?: string
  external?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-heading text-white hover:bg-[#333] hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)]',
  outline:
    'bg-transparent text-heading border-[1.5px] border-color-border hover:border-heading hover:-translate-y-px',
}

export function Button({
  href,
  variant = 'primary',
  children,
  className,
  external,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center h-12 px-8 text-[15px] font-semibold font-en rounded-full transition-all duration-250',
    variantStyles[variant],
    className
  )

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}

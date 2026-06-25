import { cn } from '@/lib/utils'

interface ContainerProps {
  children: React.ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('max-w-site mx-auto px-10 md:px-6', className)}>
      {children}
    </div>
  )
}

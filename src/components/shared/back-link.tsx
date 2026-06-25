import Link from 'next/link'

interface BackLinkProps {
  href: string
  label?: string
}

export function BackLink({ href, label = '返回列表' }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center text-sm text-muted hover:text-heading transition-colors duration-200 mb-8"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="mr-1.5"
      >
        <polyline points="15 18 9 12 15 6" />
      </svg>
      {label}
    </Link>
  )
}

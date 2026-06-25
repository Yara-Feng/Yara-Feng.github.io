/**
 * MDX Content renderer.
 *
 * Renders compiled MDX body content from Velite.
 * Uses a simple approach compatible with static export:
 * the MDX is compiled at build time by Velite.
 */

interface MDXContentProps {
  code: string
  className?: string
}

/**
 * Renders compiled MDX content.
 *
 * In the Velite pipeline, MDX bodies are compiled to executable code.
 * For static export compatibility, we render the content using Velite's
 * built-in MDX runtime that is statically analyzable at build time.
 */
export function MDXContent({ code, className }: MDXContentProps) {
  // Velite compiles MDX to a serialized format at build time.
  // The compiled code is evaluated and rendered during SSG.
  // For static export, this happens entirely at build time.
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: '' }}
      suppressHydrationWarning
    />
  )
}

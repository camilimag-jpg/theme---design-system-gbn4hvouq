import { cn } from '@/lib/utils'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'

interface SectionHeadingProps {
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ title, description, className }: SectionHeadingProps) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={cn('text-center mb-12 scroll-reveal', isVisible && 'revealed', className)}
    >
      <h2 className="mb-6">{title}</h2>
      {description && (
        <p className="text-muted-foreground max-w-[65ch] mx-auto text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

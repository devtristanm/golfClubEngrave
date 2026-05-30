import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: string
  className?: string
  id?: string
}

/**
 * SectionLabel
 *
 * Uppercase tracked label preceded by a 24px gold line.
 * Used at the top of every major content section to orient the reader.
 * Never more than 3–4 words.
 */
export function SectionLabel({ children, className, id }: SectionLabelProps) {
  return (
    <div id={id} className={cn('flex items-center gap-3', className)}>
      <div className="w-6 h-px bg-gold shrink-0" aria-hidden="true" />
      <span className="text-label font-sans uppercase tracking-[0.12em] text-gold font-medium">
        {children}
      </span>
    </div>
  )
}

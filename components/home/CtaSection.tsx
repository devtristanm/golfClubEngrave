import Link from 'next/link'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { cn } from '@/lib/utils'

interface CtaSectionProps {
  headline?: string
  subtext?: string
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

/**
 * CtaSection
 *
 * Reusable full-width call-to-action section.
 * Used on Home, About, and Process pages.
 * Gold lines top and bottom anchor it within the page flow.
 */
export function CtaSection({
  headline = 'Ready to Begin?',
  subtext = "Submit a quote request and we'll respond within 24 hours. No commitment required.",
  ctaLabel = 'Request a Quote',
  ctaHref = '/quote',
  className,
}: CtaSectionProps) {
  return (
    <section
      className={cn('relative flex flex-1 flex-col items-center justify-center pt-20 md:pt-8 pb-8 px-5 bg-graphite', className)}
      aria-label="Call to action"
    >
      {/* Gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold/25" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/25" aria-hidden="true" />

      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal>
          <h2
            className="font-display italic text-silver mb-4 md:mb-5 text-balance"
            style={{ fontSize: 'clamp(1.65rem, 4vw, 3.5rem)', lineHeight: '1.1' }}
          >
            {headline}
          </h2>
          <p className="font-sans text-platinum/60 text-sm leading-relaxed mb-8 md:mb-10 max-w-[40ch] mx-auto text-pretty">
            {subtext}
          </p>
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center h-12 px-10 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light transition-colors duration-300"
          >
            {ctaLabel}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}

import { FullPageInit } from '@/components/home/FullPageInit'
import { SnapSection } from '@/components/home/SnapSection'
import { HeroSection } from '@/components/home/HeroSection'
import { StatementSection } from '@/components/home/StatementSection'
import { StatsSection } from '@/components/home/StatsSection'
import { ServiceHighlights } from '@/components/home/ServiceHighlights'
import { CtaSection } from '@/components/home/CtaSection'

/**
 * Home page — full-viewport scroll-snap experience.
 *
 * A position:fixed div owns the scroll context so snap works correctly
 * regardless of the parent flex layout. The sticky header (z-40) sits above it.
 * 6 sections, each 100svh, snapped with scroll-snap-stop: always.
 */
export default function HomePage() {
  return (
    <>
      {/* Adds html.fullpage-active for CSS overrides (header blur, footer hide) */}
      <FullPageInit />

      {/* Fixed full-viewport scroll container */}
      <div className="fullpage-scroll-container">
        <SnapSection animation="none">
          <HeroSection />
        </SnapSection>

        <SnapSection animation="up">
          <StatementSection />
        </SnapSection>

        <SnapSection animation="up">
          <StatsSection />
        </SnapSection>

        <SnapSection animation="up">
          <ServiceHighlights />
        </SnapSection>

        <SnapSection animation="up" scrollHint={false}>
          <CtaSection
            headline="Commission Something Lasting."
            subtext="Tell us about your item, your vision, and your timeline. We'll handle the rest."
            ctaLabel="Begin Your Commission"
            ctaHref="/quote"
          />
        </SnapSection>
      </div>
    </>
  )
}

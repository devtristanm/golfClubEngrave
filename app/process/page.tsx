import type { Metadata } from 'next'
import Link from 'next/link'
import { FullPageInit } from '@/components/home/FullPageInit'
import { SnapSection } from '@/components/home/SnapSection'
import { PROCESS_STEPS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Our Process',
  description:
    'From consultation to delivery — five deliberate stages, no shortcuts, no surprises.',
}

export default function ProcessPage() {
  return (
    <>
      <FullPageInit />

      <div className="fullpage-scroll-container">

        {/* ── Intro ─────────────────────────────────────────────────────── */}
        <SnapSection animation="up">
          <section className="flex flex-1 flex-col items-center justify-center pt-16 md:pt-0 px-6 text-center">
            <p className="font-sans text-gold text-label uppercase tracking-[0.18em] mb-6">
              Forged Fairway · How It Works
            </p>
            <h1
              className="font-display italic text-silver leading-[1.0] mb-6 text-balance"
              style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}
            >
              The Craft
            </h1>
            <p
              className="font-sans text-platinum/55 max-w-[44ch] text-pretty leading-relaxed mb-10"
              style={{ fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)' }}
            >
              Every commission moves through five deliberate stages.
              No shortcuts. No surprises. Just craftsmanship delivered
              exactly as promised.
            </p>
            <p className="font-sans text-platinum/30 text-[0.6875rem] uppercase tracking-[0.15em]">
              Scroll to see the process · {PROCESS_STEPS.length} steps
            </p>
          </section>
        </SnapSection>

        {/* ── One step per snap section ─────────────────────────────────── */}
        {PROCESS_STEPS.map((step, index) => (
          <SnapSection key={step.number} animation="up">
            <section
              className="flex flex-1 flex-col justify-center pt-20 md:pt-0 px-6 md:px-16 lg:px-24"
              aria-label={`Step ${step.number}: ${step.title}`}
            >
              <div className="max-w-3xl">
                {/* Step counter — gold, readable */}
                <div className="flex items-center gap-4 mb-5 md:mb-8">
                  <span className="font-display italic text-gold leading-none"
                    style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                    {step.number}
                  </span>
                  <div className="flex-1 h-px bg-fog/30 max-w-[80px]" />
                  <span className="font-sans text-platinum/35 text-[0.625rem] uppercase tracking-[0.18em]">
                    of {PROCESS_STEPS.length}
                  </span>
                </div>

                {/* Title */}
                <h2
                  className="font-display italic text-silver leading-[1.0] mb-5"
                  style={{ fontSize: 'clamp(2rem, 6vw, 5.5rem)' }}
                >
                  {step.title}
                </h2>

                {/* Gold accent line */}
                <div className="w-10 h-px bg-gold/50 mb-5" />

                {/* Description */}
                <p
                  className="font-sans text-platinum/65 leading-relaxed text-pretty max-w-[46ch]"
                  style={{ fontSize: 'clamp(0.9375rem, 1.4vw, 1.15rem)' }}
                >
                  {step.description}
                </p>
              </div>
            </section>
          </SnapSection>
        ))}

        {/* ── Closing CTA ───────────────────────────────────────────────── */}
        <SnapSection animation="up" scrollHint={false}>
          <section className="flex flex-1 flex-col items-center justify-center pt-16 md:pt-0 px-6 text-center">
            <p className="font-sans text-gold text-label uppercase tracking-[0.18em] mb-6">
              Ready to Begin?
            </p>
            <h2
              className="font-display italic text-silver leading-[1.05] mb-6 text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4.5rem)' }}
            >
              Five steps between you<br />and something permanent.
            </h2>
            <p className="font-sans text-platinum/55 max-w-[38ch] text-pretty leading-relaxed mb-10">
              Submit a quote request and we&apos;ll walk you through every stage.
              No commitment required.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light transition-colors duration-300"
            >
              Get a Quote
            </Link>
          </section>
        </SnapSection>

      </div>
    </>
  )
}

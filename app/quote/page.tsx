import type { Metadata } from 'next'
import { QuoteForm } from '@/components/quote/QuoteForm'
import { FullPageInit } from '@/components/home/FullPageInit'

export const metadata: Metadata = {
  title: 'Request a Quote',
  description:
    "Begin your bespoke engraving commission. Fill out our brief request form and we'll respond within 24 hours.",
}

export default function QuotePage() {
  return (
    <>
      <FullPageInit />

      <div className="fullpage-scroll-container">
        <section
          className="snap-section flex flex-col justify-start md:justify-center pt-20 md:pt-24 px-5 md:px-6"
          aria-label="Request a quote"
        >
          <div className="max-w-lg mx-auto w-full py-4 md:py-8">
            <div className="text-center mb-6 md:mb-10">
              <p className="font-sans text-gold text-[0.6875rem] uppercase tracking-[0.18em] mb-4">
                Forged Fairway
              </p>
              <h1
                className="font-display italic text-silver leading-[1.05] mb-3"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
              >
                Begin Your Commission
              </h1>
              <p
                className="font-sans text-platinum/50 max-w-[38ch] mx-auto text-pretty"
                style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)', lineHeight: '1.7' }}
              >
                We respond within 24 hours. No commitment required.
              </p>
            </div>

            <QuoteForm />
          </div>
        </section>
      </div>
    </>
  )
}

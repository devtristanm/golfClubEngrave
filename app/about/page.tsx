import type { Metadata } from 'next'
import Link from 'next/link'
import { FullPageInit } from '@/components/home/FullPageInit'
import { SnapSection } from '@/components/home/SnapSection'

export const metadata: Metadata = {
  title: 'About',
  description:
    'The story behind the craft — who we are, why precision matters, and how every mark is made with intention.',
}

const VALUES = [
  {
    number: '01',
    title: 'Precision',
    description:
      'Every depth, every letter, every spacing decision is deliberate. We do not rush, and we do not guess.',
  },
  {
    number: '02',
    title: 'Permanence',
    description:
      'Engraving does not fade, peel, or wear. We work with that permanence in mind — for better or worse, it lasts.',
  },
  {
    number: '03',
    title: 'Service',
    description:
      'Communication, transparency, and on-time delivery. We treat every commission as if it were our own.',
  },
] as const

export default function AboutPage() {
  return (
    <>
      <FullPageInit />

      <div className="fullpage-scroll-container">

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <SnapSection animation="up">
          <section className="flex flex-1 flex-col items-center justify-center pt-16 md:pt-0 px-6 text-center relative overflow-hidden">
            {/* Atmospheric glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 65%)',
              }}
            />
            <p className="font-sans text-gold text-label uppercase tracking-[0.18em] mb-6 relative z-10">
              Forged Fairway · Boise, Idaho
            </p>
            <h1
              className="font-display italic text-silver leading-[1.0] mb-6 text-balance relative z-10"
              style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}
            >
              The Maker
            </h1>
            <div className="w-12 h-px bg-gold/50 mb-6 relative z-10" />
            <p
              className="font-sans text-platinum/55 max-w-[42ch] text-pretty leading-relaxed relative z-10"
              style={{ fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)' }}
            >
              Craftsmanship is not a product. It is a practice — and a promise
              made to everyone who trusts us with something that matters.
            </p>
          </section>
        </SnapSection>

        {/* ── Story ─────────────────────────────────────────────────────── */}
        <SnapSection animation="up">
          <section className="flex flex-1 flex-col justify-center pt-20 md:pt-0 px-6 md:px-16 lg:px-24">
            <div className="max-w-4xl">
              <p className="font-sans text-gold text-[0.6875rem] uppercase tracking-[0.18em] mb-6">
                Our Story
              </p>
              <h2
                className="font-display italic text-silver leading-[1.1] mb-8"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
              >
                Craftsmanship is not a product.
                <br />
                <span className="text-ivory/75">It is a practice.</span>
              </h2>
              <div className="flex flex-col gap-4 font-sans text-platinum/65 leading-relaxed text-pretty max-w-[60ch]"
                style={{ fontSize: 'clamp(0.875rem, 1.15vw, 1.0625rem)' }}
              >
                <p>
                  We started engraving in a small workshop outside Boise, Idaho,
                  with one machine, two clients, and a belief that personalisation
                  had been done badly for too long. Stickers. Cheap laser prints.
                  Fonts chosen from a dropdown.
                </p>
                <p>
                  Every commission we take starts with a conversation — not a form.
                  We want to understand the occasion, the recipient, the weight of
                  what the piece means. Only then do we design the proof.
                </p>
                <p>
                  Golf clubs, firearms, blades, trophies — if it can be marked
                  and it matters to you, we would be honoured to mark it.
                </p>
              </div>
            </div>
          </section>
        </SnapSection>

        {/* ── Values ────────────────────────────────────────────────────── */}
        <SnapSection animation="up">
          <section className="flex flex-1 flex-col justify-center pt-20 md:pt-0 px-6 md:px-16 lg:px-24">
            <p className="font-sans text-gold text-[0.6875rem] uppercase tracking-[0.18em] mb-6 md:mb-12">
              What Guides Us
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-16">
              {VALUES.map((value) => (
                <article key={value.title} className="flex flex-row md:flex-col items-start gap-5 md:gap-0">
                  <p
                    aria-hidden="true"
                    className="font-display italic text-gold/30 leading-none shrink-0 md:mb-4 select-none"
                    style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
                  >
                    {value.number}
                  </p>
                  <div className="flex-1">
                    <h3
                      className="font-display italic text-silver mb-2 md:mb-3 leading-tight"
                      style={{ fontSize: 'clamp(1.1rem, 2vw, 1.75rem)' }}
                    >
                      {value.title}
                    </h3>
                    <div className="w-6 h-px bg-gold/40 mb-3" />
                    <p className="font-sans text-platinum/55 text-sm leading-relaxed text-pretty max-w-[28ch]">
                      {value.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </SnapSection>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <SnapSection animation="up" scrollHint={false}>
          <section className="flex flex-1 flex-col items-center justify-center pt-16 md:pt-0 px-6 text-center">
            <p className="font-sans text-gold text-label uppercase tracking-[0.18em] mb-6">
              Work With Us
            </p>
            <h2
              className="font-display italic text-silver leading-[1.05] mb-6 text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4.5rem)' }}
            >
              If you have something<br />worth marking — we&apos;re ready.
            </h2>
            <p className="font-sans text-platinum/55 max-w-[38ch] text-pretty leading-relaxed mb-10">
              Submit a quote request and we&apos;ll respond within 24 hours.
              No commitment required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light transition-colors duration-300"
              >
                Request a Quote
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-fog text-platinum/70 font-sans text-[0.75rem] tracking-[0.1em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </section>
        </SnapSection>

      </div>
    </>
  )
}

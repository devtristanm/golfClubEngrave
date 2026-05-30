'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { EASE } from '@/lib/animations'

const STAGGER_BASE = 0.1
const DURATION = 0.9

function heroVariant(delay: number) {
  return {
    initial: { opacity: 0, y: 28 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION, ease: EASE, delay },
    },
  }
}

export function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center flex-1 min-h-svh overflow-hidden pt-16 md:pt-0"
      aria-label="Hero"
    >
      {/* Dark atmospheric background — no imagery */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 90% 60% at 50% -10%, rgba(201,168,76,0.07) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 85% 110%, rgba(201,168,76,0.04) 0%, transparent 55%),
            #0a0a0a
          `,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-5xl mx-auto">
        <motion.p
          {...heroVariant(STAGGER_BASE * 0)}
          className="font-sans text-gold text-label uppercase tracking-[0.15em] mb-4 md:mb-8"
        >
          Forged Fairway · Precision Engraving
        </motion.p>

        <h1 className="font-display italic text-silver leading-[0.95] mb-4 md:mb-8 text-balance">
          <motion.span
            {...heroVariant(STAGGER_BASE * 1)}
            className="block"
            style={{ fontSize: 'clamp(2.1rem, 8vw, 9rem)' }}
          >
            Where Precision
          </motion.span>
          <motion.span
            {...heroVariant(STAGGER_BASE * 2)}
            className="block text-ivory/90"
            style={{ fontSize: 'clamp(2.1rem, 8vw, 9rem)' }}
          >
            Becomes Legacy.
          </motion.span>
        </h1>

        <motion.p
          {...heroVariant(STAGGER_BASE * 3)}
          className="font-sans text-platinum/70 max-w-[44ch] mx-auto mb-8 md:mb-12 text-pretty"
          style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.2rem)', lineHeight: '1.6' }}
        >
          Bespoke engraving for golf clubs, firearms, and custom items.
          Every mark made with intention.
        </motion.p>

        <motion.div {...heroVariant(STAGGER_BASE * 4)}>
          <Link
            href="/quote"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-gold text-gold font-sans text-[0.75rem] tracking-[0.12em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-300"
          >
            Request a Quote
          </Link>
        </motion.div>
      </div>

      {/* Bottom fade into page */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to bottom, transparent, #0a0a0a)' }}
      />
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'

/**
 * StatementSection
 *
 * A full-height editorial statement — one thought, large.
 * The text drifts very slightly upward as the user scrolls through,
 * creating depth without being distracting.
 *
 * No section label. No supporting copy. Just the line.
 */
export function StatementSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Gentle parallax drift — disabled on narrow viewports where the fixed
  // scroll container prevents window.scrollY from updating.
  const y = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])

  return (
    <section
      ref={ref}
      className="relative flex flex-1 items-center justify-center overflow-hidden pt-20 md:pt-10 pb-10 md:pb-16 px-6"
      aria-label="Brand statement"
    >
      {/* Faint radial glow behind the text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }}
      />

      <motion.div style={{ y }} className="relative max-w-5xl mx-auto text-center">
        <blockquote>
          <p
            className="font-display italic text-ivory/80 text-balance leading-[1.1]"
            style={{ fontSize: 'clamp(1.7rem, 4.5vw, 4rem)' }}
          >
            Every mark tells a story.
          </p>
          <p
            className="font-display italic text-gold/70 text-balance leading-[1.1] mt-3"
            style={{ fontSize: 'clamp(1.7rem, 4.5vw, 4rem)' }}
          >
            Some marks become legend.
          </p>
        </blockquote>

        {/* Decorative attribution */}
        <p className="mt-6 md:mt-10 font-sans text-[0.6875rem] uppercase tracking-[0.2em] text-platinum/30">
          Forged Fairway — Boise, Idaho
        </p>
      </motion.div>
    </section>
  )
}

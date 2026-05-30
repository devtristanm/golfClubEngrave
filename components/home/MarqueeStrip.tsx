'use client'

import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import { MARQUEE_ITEMS } from '@/lib/constants'

/** Separator glyph between items */
const SEP = <span className="mx-5 md:mx-7 text-gold/40 select-none" aria-hidden="true">·</span>

/** One set of items — repeated inside the strip for seamless looping */
function MarqueeRow() {
  return (
    // Duplicate items so the loop is seamless at both ends
    <>
      {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
        <span key={i} className="inline-flex items-center whitespace-nowrap">
          <span className="font-sans text-[0.6875rem] md:text-[0.75rem] tracking-[0.18em] uppercase text-platinum/45">
            {item}
          </span>
          {SEP}
        </span>
      ))}
    </>
  )
}

/**
 * MarqueeStrip
 *
 * An infinite CSS-animated horizontal ticker strip.
 * Runs at a constant speed via CSS animation — no JS on each frame.
 * The scroll parallax is an optional subtle drift tied to page scroll.
 *
 * Used as a visual separator between homepage sections.
 */
export function MarqueeStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Very subtle parallax offset as the strip scrolls through the viewport
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-4%'])

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden py-4 border-y border-fog/25"
      aria-hidden="true" // decorative — no semantic content
    >
      {/* Fade masks at left and right edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10"
        style={{ background: 'linear-gradient(to right, #0a0a0a, transparent)' }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10"
        style={{ background: 'linear-gradient(to left, #0a0a0a, transparent)' }}
      />

      {/* Outer wrapper provides the scroll parallax drift */}
      <motion.div style={{ x }}>
        {/*
         * Inner wrapper runs the CSS keyframe animation.
         * Two identical rows are placed end-to-end; when the first
         * row exits left, the second is already in position — creating
         * the illusion of infinite scroll with no JS per frame.
         */}
        <div
          className="flex"
          style={{
            animation: 'marquee 38s linear infinite',
            willChange: 'transform',
          }}
        >
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </motion.div>

      {/* Keyframe definition — scoped via a style tag to avoid globals */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

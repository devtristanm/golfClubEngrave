'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/animations'
import { ScrollIndicator } from '@/components/shared/ScrollIndicator'

interface SnapSectionProps {
  children: ReactNode
  className?: string
  /**
   * Animation variant for the content reveal.
   * 'up'    — default: content fades up from below as the section enters
   * 'scale' — content scales from 0.97 to 1 (good for image-heavy sections)
   * 'none'  — no content animation (section itself still snaps)
   */
  animation?: 'up' | 'scale' | 'none'
  /**
   * Tailwind color class for the section background.
   * Defaults to transparent (inherits the obsidian body bg).
   */
  bg?: string
  /**
   * Show the animated scroll hint at the bottom of the section.
   * Set to false on the last section of a page.
   * @default true
   */
  scrollHint?: boolean
}

/**
 * SnapSection
 *
 * A full-viewport scroll-snap section. Must be used inside a page that has
 * `html.fullpage-active` applied (via <FullPageInit />).
 *
 * Each section:
 * - Fills exactly 100svh
 * - Snaps into place when scrolled to
 * - Animates its content in when it enters the viewport
 * - Content resets (ready to re-animate) when the section is fully out of view
 */
export function SnapSection({
  children,
  className,
  animation = 'up',
  bg,
  scrollHint = true,
}: SnapSectionProps) {
  const ref = useRef<HTMLElement>(null)

  // Trigger when ≥35% of the section is visible — works well with snap
  const isInView = useInView(ref, { once: false, amount: 0.35 })

  const initial =
    animation === 'scale'
      ? { opacity: 0, scale: 0.97 }
      : animation === 'none'
      ? {}
      : { opacity: 0, y: 44 }

  const animate =
    animation === 'scale'
      ? { opacity: 1, scale: 1 }
      : animation === 'none'
      ? {}
      : { opacity: 1, y: 0 }

  return (
    <section
      ref={ref}
      className={cn('snap-section relative', bg, className)}
    >
      {animation === 'none' ? (
        <>
          {children}
          {scrollHint && <ScrollIndicator />}
        </>
      ) : (
        <motion.div
          initial={initial}
          animate={isInView ? animate : initial}
          transition={{ duration: 0.75, ease: EASE }}
          className="w-full h-full flex flex-col"
        >
          {children}
          {scrollHint && <ScrollIndicator />}
        </motion.div>
      )}
    </section>
  )
}

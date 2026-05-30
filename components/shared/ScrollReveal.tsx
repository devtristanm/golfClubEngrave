'use client'

import { motion } from 'framer-motion'
import { EASE } from '@/lib/animations'
import type { ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  /** Stagger delay in seconds. Default: 0. */
  delay?: number
  className?: string
  /**
   * Direction the element arrives from.
   * 'up'    — default, fades upward from below (most content)
   * 'left'  — slides in from the left
   * 'right' — slides in from the right
   * 'none'  — pure opacity fade, no movement (backgrounds, overlays)
   */
  direction?: 'up' | 'left' | 'right' | 'none'
  /** Travel distance in px. Default: 40 for up, 48 for left/right. */
  distance?: number
  /** Animate scale alongside the fade. Subtle — use for cards/images. */
  scale?: boolean
  /** Duration override in seconds. Default: 1.0. */
  duration?: number
}

/**
 * ScrollReveal
 *
 * The single animation wrapper used across the entire site.
 * Fires once as the element enters the viewport. Never replays.
 *
 * All options exist for rare overrides — most usages just need `<ScrollReveal>`.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className,
  direction = 'up',
  distance,
  scale = false,
  duration = 1.0,
}: ScrollRevealProps) {
  const d = distance ?? (direction === 'up' ? 40 : 48)

  const initial: Record<string, number | string> = { opacity: 0 }
  const animate: Record<string, number | string> = { opacity: 1 }

  if (direction === 'up') { initial.y = d; animate.y = 0 }
  if (direction === 'left') { initial.x = -d; animate.x = 0 }
  if (direction === 'right') { initial.x = d; animate.x = 0 }
  if (scale) { initial.scale = 0.96; animate.scale = 1 }

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: '-6%' }}
      transition={{ duration, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

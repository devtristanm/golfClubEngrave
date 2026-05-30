'use client'

import { useRef } from 'react'
import { useScroll, useTransform, useMotionTemplate } from 'framer-motion'
import type { MotionValue } from 'framer-motion'

export interface ScrollRevealValues {
  containerRef: React.RefObject<HTMLElement | null>
  scrollYProgress: MotionValue<number>

  clubOpacity: MotionValue<number>
  clubScale: MotionValue<number>
  clubFilter: MotionValue<string>

  baseOpacity: MotionValue<number>
  baseBrightness: MotionValue<string>

  /** CSS clip-path circle string for the reveal layer */
  clipPath: MotionValue<string>

  /** Raw reveal progress 0→1, used by particle canvas */
  revealProgress: MotionValue<number>

  /** Gold light sweep — translateX string */
  sweepX: MotionValue<string>

  textOpacity: {
    overline: MotionValue<number>
    line1: MotionValue<number>
    line2: MotionValue<number>
    sub: MotionValue<number>
    cta: MotionValue<number>
  }

  textY: {
    overline: MotionValue<number>
    line1: MotionValue<number>
    line2: MotionValue<number>
    sub: MotionValue<number>
    cta: MotionValue<number>
  }
}

/**
 * useScrollReveal
 *
 * Drives the cinematic scroll-hero animation via Framer Motion MotionValues.
 * All values update on the compositor thread — zero React re-renders on scroll.
 *
 * Scroll timeline (fraction of 300vh outer section):
 *   0–22%  Club emerges (opacity, scale, blur)
 *   25–65% Engraving reveals via CSS clip-path circle expansion
 *   40–70% Gold light sweep crosses the club face
 *   50–85% Text layers stagger in
 */
export function useScrollReveal(): ScrollRevealValues {
  const containerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // ── Club emergence ──────────────────────────────────────────────────────
  const clubOpacity = useTransform(scrollYProgress, [0, 0.22], [0.12, 1])
  const clubScale = useTransform(scrollYProgress, [0, 0.22], [0.93, 1.0])

  const blurPx = useTransform(scrollYProgress, [0, 0.18], [7, 0])
  const clubFilter = useMotionTemplate`blur(${blurPx}px)`

  // ── Base (dark silhouette) ───────────────────────────────────────────────
  const baseOpacity = useTransform(scrollYProgress, [0, 0.22], [0.08, 0.45])
  const baseBrightnessVal = useTransform(scrollYProgress, [0, 0.25], [0.2, 0.45])
  const baseBrightness = useMotionTemplate`brightness(${baseBrightnessVal})`

  // ── Engraving reveal (25 → 65%) ─────────────────────────────────────────
  const revealProgress = useTransform(scrollYProgress, [0.25, 0.65], [0, 1])
  const clipPath = useTransform(
    scrollYProgress,
    [0.25, 0.65],
    ['circle(0% at 50% 52%)', 'circle(150% at 50% 52%)'],
  )

  // ── Light sweep (40 → 70%) ───────────────────────────────────────────────
  const sweepX = useTransform(scrollYProgress, [0.4, 0.7], ['-220%', '220%'])

  // ── Text layers (50 → 85%) ───────────────────────────────────────────────
  const textOpacity = {
    overline: useTransform(scrollYProgress, [0.5, 0.57], [0, 1]),
    line1: useTransform(scrollYProgress, [0.55, 0.62], [0, 1]),
    line2: useTransform(scrollYProgress, [0.60, 0.67], [0, 1]),
    sub: useTransform(scrollYProgress, [0.65, 0.72], [0, 1]),
    cta: useTransform(scrollYProgress, [0.70, 0.77], [0, 1]),
  }

  const textY = {
    overline: useTransform(scrollYProgress, [0.5, 0.57], [18, 0]),
    line1: useTransform(scrollYProgress, [0.55, 0.62], [18, 0]),
    line2: useTransform(scrollYProgress, [0.60, 0.67], [18, 0]),
    sub: useTransform(scrollYProgress, [0.65, 0.72], [14, 0]),
    cta: useTransform(scrollYProgress, [0.70, 0.77], [14, 0]),
  }

  return {
    containerRef,
    scrollYProgress,
    clubOpacity,
    clubScale,
    clubFilter,
    baseOpacity,
    baseBrightness,
    clipPath,
    revealProgress,
    sweepX,
    textOpacity,
    textY,
  }
}

import type { Variants } from 'framer-motion'

/**
 * Shared easing curve — decelerating, never bouncing.
 * Mirrors the precision aesthetic: arrives decisively, never overshoots.
 */
export const EASE = [0.16, 1, 0.3, 1] as const

/**
 * A slower, more deliberate ease for large editorial reveals.
 * Use on headings, statement text, and full-section transitions.
 */
export const EASE_SLOW = [0.12, 1, 0.2, 1] as const

// ── Scroll-triggered reveals ─────────────────────────────────────────────────

/**
 * Default scroll-triggered reveal. Fades up 40px.
 * Used by <ScrollReveal> and general content sections.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: EASE },
  },
}

/**
 * Fade in from left — for left-side text or images.
 */
export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease: EASE },
  },
}

/**
 * Fade in from right — for right-side text or images.
 */
export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease: EASE },
  },
}

/**
 * Pure opacity fade — no positional movement.
 * Use for backgrounds, decorative layers, vignettes.
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: 'easeOut' },
  },
}

/**
 * Clip-path reveal from the bottom — the most editorial effect.
 * Text appears to be uncovered upward, like a curtain lifting.
 * Use on large display headings and statement text.
 */
export const clipRevealUp: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    transition: { duration: 1.0, ease: EASE_SLOW },
  },
}

/**
 * Container variant that staggers children.
 * Wrap a list of items with this, give children fadeUp or similar.
 */
export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
}

/**
 * Slower stagger for editorial section-level reveals.
 * Used when each child is a full row or large element.
 */
export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
}

/**
 * For images, cards, and gallery items.
 * Scale from 0.96 prevents the jarring "pop" of opacity-only reveals.
 */
export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.0, ease: EASE },
  },
}

/**
 * Service row reveal — slides up with a longer travel distance.
 * Conveys weight and importance.
 */
export const serviceReveal: Variants = {
  hidden: { opacity: 0, y: 56 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: EASE_SLOW },
  },
}

// ── Form step transitions ─────────────────────────────────────────────────────

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  },
}

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: {
    opacity: 0,
    x: 40,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  },
}

// ── Route + overlay transitions ───────────────────────────────────────────────

/** Page-level fade. Used in the route transition wrapper. */
export const pageFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
}

/** Staggered nav links in the mobile overlay. */
export const navLinkReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
}

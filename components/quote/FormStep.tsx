'use client'

import { motion } from 'framer-motion'
import { EASE } from '@/lib/animations'
import type { ReactNode } from 'react'

interface FormStepProps {
  children: ReactNode
  direction: 1 | -1
}

/**
 * FormStep
 *
 * AnimatePresence wrapper for horizontal slide between form steps.
 * direction: 1 = forward (slide from right), -1 = back (slide from left).
 * Functional, not decorative — communicates navigation direction clearly.
 */
export function FormStep({ children, direction }: FormStepProps) {
  const x = direction === 1 ? 40 : -40

  return (
    <motion.div
      initial={{ opacity: 0, x }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -x }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ScrollIndicatorProps {
  className?: string
}

/**
 * Subtle scroll hint — a thin vertical line with a golden shimmer
 * that runs top-to-bottom on repeat. Delayed entrance so it doesn't
 * compete with the section's content reveal.
 */
export function ScrollIndicator({ className }: ScrollIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.0, duration: 1.0 }}
      className={cn(
        'absolute bottom-7 left-1/2 -translate-x-1/2',
        'flex flex-col items-center gap-2',
        'pointer-events-none select-none z-10',
        className,
      )}
      aria-hidden="true"
    >
      <span className="font-sans text-[0.5rem] uppercase tracking-[0.28em] text-platinum/25">
        Scroll
      </span>

      {/* Vertical track */}
      <div className="relative w-px h-10 overflow-hidden bg-fog/15">
        {/* Golden shimmer running down */}
        <motion.div
          className="absolute left-0 right-0 h-[50%]"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(201,168,76,0.55) 50%, transparent 100%)',
          }}
          animate={{ y: ['-50%', '150%'] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 0.5,
          }}
        />
      </div>
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { staggerSlow, serviceReveal } from '@/lib/animations'

interface Pillar {
  number: string
  label: string
  detail: string
}

const PILLARS: Pillar[] = [
  {
    number: '01',
    label: 'Precision',
    detail:
      'Every stroke calibrated to thousandths of an inch. Depth, angle, and pressure dialed for each material.',
  },
  {
    number: '02',
    label: 'Permanence',
    detail:
      'Marks made to outlast their occasion. Engraving does not fade, peel, or wear — it becomes part of the object.',
  },
  {
    number: '03',
    label: 'Craft',
    detail:
      'No templates. No shortcuts. Every commission is reviewed, proofed, and executed as if it were the only one.',
  },
]

/**
 * StatsSection
 *
 * Three editorial "pillars" displayed in a staggered horizontal row.
 * Communicates brand values without needing unverifiable statistics.
 * Large display numbers serve as visual anchors.
 */
export function StatsSection() {
  return (
    <section
      className="flex flex-1 items-center pt-20 md:pt-6 pb-6 md:pb-12 px-6"
      aria-label="Our craft"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          className={[
            // Default (tall screens): single column stack
            'grid grid-cols-1 gap-0',
            // Desktop (tall screens): 3-col with vertical dividers
            'md:grid-cols-3 md:divide-x md:divide-fog/20',
            // Short screens (≤667px): compact 3-col regardless of width
            '[@media(max-height:667px)]:grid-cols-3',
            '[@media(max-height:667px)]:divide-x',
            '[@media(max-height:667px)]:divide-fog/15',
          ].join(' ')}
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-6%' }}
        >
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar.number}
              variants={serviceReveal}
              className={[
                'group relative first:pl-0 last:pr-0',
                // Default (tall mobile): full vertical padding, no left padding
                'px-0 py-5',
                // Desktop (tall): horizontal layout padding, no vertical
                'md:px-10 md:py-0',
                // Short screens: compact horizontal card
                '[@media(max-height:667px)]:px-3 [@media(max-height:667px)]:py-3',
              ].join(' ')}
            >
              {/* Horizontal divider for tall-mobile stacked layout */}
              <div className={[
                'absolute top-0 left-0 right-0 h-px bg-fog/20',
                // Hide on desktop (divide-x handles it) and short screens (divide-x handles it)
                'md:hidden [@media(max-height:667px)]:hidden',
              ].join(' ')} />

              {/* Number label */}
              <p
                className="font-display italic text-gold/70 leading-none mb-2 md:mb-5 select-none"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.75rem)' }}
              >
                {pillar.number}
              </p>

              {/* Pillar heading */}
              <h3
                className="font-display italic text-silver leading-tight mb-2 md:mb-3"
                style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)' }}
              >
                {pillar.label}
              </h3>

              {/* Thin gold accent line */}
              <div className="w-6 md:w-8 h-px bg-gold/50 transition-all duration-500 group-hover:w-10 md:group-hover:w-14 group-hover:bg-gold md:mb-4" />

              {/* Description — hidden only on short-height screens */}
              <p className={[
                'font-sans text-platinum/55 text-sm leading-relaxed text-pretty max-w-[30ch] mt-3 md:mt-4',
                '[@media(max-height:667px)]:hidden',
              ].join(' ')}>
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

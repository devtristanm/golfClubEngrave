'use client'

import { motion } from 'framer-motion'
import { PROCESS_STEPS } from '@/lib/constants'
import { EASE } from '@/lib/animations'

export function ProcessTimeline() {
  return (
    <section className="py-20 md:py-32 px-6" aria-label="Our process">
      <div className="max-w-3xl mx-auto">
        {/* Vertical connecting line */}
        <div className="relative">
          {/* Line — left-aligned on mobile, center on desktop */}
          <div
            className="absolute left-[calc(2rem-0.5px)] md:left-1/2 top-0 bottom-0 w-px bg-fog/60"
            aria-hidden="true"
          />

          <ol className="relative flex flex-col gap-0">
            {PROCESS_STEPS.map((step, i) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-6%' }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.05 }}
                className="flex md:even:flex-row-reverse gap-8 md:gap-16 pb-16 md:pb-20 last:pb-0 relative"
              >
                {/* Step number bubble */}
                <div className="relative z-10 shrink-0 w-16 flex justify-center">
                  <div className="flex flex-col items-center">
                    <div className="w-px h-6 bg-fog/60 md:hidden" aria-hidden="true" />
                    <span
                      className="font-display italic text-gold leading-none select-none"
                      style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                    <div className="w-px flex-1 bg-fog/60 md:hidden" aria-hidden="true" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2 md:py-0 md:max-w-xs">
                  <h3
                    className="font-sans font-semibold text-silver mb-2"
                    style={{ fontSize: 'clamp(1rem, 1.3vw, 1.125rem)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="font-sans text-platinum/60 text-sm leading-relaxed text-pretty">
                    {step.description}
                  </p>
                </div>

                {/* Spacer on desktop (for alternating layout) */}
                <div className="hidden md:block flex-1 md:max-w-xs" aria-hidden="true" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

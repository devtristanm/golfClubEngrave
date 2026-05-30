'use client'

import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/shared/SectionLabel'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { SERVICES } from '@/lib/constants'
import { staggerSlow, serviceReveal } from '@/lib/animations'

/**
 * ServiceHighlights
 *
 * Full-width editorial list layout — each service is a horizontal row
 * with a large index number, title, and description.
 * Rows stagger in from below. On hover the number grows and
 * a gold line extends — restrained, tactile feedback.
 */
export function ServiceHighlights() {
  return (
    <section
      className="flex flex-1 flex-col justify-center pt-20 md:pt-8 pb-4 md:pb-8 px-4 md:px-6 overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="mb-3 md:mb-6">
          <SectionLabel id="services-heading">What We Do</SectionLabel>
        </ScrollReveal>

        <div className="w-full h-px bg-fog/25 mb-0" aria-hidden="true" />

        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-6%' }}
        >
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.title}
              variants={serviceReveal}
              className="group relative grid grid-cols-1 md:grid-cols-[80px_1fr_1fr] gap-1.5 md:gap-8 py-3 md:py-6 border-b border-fog/25 cursor-default"
            >
              {/* Index number — hidden on mobile to save space */}
              <div className="hidden md:flex items-start">
                <span
                  aria-hidden="true"
                  className="font-display italic text-gold/40 group-hover:text-gold/70 leading-none transition-colors duration-500 select-none"
                  style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)' }}
                >
                  0{i + 1}
                </span>
              </div>

              {/* Service title with gold underline on hover */}
              <div className="flex flex-col justify-center">
                <h3
                  className="font-display italic text-silver group-hover:text-ivory transition-colors duration-400 leading-tight mb-2"
                  style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.875rem)' }}
                >
                  {service.title}
                </h3>
                {/* Gold line: starts narrow, extends on hover */}
                <div
                  className="h-px bg-gold/40 group-hover:bg-gold transition-all duration-500 origin-left"
                  style={{
                    width: '2rem',
                    transform: 'scaleX(1)',
                  }}
                />
              </div>

              {/* Description */}
              <div className="flex items-center md:pl-4">
                <p className="font-sans text-platinum/55 text-sm md:text-[0.9375rem] leading-relaxed text-pretty group-hover:text-platinum/70 transition-colors duration-400 max-w-[50ch] line-clamp-2 md:line-clamp-none">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

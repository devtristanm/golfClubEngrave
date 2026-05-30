'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/shared/SectionLabel'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { stagger, scaleReveal } from '@/lib/animations'

interface WorkItem {
  src: string
  alt: string
  category: string
}

/**
 * Replace src values with real image paths once photography is available.
 * The gradient placeholder is intentional and renders cleanly until then.
 */
const FEATURED_WORK: WorkItem[] = [
  {
    src: '/images/featured-1.jpg',
    alt: 'Custom iron set engraving with initials and club championship year',
    category: 'Iron Set · Tournament',
  },
  {
    src: '/images/featured-2.jpg',
    alt: 'Memorial putter engraving with coordinates and personal inscription',
    category: 'Putter · Memorial',
  },
  {
    src: '/images/featured-3.jpg',
    alt: 'Corporate gifted driver with company mark and personalised serial',
    category: 'Driver · Corporate',
  },
]

function WorkImage({ item, className }: { item: WorkItem; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-graphite group ${className ?? ''}`}
      style={{
        background:
          'radial-gradient(ellipse 80% 80% at 50% 50%, #1a1a1a 0%, #0f0f0f 100%)',
      }}
    >
      {/* Real image — gracefully absent until provided */}
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
        onError={() => {}} // Silently fall back to gradient bg
      />

      {/* Hover overlay with category label */}
      <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/40 transition-colors duration-500 flex items-end p-5">
        <p className="font-sans text-[0.6875rem] uppercase tracking-[0.1em] text-silver/0 group-hover:text-silver/80 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          {item.category}
        </p>
      </div>
    </div>
  )
}

export function FeaturedWork() {
  return (
    <section
      className="flex flex-1 flex-col justify-center py-8 px-6"
      aria-labelledby="work-heading"
    >
      <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex items-end justify-between mb-5 md:mb-7">
          <SectionLabel>Selected Work</SectionLabel>
          <Link
            href="/gallery"
            className="font-sans text-[0.75rem] uppercase tracking-[0.1em] text-platinum/50 hover:text-gold transition-colors duration-300"
          >
            View Gallery →
          </Link>
        </ScrollReveal>

        {/* Asymmetric grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
        >
          {/* Large left image */}
          <motion.div variants={scaleReveal} className="md:col-span-3">
            <WorkImage
              item={FEATURED_WORK[0]}
              className="h-[220px] md:h-[380px] w-full"
            />
          </motion.div>

          {/* Two stacked right images */}
          <div className="md:col-span-2 flex flex-col gap-3 md:gap-4">
            <motion.div variants={scaleReveal}>
              <WorkImage
                item={FEATURED_WORK[1]}
                className="h-[150px] md:h-[182px] w-full"
              />
            </motion.div>
            <motion.div variants={scaleReveal}>
              <WorkImage
                item={FEATURED_WORK[2]}
                className="h-[150px] md:h-[182px] w-full"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { stagger, scaleReveal } from '@/lib/animations'
import { GalleryModal } from './GalleryModal'

export interface GalleryItem {
  id: number
  src: string
  alt: string
  category: string
  club: string
  occasion: string
  aspectRatio: 'portrait' | 'landscape' | 'square'
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: '/images/gallery-1.png',
    alt: 'Mallet putter with full-coverage ornate floral scroll engraving and "Cotter #43" personalization',
    category: 'Personalization',
    club: 'Putter',
    occasion: 'Personal Commission',
    aspectRatio: 'portrait',
  },
  {
    id: 2,
    src: '/images/gallery-2.png',
    alt: 'Vokey SM8 wedge with geometric quatrefoil pattern fill and Boston Red Sox logo on hosel',
    category: 'Personalization',
    club: 'Wedge',
    occasion: 'Fan Commission',
    aspectRatio: 'square',
  },
  {
    id: 3,
    src: '/images/gallery-3.png',
    alt: 'Vokey SM9 wedge with detailed mountain and elk landscape scene and gold-accented wing logo',
    category: 'Personalization',
    club: 'Wedge',
    occasion: 'Personal Commission',
    aspectRatio: 'square',
  },
  {
    id: 4,
    src: '/images/gallery-4.png',
    alt: 'Cleveland 588 RTX wedge with full spider web scene and detailed arachnid engraving',
    category: 'Personalization',
    club: 'Wedge',
    occasion: 'Personal Commission',
    aspectRatio: 'landscape',
  },
  {
    id: 5,
    src: '/images/gallery-5.png',
    alt: 'Wedge displayed on fairway with full-face Jimi Hendrix portrait and flowing artistic engraving',
    category: 'Personalization',
    club: 'Wedge',
    occasion: 'Artist Tribute',
    aspectRatio: 'landscape',
  },
  {
    id: 6,
    src: '/images/gallery-6.png',
    alt: 'Full set of TaylorMade HI-TOE wedges in copper finish with feather and bird engravings',
    category: 'Corporate',
    club: 'Wedge Set',
    occasion: 'Custom Set Commission',
    aspectRatio: 'landscape',
  },
  {
    id: 7,
    src: '/images/gallery-7.png',
    alt: 'Multiple Vokey wedges laid out on a craftsman workbench showing variety of engraving styles and custom artwork',
    category: 'Personalization',
    club: 'Wedges',
    occasion: 'Multiple Commissions',
    aspectRatio: 'portrait',
  },
]

const CATEGORIES = ['All', 'Personalization', 'Corporate', 'Tournament', 'Memorial'] as const
type Category = (typeof CATEGORIES)[number]

/** Maps aspect ratio to a CSS-friendly height */
const aspectHeights = {
  portrait: 'h-72 md:h-80',
  landscape: 'h-48 md:h-52',
  square: 'h-60 md:h-64',
}

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  function openModal(item: GalleryItem) {
    const index = filtered.findIndex((i) => i.id === item.id)
    setSelectedItem(item)
    setSelectedIndex(index)
  }

  function navigateModal(direction: 1 | -1) {
    const nextIndex = (selectedIndex + direction + filtered.length) % filtered.length
    setSelectedIndex(nextIndex)
    setSelectedItem(filtered[nextIndex])
  }

  return (
    <>
      {/* ── Filter tabs ─────────────────────────────────────────────────────── */}
      <LayoutGroup id="gallery-filter">
        <nav
          className="flex items-center gap-6 md:gap-8 mb-12 md:mb-16 overflow-x-auto pb-1 scrollbar-none"
          aria-label="Filter gallery by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="relative shrink-0 font-sans text-[0.75rem] uppercase tracking-[0.1em] pb-2 transition-colors duration-300"
              style={{ color: activeCategory === cat ? '#c9a84c' : '#c0c0c0' }}
              aria-pressed={activeCategory === cat}
            >
              {cat}
              {/* Animated underline */}
              {activeCategory === cat && (
                <motion.div
                  layoutId="filter-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          ))}
        </nav>
      </LayoutGroup>

      {/* ── Masonry grid ─────────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          className="columns-1 sm:columns-2 lg:columns-3 gap-3 md:gap-4"
          variants={stagger}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {filtered.map((item) => (
            <motion.button
              key={item.id}
              variants={scaleReveal}
              className={`relative group block w-full mb-3 md:mb-4 overflow-hidden bg-graphite ${aspectHeights[item.aspectRatio]} cursor-pointer`}
              onClick={() => openModal(item)}
              aria-label={`View: ${item.alt}`}
              style={{
                background:
                  'radial-gradient(ellipse 80% 80% at 50% 50%, #1a1a1a 0%, #0f0f0f 100%)',
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/50 transition-colors duration-500 flex items-end p-4">
                <span className="font-sans text-[0.65rem] uppercase tracking-[0.1em] text-silver/0 group-hover:text-silver/70 transition-all duration-500 translate-y-1 group-hover:translate-y-0">
                  {item.category}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* ── Modal ─────────────────────────────────────────────────────────────── */}
      <GalleryModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onNavigate={navigateModal}
        currentIndex={selectedIndex}
        total={filtered.length}
      />
    </>
  )
}

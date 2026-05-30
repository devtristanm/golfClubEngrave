'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE } from '@/lib/animations'
import type { GalleryItem } from './GalleryGrid'

interface GalleryModalProps {
  item: GalleryItem | null
  onClose: () => void
  onNavigate: (direction: 1 | -1) => void
  currentIndex: number
  total: number
}

export function GalleryModal({
  item,
  onClose,
  onNavigate,
  currentIndex,
  total,
}: GalleryModalProps) {
  // Keyboard navigation
  useEffect(() => {
    if (!item) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(1)
      if (e.key === 'ArrowLeft') onNavigate(-1)
    }

    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose, onNavigate])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image: ${item.alt}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          {/* Dark backdrop */}
          <div className="absolute inset-0 bg-obsidian/92" aria-hidden="true" />

          {/* Modal content */}
          <motion.div
            className="relative z-10 flex flex-col items-center max-w-4xl w-full"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative w-full bg-graphite overflow-hidden" style={{ maxHeight: '70vh' }}>
              <Image
                src={item.src}
                alt={item.alt}
                width={1200}
                height={800}
                className="w-full h-full object-contain"
                style={{ maxHeight: '70vh' }}
                priority
              />
            </div>

            {/* Details bar */}
            <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-5 px-1">
              <div>
                <p className="font-sans text-silver/80 text-sm">{item.club}</p>
                <p className="font-sans text-platinum/50 text-xs mt-0.5">{item.occasion}</p>
              </div>
              <Link
                href="/quote"
                className="font-sans text-[0.6875rem] uppercase tracking-[0.1em] text-gold hover:text-gold-light transition-colors duration-300"
                onClick={onClose}
              >
                Request a similar piece →
              </Link>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-6 mt-6">
              <button
                onClick={() => onNavigate(-1)}
                className="font-sans text-[0.6875rem] uppercase tracking-[0.1em] text-platinum/50 hover:text-silver transition-colors duration-300 min-h-[44px] flex items-center"
                aria-label="Previous image"
              >
                ← Prev
              </button>
              <span className="font-sans text-[0.6875rem] text-fog">
                {currentIndex + 1} / {total}
              </span>
              <button
                onClick={() => onNavigate(1)}
                className="font-sans text-[0.6875rem] uppercase tracking-[0.1em] text-platinum/50 hover:text-silver transition-colors duration-300 min-h-[44px] flex items-center"
                aria-label="Next image"
              >
                Next →
              </button>
            </div>
          </motion.div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-20 md:top-5 right-5 z-20 w-10 h-10 rounded-full flex items-center justify-center text-platinum/60 hover:text-silver transition-colors duration-300"
            aria-label="Close gallery"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { FullPageInit } from '@/components/home/FullPageInit'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse our portfolio of bespoke engravings — golf clubs, firearms, and custom commissions.',
}

/**
 * Gallery page — fullpage overlay context (header blur, footer hidden)
 * but with normal internal scroll so the entire grid is browsable.
 * No snap locking — the gallery needs room to breathe.
 */
export default function GalleryPage() {
  return (
    <>
      <FullPageInit />

      {/*
       * Fixed overlay — same visual context as other pages (header sits above,
       * footer is hidden) but overflow-y: scroll with no snap so the grid
       * scrolls freely inside.
       */}
      <div
        className="fixed inset-0 overflow-y-scroll overflow-x-hidden"
        style={{ zIndex: 1, scrollbarWidth: 'none' }}
      >
                <div className="pt-24 md:pt-36 pb-20 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">

            {/* Page heading */}
            <div className="mb-12 md:mb-16">
              <p className="font-sans text-gold text-label uppercase tracking-[0.18em] mb-3">
                Forged Fairway · Our Work
              </p>
              <h1
                className="font-display italic text-silver leading-[1.0] mb-4"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
              >
                The Work
              </h1>
              <p
                className="font-sans text-platinum/55 max-w-[42ch] text-pretty leading-relaxed"
                style={{ fontSize: 'clamp(0.9375rem, 1.2vw, 1rem)', lineHeight: '1.65' }}
              >
                A selection of completed commissions. Each piece reflects a story,
                a milestone, or a mark made to last.
              </p>
            </div>

            {/* Filterable masonry grid with modal */}
            <GalleryGrid />

          </div>
        </div>
      </div>
    </>
  )
}

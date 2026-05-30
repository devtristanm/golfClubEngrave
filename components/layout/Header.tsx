'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS, SITE } from '@/lib/constants'
import { navLinkReveal, stagger } from '@/lib/animations'
import { cn } from '@/lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)

  // Detect scroll to apply blur + background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Trap focus and close on ESC
  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
          scrolled
            ? 'bg-obsidian/85 backdrop-blur-md border-b border-fog/50'
            : 'bg-transparent border-b border-transparent',
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="text-silver font-sans font-semibold text-[0.8125rem] tracking-[0.2em] uppercase hover:text-gold transition-colors duration-300"
            aria-label={`${SITE.name} — home`}
          >
            {SITE.wordmark}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'text-[0.8125rem] font-sans tracking-[0.06em] uppercase transition-colors duration-300',
                  pathname === href ? 'text-gold' : 'text-platinum hover:text-silver',
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/quote"
            className={cn(
                  'hidden md:inline-flex items-center justify-center',
                  'text-[0.75rem] font-sans tracking-[0.1em] uppercase',
                  'h-9 px-5 rounded-full border border-gold text-gold',
                  'hover:bg-gold hover:text-obsidian',
                  'transition-all duration-300',
                )}
            >
              Request a Quote
            </Link>

            {/* Hamburger button */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] group"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span
                className={cn(
                  'block w-5 h-px bg-silver transition-all duration-300 origin-center',
                  menuOpen && 'rotate-45 translate-y-[3px]',
                )}
              />
              <span
                className={cn(
                  'block w-5 h-px bg-silver transition-all duration-300 origin-center',
                  menuOpen && '-rotate-45 -translate-y-[3px]',
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-30 bg-obsidian flex flex-col justify-center px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Gold line accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gold/30" aria-hidden="true" />

            <motion.nav
              variants={stagger}
              initial="hidden"
              animate="visible"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col gap-1">
                {/* Home always first in mobile menu */}
                <motion.li key="/" variants={navLinkReveal}>
                  <Link
                    href="/"
                    className={cn(
                      'block py-3 font-display italic text-hero text-silver',
                      'hover:text-gold transition-colors duration-300',
                      pathname === '/' && 'text-gold',
                    )}
                    style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', lineHeight: '1.1' }}
                  >
                    Home
                  </Link>
                </motion.li>
                {NAV_LINKS.map(({ href, label }) => (
                  <motion.li key={href} variants={navLinkReveal}>
                    <Link
                      href={href}
                      className={cn(
                        'block py-3 font-display italic text-hero text-silver',
                        'hover:text-gold transition-colors duration-300',
                        pathname === href && 'text-gold',
                      )}
                      style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', lineHeight: '1.1' }}
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile CTA */}
              <motion.div variants={navLinkReveal} className="mt-10">
                <Link
                  href="/quote"
                  className={cn(
                    'inline-flex items-center justify-center',
                    'text-[0.75rem] font-sans tracking-[0.1em] uppercase',
                    'h-11 px-6 rounded-full border border-gold text-gold',
                    'hover:bg-gold hover:text-obsidian',
                    'transition-all duration-300',
                  )}
                >
                  Request a Quote
                </Link>
              </motion.div>
            </motion.nav>

            <div className="absolute bottom-8 left-8 text-platinum/40 text-[0.6875rem] tracking-[0.08em] uppercase font-sans">
              {SITE.tagline}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

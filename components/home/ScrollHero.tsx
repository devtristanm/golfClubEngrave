'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'

// ── Particle system ──────────────────────────────────────────────────────────

interface Particle {
  x: number
  y: number
  size: number
  speedY: number
  speedX: number
  opacity: number
}

function makeParticle(w: number, h: number): Particle {
  return {
    x: w * (0.27 + Math.random() * 0.46),
    y: h * (0.30 + Math.random() * 0.40),
    size: 0.4 + Math.random() * 1.3,
    speedY: -(0.22 + Math.random() * 0.42),
    speedX: (Math.random() - 0.5) * 0.3,
    opacity: 0.35 + Math.random() * 0.65,
  }
}

// ── Component ────────────────────────────────────────────────────────────────

/**
 * ScrollHero
 *
 * 300vh scroll-pinned cinematic section. The club image emerges from darkness,
 * a circle of light expands to reveal the engraving, a gold sweep crosses the
 * surface, then text and CTA fade in.
 *
 * All animation runs on the compositor thread via MotionValues — no React
 * re-renders during scroll.
 */
export function ScrollHero() {
  const {
    containerRef,
    clubOpacity,
    clubScale,
    clubFilter,
    baseOpacity,
    baseBrightness,
    clipPath,
    revealProgress,
    sweepX,
    textOpacity,
    textY,
  } = useScrollReveal()

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const [isPointerFine, setIsPointerFine] = useState(false)

  useEffect(() => {
    setIsPointerFine(window.matchMedia('(pointer: fine)').matches)
  }, [])

  // Gold-dust particles — desktop / trackpad only
  useEffect(() => {
    if (!isPointerFine) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = window.devicePixelRatio ?? 1
    let cw = canvas.offsetWidth
    let ch = canvas.offsetHeight
    const PARTICLE_COUNT = 22
    let particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () =>
      makeParticle(cw, ch),
    )

    function resize() {
      if (!canvas) return
      dpr = window.devicePixelRatio ?? 1
      cw = canvas.offsetWidth
      ch = canvas.offsetHeight
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
      ctx!.scale(dpr, dpr)
      particles = Array.from({ length: PARTICLE_COUNT }, () => makeParticle(cw, ch))
    }
    resize()

    function tick() {
      const progress = revealProgress.get()
      const alpha =
        Math.min(1, Math.max(0, (progress - 0.2) * 5)) *
        Math.min(1, Math.max(0, (0.98 - progress) * 10))

      ctx!.clearRect(0, 0, cw, ch)

      if (alpha > 0.004) {
        for (const p of particles) {
          ctx!.beginPath()
          ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx!.fillStyle = `rgba(201,168,76,${(p.opacity * alpha * 0.72).toFixed(3)})`
          ctx!.fill()
          p.y += p.speedY
          p.x += p.speedX
          p.opacity -= 0.0022
          if (p.y < ch * 0.07 || p.opacity <= 0) {
            Object.assign(p, makeParticle(cw, ch))
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('resize', resize, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [isPointerFine, revealProgress])

  return (
    <section
      ref={containerRef}
      aria-label="Hero — scroll to reveal"
      style={{ height: '300vh' }}
    >
      {/* Sticky frame — pinned during the entire scroll sequence */}
      <div className="sticky top-0 overflow-hidden" style={{ height: '100svh' }}>

        {/* 0 — Atmospheric background */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 55% at 50% -5%, rgba(201,168,76,0.07) 0%, transparent 60%),
              radial-gradient(ellipse 48% 35% at 88% 108%, rgba(201,168,76,0.04) 0%, transparent 55%),
              #0a0a0a
            `,
          }}
        />

        {/* 1 — Base silhouette (dim) — gives depth before the reveal */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: baseOpacity, filter: baseBrightness }}
        >
          <div className="relative w-[80vw] md:w-[65vw] lg:w-[55vw] lg:max-w-[680px] aspect-[3/2]">
            <Image
              src="/images/hero-club.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 80vw, (max-width: 1024px) 65vw, 55vw"
              className="object-contain select-none pointer-events-none"
              draggable={false}
            />
          </div>
        </motion.div>

        {/* 2 — Reveal layer (full brightness, clipped by expanding circle) */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: clubOpacity,
            scale: clubScale,
            filter: clubFilter,
            willChange: 'transform, opacity, filter',
          }}
        >
          <motion.div
            className="relative w-[80vw] md:w-[65vw] lg:w-[55vw] lg:max-w-[680px] aspect-[3/2]"
            style={{ clipPath }}
          >
            <Image
              src="/images/hero-club.png"
              alt="Precision-engraved golf club — handcrafted by Forged Fairway"
              fill
              priority
              sizes="(max-width: 768px) 80vw, (max-width: 1024px) 65vw, 55vw"
              className="object-contain select-none pointer-events-none brightness-[1.05] contrast-[1.04]"
              draggable={false}
            />
          </motion.div>
        </motion.div>

        {/* 3 — Gold light sweep (one pass only) */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            x: sweepX,
            willChange: 'transform',
            background: `linear-gradient(
              108deg,
              transparent 26%,
              rgba(201,168,76,0.10) 44%,
              rgba(225,193,100,0.06) 50%,
              transparent 74%
            )`,
          }}
        />

        {/* 4 — Gold-dust particle canvas (pointer:fine only) */}
        {isPointerFine && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 4 }}
          />
        )}

        {/* 5 — Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 5,
            background: `radial-gradient(ellipse 115% 115% at 50% 50%, transparent 32%, rgba(0,0,0,0.58) 100%)`,
          }}
        />

        {/* 6 — Bottom gradient to next section */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ zIndex: 6, background: 'linear-gradient(to bottom, transparent, #0a0a0a)' }}
        />

        {/* 7 — Text content */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-end pb-[11vh] px-6"
          style={{ zIndex: 10 }}
        >
          <div className="text-center max-w-4xl mx-auto w-full">
            <motion.p
              style={{ opacity: textOpacity.overline, y: textY.overline }}
              className="font-sans text-gold text-label uppercase tracking-[0.18em] mb-5 md:mb-6"
            >
              Forged Fairway · Precision Engraving
            </motion.p>

            <h1 className="font-display italic text-silver leading-[0.95] mb-5 md:mb-6 text-balance">
              <motion.span
                style={{
                  opacity: textOpacity.line1,
                  y: textY.line1,
                  fontSize: 'clamp(3rem, 7.5vw, 8.5rem)',
                  display: 'block',
                }}
              >
                Where Precision
              </motion.span>
              <motion.span
                style={{
                  opacity: textOpacity.line2,
                  y: textY.line2,
                  fontSize: 'clamp(3rem, 7.5vw, 8.5rem)',
                  display: 'block',
                }}
                className="text-ivory/90"
              >
                Becomes Legacy.
              </motion.span>
            </h1>

            <motion.p
              style={{
                opacity: textOpacity.sub,
                y: textY.sub,
                fontSize: 'clamp(0.95rem, 1.35vw, 1.15rem)',
                lineHeight: '1.65',
              }}
              className="font-sans text-platinum/70 max-w-[44ch] mx-auto mb-9 md:mb-10 text-pretty"
            >
              Bespoke engraving for golf clubs, firearms, and custom items.
              Every mark made with intention.
            </motion.p>

            <motion.div style={{ opacity: textOpacity.cta, y: textY.cta }}>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-gold text-gold font-sans text-[0.75rem] tracking-[0.12em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
              >
                Request a Quote
              </Link>
            </motion.div>
          </div>
        </div>

        {/* 8 — Scroll cue */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-[6px]"
          style={{ zIndex: 10, opacity: textOpacity.overline }}
        >
          <span className="font-sans text-platinum/40 text-[0.6rem] tracking-[0.2em] uppercase">
            Scroll
          </span>
          <motion.span
            className="block w-px h-5 bg-platinum/25 origin-top"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
          />
        </motion.div>
      </div>
    </section>
  )
}

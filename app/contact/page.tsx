'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FullPageInit } from '@/components/home/FullPageInit'
import { SITE } from '@/lib/constants'
import { EASE } from '@/lib/animations'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Please write at least a sentence').max(1000),
})

type ContactData = z.infer<typeof contactSchema>

const inputClass =
  'w-full bg-transparent border-0 border-b border-fog text-silver font-sans text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-platinum/25'

const labelClass =
  'block font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-platinum/60 mb-1.5'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
  })

  async function onSubmit(data: ContactData) {
    setSending(true)
    setError(null)
    try {
      const body = new FormData()
      Object.entries(data).forEach(([k, v]) => body.append(k, v))
      const res = await fetch('/api/contact', { method: 'POST', body })
      if (!res.ok) throw new Error('Send failed')
      setSent(true)
    } catch {
      setError('Something went wrong. Please email us at ' + SITE.email)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <FullPageInit />

      {/*
       * Single fixed-viewport page — no snapping required since all content
       * fits in one view. FullPageInit hides the footer and blurs the header.
       */}
      <div className="fullpage-scroll-container">
        <section
          className="snap-section flex flex-col justify-center pt-16 px-5 md:px-16 lg:px-24"
          aria-label="Contact"
        >
          <div className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 items-start">

            {/* Left — contact details */}
            <div>
              <p className="font-sans text-gold text-[0.6875rem] uppercase tracking-[0.18em] mb-4 md:mb-6">
                Forged Fairway
              </p>
              <h1
                className="font-display italic text-silver leading-[1.0] mb-5 md:mb-8"
                style={{ fontSize: 'clamp(1.9rem, 5vw, 4.5rem)' }}
              >
                Get in Touch
              </h1>

              <div className="flex flex-row md:flex-col gap-x-6 gap-y-5 flex-wrap md:flex-nowrap">
                <div>
                  <p className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-gold/70 mb-1.5">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-sans text-silver/75 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {SITE.email}
                  </a>
                </div>

                <div>
                  <p className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-gold/70 mb-1.5">
                    Phone
                  </p>
                  <a
                    href={`tel:${SITE.phone.replace(/\D/g, '')}`}
                    className="font-sans text-silver/75 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {SITE.phone}
                  </a>
                </div>

                <div className="hidden md:block">
                  <p className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-gold/70 mb-1.5">
                    Location
                  </p>
                  <p className="font-sans text-silver/75 text-sm">{SITE.location}</p>
                </div>

                <div className="hidden md:block">
                  <p className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-gold/70 mb-1.5">
                    Hours
                  </p>
                  <p className="font-sans text-silver/75 text-sm">{SITE.hours}</p>
                </div>

                <div className="hidden md:block pt-2">
                  <p className="font-sans text-platinum/35 text-xs leading-relaxed">
                    For commission requests, use our{' '}
                    <Link href="/quote" className="text-gold/60 hover:text-gold underline underline-offset-2 transition-colors">
                      quote form
                    </Link>{' '}
                    for faster handling.
                  </p>
                </div>
              </div>
            </div>

            {/* Right — contact form */}
            <div>
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="py-8"
                >
                  <p
                    className="font-display italic text-silver mb-3"
                    style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)' }}
                  >
                    Message received.
                  </p>
                  <p className="font-sans text-platinum/55 text-sm leading-relaxed">
                    We&apos;ll be in touch shortly. Thank you for reaching out.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5 md:gap-7">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      className={inputClass}
                      {...register('name')}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClass}>Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={inputClass}
                      {...register('email')}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>Message</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="How can we help?"
                      className={cn(inputClass, 'resize-none leading-relaxed')}
                      {...register('message')}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {error && (
                    <p className="font-sans text-xs text-red-400/80" role="alert">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="h-12 px-8 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300 self-start"
                  >
                    {sending ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>
      </div>
    </>
  )
}

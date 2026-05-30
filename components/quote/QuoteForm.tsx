'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion } from 'framer-motion'
import { ClubSelector } from './ClubSelector'
import { FileUpload } from './FileUpload'
import { FormStep } from './FormStep'
import { TIMELINE_OPTIONS, BUDGET_OPTIONS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/animations'

/* ─── Zod schemas — one per step ────────────────────────────────────────── */

const step1Schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number').optional().or(z.literal('')),
})

const step2Schema = z.object({
  clubType: z.string().min(1, 'Please select an item type'),
  quantity: z.number().min(1, 'Minimum quantity is 1').max(500, 'Maximum quantity is 500'),
  engravingText: z.string().min(1, 'Please describe your engraving').max(300, 'Maximum 300 characters'),
})

const step3Schema = z.object({
  timeline: z.string().min(1, 'Please select a timeline'),
  budget: z.string().min(1, 'Please select a budget range'),
  notes: z.string().max(600).optional(),
})

type Step1Data = z.infer<typeof step1Schema>
type Step2Data = z.infer<typeof step2Schema>
type Step3Data = z.infer<typeof step3Schema>

interface FormData extends Step1Data, Step2Data, Step3Data {
  inspirationFile?: File | null
}

/* ─── Shared input class ─────────────────────────────────────────────────── */
const inputClass =
  'w-full bg-transparent border-0 border-b border-fog text-silver font-sans text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-platinum/25'

const labelClass =
  'block font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-platinum/60 mb-1.5'

/* ─── Radio card ─────────────────────────────────────────────────────────── */
function RadioCard({
  label,
  detail,
  value,
  selected,
  onChange,
}: {
  label: string
  detail?: string
  value: string
  selected: boolean
  onChange: (v: string) => void
}) {
  return (
    <label
      className={cn(
        'relative flex flex-col items-center justify-center gap-0.5 h-16 px-3 cursor-pointer',
        'rounded-md border text-center transition-all duration-250',
        selected
          ? 'border-gold text-gold bg-gold/5'
          : 'border-fog text-platinum/70 hover:border-platinum/30 hover:text-silver',
      )}
    >
      <input
        type="radio"
        value={value}
        checked={selected}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span className="font-sans text-sm font-medium">{label}</span>
      {detail && <span className="font-sans text-[0.65rem] opacity-60">{detail}</span>}
    </label>
  )
}

/* ─── Success state ──────────────────────────────────────────────────────── */
function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="text-center py-16"
    >
      <div className="w-12 h-12 mx-auto mb-8 flex items-center justify-center border border-gold/40">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 10l4 4 8-8" stroke="#C9A84C" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h2
        className="font-display italic text-silver mb-4"
        style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
      >
        Request Received.
      </h2>
      <p className="font-sans text-platinum/60 text-sm leading-relaxed max-w-[38ch] mx-auto">
        We&apos;ve received your commission request and will respond within 24 hours.
        Check your inbox — we&apos;ll reach out directly.
      </p>
    </motion.div>
  )
}

/* ─── Main form component ────────────────────────────────────────────────── */
export function QuoteForm() {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  // Persistent form data across steps
  const [formData, setFormData] = useState<Partial<FormData>>({})
  const [inspirationFile, setInspirationFile] = useState<File | null>(null)

  const TOTAL_STEPS = 3

  // ── Step 1 form ──────────────────────────────────────────────────────────
  const step1 = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { name: formData.name ?? '', email: formData.email ?? '', phone: formData.phone ?? '' },
  })

  // ── Step 2 form ──────────────────────────────────────────────────────────
  const step2 = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      clubType: formData.clubType ?? '',
      quantity: formData.quantity ?? 1,
      engravingText: formData.engravingText ?? '',
    },
  })

  // ── Step 3 form ──────────────────────────────────────────────────────────
  const step3 = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      timeline: formData.timeline ?? '',
      budget: formData.budget ?? '',
      notes: formData.notes ?? '',
    },
  })

  function goBack() {
    setDirection(-1)
    setStep((s) => s - 1)
  }

  async function handleStep1(data: Step1Data) {
    setFormData((prev) => ({ ...prev, ...data }))
    setDirection(1)
    setStep(2)
  }

  async function handleStep2(data: Step2Data) {
    setFormData((prev) => ({ ...prev, ...data }))
    setDirection(1)
    setStep(3)
  }

  async function handleStep3(data: Step3Data) {
    setServerError(null)
    setSubmitting(true)

    const fullData = { ...formData, ...data, inspirationFile }

    try {
      const body = new FormData()
      Object.entries(fullData).forEach(([k, v]) => {
        if (v !== null && v !== undefined) {
          if (v instanceof File) {
            body.append(k, v)
          } else {
            body.append(k, String(v))
          }
        }
      })

      const res = await fetch('/api/quote', { method: 'POST', body })
      if (!res.ok) throw new Error('Submission failed. Please try again or email us directly.')
      setSubmitted(true)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) return <SuccessState />

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Step indicator */}
      <p className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-platinum/40 mb-5 md:mb-10">
        Step {step} of {TOTAL_STEPS}
      </p>

      {/* Step content */}
      <AnimatePresence mode="wait" initial={false}>
        {/* ── Step 1: Contact ─────────────────────────────────────────────── */}
        {step === 1 && (
          <FormStep key="step-1" direction={direction}>
            <form onSubmit={step1.handleSubmit(handleStep1)} noValidate>
              <h2
                className="font-display italic text-silver mb-6 md:mb-10 leading-[1.1]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Tell us about you.
              </h2>

              <div className="flex flex-col gap-6 md:gap-8">
                <div>
                  <label htmlFor="name" className={labelClass}>Full Name</label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="James Harrison"
                    className={inputClass}
                    {...step1.register('name')}
                    aria-invalid={!!step1.formState.errors.name}
                  />
                  {step1.formState.errors.name && (
                    <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                      {step1.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>Email Address</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="james@example.com"
                    className={inputClass}
                    {...step1.register('email')}
                    aria-invalid={!!step1.formState.errors.email}
                  />
                  {step1.formState.errors.email && (
                    <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                      {step1.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number{' '}
                    <span className="normal-case tracking-normal text-platinum/35">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (480) 000-0000"
                    className={inputClass}
                    {...step1.register('phone')}
                  />
                </div>
              </div>

              <div className="mt-12">
                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light transition-colors duration-300"
                >
                  Continue
                </button>
              </div>
            </form>
          </FormStep>
        )}

        {/* ── Step 2: Commission ──────────────────────────────────────────── */}
        {step === 2 && (
          <FormStep key="step-2" direction={direction}>
            <form onSubmit={step2.handleSubmit(handleStep2)} noValidate>
              <h2
                className="font-display italic text-silver mb-6 md:mb-10 leading-[1.1]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Your commission.
              </h2>

              <div className="flex flex-col gap-6 md:gap-10">
                {/* Item type selector */}
                <ClubSelector
                  value={step2.watch('clubType')}
                  onChange={(v) => step2.setValue('clubType', v, { shouldValidate: true })}
                  error={step2.formState.errors.clubType?.message}
                />

                {/* Quantity */}
                <div>
                  <label htmlFor="quantity" className={labelClass}>Quantity</label>
                  <div className="flex items-center gap-4 mt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const cur = step2.getValues('quantity')
                        if (cur > 1) step2.setValue('quantity', cur - 1)
                      }}
                      className="w-10 h-10 rounded-full border border-fog text-platinum/70 hover:border-gold hover:text-gold transition-colors duration-200 flex items-center justify-center font-sans text-lg leading-none"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min={1}
                      max={500}
                      className="w-16 bg-transparent border-b border-fog text-silver font-sans text-center text-base py-2 focus:outline-none focus:border-gold transition-colors duration-300"
                      {...step2.register('quantity', { valueAsNumber: true })}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const cur = step2.getValues('quantity')
                        step2.setValue('quantity', cur + 1)
                      }}
                      className="w-10 h-10 rounded-full border border-fog text-platinum/70 hover:border-gold hover:text-gold transition-colors duration-200 flex items-center justify-center font-sans text-lg leading-none"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  {step2.formState.errors.quantity && (
                    <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                      {step2.formState.errors.quantity.message}
                    </p>
                  )}
                </div>

                {/* Engraving text */}
                <div>
                  <div className="flex items-end justify-between mb-1.5">
                    <label htmlFor="engravingText" className={labelClass}>Engraving Text</label>
                    <span className="font-sans text-[0.625rem] text-platinum/30">
                      {(step2.watch('engravingText') || '').length} / 300
                    </span>
                  </div>
                  <textarea
                    id="engravingText"
                    rows={4}
                    placeholder="e.g. J.H. · Augusta 2024 · In loving memory of Dad · Unit crest · Family crest"
                    className={cn(inputClass, 'resize-none leading-relaxed')}
                    {...step2.register('engravingText')}
                    aria-invalid={!!step2.formState.errors.engravingText}
                  />
                  {step2.formState.errors.engravingText && (
                    <p className="mt-1.5 font-sans text-xs text-red-400/80" role="alert">
                      {step2.formState.errors.engravingText.message}
                    </p>
                  )}
                </div>

                {/* File upload */}
                <FileUpload
                  value={inspirationFile}
                  onChange={setInspirationFile}
                />
              </div>

              <div className="mt-12 flex gap-4">
                <button
                  type="button"
                  onClick={goBack}
                  className="h-12 px-6 rounded-full border border-fog text-platinum/60 font-sans text-[0.75rem] tracking-[0.1em] uppercase hover:border-platinum/40 hover:text-platinum transition-all duration-300"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 h-12 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light transition-colors duration-300"
                >
                  Continue
                </button>
              </div>
            </form>
          </FormStep>
        )}

        {/* ── Step 3: Timeline & Notes ────────────────────────────────────── */}
        {step === 3 && (
          <FormStep key="step-3" direction={direction}>
            <form onSubmit={step3.handleSubmit(handleStep3)} noValidate>
              <h2
                className="font-display italic text-silver mb-6 md:mb-10 leading-[1.1]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Timeline & details.
              </h2>

              <div className="flex flex-col gap-6 md:gap-10">
                {/* Timeline */}
                <fieldset>
                  <legend className={labelClass}>Timeline</legend>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {TIMELINE_OPTIONS.map((opt) => (
                      <RadioCard
                        key={opt.value}
                        label={opt.label}
                        detail={opt.detail}
                        value={opt.value}
                        selected={step3.watch('timeline') === opt.value}
                        onChange={(v) => step3.setValue('timeline', v, { shouldValidate: true })}
                      />
                    ))}
                  </div>
                  {step3.formState.errors.timeline && (
                    <p className="mt-2 font-sans text-xs text-red-400/80" role="alert">
                      {step3.formState.errors.timeline.message}
                    </p>
                  )}
                </fieldset>

                {/* Budget */}
                <fieldset>
                  <legend className={labelClass}>Budget Range</legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                    {BUDGET_OPTIONS.map((opt) => (
                      <RadioCard
                        key={opt.value}
                        label={opt.label}
                        value={opt.value}
                        selected={step3.watch('budget') === opt.value}
                        onChange={(v) => step3.setValue('budget', v, { shouldValidate: true })}
                      />
                    ))}
                  </div>
                  {step3.formState.errors.budget && (
                    <p className="mt-2 font-sans text-xs text-red-400/80" role="alert">
                      {step3.formState.errors.budget.message}
                    </p>
                  )}
                </fieldset>

                {/* Notes */}
                <div>
                  <label htmlFor="notes" className={cn(labelClass)}>
                    Additional Notes{' '}
                    <span className="normal-case tracking-normal text-platinum/35">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    placeholder="Anything else we should know — occasion, recipient, specific requests…"
                    className={cn(inputClass, 'resize-none leading-relaxed mt-1')}
                    {...step3.register('notes')}
                  />
                </div>
              </div>

              {serverError && (
                <div className="mt-6 p-4 border border-red-400/20 bg-red-400/5">
                  <p className="font-sans text-xs text-red-400/80">{serverError}</p>
                </div>
              )}

              <div className="mt-12 flex gap-4">
                <button
                  type="button"
                  onClick={goBack}
                  className="h-12 px-6 rounded-full border border-fog text-platinum/60 font-sans text-[0.75rem] tracking-[0.1em] uppercase hover:border-platinum/40 hover:text-platinum transition-all duration-300"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-12 rounded-full bg-gold text-obsidian font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
                >
                  {submitting ? 'Sending…' : 'Send My Request'}
                </button>
              </div>

              <p className="mt-5 text-center font-sans text-[0.65rem] text-platinum/30">
                No commitment required. We respond within 24 hours.
              </p>
            </form>
          </FormStep>
        )}
      </AnimatePresence>
    </div>
  )
}

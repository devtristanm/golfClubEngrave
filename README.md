# Engrave — Luxury Golf Club Engraving Website

A premium, conversion-focused website for a bespoke golf club engraving business. Built with Next.js 16, Tailwind CSS v4, Framer Motion, and shadcn/ui.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Animations:** Framer Motion 12
- **Forms:** react-hook-form + Zod
- **Email:** Resend
- **Language:** TypeScript

## Getting Started

```bash
npm install
cp .env.local.example .env.local
# Fill in your RESEND_API_KEY and RESEND_TO_EMAIL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/                    # Next.js App Router pages
  ├── page.tsx          # Home
  ├── gallery/          # Gallery with filter + modal
  ├── process/          # Process timeline + FAQ
  ├── about/            # About + founder + values
  ├── quote/            # 3-step quote request form
  ├── contact/          # Contact form
  └── api/              # quote + contact email handlers

components/
  ├── layout/           # Header, Footer, PageTransition
  ├── home/             # HeroSection, ServiceHighlights, FeaturedWork, CtaSection
  ├── gallery/          # GalleryGrid, GalleryModal
  ├── process/          # ProcessTimeline
  ├── quote/            # QuoteForm, ClubSelector, FileUpload, FormStep
  └── shared/           # ScrollReveal, GrainOverlay, SectionLabel, JsonLd

lib/
  ├── animations.ts     # Framer Motion variants (fadeUp, stagger, scaleReveal)
  ├── constants.ts      # Site config, nav links, services, FAQ
  └── utils.ts          # cn() utility
```

## Adding Real Photography

Replace placeholder gradient backgrounds with real images:

1. Add photos to `public/images/`:
   - `hero.jpg` — hero section background
   - `featured-1.jpg`, `featured-2.jpg`, `featured-3.jpg` — home featured work
   - `gallery-1.jpg` through `gallery-9.jpg` — gallery grid
   - `about-hero.jpg` — about page hero
   - `founder.jpg` — founder portrait

2. Uncomment the `<Image>` components in the relevant sections.

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

```
RESEND_API_KEY=re_your_key_here
RESEND_TO_EMAIL=your@email.com
```

## Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add RESEND_API_KEY
vercel env add RESEND_TO_EMAIL
```

Or connect the GitHub repo in the Vercel dashboard and configure environment variables in Project Settings → Environment Variables.

## Customisation Checklist

- [ ] Update `SITE` config in `lib/constants.ts` (name, email, phone, location)
- [ ] Add real photography to `public/images/`
- [ ] Update founder story copy in `app/about/page.tsx`
- [ ] Set `RESEND_API_KEY` and `RESEND_TO_EMAIL` in `.env.local`
- [ ] Update `SITE.url` in `lib/constants.ts` to your production domain
- [ ] Update OG image metadata in `app/layout.tsx`
- [ ] Add Instagram handle to `SITE.instagram` in `lib/constants.ts`

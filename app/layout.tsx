import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { GrainOverlay } from '@/components/shared/GrainOverlay'
import { PageTransition } from '@/components/layout/PageTransition'
import { JsonLd } from '@/components/shared/JsonLd'
import { SITE } from '@/lib/constants'

/* ─── Fonts ──────────────────────────────────────────────────────────────────
   Both loaded via next/font for zero layout shift and self-hosting.
   Variables are applied to <html> and referenced in globals.css @theme inline.
────────────────────────────────────────────────────────────────────────────── */
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

/* ─── Site-level metadata ────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Precision Engraving`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'golf club engraving',
    'custom golf engraving',
    'personalized golf clubs',
    'tournament engraving',
    'memorial golf engraving',
    'firearm engraving',
    'gun engraving',
    'custom firearm personalization',
    'knife engraving',
    'bespoke engraving Boise',
    'precision engraving Idaho',
    'Forged Fairway',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Precision Engraving`,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — Precision Engraving`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-silver antialiased">
        {/* Structured data for SEO */}
        <JsonLd />

        {/* Fixed grain texture — rendered once, never re-mounted */}
        <GrainOverlay />

        {/* Global navigation */}
        <Header />

        {/* Page content with route-change fade */}
        <PageTransition>
          <main id="main-content" className="flex-1 flex flex-col" tabIndex={-1}>
            {children}
          </main>
        </PageTransition>

      </body>
    </html>
  )
}

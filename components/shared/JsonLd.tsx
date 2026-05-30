import { SITE } from '@/lib/constants'

/**
 * JsonLd
 *
 * Renders LocalBusiness schema.org JSON-LD for search engine rich results.
 * Placed in the root layout so it appears on every page.
 */
export function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Boise',
      addressRegion: 'ID',
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Golf Club Engraving Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tournament Engraving' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Memorial Engraving' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Golf Gifting' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Club Personalization' } },
      ],
    },
    sameAs: [SITE.instagram],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

import Link from 'next/link'
import { NAV_LINKS, SITE } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/25 bg-obsidian mt-auto" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand column */}
          <div>
            <p className="text-silver font-sans font-semibold text-[0.8125rem] tracking-[0.2em] uppercase mb-3">
              {SITE.wordmark}
            </p>
            <p className="text-platinum/60 text-sm leading-relaxed max-w-[22ch]">
              {SITE.tagline}.<br />
              Boise, Idaho.
            </p>
          </div>

          {/* Navigation column */}
          <nav aria-label="Footer navigation">
            <p className="text-label uppercase tracking-[0.12em] text-gold/70 font-sans mb-5">
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-platinum/70 hover:text-silver transition-colors duration-300 font-sans"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/quote"
                  className="text-sm text-gold hover:text-gold-light transition-colors duration-300 font-sans"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact column */}
          <div>
            <p className="text-label uppercase tracking-[0.12em] text-gold/70 font-sans mb-5">
              Contact
            </p>
            <ul className="flex flex-col gap-3 text-sm text-platinum/70 font-sans">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-silver transition-colors duration-300"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\D/g, '')}`}
                  className="hover:text-silver transition-colors duration-300"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="text-platinum/50">{SITE.location}</li>
              <li className="text-platinum/50">{SITE.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-fog flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-[0.6875rem] text-platinum/30 font-sans tracking-[0.05em]">
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.6875rem] text-platinum/30 hover:text-gold/70 transition-colors duration-300 font-sans tracking-[0.05em] uppercase"
            aria-label={`${SITE.name} on Instagram`}
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}

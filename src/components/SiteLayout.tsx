import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import { COMPANY_NAV, PRIMARY_NAV, SITE_INFO } from '../data/siteData';

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {/* Top Certification Strip */}
      <div className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              CERTIFIED:
            </span>
            {SITE_INFO.certifications.map((cert) => (
              <span
                key={cert}
                role="status"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-label-sm tabular-nums"
              >
                <span>{cert}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 font-mono text-label-sm text-light-on-surface-variant tabular-nums">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hover:text-light-secondary transition-colors"
            >
              {SITE_INFO.email}
            </a>
            <a
              href="tel:+919844133357"
              className="hover:text-light-secondary transition-colors whitespace-nowrap"
            >
              {SITE_INFO.primaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Shared Site Header */}
      <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 lg:gap-6">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary rounded"
          >
            <div className="w-8 h-8 shrink-0 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
              M
            </div>
            <div className="flex flex-col shrink-0">
              <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface leading-none whitespace-nowrap">
                {SITE_INFO.brandShort}
              </span>
              <span className="hidden sm:block font-mono text-label-sm text-light-on-surface-variant leading-none whitespace-nowrap mt-0.5">
                {SITE_INFO.estTag}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 min-w-0">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                activeOptions={{ exact: item.to === '/' }}
                activeProps={{
                  className:
                    'px-3 xl:px-3.5 py-2 rounded font-body text-label-lg whitespace-nowrap shrink-0 bg-light-surface-container text-light-on-surface font-medium',
                }}
                inactiveProps={{
                  className:
                    'px-3 xl:px-3.5 py-2 rounded font-body text-label-lg whitespace-nowrap shrink-0 text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/support"
              hash="quote-form"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md sm:text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span>Request a Quote</span>
            </Link>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 shrink-0 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 sm:px-6 py-3"
          >
            <div className="flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  activeOptions={{ exact: item.to === '/' }}
                  activeProps={{
                    className:
                      'w-full block text-left px-3 py-2.5 rounded font-body text-label-lg bg-light-surface-container text-light-on-surface font-medium',
                  }}
                  inactiveProps={{
                    className:
                      'w-full block text-left px-3 py-2.5 rounded font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors',
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-light-outline-variant flex flex-wrap gap-4 px-3 text-label-md font-body text-light-on-surface-variant">
              {COMPANY_NAV.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  activeProps={{ className: 'text-light-on-surface font-medium' }}
                  inactiveProps={{ className: 'hover:text-light-on-surface' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Shared Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 flex flex-col gap-3">
            <Link to="/" className="flex items-center gap-2 text-left w-fit">
              <div className="w-7 h-7 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
                M
              </div>
              <span className="font-headline text-title-lg text-light-on-surface">
                {SITE_INFO.brandFull}
              </span>
            </Link>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
              Leading offset printing and packaging facility in Bengaluru with 18+ years of delivering innovative packaging solutions and communication materials.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-on-surface">QUICK LINKS</span>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
              {PRIMARY_NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === '/' }}
                    activeProps={{ className: 'text-light-on-surface font-medium' }}
                    inactiveProps={{ className: 'hover:text-light-on-surface transition-colors' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-on-surface">COMPANY</span>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
              {COMPANY_NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    activeProps={{ className: 'text-light-on-surface font-medium' }}
                    inactiveProps={{ className: 'hover:text-light-on-surface transition-colors' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-on-surface">
              BENGALURU FACILITY
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {SITE_INFO.address}
            </p>
            <div className="flex flex-col gap-1 font-mono text-body-sm text-light-on-surface tabular-nums">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="hover:text-light-secondary transition-colors w-fit"
              >
                {SITE_INFO.email}
              </a>
              <span>{SITE_INFO.phonesDisplay}</span>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-body-sm text-light-on-surface-variant tabular-nums">
              {SITE_INFO.certificationsFooter.map((cert, idx) => (
                <span key={cert} className="inline-flex items-center gap-2">
                  <span>{cert}</span>
                  {idx < SITE_INFO.certificationsFooter.length - 1 && (
                    <span aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 font-body text-body-sm text-light-on-surface-variant">
            <span>© 2026 Mosco Prints India Pvt Ltd. All Rights Reserved.</span>
            <span>Offset &amp; Digital Printing · Bengaluru</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={SITE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mosco Prints on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#128C7E] text-white shadow-lg hover:bg-[#0E7266] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] whitespace-nowrap"
      >
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.67-1.39 1.29-1.92 1.37-.49.07-1.12.1-1.8-.11-.42-.13-.95-.31-1.63-.6-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.55-1.16-2.95s.73-2.09.99-2.38c.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.65.49.24.57.81 1.97.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.45.12.62-.07.17-.19.72-.83.91-1.12.19-.29.38-.24.65-.14.26.1 1.67.79 1.96.93.29.14.48.21.55.33.07.12.07.69-.17 1.36z" />
        </svg>
        <span className="font-body text-label-lg font-medium hidden sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import {
  COMPANY_NAV,
  PRIMARY_NAV,
  SITE_INFO,
  type PageId,
} from '../data/siteData';

interface SiteLayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
  children: ReactNode;
}

export function SiteLayout({
  currentPage,
  onNavigate,
  children,
}: SiteLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, hash);
  };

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary rounded cursor-pointer"
          >
            <div className="w-8 h-8 shrink-0 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
              M
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface leading-none whitespace-nowrap">
                {SITE_INFO.brandShort}
              </span>
              <span className="hidden sm:block font-mono text-label-sm text-light-on-surface-variant leading-none whitespace-nowrap mt-0.5">
                {SITE_INFO.estTag}
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {PRIMARY_NAV.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'bg-light-surface-container text-light-on-surface font-medium'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('support', 'quote-form')}
              className="inline-flex items-center justify-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span>Request a Quote</span>
            </button>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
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
            className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3"
          >
            <div className="flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2.5 rounded font-body text-label-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-light-surface-container text-light-on-surface font-medium'
                        : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-light-outline-variant flex flex-wrap gap-4 px-3 text-label-md font-body text-light-on-surface-variant">
              {COMPANY_NAV.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`cursor-pointer ${
                      isActive
                        ? 'text-light-on-surface font-medium'
                        : 'hover:text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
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
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2 text-left w-fit cursor-pointer"
            >
              <div className="w-7 h-7 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
                M
              </div>
              <span className="font-headline text-title-lg text-light-on-surface">
                {SITE_INFO.brandFull}
              </span>
            </button>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
              Leading offset printing and packaging facility in Bengaluru with 18+ years of delivering innovative packaging solutions and communication materials.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-on-surface">QUICK LINKS</span>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
              {PRIMARY_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`hover:text-light-on-surface transition-colors cursor-pointer ${
                      currentPage === item.id ? 'text-light-on-surface font-medium' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-on-surface">
              COMPANY
            </span>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
              {COMPANY_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`hover:text-light-on-surface transition-colors cursor-pointer ${
                      currentPage === item.id ? 'text-light-on-surface font-medium' : ''
                    }`}
                  >
                    {item.label}
                  </button>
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
    </div>
  );
}

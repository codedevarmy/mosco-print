import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Cog,
  Headphones,
  Leaf,
  Palette,
  ReceiptText,
  Trophy,
  Users,
} from 'lucide-react';
import {
  HOME_FEATURED_PRODUCTS,
  IMAGES,
  PRODUCTS,
  type ProductItem,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { ProductSpecModal } from '../components/ProductSpecModal';

export function HomePage() {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const handleInspectProduct = (productId: string) => {
    const found = PRODUCTS.find((item) => item.id === productId) ?? null;
    setSelectedProduct(found);
  };

  const handleRequestQuote = (productName: string) => {
    void navigate({
      to: '/support',
      search: { product: productName },
      hash: 'quote-form',
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span
                role="status"
                aria-label="Active production"
                className="inline-block w-2 h-2 rounded-full bg-success shrink-0"
              />
              <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                18+ YEARS · OFFSET &amp; DIGITAL PACKAGING PRESS
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Offset &amp; digital printing built for precision packaging.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Serving varied industries from Bengaluru for over 18 years with Heidelberg and Komori presses, delivering rigid boxes, mono cartons, P.O.P. displays, and digital foiling under one roof.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/support"
                hash="quote-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <ReceiptText className="w-4 h-4" aria-hidden="true" />
                <span>Request a Custom Quote</span>
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
              >
                <span>Explore 2,000+ Samples</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-light-outline-variant grid grid-cols-3 gap-6">
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  18+ yrs
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Industry leadership
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  2,000+
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Live sample gallery
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  99%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Client satisfaction
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-3 shadow-sm">
              <ResilientImage
                src={IMAGES.heroOffsetPress}
                alt="Heidelberg multi-color offset printing press at Mosco Prints Bengaluru"
                className="w-full h-80 lg:h-96 object-cover rounded-lg"
                fallbackLabel="Heidelberg & Komori Press Fleet — Bengaluru"
              />
              <div className="pt-3 px-2 flex items-center justify-between gap-4">
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  HEIDELBERG &amp; KOMORI PRESS FLEET
                </span>
                <Link
                  to="/infrastructure"
                  className="font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0"
                >
                  View press specs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              End-to-end print &amp; packaging partner
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              From pre-press color calibration to automated die-cutting and dispatch, every stage is engineered for consistency.
            </p>
          </div>
          <Link
            to="/services"
            className="font-body text-label-lg text-light-secondary hover:underline inline-flex items-center gap-1 w-fit"
          >
            <span>All printing services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <Users className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-light-on-surface">
              Experienced Team
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Production specialists with up to 35 years of hands-on pre-press and pressroom mastery.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <Cog className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-light-on-surface">
              Global Infrastructure
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              German and Japanese Heidelberg &amp; Komori machinery upgraded continuously for tight tolerances.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <Palette className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-light-on-surface">
              Offset &amp; Digital
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              High-volume offset runs and agile digital foiling with crisp registration and color fidelity.
            </p>
          </article>

          <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-3">
            <Headphones className="w-6 h-6 text-light-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-light-on-surface">
              Dedicated Support
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Direct account coordination via email and phone for seamless order tracking and dispatch.
            </p>
          </article>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Our core packaging &amp; print products
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Custom-engineered structures for pharma, FMCG, retail, and luxury gifting.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change w-fit"
            >
              <span>View Full Catalog</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {HOME_FEATURED_PRODUCTS.map((item) => (
              <article
                key={item.id}
                className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => handleInspectProduct(item.id)}
                    className="block w-full text-left overflow-hidden rounded cursor-pointer group"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-48 object-cover rounded transition-transform duration-surface-enter group-hover:scale-[1.02]"
                    />
                  </button>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {item.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleInspectProduct(item.id)}
                    className="font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inspect specs
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Certifications */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Quality credentials &amp; achievements
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Audited manufacturing standards and industry recognition backing every production run.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
            <Trophy className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                Golden Leaf Award 2023
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Print &amp; packaging excellence
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
            <BadgeCheck className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                ISO 9001:2015 &amp; FSC
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Certified quality &amp; forestry
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
            <Leaf className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                EcoVadis &amp; FSSAI
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Sustainable &amp; food-safe
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-start gap-3">
            <Award className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                5S, Kaizen, TPM &amp; TQM
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Lean pressroom operations
              </span>
            </div>
          </div>
        </div>
      </section>

      <ProductSpecModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleRequestQuote}
      />
    </>
  );
}

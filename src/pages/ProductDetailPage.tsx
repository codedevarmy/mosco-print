import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { getRelatedProducts, type ProductItem } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  product: ProductItem;
}

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const gallery =
    product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.alt, caption: product.shortTagline }];
  const safeIndex = activeImageIndex < gallery.length ? activeImageIndex : 0;
  const activeImage = gallery[safeIndex];
  const relatedProducts = getRelatedProducts(product, 3);

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant overflow-x-auto">
          <Link
            to="/products"
            className="hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
          >
            Products
          </Link>
          <ChevronRight
            className="w-3.5 h-3.5 text-light-outline shrink-0"
            aria-hidden="true"
          />
          <Link
            to="/products"
            search={{ category: product.category }}
            className="hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight
            className="w-3.5 h-3.5 text-light-outline shrink-0"
            aria-hidden="true"
          />
          <span className="text-light-on-surface font-medium truncate">
            {product.name}
          </span>
        </div>
      </nav>

      {/* Product Hero Split */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Photograph Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-3">
              <div className="overflow-hidden rounded-lg bg-light-surface-container aspect-[4/3]">
                <ResilientImage
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="pt-3 px-1 font-body text-body-sm text-light-on-surface-variant">
                {activeImage.caption}
              </p>
            </div>

            {gallery.length > 1 && (
              <div
                className="grid grid-cols-3 gap-3"
                role="tablist"
                aria-label={`${product.name} photographs`}
              >
                {gallery.map((photo, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={`${photo.alt}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`overflow-hidden rounded-lg border transition-colors cursor-pointer bg-light-surface-container aspect-[4/3] ${
                        isActive
                          ? 'border-light-secondary ring-2 ring-light-secondary/30'
                          : 'border-light-outline-variant hover:border-light-outline'
                      }`}
                    >
                      <ResilientImage
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product Summary & Quote Action */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm">
                <span className="text-light-secondary">{product.badge}</span>
                <span className="text-light-outline" aria-hidden="true">
                  ·
                </span>
                <span className="text-light-on-surface-variant tabular-nums">
                  {product.specLabel}
                </span>
              </div>

              <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                {product.name}
              </h1>

              <p className="font-title text-title-md text-light-on-surface-variant">
                {product.shortTagline}
              </p>
            </div>

            <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
              {product.longDescription.map((paragraph, index) => (
                <p key={index} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            {product.compliance && (
              <div className="flex items-start gap-2.5 pt-4 border-t border-light-outline-variant">
                <ShieldCheck
                  className="w-5 h-5 text-success shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-light-on-surface">
                  {product.compliance}
                </span>
              </div>
            )}

            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/support"
                  search={{ product: product.name }}
                  hash="quote-form"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap shrink-0"
                >
                  <ReceiptText className="w-4 h-4" aria-hidden="true" />
                  <span>Request a Quote</span>
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>All Products</span>
                </Link>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Custom manufactured to your dimensions, board grade, finish, and quantity. Quotes are issued per project specification with no fixed pricing or online checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Specifications Table */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-label-sm text-light-secondary">
              TECHNICAL DATA
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Available specifications
            </h2>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <dl className="divide-y divide-light-outline-variant">
              {product.specsTable.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-5 py-3.5"
                >
                  <dt className="sm:col-span-4 font-mono text-label-sm text-light-on-surface-variant pt-0.5">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 font-body text-body-md text-light-on-surface tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Applications */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-label-sm text-light-secondary">
              INDUSTRIES &amp; USE CASES
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Applications
            </h2>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-5">
            <ul className="flex flex-col gap-3">
              {product.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-light-outline-variant grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  SUBSTRATES &amp; BOARDS
                </span>
                <p className="font-body text-body-sm text-light-on-surface">
                  {product.substrates.join(' · ')}
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  FINISHING OPTIONS
                </span>
                <p className="font-body text-body-sm text-light-on-surface">
                  {product.finishes.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tailored Quote Strip */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Need custom specs or samples for {product.name}?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Share your dimensions, material preference, artwork readiness, and target quantity with our Bengaluru production desk for a tailored quotation within 24 business hours.
            </p>
          </div>
          <Link
            to="/support"
            search={{ product: product.name }}
            hash="quote-form"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <ReceiptText className="w-4 h-4" aria-hidden="true" />
            <span>Request a Quote</span>
          </Link>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-6 py-14 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-label-sm text-light-on-surface-variant">
              EXPLORE MORE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Related products
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-secondary hover:underline w-fit"
          >
            <span>Browse all 9 products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {relatedProducts.map((item) => (
            <article
              key={item.id}
              className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <Link
                  to="/products/$slug"
                  params={{ slug: item.slug }}
                  className="block overflow-hidden rounded group bg-light-surface-container-low"
                  aria-label={`View details for ${item.name}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-44 object-cover rounded transition-transform duration-surface-enter group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    {item.specLabel}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    <Link
                      to="/products/$slug"
                      params={{ slug: item.slug }}
                      className="hover:text-light-secondary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.shortTagline}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <Link
                  to="/products/$slug"
                  params={{ slug: item.slug }}
                  className="inline-flex items-center gap-1 font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/support"
                  search={{ product: item.name }}
                  hash="quote-form"
                  className="font-body text-label-md text-light-on-surface hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
                >
                  Request Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

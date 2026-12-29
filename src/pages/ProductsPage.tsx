import { Link } from '@tanstack/react-router';
import { ArrowRight, Package, Printer, Sparkles, Truck } from 'lucide-react';
import { PRODUCTS, type ProductCategory } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';

const FILTER_TABS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: `All Products (${PRODUCTS.length})` },
  {
    id: 'packaging',
    label: `Packaging & Boxes (${PRODUCTS.filter((p) => p.category === 'packaging').length})`,
  },
  {
    id: 'displays',
    label: `Displays & Custom (${PRODUCTS.filter((p) => p.category === 'displays').length})`,
  },
  {
    id: 'commercial',
    label: `Commercial & Print (${PRODUCTS.filter((p) => p.category === 'commercial').length})`,
  },
];

interface ProductsPageProps {
  initialCategory?: ProductCategory;
  onCategoryChange?: (category: ProductCategory) => void;
}

export function ProductsPage({
  initialCategory = 'all',
  onCategoryChange,
}: ProductsPageProps) {
  const activeCategory = initialCategory;

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-label-sm text-light-secondary tabular-nums">
              2,000+ LIVE SAMPLE GALLERY · CUSTOM QUOTED
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Our product leaves a lasting impression.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Explore nine core packaging and commercial printing categories produced in-house at our Bengaluru facility. Every order is custom engineered and quoted to your exact dimensions, board grade, finish, and volume.
            </p>
          </div>
          <Link
            to="/support"
            hash="quote-form"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg hover:opacity-90 transition-opacity duration-state-change w-fit whitespace-nowrap shrink-0"
          >
            <Package className="w-4 h-4" aria-hidden="true" />
            <span>Book Sample Gallery Visit</span>
          </Link>
        </div>
      </section>

      {/* Value Delivery Section */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-mono text-label-sm text-light-secondary">
              END-TO-END PRODUCTION
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Through product, we deliver value.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              With one of the latest and largest suites of offset and digital printing presses, our experienced production team will print, finish, and dispatch your work within committed time. Select any product below to review detailed specifications, applications, and request a custom quote.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-1.5">
              <Printer className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <span className="font-title text-title-md text-light-on-surface">Print</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Latest digital &amp; offset presses
              </span>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-1.5">
              <Sparkles className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <span className="font-title text-title-md text-light-on-surface">Finish</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                In-house foiling &amp; die-cutting
              </span>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-1.5">
              <Truck className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <span className="font-title text-title-md text-light-on-surface">
                Dispatch
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Committed on-time delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Filter Tabs + Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-sm text-light-on-surface-variant">
              PRODUCT CATALOGUE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
              Our products
            </h2>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm md:text-right">
            All products are custom manufactured. Pricing is quoted per specification with no fixed catalogue prices.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange?.(tab.id)}
                  className={`px-3.5 py-1.5 rounded font-body text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-4">
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="block w-full overflow-hidden rounded group bg-light-surface-container-low"
                    aria-label={`View details for ${product.name}`}
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.alt}
                      className="w-full h-52 object-cover rounded transition-transform duration-surface-enter group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                        {product.specLabel}
                      </span>
                      <span
                        className={`font-mono text-label-sm px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                          product.badgeTone === 'accent'
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-surface-container text-light-on-surface-variant'
                        }`}
                      >
                        {product.badge}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="hover:text-light-secondary transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="inline-flex items-center gap-1.5 font-body text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/support"
                    search={{ product: product.name }}
                    hash="quote-form"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Request Quote</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

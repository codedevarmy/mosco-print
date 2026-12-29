import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Package, Printer, Sparkles, Truck } from 'lucide-react';
import {
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PopDisplayGraphic } from '../components/PopDisplayGraphic';
import { ProductSpecModal } from '../components/ProductSpecModal';

const FILTER_TABS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: 'All Products (5)' },
  { id: 'packaging', label: 'Packaging & Cartons' },
  { id: 'display', label: 'P.O.P. & Display' },
  { id: 'finish', label: 'Embellishments' },
];

interface ProductsPageProps {
  initialCategory?: ProductCategory;
  onCategoryChange?: (category: ProductCategory) => void;
}

export function ProductsPage({
  initialCategory = 'all',
  onCategoryChange,
}: ProductsPageProps) {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const activeCategory = initialCategory;

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleRequestQuote = (productName: string) => {
    void navigate({
      to: '/support',
      search: { product: productName },
      hash: 'quote-form',
    });
  };

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm w-fit tabular-nums"
            >
              <span>2,000+ LIVE SAMPLE GALLERY</span>
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Our product leaves a lasting impression.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Our product leaves a lasting impression with satisfaction and knowledge. We welcome our customers to come and experience our exclusive live sample gallery with more than 2,000 products.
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
              With one of the latest and largest suites of digital printing presses, our experienced production team will print, finish, and dispatch your work back to you within committed time. We are experts in producing high-quality printing products—no matter how complex your requirements are, we&apos;ll print, finish, and ship them to destination.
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
        <div className="flex flex-col gap-2">
          <span className="font-mono text-label-sm text-light-on-surface-variant">
            PRODUCT CATALOGUE
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Our products
          </h2>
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
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="block w-full text-left overflow-hidden rounded cursor-pointer group"
                    aria-label={`View specifications for ${product.name}`}
                  >
                    {product.image ? (
                      <ResilientImage
                        src={product.image}
                        alt={product.alt}
                        className="w-full h-52 object-cover rounded transition-transform duration-surface-enter group-hover:scale-[1.02]"
                      />
                    ) : (
                      <PopDisplayGraphic className="w-full h-52 rounded transition-transform duration-surface-enter group-hover:scale-[1.02]" />
                    )}
                  </button>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="font-title text-title-lg text-light-on-surface hover:text-light-secondary transition-colors text-left cursor-pointer"
                      >
                        {product.name}
                      </button>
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
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="font-mono text-label-sm text-light-on-surface-variant hover:text-light-secondary tabular-nums cursor-pointer"
                  >
                    {product.specLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(product.name)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Quote</span>
                  </button>
                </div>
              </article>
            ))}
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

import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import type { ProductItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { PopDisplayGraphic } from './PopDisplayGraphic';

interface ProductSpecModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (productName: string) => void;
}

export function ProductSpecModal({
  product,
  onClose,
  onRequestQuote,
}: ProductSpecModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-spec-title"
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-lg overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {product.image ? (
            <ResilientImage
              src={product.image}
              alt={product.alt}
              className="w-full h-56 sm:h-64 object-cover"
            />
          ) : (
            <PopDisplayGraphic className="w-full h-56 sm:h-64 border-x-0 border-t-0" />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="absolute top-3 right-3 w-9 h-9 rounded-md bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2
                  id="product-spec-title"
                  className="font-headline text-headline-lg text-light-on-surface"
                >
                  {product.name}
                </h2>
                <span
                  className={`font-mono text-label-sm px-2 py-0.5 rounded ${
                    product.badgeTone === 'accent'
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {product.badge}
                </span>
              </div>
              <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                {product.specLabel} · {product.shortTagline}
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant">
            {product.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-light-outline-variant">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-on-surface">
                SUBSTRATES &amp; BOARDS
              </span>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                {product.substrates.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-label-sm text-light-on-surface">
                FINISHING OPTIONS
              </span>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                {product.finishes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-1 pt-2 border-t border-light-outline-variant">
            <span className="font-mono text-label-sm text-light-on-surface">
              TYPICAL APPLICATIONS
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {product.applications.join(' · ')}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onRequestQuote(product.name);
              onClose();
            }}
            className="px-5 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Request Quote for {product.name}
          </button>
        </div>
      </div>
    </div>
  );
}

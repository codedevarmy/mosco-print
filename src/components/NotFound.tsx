import { Link } from '@tanstack/react-router';
import { ArrowLeft, Home } from 'lucide-react';

export function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 flex flex-col items-start gap-6">
      <span className="font-mono text-label-sm text-light-secondary tabular-nums">
        404 · PAGE NOT FOUND
      </span>
      <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
        We couldn&apos;t find that page.
      </h1>
      <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
        The link you followed may be outdated or moved. Explore our packaging catalog, printing services, or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Go Back</span>
        </button>
      </div>
    </section>
  );
}

import { createFileRoute } from '@tanstack/react-router';
import { ProductsPage } from '../pages/ProductsPage';
import type { ProductCategory } from '../data/siteData';

const VALID_CATEGORIES: ProductCategory[] = [
  'all',
  'packaging',
  'display',
  'finish',
];

export const Route = createFileRoute('/products')({
  validateSearch: (search: Record<string, unknown>): { category?: ProductCategory } => {
    const raw = typeof search.category === 'string' ? search.category : undefined;
    if (raw && VALID_CATEGORIES.includes(raw as ProductCategory) && raw !== 'all') {
      return { category: raw as ProductCategory };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: 'Products — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Explore rigid boxes, mono cartons, flute & shipper boxes, P.O.P. displays, and digital foiling from our 2,000+ live sample gallery.',
      },
    ],
  }),
  component: ProductsRoute,
});

function ProductsRoute() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <ProductsPage
      initialCategory={category ?? 'all'}
      onCategoryChange={(next) => {
        void navigate({
          search: next === 'all' ? {} : { category: next },
          replace: true,
        });
      }}
    />
  );
}

import { createFileRoute } from '@tanstack/react-router';
import { ProductsPage } from '../../pages/ProductsPage';
import type { ProductCategory } from '../../data/siteData';

const VALID_CATEGORIES: ProductCategory[] = [
  'all',
  'packaging',
  'displays',
  'commercial',
];

export const Route = createFileRoute('/products/')({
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
          'Explore rigid boxes, mono cartons, corrugated boxes, flute and shipper boxes, POP and retail displays, commercial printing, brochures and catalogues, promotional printing materials, and specialised packaging.',
      },
    ],
  }),
  component: ProductsIndexRoute,
});

function ProductsIndexRoute() {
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

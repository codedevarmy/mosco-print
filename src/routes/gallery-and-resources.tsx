import { createFileRoute } from '@tanstack/react-router';
import { GalleryAndResourcesPage } from '../pages/GalleryAndResourcesPage';

export const Route = createFileRoute('/gallery-and-resources')({
  head: () => ({
    meta: [
      { title: 'Gallery & Resources — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Factory visuals, machinery categories, finished print products, packaging samples, downloadable compliance reports, brochures, and product specification guides.',
      },
    ],
  }),
  component: GalleryAndResourcesPage,
});

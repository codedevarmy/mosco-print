import { createFileRoute } from '@tanstack/react-router';
import { AboutUsPage } from '../pages/AboutUsPage';

export const Route = createFileRoute('/about-us')({
  head: () => ({
    meta: [
      { title: 'About Us — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Established in 2004–05 in Bengaluru, Mosco Prints delivers innovative offset and digital printing solutions.',
      },
    ],
  }),
  component: AboutUsPage,
});

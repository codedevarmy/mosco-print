import { createFileRoute } from '@tanstack/react-router';
import { AboutUsPage } from '../pages/AboutUsPage';

export const Route = createFileRoute('/about-us')({
  head: () => ({
    meta: [
      { title: 'About Us — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Company profile, history since 2004–05, industry experience, vision and mission, manufacturing capabilities, quality commitment, and corporate values of Mosco Prints India Pvt Ltd.',
      },
    ],
  }),
  component: AboutUsPage,
});

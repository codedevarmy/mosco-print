import { createFileRoute } from '@tanstack/react-router';
import { QualityAndCertificationsPage } from '../pages/QualityAndCertificationsPage';

export const Route = createFileRoute('/quality-and-certifications')({
  head: () => ({
    meta: [
      { title: 'Quality & Certifications — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'Verified company certifications (ISO 9001:2015, EcoVadis, FSC, FSSAI), documented quality standards, Quality Policy, and published CSR & GHG compliance reports.',
      },
    ],
  }),
  component: QualityAndCertificationsPage,
});

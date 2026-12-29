import { createFileRoute } from '@tanstack/react-router';
import { InfrastructurePage } from '../pages/InfrastructurePage';
import type { PipelineStage } from '../data/siteData';

const VALID_STAGES: PipelineStage['id'][] = ['prepress', 'press', 'postpress'];

export const Route = createFileRoute('/infrastructure')({
  validateSearch: (
    search: Record<string, unknown>
  ): { stage?: PipelineStage['id'] } => {
    const raw = typeof search.stage === 'string' ? search.stage : undefined;
    if (raw && VALID_STAGES.includes(raw as PipelineStage['id']) && raw !== 'prepress') {
      return { stage: raw as PipelineStage['id'] };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: 'Infrastructure — Mosco Prints India Pvt Ltd' },
      {
        name: 'description',
        content:
          'World-class pre-press studio, German & Japanese press floor, and automated post-press finishing line.',
      },
    ],
  }),
  component: InfrastructureRoute,
});

function InfrastructureRoute() {
  const { stage } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <InfrastructurePage
      activeStageId={stage ?? 'prepress'}
      onStageChange={(next) => {
        void navigate({
          search: next === 'prepress' ? {} : { stage: next },
          replace: true,
        });
      }}
    />
  );
}

import { BadgeCheck, Cog, SlidersHorizontal } from 'lucide-react';
import { IMAGES, PIPELINE_STAGES, type PipelineStage } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';

const STAGE_ICONS = {
  prepress: SlidersHorizontal,
  press: Cog,
  postpress: BadgeCheck,
};

interface InfrastructurePageProps {
  activeStageId?: PipelineStage['id'];
  onStageChange?: (stage: PipelineStage['id']) => void;
}

export function InfrastructurePage({
  activeStageId = 'prepress',
  onStageChange,
}: InfrastructurePageProps) {
  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.id === activeStageId) ??
    PIPELINE_STAGES[0];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              WORLD-CLASS FACILITY
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Enjoy world class infrastructure.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Our infrastructure is unparalleled in the print industry. We have a brilliant combination of state-of-the-art infrastructure for offset printing as well as digital printing—equipped with sophisticated machines across pre-press, press, and post-press, upgraded after each technological innovation.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ResilientImage
              src={IMAGES.prepressStudio}
              alt="Mosco Prints digital pre-press color calibration studio"
              className="w-full h-72 object-cover rounded-lg border border-light-outline-variant shadow-sm"
              fallbackLabel="Digital Pre-Press Color Calibration Studio"
            />
          </div>
        </div>
      </section>

      {/* 3-Stage Interactive Workflow Tabs */}
      <section
        id="pipeline-tabs"
        className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Pre-press, press &amp; post-press pipeline
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Our printing unit is upgraded after each technological innovation in the related field with the latest equipment.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="Production stages"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant w-fit"
          >
            {PIPELINE_STAGES.map((stage) => {
              const isSelected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  id={`tab-${stage.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${stage.id}`}
                  onClick={() => onStageChange?.(stage.id)}
                  className={`px-4 py-2 rounded font-body text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeStage.id}`}
            aria-labelledby={`tab-${activeStage.id}`}
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            <div className="md:col-span-7 flex flex-col gap-4">
              <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                {activeStage.eyebrow}
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface">
                {activeStage.title}
              </h3>
              {activeStage.paragraphs.map((text) => (
                <p
                  key={text}
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {text}
                </p>
              ))}
            </div>
            <div className="md:col-span-5 rounded border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
              <span className="font-mono text-label-sm text-light-on-surface">
                {activeStage.listHeading}
              </span>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                {activeStage.bullets.map((bullet) => (
                  <li key={bullet}>• {bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3-Stage Summary Cards (Interactive + Visible at a Glance) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {PIPELINE_STAGES.map((stage) => {
            const Icon = STAGE_ICONS[stage.id];
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onStageChange?.(stage.id)}
                className={`text-left rounded-lg border p-6 shadow-sm flex flex-col gap-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-light-secondary bg-light-surface-container-low'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                }`}
              >
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                    {stage.indexLabel}
                  </span>
                  <Icon
                    className="w-5 h-5 text-light-secondary shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {stage.summaryTitle}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {stage.summaryText}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}

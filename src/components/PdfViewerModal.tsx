import { Suspense, lazy, useEffect, useState } from 'react';
import { Download, ExternalLink, Loader2, X } from 'lucide-react';
import type { ComplianceReport } from '../data/siteData';

const PdfCanvasViewer = lazy(() =>
  import('./PdfCanvasViewer').then((mod) => ({ default: mod.PdfCanvasViewer }))
);

interface PdfViewerModalProps {
  report: ComplianceReport | null;
  onClose: () => void;
}

export function PdfViewerModal({ report, onClose }: PdfViewerModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!report) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [report, onClose]);

  if (!report) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[90vh] rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-light-outline-variant bg-light-surface-container-lowest">
          <div className="min-w-0 flex flex-col gap-0.5">
            <h2
              id="pdf-modal-title"
              className="font-headline text-title-lg text-light-on-surface truncate"
            >
              {report.title}
            </h2>
            <p className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
              {report.docNo} · {report.pages} pages · {report.sizeLabel}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={report.file}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-secondary text-light-on-secondary font-body text-label-md whitespace-nowrap hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
            <a
              href={report.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-md whitespace-nowrap hover:bg-light-surface-container-low transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Client-Only PDF Viewer Body */}
        {mounted ? (
          <Suspense
            fallback={
              <div className="flex-1 flex flex-col items-center justify-center gap-2 bg-light-surface-container">
                <Loader2 className="w-5 h-5 text-light-secondary animate-spin" aria-hidden="true" />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Preparing document viewer…
                </span>
              </div>
            }
          >
            <PdfCanvasViewer file={report.file} title={report.shortTitle} />
          </Suspense>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-light-surface-container">
            <Loader2 className="w-5 h-5 text-light-secondary animate-spin" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}

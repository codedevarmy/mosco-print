import { useEffect, useRef, useState } from 'react';
import { usePdf } from '@mikecousins/react-pdf';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  ZoomIn,
  ZoomOut,
  AlertCircle,
} from 'lucide-react';

interface PdfCanvasViewerProps {
  file: string;
  title: string;
}

const ZOOM_STEPS = [
  { scale: 1.0, label: 'Fit', containerClass: 'max-w-3xl' },
  { scale: 1.25, label: '125%', containerClass: 'max-w-4xl' },
  { scale: 1.5, label: '150%', containerClass: 'max-w-5xl' },
  { scale: 1.75, label: '175%', containerClass: 'max-w-none' },
];

export function PdfCanvasViewer({ file, title }: PdfCanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [page, setPage] = useState(1);
  const [pageInput, setPageInput] = useState('1');
  const [numPages, setNumPages] = useState<number | null>(null);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [loadingPage, setLoadingPage] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
    setPageInput('1');
    setNumPages(null);
    setLoadingDoc(true);
    setLoadingPage(true);
    setErrorMsg(null);
  }, [file]);

  const activeZoom = ZOOM_STEPS[zoomIndex];

  usePdf({
    file,
    page,
    scale: activeZoom.scale,
    workerSrc,
    canvasRef,
    onDocumentLoadSuccess: (pdf) => {
      setNumPages(pdf.numPages);
      setLoadingDoc(false);
      setErrorMsg(null);
    },
    onDocumentLoadFail: () => {
      setLoadingDoc(false);
      setLoadingPage(false);
      setErrorMsg('Unable to render this PDF inline. Please use the download or open button above.');
    },
    onPageLoadSuccess: () => {
      setLoadingPage(true);
    },
    onPageLoadFail: () => {
      setLoadingPage(false);
      setErrorMsg('Failed to load this page.');
    },
    onPageRenderSuccess: () => {
      setLoadingPage(false);
    },
    onPageRenderFail: () => {
      setLoadingPage(false);
    },
  });

  const goToPage = (target: number) => {
    if (!numPages) return;
    const clamped = Math.max(1, Math.min(numPages, target));
    setPage(clamped);
    setPageInput(String(clamped));
  };

  const handlePageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      goToPage(parsed);
    } else {
      setPageInput(String(page));
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Toolbar */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1 || loadingDoc}
            aria-label="Previous page"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <form onSubmit={handlePageSubmit} className="flex items-center gap-1.5">
            <label htmlFor="pdf-page-input" className="sr-only">
              Page number
            </label>
            <input
              id="pdf-page-input"
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={() => {
                const parsed = Number.parseInt(pageInput, 10);
                if (!Number.isNaN(parsed) && numPages) {
                  goToPage(parsed);
                } else {
                  setPageInput(String(page));
                }
              }}
              disabled={loadingDoc || !numPages}
              className="w-12 px-2 py-1 text-center rounded border border-light-outline-variant bg-light-surface-container-lowest font-mono text-body-sm text-light-on-surface tabular-nums focus:outline-none focus:border-light-secondary"
            />
            <span className="font-mono text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
              / {numPages ?? '—'}
            </span>
          </form>

          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={!numPages || page >= numPages || loadingDoc}
            aria-label="Next page"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomIndex((idx) => Math.max(0, idx - 1))}
            disabled={zoomIndex === 0}
            aria-label="Zoom out"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="font-mono text-body-sm text-light-on-surface-variant tabular-nums min-w-11 text-center">
            {activeZoom.label}
          </span>
          <button
            type="button"
            onClick={() => setZoomIndex((idx) => Math.min(ZOOM_STEPS.length - 1, idx + 1))}
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            aria-label="Zoom in"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="flex-1 overflow-auto bg-light-surface-container p-4 sm:p-6">
        {errorMsg ? (
          <div className="max-w-md mx-auto my-12 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 text-center flex flex-col items-center gap-3">
            <AlertCircle className="w-6 h-6 text-light-error" aria-hidden="true" />
            <p className="font-body text-body-md text-light-on-surface">{errorMsg}</p>
          </div>
        ) : (
          <div className={`relative mx-auto ${activeZoom.containerClass}`}>
            {(loadingDoc || loadingPage) && (
              <div className="absolute inset-0 min-h-72 flex flex-col items-center justify-center gap-2 bg-light-surface-container-lowest/80 rounded border border-light-outline-variant z-10">
                <Loader2 className="w-5 h-5 text-light-secondary animate-spin" aria-hidden="true" />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {loadingDoc ? `Loading ${title}…` : `Rendering page ${page}…`}
                </span>
              </div>
            )}
            <canvas
              ref={canvasRef}
              aria-label={`${title} page ${page}`}
              className="block w-full h-auto mx-auto rounded border border-light-outline-variant bg-white shadow-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
}

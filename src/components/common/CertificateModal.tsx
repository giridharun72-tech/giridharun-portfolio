import { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Download, ExternalLink } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  imageSrc?: string;
  pdfUrl?: string;
  verifyUrl?: string;
  title: string;
}

export default function CertificateModal({
  isOpen,
  onClose,
  imageSrc,
  pdfUrl,
  verifyUrl,
  title,
}: Props) {
  const [zoomed, setZoomed] = useState(false);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  useEffect(() => {
    setZoomed(false);
  }, [isOpen, imageSrc, pdfUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const isPdfOnly = !imageSrc && Boolean(pdfUrl);
  const downloadHref = pdfUrl || imageSrc;
  const externalHref = verifyUrl || pdfUrl;
  const externalLabel = verifyUrl ? 'Verify' : 'Open PDF';

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-4"
          onClick={handleBackdrop}
        >
          <motion.div
            key="cert-modal-content"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="relative max-w-4xl w-[92vw] max-h-[90vh] flex flex-col bg-[#111113] rounded-xl border border-white/10 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#111113]">
              <h3 className="text-xs sm:text-sm font-medium text-zinc-200 truncate pr-2">
                {title}
              </h3>
              <div className="flex items-center gap-1.5 shrink-0">
                {!isPdfOnly && imageSrc && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1 p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 cursor-pointer"
                    aria-label={zoomed ? 'Fit to Screen' : 'Zoom in'}
                    title={zoomed ? 'Fit to Screen' : 'Zoom in'}
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>
                )}

                {externalHref && (
                  <a
                    href={externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-1 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 text-[11px] font-medium"
                    aria-label={externalLabel}
                    title={externalLabel}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{externalLabel}</span>
                  </a>
                )}

                {downloadHref && (
                  <a
                    href={downloadHref}
                    download
                    className="p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5"
                    aria-label={pdfUrl ? 'Download PDF' : 'Download'}
                    title={pdfUrl ? 'Download PDF' : 'Download'}
                  >
                    <Download className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 cursor-pointer"
                  aria-label="Close"
                  title="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Certificate Preview Area */}
            {isPdfOnly && pdfUrl ? (
              <div className="flex-1 min-h-0 p-3 sm:p-4 bg-[#09090B]">
                <iframe
                  src={`${pdfUrl}#toolbar=0&navpanes=0&view=Fit`}
                  title={title}
                  className="w-full h-[78vh] rounded-b-lg bg-white"
                />
              </div>
            ) : imageSrc ? (
              <div
                className={`flex-1 min-h-0 bg-[#09090B] p-4 ${
                  zoomed
                    ? 'overflow-auto'
                    : 'overflow-hidden flex items-center justify-center'
                }`}
              >
                <img
                  src={imageSrc}
                  alt={title}
                  width={1024}
                  height={738}
                  decoding="async"
                  onClick={() => setZoomed((z) => !z)}
                  className={
                    zoomed
                      ? 'min-w-[140%] sm:min-w-[125%] w-auto max-w-none h-auto mx-auto cursor-zoom-out rounded'
                      : 'w-full h-full max-h-[78vh] object-contain mx-auto cursor-zoom-in rounded'
                  }
                />
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

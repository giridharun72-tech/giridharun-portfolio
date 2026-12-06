import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';

interface PdfProofModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  headerTitle: string;
  iframeTitle?: string;
  downloadName?: string;
}

export default function PdfProofModal({
  isOpen,
  onClose,
  pdfUrl,
  headerTitle,
  iframeTitle = 'SIH 2026 Nomination Proof',
  downloadName = 'MKCE_SIH2026_Nomination_NEURONEX.pdf',
}: PdfProofModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const handleBackdrop = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="pdf-proof-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={headerTitle}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 cursor-pointer"
        >
          <motion.div
            key="pdf-proof-dialog"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl border border-[var(--accent-amber)]/35 bg-[#16171A]/95 p-3 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.75),0_0_32px_rgba(245,158,11,0.16)] cursor-auto"
          >
            {/* Minimal Header */}
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-white/10">
              <h3 className="font-mono text-xs sm:text-sm font-semibold text-[#F4F4F5] truncate">
                {headerTitle}
              </h3>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfUrl}
                  download={downloadName}
                  aria-label="Download Nomination PDF"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--accent-amber)]/45 bg-[var(--accent-amber)]/10 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[var(--accent-gold)] hover:bg-[var(--accent-amber)] hover:text-[#16171A] transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 focus-amber"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close nomination PDF modal"
                  title="Close (Esc)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F4F4F5] hover:border-[var(--accent-amber)] hover:text-[var(--accent-gold)] transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Embedded PDF */}
            <iframe
              src={pdfUrl}
              title={iframeTitle}
              className="w-full h-[75vh] rounded-lg bg-white border-0"
            />

            {/* Browser Fallback Link */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#B9BDC3]">
              <span>Official scanned MKCE Research &amp; Innovation Cell nomination sheet.</span>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono font-medium text-[var(--accent-amber)] hover:text-[var(--accent-gold)] transition-colors rounded px-1 py-0.5 focus-amber"
              >
                <span>Open PDF in New Tab</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  DEFAULT_GLASS_VARS,
  MODAL_BACKDROP_CLASSES,
  MODAL_CLOSE_BTN_CLASSES,
  MODAL_HEADER_CLASSES,
  MODAL_RECESSED_CLASSES,
  MODAL_SHELL_CLASSES,
  MODAL_SHIMMER_BTN_CLASSES,
  getModalBackdropMotion,
  getModalPanelMotion,
  getStaggerContainerVariants,
  getStaggerItemVariants,
  handleGlassPointerMove,
} from './glassPrimitives';
import { ModalHudOverlay, PreviewFrameEffects, SectionGlassBacklight } from './ModalHudOverlay';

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
  const modalRef = useRef<HTMLDivElement>(null);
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

  const backdropMotion = getModalBackdropMotion(prefersReducedMotion);
  const panelMotion = getModalPanelMotion(prefersReducedMotion);
  const containerVariants = getStaggerContainerVariants(prefersReducedMotion, 0.05);
  const itemVariants = getStaggerItemVariants(prefersReducedMotion);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="pdf-proof-backdrop"
          {...backdropMotion}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={headerTitle}
          className={MODAL_BACKDROP_CLASSES}
        >
          <SectionGlassBacklight />
          <motion.div
            ref={modalRef}
            key="pdf-proof-dialog"
            {...panelMotion}
            style={DEFAULT_GLASS_VARS}
            onMouseMove={(e) => handleGlassPointerMove(e, modalRef, prefersReducedMotion)}
            onClick={(e) => e.stopPropagation()}
            className={`${MODAL_SHELL_CLASSES} z-10 w-full max-w-4xl`}
          >
            <ModalHudOverlay />

            {/* Telemetry Header */}
            <div className={`${MODAL_HEADER_CLASSES} px-4 sm:px-5 py-3`}>
              <h3 className="font-mono text-xs sm:text-sm font-semibold text-[#F4F4F5] truncate">
                {headerTitle}
              </h3>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfUrl}
                  download={downloadName}
                  aria-label="Download Nomination PDF"
                  className={`${MODAL_SHIMMER_BTN_CLASSES} rounded-full border-[#F59E0B]/40 bg-[#F59E0B]/12 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#16171A] hover:border-[#F59E0B]`}
                >
                  <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close nomination PDF modal"
                  title="Close (Esc)"
                  className={MODAL_CLOSE_BTN_CLASSES}
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="relative z-10 p-3 sm:p-5 space-y-3"
            >
              {/* Embedded PDF Preview Frame */}
              <motion.div
                variants={itemVariants}
                className={`${MODAL_RECESSED_CLASSES} relative overflow-hidden rounded-xl p-1`}
              >
                <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                <iframe
                  src={pdfUrl}
                  title={iframeTitle}
                  className="relative z-10 w-full h-[74vh] rounded-lg bg-white border-0"
                />
              </motion.div>

              {/* Browser Fallback Link */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#B9BDC3]"
              >
                <span>Official scanned MKCE Research &amp; Innovation Cell nomination sheet.</span>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${MODAL_SHIMMER_BTN_CLASSES} font-mono font-medium text-[#F59E0B] hover:text-[#FBBF24] hover:border-[#F59E0B]/55 px-2.5 py-1`}
                >
                  <span>Open PDF in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

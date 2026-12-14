import { useState, useCallback, useEffect, useRef, useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};
const getIsMobileClient = () =>
  typeof navigator !== 'undefined' &&
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const getIsMobileServer = () => false;
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Download, ExternalLink, FileText } from 'lucide-react';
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
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const [zoomKey, setZoomKey] = useState<string | null>(null);
  const currentZoomKey = `${isOpen}-${imageSrc ?? ''}-${pdfUrl ?? ''}`;
  const zoomed = zoomKey === currentZoomKey;
  const isMobileDevice = useSyncExternalStore(emptySubscribe, getIsMobileClient, getIsMobileServer);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const hasPdf = Boolean(pdfUrl);
  const downloadHref = pdfUrl || imageSrc;
  const openHref = pdfUrl || imageSrc;
  const backdropMotion = getModalBackdropMotion(prefersReducedMotion);
  const panelMotion = getModalPanelMotion(prefersReducedMotion);
  const containerVariants = getStaggerContainerVariants(prefersReducedMotion, 0.05);
  const itemVariants = getStaggerItemVariants(prefersReducedMotion);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cert-modal-backdrop"
          {...backdropMotion}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={MODAL_BACKDROP_CLASSES}
          onClick={handleBackdrop}
        >
          <SectionGlassBacklight />
          <motion.div
            ref={modalRef}
            key="cert-modal-content"
            {...panelMotion}
            style={DEFAULT_GLASS_VARS}
            onMouseMove={(e) => handleGlassPointerMove(e, modalRef, prefersReducedMotion)}
            className={`${MODAL_SHELL_CLASSES} z-10 max-w-4xl w-[92vw] max-h-[90vh] flex flex-col`}
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHudOverlay />

            {/* Header */}
            <div className={`${MODAL_HEADER_CLASSES} shrink-0 px-4 sm:px-5 py-3`}>
              <h3 className="text-xs sm:text-sm font-medium text-zinc-100 truncate pr-2">
                {title}
              </h3>
              <div className="flex items-center gap-1.5 shrink-0">
                {!hasPdf && imageSrc && (
                  <button
                    type="button"
                    onClick={() => setZoomKey(zoomed ? null : currentZoomKey)}
                    className={`${MODAL_SHIMMER_BTN_CLASSES} px-2 py-1.5`}
                    aria-label={zoomed ? 'Fit to Screen' : 'Zoom in'}
                    title={zoomed ? 'Fit to Screen' : 'Zoom in'}
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>
                )}

                {openHref && (
                  <a
                    href={openHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${MODAL_SHIMMER_BTN_CLASSES} px-2.5 py-1 text-[11px]`}
                    aria-label={hasPdf ? 'Open PDF' : 'Open Image'}
                    title={hasPdf ? 'Open PDF' : 'Open Image'}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{hasPdf ? 'Open PDF' : 'Open'}</span>
                  </a>
                )}

                {verifyUrl && (
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${MODAL_SHIMMER_BTN_CLASSES} px-2.5 py-1 text-[11px] border-[#F59E0B]/30 text-[#FBBF24] hover:border-[#F59E0B]/55`}
                    aria-label="Verify Certificate"
                    title="Verify Certificate"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Verify</span>
                  </a>
                )}

                {downloadHref && (
                  <a
                    href={downloadHref}
                    download
                    className={`${MODAL_SHIMMER_BTN_CLASSES} p-1.5`}
                    aria-label={hasPdf ? 'Download PDF' : 'Download'}
                    title={hasPdf ? 'Download PDF' : 'Download'}
                  >
                    <Download className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className={MODAL_CLOSE_BTN_CLASSES}
                  aria-label="Close"
                  title="Close (Esc)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Certificate Preview Area with Staggered Reveal */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="relative z-10 flex-1 min-h-0 flex flex-col p-3 sm:p-4"
            >
              {hasPdf && pdfUrl ? (
                <motion.div
                  variants={itemVariants}
                  className={`${MODAL_RECESSED_CLASSES} relative flex-1 min-h-0 rounded-xl overflow-hidden p-1`}
                >
                  <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                  {/* Crisp vector PDF iframe for desktop browsers */}
                  {!isMobileDevice && (
                    <div className="hidden md:block w-full">
                      <iframe
                        src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        title={title}
                        className="w-full h-[76vh] border-0 bg-white rounded-lg"
                      />
                    </div>
                  )}

                  {/* Mobile / Touch fallback (where inline PDF iframes are unsupported) */}
                  <div
                    className={`${
                      isMobileDevice ? 'flex' : 'flex md:hidden'
                    } flex-col items-center justify-center gap-4 p-4`}
                  >
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={title}
                        width={1024}
                        height={738}
                        decoding="async"
                        className="w-full h-full max-h-[60vh] object-contain mx-auto rounded"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-center gap-2 py-8 px-4">
                        <div className={`${MODAL_RECESSED_CLASSES} h-12 w-12 rounded-xl flex items-center justify-center text-zinc-300 mb-1`}>
                          <FileText className="h-6 w-6" />
                        </div>
                        <p className="text-sm font-medium text-zinc-100">{title}</p>
                        <p className="text-xs text-zinc-300 max-w-xs">
                          Tap below to view or download the full-clarity official PDF certificate.
                        </p>
                      </div>
                    )}

                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-action-shimmer inline-flex items-center justify-center gap-2 rounded-lg border border-[#F59E0B]/45 bg-[#F59E0B]/15 px-4 py-2.5 text-xs font-semibold text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#16171A] transition-colors cursor-pointer focus-amber"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Full-Clarity PDF</span>
                    </a>
                  </div>
                </motion.div>
              ) : imageSrc ? (
                <motion.div
                  variants={itemVariants}
                  className={`${MODAL_RECESSED_CLASSES} relative flex-1 min-h-0 rounded-xl p-3 sm:p-4 ${
                    zoomed
                      ? 'overflow-auto'
                      : 'overflow-hidden flex items-center justify-center'
                  }`}
                >
                  <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                  <img
                    src={imageSrc}
                    alt={title}
                    decoding="async"
                    onClick={() => setZoomKey(zoomed ? null : currentZoomKey)}
                    className={
                      zoomed
                        ? 'relative z-10 min-w-[140%] sm:min-w-[125%] w-auto max-w-none h-auto mx-auto cursor-zoom-out rounded'
                        : 'relative z-10 max-w-full max-h-[74vh] w-auto h-auto object-contain mx-auto cursor-zoom-in rounded'
                    }
                  />
                </motion.div>
              ) : null}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

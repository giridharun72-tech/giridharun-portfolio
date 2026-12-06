import { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Download, ExternalLink, FileText } from 'lucide-react';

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
  const [zoomed, setZoomed] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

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
    if (typeof navigator !== 'undefined') {
      setIsMobileDevice(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        )
      );
    }
  }, []);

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

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-4 cursor-pointer"
          onClick={handleBackdrop}
        >
          <motion.div
            key="cert-modal-content"
            initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.97, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-4xl w-[92vw] max-h-[90vh] flex flex-col bg-[#111113] rounded-xl border border-white/10 overflow-hidden shadow-2xl cursor-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#111113]">
              <h3 className="text-xs sm:text-sm font-medium text-zinc-200 truncate pr-2">
                {title}
              </h3>
              <div className="flex items-center gap-1.5 shrink-0">
                {!hasPdf && imageSrc && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1 p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 cursor-pointer focus-amber"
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
                    className="inline-flex items-center gap-1.5 px-2 py-1 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 text-[11px] font-medium cursor-pointer focus-amber"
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
                    className="inline-flex items-center gap-1.5 px-2 py-1 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 text-[11px] font-medium cursor-pointer focus-amber"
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
                    className="p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/5 cursor-pointer focus-amber"
                    aria-label={hasPdf ? 'Download PDF' : 'Download'}
                    title={hasPdf ? 'Download PDF' : 'Download'}
                  >
                    <Download className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-zinc-400 hover:text-white transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 rounded-md hover:bg-white/5 cursor-pointer focus-amber"
                  aria-label="Close"
                  title="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Certificate Preview Area */}
            {hasPdf && pdfUrl ? (
              <div className="flex-1 min-h-0 bg-[#09090B]">
                {/* Crisp vector PDF iframe for desktop browsers */}
                {!isMobileDevice && (
                  <div className="hidden md:block w-full">
                    <iframe
                      src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                      title={title}
                      className="w-full h-[80vh] border-0 bg-white rounded-b-lg"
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
                      <div className="h-12 w-12 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-zinc-300 mb-1">
                        <FileText className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-medium text-zinc-200">{title}</p>
                      <p className="text-xs text-zinc-400 max-w-xs">
                        Tap below to view or download the full-clarity official PDF certificate.
                      </p>
                    </div>
                  )}

                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#F59E0B]/45 bg-[#F59E0B]/15 px-4 py-2.5 text-xs font-semibold text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#16171A] transition-colors cursor-pointer focus-amber"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Full-Clarity PDF</span>
                  </a>
                </div>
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
                  decoding="async"
                  onClick={() => setZoomed((z) => !z)}
                  className={
                    zoomed
                      ? 'min-w-[140%] sm:min-w-[125%] w-auto max-w-none h-auto mx-auto cursor-zoom-out rounded'
                      : 'max-w-full max-h-[78vh] w-auto h-auto object-contain mx-auto cursor-zoom-in rounded'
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

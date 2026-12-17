import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import {
  DEFAULT_GLASS_VARS,
  MODAL_BACKDROP_CLASSES,
  MODAL_CLOSE_BTN_CLASSES,
  MODAL_HEADER_CLASSES,
  MODAL_RECESSED_CLASSES,
  MODAL_SHELL_CLASSES,
  MODAL_SHIMMER_BTN_CLASSES,
  getStaggerContainerVariants,
  getStaggerItemVariants,
  handleGlassPointerMove,
} from './glassPrimitives';
import { ModalHudOverlay, PreviewFrameEffects, SectionGlassBacklight } from './ModalHudOverlay';
import { useTheme } from '../../context/useTheme';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PDF_URL = '/assets/giridharun_resume.pdf';
const RESUME_DOWNLOAD_FILENAME = 'Giridharun_S_Resume.pdf';

const emptySubscribe = () => () => {};
const getIsMobileClient = () =>
  typeof navigator !== 'undefined' &&
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const getIsMobileServer = () => false;

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const isMobileDevice = useSyncExternalStore(emptySubscribe, getIsMobileClient, getIsMobileServer);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const containerVariants = getStaggerContainerVariants(prefersReducedMotion, 0.05);
  const itemVariants = getStaggerItemVariants(prefersReducedMotion);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Giridharun S — Resume (PDF)"
          className={`${MODAL_BACKDROP_CLASSES} !backdrop-blur-md ${
            isDark ? '!bg-black/75' : '!bg-zinc-900/40'
          }`}
        >
          <SectionGlassBacklight />
          <motion.div
            ref={modalRef}
            key="resume-modal-panel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 320, damping: 28 }
            }
            style={DEFAULT_GLASS_VARS}
            onMouseMove={(e) => handleGlassPointerMove(e, modalRef, prefersReducedMotion)}
            className={`${MODAL_SHELL_CLASSES} ${
              isDark ? 'text-zinc-100 !border-[#F59E0B]/35' : '!text-[#111827]'
            } z-10 max-w-4xl w-full flex flex-col max-h-[92vh]`}
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHudOverlay />

            {/* Header */}
            <div
              className={`${MODAL_HEADER_CLASSES} shrink-0 px-4 sm:px-5 py-3 ${
                isDark ? '' : '!border-black/10 !bg-black/[0.02]'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <FileText
                  className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#F59E0B]' : 'text-[#DC2626]'}`}
                  aria-hidden="true"
                />
                <h3
                  className={`text-xs sm:text-sm font-semibold truncate ${
                    isDark ? 'text-zinc-100' : 'text-[#111827]'
                  }`}
                >
                  Giridharun S — Resume (PDF)
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_DOWNLOAD_FILENAME}
                  className="modal-action-shimmer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] sm:text-[12px] font-semibold bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] shadow-[0_0_16px_rgba(245,158,11,0.28)] transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${MODAL_SHIMMER_BTN_CLASSES} px-2.5 py-1.5 text-[11px] ${
                    isDark
                      ? ''
                      : '!text-[#111827] hover:!border-black/25 hover:!bg-black/[0.06] hover:!text-black'
                  }`}
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className={`${MODAL_CLOSE_BTN_CLASSES} ${
                    isDark
                      ? ''
                      : '!text-[#374151] hover:!text-[#DC2626] hover:!border-[#DC2626]/50 hover:!bg-[#DC2626]/10'
                  }`}
                  aria-label="Close resume viewer"
                  title="Close (Esc)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* PDF Viewer Area */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="relative z-10 flex-1 min-h-0 flex flex-col p-3 sm:p-4"
            >
              <motion.div
                variants={itemVariants}
                className={`${MODAL_RECESSED_CLASSES} relative flex-1 min-h-0 rounded-xl overflow-hidden p-1`}
              >
                <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                {!isMobileDevice && (
                  <div className="hidden md:block w-full">
                    <object
                      data={`${RESUME_PDF_URL}#view=FitH`}
                      type="application/pdf"
                      aria-label="Giridharun S Resume PDF"
                      className="w-full h-[76vh] bg-white rounded-b-2xl block"
                    >
                      <div className="flex flex-col items-center justify-center gap-4 p-8 text-center min-h-[320px]">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                            isDark
                              ? 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]'
                              : 'border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#B45309]'
                          }`}
                        >
                          <FileText className="h-6 w-6" />
                        </div>
                        <div className="space-y-1 max-w-sm">
                          <p className={`text-sm font-semibold ${isDark ? 'text-zinc-100' : 'text-[#111827]'}`}>
                            Inline PDF preview is unavailable in this browser
                          </p>
                          <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                            Open the resume in a new tab or download the PDF directly.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                          <a
                            href={RESUME_PDF_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-amber ${
                              isDark
                                ? 'border-white/20 bg-white/[0.06] text-zinc-100 hover:border-[#F59E0B]/60 hover:text-[#FBBF24]'
                                : 'border-black/15 bg-black/[0.04] text-[#111827] hover:border-[#F59E0B] hover:text-[#B45309]'
                            }`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open in New Tab</span>
                          </a>
                          <a
                            href={RESUME_PDF_URL}
                            download={RESUME_DOWNLOAD_FILENAME}
                            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] transition-colors cursor-pointer focus-amber"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download PDF</span>
                          </a>
                        </div>
                      </div>
                    </object>
                  </div>
                )}

                {/* Mobile Fallback Card */}
                <div
                  className={`${
                    isMobileDevice ? 'flex' : 'flex md:hidden'
                  } flex-col items-center justify-center gap-4 p-6 text-center`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]'
                        : 'border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#B45309]'
                    }`}
                  >
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 max-w-sm">
                    <p className={`text-sm font-semibold ${isDark ? 'text-zinc-100' : 'text-[#111827]'}`}>
                      Giridharun S — Core ECE &amp; Embedded Resume (1 Page)
                    </p>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                      Open the PDF in your browser viewer or download a copy directly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={RESUME_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-amber ${
                        isDark
                          ? 'border-white/20 bg-white/[0.06] text-zinc-100 hover:border-[#F59E0B]/60 hover:text-[#FBBF24]'
                          : 'border-black/15 bg-black/[0.04] text-[#111827] hover:border-[#F59E0B] hover:text-[#B45309]'
                      }`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open in New Tab</span>
                    </a>
                    <a
                      href={RESUME_PDF_URL}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] transition-colors cursor-pointer focus-amber"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

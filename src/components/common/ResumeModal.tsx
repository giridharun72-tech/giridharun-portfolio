import { useCallback, useEffect, useRef, useState } from 'react';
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

function ResumePdfCanvas({ isDark }: { isDark: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let destroyTask: (() => Promise<void>) | undefined;

    (async () => {
      try {
        const pdfjsLib = await import('pdfjs-dist');
        const workerModule = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
        pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;

        const loadingTask = pdfjsLib.getDocument({ url: RESUME_PDF_URL });
        destroyTask = () => loadingTask.destroy();
        const pdf = await loadingTask.promise;

        if (cancelled || !containerRef.current) return;
        const container = containerRef.current;
        container.replaceChildren();

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const containerWidth = Math.max(container.clientWidth || 760, 320);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const displayScale = containerWidth / baseViewport.width;
          const viewport = page.getViewport({ scale: displayScale * dpr });

          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Canvas 2D context unavailable');
          }

          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = '100%';
          canvas.style.height = 'auto';
          canvas.className = 'block rounded-lg bg-white shadow-md';

          await page.render({ canvasContext: ctx, canvas, viewport }).promise;
          if (cancelled) return;
          container.appendChild(canvas);
        }

        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    })();

    return () => {
      cancelled = true;
      if (destroyTask) {
        void destroyTask().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="relative w-full">
      {status === 'loading' && (
        <div
          aria-label="Loading resume preview"
          className={`flex flex-col gap-3 rounded-lg p-5 sm:p-6 min-h-[380px] border ${
            isDark ? 'border-[#27272A] bg-[#16171A]' : 'border-zinc-200 bg-white'
          }`}
        >
          <div className={`h-5 w-44 rounded animate-pulse ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`} />
          <div className={`h-3 w-72 rounded animate-pulse ${isDark ? 'bg-zinc-800/80' : 'bg-zinc-200/80'}`} />
          <div className={`mt-3 h-28 w-full rounded-lg animate-pulse ${isDark ? 'bg-zinc-800/60' : 'bg-zinc-100'}`} />
          <div className={`h-24 w-full rounded-lg animate-pulse ${isDark ? 'bg-zinc-800/60' : 'bg-zinc-100'}`} />
          <div className={`h-24 w-full rounded-lg animate-pulse ${isDark ? 'bg-zinc-800/60' : 'bg-zinc-100'}`} />
        </div>
      )}

      <div
        ref={containerRef}
        className={`flex flex-col gap-3 ${status === 'ready' ? 'block' : 'hidden'}`}
      />

      {status === 'error' && (
        <div
          className={`flex flex-col items-center justify-center gap-4 rounded-xl border p-6 sm:p-8 text-center min-h-[280px] ${
            isDark
              ? 'border-[#27272A] bg-[#16171A] text-zinc-100'
              : 'border-zinc-200 bg-white text-[#111827]'
          }`}
        >
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
              isDark
                ? 'border-[#F59E0B]/50 bg-[#27272A] text-[#FBBF24]'
                : 'border-[#F59E0B]/50 bg-[#F59E0B]/15 text-[#B45309]'
            }`}
          >
            <FileText className="h-6 w-6" />
          </div>
          <div className="space-y-1.5 max-w-sm">
            <p className={`text-sm font-semibold ${isDark ? 'text-zinc-100' : 'text-[#111827]'}`}>
              Giridharun S — Core ECE &amp; Embedded Resume (1 Page)
            </p>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
              Preview could not be rendered inline in this environment. Open the PDF in a new tab or download it directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-amber ${
                isDark
                  ? 'border-zinc-700 bg-[#27272A] text-zinc-100 hover:border-[#F59E0B]/70 hover:text-[#FBBF24]'
                  : 'border-zinc-300 bg-zinc-100 text-[#111827] hover:border-[#F59E0B] hover:text-[#B45309]'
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
      )}
    </div>
  );
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);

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

            {/* PDF Canvas Viewer Area */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="relative z-10 flex-1 min-h-0 overflow-y-auto p-3 sm:p-4"
            >
              <motion.div
                variants={itemVariants}
                className={`${MODAL_RECESSED_CLASSES} relative rounded-xl overflow-hidden p-2 sm:p-3`}
              >
                <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                <div className="relative z-10">
                  <ResumePdfCanvas isDark={isDark} />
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

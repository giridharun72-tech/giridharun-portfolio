import { useEffect, useState, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ImageOff, X } from 'lucide-react';
import {
  DEFAULT_GLASS_VARS,
  MODAL_BACKDROP_CLASSES,
  MODAL_CLOSE_BTN_CLASSES,
  MODAL_HEADER_CLASSES,
  MODAL_RECESSED_CLASSES,
  MODAL_SHELL_CLASSES,
  getModalBackdropMotion,
  getModalPanelMotion,
  getStaggerContainerVariants,
  getStaggerItemVariants,
  handleGlassPointerMove,
} from './glassPrimitives';
import { ModalHudOverlay, PreviewFrameEffects, SectionGlassBacklight } from './ModalHudOverlay';

interface AwardPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  caption: string;
  alt?: string;
}

export default function AwardPhotoModal({
  isOpen,
  onClose,
  imageSrc,
  caption,
  alt = "WHIZZHACK'26 Award Ceremony Recognition",
}: AwardPhotoModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgError = isOpen && failedSrc === imageSrc;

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
          key="award-photo-backdrop"
          {...backdropMotion}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className={MODAL_BACKDROP_CLASSES}
        >
          <SectionGlassBacklight />
          <motion.div
            ref={modalRef}
            key="award-photo-dialog"
            {...panelMotion}
            style={DEFAULT_GLASS_VARS}
            onMouseMove={(e) => handleGlassPointerMove(e, modalRef, prefersReducedMotion)}
            onClick={(e) => e.stopPropagation()}
            className={`${MODAL_SHELL_CLASSES} z-10 w-full max-w-4xl`}
          >
            <ModalHudOverlay />

            {/* Telemetry Top Bar */}
            <div className={`${MODAL_HEADER_CLASSES} px-4 sm:px-5 py-3`}>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#FBBF24] truncate">
                // RECOGNITION PHOTOGRAPH
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close award photo modal"
                title="Close (Esc)"
                className={MODAL_CLOSE_BTN_CLASSES}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="relative z-10 p-3 sm:p-5 flex flex-col items-center space-y-3.5"
            >
              <motion.div
                variants={itemVariants}
                className={`${MODAL_RECESSED_CLASSES} relative w-full overflow-hidden rounded-xl p-1.5 sm:p-2`}
              >
                <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                {!imgError ? (
                  <img
                    src={imageSrc}
                    alt={alt}
                    decoding="async"
                    onError={() => setFailedSrc(imageSrc)}
                    className="relative z-10 w-full max-h-[76vh] object-contain rounded-lg"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center gap-3 rounded-lg px-6 py-16 text-center w-full">
                    <ImageOff className="h-8 w-8 text-[var(--accent-amber)]" />
                    <p className="text-sm font-medium text-[#F4F4F5]">
                      Award photo not found at <code className="font-mono text-[var(--accent-gold)]">{imageSrc}</code>
                    </p>
                    <p className="text-xs text-[var(--text-muted)] max-w-sm">
                      Place <code className="font-mono">whizzhack-award.jpg</code> inside <code className="font-mono">public/</code> to display the full-clarity photo here.
                    </p>
                  </div>
                )}
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-center font-mono text-[11px] sm:text-xs text-[#B9BDC3] tracking-wide px-2"
              >
                {caption}
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

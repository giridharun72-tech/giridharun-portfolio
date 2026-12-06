import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ImageOff, X } from 'lucide-react';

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
  const [imgError, setImgError] = useState(false);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    setImgError(false);
  }, [isOpen, imageSrc]);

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
          key="award-photo-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 cursor-pointer"
        >
          <motion.div
            key="award-photo-dialog"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl border border-[var(--accent-amber)]/35 bg-[#16171A]/90 p-3 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.75),0_0_32px_rgba(245,158,11,0.16)] cursor-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close award photo modal"
              title="Close (Esc)"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#16171A]/90 text-[#F4F4F5] hover:border-[var(--accent-amber)] hover:text-[var(--accent-gold)] hover:bg-[#16171A] transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center">
              {!imgError ? (
                <img
                  src={imageSrc}
                  alt={alt}
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full max-h-[80vh] object-contain rounded-xl"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-black/40 px-6 py-16 text-center w-full">
                  <ImageOff className="h-8 w-8 text-[var(--accent-amber)]" />
                  <p className="text-sm font-medium text-[#F4F4F5]">
                    Award photo not found at <code className="font-mono text-[var(--accent-gold)]">{imageSrc}</code>
                  </p>
                  <p className="text-xs text-[var(--text-muted)] max-w-sm">
                    Place <code className="font-mono">whizzhack-award.jpg</code> inside <code className="font-mono">public/</code> to display the full-clarity photo here.
                  </p>
                </div>
              )}

              <p className="mt-3.5 text-center font-mono text-[11px] sm:text-xs text-[#B9BDC3] tracking-wide px-2">
                {caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

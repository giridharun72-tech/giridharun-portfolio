import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useTheme } from '../../context/useTheme';
import { DEFAULT_GLASS_VARS, MODAL_EASE, handleGlassPointerMove } from './glassPrimitives';
import { RealGlassLayers } from './ModalHudOverlay';

interface TransmissionStatusModalProps {
  isOpen: boolean;
  mode: 'success' | 'error';
  errorMessage?: string;
  contactEmail?: string;
  onClose: () => void;
}

const AUTO_DISMISS_SUCCESS_MS = 4500;
const AUTO_DISMISS_ERROR_MS = 5000;

export default function TransmissionStatusModal({
  isOpen,
  mode,
  errorMessage,
  contactEmail,
  onClose,
}: TransmissionStatusModalProps) {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  // Escape key dismissal
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // 60fps GPU auto-dismiss countdown bar (pauses cleanly when hovered)
  useEffect(() => {
    if (!isOpen) return;

    pausedRef.current = false;
    const duration = mode === 'success' ? AUTO_DISMISS_SUCCESS_MS : AUTO_DISMISS_ERROR_MS;
    let remaining = duration;
    let lastTick = performance.now();
    let frameId = 0;

    if (progressRef.current) {
      progressRef.current.style.transform = 'scaleX(1)';
    }

    const tick = (now: number) => {
      const delta = now - lastTick;
      lastTick = now;

      if (!pausedRef.current) {
        remaining = Math.max(0, remaining - delta);
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${remaining / duration})`;
        }
        if (remaining <= 0) {
          onClose();
          return;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isOpen, mode, onClose]);

  if (typeof document === 'undefined') return null;

  const isSuccess = mode === 'success';
  const accentStroke = isDark ? '#F59E0B' : '#DC2626';
  const accentText = isDark ? 'text-[#FBBF24]' : 'text-[#DC2626]';
  const ringBg = isDark
    ? 'border-[#F59E0B]/50 bg-[#F59E0B]/15 shadow-[0_0_28px_rgba(245,158,11,0.3)]'
    : 'border-[#DC2626]/45 bg-[#DC2626]/10 shadow-[0_0_24px_rgba(220,38,38,0.22)]';

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="transmission-status-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-live={isSuccess ? 'polite' : 'assertive'}
          aria-label={isSuccess ? 'Signal Logged' : 'Uplink Failed'}
          className={`fixed inset-0 z-[9200] flex items-center justify-center p-4 backdrop-blur-sm cursor-pointer ${
            isDark ? 'bg-black/62' : 'bg-[#111827]/35'
          }`}
        >
          <motion.div
            ref={cardRef}
            key="transmission-status-card"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 360, damping: 28 }
            }
            style={{
              ...DEFAULT_GLASS_VARS,
              backdropFilter: 'blur(24px) saturate(180%)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              background: isDark
                ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(22, 23, 26, 0.55) 100%)'
                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.68) 100%)',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.2)'
                : '1px solid rgba(17, 24, 39, 0.14)',
              boxShadow: isDark
                ? 'inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 1px 0 0 rgba(255, 255, 255, 0.14), 0 24px 64px rgba(0, 0, 0, 0.6), 0 0 36px rgba(245, 158, 11, 0.14)'
                : 'inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 24px 56px rgba(17, 24, 39, 0.16), 0 0 28px rgba(220, 38, 38, 0.1)',
            }}
            onMouseMove={(e) => handleGlassPointerMove(e, cardRef, prefersReducedMotion)}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            onClick={(e) => e.stopPropagation()}
            className="group relative w-full max-w-md overflow-hidden rounded-2xl p-6 sm:p-7 cursor-auto"
          >
            <RealGlassLayers />

            {/* Top edge HUD accent hairline */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent to-transparent ${
                isDark ? 'via-[#F59E0B]' : 'via-[#DC2626]'
              }`}
            />

            {/* Close icon button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notification"
              title="Close (Esc)"
              className={`absolute top-3.5 right-3.5 z-20 p-1.5 rounded-lg border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                isDark
                  ? 'border-white/15 bg-white/[0.06] text-zinc-300 hover:border-[#F59E0B]/60 hover:text-[#FBBF24]'
                  : 'border-[#111827]/12 bg-white/70 text-[#374151] hover:border-[#DC2626] hover:text-[#DC2626]'
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal Body */}
            <div className="relative z-10 flex flex-col items-center text-center pt-1">
              {/* Animated SVG Glyph inside Glowing Ring */}
              <div className="relative mb-5 flex items-center justify-center">
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: [1, 1.5], opacity: [0.55, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: MODAL_EASE }}
                    className={`pointer-events-none absolute h-14 w-14 rounded-full border ${
                      isDark ? 'border-[#F59E0B]/60' : 'border-[#DC2626]/50'
                    }`}
                  />
                )}
                <div
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full border ${ringBg}`}
                >
                  {isSuccess ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={accentStroke}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M5 13l4 4L19 7"
                        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          delay: prefersReducedMotion ? 0 : 0.14,
                          ease: MODAL_EASE,
                        }}
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={accentStroke}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M18 6L6 18"
                        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.3,
                          delay: prefersReducedMotion ? 0 : 0.1,
                          ease: MODAL_EASE,
                        }}
                      />
                      <motion.path
                        d="M6 6l12 12"
                        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.3,
                          delay: prefersReducedMotion ? 0 : 0.22,
                          ease: MODAL_EASE,
                        }}
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Telemetry Tag */}
              <span className={`font-mono text-[11px] font-semibold tracking-widest uppercase mb-2 ${accentText}`}>
                {isSuccess ? '// UPLINK_ACK · DISPATCHED' : '// UPLINK_ERR · FAILED'}
              </span>

              {/* Heading */}
              <h3
                className={`text-xl font-bold tracking-tight mb-2 ${
                  isDark ? 'text-white' : 'text-[#111827]'
                }`}
              >
                {isSuccess ? 'Signal Logged' : 'Delivery Interrupted'}
              </h3>

              {/* Subtext */}
              <p
                className={`text-[13.5px] leading-relaxed max-w-sm mb-5 ${
                  isDark ? 'text-zinc-200' : 'text-[#374151]'
                }`}
              >
                {isSuccess ? (
                  `Routed directly to ${contactEmail || 'giridharun72@gmail.com'} (MKCE ECE). I check messages between lab and study blocks and will reply soon.`
                ) : (
                  <>
                    {errorMessage || 'Unable to send right now. Please try again'}
                    {contactEmail && (
                      <>
                        {' '}or email{' '}
                        <a
                          href={`mailto:${contactEmail}`}
                          className={`underline font-medium ${accentText}`}
                        >
                          {contactEmail}
                        </a>
                        .
                      </>
                    )}
                  </>
                )}
              </p>

              {/* Done / Close Action Button */}
              <button
                type="button"
                onClick={onClose}
                className={`inline-flex min-w-[112px] items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-semibold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                  isDark
                    ? 'bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                    : 'bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-sm'
                }`}
              >
                {isSuccess ? 'Acknowledge' : 'Close'}
              </button>
            </div>

            {/* Auto-dismiss bottom countdown bar */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] ${
                isDark ? 'bg-white/10' : 'bg-[#111827]/10'
              }`}
            >
              <div
                ref={progressRef}
                style={{
                  transformOrigin: 'left',
                  transform: 'scaleX(1)',
                }}
                className={`h-full w-full will-change-transform ${
                  isDark
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#FBBF24]'
                    : 'bg-gradient-to-r from-[#DC2626] to-[#E3101E]'
                }`}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

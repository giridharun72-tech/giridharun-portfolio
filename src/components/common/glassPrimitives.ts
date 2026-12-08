import type { CSSProperties, MouseEvent, RefObject } from 'react';
import type { Variants } from 'framer-motion';

export const MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MODAL_BACKDROP_CLASSES =
  'fixed inset-0 z-[9000] flex items-center justify-center bg-black/68 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto cursor-pointer';

export const MODAL_SHELL_CLASSES =
  'real-glass-modal relative overflow-hidden rounded-2xl text-zinc-100 cursor-auto';

export const MODAL_HEADER_CLASSES =
  'relative z-10 flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 sm:py-4 border-b border-white/12 bg-white/[0.03]';

export const MODAL_RECESSED_CLASSES = 'real-glass-recessed';

export const MODAL_CLOSE_BTN_CLASSES =
  'real-glass-recessed p-1.5 rounded-lg text-zinc-300 hover:text-[#FBBF24] hover:border-[#F59E0B]/60 hover:bg-[#F59E0B]/15 transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber';

export const MODAL_SHIMMER_BTN_CLASSES =
  'modal-action-shimmer real-glass-recessed inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.1] hover:text-white transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber';

export const DEFAULT_GLASS_VARS: CSSProperties = {
  '--glass-mouse-x': '50%',
  '--glass-mouse-y': '30%',
} as CSSProperties;

export function handleGlassPointerMove<T extends HTMLElement>(
  e: MouseEvent<T>,
  ref: RefObject<T | null>,
  prefersReducedMotion: boolean | null
) {
  if (!ref.current || prefersReducedMotion) return;
  const rect = ref.current.getBoundingClientRect();
  ref.current.style.setProperty('--glass-mouse-x', `${e.clientX - rect.left}px`);
  ref.current.style.setProperty('--glass-mouse-y', `${e.clientY - rect.top}px`);
}

export function getModalBackdropMotion(prefersReducedMotion: boolean | null) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: prefersReducedMotion ? 0 : 0.2 },
  };
}

export function getModalPanelMotion(prefersReducedMotion: boolean | null) {
  return {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.26,
      ease: MODAL_EASE,
    },
  };
}

export function getStaggerContainerVariants(
  prefersReducedMotion: boolean | null,
  stagger = 0.05
): Variants {
  return {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    show: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            staggerChildren: stagger,
            delayChildren: 0.03,
          },
    },
    exit: {
      opacity: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.14 },
    },
  };
}

export function getStaggerItemVariants(prefersReducedMotion: boolean | null): Variants {
  return {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.24,
        ease: MODAL_EASE,
      },
    },
  };
}

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: STUDIO_EASE,
    },
  },
};

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function SectionTransition({ children, className = '', id }: SectionTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section id={id} className={`scroll-mt-24 ${className}`}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.42, ease: STUDIO_EASE }}
      className={`scroll-mt-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}

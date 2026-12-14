import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { STUDIO_EASE, VIEWPORT_CONFIG } from './sectionMotion';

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

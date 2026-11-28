import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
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
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

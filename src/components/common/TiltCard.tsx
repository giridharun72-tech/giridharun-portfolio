import { useRef } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { DEFAULT_GLASS_VARS, handleGlassPointerMove } from './glassPrimitives';
import { RealGlassLayers } from './ModalHudOverlay';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function TiltCard({ children, className = '', onClick }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  // Normalized mouse coords (-0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Pixel coordinates for the spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tilt
  const mouseXSpring = useSpring(x, { stiffness: 280, damping: 26 });
  const mouseYSpring = useSpring(y, { stiffness: 280, damping: 26 });

  // Tilt transformation (±7deg) with 1000px perspective
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  // Warm PCB Amber / Terracotta radial spotlight adapted for dark & light mode
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(194, 65, 12, 0.05)'
  }, transparent 75%)`;
  
  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? 'rgba(251, 191, 36, 0.34)' : 'rgba(194, 65, 12, 0.24)'
  }, transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    x.set(currentX / width - 0.5);
    y.set(currentY / height - 0.5);

    mouseX.set(currentX);
    mouseY.set(currentY);
    handleGlassPointerMove(e, cardRef, prefersReducedMotion);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className={`h-full select-none ${
        onClick
          ? 'tactile-press-card transition-transform duration-150 ease-out active:scale-[0.98] active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100'
          : ''
      }`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={
          prefersReducedMotion
            ? DEFAULT_GLASS_VARS
            : {
                ...DEFAULT_GLASS_VARS,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative group rounded-xl transition-all duration-300 select-none ${
          onClick ? 'cursor-pointer' : 'cursor-default'
        } ${
          isDark
            ? 'hover:shadow-[0_14px_36px_rgba(245,158,11,0.12)]'
            : 'hover:shadow-[0_12px_30px_rgba(194,65,12,0.1)]'
        } ${className}`}
      >
        {/* Outer Real Glass optical shell kept separate from preserve-3d plane for crisp 3D child hit-testing */}
        <div className="real-glass-card pointer-events-none absolute inset-0 rounded-xl overflow-hidden transition-[border-color] duration-300 group-hover:border-[#F59E0B]/55">
          <RealGlassLayers />
        </div>
        {/* Spotlight overlay inside card */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: spotlightBg,
          }}
        />

        {/* Spotlight border highlight */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 border border-transparent"
          style={{
            background: borderSpotlight,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '1px',
          }}
        />

        {/* Content container with preserve-3d to enable translateZ on children */}
        <div className="relative z-10 h-full select-none" style={{ transformStyle: 'preserve-3d' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

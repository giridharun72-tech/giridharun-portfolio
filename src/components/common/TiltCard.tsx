import { useRef } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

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
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative group rounded-xl border transition-all duration-300 select-none ${
          onClick ? 'cursor-pointer' : 'cursor-default'
        } ${
          isDark
            ? 'border-white/[0.08] bg-[#111113]/85 hover:border-[#F59E0B]/65 hover:shadow-[0_12px_32px_rgba(245,158,11,0.1)]'
            : 'border-[#16171A]/[0.12] bg-white shadow-[0_4px_25px_rgba(22,23,26,0.04)] hover:border-[#C2410C]/65 hover:shadow-[0_10px_28px_rgba(194,65,12,0.08)]'
        } ${className}`}
      >
        {/* Inner backdrop blur layer kept separate from preserve-3d tilt plane so child pointer hit-testing stays crisp */}
        <div className="pointer-events-none absolute inset-0 rounded-xl backdrop-blur-md" />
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

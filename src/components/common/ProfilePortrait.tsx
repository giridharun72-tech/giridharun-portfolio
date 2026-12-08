import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface ProfilePortraitProps {
  className?: string;
}

export default function ProfilePortrait({ className = '' }: ProfilePortraitProps) {
  const { isDark } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 220, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-6deg', '6deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className={`relative select-none ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative group w-[280px] sm:w-[340px] lg:w-[365px] xl:w-[390px] mx-auto"
      >
        {/* Rounded-2xl Portrait Card with Theme-Aware Subtle Edge Blending */}
        <div
          className={`relative aspect-[4/4.5] w-full rounded-2xl overflow-hidden border transition-all duration-500 ${
            isDark
              ? 'border-[#F59E0B]/70 bg-[#16171A] shadow-[0_0_36px_rgba(245,158,11,0.14)] group-hover:border-[#FBBF24]'
              : 'border-[#DC2626]/35 bg-white shadow-[0_16px_36px_rgba(17,24,39,0.12)] group-hover:border-[#DC2626]/65'
          }`}
        >
          <img
            src="/assets/profile.jpg"
            alt="Giridharun S — Electronics & Communication Engineering"
            width={649}
            height={714}
            loading="eager"
            decoding="sync"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            style={
              isDark
                ? {
                    background:
                      'radial-gradient(circle at 50% 40%, transparent 58%, rgba(22, 23, 26, 0.55) 100%), linear-gradient(to top, rgba(22, 23, 26, 0.42) 0%, transparent 26%)',
                  }
                : {
                    background:
                      'radial-gradient(circle at 50% 42%, transparent 66%, rgba(17, 24, 39, 0.08) 100%)',
                    boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.6)',
                  }
            }
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
          />
        </div>
      </motion.div>
    </div>
  );
}

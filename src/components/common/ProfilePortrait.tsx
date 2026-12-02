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
        {/* Clean Rounded-2xl Portrait Card (Zero Overlays / Zero Glow Halos) */}
        <div
          className={`relative aspect-[4/4.5] w-full rounded-2xl overflow-hidden border-2 transition-all duration-500 ${
            isDark
              ? 'border-[#F59E0B]/90 bg-[#16171A] shadow-xl group-hover:border-[#FBBF24]'
              : 'border-[#C2410C]/90 bg-white shadow-lg group-hover:border-[#9A3412]'
          }`}
        >
          <img
            src="/assets/profile.jpg"
            alt="Giridharun S — Electronics & Communication Engineering"
            width={649}
            height={714}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </motion.div>
    </div>
  );
}

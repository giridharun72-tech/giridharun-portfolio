import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface ProfilePortraitProps {
  className?: string;
}

export default function ProfilePortrait({ className = '' }: ProfilePortraitProps) {
  const { isDark } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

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
    setIsHovered(false);
  };

  return (
    <div style={{ perspective: 1000 }} className={`relative select-none ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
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
        {/* Ambient Racing Red outer aura */}
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl blur-2xl transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(227, 16, 30, 0.28) 0%, rgba(227, 16, 30, 0.08) 55%, transparent 78%)',
            opacity: isHovered ? 0.95 : 0.65,
          }}
        />

        {/* Main Featured Portrait Card */}
        <div
          className={`relative aspect-[4/4.5] w-full rounded-2xl overflow-hidden border-2 transition-all duration-500 ${
            isDark
              ? 'border-[#E3101E]/85 bg-[#16171A] shadow-[0_0_48px_rgba(227,16,30,0.28)] group-hover:border-[#E3101E] group-hover:shadow-[0_0_64px_rgba(227,16,30,0.42)]'
              : 'border-[#E3101E]/85 bg-zinc-900 shadow-[0_14px_45px_rgba(227,16,30,0.2)]'
          }`}
        >
          {/* Portrait Image */}
          <img
            src="/assets/profile.jpg"
            alt="Giridharun S — Electronics & Communication Engineering"
            width={649}
            height={714}
            loading="eager"
            decoding="sync"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle Bottom Carbon Gradient Overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{
              background:
                'linear-gradient(to top, rgba(22, 23, 26, 0.92) 0%, rgba(22, 23, 26, 0.42) 55%, transparent 100%)',
            }}
          />

          {/* Precision Corner Reticle Ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#E3101E]/80 rounded-tl-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#E3101E]/80 rounded-tr-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#E3101E]/80 rounded-bl-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#E3101E]/80 rounded-br-xs"
          />

          {/* Subtle Diagonal Glass Sheen on Hover */}
          <motion.div
            animate={isHovered ? { x: ['-120%', '220%'] } : { x: '-120%' }}
            transition={{ duration: 0.95, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/12 to-transparent"
          />

          {/* Minimal Engineered Hardware Node Footer Pill */}
          <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2 pointer-events-none">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E3101E]/45 bg-[#16171A]/90 px-3 py-1 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E3101E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E3101E]" />
              </span>
              <span className="font-mono text-[10px] tracking-wider text-[#B9BDC3] uppercase">
                ECE · CORE HARDWARE
              </span>
            </div>

            <span className="font-mono text-[10px] tracking-widest text-[#B9BDC3]/80 uppercase">
              MKCE &apos;29
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

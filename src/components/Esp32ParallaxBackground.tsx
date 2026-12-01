import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function Esp32ParallaxBackground() {
  const { isDark } = useTheme();

  // Global normalized mouse position (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for fluid cursor tracking
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  // 3D perspective tilt (±4.5deg)
  const rotateX = useTransform(smoothY, [-1, 1], ['4.5deg', '-4.5deg']);
  const rotateY = useTransform(smoothX, [-1, 1], ['-4.5deg', '4.5deg']);

  // XY Parallax shift for board
  const translateX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const yParallax = useTransform(smoothY, [-1, 1], [-22, 22]);

  // Secondary layer parallax for ambient halo (no blur filter, pure radial gradient)
  const haloTranslateX = useTransform(smoothX, [-1, 1], [-36, 36]);
  const haloTranslateY = useTransform(smoothY, [-1, 1], [-36, 36]);

  // Scroll-linked downward drift and gradual fade
  const { scrollYProgress } = useScroll();
  const scrollDrift = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.5, 0.18]);

  // Combined vertical translation
  const translateY = useTransform(
    [yParallax, scrollDrift],
    ([yp, sd]) => Number(yp) + Number(sd)
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none transition-colors duration-500 ${
        isDark ? 'bg-[#09090B]' : 'bg-[#F4F5F7]'
      }`}
    >
      {/* ─── Layer 1: Subtle Cyber HUD Grid Crosshairs & Lines ─── */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isDark ? 'opacity-[0.035]' : 'opacity-[0.04]'
        }`}
        style={{
          backgroundImage: isDark
            ? `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `
            : `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* ─── Layer 2: Crisp Studio Backlight Halo (Behind ESP32, Zero CSS Blur) ─── */}
      <motion.div
        style={{
          x: haloTranslateX,
          y: haloTranslateY,
          opacity: scrollOpacity,
        }}
        className="absolute right-[5%] lg:right-[12%] top-[12%] lg:top-[16%] w-[460px] lg:w-[680px] h-[460px] lg:h-[680px] rounded-full pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full rounded-full transition-all duration-700"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(200, 210, 230, 0.04) 38%, rgba(245, 158, 11, 0.02) 58%, transparent 75%)'
              : 'radial-gradient(circle, rgba(217, 119, 6, 0.08) 0%, rgba(255, 255, 255, 0.05) 38%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* ─── Layer 3: Crystal-Clear 3D Perspective Studio ESP32 Image Layer ─── */}
      <div className="w-full h-full" style={{ perspective: 1200 }}>
        <motion.div
          style={{
            rotateX,
            rotateY,
            x: translateX,
            y: translateY,
            opacity: scrollOpacity,
            scale: 1.06,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full will-change-transform"
        >
          {/* Studio ESP32 Hardware Image — Sharp & Eager-Loaded */}
          <img
            src="/assets/esp32-bg.png"
            alt="ESP32 DevKit Hardware Studio"
            width={1024}
            height={572}
            loading="eager"
            decoding="sync"
            style={{ imageRendering: 'high-quality' as React.CSSProperties['imageRendering'] }}
            className={`w-full h-full object-cover object-right lg:object-center transition-all duration-500 will-change-transform ${
              isDark
                ? 'contrast-[1.08] brightness-[0.85]'
                : 'brightness-95 contrast-[1.06] drop-shadow-[0_20px_40px_rgba(0,0,0,0.12)]'
            }`}
          />
        </motion.div>
      </div>

      {/* ─── Layer 4: Clean Scrims for Text Readability (No Blur Over Board) ─── */}
      {/* Left-to-right contrast scrim for hero text readability */}
      <div
        className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
          isDark
            ? 'bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/45 via-45% to-transparent'
            : 'bg-gradient-to-r from-[#F4F5F7]/95 via-[#F4F5F7]/65 via-50% to-transparent'
        }`}
      />

      {/* Top/bottom linear gradient scrim keeping center crystal clear */}
      <div
        className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
          isDark
            ? 'bg-gradient-to-b from-[#09090B]/80 via-[#09090B]/35 to-[#09090B]/90'
            : 'bg-gradient-to-b from-[#F4F5F7]/75 via-[#F4F5F7]/25 to-[#F4F5F7]/85'
        }`}
      />

      {/* Clean dark radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at 68% 48%, transparent 28%, rgba(9,9,11,0.35) 60%, rgba(9,9,11,0.88) 95%)'
            : 'radial-gradient(ellipse at 68% 48%, transparent 30%, rgba(244,245,247,0.22) 60%, rgba(244,245,247,0.72) 95%)',
        }}
      />
    </div>
  );
}

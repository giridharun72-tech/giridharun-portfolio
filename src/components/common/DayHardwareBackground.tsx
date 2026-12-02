import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

/**
 * Subtle, low-contrast hardware drafting background rendered exclusively in Day theme.
 * Leaves Night theme completely unchanged (`returns null` when `isDark === true`).
 */
export default function DayHardwareBackground() {
  const { isDark } = useTheme();
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDark) return;
    const target = parallaxRef.current;
    if (!target) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let rafId = 0;
    let currentOffset = 0;
    let desiredOffset = 0;
    let active = false;

    const applyStatic = () => {
      target.style.transform = 'translate3d(0, 0, 0)';
    };

    const tick = () => {
      currentOffset += (desiredOffset - currentOffset) * 0.12;
      target.style.transform = `translate3d(0, ${currentOffset.toFixed(2)}px, 0)`;

      if (Math.abs(desiredOffset - currentOffset) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const onScroll = () => {
      if (reducedMotion) return;
      desiredOffset = -Math.min(72, window.scrollY * 0.045);
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      cancelAnimationFrame(rafId);
      active = false;
      if (reducedMotion) {
        applyStatic();
      } else {
        onScroll();
      }
    };

    if (reducedMotion) {
      applyStatic();
    } else {
      onScroll();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [isDark]);

  // Strict Day theme isolation — Night theme renders nothing
  if (isDark) return null;

  return (
    <div
      aria-hidden="true"
      className="day-hardware-bg pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Scroll-driven vertical parallax wrapper (translate3d only) */}
      <div
        ref={parallaxRef}
        className="absolute -top-20 -bottom-20 inset-x-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        {/* 1. Subtle technical drafting micro-grid (24px minor / 120px major) in #16171A (4%) */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'linear-gradient(to right, rgba(22, 23, 26, 0.04) 1px, transparent 1px)',
              'linear-gradient(to bottom, rgba(22, 23, 26, 0.04) 1px, transparent 1px)',
              'linear-gradient(to right, rgba(22, 23, 26, 0.04) 1px, transparent 1px)',
              'linear-gradient(to bottom, rgba(22, 23, 26, 0.04) 1px, transparent 1px)',
            ].join(', '),
            backgroundSize: '24px 24px, 24px 24px, 120px 120px, 120px 120px',
          }}
        />

        {/* 2. Sparse 45-degree schematic trace lines & small node dots (#16171A @ 4% / #C2410C @ 6%) */}
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="day-schematic-traces"
              width="360"
              height="360"
              patternUnits="userSpaceOnUse"
            >
              {/* Carbon Black (#16171A @ 4%) 45-degree schematic traces */}
              <path
                d="M 24 72 H 108 L 144 108 H 240"
                fill="none"
                stroke="#16171A"
                strokeOpacity="0.04"
                strokeWidth="1"
              />
              <path
                d="M 192 264 H 264 L 300 228 H 348"
                fill="none"
                stroke="#16171A"
                strokeOpacity="0.04"
                strokeWidth="1"
              />
              {/* Deep Terracotta Copper (#C2410C @ 6%) routed trace */}
              <path
                d="M 48 216 L 84 180 H 168 L 192 204"
                fill="none"
                stroke="#C2410C"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
              {/* Precision schematic via/node dots */}
              <circle cx="24" cy="72" r="2" fill="#16171A" fillOpacity="0.04" />
              <circle cx="240" cy="108" r="2.5" fill="none" stroke="#16171A" strokeOpacity="0.04" strokeWidth="1" />
              <circle cx="48" cy="216" r="2" fill="#C2410C" fillOpacity="0.06" />
              <circle cx="192" cy="204" r="2.2" fill="none" stroke="#C2410C" fillOpacity="0.06" strokeWidth="1" />
              <circle cx="192" cy="264" r="2" fill="#16171A" fillOpacity="0.04" />
              <circle cx="348" cy="228" r="2" fill="#16171A" fillOpacity="0.04" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#day-schematic-traces)" />
        </svg>

        {/* 3a. Slow calm analog waveform horizontal drift (#16171A @ 4% opacity) */}
        <svg
          className="day-wave-drift-slow absolute inset-y-0 left-0 h-full w-[calc(100%+320px)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="day-analog-wave" width="320" height="460" patternUnits="userSpaceOnUse">
              <path
                d="M 0 140 C 80 116, 80 116, 160 140 C 240 164, 240 164, 320 140"
                fill="none"
                stroke="#16171A"
                strokeOpacity="0.04"
                strokeWidth="1.1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#day-analog-wave)" />
        </svg>

        {/* 3b. Slow calm stepped digital signal horizontal drift (Deep Terracotta #C2410C @ 6% opacity) */}
        <svg
          className="day-wave-drift-reverse absolute inset-y-0 left-0 h-full w-[calc(100%+320px)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="day-logic-wave" width="320" height="460" patternUnits="userSpaceOnUse">
              <path
                d="M 0 340 H 72 V 326 H 136 V 340 H 218 V 326 H 264 V 340 H 320"
                fill="none"
                stroke="#C2410C"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#day-logic-wave)" />
        </svg>
      </div>
    </div>
  );
}

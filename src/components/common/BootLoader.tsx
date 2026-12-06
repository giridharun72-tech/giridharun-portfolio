import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const BOOT_DURATION_MS = 520;
const FLASH_HOLD_MS = 80;
const EXIT_DURATION_S = 0.2;
const REDUCED_HOLD_MS = 250;

// 8 outward-radiating horizontal / 45-degree-stepped PCB traces ending in ENIG via pads
const PCB_TRACES = [
  { d: 'M 105 74 L 68 74 L 40 46 L 18 46', vx: 18, vy: 46, delay: 0.0 },
  { d: 'M 105 92 L 58 92 L 34 68 L 16 68', vx: 16, vy: 68, delay: 0.04 },
  { d: 'M 105 110 L 58 110 L 34 134 L 16 134', vx: 16, vy: 134, delay: 0.07 },
  { d: 'M 105 126 L 68 126 L 40 154 L 18 154', vx: 18, vy: 154, delay: 0.025 },
  { d: 'M 175 74 L 212 74 L 240 46 L 262 46', vx: 262, vy: 46, delay: 0.03 },
  { d: 'M 175 92 L 222 92 L 246 68 L 264 68', vx: 264, vy: 68, delay: 0.06 },
  { d: 'M 175 110 L 222 110 L 246 134 L 264 134', vx: 264, vy: 134, delay: 0.02 },
  { d: 'M 175 126 L 212 126 L 240 154 L 262 154', vx: 262, vy: 154, delay: 0.08 },
];

// Copper pins arranged symmetrically around the central flat 2D QFP IC package
const IC_PINS = [
  // Left & right pins
  { x: 96, y: 72, w: 9, h: 4, order: 0 },
  { x: 96, y: 90, w: 9, h: 4, order: 2 },
  { x: 96, y: 108, w: 9, h: 4, order: 4 },
  { x: 96, y: 124, w: 9, h: 4, order: 6 },
  { x: 175, y: 72, w: 9, h: 4, order: 1 },
  { x: 175, y: 90, w: 9, h: 4, order: 3 },
  { x: 175, y: 108, w: 9, h: 4, order: 5 },
  { x: 175, y: 124, w: 9, h: 4, order: 7 },
  // Top & bottom pins
  { x: 122, y: 55, w: 4, h: 9, order: 2 },
  { x: 138, y: 55, w: 4, h: 9, order: 4 },
  { x: 154, y: 55, w: 4, h: 9, order: 6 },
  { x: 122, y: 136, w: 4, h: 9, order: 3 },
  { x: 138, y: 136, w: 4, h: 9, order: 5 },
  { x: 154, y: 136, w: 4, h: 9, order: 7 },
];

export default function BootLoader() {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState<boolean>(() => typeof window !== 'undefined');
  const [progress, setProgress] = useState(0);
  const [coreFlash, setCoreFlash] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!mounted) return;

    let rafId = 0;
    let holdTimer = 0;
    let exitFailsafe = 0;
    let finished = false;
    const startTime = performance.now();

    const triggerExit = () => {
      if (finished) return;
      finished = true;
      setExiting(true);
      exitFailsafe = window.setTimeout(() => setMounted(false), EXIT_DURATION_S * 1000 + 60);
    };

    if (prefersReducedMotion) {
      // Static brief splash (~250 ms) without animated trace pulses or flashing
      holdTimer = window.setTimeout(() => {
        setMounted(false);
      }, REDUCED_HOLD_MS);

      return () => {
        window.clearTimeout(holdTimer);
      };
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / BOOT_DURATION_MS);
      const eased = 1 - Math.pow(1 - rawT, 2.1);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCoreFlash(true);
        holdTimer = window.setTimeout(triggerExit, FLASH_HOLD_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    // Hard failsafe (~850ms ceiling including fade-out)
    const hardStop = window.setTimeout(
      () => setMounted(false),
      BOOT_DURATION_MS + FLASH_HOLD_MS + EXIT_DURATION_S * 1000 + 50
    );

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitFailsafe);
      window.clearTimeout(hardStop);
    };
  }, [mounted, prefersReducedMotion]);

  if (!mounted) return null;

  const displayProgress = prefersReducedMotion ? 100 : progress;
  const displayFlash = prefersReducedMotion ? true : coreFlash;

  const primaryStroke = isDark ? '#F59E0B' : '#C2410C';
  const peakStroke = isDark ? '#FBBF24' : '#9A3412';
  const viaStroke = isDark ? '#D97706' : '#C2410C';
  const baseTraceStroke = isDark ? 'rgba(185, 189, 195, 0.22)' : 'rgba(22, 23, 26, 0.16)';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={exiting ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: EXIT_DURATION_S, ease: 'easeOut' }}
      onAnimationComplete={() => {
        if (exiting) setMounted(false);
      }}
      className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center px-4 sm:px-6 select-none ${
        isDark ? 'bg-[#16171A]' : 'bg-[#F4F4F5]'
      }`}
      aria-label="System hardware boot sequence"
    >
      {/* Subtle Ambient Copper / Terracotta Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 60% 50% at 50% 48%, rgba(245, 158, 11, 0.07) 0%, transparent 72%)'
            : 'radial-gradient(ellipse 60% 50% at 50% 48%, rgba(194, 65, 12, 0.06) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Flat 2D GS Microchip + Side PCB Traces */}
        <svg
          viewBox="0 0 280 200"
          className="w-60 sm:w-72 h-auto mb-4 sm:mb-5 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="copper-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base Faint Traces & Outer ENIG Via Pads */}
          {PCB_TRACES.map((trace, idx) => (
            <g key={`base-${idx}`}>
              <path
                d={trace.d}
                fill="none"
                stroke={baseTraceStroke}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx={trace.vx}
                cy={trace.vy}
                r="3.2"
                fill={isDark ? '#16171A' : '#F4F4F5'}
                stroke={viaStroke}
                strokeWidth="1.4"
              />
            </g>
          ))}

          {/* Animated Energized Amber / Gold Signal Pulses Along Side Traces */}
          {!prefersReducedMotion &&
            PCB_TRACES.map((trace, idx) => (
              <motion.path
                key={`pulse-${idx}`}
                d={trace.d}
                fill="none"
                stroke={idx % 2 === 0 ? primaryStroke : peakStroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={isDark ? 'url(#copper-glow)' : undefined}
                initial={{ pathLength: 0.2, pathOffset: 0.8 }}
                animate={{ pathLength: [0.2, 0.32, 0], pathOffset: [0.8, 0.2, 0] }}
                transition={{
                  duration: 0.45,
                  delay: trace.delay,
                  ease: 'easeInOut',
                }}
              />
            ))}

          {/* Sequential Illuminated Copper Pins */}
          {IC_PINS.map((pin, idx) => {
            const threshold = (pin.order + 1) * 10;
            const lit = displayProgress >= threshold;
            return (
              <rect
                key={`pin-${idx}`}
                x={pin.x}
                y={pin.y}
                width={pin.w}
                height={pin.h}
                rx="1"
                fill={
                  displayFlash
                    ? peakStroke
                    : lit
                    ? primaryStroke
                    : isDark
                    ? 'rgba(185, 189, 195, 0.26)'
                    : 'rgba(22, 23, 26, 0.18)'
                }
                style={{ transition: prefersReducedMotion ? undefined : 'fill 90ms ease-out' }}
              />
            );
          })}

          {/* Central Flat 2D QFP Microchip Package */}
          <rect
            x="105"
            y="64"
            width="70"
            height="72"
            rx="8"
            fill={isDark ? '#1D1F24' : '#FFFFFF'}
            stroke={displayFlash ? peakStroke : primaryStroke}
            strokeWidth={displayFlash ? '2' : '1.5'}
            filter={isDark && displayFlash ? 'url(#copper-glow)' : undefined}
            style={{ transition: prefersReducedMotion ? undefined : 'stroke 100ms ease-out' }}
          />

          {/* Inner Die Pad */}
          <rect
            x="117"
            y="76"
            width="46"
            height="48"
            rx="4"
            fill={
              displayFlash
                ? isDark
                  ? 'rgba(251, 191, 36, 0.22)'
                  : 'rgba(194, 65, 12, 0.14)'
                : isDark
                ? 'rgba(245, 158, 11, 0.06)'
                : 'rgba(194, 65, 12, 0.05)'
            }
            stroke={
              displayFlash
                ? peakStroke
                : isDark
                ? 'rgba(185, 189, 195, 0.22)'
                : 'rgba(22, 23, 26, 0.16)'
            }
            strokeWidth="1"
            style={{ transition: prefersReducedMotion ? undefined : 'all 100ms ease-out' }}
          />

          {/* Pin-1 Index Dot */}
          <circle cx="113" cy="72" r="2" fill={displayFlash ? peakStroke : primaryStroke} />

          {/* Etched Core Silkscreen Label */}
          <text
            x="140"
            y="104"
            textAnchor="middle"
            fill={displayFlash ? peakStroke : isDark ? '#F4F4F5' : '#16171A'}
            fontSize="12"
            fontWeight="700"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            letterSpacing="1.5"
          >
            GS
          </text>
        </svg>

        {/* Large Commanding Identity Typography */}
        <p
          className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-3 sm:mb-4 ${
            isDark ? 'text-[#F4F4F5]' : 'text-[#16171A]'
          }`}
        >
          Giridharun{' '}
          <span className={isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'}>S</span>
        </p>

        <p
          className={`font-mono text-sm sm:text-base md:text-lg tracking-[0.14em] sm:tracking-[0.2em] font-semibold uppercase mb-4 sm:mb-5 max-w-full ${
            isDark ? 'text-[#B9BDC3]' : 'text-[#3F3F46]'
          }`}
        >
          EMBEDDED SYSTEMS · LORA IOT · ANALOG HARDWARE
        </p>

        <span
          className={`inline-flex items-center justify-center rounded-full border px-4 py-2 text-xs sm:text-sm md:text-base font-medium leading-snug max-w-full mb-6 sm:mb-7 ${
            isDark
              ? 'border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#FBBF24]'
              : 'border-[#C2410C]/35 bg-[#C2410C]/8 text-[#C2410C]'
          }`}
        >
          B.E. Electronics &amp; Communication Engineering (MKCE, Karur)
        </span>

        {/* SYS_ONLINE Status & Monospace Progress Bar */}
        <div className="w-56 sm:w-64 space-y-2">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-widest">
            <span
              className={`font-semibold transition-colors duration-100 ${
                displayFlash
                  ? isDark
                    ? 'text-[#FBBF24]'
                    : 'text-[#9A3412]'
                  : isDark
                  ? 'text-[#F59E0B]'
                  : 'text-[#C2410C]'
              }`}
            >
              SYS_ONLINE
            </span>
            <span className={`tabular-nums ${isDark ? 'text-[#F4F4F5]' : 'text-[#16171A]'}`}>
              {String(displayProgress).padStart(2, '0')}%
            </span>
          </div>

          <div
            className={`h-[2px] w-full rounded-full overflow-hidden ${
              isDark ? 'bg-[#B9BDC3]/15' : 'bg-[#16171A]/12'
            }`}
          >
            <div
              className={`h-full w-full origin-left rounded-full ${
                isDark
                  ? 'bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] shadow-[0_0_10px_rgba(245,158,11,0.85)]'
                  : 'bg-gradient-to-r from-[#C2410C] to-[#9A3412]'
              }`}
              style={{
                transform: `scaleX(${displayProgress / 100})`,
                willChange: 'transform',
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

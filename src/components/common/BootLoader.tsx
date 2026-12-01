import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SESSION_KEY = 'hasBooted';
const BOOT_DURATION_MS = 1180;
const FLASH_HOLD_MS = 220;
const EXIT_DURATION_S = 0.35;

type BootStage = 'INIT_CLK' | 'CHECK_IO' | 'SYS_ONLINE';

// 8 outward-radiating 45-degree PCB traces ending in ENIG via pads
const PCB_TRACES = [
  { d: 'M 105 74 L 68 74 L 40 46 L 18 46', vx: 18, vy: 46, delay: 0.0 },
  { d: 'M 105 92 L 58 92 L 34 68 L 16 68', vx: 16, vy: 68, delay: 0.08 },
  { d: 'M 105 110 L 58 110 L 34 134 L 16 134', vx: 16, vy: 134, delay: 0.14 },
  { d: 'M 105 126 L 68 126 L 40 154 L 18 154', vx: 18, vy: 154, delay: 0.05 },
  { d: 'M 175 74 L 212 74 L 240 46 L 262 46', vx: 262, vy: 46, delay: 0.06 },
  { d: 'M 175 92 L 222 92 L 246 68 L 264 68', vx: 264, vy: 68, delay: 0.12 },
  { d: 'M 175 110 L 222 110 L 246 134 L 264 134', vx: 264, vy: 134, delay: 0.04 },
  { d: 'M 175 126 L 212 126 L 240 154 L 262 154', vx: 262, vy: 154, delay: 0.16 },
];

// Copper pins arranged symmetrically around the central QFP IC package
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

function shouldSkipBoot(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function BootLoader() {
  const [mounted, setMounted] = useState<boolean>(() => !shouldSkipBoot());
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
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted environments
      }
      setExiting(true);
      exitFailsafe = window.setTimeout(() => setMounted(false), EXIT_DURATION_S * 1000 + 120);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / BOOT_DURATION_MS);
      // Smooth ease-out curve for realistic capacitor/clock lock ramp
      const eased = 1 - Math.pow(1 - rawT, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCoreFlash(true);
        const startExitSequence = () => {
          holdTimer = window.setTimeout(triggerExit, FLASH_HOLD_MS);
        };

        if (document.readyState === 'complete') {
          startExitSequence();
        } else {
          // Wait for load event with a tight 300ms failsafe so boot never stalls
          const onLoad = () => startExitSequence();
          window.addEventListener('load', onLoad, { once: true });
          holdTimer = window.setTimeout(() => {
            window.removeEventListener('load', onLoad);
            triggerExit();
          }, 300);
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    // Hard failsafe guarantee (~1.85s max total)
    const hardStop = window.setTimeout(triggerExit, BOOT_DURATION_MS + FLASH_HOLD_MS + 450);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitFailsafe);
      window.clearTimeout(hardStop);
    };
  }, [mounted]);

  if (!mounted) return null;

  const stage: BootStage =
    progress < 38 ? 'INIT_CLK' : progress < 82 ? 'CHECK_IO' : 'SYS_ONLINE';

  return (
    <motion.div
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={exiting ? { opacity: 0, y: -24, scale: 1.02 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: EXIT_DURATION_S, ease: 'easeOut' }}
      onAnimationComplete={() => {
        if (exiting) setMounted(false);
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#16171A] select-none ${
        exiting ? 'pointer-events-none' : ''
      }`}
      aria-label="System boot sequence"
    >
      {/* Subtle Background PCB Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(185,189,195,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(185,189,195,0.45) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Warm Deep Copper Core Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl transition-opacity duration-300"
        style={{
          background: coreFlash
            ? 'radial-gradient(circle, rgba(251, 191, 36, 0.28) 0%, rgba(245, 158, 11, 0.1) 50%, transparent 75%)'
            : 'radial-gradient(circle, rgba(217, 119, 6, 0.18) 0%, rgba(245, 158, 11, 0.05) 50%, transparent 75%)',
        }}
      />

      {/* Centerpiece Microchip / IC + 45-deg PCB Traces */}
      <div className="relative z-10 flex flex-col items-center">
        <svg
          viewBox="0 0 280 200"
          className="w-64 sm:w-72 h-auto mb-5 overflow-visible"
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
                stroke="rgba(185, 189, 195, 0.2)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx={trace.vx}
                cy={trace.vy}
                r="3.2"
                fill="#16171A"
                stroke="#D97706"
                strokeWidth="1.4"
              />
            </g>
          ))}

          {/* Animated Energized Amber / ENIG Gold Signal Pulses Along Traces */}
          {PCB_TRACES.map((trace, idx) => (
            <motion.path
              key={`pulse-${idx}`}
              d={trace.d}
              fill="none"
              stroke={idx % 2 === 0 ? '#F59E0B' : '#FBBF24'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#copper-glow)"
              initial={{ pathLength: 0.2, pathOffset: 0.8 }}
              animate={{ pathLength: [0.2, 0.32, 0], pathOffset: [0.8, 0.2, 0] }}
              transition={{
                duration: 0.95,
                delay: trace.delay,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Sequential Illuminated Copper Pins */}
          {IC_PINS.map((pin, idx) => {
            const threshold = (pin.order + 1) * 10;
            const lit = progress >= threshold;
            return (
              <rect
                key={`pin-${idx}`}
                x={pin.x}
                y={pin.y}
                width={pin.w}
                height={pin.h}
                rx="1"
                fill={coreFlash ? '#FBBF24' : lit ? '#F59E0B' : 'rgba(185, 189, 195, 0.26)'}
                style={{ transition: 'fill 140ms ease-out' }}
              />
            );
          })}

          {/* Central QFP Microchip Package */}
          <rect
            x="105"
            y="64"
            width="70"
            height="72"
            rx="8"
            fill="#1D1F24"
            stroke={coreFlash ? '#FBBF24' : '#F59E0B'}
            strokeWidth={coreFlash ? '2' : '1.5'}
            filter={coreFlash ? 'url(#copper-glow)' : undefined}
            style={{ transition: 'stroke 160ms ease-out' }}
          />

          {/* Inner Die Pad */}
          <rect
            x="117"
            y="76"
            width="46"
            height="48"
            rx="4"
            fill={coreFlash ? 'rgba(251, 191, 36, 0.22)' : 'rgba(245, 158, 11, 0.06)'}
            stroke={coreFlash ? '#FBBF24' : 'rgba(185, 189, 195, 0.22)'}
            strokeWidth="1"
            style={{ transition: 'all 180ms ease-out' }}
          />

          {/* Pin-1 Index Dot */}
          <circle
            cx="113"
            cy="72"
            r="2"
            fill={coreFlash ? '#FBBF24' : '#F59E0B'}
          />

          {/* Etched Core Silkscreen Label */}
          <text
            x="140"
            y="104"
            textAnchor="middle"
            fill={coreFlash ? '#FBBF24' : '#F4F4F5'}
            fontSize="12"
            fontWeight="700"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            letterSpacing="1.5"
          >
            GS
          </text>
        </svg>

        {/* Boot Stage Status & Monospace Progress Bar */}
        <div className="w-56 sm:w-64 space-y-2">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-widest">
            <span
              className={`transition-colors duration-150 ${
                stage === 'SYS_ONLINE' ? 'text-[#FBBF24] font-semibold' : 'text-[#B9BDC3]'
              }`}
            >
              {stage}
            </span>
            <span className="text-[#F4F4F5] tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>

          <div className="h-[2px] w-full rounded-full bg-[#B9BDC3]/15 overflow-hidden">
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] shadow-[0_0_10px_rgba(245,158,11,0.85)]"
              style={{
                transform: `scaleX(${progress / 100})`,
                willChange: 'transform',
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

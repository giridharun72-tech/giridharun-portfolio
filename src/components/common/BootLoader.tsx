import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const BOOT_DURATION_MS = 620;
const EXIT_DURATION_S = 0.26;
const REDUCED_HOLD_MS = 250;

// Radiating isometric PCB traces from the central ESP32 module to ENIG via pads
const ISO_TRACES = [
  { d: 'M 148 84 L 114 67 L 94 77', vx: 94, vy: 77, delay: 0.0 },
  { d: 'M 136 96 L 98 96 L 80 105', vx: 80, vy: 105, delay: 0.04 },
  { d: 'M 152 110 L 122 125 L 106 117', vx: 106, vy: 117, delay: 0.07 },
  { d: 'M 212 84 L 246 67 L 266 77', vx: 266, vy: 77, delay: 0.03 },
  { d: 'M 224 96 L 262 96 L 280 105', vx: 280, vy: 105, delay: 0.06 },
  { d: 'M 208 110 L 238 125 L 254 117', vx: 254, vy: 117, delay: 0.09 },
];

// Isometric dual-row GPIO pads along lower-left and lower-right edges of the ESP32 module
const ISO_PINS_LEFT = [0, 1, 2, 3, 4].map((i) => ({
  x: 132 + i * 9,
  y: 103 + i * 4.5,
  order: i,
}));
const ISO_PINS_RIGHT = [0, 1, 2, 3, 4].map((i) => ({
  x: 224 - i * 9,
  y: 103 + i * 4.5,
  order: i,
}));

// Analog closed-loop PWM duty-modulated waveform path
const PWM_WAVEFORM_D =
  'M 6 16 L 16 16 L 16 4 L 28 4 L 28 16 L 44 16 L 44 4 L 62 4 L 62 16 L 76 16 L 76 4 L 102 4 L 102 16 L 114 16 L 114 4 L 148 4 L 148 16 L 164 16 L 164 4 L 184 4 L 184 16 L 196 16';

export default function BootLoader() {
  const { isDark } = useTheme();
  const [mounted, setMounted] = useState<boolean>(() => typeof window !== 'undefined');
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!mounted) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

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

    if (mq.matches) {
      // Static non-flashing frame (~250ms) then immediate clean fade-out
      holdTimer = window.setTimeout(triggerExit, REDUCED_HOLD_MS);
      return () => {
        mq.removeEventListener('change', onChange);
        window.clearTimeout(holdTimer);
        window.clearTimeout(exitFailsafe);
      };
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / BOOT_DURATION_MS);
      const eased = 1 - Math.pow(1 - rawT, 2.1);
      setProgress(Math.min(100, Math.round(eased * 100)));

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    rafId = requestAnimationFrame(tick);

    const hardStop = window.setTimeout(
      () => setMounted(false),
      BOOT_DURATION_MS + EXIT_DURATION_S * 1000 + 80
    );

    return () => {
      mq.removeEventListener('change', onChange);
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitFailsafe);
      window.clearTimeout(hardStop);
    };
  }, [mounted]);

  if (!mounted) return null;

  const displayProgress = reducedMotion ? 100 : progress;
  const accent = isDark ? '#F59E0B' : '#C2410C';
  const accentBright = isDark ? '#FBBF24' : '#9A3412';
  const baseBg = isDark ? '#16171A' : '#F4F4F5';
  const pcbTop = isDark ? '#1D2025' : '#FFFFFF';
  const pcbEdgeLeft = isDark ? '#272A30' : '#E4E4E7';
  const pcbEdgeRight = isDark ? '#131518' : '#D4D4D8';
  const faintStroke = isDark ? 'rgba(185, 189, 195, 0.22)' : 'rgba(22, 23, 26, 0.16)';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] select-none overflow-hidden"
      aria-label="System hardware boot sequence"
    >
      {/* Dual-Curtain Aperture Reveal */}
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={
          exiting
            ? reducedMotion
              ? { opacity: 0 }
              : { y: '-100%', opacity: 0.96 }
            : { y: 0, opacity: 1 }
        }
        transition={{
          duration: reducedMotion ? 0.16 : EXIT_DURATION_S,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-x-0 top-0 h-1/2"
        style={{ backgroundColor: baseBg }}
      />
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={
          exiting
            ? reducedMotion
              ? { opacity: 0 }
              : { y: '100%', opacity: 0.96 }
            : { y: 0, opacity: 1 }
        }
        transition={{
          duration: reducedMotion ? 0.16 : EXIT_DURATION_S,
          ease: [0.22, 1, 0.36, 1],
        }}
        onAnimationComplete={() => {
          if (exiting) setMounted(false);
        }}
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ backgroundColor: baseBg }}
      />

      {/* Ambient PCB Copper / Terracotta Aperture Glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={exiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: EXIT_DURATION_S * 0.85, ease: 'easeOut' }}
        className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 58% 48% at 50% 48%, rgba(245, 158, 11, 0.08) 0%, transparent 72%)'
              : 'radial-gradient(ellipse 58% 48% at 50% 48%, rgba(194, 65, 12, 0.07) 0%, transparent 72%)',
          }}
        />

        {/* Custom Isometric Dual-Layer PCB + ESP32 Centerpiece */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={
            exiting
              ? reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: EXIT_DURATION_S * 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full"
        >
          <svg
            viewBox="0 0 360 190"
            className="w-64 sm:w-80 h-auto mb-3 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter id="esp-copper-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dual-Layer Isometric PCB Substrate (3D Edge Extrusion + Top Deck) */}
            <polygon
              points="56,96 180,158 180,165 56,103"
              fill={pcbEdgeLeft}
              stroke={accent}
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <polygon
              points="180,158 304,96 304,103 180,165"
              fill={pcbEdgeRight}
              stroke={accent}
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <polygon
              points="180,34 304,96 180,158 56,96"
              fill={pcbTop}
              stroke={accent}
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />

            {/* Inner Silkscreen Perimeter */}
            <polygon
              points="180,42 290,96 180,150 70,96"
              fill="none"
              stroke={faintStroke}
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />

            {/* Corner Mounting Vias */}
            {[
              [180, 46],
              [284, 96],
              [180, 146],
              [76, 96],
            ].map(([cx, cy], idx) => (
              <circle
                key={`mount-${idx}`}
                cx={cx}
                cy={cy}
                r="2.8"
                fill={baseBg}
                stroke={accent}
                strokeWidth="1.2"
              />
            ))}

            {/* Base Isometric Traces & Copper ENIG Via Pads */}
            {ISO_TRACES.map((trace, idx) => (
              <g key={`iso-base-${idx}`}>
                <path
                  d={trace.d}
                  fill="none"
                  stroke={faintStroke}
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={trace.vx}
                  cy={trace.vy}
                  r="2.8"
                  fill={baseBg}
                  stroke={accent}
                  strokeWidth="1.2"
                />
              </g>
            ))}

            {/* Animated Signal Pulses Along Isometric PCB Traces */}
            {!reducedMotion &&
              ISO_TRACES.map((trace, idx) => (
                <motion.path
                  key={`iso-pulse-${idx}`}
                  d={trace.d}
                  fill="none"
                  stroke={idx % 2 === 0 ? accent : accentBright}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={isDark ? 'url(#esp-copper-glow)' : undefined}
                  initial={{ pathLength: 0.22, pathOffset: 0.78 }}
                  animate={{ pathLength: [0.22, 0.35, 0], pathOffset: [0.78, 0.2, 0] }}
                  transition={{
                    duration: 0.52,
                    delay: trace.delay,
                    ease: 'easeInOut',
                  }}
                />
              ))}

            {/* Central Isometric ESP32 Module (RF Shield Can + Substrate) */}
            <polygon
              points="130,93 180,118 180,123 130,98"
              fill={pcbEdgeLeft}
              stroke={accent}
              strokeWidth="1"
            />
            <polygon
              points="180,118 230,93 230,98 180,123"
              fill={pcbEdgeRight}
              stroke={accent}
              strokeWidth="1"
            />
            <polygon
              points="180,68 230,93 180,118 130,93"
              fill={isDark ? '#23262C' : '#F8FAFC'}
              stroke={displayProgress >= 85 ? accentBright : accent}
              strokeWidth="1.5"
              filter={isDark && displayProgress >= 85 ? 'url(#esp-copper-glow)' : undefined}
            />

            {/* PCB Meander Antenna Keep-out (Upper Tip) */}
            <path
              d="M 171 76 L 176 73 L 180 76 L 185 73 L 189 76"
              fill="none"
              stroke={accent}
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Etched ESP32 Silkscreen */}
            <text
              x="180"
              y="98"
              textAnchor="middle"
              fill={isDark ? '#F4F4F5' : '#16171A'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              letterSpacing="1.2"
            >
              ESP32
            </text>

            {/* Isometric GPIO Header Pins (Left & Right) */}
            {ISO_PINS_LEFT.map((pin) => {
              const lit = displayProgress >= (pin.order + 1) * 18;
              return (
                <circle
                  key={`pl-${pin.order}`}
                  cx={pin.x}
                  cy={pin.y}
                  r="2.1"
                  fill={lit ? accentBright : faintStroke}
                />
              );
            })}
            {ISO_PINS_RIGHT.map((pin) => {
              const lit = displayProgress >= (pin.order + 1) * 18;
              return (
                <circle
                  key={`pr-${pin.order}`}
                  cx={pin.x}
                  cy={pin.y}
                  r="2.1"
                  fill={lit ? accentBright : faintStroke}
                />
              );
            })}
          </svg>

          {/* Analog PWM Waveform Trace Strip */}
          <div className="mb-5 sm:mb-6 flex items-center justify-center">
            <svg viewBox="0 0 202 20" className="w-48 sm:w-56 h-5 overflow-visible" aria-hidden="true">
              <path
                d={PWM_WAVEFORM_D}
                fill="none"
                stroke={faintStroke}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {!reducedMotion ? (
                <motion.path
                  d={PWM_WAVEFORM_D}
                  fill="none"
                  stroke={accentBright}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={isDark ? 'url(#esp-copper-glow)' : undefined}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.56, ease: 'easeOut' }}
                />
              ) : (
                <path
                  d={PWM_WAVEFORM_D}
                  fill="none"
                  stroke={accent}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </div>

          {/* Identity Block: Name, Domain Role & Academic Badge */}
          <p
            className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-3 sm:mb-4 ${
              isDark ? 'text-[#F4F4F5]' : 'text-[#16171A]'
            }`}
          >
            Giridharun{' '}
            <span className={isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'}>S</span>
          </p>

          <p
            className={`font-mono text-[13px] sm:text-base md:text-lg tracking-[0.14em] sm:tracking-[0.2em] font-semibold uppercase mb-4 sm:mb-5 max-w-full ${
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

          {/* Crisp Telemetry Lock Bar */}
          <div className="w-48 sm:w-56 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-widest">
              <span className={isDark ? 'text-[#FBBF24]' : 'text-[#C2410C]'}>
                {displayProgress >= 90 ? 'PWR_LOCK' : 'INIT_BUS'}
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
                    ? 'bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24]'
                    : 'bg-gradient-to-r from-[#C2410C] to-[#9A3412]'
                }`}
                style={{
                  transform: `scaleX(${displayProgress / 100})`,
                  willChange: 'transform',
                }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

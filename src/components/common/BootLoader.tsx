import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const BOOT_DURATION_MS = 620;
const EXIT_DURATION_S = 0.26;
const REDUCED_HOLD_MS = 250;

// CH1: Smooth analog sine / ramp signal entering comparator stage
const ANALOG_WAVE_D =
  'M 94 94 C 106 60, 120 60, 132 94 S 158 128, 170 94 S 196 60, 208 94 S 234 128, 246 94 S 272 60, 284 94 S 304 118, 316 94';

// CH2: Variable-duty closed-loop PWM square wave output locked from comparator
const PWM_LOCK_WAVE_D =
  'M 94 124 L 110 124 L 110 66 L 130 66 L 130 124 L 148 124 L 148 66 L 176 66 L 176 124 L 190 124 L 190 66 L 230 66 L 230 124 L 244 124 L 244 66 L 290 66 L 290 124 L 316 124';

// Subtle copper PCB probe scale ticks along the oscilloscope bezel
const PROBE_TICKS = [108, 134, 160, 186, 212, 238, 264, 290];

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
      // Brief static non-flashing frame (~250ms) then clean fade-out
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
  const scopeScreenBg = isDark ? '#1B1D22' : '#FFFFFF';
  const faintGrid = isDark ? 'rgba(185, 189, 195, 0.13)' : 'rgba(22, 23, 26, 0.1)';
  const mutedTrace = isDark ? 'rgba(185, 189, 195, 0.42)' : 'rgba(63, 63, 70, 0.45)';
  const sweepX = 94 + (222 * displayProgress) / 100;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] select-none overflow-hidden"
      aria-label="Analog oscilloscope boot sequence"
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

      {/* Ambient Copper / Terracotta Backdrop Glow & Main Stack */}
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
              ? 'radial-gradient(ellipse 60% 50% at 50% 48%, rgba(245, 158, 11, 0.08) 0%, transparent 72%)'
              : 'radial-gradient(ellipse 60% 50% at 50% 48%, rgba(194, 65, 12, 0.07) 0%, transparent 72%)',
          }}
        />

        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={
            exiting
              ? reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: EXIT_DURATION_S * 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full"
        >
          {/* Analog Op-Amp & Closed-Loop PWM Oscilloscope Core */}
          <svg
            viewBox="0 0 360 170"
            className="w-72 sm:w-96 h-auto mb-5 sm:mb-6 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter id="scope-amber-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <clipPath id="scope-viewport-clip">
                <rect x="88" y="34" width="234" height="114" rx="8" />
              </clipPath>
            </defs>

            {/* Outer Oscilloscope / PCB Bezel Frame */}
            <rect
              x="18"
              y="18"
              width="324"
              height="146"
              rx="14"
              fill={scopeScreenBg}
              stroke={accent}
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />

            {/* Corner PCB Probe Crosshair Ticks */}
            {[
              [26, 26, 1, 1],
              [334, 26, -1, 1],
              [26, 156, 1, -1],
              [334, 156, -1, -1],
            ].map(([cx, cy, dx, dy], idx) => (
              <g key={`corner-${idx}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + dx * 8}
                  y2={cy}
                  stroke={accent}
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx}
                  y2={cy + dy * 8}
                  stroke={accent}
                  strokeWidth="1.4"
                />
              </g>
            ))}

            {/* Op-Amp Comparator Input Stage (Left Core Block) */}
            <g>
              {/* + Non-inverting (Analog Ramp/Sine) & - Inverting (Vref Threshold) */}
              <line x1="28" y1="78" x2="40" y2="78" stroke={mutedTrace} strokeWidth="1.4" />
              <line x1="28" y1="106" x2="40" y2="106" stroke={accent} strokeWidth="1.4" />

              {/* Op-Amp Comparator Triangle Body */}
              <polygon
                points="40,62 40,122 80,92"
                fill={isDark ? '#22252C' : '#F8FAFC'}
                stroke={accent}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {/* + / - Polarity Marks */}
              <text
                x="45"
                y="82"
                fill={isDark ? '#F4F4F5' : '#16171A'}
                fontSize="8"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                +
              </text>
              <text
                x="46"
                y="110"
                fill={accent}
                fontSize="9"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                -
              </text>

              {/* Comparator Output Connection Line -> Oscilloscope Trigger */}
              <line x1="80" y1="92" x2="88" y2="92" stroke={accentBright} strokeWidth="1.6" />
              <circle cx="84" cy="92" r="2.2" fill={accentBright} />
            </g>

            {/* Dual-Trace Oscilloscope Screen Box */}
            <rect
              x="88"
              y="34"
              width="234"
              height="114"
              rx="8"
              fill={isDark ? '#141519' : '#F8FAFC'}
              stroke={faintGrid}
              strokeWidth="1.2"
            />

            {/* Graticule Grid Lines */}
            <g clipPath="url(#scope-viewport-clip)">
              {[62, 91, 120].map((y) => (
                <line
                  key={`hy-${y}`}
                  x1="88"
                  y1={y}
                  x2="322"
                  y2={y}
                  stroke={faintGrid}
                  strokeWidth="0.9"
                  strokeDasharray={y === 91 ? '3 3' : undefined}
                />
              ))}
              {[134, 180, 226, 272].map((x) => (
                <line
                  key={`vx-${x}`}
                  x1={x}
                  y1="34"
                  x2={x}
                  y2="148"
                  stroke={faintGrid}
                  strokeWidth="0.9"
                />
              ))}

              {/* Subtle Top & Bottom PCB Probe Ticks Inside Bezel */}
              {PROBE_TICKS.map((tx) => (
                <g key={`tick-${tx}`}>
                  <line x1={tx} y1="34" x2={tx} y2="39" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
                  <line x1={tx} y1="143" x2={tx} y2="148" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
                </g>
              ))}

              {/* CH1: Analog Sine / Ramp Waveform */}
              <path
                d={ANALOG_WAVE_D}
                fill="none"
                stroke={faintGrid}
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {!reducedMotion ? (
                <motion.path
                  d={ANALOG_WAVE_D}
                  fill="none"
                  stroke={mutedTrace}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.48, ease: 'easeOut' }}
                />
              ) : (
                <path
                  d={ANALOG_WAVE_D}
                  fill="none"
                  stroke={mutedTrace}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}

              {/* CH2: Variable-Duty Closed-Loop PWM Output Trace */}
              <path
                d={PWM_LOCK_WAVE_D}
                fill="none"
                stroke={faintGrid}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {!reducedMotion ? (
                <motion.path
                  d={PWM_LOCK_WAVE_D}
                  fill="none"
                  stroke={accentBright}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={isDark ? 'url(#scope-amber-glow)' : undefined}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.56, ease: 'easeOut' }}
                />
              ) : (
                <path
                  d={PWM_LOCK_WAVE_D}
                  fill="none"
                  stroke={accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Active Oscilloscope Trigger Sweep Line */}
              {!reducedMotion && displayProgress < 98 && (
                <line
                  x1={sweepX}
                  y1="36"
                  x2={sweepX}
                  y2="146"
                  stroke={accentBright}
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
              )}
            </g>

            {/* Channel Labels Inside Oscilloscope Header */}
            <text
              x="96"
              y="47"
              fill={mutedTrace}
              fontSize="7.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              letterSpacing="0.8"
            >
              CH1: ANALOG_IN
            </text>
            <text
              x="314"
              y="47"
              textAnchor="end"
              fill={accentBright}
              fontSize="7.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              letterSpacing="0.8"
            >
              CH2: PWM_LOCK
            </text>
          </svg>

          {/* Large Commanding Identity Typography Below Oscilloscope */}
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

          {/* Crisp Telemetry Lock Bar */}
          <div className="w-48 sm:w-56 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-widest">
              <span className={isDark ? 'text-[#FBBF24]' : 'text-[#C2410C]'}>
                {displayProgress >= 90 ? 'PWM_LOCK' : 'INIT_BUS'}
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

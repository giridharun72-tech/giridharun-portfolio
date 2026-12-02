import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface AnchorConfig {
  xRatio: number;
  yRatio: number;
  ringCount: number;
  maxRadius: number;
  minRadius: number;
  cycleSeconds: number;
  peakOpacity: number;
  lineWidth: number;
  includeSlateEcho?: boolean;
}

interface HarmonicWaveConfig {
  yRatio: number;
  amp1: number;
  amp2: number;
  freq1: number;
  phaseShift: number;
  driftSpeed: number;
  colorRgb: string;
  alpha: number;
  lineWidth: number;
  pulseCycleSec: number;
  pulseDir: 1 | -1;
}

/**
 * Day Theme Background — Rich, box-free Radial LoRa / RF Propagation Ripples,
 * harmonic signal waves, and 3 slow-moving signal pulses on Anodized Titanium (#F4F4F5)
 * using #C2410C (10%–15%) and #16171A (6%–9%).
 *
 * Strictly isolated to Day mode (`returns null` when `isDark === true`),
 * leaving Night theme 100% untouched.
 */
export default function DayHardwareBackground() {
  const { isDark } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDark) return;
    const canvas = canvasRef.current;
    const parallaxEl = parallaxRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight + 160;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastNow = performance.now();
    let elapsedSec = 0;

    const scroll = { targetY: 0, smoothY: 0 };

    const getAnchors = (): [AnchorConfig, AnchorConfig] => {
      const isMobile = width < 768;
      return [
        // Primary off-center anchor near right/portrait column (5 concentric wavefronts)
        {
          xRatio: isMobile ? 0.72 : 0.76,
          yRatio: isMobile ? 0.29 : 0.34,
          ringCount: 5,
          minRadius: isMobile ? 32 : 46,
          maxRadius: isMobile ? 360 : 560,
          cycleSeconds: 11,
          peakOpacity: 0.14, // 14% within 10%–15%
          lineWidth: 1.4,
          includeSlateEcho: true,
        },
        // Subtle secondary anchor lower on the page (4 wavefronts)
        {
          xRatio: isMobile ? 0.24 : 0.28,
          yRatio: 0.81,
          ringCount: 4,
          minRadius: 28,
          maxRadius: isMobile ? 250 : 400,
          cycleSeconds: 13.5,
          peakOpacity: 0.115, // 11.5% within 10%–15%
          lineWidth: 1.25,
          includeSlateEcho: true,
        },
      ];
    };

    const waves: HarmonicWaveConfig[] = [
      {
        yRatio: 0.28,
        amp1: 24,
        amp2: 8,
        freq1: 0.0042,
        phaseShift: 0,
        driftSpeed: 0.32,
        colorRgb: '194, 65, 12', // #C2410C
        alpha: 0.12, // 12%
        lineWidth: 1.4,
        pulseCycleSec: 10.5,
        pulseDir: 1,
      },
      {
        yRatio: 0.55,
        amp1: 28,
        amp2: 10,
        freq1: 0.0036,
        phaseShift: 1.7,
        driftSpeed: -0.24,
        colorRgb: '22, 23, 26', // #16171A
        alpha: 0.08, // 8% within 6%–9%
        lineWidth: 1.25,
        pulseCycleSec: 13.2,
        pulseDir: -1,
      },
      {
        yRatio: 0.78,
        amp1: 20,
        amp2: 6,
        freq1: 0.0048,
        phaseShift: 3.1,
        driftSpeed: 0.28,
        colorRgb: '194, 65, 12', // #C2410C
        alpha: 0.105, // 10.5% within 10%–15%
        lineWidth: 1.3,
        pulseCycleSec: 11.8,
        pulseDir: 1,
      },
    ];

    const evalWaveY = (wave: HarmonicWaveConfig, x: number, timeSec: number): number => {
      const theta = x * wave.freq1 + wave.phaseShift - timeSec * wave.driftSpeed;
      return (
        height * wave.yRatio +
        Math.sin(theta) * wave.amp1 +
        Math.sin(theta * 2 + 0.65) * wave.amp2
      );
    };

    const drawAnchorRipples = (anchor: AnchorConfig, timeSec: number, isStatic: boolean) => {
      const cx = width * anchor.xRatio;
      const cy = height * anchor.yRatio;

      // Soft warm terracotta radial aura at transmitter focal point
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, anchor.minRadius * 2.2);
      coreGlow.addColorStop(0, 'rgba(194, 65, 12, 0.09)');
      coreGlow.addColorStop(0.55, 'rgba(194, 65, 12, 0.03)');
      coreGlow.addColorStop(1, 'rgba(194, 65, 12, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, anchor.minRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Concentric expanding circular wavefronts in #C2410C + subtle #16171A harmonic echo
      for (let i = 0; i < anchor.ringCount; i++) {
        const phaseOffset = i / anchor.ringCount;
        const rawProgress = isStatic
          ? 0.15 + phaseOffset * 0.75
          : ((timeSec / anchor.cycleSeconds) + phaseOffset) % 1;

        const radius =
          anchor.minRadius +
          (anchor.maxRadius - anchor.minRadius) * Math.pow(rawProgress, 0.88);

        // Smooth bell envelope -> fades cleanly to 0 before outer edge
        const envelope = Math.sin(rawProgress * Math.PI);
        const alpha = anchor.peakOpacity * Math.pow(envelope, 1.05);

        if (alpha <= 0.003) continue;

        ctx.strokeStyle = `rgba(194, 65, 12, ${alpha.toFixed(4)})`;
        ctx.lineWidth = anchor.lineWidth;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle #16171A partial echo arc offset behind alternating wavefronts (6%–7.5%)
        if (anchor.includeSlateEcho && i % 2 === 0 && radius > 70) {
          const slateAlpha = 0.075 * Math.pow(envelope, 1.15);
          ctx.strokeStyle = `rgba(22, 23, 26, ${slateAlpha.toFixed(4)})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(cx, cy, radius - 14, -0.85, 2.35);
          ctx.stroke();
        }
      }
    };

    const drawHarmonicWavesAndPulses = (timeSec: number, animate: boolean) => {
      const sampleStep = width < 768 ? 10 : 6;

      for (let wIdx = 0; wIdx < waves.length; wIdx++) {
        const wave = waves[wIdx];

        // Smooth edge fade gradient so waves never cut off harshly at screen bounds
        const waveGrad = ctx.createLinearGradient(0, 0, width, 0);
        waveGrad.addColorStop(0, `rgba(${wave.colorRgb}, 0)`);
        waveGrad.addColorStop(0.14, `rgba(${wave.colorRgb}, ${wave.alpha})`);
        waveGrad.addColorStop(0.86, `rgba(${wave.colorRgb}, ${wave.alpha})`);
        waveGrad.addColorStop(1, `rgba(${wave.colorRgb}, 0)`);

        ctx.beginPath();
        for (let x = 0; x <= width; x += sampleStep) {
          const y = evalWaveY(wave, x, timeSec);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = waveGrad;
        ctx.lineWidth = wave.lineWidth;
        ctx.stroke();

        // Slow-moving signal pulse + glowing dot gliding along the harmonic curve (9–14s loop)
        const rawT = animate
          ? (timeSec / wave.pulseCycleSec + wIdx * 0.31) % 1
          : 0.62 - wIdx * 0.16;
        const progress = wave.pulseDir === 1 ? rawT : 1 - rawT;
        const headX = progress * width;
        const tailSpan = Math.min(130, width * 0.14);
        const tailX = Math.max(0, Math.min(width, headX - wave.pulseDir * tailSpan));

        // Edge attenuation so pulse fades smoothly as it enters/exits screen bounds
        const edgeFade = Math.sin(progress * Math.PI);
        if (edgeFade <= 0.04) continue;

        const pulseGrad = ctx.createLinearGradient(tailX, 0, headX, 0);
        pulseGrad.addColorStop(0, 'rgba(194, 65, 12, 0)');
        pulseGrad.addColorStop(0.6, `rgba(194, 65, 12, ${(0.18 * edgeFade).toFixed(4)})`);
        pulseGrad.addColorStop(1, `rgba(194, 65, 12, ${(0.42 * edgeFade).toFixed(4)})`);

        ctx.beginPath();
        const segSteps = 14;
        for (let s = 0; s <= segSteps; s++) {
          const px = tailX + ((headX - tailX) * s) / segSteps;
          const py = evalWaveY(wave, px, timeSec);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = pulseGrad;
        ctx.lineWidth = 2;
        ctx.stroke();

        const headY = evalWaveY(wave, headX, timeSec);
        // Subtle outer halo + crisp traveling signal node dot
        ctx.fillStyle = `rgba(194, 65, 12, ${(0.15 * edgeFade).toFixed(4)})`;
        ctx.beginPath();
        ctx.arc(headX, headY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(194, 65, 12, ${(0.52 * edgeFade).toFixed(4)})`;
        ctx.beginPath();
        ctx.arc(headX, headY, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number, animate: boolean) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;

      if (animate) {
        elapsedSec += dt;
        scroll.smoothY += (scroll.targetY - scroll.smoothY) * 0.1;
        if (parallaxEl) {
          const py = -Math.min(68, scroll.smoothY * 0.045);
          parallaxEl.style.transform = `translate3d(0, ${py.toFixed(2)}px, 0)`;
        }
      }

      ctx.clearRect(0, 0, width, height);
      drawHarmonicWavesAndPulses(elapsedSec, animate);
      const anchors = getAnchors();
      drawAnchorRipples(anchors[0], elapsedSec, !animate);
      drawAnchorRipples(anchors[1], elapsedSec, !animate);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight + 160;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotion) {
        if (parallaxEl) parallaxEl.style.transform = 'translate3d(0, 0, 0)';
        renderFrame(performance.now(), false);
      }
    };

    const onScroll = () => {
      if (reducedMotion) return;
      scroll.targetY = window.scrollY || 0;
    };

    const loop = (now: number) => {
      renderFrame(now, true);
      animId = requestAnimationFrame(loop);
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      cancelAnimationFrame(animId);
      if (reducedMotion) {
        if (parallaxEl) parallaxEl.style.transform = 'translate3d(0, 0, 0)';
        renderFrame(performance.now(), false);
      } else {
        lastNow = performance.now();
        animId = requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    if (reducedMotion) {
      renderFrame(performance.now(), false);
    } else {
      lastNow = performance.now();
      animId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [isDark]);

  // Strict theme isolation: Night theme renders nothing
  if (isDark) return null;

  return (
    <div
      aria-hidden="true"
      className="day-hardware-bg pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Scroll-linked damped vertical parallax wrapper (translate3d only) */}
      <div
        ref={parallaxRef}
        className="absolute -top-20 -bottom-20 inset-x-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Soft light #F4F4F5 mask behind left Hero column so typography stays effortless to read */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 52% 68% at 22% 43%, rgba(244, 244, 245, 0.94) 0%, rgba(244, 244, 245, 0.68) 50%, transparent 88%)',
        }}
      />
    </div>
  );
}

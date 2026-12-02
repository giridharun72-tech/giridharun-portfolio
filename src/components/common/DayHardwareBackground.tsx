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
}

/**
 * Day Theme Background — Subtle, box-free Radial LoRa / RF Propagation Ripples (#C2410C)
 * expanding calmly from an off-center right/portrait anchor and a subtle secondary lower anchor,
 * with a clean #F4F4F5 fade mask protecting the left Hero text column.
 *
 * Strictly isolated to Day mode (`returns null` when `isDark === true`).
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
        // Primary off-center anchor near the right Hero portrait card (5 wavefronts)
        {
          xRatio: isMobile ? 0.72 : 0.76,
          yRatio: isMobile ? 0.3 : 0.36,
          ringCount: 5,
          minRadius: isMobile ? 28 : 42,
          maxRadius: isMobile ? 340 : 540,
          cycleSeconds: 15,
          peakOpacity: 0.068, // ~6.8% peak within 4%–7%
          lineWidth: 1.2,
        },
        // Subtle secondary anchor lower on the page (4 gentler wavefronts)
        {
          xRatio: isMobile ? 0.24 : 0.28,
          yRatio: 0.84,
          ringCount: 4,
          minRadius: 24,
          maxRadius: isMobile ? 240 : 380,
          cycleSeconds: 19,
          peakOpacity: 0.048, // ~4.8% peak within 4%–7%
          lineWidth: 1,
        },
      ];
    };

    const drawAnchorRipples = (anchor: AnchorConfig, timeSec: number, isStatic: boolean) => {
      const cx = width * anchor.xRatio;
      const cy = height * anchor.yRatio;

      // Soft whisper glow at the RF feedpoint center (zero hard box/edge)
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, anchor.minRadius * 1.4);
      coreGlow.addColorStop(0, 'rgba(194, 65, 12, 0.045)');
      coreGlow.addColorStop(1, 'rgba(194, 65, 12, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, anchor.minRadius * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Concentric expanding circular wavefronts in Deep Terracotta Copper (#C2410C)
      for (let i = 0; i < anchor.ringCount; i++) {
        const phaseOffset = i / anchor.ringCount;
        const rawProgress = isStatic
          ? 0.14 + phaseOffset * 0.76
          : ((timeSec / anchor.cycleSeconds) + phaseOffset) % 1;

        // Smooth ease-out radial expansion so near-field waves separate calmly
        const radius =
          anchor.minRadius +
          (anchor.maxRadius - anchor.minRadius) * Math.pow(rawProgress, 0.88);

        // Smooth bell curve opacity (ramps in gently near origin, fades to 0 before outer bound)
        const envelope = Math.sin(rawProgress * Math.PI);
        const alpha = anchor.peakOpacity * Math.pow(envelope, 1.15);

        if (alpha <= 0.002) continue;

        ctx.strokeStyle = `rgba(194, 65, 12, ${alpha.toFixed(4)})`;
        ctx.lineWidth = anchor.lineWidth;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderFrame = (now: number, animate: boolean) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;

      if (animate) {
        elapsedSec += dt;
        scroll.smoothY += (scroll.targetY - scroll.smoothY) * 0.1;
        if (parallaxEl) {
          const py = -Math.min(64, scroll.smoothY * 0.045);
          parallaxEl.style.transform = `translate3d(0, ${py.toFixed(2)}px, 0)`;
        }
      }

      ctx.clearRect(0, 0, width, height);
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

      {/* Soft radial #F4F4F5 mask over left Hero text column for effortless readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 54% 72% at 24% 44%, rgba(244, 244, 245, 0.96) 0%, rgba(244, 244, 245, 0.72) 52%, transparent 90%)',
        }}
      />
    </div>
  );
}

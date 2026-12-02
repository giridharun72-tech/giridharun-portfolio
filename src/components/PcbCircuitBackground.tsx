import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface BezierCurveArc {
  x0: number;
  y0: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  x1: number;
  y1: number;
  tone: 'amber' | 'gold' | 'silver';
}

interface TelemetryPulse {
  arcIdx: number;
  t: number;
  speed: number;
  dir: 1 | -1;
  tailSpan: number;
}

interface FloatingNode {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  orbitR: number;
  phase: number;
  speed: number;
  radius: number;
  tone: 'amber' | 'gold' | 'silver';
}

interface RfWavefront {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

function cubicPoint(arc: BezierCurveArc, t: number): { x: number; y: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * arc.x0 + 3 * uu * t * arc.cx1 + 3 * u * tt * arc.cx2 + ttt * arc.x1,
    y: uuu * arc.y0 + 3 * uu * t * arc.cy1 + 3 * u * tt * arc.cy2 + ttt * arc.y1,
  };
}

/**
 * Night Theme Background — Box-free curved RF telemetry arcs, warm copper/gold flux blooms (4–8%),
 * and sparse drifting micro-nodes in #F59E0B, #FBBF24, and #B9BDC3 on Carbon Black (#16171A).
 * Renders nothing in Day mode.
 */
export default function PcbCircuitBackground() {
  const { isDark } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDark) return;
    const canvas = canvasRef.current;
    const parallaxEl = parallaxRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let time = 0;

    const mouse = { x: -9999, y: -9999, smoothX: -9999, smoothY: -9999, active: false };
    const scroll = { targetY: 0, smoothY: 0 };

    let arcs: BezierCurveArc[] = [];
    let pulses: TelemetryPulse[] = [];
    let nodes: FloatingNode[] = [];
    let ripples: RfWavefront[] = [];

    const buildScene = () => {
      const isMobile = width < 768;
      arcs = [];
      pulses = [];
      nodes = [];

      // Sweeping organic RF telemetry Bezier arcs (zero right angles or grid lines)
      const arcSpecs: Array<{
        yStart: number;
        yEnd: number;
        bend1: number;
        bend2: number;
        tone: 'amber' | 'gold' | 'silver';
      }> = [
        { yStart: 0.16, yEnd: 0.34, bend1: -0.14, bend2: 0.12, tone: 'silver' },
        { yStart: 0.28, yEnd: 0.14, bend1: 0.16, bend2: -0.12, tone: 'amber' },
        { yStart: 0.44, yEnd: 0.58, bend1: -0.16, bend2: 0.14, tone: 'gold' },
        { yStart: 0.62, yEnd: 0.42, bend1: 0.18, bend2: -0.14, tone: 'silver' },
        { yStart: 0.72, yEnd: 0.88, bend1: -0.12, bend2: 0.15, tone: 'amber' },
        { yStart: 0.86, yEnd: 0.66, bend1: 0.15, bend2: -0.16, tone: 'gold' },
      ];

      const usableArcs = isMobile ? arcSpecs.slice(0, 4) : arcSpecs;
      usableArcs.forEach((spec, idx) => {
        const arc: BezierCurveArc = {
          x0: -40,
          y0: height * spec.yStart,
          cx1: width * 0.34,
          cy1: height * (spec.yStart + spec.bend1),
          cx2: width * 0.68,
          cy2: height * (spec.yEnd + spec.bend2),
          x1: width + 40,
          y1: height * spec.yEnd,
          tone: spec.tone,
        };
        arcs.push(arc);

        pulses.push({
          arcIdx: idx,
          t: (idx * 0.27) % 1,
          speed: 0.0011 + (idx % 3) * 0.00045,
          dir: idx % 2 === 0 ? 1 : -1,
          tailSpan: 0.085,
        });
      });

      // Sparse, slowly drifting micro-nodes
      const nodeCount = isMobile ? 16 : 28;
      const tones: Array<'amber' | 'gold' | 'silver'> = ['amber', 'gold', 'silver'];
      for (let i = 0; i < nodeCount; i++) {
        // Golden-ratio quasi-random scatter so nodes feel balanced without any grid alignment
        const gx = ((i * 0.61803398875) % 1) * width;
        const gy = (((i * 0.38196601125 + 0.17) % 1) * height);
        nodes.push({
          anchorX: gx,
          anchorY: gy,
          x: gx,
          y: gy,
          orbitR: 8 + (i % 5) * 4.5,
          phase: i * 1.15,
          speed: 0.006 + (i % 4) * 0.0025,
          radius: 1.2 + (i % 3) * 0.45,
          tone: tones[i % tones.length],
        });
      }
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        time += 0.016;
        if (mouse.active) {
          mouse.smoothX += (mouse.x - mouse.smoothX) * 0.12;
          mouse.smoothY += (mouse.y - mouse.smoothY) * 0.12;
        }
        scroll.smoothY += (scroll.targetY - scroll.smoothY) * 0.1;
        if (parallaxEl) {
          const py = -Math.min(68, scroll.smoothY * 0.045);
          parallaxEl.style.transform = `translate3d(0, ${py.toFixed(2)}px, 0)`;
        }
      }

      // 1. Soft radial warm amber / gold flux blooms (4%–8% opacity, zero boxes)
      const blooms = [
        {
          cx: width * 0.74,
          cy: height * 0.28 + Math.sin(time * 0.35) * 14,
          r: Math.max(width, height) * 0.38,
          inner: 'rgba(245, 158, 11, 0.075)',
          mid: 'rgba(251, 191, 36, 0.03)',
        },
        {
          cx: width * 0.28,
          cy: height * 0.72 + Math.cos(time * 0.28) * 16,
          r: Math.max(width, height) * 0.34,
          inner: 'rgba(251, 191, 36, 0.05)',
          mid: 'rgba(245, 158, 11, 0.02)',
        },
        {
          cx: width * 0.56,
          cy: height * 0.5 + Math.sin(time * 0.22 + 1.2) * 12,
          r: Math.max(width, height) * 0.3,
          inner: 'rgba(245, 158, 11, 0.045)',
          mid: 'rgba(185, 189, 195, 0.015)',
        },
      ];

      for (const b of blooms) {
        const g = ctx.createRadialGradient(b.cx, b.cy, 0, b.cx, b.cy, b.r);
        g.addColorStop(0, b.inner);
        g.addColorStop(0.55, b.mid);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.cx, b.cy, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Concentric subtle curved RF carrier arcs (upper-right & lower-left emitters)
      const arcEmitters = [
        { x: width * 0.84, y: height * 0.24, radii: [110, 175, 245], start: 1.9, end: 3.7, color: 'rgba(245, 158, 11, 0.09)' },
        { x: width * 0.16, y: height * 0.78, radii: [100, 165], start: -1.1, end: 0.5, color: 'rgba(185, 189, 195, 0.07)' },
      ];
      for (const em of arcEmitters) {
        ctx.strokeStyle = em.color;
        ctx.lineWidth = 1;
        for (let rIdx = 0; rIdx < em.radii.length; rIdx++) {
          const drift = animate ? Math.sin(time * 0.5 + rIdx) * 4 : 0;
          ctx.beginPath();
          ctx.arc(em.x, em.y, em.radii[rIdx] + drift, em.start, em.end);
          ctx.stroke();
        }
      }

      // 3. Sweeping Curved RF Telemetry Arcs
      for (const arc of arcs) {
        ctx.beginPath();
        ctx.moveTo(arc.x0, arc.y0);
        ctx.bezierCurveTo(arc.cx1, arc.cy1, arc.cx2, arc.cy2, arc.x1, arc.y1);
        ctx.strokeStyle =
          arc.tone === 'amber'
            ? 'rgba(245, 158, 11, 0.12)'
            : arc.tone === 'gold'
              ? 'rgba(251, 191, 36, 0.09)'
              : 'rgba(185, 189, 195, 0.09)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Smooth signal pulses gliding along curved arcs
      for (const p of pulses) {
        const arc = arcs[p.arcIdx];
        if (!arc) continue;

        if (animate) {
          p.t += p.speed * p.dir;
          if (p.t > 1) p.t = 0;
          if (p.t < 0) p.t = 1;
        }

        const tailT = Math.max(0, Math.min(1, p.t - p.dir * p.tailSpan));
        const head = cubicPoint(arc, p.t);
        const tail = cubicPoint(arc, tailT);

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0)');
        grad.addColorStop(0.55, 'rgba(245, 158, 11, 0.55)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 0.92)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        const mid = cubicPoint(arc, (p.t + tailT) * 0.5);
        ctx.moveTo(tail.x, tail.y);
        ctx.quadraticCurveTo(mid.x, mid.y, head.x, head.y);
        ctx.stroke();

        ctx.fillStyle = 'rgba(251, 191, 36, 0.95)';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Sparse, slowly drifting micro-nodes (#F59E0B, #FBBF24, #B9BDC3)
      for (const n of nodes) {
        if (animate) {
          n.phase += n.speed;
        }
        let drawX = n.anchorX + Math.cos(n.phase) * n.orbitR;
        let drawY = n.anchorY + Math.sin(n.phase * 0.85) * n.orbitR;

        if (animate && mouse.active) {
          const dx = mouse.smoothX - drawX;
          const dy = mouse.smoothY - drawY;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            const pull = ((180 - dist) / 180) * 10;
            drawX += (dx / dist) * pull;
            drawY += (dy / dist) * pull;
          }
        }

        const fillColor =
          n.tone === 'amber'
            ? 'rgba(245, 158, 11, 0.42)'
            : n.tone === 'gold'
              ? 'rgba(251, 191, 36, 0.4)'
              : 'rgba(185, 189, 195, 0.34)';

        const ringColor =
          n.tone === 'amber'
            ? 'rgba(245, 158, 11, 0.16)'
            : n.tone === 'gold'
              ? 'rgba(251, 191, 36, 0.15)'
              : 'rgba(185, 189, 195, 0.14)';

        ctx.fillStyle = fillColor;
        ctx.beginPath();
        ctx.arc(drawX, drawY, n.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = ringColor;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(drawX, drawY, n.radius + 3.2, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Circular RF Wavefronts on Pointer Click
      if (animate && ripples.length > 0) {
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += 3.2;
          r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);

          if (r.alpha <= 0.01) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.strokeStyle = `rgba(245, 158, 11, ${r.alpha * 0.48})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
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
      buildScene();
      if (reducedMotion) drawFrame(false);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
        mouse.active = true;
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: width < 768 ? 130 : 190,
        alpha: 1,
      });
    };

    const onScroll = () => {
      scroll.targetY = window.scrollY || 0;
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      ripples = [];
      cancelAnimationFrame(animId);
      if (reducedMotion) {
        if (parallaxEl) parallaxEl.style.transform = 'translate3d(0, 0, 0)';
        drawFrame(false);
      } else {
        animId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    const loop = () => {
      drawFrame(true);
      animId = requestAnimationFrame(loop);
    };

    if (reducedMotion) {
      if (parallaxEl) parallaxEl.style.transform = 'translate3d(0, 0, 0)';
      drawFrame(false);
    } else {
      animId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [isDark]);

  // Strict theme isolation: Day theme renders nothing here
  if (!isDark) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Scroll-linked vertical translate3d parallax wrapper */}
      <div
        ref={parallaxRef}
        className="absolute -top-20 -bottom-20 inset-x-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Soft dark radial vignette behind Hero text for effortless readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 58% 72% at 24% 48%, rgba(22, 23, 26, 0.84) 0%, rgba(22, 23, 26, 0.4) 55%, transparent 88%)',
        }}
      />
    </div>
  );
}

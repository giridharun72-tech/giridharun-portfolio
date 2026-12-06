import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface TraceSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface TracePath {
  segments: TraceSegment[];
  totalLen: number;
  cx: number;
  cy: number;
}

interface DataPacket {
  pathIdx: number;
  progress: number;
  speed: number;
  length: number;
  dir: 1 | -1;
}

function pointAtDistance(path: TracePath, dist: number): { x: number; y: number } {
  let remaining = Math.max(0, Math.min(path.totalLen, dist));
  for (const seg of path.segments) {
    const segLen = Math.hypot(seg.x2 - seg.x1, seg.y2 - seg.y1);
    if (remaining <= segLen || seg === path.segments[path.segments.length - 1]) {
      const t = segLen > 0 ? remaining / segLen : 0;
      return {
        x: seg.x1 + (seg.x2 - seg.x1) * t,
        y: seg.y1 + (seg.y2 - seg.y1) * t,
      };
    }
    remaining -= segLen;
  }
  const last = path.segments[path.segments.length - 1];
  return { x: last.x2, y: last.y2 };
}

export default function PcbCircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    if (!isDark) return;
    const canvas = canvasRef.current;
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
    const scrollState = {
      y: window.scrollY || 0,
      smoothY: window.scrollY || 0,
      lastY: window.scrollY || 0,
      velocity: 0,
    };

    let paths: TracePath[] = [];
    let packets: DataPacket[] = [];

    const buildCircuit = () => {
      const isMobile = width < 768;
      const unit = isMobile ? 48 : 38;
      const traceCount = isMobile ? 14 : 32;
      const packetCount = isMobile ? 12 : 28;
      const genHeight = height + 220;

      paths = [];
      packets = [];

      // Build authentic 45-degree chamfered PCB bus traces (clean linework only, zero via dots)
      for (let i = 0; i < traceCount; i++) {
        const segments: TraceSegment[] = [];
        let cx = Math.round((Math.random() * width) / unit) * unit;
        let cy = Math.round((Math.random() * genHeight) / unit) * unit;

        const legs = 3 + Math.floor(Math.random() * 3);
        let horizontal = Math.random() > 0.5;

        for (let l = 0; l < legs; l++) {
          const runLen = (2 + Math.floor(Math.random() * 4)) * unit * (Math.random() > 0.5 ? 1 : -1);
          const nx = horizontal ? Math.max(20, Math.min(width - 20, cx + runLen)) : cx;
          const ny = horizontal ? cy : Math.max(20, Math.min(genHeight - 20, cy + runLen));
          if (Math.hypot(nx - cx, ny - cy) > 12) {
            segments.push({ x1: cx, y1: cy, x2: nx, y2: ny });
            cx = nx;
            cy = ny;
          }

          // 45-degree miter bend
          if (l < legs - 1) {
            const diag = (1 + Math.floor(Math.random() * 2)) * (unit * 0.75);
            const sx = Math.random() > 0.5 ? 1 : -1;
            const sy = Math.random() > 0.5 ? 1 : -1;
            const dx = Math.max(20, Math.min(width - 20, cx + sx * diag));
            const dy = Math.max(20, Math.min(genHeight - 20, cy + sy * diag));
            const actualDiag = Math.min(Math.abs(dx - cx), Math.abs(dy - cy));
            if (actualDiag >= 14) {
              const mx = cx + sx * actualDiag;
              const my = cy + sy * actualDiag;
              segments.push({ x1: cx, y1: cy, x2: mx, y2: my });
              cx = mx;
              cy = my;
            }
          }

          horizontal = !horizontal;
        }

        if (segments.length > 0) {
          let totalLen = 0;
          let sumX = 0;
          let sumY = 0;
          for (const s of segments) {
            totalLen += Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
            sumX += (s.x1 + s.x2) * 0.5;
            sumY += (s.y1 + s.y2) * 0.5;
          }
          paths.push({
            segments,
            totalLen,
            cx: sumX / segments.length,
            cy: sumY / segments.length,
          });
        }
      }

      if (paths.length > 0) {
        for (let i = 0; i < packetCount; i++) {
          packets.push({
            pathIdx: i % paths.length,
            progress: Math.random(),
            speed: 0.003 + Math.random() * 0.0042,
            length: 26 + Math.random() * 28,
            dir: Math.random() > 0.5 ? 1 : -1,
          });
        }
      }
    };

    const drawFrame = (animate: boolean) => {
      const dark = isDarkRef.current;
      const isMobile = width < 768;
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        time += 0.016;
        if (mouse.active) {
          mouse.smoothX += (mouse.x - mouse.smoothX) * 0.14;
          mouse.smoothY += (mouse.y - mouse.smoothY) * 0.14;
        }
        scrollState.smoothY += (scrollState.y - scrollState.smoothY) * 0.12;
        scrollState.velocity *= 0.88;
      }

      const parallaxShift = animate ? -Math.min(180, scrollState.smoothY * 0.15) : 0;
      const scrollSpeedBoost = animate
        ? 1 + Math.min(1.5, scrollState.smoothY / 450) + Math.min(1.3, Math.abs(scrollState.velocity) * 0.035)
        : 0;

      // ─── LAYER B: Live Analog Sine & PWM Oscilloscope Waveforms ───
      const waveStep = isMobile ? 8 : 4;
      const drawAnalogWave = (
        baseY: number,
        amp: number,
        freq: number,
        phaseSpeed: number,
        strokeColor: string,
        lineWidth: number
      ) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += waveStep) {
          let localAmp = amp;
          let localFreq = freq;
          if (animate && mouse.active) {
            const dist = Math.hypot(x - mouse.smoothX, baseY - mouse.smoothY);
            if (dist < 240) {
              const influence = Math.pow(1 - dist / 240, 1.5);
              localAmp = amp * (1 + influence * 0.95);
              localFreq = freq * (1 + influence * 0.45);
            }
          }
          const y =
            baseY +
            Math.sin(x * localFreq - time * phaseSpeed) * localAmp +
            Math.cos(x * localFreq * 0.55 + time * phaseSpeed * 0.6) * (localAmp * 0.28);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      };

      const drawPwmWave = (
        baseY: number,
        amp: number,
        period: number,
        driftSpeed: number,
        strokeColor: string
      ) => {
        ctx.beginPath();
        let prevHigh: boolean | null = null;
        for (let x = 0; x <= width; x += waveStep) {
          let duty = 0.38;
          let localAmp = amp;
          if (animate && mouse.active) {
            const dist = Math.hypot(x - mouse.smoothX, baseY - mouse.smoothY);
            if (dist < 230) {
              const influence = 1 - dist / 230;
              duty = 0.38 + influence * 0.32;
              localAmp = amp * (1 + influence * 0.65);
            }
          }
          const phase = (((x + time * driftSpeed) % period) + period) % period / period;
          const isHigh = phase < duty;
          const y = baseY + (isHigh ? -localAmp : localAmp);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            if (prevHigh !== null && prevHigh !== isHigh) {
              ctx.lineTo(x, baseY + (prevHigh ? -localAmp : localAmp));
            }
            ctx.lineTo(x, y);
          }
          prevHigh = isHigh;
        }
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      };

      // Wave 1: Titanium Silver Analog Sine
      drawAnalogWave(
        height * 0.27 + parallaxShift * 0.4,
        16,
        0.011,
        1.6,
        dark ? 'rgba(185, 189, 195, 0.14)' : 'rgba(22, 23, 26, 0.11)',
        1.15
      );
      // Wave 2: PCB Copper Amber Modulated Carrier Sine
      drawAnalogWave(
        height * 0.68 + parallaxShift * 0.6,
        14,
        0.015,
        -2.1,
        dark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(217, 119, 6, 0.13)',
        1.15
      );
      // Wave 3: PWM Logic Square Wave (Desktop only)
      if (!isMobile) {
        drawPwmWave(
          height * 0.48 + parallaxShift * 0.5,
          11,
          86,
          42,
          dark ? 'rgba(251, 191, 36, 0.12)' : 'rgba(217, 119, 6, 0.1)'
        );
      }

      // ─── LAYER A: 45-Degree Routed PCB Traces, ENIG Via Pads & Amber Data Packets ───
      ctx.save();
      ctx.translate(0, parallaxShift);

      for (const path of paths) {
        const dist =
          animate && mouse.active
            ? Math.hypot(mouse.smoothX - path.cx, mouse.smoothY - (path.cy + parallaxShift))
            : 9999;
        const heat = dist < 240 ? 1 - dist / 240 : 0;

        ctx.beginPath();
        for (const s of path.segments) {
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
        }

        if (heat > 0.05) {
          ctx.strokeStyle = `rgba(251, 191, 36, ${(dark ? 0.16 : 0.14) + heat * 0.42})`;
          ctx.lineWidth = 1.15 + heat * 0.7;
        } else {
          ctx.strokeStyle = dark
            ? 'rgba(217, 119, 6, 0.13)'
            : 'rgba(22, 23, 26, 0.12)';
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      // Fast Glowing Amber (#F59E0B) signal packets with short fading trails
      for (const pkt of packets) {
        const path = paths[pkt.pathIdx];
        if (!path || path.totalLen <= 0) continue;

        if (animate) {
          pkt.progress += pkt.speed * scrollSpeedBoost * pkt.dir;
          if (pkt.progress > 1) pkt.progress = 0;
          if (pkt.progress < 0) pkt.progress = 1;
        }

        const headDist = pkt.progress * path.totalLen;
        const tailDist = Math.max(0, Math.min(path.totalLen, headDist - pkt.dir * pkt.length));
        const head = pointAtDistance(path, headDist);
        const tail = pointAtDistance(path, tailDist);

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(217, 119, 6, 0)');
        grad.addColorStop(0.55, 'rgba(245, 158, 11, 0.72)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 1)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();
      }

      ctx.restore();
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildCircuit();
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

    const onScroll = () => {
      const currentY = window.scrollY || 0;
      scrollState.velocity = currentY - scrollState.lastY;
      scrollState.lastY = currentY;
      scrollState.y = currentY;
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      cancelAnimationFrame(animId);
      if (reducedMotion) {
        drawFrame(false);
      } else {
        animId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    const loop = () => {
      if (document.hidden) return;
      drawFrame(true);
      animId = requestAnimationFrame(loop);
    };

    const onVisibilityChange = () => {
      cancelAnimationFrame(animId);
      if (!document.hidden && !reducedMotion) {
        animId = requestAnimationFrame(loop);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    if (reducedMotion) {
      drawFrame(false);
    } else {
      animId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [isDark]);

  // Strict Night theme isolation — Day theme renders DayHardwareBackground instead
  if (!isDark) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-colors duration-500 bg-[#16171A]"
    >
      {/* 60 FPS ECE PCB Copper Linework & Waveform Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Soft dark radial vignette behind Hero text for 100% crispness */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 58% 72% at 24% 48%, rgba(22, 23, 26, 0.82) 0%, rgba(22, 23, 26, 0.42) 55%, transparent 88%)',
        }}
      />

      {/* Subtle bottom depth vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(22, 23, 26, 0.1) 0%, rgba(9, 9, 11, 0.55) 55%, rgba(9, 9, 11, 0.92) 100%)',
        }}
      />
    </div>
  );
}

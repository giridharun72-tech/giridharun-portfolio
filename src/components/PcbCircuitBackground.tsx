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

interface ViaNode {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  isActiveLed: boolean;
}

interface RfRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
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
    let vias: ViaNode[] = [];
    let ripples: RfRipple[] = [];

    const buildCircuit = () => {
      const isMobile = width < 768;
      const unit = isMobile ? 48 : 38;
      const traceCount = isMobile ? 14 : 32;
      const packetCount = isMobile ? 12 : 28;
      const genHeight = height + 220;

      paths = [];
      packets = [];
      vias = [];

      const viaSet = new Map<string, ViaNode>();
      const registerVia = (x: number, y: number, isEndpoint: boolean) => {
        const key = `${Math.round(x)}:${Math.round(y)}`;
        if (viaSet.has(key)) return;
        viaSet.set(key, {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: 0,
          vy: 0,
          radius: isEndpoint ? 3.1 : 2.1,
          phase: Math.random() * Math.PI * 2,
          speed: 0.025 + Math.random() * 0.028,
          isActiveLed: Math.random() > 0.42,
        });
      };

      // Build authentic 45-degree chamfered PCB bus traces
      for (let i = 0; i < traceCount; i++) {
        const segments: TraceSegment[] = [];
        let cx = Math.round((Math.random() * width) / unit) * unit;
        let cy = Math.round((Math.random() * genHeight) / unit) * unit;
        registerVia(cx, cy, true);

        const legs = 3 + Math.floor(Math.random() * 3);
        let horizontal = Math.random() > 0.5;

        for (let l = 0; l < legs; l++) {
          // 1. Orthogonal run
          const runLen = (2 + Math.floor(Math.random() * 4)) * unit * (Math.random() > 0.5 ? 1 : -1);
          const nx = horizontal ? Math.max(20, Math.min(width - 20, cx + runLen)) : cx;
          const ny = horizontal ? cy : Math.max(20, Math.min(genHeight - 20, cy + runLen));
          if (Math.hypot(nx - cx, ny - cy) > 12) {
            segments.push({ x1: cx, y1: cy, x2: nx, y2: ny });
            cx = nx;
            cy = ny;
          }

          // 2. Crisp 45-degree miter corner (|dx| === |dy|)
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
              if (Math.random() > 0.55) registerVia(cx, cy, false);
            }
          }

          horizontal = !horizontal;
        }

        if (segments.length > 0) {
          registerVia(cx, cy, true);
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

      vias = Array.from(viaSet.values());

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

      // Subtle radial pointer highlight
      if (animate && mouse.active) {
        const spot = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          0,
          mouse.smoothX,
          mouse.smoothY,
          240
        );
        spot.addColorStop(0, dark ? 'rgba(227, 16, 30, 0.12)' : 'rgba(227, 16, 30, 0.07)');
        spot.addColorStop(0.55, dark ? 'rgba(227, 16, 30, 0.04)' : 'rgba(227, 16, 30, 0.02)');
        spot.addColorStop(1, 'transparent');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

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

      // Wave 1: Primary Titanium Silver Analog Sine
      drawAnalogWave(
        height * 0.27 + parallaxShift * 0.4,
        16,
        0.011,
        1.6,
        dark ? 'rgba(185, 189, 195, 0.14)' : 'rgba(22, 23, 26, 0.11)',
        1.15
      );
      // Wave 2: Racing Red Modulated Carrier Sine
      drawAnalogWave(
        height * 0.68 + parallaxShift * 0.6,
        14,
        0.015,
        -2.1,
        dark ? 'rgba(227, 16, 30, 0.16)' : 'rgba(227, 16, 30, 0.12)',
        1.15
      );
      // Wave 3: PWM Logic Square Wave (Desktop only for cleaner mobile perf)
      if (!isMobile) {
        drawPwmWave(
          height * 0.48 + parallaxShift * 0.5,
          11,
          86,
          42,
          dark ? 'rgba(227, 16, 30, 0.12)' : 'rgba(227, 16, 30, 0.09)'
        );
      }

      // ─── LAYER A: 45-Degree Routed PCB Traces, Via Pads & Fast Signal Packets ───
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
          ctx.strokeStyle = `rgba(227, 16, 30, ${(dark ? 0.14 : 0.12) + heat * 0.42})`;
          ctx.lineWidth = 1.15 + heat * 0.7;
        } else {
          ctx.strokeStyle = dark
            ? 'rgba(185, 189, 195, 0.13)'
            : 'rgba(22, 23, 26, 0.12)';
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      // Fast Racing Red signal packets with short fading tails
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
        grad.addColorStop(0, 'rgba(227, 16, 30, 0)');
        grad.addColorStop(0.55, 'rgba(227, 16, 30, 0.7)');
        grad.addColorStop(1, 'rgba(255, 88, 98, 1)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 115, 122, 1)';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Copper / Titanium Circular Via Pads (with magnetic pull & red illumination on hover)
      for (const via of vias) {
        if (animate) {
          via.phase += via.speed;
          if (mouse.active) {
            const dx = mouse.smoothX - via.x;
            const dy = mouse.smoothY - (via.y + parallaxShift);
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              const pull = ((170 - dist) / 170) * 0.35;
              via.vx += (dx / dist) * pull;
              via.vy += (dy / dist) * pull;
            }
          }
          via.vx += (via.baseX - via.x) * 0.05;
          via.vy += (via.baseY - via.y) * 0.05;
          via.vx *= 0.85;
          via.vy *= 0.85;
          via.x += via.vx;
          via.y += via.vy;
        }

        const distMouse =
          animate && mouse.active
            ? Math.hypot(mouse.smoothX - via.x, mouse.smoothY - (via.y + parallaxShift))
            : 9999;
        const heat = distMouse < 190 ? 1 - distMouse / 190 : 0;
        const pulse = animate ? 0.5 + 0.5 * Math.sin(via.phase) : 0.6;

        // Outer copper ring
        ctx.beginPath();
        ctx.arc(via.x, via.y, via.radius, 0, Math.PI * 2);
        if (heat > 0.08) {
          ctx.strokeStyle = `rgba(227, 16, 30, ${0.42 + heat * 0.55})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else if (via.isActiveLed) {
          ctx.strokeStyle = `rgba(227, 16, 30, ${0.28 + pulse * 0.32})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else {
          ctx.strokeStyle = dark
            ? 'rgba(185, 189, 195, 0.24)'
            : 'rgba(22, 23, 26, 0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Hollow drill center
        ctx.fillStyle = dark ? '#16171A' : '#F4F5F7';
        ctx.beginPath();
        ctx.arc(via.x, via.y, Math.max(0.8, via.radius * 0.42), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // ─── LAYER C: Expanding RF / LoRa Signal Ripples on Click ───
      if (animate && ripples.length > 0) {
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += 3.6;
          r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);

          if (r.alpha <= 0.01) {
            ripples.splice(i, 1);
            continue;
          }

          // Primary Racing Red RF wave
          ctx.strokeStyle = `rgba(227, 16, 30, ${r.alpha * 0.65})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.stroke();

          // Secondary harmonic echo ring
          if (r.radius > 22) {
            ctx.strokeStyle = `rgba(185, 189, 195, ${r.alpha * 0.32})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius - 18, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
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

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: width < 768 ? 140 : 210,
        alpha: 1,
      });
    };

    const onScroll = () => {
      const currentY = window.scrollY || 0;
      scrollState.velocity = currentY - scrollState.lastY;
      scrollState.lastY = currentY;
      scrollState.y = currentY;
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      ripples = [];
      cancelAnimationFrame(animId);
      if (reducedMotion) {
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
  }, []);

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none transition-colors duration-500 ${
        isDark ? 'bg-[#16171A]' : 'bg-[#F4F5F7]'
      }`}
    >
      {/* Subtle dark crimson radial ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 75% 60% at 72% 28%, rgba(227, 16, 30, 0.16) 0%, rgba(227, 16, 30, 0.045) 45%, rgba(9, 9, 11, 0.65) 100%)'
            : 'radial-gradient(ellipse 70% 55% at 72% 28%, rgba(227, 16, 30, 0.08) 0%, rgba(244, 245, 247, 0.4) 60%, transparent 100%)',
        }}
      />

      {/* 60 FPS Multi-Layered ECE Hardware Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle dark radial vignette behind left-hand Hero text column for 100% crispness */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 58% 72% at 24% 48%, rgba(22, 23, 26, 0.82) 0%, rgba(22, 23, 26, 0.42) 55%, transparent 88%)'
            : 'radial-gradient(ellipse 58% 72% at 24% 48%, rgba(244, 245, 247, 0.86) 0%, rgba(244, 245, 247, 0.46) 55%, transparent 88%)',
        }}
      />

      {/* Subtle bottom depth vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(to bottom, rgba(22, 23, 26, 0.1) 0%, rgba(9, 9, 11, 0.55) 55%, rgba(9, 9, 11, 0.92) 100%)'
            : 'linear-gradient(to bottom, transparent 0%, rgba(244, 245, 247, 0.6) 65%, rgba(244, 245, 247, 0.92) 100%)',
        }}
      />
    </div>
  );
}

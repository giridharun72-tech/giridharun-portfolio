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

interface SignalNode {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  isLed: boolean;
}

interface IcPad {
  x: number;
  y: number;
  w: number;
  h: number;
  pins: number;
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

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, smoothX: -9999, smoothY: -9999, active: false };

    let paths: TracePath[] = [];
    let packets: DataPacket[] = [];
    let nodes: SignalNode[] = [];
    let ics: IcPad[] = [];

    const buildCircuit = () => {
      const isMobile = width < 768;
      const gridStep = isMobile ? 64 : 52;
      const traceCount = isMobile ? 16 : 34;
      const packetCount = isMobile ? 14 : 28;
      const nodeCount = isMobile ? 14 : 28;
      const icCount = isMobile ? 3 : 6;

      paths = [];
      packets = [];
      nodes = [];
      ics = [];

      const cols = Math.max(4, Math.floor(width / gridStep));
      const rows = Math.max(4, Math.floor(height / gridStep));

      for (let i = 0; i < traceCount; i++) {
        const segments: TraceSegment[] = [];
        let gx = Math.floor(Math.random() * cols) * gridStep;
        let gy = Math.floor(Math.random() * rows) * gridStep;
        let horizontal = Math.random() > 0.5;
        const turns = 2 + Math.floor(Math.random() * 3);

        for (let t = 0; t < turns; t++) {
          const span = (1 + Math.floor(Math.random() * 4)) * gridStep * (Math.random() > 0.5 ? 1 : -1);
          const nx = horizontal ? Math.max(0, Math.min(width, gx + span)) : gx;
          const ny = horizontal ? gy : Math.max(0, Math.min(height, gy + span));
          if (Math.hypot(nx - gx, ny - gy) >= gridStep * 0.5) {
            segments.push({ x1: gx, y1: gy, x2: nx, y2: ny });
            gx = nx;
            gy = ny;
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
            speed: 0.0022 + Math.random() * 0.0032,
            length: 28 + Math.random() * 34,
            dir: Math.random() > 0.5 ? 1 : -1,
          });
        }
      }

      for (let i = 0; i < nodeCount; i++) {
        const bx = (0.5 + Math.floor(Math.random() * (cols - 1))) * gridStep;
        const by = (0.5 + Math.floor(Math.random() * (rows - 1))) * gridStep;
        nodes.push({
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: 0,
          vy: 0,
          radius: Math.random() > 0.65 ? 2.6 : 1.7,
          phase: Math.random() * Math.PI * 2,
          speed: 0.025 + Math.random() * 0.03,
          isLed: Math.random() > 0.45,
        });
      }

      for (let i = 0; i < icCount; i++) {
        const col = Math.max(1, Math.min(cols - 2, Math.floor(Math.random() * cols)));
        const row = Math.max(1, Math.min(rows - 2, Math.floor(Math.random() * rows)));
        const w = (1 + Math.floor(Math.random() * 2)) * 28 + 20;
        const h = (1 + Math.floor(Math.random() * 2)) * 28 + 20;
        ics.push({
          x: col * gridStep - w * 0.5,
          y: row * gridStep - h * 0.5,
          w,
          h,
          pins: 4 + Math.floor(Math.random() * 3),
        });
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

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const render = () => {
      const dark = isDarkRef.current;
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.14;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.14;
      }

      // 1. Subtle interactive radial red spotlight following cursor
      if (mouse.active) {
        const spot = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          0,
          mouse.smoothX,
          mouse.smoothY,
          240
        );
        spot.addColorStop(0, dark ? 'rgba(227, 16, 30, 0.11)' : 'rgba(227, 16, 30, 0.07)');
        spot.addColorStop(0.55, dark ? 'rgba(227, 16, 30, 0.035)' : 'rgba(227, 16, 30, 0.02)');
        spot.addColorStop(1, 'transparent');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Faint Microchip / IC Pad Silhouettes
      for (const ic of ics) {
        const cx = ic.x + ic.w * 0.5;
        const cy = ic.y + ic.h * 0.5;
        const dMouse = mouse.active ? Math.hypot(mouse.smoothX - cx, mouse.smoothY - cy) : 9999;
        const boost = dMouse < 220 ? (1 - dMouse / 220) * 0.18 : 0;

        ctx.strokeStyle =
          boost > 0.02
            ? `rgba(227, 16, 30, ${(dark ? 0.14 : 0.12) + boost})`
            : dark
            ? 'rgba(185, 189, 195, 0.055)'
            : 'rgba(22, 23, 26, 0.06)';
        ctx.lineWidth = 1;
        ctx.strokeRect(ic.x, ic.y, ic.w, ic.h);

        // Pin-1 dot indicator
        ctx.fillStyle = dark ? 'rgba(185, 189, 195, 0.12)' : 'rgba(22, 23, 26, 0.12)';
        ctx.beginPath();
        ctx.arc(ic.x + 6, ic.y + 6, 1.4, 0, Math.PI * 2);
        ctx.fill();

        // IC pins along top & bottom edges
        const pinStep = ic.w / (ic.pins + 1);
        for (let p = 1; p <= ic.pins; p++) {
          const px = ic.x + p * pinStep;
          ctx.beginPath();
          ctx.moveTo(px, ic.y - 5);
          ctx.lineTo(px, ic.y);
          ctx.moveTo(px, ic.y + ic.h);
          ctx.lineTo(px, ic.y + ic.h + 5);
          ctx.stroke();
        }
      }

      // 3. Orthogonal PCB Traces (brighten in Racing Red near cursor)
      for (const path of paths) {
        const dist = mouse.active ? Math.hypot(mouse.smoothX - path.cx, mouse.smoothY - path.cy) : 9999;
        const heat = dist < 240 ? 1 - dist / 240 : 0;

        ctx.beginPath();
        for (const s of path.segments) {
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
        }

        if (heat > 0.05) {
          ctx.strokeStyle = `rgba(227, 16, 30, ${(dark ? 0.08 : 0.07) + heat * 0.34})`;
          ctx.lineWidth = 1 + heat * 0.6;
        } else {
          ctx.strokeStyle = dark
            ? 'rgba(185, 189, 195, 0.07)'
            : 'rgba(22, 23, 26, 0.075)';
          ctx.lineWidth = 0.9;
        }
        ctx.stroke();

        // Solder via pads at trace endpoints
        const start = path.segments[0];
        const end = path.segments[path.segments.length - 1];
        ctx.fillStyle =
          heat > 0.12
            ? `rgba(227, 16, 30, ${0.28 + heat * 0.45})`
            : dark
            ? 'rgba(185, 189, 195, 0.14)'
            : 'rgba(22, 23, 26, 0.14)';
        ctx.beginPath();
        ctx.arc(start.x1, start.y1, 1.8, 0, Math.PI * 2);
        ctx.arc(end.x2, end.y2, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Autonomous Glowing Racing Red Data Packets Traveling Along PCB Traces
      for (const pkt of packets) {
        const path = paths[pkt.pathIdx];
        if (!path || path.totalLen <= 0) continue;

        pkt.progress += pkt.speed * pkt.dir;
        if (pkt.progress > 1) pkt.progress = 0;
        if (pkt.progress < 0) pkt.progress = 1;

        const headDist = pkt.progress * path.totalLen;
        const tailDist = Math.max(0, Math.min(path.totalLen, headDist - pkt.dir * pkt.length));
        const head = pointAtDistance(path, headDist);
        const tail = pointAtDistance(path, tailDist);

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(227, 16, 30, 0)');
        grad.addColorStop(0.65, 'rgba(227, 16, 30, 0.45)');
        grad.addColorStop(1, 'rgba(255, 77, 88, 0.95)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();

        // Crisp glowing signal head
        ctx.fillStyle = 'rgba(255, 95, 105, 0.95)';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Pulsing Hardware / Signal LED Nodes (with subtle magnetic cursor attraction)
      for (const node of nodes) {
        node.phase += node.speed;

        if (mouse.active) {
          const dx = mouse.smoothX - node.x;
          const dy = mouse.smoothY - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            const pull = ((170 - dist) / 170) * 0.45;
            node.vx += (dx / dist) * pull;
            node.vy += (dy / dist) * pull;
          }
        }

        // Spring back toward home coordinate
        node.vx += (node.baseX - node.x) * 0.04;
        node.vy += (node.baseY - node.y) * 0.04;
        node.vx *= 0.86;
        node.vy *= 0.86;
        node.x += node.vx;
        node.y += node.vy;

        const pulse = 0.5 + 0.5 * Math.sin(node.phase);
        if (node.isLed) {
          // Soft LED halo
          ctx.fillStyle = `rgba(227, 16, 30, ${0.08 + pulse * 0.14})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * (2.2 + pulse * 1.1), 0, Math.PI * 2);
          ctx.fill();

          // Core status dot
          ctx.fillStyle = `rgba(227, 16, 30, ${0.4 + pulse * 0.55})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = dark
            ? `rgba(185, 189, 195, ${0.14 + pulse * 0.18})`
            : `rgba(22, 23, 26, ${0.14 + pulse * 0.14})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none transition-colors duration-500 ${
        isDark ? 'bg-[#16171A]' : 'bg-[#F4F5F7]'
      }`}
    >
      {/* Subtle dark crimson radial ambient glow behind Hero */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 75% 60% at 72% 28%, rgba(227, 16, 30, 0.14) 0%, rgba(227, 16, 30, 0.04) 45%, rgba(9, 9, 11, 0.65) 100%)'
            : 'radial-gradient(ellipse 70% 55% at 72% 28%, rgba(227, 16, 30, 0.08) 0%, rgba(244, 245, 247, 0.4) 60%, transparent 100%)',
        }}
      />

      {/* 60 FPS Interactive PCB Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-95" />

      {/* Subtle bottom depth vignette keeping lower sections clean & legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(to bottom, rgba(22, 23, 26, 0.15) 0%, rgba(9, 9, 11, 0.55) 55%, rgba(9, 9, 11, 0.92) 100%)'
            : 'linear-gradient(to bottom, transparent 0%, rgba(244, 245, 247, 0.6) 65%, rgba(244, 245, 247, 0.92) 100%)',
        }}
      />
    </div>
  );
}

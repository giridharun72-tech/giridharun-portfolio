import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, .group, .interactive-hover';

export default function CustomCursor() {
  const { isDark } = useTheme();
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  const isDarkRef = useRef(isDark);
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');

    const checkPointer = () => {
      setEnabled(finePointer.matches && !coarsePointer.matches);
    };

    checkPointer();
    finePointer.addEventListener('change', checkPointer);
    coarsePointer.addEventListener('change', checkPointer);
    return () => {
      finePointer.removeEventListener('change', checkPointer);
      coarsePointer.removeEventListener('change', checkPointer);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let animId = 0;
    let visible = false;
    let isHovered = false;
    let isClicked = false;

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100, size: 30, scale: 1 };
    let dotScale = 1;

    const updateVisibility = (show: boolean) => {
      visible = show;
      if (dotRef.current) dotRef.current.style.opacity = show ? '1' : '0';
      if (ringRef.current) ringRef.current.style.opacity = show ? '1' : '0';
    };

    const positionDot = () => {
      if (!dotRef.current) return;
      dotRef.current.style.transform = `translate3d(${target.x - 3}px, ${target.y - 3}px, 0) scale(${dotScale.toFixed(3)})`;
    };

    const triggerPulseRing = (x: number, y: number) => {
      const pEl = pulseRef.current;
      if (!pEl || reducedMotion) return;

      pEl.getAnimations().forEach((anim) => anim.cancel());
      pEl.style.borderColor = isDarkRef.current ? '#F59E0B' : '#C2410C';
      const baseTransform = `translate3d(${x - 16}px, ${y - 16}px, 0)`;

      pEl.animate(
        [
          { transform: `${baseTransform} scale(0.85)`, opacity: 0.72 },
          { transform: `${baseTransform} scale(1.75)`, opacity: 0 },
        ],
        {
          duration: 210,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      positionDot();

      if (!visible) {
        ring.x = e.clientX;
        ring.y = e.clientY;
        updateVisibility(true);
      }

      const el = e.target as HTMLElement | null;
      isHovered = Boolean(el?.closest(INTERACTIVE_SELECTOR));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isClicked = true;
      target.x = e.clientX;
      target.y = e.clientY;
      triggerPulseRing(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      isClicked = false;
    };

    const onMouseLeave = () => {
      isClicked = false;
      updateVisibility(false);
    };

    const onTouchStart = () => {
      isClicked = false;
      updateVisibility(false);
      setEnabled(false);
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        dotScale = 1;
        ring.scale = 1;
        pulseRef.current?.getAnimations().forEach((anim) => anim.cancel());
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('blur', onPointerUp);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });
    motionQuery.addEventListener('change', onMotionChange);

    const tick = () => {
      ring.x += (target.x - ring.x) * 0.18;
      ring.y += (target.y - ring.y) * 0.18;

      const targetSize = isHovered ? 44 : 30;
      ring.size += (targetSize - ring.size) * 0.22;

      const desiredScale = !reducedMotion && isClicked ? 0.85 : 1;
      ring.scale += (desiredScale - ring.scale) * 0.34;
      dotScale += (desiredScale - dotScale) * 0.38;
      positionDot();

      const rEl = ringRef.current;
      if (rEl) {
        const half = ring.size * 0.5;
        rEl.style.width = `${ring.size}px`;
        rEl.style.height = `${ring.size}px`;
        rEl.style.transform = `translate3d(${ring.x - half}px, ${ring.y - half}px, 0) scale(${ring.scale.toFixed(3)})`;

        if (isHovered || isClicked) {
          rEl.style.borderColor = isDarkRef.current ? '#F59E0B' : '#C2410C';
          rEl.style.backgroundColor = isDarkRef.current
            ? 'rgba(245, 158, 11, 0.12)'
            : 'rgba(194, 65, 12, 0.12)';
          rEl.style.boxShadow = isDarkRef.current
            ? '0 0 14px rgba(245, 158, 11, 0.35)'
            : '0 0 14px rgba(194, 65, 12, 0.28)';
        } else {
          rEl.style.borderColor = isDarkRef.current
            ? 'rgba(185, 189, 195, 0.72)'
            : 'rgba(22, 23, 26, 0.45)';
          rEl.style.backgroundColor = 'transparent';
          rEl.style.boxShadow = 'none';
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchstart', onTouchStart);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[10001] overflow-hidden select-none" aria-hidden="true">
      {/* Instant 6px PCB Copper / Deep Terracotta center pointer */}
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: 'transform' }}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full transition-opacity duration-150 ${
          isDark
            ? 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.85)]'
            : 'bg-[#C2410C] shadow-[0_0_8px_rgba(194,65,12,0.7)]'
        }`}
      />

      {/* Crisp 210ms outer click-pulse ring (scales & fades cleanly on pointerdown) */}
      <div
        ref={pulseRef}
        style={{ opacity: 0, width: 32, height: 32, willChange: 'transform, opacity' }}
        className="fixed top-0 left-0 rounded-full border-[1.5px]"
      />

      {/* Smoothly trailing precision cursor ring */}
      <div
        ref={ringRef}
        style={{
          width: 30,
          height: 30,
          opacity: 0,
          borderColor: isDark ? 'rgba(185, 189, 195, 0.72)' : 'rgba(22, 23, 26, 0.45)',
          willChange: 'transform, width, height',
        }}
        className="fixed top-0 left-0 rounded-full border-[1.5px] transition-[border-color,background-color,opacity] duration-150"
      />
    </div>
  );
}

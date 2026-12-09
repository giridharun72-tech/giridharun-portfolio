import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '../../context/ThemeContext';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .tactile-press-card, .cursor-pointer, .interactive-hover';
const TEXT_INPUT_SELECTOR = 'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable="true"]';

const NIGHT_ACCENT = '#F59E0B';
const DAY_ACCENT = '#DC2626';
const HUD_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const RETICLE_CORNERS = [
  'top-0 left-0 border-t-[1.5px] border-l-[1.5px]',
  'top-0 right-0 border-t-[1.5px] border-r-[1.5px]',
  'bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]',
  'bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]',
] as const;

const SPARK_ANGLES = [45, 135, 225, 315] as const;

export default function CustomCursor() {
  const { isDark } = useTheme();
  const [enabled, setEnabled] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const dotWrapRef = useRef<HTMLDivElement>(null);
  const dotInnerRef = useRef<HTMLSpanElement>(null);
  const outerWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const isDarkRef = useRef(isDark);
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  // Enable strictly on desktop fine-pointer devices with hover and reduced-motion off
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let touchDisabled = false;

    const evaluate = () => {
      const active = pointerQuery.matches && !motionQuery.matches && !touchDisabled;
      setEnabled(active);
      document.documentElement.classList.toggle('custom-cursor-disabled', !active);
    };

    const onTouchStart = () => {
      touchDisabled = true;
      evaluate();
    };

    evaluate();
    pointerQuery.addEventListener('change', evaluate);
    motionQuery.addEventListener('change', evaluate);
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });

    return () => {
      pointerQuery.removeEventListener('change', evaluate);
      motionQuery.removeEventListener('change', evaluate);
      window.removeEventListener('touchstart', onTouchStart);
      document.documentElement.classList.remove('custom-cursor-disabled');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const overlayEl = overlayRef.current;
    let animId = 0;
    let visible = false;
    let mode: 'default' | 'interactive' | 'text' = 'default';
    let isPressed = false;
    let hasMoved = false;

    const pointer = { x: -120, y: -120 };
    const lagged = { x: -120, y: -120 };

    const applyVisualState = () => {
      const dotEl = dotInnerRef.current;
      const ringEl = ringRef.current;
      if (!dotEl || !ringEl) return;

      const color = isDarkRef.current ? NIGHT_ACCENT : DAY_ACCENT;
      const softGlow = isDarkRef.current
        ? '0 0 16px rgba(245, 158, 11, 0.32)'
        : '0 0 14px rgba(220, 38, 38, 0.24)';

      if (mode === 'text') {
        // Vertical subtle text beam, hide outer HUD reticle
        dotEl.style.width = '2px';
        dotEl.style.height = '18px';
        dotEl.style.borderRadius = '2px';
        ringEl.style.opacity = '0';
        ringEl.style.transform = 'scale(0.6)';
        return;
      }

      dotEl.style.width = isPressed ? '3px' : '4px';
      dotEl.style.height = isPressed ? '3px' : '4px';
      dotEl.style.borderRadius = '9999px';

      const diameter = isPressed ? 22 : mode === 'interactive' ? 42 : 28;
      const rot = mode === 'interactive' ? '45deg' : '0deg';
      ringEl.style.opacity = '1';
      ringEl.style.width = `${diameter}px`;
      ringEl.style.height = `${diameter}px`;
      ringEl.style.borderColor =
        mode === 'interactive'
          ? color
          : isDarkRef.current
          ? 'rgba(245, 158, 11, 0.55)'
          : 'rgba(220, 38, 38, 0.55)';
      ringEl.style.boxShadow = mode === 'interactive' ? softGlow : 'none';
      ringEl.style.transform = `rotate(${rot})`;
    };

    const setVisibility = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      const opacity = show ? '1' : '0';
      if (dotWrapRef.current) dotWrapRef.current.style.opacity = opacity;
      if (outerWrapRef.current) outerWrapRef.current.style.opacity = opacity;
    };

    const spawnSignalPulse = (x: number, y: number) => {
      if (!overlayEl) return;

      const color = isDarkRef.current ? NIGHT_ACCENT : DAY_ACCENT;
      const burst = document.createElement('div');
      burst.setAttribute('data-cursor-burst', 'true');
      burst.style.position = 'fixed';
      burst.style.top = '0';
      burst.style.left = '0';
      burst.style.pointerEvents = 'none';
      burst.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      // 1. Expanding thin oscilloscope/sonar ring (scale: 0.4 -> 2.2)
      const sonar = document.createElement('span');
      sonar.style.position = 'absolute';
      sonar.style.top = '0';
      sonar.style.left = '0';
      sonar.style.width = '26px';
      sonar.style.height = '26px';
      sonar.style.borderRadius = '9999px';
      sonar.style.border = `1.5px solid ${color}`;
      sonar.style.willChange = 'transform, opacity';
      burst.appendChild(sonar);

      const ringAnim = sonar.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 0.85 },
          { transform: 'translate(-50%, -50%) scale(2.2)', opacity: 0 },
        ],
        { duration: 380, easing: HUD_EASE, fill: 'forwards' }
      );

      // 2. Four radial micro-sparks along 45deg axes
      SPARK_ANGLES.forEach((angle) => {
        const spark = document.createElement('span');
        spark.style.position = 'absolute';
        spark.style.top = '0';
        spark.style.left = '0';
        spark.style.width = '6px';
        spark.style.height = '1.5px';
        spark.style.borderRadius = '9999px';
        spark.style.backgroundColor = color;
        spark.style.willChange = 'transform, opacity';
        burst.appendChild(spark);

        spark.animate(
          [
            {
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(6px) scaleX(1)`,
              opacity: 0.9,
            },
            {
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(26px) scaleX(0.45)`,
              opacity: 0,
            },
          ],
          { duration: 380, easing: HUD_EASE, fill: 'forwards' }
        );
      });

      overlayEl.appendChild(burst);

      let removed = false;
      const cleanup = () => {
        if (removed) return;
        removed = true;
        window.clearTimeout(fallbackTimer);
        if (burst.parentNode) burst.remove();
      };

      const fallbackTimer = window.setTimeout(cleanup, 420);
      ringAnim.onfinish = cleanup;
      ringAnim.oncancel = cleanup;
    };

    const updateModeFromTarget = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const nextMode: typeof mode = el?.closest(TEXT_INPUT_SELECTOR)
        ? 'text'
        : el?.closest(INTERACTIVE_SELECTOR)
        ? 'interactive'
        : 'default';

      if (nextMode !== mode) {
        mode = nextMode;
        applyVisualState();
      }
    };

    const refreshModeUnderPointer = () => {
      if (!visible) return;
      updateModeFromTarget(document.elementFromPoint(pointer.x, pointer.y));
    };

    const onPointerMove = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!hasMoved) {
        lagged.x = pointer.x;
        lagged.y = pointer.y;
        hasMoved = true;
      }
      if (dotWrapRef.current) {
        dotWrapRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }
      setVisibility(true);
      updateModeFromTarget(e.target);
    };

    const onPressStart = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!hasMoved) {
        lagged.x = pointer.x;
        lagged.y = pointer.y;
        hasMoved = true;
      }
      if (dotWrapRef.current) {
        dotWrapRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }
      setVisibility(true);
      isPressed = true;
      applyVisualState();
      spawnSignalPulse(e.clientX, e.clientY);
    };

    const onPressEnd = () => {
      if (isPressed) {
        isPressed = false;
        applyVisualState();
      }
      requestAnimationFrame(refreshModeUnderPointer);
    };

    const onMouseLeave = () => {
      isPressed = false;
      mode = 'default';
      applyVisualState();
      setVisibility(false);
    };

    const tick = () => {
      if (hasMoved && outerWrapRef.current) {
        const dx = pointer.x - lagged.x;
        const dy = pointer.y - lagged.y;
        if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
          lagged.x += dx * 0.2;
          lagged.y += dy * 0.2;
          outerWrapRef.current.style.transform = `translate3d(${lagged.x}px, ${lagged.y}px, 0) translate(-50%, -50%)`;
        }
      }
      animId = requestAnimationFrame(tick);
    };

    const usePointerEvents = 'PointerEvent' in window;
    const moveEvent = usePointerEvents ? 'pointermove' : 'mousemove';
    const downEvent = usePointerEvents ? 'pointerdown' : 'mousedown';
    const upEvent = usePointerEvents ? 'pointerup' : 'mouseup';

    window.addEventListener(moveEvent, onPointerMove, { passive: true });
    window.addEventListener(downEvent, onPressStart, { passive: true });
    window.addEventListener(upEvent, onPressEnd, { passive: true });
    if (usePointerEvents) {
      window.addEventListener('pointercancel', onPressEnd, { passive: true });
    }
    window.addEventListener('scroll', refreshModeUnderPointer, { passive: true });
    window.addEventListener('blur', onPressEnd);
    document.addEventListener('mouseleave', onMouseLeave);

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener(moveEvent, onPointerMove);
      window.removeEventListener(downEvent, onPressStart);
      window.removeEventListener(upEvent, onPressEnd);
      if (usePointerEvents) {
        window.removeEventListener('pointercancel', onPressEnd);
      }
      window.removeEventListener('scroll', refreshModeUnderPointer);
      window.removeEventListener('blur', onPressEnd);
      document.removeEventListener('mouseleave', onMouseLeave);
      overlayEl?.querySelectorAll('[data-cursor-burst]').forEach((node) => node.remove());
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') return null;

  const accentColor = isDark ? NIGHT_ACCENT : DAY_ACCENT;
  const cornerAccent = isDark ? 'border-[#FBBF24]' : 'border-[#DC2626]';

  return createPortal(
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Layer 1: Instant 4px Center Precision Dot / Text Beam */}
      <div
        ref={dotWrapRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          opacity: 0,
          transform: 'translate3d(-120px, -120px, 0) translate(-50%, -50%)',
          willChange: 'transform',
        }}
        className="pointer-events-none transition-opacity duration-150"
      >
        <span
          ref={dotInnerRef}
          style={{
            display: 'block',
            width: '4px',
            height: '4px',
            borderRadius: '9999px',
            backgroundColor: accentColor,
            transition: `width 150ms ${HUD_EASE}, height 150ms ${HUD_EASE}, border-radius 150ms ${HUD_EASE}`,
          }}
        />
      </div>

      {/* Layer 2: Lagging Outer Telemetry Reticle Ring + 4 Corner HUD Brackets */}
      <div
        ref={outerWrapRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          opacity: 0,
          transform: 'translate3d(-120px, -120px, 0) translate(-50%, -50%)',
          willChange: 'transform',
        }}
        className="pointer-events-none flex items-center justify-center transition-opacity duration-150"
      >
        <div
          ref={ringRef}
          style={{
            position: 'relative',
            width: 28,
            height: 28,
            borderRadius: '9999px',
            border: `1px solid ${isDark ? 'rgba(245, 158, 11, 0.55)' : 'rgba(220, 38, 38, 0.55)'}`,
            transition: `width 200ms ${HUD_EASE}, height 200ms ${HUD_EASE}, transform 200ms ${HUD_EASE}, opacity 160ms ease, border-color 180ms ease, box-shadow 200ms ease`,
          }}
        >
          {RETICLE_CORNERS.map((cornerClasses) => (
            <span
              key={cornerClasses}
              className={`pointer-events-none absolute h-1.5 w-1.5 ${cornerClasses} ${cornerAccent}`}
            />
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

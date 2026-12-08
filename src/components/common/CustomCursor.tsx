import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '../../context/ThemeContext';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label[for], .cursor-pointer, .interactive-hover';

const NIGHT_ACCENT = '#F59E0B'; // Amber / Gold
const DAY_ACCENT = '#DC2626'; // Racing Red
const HOVER_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

export default function CustomCursor() {
  const { isDark } = useTheme();
  const [enabled, setEnabled] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ticksRef = useRef<HTMLDivElement>(null);

  const isDarkRef = useRef(isDark);
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  // Enable only on fine-pointer desktop devices with hover and reduced-motion off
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
    let isHovered = false;
    let isClicked = false;
    let dirtyPosition = false;

    const pointer = { x: -100, y: -100 };

    const applyReticleState = () => {
      const ringEl = ringRef.current;
      const ticksEl = ticksRef.current;
      if (!ringEl || !ticksEl) return;

      const diameter = isClicked ? 18 : isHovered ? 36 : 24;
      const timing = isClicked ? '120ms ease-out' : `180ms ${HOVER_EASING}`;

      ringEl.style.transition = `width ${timing}, height ${timing}`;
      ringEl.style.width = `${diameter}px`;
      ringEl.style.height = `${diameter}px`;

      ticksEl.style.transform = isHovered ? 'rotate(45deg)' : 'rotate(0deg)';
    };

    const setVisibility = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      if (reticleRef.current) {
        reticleRef.current.style.opacity = show ? '1' : '0';
      }
    };

    const spawnClickRipple = (x: number, y: number) => {
      if (!overlayEl) return;

      const color = isDarkRef.current ? NIGHT_ACCENT : DAY_ACCENT;
      const ripple = document.createElement('div');
      ripple.setAttribute('data-cursor-ripple', 'true');
      ripple.style.position = 'fixed';
      ripple.style.top = '0';
      ripple.style.left = '0';
      ripple.style.width = '18px';
      ripple.style.height = '18px';
      ripple.style.borderRadius = '9999px';
      ripple.style.border = `1px solid ${color}`;
      ripple.style.backgroundColor = 'transparent';
      ripple.style.boxShadow = 'none';
      ripple.style.pointerEvents = 'none';
      ripple.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ripple.style.willChange = 'width, height, opacity';

      overlayEl.appendChild(ripple);

      const anim = ripple.animate(
        [
          { width: '18px', height: '18px', opacity: 0.9 },
          { width: '42px', height: '42px', opacity: 0 },
        ],
        {
          duration: 220,
          easing: HOVER_EASING,
          fill: 'forwards',
        }
      );

      let removed = false;
      const removeRipple = () => {
        if (removed) return;
        removed = true;
        window.clearTimeout(fallbackTimer);
        if (ripple.parentNode) {
          ripple.remove();
        }
      };

      const fallbackTimer = window.setTimeout(removeRipple, 260);
      anim.onfinish = removeRipple;
      anim.oncancel = removeRipple;
    };

    const updateHoverFromTarget = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const nextHovered = Boolean(el?.closest(INTERACTIVE_SELECTOR));
      if (nextHovered !== isHovered) {
        isHovered = nextHovered;
        applyReticleState();
      }
    };

    const refreshHoverUnderPointer = () => {
      if (!visible) return;
      updateHoverFromTarget(document.elementFromPoint(pointer.x, pointer.y));
    };

    const onPointerMove = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      dirtyPosition = true;
      setVisibility(true);
      updateHoverFromTarget(e.target);
    };

    const onPressStart = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      dirtyPosition = true;
      setVisibility(true);
      isClicked = true;
      applyReticleState();
      spawnClickRipple(e.clientX, e.clientY);
    };

    const onPressEnd = () => {
      if (isClicked) {
        isClicked = false;
        applyReticleState();
      }
      // Refresh hover after modal/DOM transitions settle on click release
      requestAnimationFrame(refreshHoverUnderPointer);
    };

    const onMouseLeave = () => {
      isClicked = false;
      isHovered = false;
      applyReticleState();
      setVisibility(false);
    };

    const tick = () => {
      if (dirtyPosition && reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
        dirtyPosition = false;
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
    window.addEventListener('scroll', refreshHoverUnderPointer, { passive: true });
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
      window.removeEventListener('scroll', refreshHoverUnderPointer);
      window.removeEventListener('blur', onPressEnd);
      document.removeEventListener('mouseleave', onMouseLeave);
      // Clean up any in-flight ripple nodes
      overlayEl?.querySelectorAll('[data-cursor-ripple]').forEach((node) => node.remove());
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') return null;

  const accentColor = isDark ? NIGHT_ACCENT : DAY_ACCENT;

  return createPortal(
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Precision PCB Probe Reticle */}
      <div
        ref={reticleRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
          willChange: 'transform',
        }}
        className="pointer-events-none flex items-center justify-center transition-opacity duration-150"
      >
        {/* Outer ring (24px default -> 36px hover -> 18px click, 1.5px solid stroke, no glow) */}
        <div
          ref={ringRef}
          style={{
            position: 'relative',
            width: 24,
            height: 24,
            borderRadius: '9999px',
            border: `1.5px solid ${accentColor}`,
            backgroundColor: 'transparent',
            boxShadow: 'none',
            transition: `width 180ms ${HOVER_EASING}, height 180ms ${HOVER_EASING}`,
          }}
        >
          {/* 4 inward crosshair ticks at 12, 3, 6, 9 o'clock (3px long, 1.5px stroke), rotating 45deg on hover */}
          <div
            ref={ticksRef}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '9999px',
              transform: 'rotate(0deg)',
              transition: `transform 180ms ${HOVER_EASING}`,
            }}
          >
            {/* 12 o'clock */}
            <span
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '1.5px',
                height: '3px',
                backgroundColor: accentColor,
              }}
            />
            {/* 3 o'clock */}
            <span
              style={{
                position: 'absolute',
                right: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: '3px',
                height: '1.5px',
                backgroundColor: accentColor,
              }}
            />
            {/* 6 o'clock */}
            <span
              style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '1.5px',
                height: '3px',
                backgroundColor: accentColor,
              }}
            />
            {/* 9 o'clock */}
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: '3px',
                height: '1.5px',
                backgroundColor: accentColor,
              }}
            />
          </div>

          {/* Center probe point: 3.5px solid dot */}
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '3.5px',
              height: '3.5px',
              borderRadius: '9999px',
              backgroundColor: accentColor,
              boxShadow: 'none',
            }}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

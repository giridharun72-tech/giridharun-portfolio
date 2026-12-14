import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { ThemeContext, type Theme } from './useTheme';

const THEME_STORAGE_KEY = 'giridharun_portfolio_theme';
const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  return () => {
    themeListeners.delete(callback);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  return saved === 'light' || saved === 'dark' ? saved : 'dark';
}

function getServerThemeSnapshot(): Theme {
  return 'dark';
}

function setStoredTheme(nextTheme: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  themeListeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [shockwave, setShockwave] = useState<{ x: number; y: number; key: number; isDark: boolean } | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = (e?: React.MouseEvent) => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    const x = e ? e.clientX : window.innerWidth / 2;
    const y = e ? e.clientY : window.innerHeight / 2;

    // Trigger visual shockwave energy ripple
    setShockwave({ x, y, key: Date.now(), isDark: nextTheme === 'dark' });

    // Modern View Transitions API with circular clip-path reveal if supported
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    if (doc.startViewTransition) {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        setStoredTheme(nextTheme);
        document.documentElement.classList.toggle('light', nextTheme === 'light');
        document.documentElement.classList.toggle('dark', nextTheme === 'dark');
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    } else {
      setStoredTheme(nextTheme);
      document.documentElement.classList.toggle('light', nextTheme === 'light');
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', toggleTheme }}>
      {children}

      {/* Unique radial shockwave ripple originating from switch button */}
      {shockwave && (
        <span
          key={shockwave.key}
          style={{
            left: shockwave.x,
            top: shockwave.y,
            borderColor: shockwave.isDark ? 'rgba(245, 158, 11, 0.45)' : 'rgba(220, 38, 38, 0.45)',
          }}
          className="pointer-events-none fixed z-[9500] -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full border-2 animate-theme-shockwave"
        />
      )}
    </ThemeContext.Provider>
  );
}

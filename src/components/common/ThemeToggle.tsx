import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => toggleTheme(e)}
      aria-label="Toggle theme"
      title={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 select-none cursor-pointer focus-amber ${
        isDark
          ? 'border-white/10 bg-white/[0.03] text-[#B9BDC3] hover:border-[#F59E0B]/70 hover:text-[#FBBF24] hover:bg-white/[0.06]'
          : 'border-[#16171A]/15 bg-white text-[#C2410C] hover:border-[#C2410C] hover:bg-[#C2410C]/10'
      }`}
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -25, scale: 0.85, opacity: 0.7 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="h-[17px] w-[17px]" strokeWidth={1.85} />
        ) : (
          <Sun className="h-[17px] w-[17px]" strokeWidth={1.85} />
        )}
      </motion.span>
    </button>
  );
}

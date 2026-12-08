import { ArrowLeft, Compass, Radio } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function NotFound() {
  const { isDark } = useTheme();

  return (
    <section className="relative min-h-[78vh] flex items-center justify-center px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-6 font-mono text-[11px] uppercase tracking-[0.16em] ${
            isDark
              ? 'border-[#F59E0B]/30 bg-[#16171A]/85 text-[#FBBF24]'
              : 'border-[#DC2626]/35 bg-white text-[#DC2626] shadow-xs'
          }`}
        >
          <Radio className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span>ERR_404 · UNROUTED TRACE</span>
        </div>

        <h1
          className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 ${
            isDark ? 'text-[#F59E0B]' : 'text-[#DC2626]'
          }`}
        >
          404 — Page Not Found
        </h1>

        <p
          className={`text-[15px] sm:text-[16px] leading-relaxed mb-8 max-w-xl mx-auto ${
            isDark ? 'text-zinc-300' : 'text-[#374151]'
          }`}
        >
          The requested route could not be resolved on Giridharun S&apos;s engineering portfolio.
          Return to the main overview or jump directly to a portfolio section below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-3 text-[13px] font-bold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 focus-amber cta-lift ${
              isDark
                ? 'bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24]'
                : 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
            }`}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>Back to Portfolio</span>
          </a>

          <a
            href="/#projects"
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-3 text-[13px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 focus-amber ${
              isDark
                ? 'border-white/15 bg-[#16171A]/80 text-zinc-200 hover:border-[#F59E0B]/75 hover:text-[#FBBF24]'
                : 'border-[#111827]/15 bg-white text-[#111827] hover:border-[#DC2626] hover:text-[#DC2626]'
            }`}
          >
            <Compass className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>View Projects</span>
          </a>

          <a
            href="/#contact"
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-3 text-[13px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 focus-amber ${
              isDark
                ? 'border-white/15 bg-[#16171A]/80 text-zinc-200 hover:border-[#F59E0B]/75 hover:text-[#FBBF24]'
                : 'border-[#111827]/15 bg-white text-[#111827] hover:border-[#DC2626] hover:text-[#DC2626]'
            }`}
          >
            <span>Contact</span>
          </a>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, FileText } from 'lucide-react';
import { openResumeModal } from './common/resumeEvents';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import { useTheme } from '../context/useTheme';
import { STUDIO_EASE, VIEWPORT_CONFIG } from './common/sectionMotion';

export default function HireMeCta() {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <section id="hire-me" className="relative py-28 md:py-36 px-6 overflow-hidden">
      {/* Top Ultra-Thin Horizontal Copper Signal Line + Traveling Pulse */}
      <div
        aria-hidden="true"
        className={`pointer-events-none relative max-w-5xl mx-auto h-px mb-14 md:mb-16 overflow-hidden bg-gradient-to-r from-transparent to-transparent ${
          isDark ? 'via-[#F59E0B]/45' : 'via-[#DC2626]/35'
        }`}
      >
        <div className="animate-signal-trace absolute inset-0 w-full will-change-transform">
          <span
            className={`block h-px w-28 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? 'via-[#FBBF24]' : 'via-[#DC2626]'
            }`}
          />
        </div>
      </div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: STUDIO_EASE }}
        className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center"
      >
        {/* Top Availability Status Pill */}
        <div
          className={`real-glass-card inline-flex items-center rounded-full px-4 py-1.5 mb-7 ${
            isDark ? 'text-zinc-200' : 'text-[#374151]'
          }`}
        >
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
            STATUS: AVAILABLE FOR INTERNSHIPS &amp; CORE ECE ROLES
          </span>
        </div>

        {/* Kicker */}
        <p
          className={`text-base sm:text-xl font-semibold tracking-tight mb-3 ${
            isDark ? 'text-[#F4F4F5]' : 'text-[#111827]'
          }`}
        >
          Ready to Engineer?
        </p>

        {/* Massive Kinetic Copper-to-ENIG Gold / Racing Red Display Headline */}
        <div className="relative inline-block group mb-6">
          <h2 className="relative animate-enig-shimmer text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none select-none transition-transform duration-300 group-hover:scale-[1.02]">
            HIRE GIRIDHARUN
          </h2>
        </div>

        {/* Concise Subtitle */}
        <p
          className={`text-[14px] sm:text-[16px] leading-relaxed max-w-2xl mb-10 ${
            isDark ? 'text-zinc-300' : 'text-[#374151]'
          }`}
        >
          Embedded Systems / IoT / Analog &amp; PCB Design. Open to internships, R&amp;D
          collaborations, and hardware roles.
        </p>

        {/* Open Floating Interactive CTA Row */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Primary Magnetic "HIRE ME ->" Button */}
          <div className="relative inline-flex items-center justify-center">
            <MagneticButton
              onClick={handleScrollToContact}
              wrapperClassName="cta-lift"
              className={`rounded-full px-8 py-4 text-[14px] sm:text-[15px] font-bold transition-all duration-300 cursor-pointer ${
                isDark
                  ? 'bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] hover:shadow-[0_0_36px_rgba(245,158,11,0.45)]'
                  : 'bg-[#DC2626] text-white hover:bg-[#B91C1C] hover:shadow-[0_8px_28px_rgba(220,38,38,0.35)]'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2 tracking-wide">
                HIRE ME
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </MagneticButton>
          </div>

          {/* Secondary Glass Pill: Copy Email */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`real-glass-card inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
              copied
                ? isDark
                  ? '!border-[#F59E0B]/70 bg-[#F59E0B]/15 text-[#FBBF24] shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                  : '!border-[#DC2626]/70 text-[#DC2626]'
                : isDark
                ? 'text-zinc-200 hover:text-[#FBBF24] hover:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                : 'text-[#111827] hover:text-[#DC2626]'
            }`}
          >
            {copied ? (
              <>
                <Check className={`h-4 w-4 ${isDark ? 'text-[#FBBF24]' : 'text-[#DC2626]'}`} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          {/* Secondary Glass Pill: View Resume */}
          <MagneticButton
            onClick={openResumeModal}
            ariaLabel="View Resume"
            className={`real-glass-card rounded-full px-5 py-3.5 text-[13px] font-medium transition-all duration-300 ${
              isDark
                ? 'text-zinc-200 hover:text-[#FBBF24] hover:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                : 'text-[#111827] hover:text-[#DC2626]'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              View Resume
            </span>
          </MagneticButton>
        </div>
      </motion.div>

      {/* Bottom Ultra-Thin Horizontal Copper Signal Line + Traveling Pulse */}
      <div
        aria-hidden="true"
        className={`pointer-events-none relative max-w-5xl mx-auto h-px mt-14 md:mt-16 overflow-hidden bg-gradient-to-r from-transparent to-transparent ${
          isDark ? 'via-[#F59E0B]/45' : 'via-[#DC2626]/35'
        }`}
      >
        <div className="animate-signal-trace-reverse absolute inset-0 w-full will-change-transform">
          <span
            className={`block h-px w-28 bg-gradient-to-r from-transparent to-transparent ${
              isDark
                ? 'via-[#FBBF24] shadow-[0_0_12px_rgba(251,191,36,0.9)]'
                : 'via-[#DC2626] shadow-[0_0_10px_rgba(220,38,38,0.5)]'
            }`}
          />
        </div>
      </div>
    </section>
  );
}

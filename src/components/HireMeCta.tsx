import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import { useTheme } from '../context/ThemeContext';
import { STUDIO_EASE, VIEWPORT_CONFIG } from './common/SectionTransition';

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
          isDark ? 'via-[#F59E0B]/45' : 'via-[#C2410C]/35'
        }`}
      >
        <div className="animate-signal-trace absolute inset-0 w-full will-change-transform">
          <span
            className={`block h-px w-28 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? 'via-[#FBBF24]' : 'via-[#C2410C]'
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
          className={`inline-flex items-center rounded-full px-4 py-1.5 mb-7 backdrop-blur-md ${
            isDark
              ? 'bg-[#16171A]/70 text-[#B9BDC3] ring-1 ring-[#F59E0B]/30'
              : 'bg-white text-[#3F3F46] ring-1 ring-[#16171A]/12 shadow-xs'
          }`}
        >
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
            STATUS: AVAILABLE FOR INTERNSHIPS &amp; CORE ECE ROLES
          </span>
        </div>

        {/* Kicker */}
        <p
          className={`text-base sm:text-xl font-semibold tracking-tight mb-3 ${
            isDark ? 'text-[#F4F4F5]' : 'text-[#16171A]'
          }`}
        >
          Ready to Engineer?
        </p>

        {/* Massive Kinetic Copper-to-ENIG Gold / Terracotta Display Headline */}
        <div className="relative inline-block group mb-6">
          <h2 className="relative animate-enig-shimmer text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none select-none transition-transform duration-300 group-hover:scale-[1.02]">
            HIRE GIRIDHARUN
          </h2>
        </div>

        {/* Concise Subtitle */}
        <p
          className={`text-[14px] sm:text-[16px] leading-relaxed max-w-2xl mb-10 ${
            isDark ? 'text-[#B9BDC3]' : 'text-[#3F3F46]'
          }`}
        >
          Embedded Systems · IoT · Analog &amp; PCB Design — Open to internships, R&amp;D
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
                  : 'bg-[#C2410C] text-white hover:bg-[#9A3412] hover:shadow-[0_8px_28px_rgba(194,65,12,0.35)]'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2 tracking-wide">
                HIRE ME
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </MagneticButton>
          </div>

          {/* Secondary Borderless Glass Pill: Copy Email */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-medium backdrop-blur-md transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
              copied
                ? isDark
                  ? 'bg-[#F59E0B]/15 text-[#FBBF24] ring-1 ring-[#FBBF24]/70 shadow-[0_0_24px_rgba(245,158,11,0.3)]'
                  : 'bg-[#C2410C]/10 text-[#C2410C] ring-1 ring-[#C2410C]/70'
                : isDark
                ? 'bg-white/[0.04] text-[#B9BDC3] ring-1 ring-white/10 hover:bg-white/[0.07] hover:text-[#F4F4F5] hover:ring-[#F59E0B]/70 hover:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                : 'bg-white text-[#16171A] ring-1 ring-[#16171A]/12 hover:text-[#C2410C] hover:ring-[#C2410C] shadow-xs'
            }`}
          >
            {copied ? (
              <>
                <Check className={`h-4 w-4 ${isDark ? 'text-[#FBBF24]' : 'text-[#C2410C]'}`} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          {/* Secondary Borderless Glass Pill: Download Resume */}
          <MagneticButton
            href="/assets/giridharun_resume.pdf"
            download="Giridharun_S_Resume.pdf"
            className={`rounded-full px-5 py-3.5 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
              isDark
                ? 'bg-white/[0.04] text-[#B9BDC3] ring-1 ring-white/10 hover:bg-white/[0.07] hover:text-[#F4F4F5] hover:ring-[#F59E0B]/70 hover:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                : 'bg-white text-[#16171A] ring-1 ring-[#16171A]/12 hover:text-[#C2410C] hover:ring-[#C2410C] shadow-xs'
            }`}
          >
            <span className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Download Resume
            </span>
          </MagneticButton>
        </div>
      </motion.div>

      {/* Bottom Ultra-Thin Horizontal Copper Signal Line + Traveling Pulse */}
      <div
        aria-hidden="true"
        className={`pointer-events-none relative max-w-5xl mx-auto h-px mt-14 md:mt-16 overflow-hidden bg-gradient-to-r from-transparent to-transparent ${
          isDark ? 'via-[#F59E0B]/45' : 'via-[#C2410C]/35'
        }`}
      >
        <div className="animate-signal-trace-reverse absolute inset-0 w-full will-change-transform">
          <span
            className={`block h-px w-28 bg-gradient-to-r from-transparent to-transparent ${
              isDark
                ? 'via-[#FBBF24] shadow-[0_0_12px_rgba(251,191,36,0.9)]'
                : 'via-[#C2410C] shadow-[0_0_10px_rgba(194,65,12,0.5)]'
            }`}
          />
        </div>
      </div>
    </section>
  );
}

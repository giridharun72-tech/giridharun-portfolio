import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import { useTheme } from '../context/ThemeContext';

export default function HireMeCta() {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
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
      {/* Soft Expansive Radial Copper-Amber / Terracotta Ambient Aura */}
      <div
        aria-hidden="true"
        className={`animate-aura-breath pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[620px] md:w-[820px] h-[260px] sm:h-[340px] rounded-full blur-[120px] will-change-transform ${
          isDark ? 'bg-[#F59E0B]/15' : 'bg-[#C2410C]/10'
        }`}
      />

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
              isDark
                ? 'via-[#FBBF24] shadow-[0_0_12px_rgba(251,191,36,0.9)]'
                : 'via-[#C2410C] shadow-[0_0_10px_rgba(194,65,12,0.5)]'
            }`}
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center"
      >
        {/* Top Availability Status Pill */}
        <div
          className={`inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 mb-7 backdrop-blur-md ${
            isDark
              ? 'bg-[#16171A]/70 text-[#B9BDC3] ring-1 ring-[#F59E0B]/30'
              : 'bg-white text-[#3F3F46] ring-1 ring-[#16171A]/12 shadow-xs'
          }`}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isDark ? 'bg-[#FBBF24]' : 'bg-[#C2410C]'
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isDark ? 'bg-[#F59E0B]' : 'bg-[#C2410C]'
              }`}
            />
          </span>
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
          {/* Synchronized GPU Breathing Glow Layer */}
          <span
            aria-hidden="true"
            className={`animate-aura-breath pointer-events-none absolute inset-0 text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none blur-2xl select-none transition-all duration-500 ${
              isDark
                ? 'text-[#F59E0B]/35 group-hover:text-[#FBBF24]/55'
                : 'text-[#C2410C]/20 group-hover:text-[#C2410C]/35'
            }`}
          >
            HIRE GIRIDHARUN
          </span>

          <h2
            className={`relative animate-enig-shimmer text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none select-none transition-transform duration-300 group-hover:scale-[1.02] ${
              isDark
                ? 'drop-shadow-[0_0_24px_rgba(245,158,11,0.35)] group-hover:drop-shadow-[0_0_40px_rgba(251,191,36,0.6)]'
                : ''
            }`}
          >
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
          {/* Primary Magnetic "HIRE ME ->" Button with Breathing Halo + Gloss Sweep */}
          <div className="relative inline-flex items-center justify-center">
            <span
              aria-hidden="true"
              className={`animate-aura-breath pointer-events-none absolute -inset-1 rounded-full blur-lg will-change-transform ${
                isDark ? 'bg-[#F59E0B]/40' : 'bg-[#C2410C]/20'
              }`}
            />
            <MagneticButton
              onClick={handleScrollToContact}
              className={`relative rounded-full px-8 py-4 text-[14px] sm:text-[15px] font-bold transition-all duration-300 cursor-pointer ${
                isDark
                  ? 'bg-[#F59E0B] text-[#16171A] shadow-[0_0_28px_rgba(245,158,11,0.45)] hover:bg-[#FBBF24] hover:shadow-[0_0_44px_rgba(251,191,36,0.7)]'
                  : 'bg-[#C2410C] text-white shadow-[0_4px_18px_rgba(194,65,12,0.3)] hover:bg-[#9A3412] hover:shadow-[0_8px_28px_rgba(194,65,12,0.42)]'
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
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-medium backdrop-blur-md transition-all duration-300 cursor-pointer focus-amber ${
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

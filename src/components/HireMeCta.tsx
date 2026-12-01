import { useRef, useState } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import { useTheme } from '../context/ThemeContext';

export default function HireMeCta() {
  const { isDark } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(217, 119, 6, 0.1)'
  }, ${isDark ? 'rgba(217, 119, 6, 0.05)' : 'rgba(245, 158, 11, 0.03)'} 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-500);
    mouseY.set(-500);
  };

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
    <section id="hire-me" className="relative py-16 md:py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative max-w-5xl mx-auto group"
      >
        {/* Outer Warm Copper Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-90 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(217, 119, 6, 0.28) 0%, rgba(245, 158, 11, 0.1) 55%, transparent 80%)',
          }}
        />

        {/* Animated Conic-Gradient Energized PCB Bus Border */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative rounded-3xl p-[1.5px] overflow-hidden shadow-2xl ${
            isDark
              ? 'bg-white/[0.08] shadow-[0_20px_70px_rgba(0,0,0,0.75)]'
              : 'bg-black/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.08)]'
          }`}
        >
          {/* Rotating Copper-Gold Conic Gradient Layer */}
          <div
            aria-hidden="true"
            className="animate-pcb-border pointer-events-none absolute -inset-[120%] opacity-90"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(217, 119, 6, 0.35) 35deg, #F59E0B 75deg, #FBBF24 105deg, transparent 155deg, transparent 215deg, rgba(217, 119, 6, 0.35) 255deg, #F59E0B 295deg, #FBBF24 320deg, transparent 360deg)',
            }}
          />

          {/* Inner Carbon Black Glass Container */}
          <div
            className={`relative rounded-[calc(1.5rem-1.5px)] overflow-hidden px-6 py-12 sm:px-10 sm:py-16 md:py-20 text-center backdrop-blur-xl transition-colors ${
              isDark ? 'bg-[#16171A]/95' : 'bg-[#F8F9FA]/95'
            }`}
          >
            {/* Interactive Mouse-Tracking Radial Amber Glow */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: spotlight }}
            />

            {/* Subtle Internal Circuit Micro-Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(185,189,195,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(185,189,195,0.45) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              {/* Top Status Badge */}
              <div
                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 mb-7 backdrop-blur-md ${
                  isDark
                    ? 'border-[#F59E0B]/35 bg-[#09090B]/70 text-[#B9BDC3]'
                    : 'border-[#D97706]/35 bg-white/85 text-zinc-700 shadow-xs'
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FBBF24] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
                  STATUS: AVAILABLE FOR INTERNSHIPS &amp; CORE ECE ROLES
                </span>
              </div>

              {/* Eyebrow Lead */}
              <p
                className={`text-base sm:text-xl font-semibold tracking-tight mb-2 ${
                  isDark ? 'text-[#F4F4F5]' : 'text-zinc-900'
                }`}
              >
                Ready to Engineer?
              </p>

              {/* Massive Kinetic ENIG Shimmer Headline */}
              <h2 className="animate-enig-shimmer text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none mb-5 drop-shadow-[0_0_28px_rgba(245,158,11,0.22)]">
                HIRE ME
              </h2>

              {/* Concise Core Hardware Subtitle */}
              <p
                className={`text-[14px] sm:text-[16px] leading-relaxed max-w-2xl mb-9 ${
                  isDark ? 'text-[#B9BDC3]' : 'text-zinc-700'
                }`}
              >
                Embedded Systems · IoT · Analog &amp; PCB Design — Open to internships, R&amp;D
                collaborations, and hardware roles.
              </p>

              {/* Primary Magnetic "HIRE ME ->" Button + Secondary Quick Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButton
                  onClick={handleScrollToContact}
                  className="rounded-full bg-[#F59E0B] px-8 py-4 text-[14px] sm:text-[15px] font-extrabold text-[#16171A] shadow-[0_0_32px_rgba(245,158,11,0.45)] hover:bg-[#FBBF24] hover:shadow-[0_0_46px_rgba(251,191,36,0.65)] transition-all duration-300 cursor-pointer"
                >
                  {/* Continuous glossy sheen sweep across primary button */}
                  <span
                    aria-hidden="true"
                    className="animate-cta-gloss pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  />
                  <span className="relative z-10 flex items-center gap-2 tracking-wide">
                    HIRE ME
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-[13px] font-medium backdrop-blur-md transition-all duration-300 cursor-pointer ${
                    copied
                      ? isDark
                        ? 'border-[#FBBF24]/70 bg-[#F59E0B]/15 text-[#FBBF24] shadow-[0_0_20px_rgba(245,158,11,0.25)]'
                        : 'border-[#D97706]/70 bg-[#F59E0B]/15 text-[#D97706]'
                      : isDark
                      ? 'border-white/15 bg-[#09090B]/65 text-[#B9BDC3] hover:border-[#F59E0B]/70 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.22)]'
                      : 'border-black/15 bg-white/85 text-zinc-800 hover:border-[#D97706] hover:text-black shadow-xs'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#FBBF24]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <MagneticButton
                  href="/assets/giridharun_resume.pdf"
                  download="Giridharun_S_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-full border px-5 py-3.5 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                    isDark
                      ? 'border-white/15 bg-[#09090B]/65 text-[#B9BDC3] hover:border-[#F59E0B]/70 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.22)]'
                      : 'border-black/15 bg-white/85 text-zinc-800 hover:border-[#D97706] hover:text-black shadow-xs'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Resume
                  </span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

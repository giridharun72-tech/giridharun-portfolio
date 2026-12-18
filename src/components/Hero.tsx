import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FileText, MapPin, Trophy } from 'lucide-react';
import { openResumeModal } from './common/resumeEvents';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import ProfilePortrait from './common/ProfilePortrait';
import { GithubIcon, LinkedinIcon } from './common/Icons';
import { STUDIO_EASE } from './common/sectionMotion';
import { useTheme } from '../context/useTheme';

interface ProofStat {
  id: string;
  label: string;
  hint: string;
  targetId: string;
  targetValue: number;
  format: (value: number) => string;
}

const PROOF_STATS: ProofStat[] = [
  {
    id: 'projects',
    label: 'PROJECTS',
    hint: `${PROJECTS.length}+ Hardware & Software Engineering Projects`,
    targetId: 'projects',
    targetValue: PROJECTS.length,
    format: (v) => `${Math.round(v)}+`,
  },
  {
    id: 'hackathon',
    label: 'HACKATHON WIN',
    hint: "1st Prize — WHIZZHACK'26 National Level Hackathon",
    targetId: 'achievements',
    targetValue: 1,
    format: (v) => (Math.round(v) >= 1 ? '1st' : '0'),
  },
  {
    id: 'cgpa',
    label: 'CGPA',
    hint: '8.18 Cumulative CGPA in B.E. ECE',
    targetId: 'academics',
    targetValue: 8.18,
    format: (v) => v.toFixed(2),
  },
  {
    id: 'certifications',
    label: 'CERTIFICATIONS',
    hint: '4+ Verified Credentials (NPTEL Elite, MATLAB, IoT Intern, ML)',
    targetId: 'certifications',
    targetValue: 4,
    format: (v) => `${Math.round(v)}+`,
  },
];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24, scale: 0.985 } as const,
  animate: { opacity: 1, y: 0, scale: 1 } as const,
  transition: { duration: 0.65, delay, ease: STUDIO_EASE },
});

export default function Hero() {
  const { isDark } = useTheme();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitLift = useTransform(scrollYProgress, [0, 1], [0, -48]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleInternshipPillClick = () => {
    scrollToSection('contact');
    window.dispatchEvent(
      new CustomEvent('portfolio:highlight-target', { detail: { id: 'direct-message' } })
    );
    window.setTimeout(
      () => {
        const input = document.getElementById('contact-name') as HTMLInputElement | null;
        input?.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 50 : 420
    );
  };

  const handleWhizzhackPillClick = () => {
    scrollToSection('achievements');
    window.dispatchEvent(
      new CustomEvent('portfolio:highlight-target', { detail: { id: 'whizzhack-26' } })
    );
  };

  return (
    <section ref={heroRef} id="hero" className="relative min-h-[640px] md:min-h-[760px] md:max-h-[960px] flex items-center">
      <div className="mx-auto w-full max-w-6xl px-6 pt-24 pb-16 md:pt-28 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* ─── Left Column: Split-Screen ECE Narrative & CTAs ─── */}
          <div className="lg:col-span-7 relative z-10 text-left">
            {/* Unboxed Monospace Engineering Status Line */}
            <motion.div {...fade(0.08)} className="mb-4">
              <button
                type="button"
                onClick={handleInternshipPillClick}
                aria-label="Status: Open to Embedded & IoT Internships — Jump to Direct Message form"
                className={`inline-flex items-center text-left font-mono text-[11px] sm:text-[12px] tracking-[0.14em] uppercase cursor-pointer focus-amber transition-colors duration-200 ${
                  isDark
                    ? 'text-[#F59E0B] hover:text-[#FBBF24]'
                    : 'text-[#DC2626] hover:text-[#B91C1C]'
                }`}
              >
                STATUS: OPEN TO EMBEDDED &amp; IOT INTERNSHIPS
              </button>
            </motion.div>

            {/* Hero Display Name */}
            <motion.h1
              {...fade(0.16)}
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight leading-[1.03] mb-5 transition-colors ${
                isDark
                  ? 'text-[#F59E0B]'
                  : 'text-[#DC2626]'
              }`}
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Concise Core ECE & IoT Bio */}
            <motion.p
              {...fade(0.24)}
              className={`text-[15px] md:text-[16px] leading-relaxed mb-8 max-w-xl transition-colors ${
                isDark ? 'text-zinc-200' : 'text-[#374151]'
              }`}
            >
              B.E. Electronics &amp; Communication Engineering student at MKCE, Karur (8.18 CGPA).
              Building end-to-end embedded and IoT systems from analog closed-loop PWM circuits and
              LoRa mine-safety networks to sensor-driven hardware.
            </motion.p>

            {/* Pill CTA Buttons */}
            <motion.div
              {...fade(0.36)}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <MagneticButton
                onClick={openResumeModal}
                ariaLabel="View Resume"
                wrapperClassName="cta-lift"
                className={`min-h-[44px] rounded-full px-6 py-3 text-[13px] font-bold transition-all duration-300 ${
                  isDark
                    ? 'bg-[#F59E0B] text-[#16171A] shadow-[0_0_28px_rgba(245,158,11,0.38)] hover:bg-[#FBBF24] hover:shadow-[0_0_38px_rgba(251,191,36,0.55)]'
                    : 'bg-[#DC2626] text-white shadow-[0_4px_16px_rgba(220,38,38,0.28)] hover:bg-[#B91C1C] hover:shadow-[0_8px_26px_rgba(220,38,38,0.38)]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <FileText className="h-4 w-4 shrink-0" />
                  View Resume
                </span>
              </MagneticButton>

              <MagneticButton
                href="#projects"
                wrapperClassName="cta-lift"
                className={`min-h-[44px] rounded-full border px-5 py-3 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-white/20 bg-white/[0.03] text-zinc-200 hover:border-[#F59E0B]/55 hover:bg-white/[0.06] hover:text-[#FBBF24]'
                    : 'border-black/15 bg-black/[0.02] text-[#111827] hover:border-[#DC2626]/55 hover:bg-black/[0.04] hover:text-[#DC2626]'
                }`}
              >
                <span>See my work</span>
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`min-h-[44px] rounded-full border px-4 py-3 text-[13px] font-medium transition-all duration-300 ${
                  isDark
                    ? 'border-white/12 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:text-[#FBBF24]'
                    : 'border-black/10 bg-black/[0.015] text-[#374151] hover:border-black/25 hover:text-[#DC2626]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <LinkedinIcon className="h-4 w-4 shrink-0" />
                  LinkedIn
                </span>
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`min-h-[44px] rounded-full border px-4 py-3 text-[13px] font-medium transition-all duration-300 ${
                  isDark
                    ? 'border-white/12 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:text-[#FBBF24]'
                    : 'border-black/10 bg-black/[0.015] text-[#374151] hover:border-black/25 hover:text-[#DC2626]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <GithubIcon className="h-4 w-4 shrink-0" />
                  GitHub
                </span>
              </MagneticButton>
            </motion.div>

            {/* Proof of Work Stats Row */}
            <motion.div
              {...fade(0.41)}
              className="grid grid-cols-2 gap-y-4 gap-x-6 sm:flex sm:flex-wrap sm:items-center sm:gap-0 mb-7"
            >
              {PROOF_STATS.map((stat, idx) => (
                <button
                  key={stat.id}
                  type="button"
                  title={stat.hint}
                  aria-label={`${stat.format(stat.targetValue)} ${stat.label} — Jump to section`}
                  onClick={() => scrollToSection(stat.targetId)}
                  className={`group min-h-[44px] flex flex-col items-start justify-center text-left rounded-md py-1 cursor-pointer focus-amber transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 ${
                    idx > 0 ? 'sm:border-l sm:border-[var(--divider-subtle)] sm:pl-6' : ''
                  } ${idx < PROOF_STATS.length - 1 ? 'sm:pr-6' : ''}`}
                >
                  <span
                    className={`text-[28px] sm:text-[30px] font-extrabold tracking-tight leading-none mb-1.5 tabular-nums transition-colors ${
                      isDark
                        ? 'text-[#F59E0B] group-hover:text-[#FBBF24]'
                        : 'text-[#DC2626] group-hover:text-[#B91C1C]'
                    }`}
                  >
                    {stat.format(stat.targetValue)}
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                    {stat.label}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* Highlight & Location Badges */}
            <motion.div
              {...fade(0.44)}
              className="flex flex-wrap items-center gap-3 text-[12px]"
            >
              <button
                type="button"
                onClick={handleWhizzhackPillClick}
                aria-label="WHIZZHACK'26 1st Prize — Jump to Achievements"
                className={`group real-glass-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 cursor-pointer focus-amber transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0 ${
                  isDark
                    ? 'text-[#F4F4F5] shadow-[0_0_16px_rgba(217,119,6,0.12)] hover:border-[#F59E0B]/70 hover:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                    : 'text-[#111827] hover:border-[#DC2626]/65 hover:shadow-[0_6px_20px_rgba(220,38,38,0.2)]'
                }`}
              >
                <Trophy className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-[#F59E0B]' : 'text-[#DC2626]'}`} />
                <span className="font-semibold">WHIZZHACK&apos;26</span>
                <span className={isDark ? 'text-zinc-200' : 'text-[#374151]'}>
                  / 1st Prize (Hardware)
                </span>
              </button>

              <div
                className={`inline-flex items-center gap-1.5 px-2 py-1 ${
                  isDark ? 'text-zinc-300' : 'text-[#374151]'
                }`}
              >
                <MapPin className={`h-3.5 w-3.5 ${isDark ? 'text-[#F59E0B]' : 'text-[#DC2626]'}`} />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </motion.div>
          </div>

          {/* ─── Right Column: Large Featured ECE Portrait Card ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
            style={prefersReducedMotion ? undefined : { y: portraitLift }}
            className="lg:col-span-5 flex justify-center lg:justify-end relative z-10 will-change-transform"
          >
            <ProfilePortrait />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

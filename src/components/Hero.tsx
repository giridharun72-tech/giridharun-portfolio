import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, MapPin, Trophy } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import ProfilePortrait from './common/ProfilePortrait';
import { GithubIcon, LinkedinIcon } from './common/Icons';
import { STUDIO_EASE } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

const HERO_TYPEWRITER_LINES = [
  'Engineering 100% analog closed-loop PWM circuits',
  'Building offline LoRa mine-safety mesh networks',
  'Shipping ESP32 & Java Spring Boot IoT platforms',
] as const;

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
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState<number>(HERO_TYPEWRITER_LINES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentPhrase = HERO_TYPEWRITER_LINES[phraseIdx];
    let delay = isDeleting ? 22 : 38;

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = 1900;
    } else if (isDeleting && charCount === 0) {
      delay = 220;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % HERO_TYPEWRITER_LINES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIdx, prefersReducedMotion]);

  const typedLine = prefersReducedMotion
    ? HERO_TYPEWRITER_LINES[0]
    : HERO_TYPEWRITER_LINES[phraseIdx].slice(0, charCount);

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

  return (
    <section ref={heroRef} id="hero" className="relative min-h-[88vh] md:min-h-screen flex items-center">
      <div className="mx-auto w-full max-w-6xl px-6 pt-24 pb-16 md:pt-28 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* ─── Left Column: Split-Screen ECE Narrative & CTAs ─── */}
          <div className="lg:col-span-7 relative z-10 text-left">
            {/* Status Pill */}
            <motion.div {...fade(0.08)} className="mb-6">
              <div
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-colors ${
                  isDark
                    ? 'border-[#F59E0B]/25 bg-[#16171A]/85 text-[#B9BDC3]'
                    : 'border-[#16171A]/12 bg-white text-[#3F3F46] shadow-xs'
                }`}
              >
                <span className="text-[11px] sm:text-[12px] font-mono tracking-wide">
                  Open to Internships · Embedded Systems · IoT · Core ECE
                </span>
              </div>
            </motion.div>

            {/* Greeting */}
            <motion.p
              {...fade(0.14)}
              className={`font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-semibold mb-2 transition-colors ${
                isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'
              }`}
            >
              Hello, I&apos;m
            </motion.p>

            {/* Hero Display Name */}
            <motion.h1
              {...fade(0.2)}
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight leading-[1.03] mb-5 transition-colors ${
                isDark
                  ? 'text-[#F59E0B] drop-shadow-[0_0_28px_rgba(245,158,11,0.38)]'
                  : 'text-[#C2410C]'
              }`}
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Non-layout-shifting domain-specific typewriter accent */}
            <div
              className={`min-h-[42px] sm:min-h-[24px] mb-3 flex items-start font-mono text-[12px] sm:text-[13px] tracking-wide ${
                isDark ? 'text-[#FBBF24]/90' : 'text-[#C2410C]'
              }`}
              aria-live="off"
            >
              <span>
                <span className="opacity-65 mr-1.5">&gt;</span>
                {typedLine}
                {!prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    className={`inline-block w-[7px] h-[13px] align-middle ml-1 animate-pulse ${
                      isDark ? 'bg-[#F59E0B]' : 'bg-[#C2410C]'
                    }`}
                  />
                )}
              </span>
            </div>

            {/* Concise Core ECE & IoT Bio */}
            <motion.p
              {...fade(0.28)}
              className={`text-[15px] md:text-[16px] leading-relaxed mb-8 max-w-xl transition-colors ${
                isDark ? 'text-[#B9BDC3]' : 'text-[#3F3F46]'
              }`}
            >
              B.E. Electronics &amp; Communication Engineering student at MKCE, Karur (8.18 CGPA).
              Engineering end-to-end embedded and IoT systems—from 100% analog closed-loop PWM
              circuits and offline LoRa mine-safety networks to intelligent sensor-driven hardware
              platforms.
            </motion.p>

            {/* Pill CTA Buttons */}
            <motion.div
              {...fade(0.36)}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <MagneticButton
                href="/assets/giridharun_resume.pdf"
                download="Giridharun_S_Resume.pdf"
                wrapperClassName="cta-lift"
                className={`min-h-[44px] rounded-full px-6 py-3 text-[13px] font-bold transition-all duration-300 ${
                  isDark
                    ? 'bg-[#F59E0B] text-[#16171A] shadow-[0_0_28px_rgba(245,158,11,0.38)] hover:bg-[#FBBF24] hover:shadow-[0_0_38px_rgba(251,191,36,0.55)]'
                    : 'bg-[#C2410C] text-white shadow-[0_4px_16px_rgba(194,65,12,0.25)] hover:bg-[#9A3412] hover:shadow-[0_8px_26px_rgba(194,65,12,0.38)]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4 shrink-0" />
                  Download Resume
                </span>
              </MagneticButton>

              <MagneticButton
                href="#projects"
                wrapperClassName="cta-lift"
                className={`min-h-[44px] rounded-full border-2 px-6 py-3 text-[13px] font-semibold backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-[#F59E0B]/75 bg-transparent text-[#F59E0B] hover:border-[#FBBF24] hover:bg-[#F59E0B]/10 hover:text-[#FBBF24] hover:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                    : 'border-[#C2410C] bg-transparent text-[#C2410C] hover:border-[#9A3412] hover:bg-[#C2410C]/8 hover:text-[#9A3412]'
                }`}
              >
                <span className="flex items-center gap-2">
                  See my work
                  <ArrowDown className="h-4 w-4 shrink-0" />
                </span>
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`min-h-[44px] rounded-full border px-5 py-3 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-white/15 bg-[#16171A]/80 text-[#B9BDC3] hover:border-[#F59E0B]/75 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                    : 'border-[#16171A]/15 bg-white text-[#16171A] hover:border-[#C2410C] hover:text-[#C2410C] shadow-xs'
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
                className={`min-h-[44px] rounded-full border px-5 py-3 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-white/15 bg-[#16171A]/80 text-[#B9BDC3] hover:border-[#F59E0B]/75 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                    : 'border-[#16171A]/15 bg-white text-[#16171A] hover:border-[#C2410C] hover:text-[#C2410C] shadow-xs'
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
                        : 'text-[#C2410C] group-hover:text-[#9A3412]'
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
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 backdrop-blur-sm transition-colors ${
                  isDark
                    ? 'border-[#F59E0B]/35 bg-[#16171A]/85 text-[#F4F4F5] shadow-[0_0_16px_rgba(217,119,6,0.12)]'
                    : 'border-[#16171A]/12 bg-white text-[#16171A] shadow-xs'
                }`}
              >
                <Trophy className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'}`} />
                <span className="font-semibold">WHIZZHACK&apos;26</span>
                <span className={isDark ? 'text-[#B9BDC3]' : 'text-[#3F3F46]'}>
                  · 1st Prize (Hardware)
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 px-2 py-1 ${
                  isDark ? 'text-[#B9BDC3]/80' : 'text-[#3F3F46]'
                }`}
              >
                <MapPin className={`h-3.5 w-3.5 ${isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'}`} />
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

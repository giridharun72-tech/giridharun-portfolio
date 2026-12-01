import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, MapPin, Trophy } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './common/MagneticButton';
import ProfilePortrait from './common/ProfilePortrait';
import { GithubIcon, LinkedinIcon } from './common/Icons';
import { STUDIO_EASE } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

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

  return (
    <section ref={heroRef} id="hero" className="relative min-h-[88vh] md:min-h-screen flex items-center">
      <div className="mx-auto w-full max-w-6xl px-6 pt-24 pb-16 md:pt-28 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* ─── Left Column: Split-Screen ECE Narrative & CTAs ─── */}
          <div className="lg:col-span-7 relative z-10 text-left">
            {/* Status Pill */}
            <motion.div {...fade(0.08)} className="mb-6">
              <div
                className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-colors ${
                  isDark
                    ? 'border-[#F59E0B]/25 bg-[#16171A]/85 text-[#B9BDC3]'
                    : 'border-black/10 bg-white/80 text-zinc-700 shadow-xs'
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
                </span>
                <span className="text-[11px] sm:text-[12px] font-mono tracking-wide">
                  Open to Internships · Embedded Systems · IoT · Core ECE
                </span>
              </div>
            </motion.div>

            {/* Greeting */}
            <motion.p
              {...fade(0.14)}
              className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#F59E0B] font-semibold mb-2"
            >
              Hello, I&apos;m
            </motion.p>

            {/* Hero Display Name */}
            <motion.h1
              {...fade(0.2)}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight leading-[1.03] text-[#F59E0B] mb-5 drop-shadow-[0_0_28px_rgba(245,158,11,0.38)]"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Concise Core ECE & IoT Bio */}
            <motion.p
              {...fade(0.28)}
              className={`text-[15px] md:text-[16px] leading-relaxed mb-8 max-w-xl transition-colors ${
                isDark ? 'text-[#B9BDC3]' : 'text-zinc-700'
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
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <MagneticButton
                href="#projects"
                className="rounded-full bg-[#F59E0B] px-6 py-3 text-[13px] font-bold text-[#16171A] shadow-[0_0_28px_rgba(245,158,11,0.38)] hover:bg-[#FBBF24] hover:shadow-[0_0_38px_rgba(251,191,36,0.55)] transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  See my work
                  <ArrowDown className="h-4 w-4" />
                </span>
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full border px-5 py-3 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-white/15 bg-[#16171A]/80 text-[#B9BDC3] hover:border-[#F59E0B]/75 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                    : 'border-black/15 bg-white/80 text-zinc-800 hover:border-[#D97706] hover:text-black shadow-xs'
                }`}
              >
                <span className="flex items-center gap-2">
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </span>
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full border px-5 py-3 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-white/15 bg-[#16171A]/80 text-[#B9BDC3] hover:border-[#F59E0B]/75 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                    : 'border-black/15 bg-white/80 text-zinc-800 hover:border-[#D97706] hover:text-black shadow-xs'
                }`}
              >
                <span className="flex items-center gap-2">
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </span>
              </MagneticButton>

              <MagneticButton
                href="/assets/giridharun_resume.pdf"
                download="Giridharun_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full border px-5 py-3 text-[13px] font-medium backdrop-blur-md transition-all duration-300 ${
                  isDark
                    ? 'border-white/15 bg-[#16171A]/80 text-[#B9BDC3] hover:border-[#F59E0B]/75 hover:text-[#F4F4F5] hover:shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                    : 'border-black/15 bg-white/80 text-zinc-800 hover:border-[#D97706] hover:text-black shadow-xs'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Resume
                </span>
              </MagneticButton>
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
                    : 'border-[#D97706]/35 bg-white/85 text-zinc-900 shadow-xs'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 text-[#F59E0B] shrink-0" />
                <span className="font-semibold">WHIZZHACK&apos;26</span>
                <span className={isDark ? 'text-[#B9BDC3]' : 'text-zinc-600'}>
                  · 1st Prize (Hardware)
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 px-2 py-1 ${
                  isDark ? 'text-[#B9BDC3]/80' : 'text-zinc-600'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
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

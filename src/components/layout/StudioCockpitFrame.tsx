import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../context/useTheme';
import ThemeToggle from '../common/ThemeToggle';
import DayHardwareBackground from '../common/DayHardwareBackground';
import PcbCircuitBackground from '../PcbCircuitBackground';
import ResumeModal from '../common/ResumeModal';
import { RESUME_OPEN_EVENT } from '../common/resumeEvents';

interface StudioCockpitFrameProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Achievements', href: '/#achievements' },
  { label: 'Academics', href: '/#academics' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export default function StudioCockpitFrame({ children }: StudioCockpitFrameProps) {
  const { isDark } = useTheme();
  const [time, setTime] = useState<string>('');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onOpenResume = () => setResumeOpen(true);
    window.addEventListener(RESUME_OPEN_EVENT, onOpenResume);
    return () => window.removeEventListener(RESUME_OPEN_EVENT, onOpenResume);
  }, []);

  // Scroll progression bar along the frame
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 25 });
  const scaleX = prefersReducedMotion ? scrollYProgress : smoothScaleX;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone: 'Asia/Kolkata',
        }) + ' IST'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const trackedIds = [
      'hero',
      'projects',
      'experience',
      'achievements',
      'academics',
      'certifications',
      'skills',
      'contact',
    ];

    const handleScroll = () => {
      const triggerOffset = 140;
      let current = 'hero';

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          current = id === 'certifications' ? 'academics' : id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`relative min-h-screen p-2 sm:p-3 md:p-5 lg:p-6 transition-colors duration-400 ${
        isDark ? 'bg-[#16171A]' : 'bg-[#F4F4F5]'
      }`}
    >
      {/* ─── Outer Cockpit Bezel Frame ─── */}
      <div
        className={`relative w-full rounded-2xl md:rounded-[28px] lg:rounded-[32px] border overflow-x-clip transition-all duration-400 ${
          isDark
            ? 'border-white/[0.09] shadow-[0_0_50px_rgba(0,0,0,0.8)]'
            : 'border-[#16171A]/12 shadow-[0_12px_45px_rgba(22,23,26,0.06)]'
        }`}
      >
        {/* Top Signal-Trace Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className={`fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] pointer-events-none ${
            isDark
              ? 'bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] shadow-[0_0_12px_rgba(245,158,11,0.85),0_1px_6px_rgba(217,119,6,0.5)]'
              : 'bg-[#DC2626] shadow-[0_0_10px_rgba(220,38,38,0.45)]'
          }`}
        />

        {/* ─── Cockpit Corner HUD Bracket Accents ─── */}
        <div className={`pointer-events-none absolute top-3 left-3 text-[10px] font-mono select-none z-40 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
          ┌ <span className="opacity-60">SYS::01</span>
        </div>
        <div className={`pointer-events-none absolute top-3 right-3 text-[10px] font-mono select-none z-40 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
          <span className="opacity-60">{isDark ? 'HUD::STEALTH' : 'HUD::SOLAR'}</span> ┐
        </div>
        <div className={`pointer-events-none absolute bottom-3 left-3 text-[10px] font-mono select-none z-40 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
          └ <span className="opacity-60">ECE_ENG</span>
        </div>
        <div className={`pointer-events-none absolute bottom-3 right-3 text-[10px] font-mono select-none z-40 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
          <span className="opacity-60">{PERSONAL_INFO.coordinates.split(' ')[0]}</span> ┘
        </div>

        {/* ─── Apple iOS Liquid Glass Floating Navbar ─── */}
        <header className="liquid-glass-nav sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-5xl rounded-full px-4 sm:px-6 transition-all duration-400">
          <div className="relative z-10 flex h-13 md:h-14 w-full items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] gap-2 sm:gap-3">
              {/* Left: Brand Identity */}
              <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 whitespace-nowrap xl:justify-self-start">
                <a href="#" className="inline-flex h-9 items-center group rounded-full cursor-pointer focus-amber">
                  <span className={`text-[13px] sm:text-[14px] font-bold tracking-tight transition-colors ${isDark ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] group-hover:text-[#FBBF24]' : 'text-[#111827] group-hover:text-[#DC2626]'}`}>
                    {PERSONAL_INFO.name}
                  </span>
                </a>
                <span className={`hidden xl:inline-block text-[11px] font-mono border-l pl-3 ${isDark ? 'text-zinc-300 border-white/20' : 'text-[#374151] border-[#111827]/20'}`}>
                  B.E. ECE
                </span>
              </div>

              {/* Center: Liquid Glass Navigation Capsule */}
              <nav
                aria-label="Primary Navigation"
                className={`hidden md:flex h-9 items-center gap-0.5 rounded-full border px-1 transition-colors xl:justify-self-center ${
                  isDark
                    ? 'border-white/14 bg-white/[0.04]'
                    : 'border-[#111827]/14 bg-white/75'
                }`}
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href.replace('/#', '');
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className={`relative whitespace-nowrap rounded-full px-2.5 lg:px-3 py-1 text-[12px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                        isActive
                          ? (isDark ? 'text-[#FBBF24] font-semibold' : 'text-[#DC2626] font-semibold')
                          : (isDark ? 'text-zinc-200 hover:text-[#FBBF24]' : 'text-[#374151] hover:text-[#DC2626]')
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="cockpitActiveNav"
                          className="liquid-glass-pill-active absolute inset-0 rounded-full"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                          }
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </a>
                  );
                })}
              </nav>

              {/* Right: IST Live Clock -> Liquid Specular Resume Pill -> Icon-Only Theme Button */}
              <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 xl:justify-self-end">
                {time && (
                  <div className={`hidden xl:inline-flex h-9 items-center whitespace-nowrap text-[11px] font-mono ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                    {time}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  aria-label="View Resume"
                  className={`hidden sm:inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[12px] font-semibold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber cta-lift ${
                    isDark
                      ? 'border-[#F59E0B]/60 bg-[#F59E0B]/16 text-[#FBBF24] shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_4px_14px_rgba(245,158,11,0.18)] hover:bg-[#F59E0B] hover:text-[#16171A] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_24px_rgba(245,158,11,0.34)]'
                      : 'border-[#DC2626] bg-[#DC2626] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_14px_rgba(220,38,38,0.22)] hover:bg-[#B91C1C] hover:border-[#B91C1C] hover:shadow-[0_6px_18px_rgba(220,38,38,0.32)]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span>Resume</span>
                </button>

                {/* Minimal Icon-Only Theme Toggle at Far Right */}
                <ThemeToggle />

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className={`md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                    isDark
                      ? 'border-white/22 bg-white/[0.08] text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:text-[#FBBF24] hover:bg-white/[0.14]'
                      : 'border-white/75 bg-white/75 text-[#111827] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:text-[#DC2626]'
                  }`}
                  aria-label="Toggle Navigation"
                  aria-expanded={mobileOpen}
                >
                  <div className="w-4 h-3.5 flex flex-col justify-between">
                    <span className={`h-0.5 w-full transition-transform ${isDark ? 'bg-zinc-200' : 'bg-[#111827]'} ${mobileOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
                    <span className={`h-0.5 w-full transition-opacity ${isDark ? 'bg-zinc-200' : 'bg-[#111827]'} ${mobileOpen ? 'opacity-0' : ''}`} />
                    <span className={`h-0.5 w-full transition-transform ${isDark ? 'bg-zinc-200' : 'bg-[#111827]'} ${mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
                  </div>
                </button>
              </div>
          </div>

          {/* Floating Liquid Glass Mobile Drawer */}
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`liquid-glass-nav md:hidden absolute left-0 right-0 top-full mt-2.5 rounded-3xl px-5 py-4 ${
                isDark ? 'text-zinc-200' : 'text-[#111827]'
              }`}
            >
              <div className="relative z-10 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href.replace('/#', '');
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-full px-3.5 py-2 text-[14px] font-medium cursor-pointer focus-amber transition-colors ${
                        isActive
                          ? `liquid-glass-pill-active ${isDark ? 'text-[#FBBF24]' : 'text-[#DC2626]'} font-semibold`
                          : isDark
                          ? 'hover:text-[#FBBF24] hover:bg-white/[0.06]'
                          : 'hover:text-[#DC2626] hover:bg-black/[0.04]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <div className={`mt-2 flex items-center justify-between gap-3 border-t pt-3 ${isDark ? 'border-white/15' : 'border-[#111827]/12'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setResumeOpen(true);
                    }}
                    aria-label="View Resume"
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                      isDark
                        ? 'border-[#F59E0B]/60 bg-[#F59E0B]/16 text-[#FBBF24] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-[#F59E0B] hover:text-[#16171A]'
                        : 'border-[#DC2626] bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                    }`}
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    <span>Resume</span>
                  </button>
                  {time && (
                    <span className={`font-mono text-[11px] ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                      {time}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </header>

        {/* Box-Free Hardware Backgrounds (z-0 above page base, strictly below z-10 content) */}
        <PcbCircuitBackground />
        <DayHardwareBackground />

        {/* ─── Main Viewport Canvas Container ─── */}
        <div className="relative z-10">{children}</div>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

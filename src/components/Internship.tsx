import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle, FileText, Play } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';
import CertificateModal from './common/CertificateModal';
import TiltCard from './common/TiltCard';
import { SectionGlassBacklight } from './common/ModalHudOverlay';
import { GithubIcon } from './common/Icons';
import SectionTransition, { staggerContainerVariants, staggerItemVariants, VIEWPORT_CONFIG } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

export default function Internship() {
  const [showCert, setShowCert] = useState(false);
  const { isDark } = useTheme();

  return (
    <SectionTransition id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">// 02</span>
            <span className="h-px w-6 bg-[var(--accent-amber)]/40" />
            <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">INDUSTRY EXPERIENCE</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}>
            Experience
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
            Professional internship experience in IoT engineering and embedded systems.
          </p>
        </div>

        <div className="relative">
          <SectionGlassBacklight />
          <TiltCard className={`relative z-10 p-6 md:p-8 ${isDark ? 'hover:border-[#F59E0B]/70' : 'hover:border-[#DC2626]/70'}`}>
          <div className="flex items-start gap-4">
            <div
              className={`real-glass-recessed shrink-0 mt-0.5 h-10 w-10 rounded-lg flex items-center justify-center transition-colors ${
                isDark ? 'text-zinc-200' : 'text-[#111827]'
              }`}
              style={{ transform: 'translateZ(20px)' }}
            >
              <Briefcase className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className={`text-[17px] font-semibold mb-1 transition-colors ${
                  isDark ? 'text-zinc-100' : 'text-[#111827]'
                }`}
                style={{ transform: 'translateZ(24px)' }}
              >
                {INTERNSHIP.role}
              </h3>
              <p
                className={`text-[14px] mb-1 font-medium transition-colors ${
                  isDark ? 'text-zinc-300' : 'text-[#374151]'
                }`}
                style={{ transform: 'translateZ(18px)' }}
              >
                {INTERNSHIP.organization}
              </p>
              <p className={`text-[13px] mb-4 ${isDark ? 'text-zinc-400' : 'text-[#374151]'}`}>
                {INTERNSHIP.location} · <span className="font-mono">{INTERNSHIP.period}</span>
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-[13px]" style={{ transform: 'translateZ(16px)' }}>
                <div className="flex items-center gap-1.5">
                  <span className={isDark ? 'text-zinc-400' : 'text-[#374151]'}>Intern ID:</span>
                  <span className={`font-mono font-medium ${isDark ? 'text-zinc-200' : 'text-[#111827]'}`}>
                    {INTERNSHIP.internId}
                  </span>
                </div>
                <span className="text-zinc-400">·</span>
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium ${
                    isDark
                      ? 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]'
                      : 'border-[#DC2626]/35 bg-[#DC2626]/10 text-[#DC2626]'
                  }`}
                >
                  <CheckCircle className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-[#F59E0B]' : 'text-[#DC2626]'}`} />
                  <span>{INTERNSHIP.status}</span>
                </div>
              </div>

              {/* Recognitions */}
              <div className="flex flex-wrap gap-1.5 mb-5" style={{ transform: 'translateZ(20px)' }}>
                {INTERNSHIP.recognitions.map((r) => (
                  <span
                    key={r}
                    className={`real-glass-recessed text-[11px] rounded px-2.5 py-0.5 transition-colors ${
                      isDark ? 'text-zinc-200' : 'text-[#111827]'
                    }`}
                  >
                    {r}
                  </span>
                ))}
              </div>

              {/* Remarks */}
              <p
                className={`text-[13px] leading-relaxed mb-5 italic transition-colors ${
                  isDark ? 'text-zinc-300' : 'text-[#374151]'
                }`}
                style={{ transform: 'translateZ(14px)' }}
              >
                &ldquo;{INTERNSHIP.remarks}&rdquo;
              </p>

              {/* Certificate button */}
              <div className="mb-6" style={{ transform: 'translateZ(22px)' }}>
                <button
                  type="button"
                  onClick={() => setShowCert(true)}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer ${
                    isDark ? 'text-zinc-300 hover:text-[#FBBF24]' : 'text-[#111827] hover:text-[#DC2626] font-semibold'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  View Certificate
                </button>
              </div>

              {/* Internship Code & Deliverables Footer Row */}
              {INTERNSHIP.repos && INTERNSHIP.repos.length > 0 && (
                <div
                  className={`pt-4 border-t transition-colors ${
                    isDark ? 'border-white/[0.08]' : 'border-black/[0.08]'
                  }`}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <span className={`block font-mono text-[11px] tracking-widest uppercase mb-3 ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                    // INTERNSHIP CODE &amp; DELIVERABLES
                  </span>
                  <motion.div
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_CONFIG}
                    className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
                  >
                    {INTERNSHIP.repos.map((repo) => (
                      <motion.div
                        key={repo.label}
                        variants={staggerItemVariants}
                        className={`real-glass-recessed rounded-xl p-4 flex flex-col justify-between gap-3 transition-all duration-200 ${
                          isDark
                            ? 'hover:border-[#F59E0B]/60 hover:bg-white/[0.08] hover:shadow-[0_10px_28px_rgba(245,158,11,0.08)]'
                            : 'hover:border-[#DC2626]/70 hover:bg-black/[0.05]'
                        }`}
                      >
                        {/* Header: Bold task label on left, subtle C++ badge on right */}
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h4
                              className={`text-[13px] font-semibold leading-snug ${
                                isDark ? 'text-zinc-100' : 'text-[#111827]'
                              }`}
                            >
                              {repo.label}
                            </h4>
                            {repo.language && (
                              <span
                                className={`real-glass-recessed shrink-0 font-mono text-[10px] px-2 py-0.5 rounded ${
                                  isDark ? 'text-zinc-200' : 'text-[#111827]'
                                }`}
                              >
                                {repo.language}
                              </span>
                            )}
                          </div>

                          {/* Body: Concise description */}
                          <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                            {repo.description}
                          </p>
                        </div>

                        {/* Action Footer: Two compact links side by side */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`real-glass-recessed inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-mono font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                              isDark
                                ? 'text-zinc-200 hover:border-[#F59E0B]/55 hover:bg-white/[0.09] hover:text-[#FBBF24]'
                                : 'text-[#111827] hover:border-[#DC2626] hover:text-[#DC2626]'
                            }`}
                          >
                            <GithubIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>Code</span>
                          </a>

                          {repo.wokwiUrl && repo.wokwiUrl.trim() !== '' && (
                            <a
                              href={repo.wokwiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-mono font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                                isDark
                                  ? 'bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/40 hover:bg-[#F59E0B] hover:text-[#16171A]'
                                  : 'bg-[#DC2626] text-white border-[#DC2626] hover:bg-[#B91C1C]'
                              }`}
                            >
                              <Play className="h-3 w-3 shrink-0 fill-current" />
                              <span>Wokwi Sim</span>
                            </a>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}
            </div>
          </div>
        </TiltCard>
        </div>
      </div>

      <CertificateModal
        isOpen={showCert}
        onClose={() => setShowCert(false)}
        imageSrc={INTERNSHIP.certificateImage}
        title={`${INTERNSHIP.role} — ${INTERNSHIP.organization}`}
      />
    </SectionTransition>
  );
}

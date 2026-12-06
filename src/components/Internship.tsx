import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle, FileText, Play } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';
import CertificateModal from './common/CertificateModal';
import TiltCard from './common/TiltCard';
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
            isDark ? 'text-white' : 'text-[#16171A]'
          }`}>
            Experience
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-[#3F3F46]'}`}>
            Professional internship experience in IoT engineering and embedded systems.
          </p>
        </div>

        <TiltCard className={`p-6 md:p-8 ${isDark ? 'hover:border-[#F59E0B]/70' : 'hover:border-[#C2410C]/70'}`}>
          <div className="flex items-start gap-4">
            <div
              className={`shrink-0 mt-0.5 h-10 w-10 rounded-lg border flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-white/[0.04] border-white/[0.06] text-zinc-400'
                  : 'bg-black/[0.04] border-black/[0.08] text-zinc-600'
              }`}
              style={{ transform: 'translateZ(20px)' }}
            >
              <Briefcase className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className={`text-[17px] font-semibold mb-1 transition-colors ${
                  isDark ? 'text-zinc-100' : 'text-zinc-950'
                }`}
                style={{ transform: 'translateZ(24px)' }}
              >
                {INTERNSHIP.role}
              </h3>
              <p
                className={`text-[14px] mb-1 font-medium transition-colors ${
                  isDark ? 'text-zinc-400' : 'text-zinc-700'
                }`}
                style={{ transform: 'translateZ(18px)' }}
              >
                {INTERNSHIP.organization}
              </p>
              <p className="text-[13px] text-zinc-500 mb-4">
                {INTERNSHIP.location} · <span className="font-mono">{INTERNSHIP.period}</span>
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-[13px]" style={{ transform: 'translateZ(16px)' }}>
                <div className="flex items-center gap-1.5">
                  <span className="text-zinc-500">Intern ID:</span>
                  <span className={`font-mono font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-800'}`}>
                    {INTERNSHIP.internId}
                  </span>
                </div>
                <span className="text-zinc-400">·</span>
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium ${
                    isDark
                      ? 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]'
                      : 'border-[#C2410C]/35 bg-[#C2410C]/10 text-[#C2410C]'
                  }`}
                >
                  <CheckCircle className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'}`} />
                  <span>{INTERNSHIP.status}</span>
                </div>
              </div>

              {/* Recognitions */}
              <div className="flex flex-wrap gap-1.5 mb-5" style={{ transform: 'translateZ(20px)' }}>
                {INTERNSHIP.recognitions.map((r) => (
                  <span
                    key={r}
                    className={`text-[11px] rounded px-2 py-0.5 border transition-colors ${
                      isDark
                        ? 'text-zinc-400 bg-white/[0.04] border-white/[0.06]'
                        : 'text-zinc-700 bg-black/[0.04] border-black/[0.08]'
                    }`}
                  >
                    {r}
                  </span>
                ))}
              </div>

              {/* Remarks */}
              <p
                className={`text-[13px] leading-relaxed mb-5 italic transition-colors ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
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
                    isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-700 hover:text-black font-semibold'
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
                  <span className="block font-mono text-[11px] tracking-widest text-zinc-500 uppercase mb-3">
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
                        className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all duration-200 ${
                          isDark
                            ? 'bg-[#09090B]/60 border-white/10 hover:border-[#F59E0B]/70 hover:bg-[#09090B]/80 hover:shadow-[0_10px_28px_rgba(245,158,11,0.08)]'
                            : 'bg-[#FAFAFB] border-[#16171A]/12 hover:border-[#C2410C]/70 hover:bg-white shadow-xs hover:shadow-[0_10px_24px_rgba(194,65,12,0.08)]'
                        }`}
                      >
                        {/* Header: Bold task label on left, subtle C++ badge on right */}
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h4
                              className={`text-[13px] font-semibold leading-snug ${
                                isDark ? 'text-zinc-100' : 'text-zinc-950'
                              }`}
                            >
                              {repo.label}
                            </h4>
                            {repo.language && (
                              <span
                                className={`shrink-0 font-mono text-[10px] px-2 py-0.5 rounded border ${
                                  isDark
                                    ? 'border-white/10 bg-white/[0.04] text-zinc-400'
                                    : 'border-black/10 bg-black/[0.03] text-zinc-600'
                                }`}
                              >
                                {repo.language}
                              </span>
                            )}
                          </div>

                          {/* Body: Concise description */}
                          <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                            {repo.description}
                          </p>
                        </div>

                        {/* Action Footer: Two compact links side by side */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-mono font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                              isDark
                                ? 'border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                                : 'border-black/10 bg-black/[0.03] text-zinc-800 hover:border-black/30 hover:bg-black/[0.06] hover:text-black'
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
                                  : 'bg-[#C2410C]/10 text-[#C2410C] border-[#C2410C]/40 hover:bg-[#C2410C] hover:text-white'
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

      <CertificateModal
        isOpen={showCert}
        onClose={() => setShowCert(false)}
        imageSrc={INTERNSHIP.certificateImage}
        title={`${INTERNSHIP.role} — ${INTERNSHIP.organization}`}
      />
    </SectionTransition>
  );
}

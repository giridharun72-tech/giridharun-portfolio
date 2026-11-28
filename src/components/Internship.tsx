import { useState } from 'react';
import { Briefcase, CheckCircle, FileText, ExternalLink } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';
import CertificateModal from './common/CertificateModal';
import TiltCard from './common/TiltCard';
import { GithubIcon } from './common/Icons';
import SectionTransition from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

export default function Internship() {
  const [showCert, setShowCert] = useState(false);
  const { isDark } = useTheme();

  return (
    <SectionTransition id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">// 02</span>
            <span className={`h-px w-6 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
            <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">INDUSTRY EXPERIENCE</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}>
            Experience
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Professional internship experience in IoT engineering and embedded systems.
          </p>
        </div>

        <TiltCard className="p-6 md:p-8">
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
                <div className="inline-flex items-center gap-1.5 text-emerald-500 font-medium">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span className={isDark ? 'text-zinc-300' : 'text-zinc-800'}>{INTERNSHIP.status}</span>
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
                  onClick={() => setShowCert(true)}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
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
                  <div className="flex flex-wrap items-center gap-3">
                    {INTERNSHIP.repos.map((repo) => (
                      <a
                        key={repo.label}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-[12px] font-medium transition-all duration-200 ${
                          isDark
                            ? 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
                            : 'border-black/10 bg-black/[0.03] text-zinc-800 hover:border-black/25 hover:bg-black/[0.06] hover:text-black'
                        }`}
                      >
                        <GithubIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>{repo.label}</span>
                        {repo.language && (
                          <span
                            className={`font-mono text-[10px] px-1.5 py-0.5 rounded border ${
                              isDark
                                ? 'border-white/10 bg-white/[0.04] text-zinc-400'
                                : 'border-black/10 bg-white text-zinc-600'
                            }`}
                          >
                            {repo.language}
                          </span>
                        )}
                        <ExternalLink className="h-3 w-3 opacity-60 shrink-0" />
                      </a>
                    ))}
                  </div>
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

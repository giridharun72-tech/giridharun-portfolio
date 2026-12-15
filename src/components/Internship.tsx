import { useState } from 'react';
import { Briefcase, CheckCircle, FileText, Play } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';
import CertificateModal from './common/CertificateModal';
import TiltCard from './common/TiltCard';
import { SectionGlassBacklight } from './common/ModalHudOverlay';
import { GithubIcon } from './common/Icons';
import SectionTransition from './common/SectionTransition';
import { useTheme } from '../context/useTheme';

export default function Internship() {
  const [showCert, setShowCert] = useState(false);
  const { isDark } = useTheme();

  return (
    <SectionTransition id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">02 / EXPERIENCE</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}>
            Experience
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
            Internship experience in IoT engineering and embedded systems.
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
                {INTERNSHIP.location} / <span className="font-mono">{INTERNSHIP.period}</span>
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-[13px]" style={{ transform: 'translateZ(16px)' }}>
                <div className="flex items-center gap-1.5">
                  <span className={isDark ? 'text-zinc-400' : 'text-[#374151]'}>Intern ID:</span>
                  <span className={`font-mono font-medium ${isDark ? 'text-zinc-200' : 'text-[#111827]'}`}>
                    {INTERNSHIP.internId}
                  </span>
                </div>
                <span className="text-zinc-400">/</span>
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

              {/* Certificate button */}
              <div className="mb-5" style={{ transform: 'translateZ(22px)' }}>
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

              {/* Condensed 3-Bullet Technical Summary + Compact Deliverables Bar */}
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

                  <ul className={`space-y-2 mb-5 text-[13px] leading-relaxed list-disc pl-4 ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                    <li>
                      Implemented ESP32/C++ ADC analog threshold polling (GPIO 34) to drive relay-switched irrigation pumps and hazardous gas alarm outputs (LED on GPIO 23, siren buzzer on GPIO 25).
                    </li>
                    <li>
                      Interfaced DHT22 environmental sensing (GPIO 15) with an I2C 16×2 LCD (GPIO 21/22) and UART serial diagnostics for live telemetry logging.
                    </li>
                    <li>
                      Engineered HC-SR04 ultrasonic proximity detection (GPIO 5/18) with timed relay actuation (GPIO 23) and software anti-flooding interlocks.
                    </li>
                  </ul>

                  <div className="flex flex-wrap items-center gap-2">
                    {INTERNSHIP.repos.map((repo, idx) => (
                      <div
                        key={repo.label}
                        className={`real-glass-recessed inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-mono ${
                          isDark ? 'text-zinc-200' : 'text-[#111827]'
                        }`}
                      >
                        <span className={isDark ? 'text-zinc-400' : 'text-[#374151]'}>
                          T{idx + 1}:
                        </span>
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${repo.label} — GitHub Code`}
                          className={`inline-flex items-center gap-1 font-medium transition-colors cursor-pointer focus-amber ${
                            isDark ? 'text-zinc-200 hover:text-[#FBBF24]' : 'text-[#111827] hover:text-[#DC2626]'
                          }`}
                        >
                          <GithubIcon className="h-3 w-3 shrink-0" />
                          <span>Code</span>
                        </a>
                        {repo.wokwiUrl && repo.wokwiUrl.trim() !== '' && (
                          <>
                            <span className={isDark ? 'text-zinc-600' : 'text-zinc-400'}>/</span>
                            <a
                              href={repo.wokwiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`${repo.label} — Wokwi Simulation`}
                              className={`inline-flex items-center gap-1 font-medium transition-colors cursor-pointer focus-amber ${
                                isDark ? 'text-[#FBBF24] hover:text-white' : 'text-[#DC2626] hover:text-[#991B1B]'
                              }`}
                            >
                              <Play className="h-2.5 w-2.5 shrink-0 fill-current" />
                              <span>Wokwi Sim</span>
                            </a>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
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

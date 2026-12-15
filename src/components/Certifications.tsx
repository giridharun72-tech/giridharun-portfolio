import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { Certification } from '../types';
import CertificateModal from './common/CertificateModal';
import TiltCard from './common/TiltCard';
import { SectionGlassBacklight } from './common/ModalHudOverlay';
import SectionTransition from './common/SectionTransition';
import { staggerContainerVariants, staggerItemVariants, VIEWPORT_CONFIG } from './common/sectionMotion';
import { useTheme } from '../context/useTheme';

interface CertModalData {
  imageSrc?: string;
  pdfUrl?: string;
  verifyUrl?: string;
  title: string;
}

function renderLinkedText(text: string, isDark: boolean) {
  const token = 'olymbia.lovable.app';
  const idx = text.indexOf(token);
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const after = text.slice(idx + token.length);
  return (
    <>
      {before}
      <a
        href="https://olymbia.lovable.app"
        target="_blank"
        rel="noopener noreferrer"
        className={`underline underline-offset-2 transition-colors focus-amber ${
          isDark ? 'text-[#FBBF24] hover:text-white' : 'text-[#DC2626] hover:text-[#991B1B]'
        }`}
      >
        {token}
      </a>
      {after}
    </>
  );
}

function CertCard({
  cert,
  onView,
}: {
  cert: Certification;
  onView: (data: CertModalData) => void;
}) {
  const { isDark } = useTheme();

  return (
    <motion.div variants={staggerItemVariants} className="h-full">
      <TiltCard className={`p-6 h-full flex flex-col justify-between ${isDark ? 'hover:border-[#F59E0B]/70' : 'hover:border-[#DC2626]/70'}`}>
        <div className="flex items-start gap-4">
          <div
            className={`real-glass-recessed shrink-0 mt-0.5 h-10 w-10 rounded-lg flex items-center justify-center transition-colors ${
              isDark ? 'text-zinc-200' : 'text-[#111827]'
            }`}
            style={{ transform: 'translateZ(20px)' }}
          >
            <Award className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3
              className={`text-[15px] font-semibold mb-1 leading-snug transition-colors ${
                isDark ? 'text-zinc-100' : 'text-[#111827]'
              }`}
              style={{ transform: 'translateZ(24px)' }}
            >
              {cert.title}
            </h3>
            <p
              className={`text-[13px] mb-1 font-medium transition-colors ${
                isDark ? 'text-zinc-300' : 'text-[#374151]'
              }`}
              style={{ transform: 'translateZ(18px)' }}
            >
              {cert.issuer}
            </p>
            <p className={`text-[12px] mb-4 font-mono ${isDark ? 'text-zinc-400' : 'text-[#374151]'}`}>{cert.periodOrDate}</p>

            {/* Score / detail */}
            {cert.scoreOrDetails && (
              <p
                className={`text-[13px] mb-3 font-medium transition-colors ${
                  isDark ? 'text-zinc-200' : 'text-[#111827]'
                }`}
                style={{ transform: 'translateZ(16px)' }}
              >
                {renderLinkedText(cert.scoreOrDetails, isDark)}
              </p>
            )}

            {/* Breakdown */}
            {cert.breakdown && cert.breakdown.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-4" style={{ transform: 'translateZ(20px)' }}>
                {cert.breakdown.map((b, i) => (
                  <div
                    key={i}
                    className={`real-glass-recessed text-[12px] rounded-lg px-3 py-1.5 transition-colors ${
                      isDark ? 'text-zinc-200' : 'text-[#374151]'
                    }`}
                  >
                    <span className={`mr-1.5 ${isDark ? 'text-zinc-400' : 'text-[#374151]'}`}>{b.label}:</span>
                    {b.href ? (
                      <a
                        href={b.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 font-mono font-medium underline underline-offset-2 transition-colors focus-amber ${
                          isDark ? 'text-[#FBBF24] hover:text-white' : 'text-[#DC2626] hover:text-[#991B1B]'
                        }`}
                      >
                        <span>{b.value}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      <span className={`font-mono font-medium ${isDark ? 'text-zinc-200' : 'text-[#111827]'}`}>{b.value}</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Credential + View */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 pt-2"
              style={{ transform: 'translateZ(20px)' }}
            >
              {cert.credentialId ? (
                <span className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-[#374151]'}`}>
                  {cert.credentialLabel}: <span className={`font-mono ${isDark ? 'text-zinc-300' : 'text-[#111827]'}`}>{cert.credentialId}</span>
                </span>
              ) : (
                <span />
              )}
              {cert.certificateImage || cert.pdfUrl ? (
                <button
                  type="button"
                  onClick={() =>
                    onView({
                      imageSrc: cert.certificateImage,
                      pdfUrl: cert.pdfUrl,
                      verifyUrl: cert.certificateUrl,
                      title: cert.title,
                    })
                  }
                  className={`inline-flex items-center gap-1 text-[12px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer shrink-0 ${
                    isDark ? 'text-zinc-300 hover:text-[#FBBF24]' : 'text-[#111827] hover:text-[#DC2626] font-semibold'
                  }`}
                >
                  <FileText className="h-3 w-3" /> View Certificate
                </button>
              ) : cert.certificateUrl ? (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-[12px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 shrink-0 ${
                    isDark ? 'text-zinc-300 hover:text-[#FBBF24]' : 'text-[#111827] hover:text-[#DC2626] font-semibold'
                  }`}
                >
                  <FileText className="h-3 w-3" /> View Certificate
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Certifications() {
  const [modal, setModal] = useState<CertModalData | null>(null);
  const { isDark } = useTheme();

  return (
    <SectionTransition id="certifications" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">05 / CERTIFICATIONS</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}>
            Certifications
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
            Credentials in electronic systems design, PCB CAD, machine learning, and MATLAB.
          </p>
        </div>

        <div className="relative">
          <SectionGlassBacklight />
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="relative z-10 grid gap-5 md:grid-cols-2"
          >
            {CERTIFICATIONS.map((c) => (
              <CertCard
                key={c.id}
                cert={c}
                onView={(data) => setModal(data)}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {modal && (
        <CertificateModal
          isOpen
          onClose={() => setModal(null)}
          imageSrc={modal.imageSrc}
          pdfUrl={modal.pdfUrl}
          verifyUrl={modal.verifyUrl}
          title={modal.title}
        />
      )}
    </SectionTransition>
  );
}

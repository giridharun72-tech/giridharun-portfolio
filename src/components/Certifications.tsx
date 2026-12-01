import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, FileText, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { Certification } from '../types';
import CertificateModal from './common/CertificateModal';
import TiltCard from './common/TiltCard';
import SectionTransition, { staggerContainerVariants, staggerItemVariants } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

function CertCard({
  cert,
  onView,
}: {
  cert: Certification;
  onView: (img: string, title: string) => void;
}) {
  const { isDark } = useTheme();

  if (cert.compact) {
    return (
      <motion.div variants={staggerItemVariants} className="md:col-span-2">
        <TiltCard className="px-5 py-3.5 hover:border-[#E3101E]/60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`shrink-0 h-8 w-8 rounded-lg border flex items-center justify-center transition-colors ${
                  isDark
                    ? 'bg-white/[0.04] border-white/[0.06] text-zinc-400'
                    : 'bg-black/[0.04] border-black/[0.08] text-zinc-700'
                }`}
              >
                <Award className="h-4 w-4" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5 min-w-0">
                <h3
                  className={`text-[14px] font-semibold leading-snug transition-colors ${
                    isDark ? 'text-zinc-100' : 'text-zinc-950'
                  }`}
                >
                  {cert.title}
                </h3>
                <span className={`hidden sm:inline text-zinc-600`}>·</span>
                <span className={`text-[13px] transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-700'}`}>
                  {cert.issuer}
                </span>
                <span className={`hidden sm:inline text-zinc-600`}>·</span>
                <span className="text-[12px] text-zinc-500 font-mono">
                  {cert.periodOrDate}
                </span>
              </div>
            </div>

            {cert.certificateUrl && (
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`shrink-0 inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-700 hover:text-black font-semibold'
                }`}
              >
                <ExternalLink className="h-3 w-3" />
                View Certificate
              </a>
            )}
          </div>
        </TiltCard>
      </motion.div>
    );
  }

  return (
    <motion.div variants={staggerItemVariants} className="h-full">
      <TiltCard className="p-6 h-full flex flex-col justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`shrink-0 mt-0.5 h-10 w-10 rounded-lg border flex items-center justify-center transition-colors ${
              isDark
                ? 'bg-white/[0.04] border-white/[0.06] text-zinc-400'
                : 'bg-black/[0.04] border-black/[0.08] text-zinc-700'
            }`}
            style={{ transform: 'translateZ(20px)' }}
          >
            <Award className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3
              className={`text-[15px] font-semibold mb-1 leading-snug transition-colors ${
                isDark ? 'text-zinc-100' : 'text-zinc-950'
              }`}
              style={{ transform: 'translateZ(24px)' }}
            >
              {cert.title}
            </h3>
            <p
              className={`text-[13px] mb-1 font-medium transition-colors ${
                isDark ? 'text-zinc-400' : 'text-zinc-700'
              }`}
              style={{ transform: 'translateZ(18px)' }}
            >
              {cert.issuer}
            </p>
            <p className="text-[12px] text-zinc-500 mb-4 font-mono">{cert.periodOrDate}</p>

            {/* Score / detail */}
            {cert.scoreOrDetails && (
              <p
                className={`text-[13px] mb-3 font-medium transition-colors ${
                  isDark ? 'text-zinc-300' : 'text-zinc-800'
                }`}
                style={{ transform: 'translateZ(16px)' }}
              >
                {cert.scoreOrDetails}
              </p>
            )}

            {/* Breakdown */}
            {cert.breakdown && cert.breakdown.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-4" style={{ transform: 'translateZ(20px)' }}>
                {cert.breakdown.map((b, i) => (
                  <div
                    key={i}
                    className={`text-[12px] rounded-lg border px-3 py-1.5 transition-colors ${
                      isDark
                        ? 'border-white/[0.05] text-zinc-400'
                        : 'border-black/[0.07] text-zinc-600 bg-black/[0.02]'
                    }`}
                  >
                    <span className="text-zinc-500 mr-1.5">{b.label}:</span>
                    <span className={`font-mono font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-900'}`}>{b.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Credential + View */}
            <div
              className="flex items-center justify-between pt-2"
              style={{ transform: 'translateZ(20px)' }}
            >
              {cert.credentialId ? (
                <span className="text-[11px] text-zinc-500">
                  {cert.credentialLabel}: <span className={`font-mono ${isDark ? 'text-zinc-400' : 'text-zinc-700'}`}>{cert.credentialId}</span>
                </span>
              ) : (
                <span />
              )}
              {cert.certificateImage ? (
                <button
                  onClick={() => onView(cert.certificateImage!, cert.title)}
                  className={`inline-flex items-center gap-1 text-[12px] font-medium transition-colors cursor-pointer ${
                    isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-700 hover:text-black font-semibold'
                  }`}
                >
                  <FileText className="h-3 w-3" /> View Certificate
                </button>
              ) : cert.certificateUrl ? (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-[12px] font-medium transition-colors ${
                    isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-700 hover:text-black font-semibold'
                  }`}
                >
                  <ExternalLink className="h-3 w-3" /> View Certificate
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
  const [modal, setModal] = useState<{ img: string; title: string } | null>(null);
  const { isDark } = useTheme();

  return (
    <SectionTransition id="certifications" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[#E3101E] uppercase">// 05</span>
            <span className="h-px w-6 bg-[#E3101E]/40" />
            <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">VERIFIED CREDENTIALS</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}>
            Certifications
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Verified credentials in electronic systems design, PCB CAD, and machine learning.
          </p>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {CERTIFICATIONS.map((c) => (
            <CertCard
              key={c.id}
              cert={c}
              onView={(img, title) => setModal({ img, title })}
            />
          ))}
        </motion.div>
      </div>

      {modal && (
        <CertificateModal
          isOpen
          onClose={() => setModal(null)}
          imageSrc={modal.img}
          title={modal.title}
        />
      )}
    </SectionTransition>
  );
}

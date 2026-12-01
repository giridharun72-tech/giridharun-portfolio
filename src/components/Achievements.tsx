import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Radio,
  Trophy,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import type { Achievement } from '../types';
import CertificateModal from './common/CertificateModal';
import AwardPhotoModal from './common/AwardPhotoModal';
import PdfProofModal from './common/PdfProofModal';
import TiltCard from './common/TiltCard';
import SectionTransition, { staggerContainerVariants, staggerItemVariants } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

const ACHIEVEMENT_ICON_MAP: Record<string, { Icon: LucideIcon; tone: 'gold' | 'amber' }> = {
  'whizzhack-26': { Icon: Trophy, tone: 'gold' },
  'sih-internal': { Icon: Radio, tone: 'amber' },
  'science-sparkathon-26': { Icon: FlaskConical, tone: 'amber' },
  'project-exhibition-26': { Icon: Activity, tone: 'amber' },
  'eminence-association': { Icon: Users, tone: 'amber' },
};

function AchievementCard({
  item,
  onViewCert,
  onViewAwardPhoto,
  onViewNomination,
}: {
  item: Achievement;
  onViewCert: (img: string, title: string) => void;
  onViewAwardPhoto: (img: string, caption: string) => void;
  onViewNomination: (url: string, title: string, downloadName: string) => void;
}) {
  const isWinner = item.id === 'whizzhack-26';
  const { isDark } = useTheme();
  const { Icon, tone } = ACHIEVEMENT_ICON_MAP[item.id] ?? { Icon: Trophy, tone: 'amber' as const };

  const iconBoxStyle =
    tone === 'gold'
      ? isDark
        ? 'bg-[#FBBF24]/12 border-[#FBBF24]/40 text-[#FBBF24]'
        : 'bg-[#FBBF24]/20 border-[#D97706]/45 text-[var(--accent-copper)]'
      : isDark
        ? 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#F59E0B]'
        : 'bg-[#F59E0B]/15 border-[#D97706]/35 text-[var(--accent-copper)]';

  return (
    <motion.div variants={staggerItemVariants} className="h-full">
      <TiltCard
        className={`p-5 h-full flex flex-col justify-between transition-colors ${
          isWinner
            ? 'hover:border-[var(--accent-gold)]/75'
            : 'hover:border-[var(--accent-amber)]/70'
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`shrink-0 mt-0.5 w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${iconBoxStyle}`}
            style={{ transform: 'translateZ(20px)' }}
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
          </div>
          <div className="flex-1 min-w-0">
            {item.highlightPill ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 mb-2.5 font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                  isDark
                    ? 'border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]'
                    : 'border-[#D97706]/50 bg-[#FBBF24]/25 text-[#92400E]'
                }`}
                style={{ transform: 'translateZ(18px)' }}
              >
                {item.highlightPill}
              </span>
            ) : (
              <span
                className={`inline-block text-[11px] font-medium rounded-md px-2 py-0.5 mb-2 border transition-colors ${
                  isDark
                    ? 'text-zinc-400 bg-white/[0.04] border-white/[0.06]'
                    : 'text-zinc-700 bg-black/[0.04] border-black/[0.08]'
                }`}
                style={{ transform: 'translateZ(18px)' }}
              >
                {item.badge}
              </span>
            )}
            <h3
              className={`text-[15px] font-semibold mb-1 leading-snug transition-colors ${
                isDark ? 'text-zinc-100' : 'text-zinc-950'
              }`}
              style={{ transform: 'translateZ(24px)' }}
            >
              {item.title}
            </h3>
            <p className="text-[12px] text-[var(--text-muted)] mb-2">
              {item.organization}
            </p>
            <p
              className={`text-[13px] leading-relaxed mb-3.5 transition-colors ${
                isDark ? 'text-[#B9BDC3]/90' : 'text-zinc-600'
              }`}
              style={{ transform: 'translateZ(14px)' }}
            >
              {item.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1" style={{ transform: 'translateZ(18px)' }}>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {item.date}
              </span>
              {item.awardPhoto && (
                <button
                  type="button"
                  onClick={() =>
                    onViewAwardPhoto(
                      item.awardPhoto!,
                      item.awardPhotoCaption || item.title
                    )
                  }
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200 cursor-pointer focus-amber ${
                    isDark
                      ? 'border-[var(--accent-amber)]/55 bg-[var(--accent-amber)]/10 text-[var(--accent-gold)] hover:border-[var(--accent-gold)] hover:bg-[var(--accent-amber)]/20 hover:shadow-[var(--amber-glow-soft)]'
                      : 'border-[var(--accent-copper)]/60 bg-[var(--accent-amber)]/12 text-[var(--accent-copper)] hover:border-[var(--accent-copper)] hover:bg-[var(--accent-amber)]/22'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span>View Award Photo</span>
                </button>
              )}
              {item.nominationPdfUrl && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onViewNomination(
                        item.nominationPdfUrl!,
                        item.nominationPdfTitle || item.title,
                        item.nominationDownloadName || 'MKCE_SIH2026_Nomination_NEURONEX.pdf'
                      )
                    }
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200 cursor-pointer focus-amber ${
                      isDark
                        ? 'border-[var(--accent-amber)]/55 bg-[var(--accent-amber)]/10 text-[var(--accent-gold)] hover:border-[var(--accent-gold)] hover:bg-[var(--accent-amber)]/20 hover:shadow-[var(--amber-glow-soft)]'
                        : 'border-[var(--accent-copper)]/60 bg-[var(--accent-amber)]/12 text-[var(--accent-copper)] hover:border-[var(--accent-copper)] hover:bg-[var(--accent-amber)]/22'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span>View Nomination Proof</span>
                  </button>
                  <a
                    href={item.nominationPdfUrl}
                    download={item.nominationDownloadName || 'MKCE_SIH2026_Nomination_NEURONEX.pdf'}
                    className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[12px] font-medium transition-colors focus-amber ${
                      isDark
                        ? 'text-[var(--text-muted)] hover:text-[var(--accent-gold)]'
                        : 'text-zinc-600 hover:text-[var(--accent-copper)]'
                    }`}
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span>Download PDF</span>
                  </a>
                </>
              )}
              {(item.certificateImage || item.certificateUrl) && (
                <button
                  type="button"
                  onClick={() =>
                    onViewCert(
                      (item.certificateUrl || item.certificateImage)!,
                      item.certificateTitle || item.title
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[12px] font-medium transition-colors cursor-pointer focus-amber ${
                    isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-700 hover:text-black font-semibold'
                  }`}
                >
                  <FileCheck2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} /> View Certificate
                </button>
              )}
              {item.linkedInPostUrl && (
                <a
                  href={item.linkedInPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[12px] font-medium transition-colors focus-amber ${
                    isDark
                      ? 'text-[var(--text-muted)] hover:text-[var(--accent-gold)]'
                      : 'text-zinc-600 hover:text-[var(--accent-copper)]'
                  }`}
                >
                  <span>Official MKCE Post</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Achievements() {
  const [modal, setModal] = useState<{ img: string; title: string } | null>(null);
  const [awardModal, setAwardModal] = useState<{ img: string; caption: string } | null>(null);
  const [pdfModal, setPdfModal] = useState<{
    url: string;
    title: string;
    downloadName: string;
  } | null>(null);
  const { isDark } = useTheme();

  return (
    <SectionTransition id="achievements" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[#F59E0B] uppercase">// 03</span>
            <span className="h-px w-6 bg-[#F59E0B]/40" />
            <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">HONORS &amp; LEADERSHIP</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}>
            Achievements
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Hackathons, national competitions, and leadership in electronics &amp; embedded systems.
          </p>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {ACHIEVEMENTS.map((a) => (
            <AchievementCard
              key={a.id}
              item={a}
              onViewCert={(img, title) => setModal({ img, title })}
              onViewAwardPhoto={(img, caption) => setAwardModal({ img, caption })}
              onViewNomination={(url, title, downloadName) =>
                setPdfModal({ url, title, downloadName })
              }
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

      <AwardPhotoModal
        isOpen={Boolean(awardModal)}
        onClose={() => setAwardModal(null)}
        imageSrc={awardModal?.img || '/whizzhack-award.jpg'}
        caption={
          awardModal?.caption ||
          'Official Recognition — Dept. of ECE, M. Kumarasamy College of Engineering, Karur'
        }
      />

      <PdfProofModal
        isOpen={Boolean(pdfModal)}
        onClose={() => setPdfModal(null)}
        pdfUrl={pdfModal?.url || '/sih-2026-nomination.pdf'}
        headerTitle={
          pdfModal?.title ||
          'MKCE Internal SIH 2026 Nomination Proof — Team NEURONEX (SIH26025)'
        }
        downloadName={pdfModal?.downloadName || 'MKCE_SIH2026_Nomination_NEURONEX.pdf'}
      />
    </SectionTransition>
  );
}

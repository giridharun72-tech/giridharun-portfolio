import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { ACADEMICS } from '../data/portfolioData';
import TiltCard from './common/TiltCard';
import SectionTransition, { staggerContainerVariants, staggerItemVariants, VIEWPORT_CONFIG } from './common/SectionTransition';
import { SectionGlassBacklight } from './common/ModalHudOverlay';
import { useTheme } from '../context/ThemeContext';

export default function Academics() {
  const { isDark } = useTheme();

  return (
    <SectionTransition id="academics" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">// 04</span>
            <span className="h-px w-6 bg-[var(--accent-amber)]/40" />
            <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">ACADEMIC FOUNDATION</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}>
            Education
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
            Academic background in Electronics &amp; Communication Engineering.
          </p>
        </div>

        <div className="relative">
          <SectionGlassBacklight />
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="relative z-10 space-y-5"
          >
            {ACADEMICS.map((rec, idx) => (
              <motion.div key={idx} variants={staggerItemVariants}>
              <TiltCard className={`p-6 ${isDark ? 'hover:border-[#F59E0B]/70' : 'hover:border-[#DC2626]/70'}`}>
                <div className="flex items-start gap-4">
                  <div
                    className={`real-glass-recessed shrink-0 mt-0.5 h-10 w-10 rounded-lg flex items-center justify-center transition-colors ${
                      isDark ? 'text-zinc-200' : 'text-[#111827]'
                    }`}
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`text-[16px] font-semibold mb-1 transition-colors ${
                        isDark ? 'text-zinc-100' : 'text-[#111827]'
                      }`}
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      {rec.degree}
                    </h3>
                    <p
                      className={`text-[13px] mb-0.5 font-medium transition-colors ${
                        isDark ? 'text-zinc-300' : 'text-[#374151]'
                      }`}
                      style={{ transform: 'translateZ(18px)' }}
                    >
                      {rec.institution}
                    </p>
                    <p className={`text-[12px] mb-4 ${isDark ? 'text-zinc-400' : 'text-[#374151]'}`}>
                      {rec.location} · <span className="font-mono">{rec.durationOrStatus}</span>
                    </p>

                    {/* Scores */}
                    <div className="flex flex-wrap gap-3 mb-4" style={{ transform: 'translateZ(20px)' }}>
                      {rec.scores.map((s, si) => (
                        <div
                          key={si}
                          className={`real-glass-recessed text-[12px] rounded-lg px-3 py-1.5 transition-colors ${
                            s.highlight
                              ? isDark
                                ? 'border-[#F59E0B]/50 text-zinc-100'
                                : 'border-[#DC2626]/45 text-[#111827] font-semibold'
                              : isDark
                              ? 'text-zinc-200'
                              : 'text-[#374151]'
                          }`}
                        >
                          <span className={`mr-1.5 ${isDark ? 'text-zinc-400' : 'text-[#374151]'}`}>{s.label}:</span>
                          <span className="font-mono font-medium">{s.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Details */}
                    {rec.details && rec.details.length > 0 && (
                      <ul className="space-y-1" style={{ transform: 'translateZ(14px)' }}>
                        {rec.details.map((d, di) => (
                          <li
                            key={di}
                            className={`text-[12px] leading-relaxed transition-colors ${
                              isDark ? 'text-zinc-300' : 'text-[#374151]'
                            }`}
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
          </motion.div>
        </div>
      </div>
    </SectionTransition>
  );
}

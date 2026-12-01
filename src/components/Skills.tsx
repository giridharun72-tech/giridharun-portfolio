import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import TiltCard from './common/TiltCard';
import SectionTransition, { staggerContainerVariants, staggerItemVariants } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

const pillContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const pillItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Skills() {
  const { isDark } = useTheme();

  return (
    <SectionTransition id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[#F59E0B] uppercase">// 06</span>
            <span className="h-px w-6 bg-[#F59E0B]/40" />
            <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">TECHNICAL ARSENAL</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}>
            Technical Skills
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Core competencies across hardware, firmware, software, and cloud platforms.
          </p>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={staggerItemVariants}
              className="h-full"
            >
              <TiltCard className="p-6 h-full flex flex-col justify-between hover:border-[#F59E0B]/70">
                <div>
                  <h3
                    className={`text-[15px] font-semibold mb-1 transition-colors ${
                      isDark ? 'text-zinc-100' : 'text-zinc-950'
                    }`}
                    style={{ transform: 'translateZ(24px)' }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className="text-[12px] text-zinc-500 mb-4"
                    style={{ transform: 'translateZ(14px)' }}
                  >
                    {cat.description}
                  </p>
                </div>

                <motion.div
                  variants={pillContainerVariants}
                  className="flex flex-wrap gap-1.5 pt-2 select-none"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {cat.skills.map((s) => (
                    <motion.span
                      key={s.name}
                      variants={pillItemVariants}
                      className={`text-[11px] rounded px-2.5 py-1 select-none cursor-default border transition-colors ${
                        isDark
                          ? 'text-zinc-300 bg-white/[0.04] border-white/[0.06] hover:border-[#F59E0B]/50 hover:text-[#FBBF24]'
                          : 'text-zinc-800 bg-black/[0.03] border-black/[0.08] hover:border-[#D97706]/50 hover:text-black font-medium'
                      }`}
                    >
                      {s.name}
                    </motion.span>
                  ))}
                </motion.div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionTransition>
  );
}

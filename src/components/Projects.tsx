import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from './common/Icons';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import TiltCard from './common/TiltCard';
import ProjectModal from './common/ProjectModal';
import { SectionGlassBacklight } from './common/ModalHudOverlay';
import SectionTransition, { staggerContainerVariants, staggerItemVariants, VIEWPORT_CONFIG } from './common/SectionTransition';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['All', 'Hardware & IoT', 'Analog Electronics', 'Full-Stack & Cloud'] as const;

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const { isDark } = useTheme();
  const githubHref = project.githubUrl || project.githubLink;

  return (
    <motion.div variants={staggerItemVariants} className="h-full">
      <TiltCard
        onClick={() => onSelect(project)}
        className={`p-6 h-full flex flex-col justify-between ${
          isDark ? 'hover:border-[#F59E0B]/70' : 'hover:border-[#C2410C]/70'
        }`}
      >
        <div>
          {/* Badge & Quick Links */}
          <div className="flex items-start justify-between gap-3 mb-4" style={{ transform: 'translateZ(20px)' }}>
            <span
              className={`real-glass-recessed inline-block text-[11px] font-medium rounded-md px-2.5 py-1 leading-tight transition-colors ${
                isDark ? 'text-zinc-300' : 'text-zinc-800'
              }`}
            >
              {project.badge}
            </span>

            {/* Quick Action Icons (Top-Right) */}
            <div className="flex items-center gap-2 shrink-0">
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`p-1.5 rounded-md transition-colors cursor-pointer focus-amber ${
                    isDark
                      ? 'text-zinc-400 hover:text-[#FBBF24] hover:bg-white/10'
                      : 'text-zinc-600 hover:text-[#C2410C] hover:bg-black/5'
                  }`}
                  aria-label="GitHub Repository"
                  title="GitHub Repository"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`p-1.5 rounded-md transition-colors cursor-pointer focus-amber ${
                    isDark
                      ? 'text-zinc-400 hover:text-[#FBBF24] hover:bg-white/10'
                      : 'text-zinc-600 hover:text-[#C2410C] hover:bg-black/5'
                  }`}
                  aria-label="Live Demo"
                  title="Live Demo"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Title */}
          <h3
            className={`text-[16px] font-semibold mb-2 leading-snug transition-colors ${
              isDark ? 'text-zinc-100 group-hover:text-white' : 'text-zinc-950 group-hover:text-black'
            }`}
            style={{ transform: 'translateZ(24px)' }}
          >
            {project.title}
          </h3>

          {/* Summary */}
          <p
            className={`text-[13px] leading-relaxed mb-4 transition-colors ${
              isDark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
            style={{ transform: 'translateZ(14px)' }}
          >
            {project.summary}
          </p>
        </div>

        {/* Stack & Details Trigger Footer */}
        <div className="space-y-4 pt-2">
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5" style={{ transform: 'translateZ(20px)' }}>
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`real-glass-recessed text-[11px] rounded px-2 py-0.5 transition-colors ${
                  isDark
                    ? 'text-zinc-300 group-hover:border-white/20'
                    : 'text-zinc-800 group-hover:border-black/20'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Subtle View Details Action Indicator */}
          <div
            className={`flex items-center justify-between pt-3 border-t text-[12px] font-mono transition-colors ${
              isDark ? 'border-white/[0.06]' : 'border-black/[0.06]'
            }`}
            style={{ transform: 'translateZ(18px)' }}
          >
            <span className={isDark ? 'text-zinc-500' : 'text-zinc-400'}>
              // ECE SPEC
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
              className={`inline-flex items-center gap-1.5 font-medium rounded-md px-1.5 py-0.5 transition-all duration-150 ease-out group-hover:translate-x-1 active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                isDark
                  ? 'text-zinc-300 group-hover:text-[#FBBF24] hover:text-[#FBBF24]'
                  : 'text-zinc-700 group-hover:text-[#C2410C] hover:text-[#C2410C]'
              }`}
            >
              {project.caseStudy ? 'View Case Study' : 'View Details'}
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { isDark } = useTheme();

  const filtered = active === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === active);

  return (
    <SectionTransition id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">// 01</span>
            <span className="h-px w-6 bg-[var(--accent-amber)]/40" />
            <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">ENGINEERING SHOWCASE</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#16171A]'
          }`}>
            Projects
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-[#3F3F46]'}`}>
            End-to-end engineering — from analog circuitry and embedded telemetry to full-stack cloud platforms.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`text-[12px] font-medium rounded-lg px-3.5 py-1.5 border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                active === cat
                  ? isDark
                    ? 'real-glass-recessed-active text-white font-semibold'
                    : 'bg-[#C2410C] text-white border-[#C2410C] hover:bg-[#9A3412] shadow-xs'
                  : isDark
                  ? 'real-glass-recessed text-zinc-300 hover:border-[#E3101E]/55 hover:text-white'
                  : 'real-glass-card text-[#3F3F46] hover:border-[#C2410C] hover:text-[#C2410C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid with Staggered Reveal */}
        <div className="relative">
          <SectionGlassBacklight />
          <motion.div
            key={active}
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="relative z-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} onSelect={setSelectedProject} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </SectionTransition>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from './common/Icons';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import TiltCard from './common/TiltCard';
import ProjectModal from './common/ProjectModal';
import { SectionGlassBacklight } from './common/ModalHudOverlay';
import SectionTransition from './common/SectionTransition';
import { staggerContainerVariants, staggerItemVariants, VIEWPORT_CONFIG } from './common/sectionMotion';
import { useTheme } from '../context/useTheme';

const CATEGORIES = ['All', 'Hardware & IoT', 'Analog Electronics', 'IoT & Web Platforms'] as const;

function shouldContainEvidenceImage(item: NonNullable<Project['media']>[number]): boolean {
  if (item.src.includes('/certificates/')) return true;
  if (/certificate|architecture/i.test(item.label)) return true;
  if (item.width && item.height) {
    return item.width / item.height < 1.25;
  }
  return false;
}

function ProjectEvidenceStrip({
  media,
  projectTitle,
  isCardHovered,
  isDark,
}: {
  media?: Project['media'];
  projectTitle: string;
  isCardHovered: boolean;
  isDark: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const validMedia = (media ?? []).filter(
    (item) => item.type === 'image' && Boolean(item.src) && !failedSrcs[item.src]
  );

  useEffect(() => {
    if (validMedia.length <= 1 || isCardHovered || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 2800);
    return () => window.clearInterval(id);
  }, [validMedia.length, isCardHovered, prefersReducedMotion]);

  if (validMedia.length === 0) return null;

  const activeIndex = tick % validMedia.length;
  const activeItem = validMedia[activeIndex];
  const useContain = shouldContainEvidenceImage(activeItem);

  return (
    <div
      className={`relative h-28 sm:h-32 w-full rounded-lg overflow-hidden border mb-4 transition-colors ${
        isDark
          ? 'border-white/12 bg-[#09090B]/90 group-hover:border-[#F59E0B]/40'
          : useContain
          ? 'border-black/12 bg-zinc-900/90 group-hover:border-[#DC2626]/40'
          : 'border-black/10 bg-zinc-100/90 group-hover:border-[#DC2626]/40'
      }`}
      style={{ transform: 'translateZ(18px)' }}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={activeItem.src}
          src={activeItem.src}
          alt={`${projectTitle} - ${activeItem.label}`}
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeInOut' }}
          onError={() =>
            setFailedSrcs((prev) => (prev[activeItem.src] ? prev : { ...prev, [activeItem.src]: true }))
          }
          className={`absolute inset-0 h-full w-full ${
            useContain ? 'object-contain p-1.5' : 'object-cover'
          } ${activeItem.blueprintInvert ? 'invert' : ''}`}
        />
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-2.5 py-1.5 text-[10px] font-mono text-zinc-100">
        <span className="truncate">{activeItem.label}</span>
        {validMedia.length > 1 && (
          <span className="shrink-0 tabular-nums text-zinc-300">
            {activeIndex + 1}/{validMedia.length}
          </span>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const { isDark } = useTheme();
  const [isCardHovered, setIsCardHovered] = useState(false);
  const githubHref = project.githubUrl || project.githubLink;
  const visibleStack = project.stack.slice(0, 4);
  const hiddenStackCount = project.stack.length - visibleStack.length;

  return (
    <motion.div
      variants={staggerItemVariants}
      className="h-full"
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
    >
      <TiltCard
        onClick={() => onSelect(project)}
        className={`p-6 h-full flex flex-col justify-between ${
          isDark ? 'hover:border-[#F59E0B]/70' : 'hover:border-[#DC2626]/70'
        }`}
      >
        <div>
          {/* Badge & Quick Links */}
          <div className="flex items-start justify-between gap-3 mb-4" style={{ transform: 'translateZ(20px)' }}>
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              {project.featuredLabel && (
                <span
                  className={`inline-block text-[10px] font-mono font-semibold uppercase tracking-wider rounded-md px-2 py-1 leading-tight border ${
                    isDark
                      ? 'border-[#F59E0B]/55 bg-[#F59E0B]/18 text-[#FBBF24]'
                      : 'border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626]'
                  }`}
                >
                  {project.featuredLabel}
                </span>
              )}
              <span
                className={`real-glass-recessed inline-block text-[11px] font-medium rounded-md px-2.5 py-1 leading-tight transition-colors ${
                  isDark ? 'text-zinc-200' : 'text-[#111827]'
                }`}
              >
                {project.badge}
              </span>
            </div>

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
                      ? 'text-zinc-300 hover:text-[#FBBF24] hover:bg-white/10'
                      : 'text-[#374151] hover:text-[#DC2626] hover:bg-black/5'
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
                      ? 'text-zinc-300 hover:text-[#FBBF24] hover:bg-white/10'
                      : 'text-[#374151] hover:text-[#DC2626] hover:bg-black/5'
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
            className={`text-[16px] font-semibold mb-3 leading-snug transition-colors ${
              isDark ? 'text-zinc-100 group-hover:text-white' : 'text-[#111827] group-hover:text-black'
            }`}
            style={{ transform: 'translateZ(24px)' }}
          >
            {project.title}
          </h3>

          {/* Compact Auto-Cycling Evidence Strip */}
          <ProjectEvidenceStrip
            media={project.media}
            projectTitle={project.title}
            isCardHovered={isCardHovered}
            isDark={isDark}
          />

          {/* Summary */}
          <p
            className={`text-[13px] leading-relaxed mb-4 line-clamp-2 transition-colors ${
              isDark ? 'text-zinc-300' : 'text-[#374151]'
            }`}
            style={{ transform: 'translateZ(14px)' }}
          >
            {project.cardSummary || project.summary}
          </p>
        </div>

        {/* Stack & Details Trigger Footer */}
        <div className="space-y-4 pt-2">
          {/* Tech Stack Pills (capped to 4 for scannability; full BOM/stack in Case Study modal) */}
          <div className="flex flex-wrap gap-1.5" style={{ transform: 'translateZ(20px)' }}>
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className={`real-glass-recessed text-[11px] rounded px-2 py-0.5 transition-colors ${
                  isDark
                    ? 'text-zinc-200 group-hover:border-[#F59E0B]/35'
                    : 'text-[#111827] group-hover:border-black/20'
                }`}
              >
                {tech}
              </span>
            ))}
            {hiddenStackCount > 0 && (
              <span
                className={`real-glass-recessed text-[11px] font-mono rounded px-2 py-0.5 ${
                  isDark ? 'text-zinc-400' : 'text-[#4B5563]'
                }`}
              >
                +{hiddenStackCount}
              </span>
            )}
          </div>

          {/* Subtle View Details Action Indicator */}
          <div
            className={`flex items-center justify-between pt-3 border-t text-[12px] font-mono transition-colors ${
              isDark ? 'border-white/[0.08]' : 'border-black/[0.08]'
            }`}
            style={{ transform: 'translateZ(18px)' }}
          >
            <span className={isDark ? 'text-zinc-400' : 'text-[#374151]'}>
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
                  ? 'text-zinc-200 group-hover:text-[#FBBF24] hover:text-[#FBBF24]'
                  : 'text-[#111827] group-hover:text-[#DC2626] hover:text-[#DC2626]'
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
          <div className="mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">01 / PROJECTS</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}>
            Projects
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
            Hardware, firmware, and connected IoT systems built from circuit design to telemetry.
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
                    ? 'bg-[#F59E0B] text-[#16171A] border-[#F59E0B] font-semibold shadow-[0_0_20px_rgba(245,158,11,0.28)] hover:bg-[#FBBF24]'
                    : 'bg-[#DC2626] text-white border-[#DC2626] font-semibold hover:bg-[#B91C1C] shadow-xs'
                  : isDark
                  ? 'real-glass-recessed text-zinc-200 hover:border-[#F59E0B]/60 hover:text-[#FBBF24]'
                  : 'real-glass-card text-[#374151] hover:border-[#DC2626] hover:text-[#DC2626]'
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

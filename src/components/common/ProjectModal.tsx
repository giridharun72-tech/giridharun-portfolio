import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Maximize2,
  Minimize2,
  FlaskConical,
  Package,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../../types';
import { STUDIO_EASE } from './sectionMotion';
import {
  DEFAULT_GLASS_VARS,
  MODAL_BACKDROP_CLASSES,
  MODAL_CLOSE_BTN_CLASSES,
  MODAL_HEADER_CLASSES,
  MODAL_RECESSED_CLASSES,
  MODAL_SHELL_CLASSES,
  MODAL_SHIMMER_BTN_CLASSES,
  getModalBackdropMotion,
  getModalPanelMotion,
  getStaggerContainerVariants,
  getStaggerItemVariants,
  handleGlassPointerMove,
} from './glassPrimitives';
import { ModalHudOverlay, PreviewFrameEffects, SectionGlassBacklight } from './ModalHudOverlay';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

type CaseStudyTab = 'architecture' | 'testing' | 'resources' | 'obstacles';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const [isFullSize, setIsFullSize] = useState(false);
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('architecture');
  const currentProjectId = project?.id ?? null;
  const [prevProjectId, setPrevProjectId] = useState<string | null>(currentProjectId);

  // Reset media index, error state, active tab, and full-size zoom whenever project changes
  if (prevProjectId !== currentProjectId) {
    setPrevProjectId(currentProjectId);
    setActiveMediaIdx(0);
    setFailedIndices({});
    setIsFullSize(false);
    setActiveTab('architecture');
  }

  // Handle ESC key press & body scroll locking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullSize) {
          setIsFullSize(false);
        } else {
          onClose();
        }
      }
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, isFullSize, onClose]);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  if (typeof document === 'undefined') return null;

  const mediaList = project?.media ?? [];
  const activeMedia = mediaList[activeMediaIdx];
  const isMediaFailed = !!failedIndices[activeMediaIdx];
  const githubHref = project?.githubUrl || project?.githubLink || 'https://github.com/giridharun72-tech';
  const caseStudy = project?.caseStudy;

  const availableTabs: { id: CaseStudyTab; label: string; icon: typeof Cpu }[] = caseStudy
    ? [
        { id: 'architecture', label: 'Architecture & Specs', icon: Cpu },
        ...(caseStudy.testResults
          ? [{ id: 'testing' as const, label: 'Testing & Results', icon: FlaskConical }]
          : []),
        ...(caseStudy.resources
          ? [{ id: 'resources' as const, label: 'Resources / BOM', icon: Package }]
          : []),
        ...(caseStudy.obstacles?.length
          ? [{ id: 'obstacles' as const, label: 'Obstacles & Trade-Offs', icon: AlertTriangle }]
          : []),
      ]
    : [];

  const tabList = availableTabs;
  const backdropMotion = getModalBackdropMotion(prefersReducedMotion);
  const panelMotion = getModalPanelMotion(prefersReducedMotion);
  const sectionContainerVariants = getStaggerContainerVariants(prefersReducedMotion, 0.05);
  const itemVariants = getStaggerItemVariants(prefersReducedMotion);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          {...backdropMotion}
          onClick={handleBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className={MODAL_BACKDROP_CLASSES}
        >
          <SectionGlassBacklight />
          <motion.div
            ref={modalRef}
            key="project-modal-content"
            {...panelMotion}
            style={DEFAULT_GLASS_VARS}
            onMouseMove={(e) => handleGlassPointerMove(e, modalRef, prefersReducedMotion)}
            className={`${MODAL_SHELL_CLASSES} z-10 max-w-3xl w-full my-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHudOverlay />

            {/* Top Navigation Bar with Category, Badge & Close Button */}
            <div className={MODAL_HEADER_CLASSES}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`${MODAL_RECESSED_CLASSES} text-[11px] font-mono tracking-wider uppercase rounded-md px-2.5 py-1 text-zinc-200 font-semibold`}>
                  {project.category}
                </span>
                <span className="text-[11px] font-medium rounded-md px-2.5 py-1 border border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#FBBF24]">
                  {project.badge}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className={MODAL_CLOSE_BTN_CLASSES}
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <motion.div
              variants={sectionContainerVariants}
              initial="hidden"
              animate="show"
              className="relative z-10 p-5 sm:p-6 max-h-[76vh] overflow-y-auto space-y-6"
            >
              {/* Title & Summary */}
              <motion.div variants={itemVariants}>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug mb-2.5 text-white">
                  {project.title}
                </h2>
                <p className="text-[14px] leading-relaxed text-zinc-300/90">
                  {project.summary}
                </p>
              </motion.div>

              {/* 16:9 Multi-Media Gallery Showcase */}
              {mediaList.length > 0 && (
                <motion.div variants={itemVariants} className="space-y-2.5">
                  {/* Pill Tabs + View Full Size Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {mediaList.length > 1 &&
                        mediaList.map((item, idx) => {
                          const isActive = idx === activeMediaIdx;
                          return (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => setActiveMediaIdx(idx)}
                              className={`modal-action-shimmer text-[11px] font-mono px-3 py-1 rounded-full border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                                isActive
                                  ? 'bg-[#F59E0B] text-[#16171A] border-[#F59E0B] font-semibold shadow-[0_0_14px_rgba(245,158,11,0.28)]'
                                  : 'border-[#B9BDC3]/15 bg-white/[0.03] text-zinc-300 hover:text-white hover:border-[#B9BDC3]/35'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                    </div>

                    {!isMediaFailed && activeMedia && activeMedia.type === 'image' && (
                      <button
                        type="button"
                        onClick={() => setIsFullSize(true)}
                        className={MODAL_SHIMMER_BTN_CLASSES}
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>View Full Size</span>
                      </button>
                    )}
                  </div>

                  {/* 16:9 Centered Studio Showcase Container */}
                  <div className={`${MODAL_RECESSED_CLASSES} relative aspect-video w-full rounded-xl overflow-hidden flex items-center justify-center p-2`}>
                    <PreviewFrameEffects reducedMotion={prefersReducedMotion} />
                    {/* Subtle Ambient Dark Studio Vignette */}
                    <div
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, transparent 58%, rgba(9, 9, 11, 0.55) 100%)',
                      }}
                    />

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${project.id}-${activeMediaIdx}`}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: STUDIO_EASE }}
                        className="relative w-full h-full flex items-center justify-center"
                      >
                        {!isMediaFailed && activeMedia ? (
                          activeMedia.type === 'video' ? (
                            <video
                              src={activeMedia.src}
                              autoPlay
                              loop
                              muted
                              playsInline
                              onError={() =>
                                setFailedIndices((prev) => ({ ...prev, [activeMediaIdx]: true }))
                              }
                              className="max-w-full max-h-full w-full h-full object-contain rounded-lg"
                            />
                          ) : (
                            <img
                              src={activeMedia.src}
                              alt={`${project.title} — ${activeMedia.label}`}
                              width={activeMedia.width ?? 800}
                              height={activeMedia.height ?? 450}
                              loading="lazy"
                              decoding="async"
                              onClick={() => setIsFullSize(true)}
                              onError={() =>
                                setFailedIndices((prev) => ({ ...prev, [activeMediaIdx]: true }))
                              }
                              className={`aspect-video max-w-full max-h-full w-full h-full object-contain rounded-lg cursor-zoom-in transition-transform duration-300${
                                activeMedia.blueprintInvert ? ' invert contrast-125 mix-blend-screen' : ''
                              }`}
                            />
                          )
                        ) : (
                          /* Minimalist Dark Fallback Placeholder */
                          <div className="relative z-20 flex flex-col items-center justify-center text-center p-6 space-y-2 select-none">
                            <div className="p-3 rounded-full border border-[#B9BDC3]/15 bg-white/[0.03] text-zinc-400 mb-1">
                              <Cpu className="h-6 w-6" />
                            </div>
                            <span className="font-mono text-xs uppercase tracking-wider font-semibold text-zinc-300">
                              {activeMedia?.label || 'Hardware Build Showcase'}
                            </span>
                            <span className="text-[12px] text-zinc-500 max-w-sm">
                              {activeMedia?.caption || 'Hardware photo / architecture diagram coming soon'}
                            </span>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Subtle Caption Bar */}
                  {activeMedia?.caption && !isMediaFailed && (
                    <div className={`${MODAL_RECESSED_CLASSES} px-3 py-2 rounded-lg text-[12px] leading-snug text-zinc-200`}>
                      <span>{activeMedia.caption}</span>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Structured Case Study Section Switcher (when caseStudy metadata is present) */}
              {caseStudy && tabList.length > 0 && (
                <motion.div
                  variants={itemVariants}
                  role="tablist"
                  aria-label="Case study sections"
                  className="flex flex-wrap gap-2 pb-2.5 border-b border-[#B9BDC3]/12"
                >
                  {tabList.map((tab) => {
                    const Icon = tab.icon;
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                          selected
                            ? 'border-transparent text-[#FBBF24] font-semibold'
                            : `${MODAL_RECESSED_CLASSES} text-zinc-300 hover:text-white hover:border-[#F59E0B]/45`
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId={prefersReducedMotion ? undefined : `project-tab-pill-${project.id}`}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 32 }
                            }
                            aria-hidden="true"
                            className="real-glass-recessed-active absolute inset-0 rounded-[7px] border border-[#F59E0B]/65 -z-0"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {/* Tab Content with Staggered Reveal on Open & Tab Switch */}
              <AnimatePresence mode="wait">
                {(!caseStudy || activeTab === 'architecture') && (
                  <motion.div
                    key={`tab-architecture-${project.id}`}
                    role={caseStudy ? 'tabpanel' : undefined}
                    variants={sectionContainerVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="space-y-6"
                  >
                    {caseStudy && (caseStudy.courseOrCode || caseStudy.dimensionsOrSpec || caseStudy.scopeTitle) && (
                      <motion.div
                        variants={itemVariants}
                        className={`${MODAL_RECESSED_CLASSES} rounded-xl p-4 space-y-2`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                          {caseStudy.courseOrCode && (
                            <span className="text-[#FBBF24]">{caseStudy.courseOrCode}</span>
                          )}
                          {caseStudy.dimensionsOrSpec && (
                            <span className="text-zinc-300">{caseStudy.dimensionsOrSpec}</span>
                          )}
                        </div>
                        {caseStudy.scopeTitle && (
                          <div className="flex items-start gap-2 pt-1 text-[12px] leading-relaxed">
                            <FileText className="h-4 w-4 shrink-0 mt-0.5 text-[#F59E0B]" />
                            <div>
                              <span className="font-mono text-[10px] uppercase tracking-wider block text-zinc-400">
                                System Specification & Scope
                              </span>
                              <span className="text-zinc-200 font-medium">
                                “{caseStudy.scopeTitle}”
                              </span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {caseStudy?.architecture && caseStudy.architecture.length > 0 && (
                      <div className="space-y-3">
                        <motion.div variants={itemVariants} className="flex items-center gap-2">
                          <span className="font-mono text-[11px] tracking-widest text-zinc-300 uppercase">
                            // SYSTEM ARCHITECTURE &amp; SIGNAL CHAIN
                          </span>
                          <span className="h-px flex-1 bg-[#B9BDC3]/12" />
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {caseStudy.architecture.map((block, idx) => (
                            <motion.div
                              key={block.stage}
                              variants={itemVariants}
                              className={`${MODAL_RECESSED_CLASSES} rounded-xl p-3.5 space-y-1 transition-colors duration-200 hover:border-[#F59E0B]/55 hover:bg-white/[0.08]`}
                            >
                              <div className="text-[11px] font-mono font-semibold uppercase tracking-wide text-[#FBBF24]">
                                0{idx + 1}. {block.stage}
                              </div>
                              <p className="text-[12.5px] leading-relaxed text-zinc-200">
                                {block.detail}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.highlights && project.highlights.length > 0 && (
                      <div className="space-y-3">
                        <motion.div variants={itemVariants} className="flex items-center gap-2">
                          <span className="font-mono text-[11px] tracking-widest text-zinc-300 uppercase">
                            // TECHNICAL HIGHLIGHTS
                          </span>
                          <span className="h-px flex-1 bg-[#B9BDC3]/12" />
                        </motion.div>
                        <ul className="space-y-2.5">
                          {project.highlights.map((highlight, idx) => (
                            <motion.li
                              key={idx}
                              variants={itemVariants}
                              className="flex items-start gap-2.5 text-[13px] leading-relaxed"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#F59E0B]" />
                              <span className="text-zinc-200">{highlight}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Full Tech Stack Component Badges */}
                    <div className="space-y-3">
                      <motion.div variants={itemVariants} className="flex items-center gap-2">
                        <span className="font-mono text-[11px] tracking-widest text-zinc-300 uppercase">
                          // HARDWARE, SENSORS &amp; SOFTWARE STACK
                        </span>
                        <span className="h-px flex-1 bg-[#B9BDC3]/12" />
                      </motion.div>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <motion.span
                            key={tech}
                            variants={itemVariants}
                            className={`modal-action-shimmer ${MODAL_RECESSED_CLASSES} font-mono text-[11px] rounded-lg px-2.5 py-1 text-zinc-200 transition-colors duration-200 hover:border-[#F59E0B]/55 hover:bg-[#F59E0B]/15 hover:text-[#FBBF24]`}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Tab Panel 2: Testing & Experimental Data */}
                {caseStudy?.testResults && activeTab === 'testing' && (
                  <motion.div
                    key={`tab-testing-${project.id}`}
                    role="tabpanel"
                    variants={sectionContainerVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="space-y-3"
                  >
                    <motion.div variants={itemVariants} className="flex items-center gap-2">
                      <span className="font-mono text-[11px] tracking-widest text-zinc-300 uppercase">
                        // {caseStudy.testResults.title}
                      </span>
                      <span className="h-px flex-1 bg-[#B9BDC3]/12" />
                    </motion.div>

                    <motion.div
                      variants={itemVariants}
                      className={`${MODAL_RECESSED_CLASSES} rounded-xl overflow-hidden`}
                    >
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-[12.5px]">
                          <thead>
                            <tr className="border-b border-[#B9BDC3]/12 bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                              <th className="px-4 py-2.5 font-semibold">{caseStudy.testResults.columns[0]}</th>
                              <th className="px-4 py-2.5 font-semibold">{caseStudy.testResults.columns[1]}</th>
                              <th className="px-4 py-2.5 font-semibold">{caseStudy.testResults.columns[2]}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.06]">
                            {caseStudy.testResults.rows.map((row) => (
                              <motion.tr
                                key={row.condition}
                                variants={itemVariants}
                                className="transition-colors hover:bg-white/[0.02]"
                              >
                                <td className="px-4 py-3 font-medium whitespace-nowrap text-zinc-100">
                                  {row.condition}
                                </td>
                                <td className="px-4 py-3 font-mono font-semibold text-[#FBBF24]">
                                  {row.reading}
                                </td>
                                <td className="px-4 py-3 leading-relaxed text-zinc-200">
                                  {row.outcome}
                                </td>
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {/* Tab Panel 3: Resources & Bill of Materials */}
                {caseStudy?.resources && activeTab === 'resources' && (
                  <motion.div
                    key={`tab-resources-${project.id}`}
                    role="tabpanel"
                    variants={sectionContainerVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="space-y-4"
                  >
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="font-mono text-[11px] tracking-widest text-zinc-300 uppercase">
                        // RESOURCES, COMPONENTS &amp; BILL OF MATERIALS
                      </span>
                      {caseStudy.resources.totalCost && (
                        <span className="font-mono text-[11px] font-semibold rounded-full px-3 py-1 border border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#FBBF24]">
                          {caseStudy.resources.totalCost}
                        </span>
                      )}
                    </motion.div>

                    <div className={`${MODAL_RECESSED_CLASSES} rounded-xl divide-y divide-white/[0.08]`}>
                      {caseStudy.resources.items.map((res) => (
                        <motion.div
                          key={res.category + res.item}
                          variants={itemVariants}
                          className="px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
                        >
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block">
                              {res.category}
                            </span>
                            <span className="text-[13px] font-medium text-zinc-100">
                              {res.item}
                            </span>
                          </div>
                          <span className="font-mono text-[12px] sm:text-right shrink-0 text-[#FBBF24]">
                            {res.specOrCost}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Tab Panel 4: Engineering Obstacles & Trade-Offs */}
                {caseStudy?.obstacles && caseStudy.obstacles.length > 0 && activeTab === 'obstacles' && (
                  <motion.div
                    key={`tab-obstacles-${project.id}`}
                    role="tabpanel"
                    variants={sectionContainerVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="space-y-3"
                  >
                    <motion.div variants={itemVariants} className="flex items-center gap-2">
                      <span className="font-mono text-[11px] tracking-widest text-zinc-300 uppercase">
                        // OBSTACLES ADDRESSED &amp; ENGINEERING TRADE-OFFS
                      </span>
                      <span className="h-px flex-1 bg-[#B9BDC3]/12" />
                    </motion.div>

                    <div className="space-y-2.5">
                      {caseStudy.obstacles.map((item) => (
                        <motion.div
                          key={item.stage}
                          variants={itemVariants}
                          className={`${MODAL_RECESSED_CLASSES} rounded-xl p-4 space-y-1 transition-colors duration-200 hover:border-[#F59E0B]/55 hover:bg-white/[0.08]`}
                        >
                          <div className="text-[13px] font-semibold text-[#FBBF24]">
                            {item.stage}
                          </div>
                          <p className="text-[13px] leading-relaxed text-zinc-200">
                            {item.detail}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Action Footer */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 sm:py-4 border-t border-[#B9BDC3]/12 bg-white/[0.02]">
              <div className="flex flex-wrap items-center gap-3">
                {/* GitHub Button */}
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-action-shimmer inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-semibold border border-[#B9BDC3]/18 bg-white/[0.05] text-zinc-200 hover:border-[#B9BDC3]/40 hover:bg-white/[0.1] hover:text-white transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>

                {/* Live Demo Button (if available) */}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-shimmer inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-semibold bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] shadow-[0_0_20px_rgba(245,158,11,0.28)] hover:shadow-[0_0_26px_rgba(251,191,36,0.42)] transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Launch Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="modal-action-shimmer text-[12px] font-medium px-4 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber"
              >
                Close
              </button>
            </div>
          </motion.div>

          {/* Full-Size Lightbox Overlay */}
          <AnimatePresence>
            {isFullSize && activeMedia && activeMedia.type === 'image' && (
              <motion.div
                key="fullsize-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFullSize(false);
                }}
                className="fixed inset-0 z-[9100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-lg p-4 sm:p-8 cursor-zoom-out"
              >
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFullSize(false)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-mono text-zinc-200 hover:bg-white/20 transition-colors cursor-pointer focus-amber"
                  >
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Exit Full Size</span>
                  </button>
                </div>
                <motion.img
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 280 }}
                  src={activeMedia.src}
                  alt={`${project.title} — ${activeMedia.label}`}
                  width={activeMedia.width ?? 800}
                  height={activeMedia.height ?? 450}
                  className={`max-w-full max-h-[85vh] object-contain rounded-xl border border-white/10 shadow-2xl${
                    activeMedia.blueprintInvert ? ' invert contrast-125' : ''
                  }`}
                />
                {activeMedia.caption && (
                  <p className="mt-4 text-xs font-mono text-zinc-400 text-center max-w-2xl">
                    {activeMedia.caption}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

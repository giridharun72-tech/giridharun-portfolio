import { useState, useEffect, useCallback } from 'react';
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
import { useTheme } from '../../context/ThemeContext';
import { STUDIO_EASE } from './SectionTransition';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

type CaseStudyTab = 'architecture' | 'testing' | 'resources' | 'obstacles';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const [isFullSize, setIsFullSize] = useState(false);
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('architecture');

  // Reset media index, error state, active tab, and full-size zoom whenever project changes
  useEffect(() => {
    setActiveMediaIdx(0);
    setFailedIndices({});
    setIsFullSize(false);
    setActiveTab('architecture');
  }, [project]);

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

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={handleBackdrop}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto cursor-pointer"
        >
          <motion.div
            key="project-modal-content"
            initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.97, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.97, opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`relative max-w-3xl w-full my-auto rounded-2xl border overflow-hidden shadow-2xl transition-colors duration-300 cursor-auto ${
              isDark
                ? 'bg-[#111113] border-white/10 text-zinc-100 shadow-[0_25px_70px_rgba(0,0,0,0.95)]'
                : 'bg-white border-black/10 text-zinc-900 shadow-[0_25px_70px_rgba(0,0,0,0.18)]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Navigation Bar with Category, Badge & Close Button */}
            <div
              className={`flex items-center justify-between gap-3 px-6 py-4 border-b transition-colors ${
                isDark ? 'border-white/5 bg-white/[0.02]' : 'border-black/5 bg-black/[0.01]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-mono tracking-wider uppercase rounded-md px-2.5 py-1 border font-semibold ${
                    isDark
                      ? 'border-white/10 bg-white/[0.04] text-zinc-300'
                      : 'border-black/10 bg-black/[0.04] text-zinc-700'
                  }`}
                >
                  {project.category}
                </span>
                <span
                  className={`text-[11px] font-medium rounded-md px-2.5 py-1 border ${
                    isDark
                      ? 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]'
                      : 'border-[#C2410C]/35 bg-[#C2410C]/10 text-[#C2410C]'
                  }`}
                >
                  {project.badge}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className={`p-1.5 rounded-lg border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                  isDark
                    ? 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'
                    : 'border-black/10 text-zinc-600 hover:text-black hover:bg-black/5'
                }`}
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 max-h-[76vh] overflow-y-auto space-y-6">
              {/* Title & Summary */}
              <div>
                <h2
                  className={`text-xl sm:text-2xl font-bold tracking-tight leading-snug mb-2.5 ${
                    isDark ? 'text-white' : 'text-zinc-950'
                  }`}
                >
                  {project.title}
                </h2>
                <p
                  className={`text-[14px] leading-relaxed ${
                    isDark ? 'text-zinc-300/90' : 'text-zinc-600'
                  }`}
                >
                  {project.summary}
                </p>
              </div>

              {/* 16:9 Multi-Media Gallery Showcase */}
              {mediaList.length > 0 && (
                <div className="space-y-2.5">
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
                              className={`text-[11px] font-mono px-3 py-1 rounded-full border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                                isActive
                                  ? isDark
                                    ? 'bg-[#F59E0B] text-[#16171A] border-[#F59E0B] font-semibold shadow-sm'
                                    : 'bg-[#C2410C] text-white border-[#C2410C] font-semibold shadow-sm'
                                  : isDark
                                  ? 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/25'
                                  : 'border-black/10 bg-black/[0.03] text-zinc-600 hover:text-black hover:border-black/25'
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
                        className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-colors cursor-pointer focus-amber ${
                          isDark
                            ? 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/25'
                            : 'border-black/10 bg-black/[0.03] text-zinc-600 hover:text-black hover:border-black/25'
                        }`}
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>View Full Size</span>
                      </button>
                    )}
                  </div>

                  {/* 16:9 Centered Studio Showcase Container */}
                  <div
                    className={`relative aspect-video w-full rounded-xl overflow-hidden border flex items-center justify-center p-2 transition-colors ${
                      isDark ? 'border-white/10 bg-[#09090B]' : 'border-black/10 bg-zinc-950'
                    }`}
                  >
                    {/* Subtle Ambient Dark Studio Vignette */}
                    <div
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, transparent 58%, rgba(9, 9, 11, 0.7) 100%)',
                      }}
                    />

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${project.id}-${activeMediaIdx}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.28, ease: STUDIO_EASE }}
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
                              className={`aspect-video max-w-full max-h-full w-full h-full object-contain rounded-lg cursor-zoom-in transition-all duration-300${
                                activeMedia.blueprintInvert ? ' invert contrast-125 mix-blend-screen' : ''
                              }`}
                            />
                          )
                        ) : (
                          /* Minimalist Dark Fallback Placeholder */
                          <div className="relative z-20 flex flex-col items-center justify-center text-center p-6 space-y-2 select-none">
                            <div className="p-3 rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 mb-1">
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
                    <div
                      className={`px-3 py-2 rounded-lg border text-[12px] leading-snug ${
                        isDark
                          ? 'border-white/[0.06] bg-white/[0.02] text-zinc-400'
                          : 'border-black/[0.06] bg-black/[0.02] text-zinc-600'
                      }`}
                    >
                      <span>{activeMedia.caption}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Structured Case Study Section Switcher (when caseStudy metadata is present) */}
              {caseStudy && availableTabs.length > 0 && (
                <div
                  role="tablist"
                  aria-label="Case study sections"
                  className={`flex flex-wrap gap-2 pb-2 border-b ${
                    isDark ? 'border-white/10' : 'border-black/10'
                  }`}
                >
                  {availableTabs.map((tab) => {
                    const Icon = tab.icon;
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                          selected
                            ? isDark
                              ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#FBBF24] font-semibold'
                              : 'border-[#C2410C] bg-[#C2410C]/10 text-[#C2410C] font-semibold'
                            : isDark
                            ? 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:border-white/20'
                            : 'border-black/10 bg-black/[0.02] text-zinc-600 hover:text-zinc-950 hover:border-black/25'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tab Panel 1 (or default view when no caseStudy): Architecture, Specs & Highlights */}
              {(!caseStudy || activeTab === 'architecture') && (
                <div role={caseStudy ? 'tabpanel' : undefined} className="space-y-6">
                  {caseStudy && (caseStudy.courseOrCode || caseStudy.dimensionsOrSpec || caseStudy.scopeTitle) && (
                    <div
                      className={`rounded-xl border p-4 space-y-2 ${
                        isDark
                          ? 'border-white/[0.08] bg-white/[0.02]'
                          : 'border-black/[0.08] bg-black/[0.02]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        {caseStudy.courseOrCode && (
                          <span className={isDark ? 'text-[#FBBF24]' : 'text-[#C2410C] font-semibold'}>
                            {caseStudy.courseOrCode}
                          </span>
                        )}
                        {caseStudy.dimensionsOrSpec && (
                          <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>
                            {caseStudy.dimensionsOrSpec}
                          </span>
                        )}
                      </div>
                      {caseStudy.scopeTitle && (
                        <div className="flex items-start gap-2 pt-1 text-[12px] leading-relaxed">
                          <FileText
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'
                            }`}
                          />
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-wider block text-zinc-500">
                              System Specification & Scope
                            </span>
                            <span className={isDark ? 'text-zinc-200 font-medium' : 'text-zinc-900 font-medium'}>
                              “{caseStudy.scopeTitle}”
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {caseStudy?.architecture && caseStudy.architecture.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                          // SYSTEM ARCHITECTURE &amp; SIGNAL CHAIN
                        </span>
                        <span className={`h-px flex-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {caseStudy.architecture.map((block, idx) => (
                          <div
                            key={block.stage}
                            className={`rounded-xl border p-3.5 space-y-1 ${
                              isDark
                                ? 'border-white/[0.08] bg-white/[0.02]'
                                : 'border-black/[0.08] bg-zinc-50'
                            }`}
                          >
                            <div
                              className={`text-[11px] font-mono font-semibold uppercase tracking-wide ${
                                isDark ? 'text-[#FBBF24]' : 'text-[#C2410C]'
                              }`}
                            >
                              0{idx + 1}. {block.stage}
                            </div>
                            <p
                              className={`text-[12.5px] leading-relaxed ${
                                isDark ? 'text-zinc-300' : 'text-zinc-700'
                              }`}
                            >
                              {block.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                          // TECHNICAL HIGHLIGHTS
                        </span>
                        <span className={`h-px flex-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
                      </div>
                      <ul className="space-y-2.5">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-relaxed">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 mt-0.5 ${
                                isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'
                              }`}
                            />
                            <span className={isDark ? 'text-zinc-300' : 'text-zinc-700'}>
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Full Tech Stack Component Badges */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                        // HARDWARE, SENSORS &amp; SOFTWARE STACK
                      </span>
                      <span className={`h-px flex-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`font-mono text-[11px] rounded-lg px-2.5 py-1 border transition-colors ${
                            isDark
                              ? 'text-zinc-300 bg-white/[0.04] border-white/[0.08]'
                              : 'text-zinc-800 bg-black/[0.04] border-black/[0.08]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Panel 2: Testing & Experimental Data */}
              {caseStudy?.testResults && activeTab === 'testing' && (
                <div role="tabpanel" className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                      // {caseStudy.testResults.title}
                    </span>
                    <span className={`h-px flex-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
                  </div>

                  <div
                    className={`rounded-xl border overflow-hidden ${
                      isDark ? 'border-white/10 bg-white/[0.02]' : 'border-black/10 bg-zinc-50'
                    }`}
                  >
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-[12.5px]">
                        <thead>
                          <tr
                            className={`border-b font-mono text-[11px] uppercase tracking-wider ${
                              isDark
                                ? 'border-white/10 bg-white/[0.04] text-zinc-400'
                                : 'border-black/10 bg-black/[0.04] text-zinc-600'
                            }`}
                          >
                            <th className="px-4 py-2.5 font-semibold">{caseStudy.testResults.columns[0]}</th>
                            <th className="px-4 py-2.5 font-semibold">{caseStudy.testResults.columns[1]}</th>
                            <th className="px-4 py-2.5 font-semibold">{caseStudy.testResults.columns[2]}</th>
                          </tr>
                        </thead>
                        <tbody className={isDark ? 'divide-y divide-white/[0.06]' : 'divide-y divide-black/[0.06]'}>
                          {caseStudy.testResults.rows.map((row) => (
                            <tr key={row.condition}>
                              <td className={`px-4 py-3 font-medium whitespace-nowrap ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
                                {row.condition}
                              </td>
                              <td className={`px-4 py-3 font-mono font-semibold ${isDark ? 'text-[#FBBF24]' : 'text-[#C2410C]'}`}>
                                {row.reading}
                              </td>
                              <td className={`px-4 py-3 leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                                {row.outcome}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Panel 3: Resources & Bill of Materials */}
              {caseStudy?.resources && activeTab === 'resources' && (
                <div role="tabpanel" className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                      // RESOURCES, COMPONENTS &amp; BILL OF MATERIALS
                    </span>
                    {caseStudy.resources.totalCost && (
                      <span
                        className={`font-mono text-[11px] font-semibold rounded-full px-3 py-1 border ${
                          isDark
                            ? 'border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#FBBF24]'
                            : 'border-[#C2410C]/40 bg-[#C2410C]/10 text-[#C2410C]'
                        }`}
                      >
                        {caseStudy.resources.totalCost}
                      </span>
                    )}
                  </div>

                  <div
                    className={`rounded-xl border divide-y ${
                      isDark
                        ? 'border-white/10 bg-white/[0.02] divide-white/[0.06]'
                        : 'border-black/10 bg-zinc-50 divide-black/[0.06]'
                    }`}
                  >
                    {caseStudy.resources.items.map((res) => (
                      <div
                        key={res.category + res.item}
                        className="px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
                      >
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block">
                            {res.category}
                          </span>
                          <span className={`text-[13px] font-medium ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
                            {res.item}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[12px] sm:text-right shrink-0 ${
                            isDark ? 'text-[#FBBF24]' : 'text-[#C2410C] font-medium'
                          }`}
                        >
                          {res.specOrCost}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab Panel 4: Engineering Obstacles & Trade-Offs */}
              {caseStudy?.obstacles && caseStudy.obstacles.length > 0 && activeTab === 'obstacles' && (
                <div role="tabpanel" className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                      // OBSTACLES ADDRESSED &amp; ENGINEERING TRADE-OFFS
                    </span>
                    <span className={`h-px flex-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
                  </div>

                  <div className="space-y-2.5">
                    {caseStudy.obstacles.map((item) => (
                      <div
                        key={item.stage}
                        className={`rounded-xl border p-4 space-y-1 ${
                          isDark
                            ? 'border-white/[0.08] bg-white/[0.02]'
                            : 'border-black/[0.08] bg-zinc-50'
                        }`}
                      >
                        <div className={`text-[13px] font-semibold ${isDark ? 'text-[#FBBF24]' : 'text-[#C2410C]'}`}>
                          {item.stage}
                        </div>
                        <p className={`text-[13px] leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Footer */}
            <div
              className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t transition-colors ${
                isDark ? 'border-white/5 bg-white/[0.02]' : 'border-black/5 bg-black/[0.01]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                {/* GitHub Button */}
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-semibold border transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                    isDark
                      ? 'border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/30 hover:bg-white/10 hover:text-white'
                      : 'border-black/15 bg-black/[0.03] text-zinc-800 hover:border-black/30 hover:bg-black/[0.06] hover:text-black'
                  }`}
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
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-semibold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                      isDark
                        ? 'bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] shadow-sm'
                        : 'bg-[#C2410C] text-white hover:bg-[#9A3412] shadow-sm'
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Launch Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className={`text-[12px] font-medium px-4 py-2 rounded-lg transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-black'
                }`}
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

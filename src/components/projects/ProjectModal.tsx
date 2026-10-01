import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { useEffect } from 'react';
import type { FeaturedProject } from '../../data/portfolio';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-strong relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-950/80 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-slate-500">{project.index}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${project.badgeColor}`}
                >
                  {project.statusLabel}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-semibold text-slate-50 sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.tagline}
              </p>
            </div>

            {/* Role Banner */}
            <div className="mt-6 rounded-xl border border-slate-800 bg-obsidian-950/75 p-4">
              <p className="font-mono text-[11px] tracking-wider text-cobalt-400 uppercase">
                My Role &amp; Focus
              </p>
              <p className="mt-1 text-sm text-slate-200">{project.role}</p>
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800/80 bg-obsidian-900/50 p-4">
                <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Problem
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-obsidian-900/50 p-4">
                <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.solution}</p>
              </div>
            </div>

            {/* System Workflow */}
            <div className="mt-6">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-slate-300 uppercase">
                <Layers className="h-4 w-4 text-violet-400" />
                <span>System Workflow</span>
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.architectureFlow.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-xl border border-slate-800/80 bg-obsidian-950/60 p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-cobalt-400">{node.step}</span>
                      <span className="font-display text-sm font-medium text-slate-100">
                        {node.title}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{node.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Highlights */}
            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-slate-300 uppercase">
                Key Technical Highlights
              </p>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Technologies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-800 bg-obsidian-950/80 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
              <div className="flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-900 px-4 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-cobalt-400/60 hover:text-cobalt-400"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repo</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-2 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-cobalt-400"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {!project.githubUrl && !project.liveUrl && (
                  <span className="rounded-xl border border-slate-800 bg-obsidian-950/70 px-3.5 py-2 font-mono text-xs text-slate-400">
                    Active architecture build — repository link coming soon
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-800 px-4 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

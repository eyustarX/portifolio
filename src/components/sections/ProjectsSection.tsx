import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { useState } from 'react';
import { featuredProjects, type FeaturedProject } from '../../data/portfolio';
import { ProjectModal } from '../projects/ProjectModal';
import { ProjectVisualPreview } from '../projects/ProjectVisualPreview';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  return (
    <section id="projects" className="relative border-t border-slate-900/80 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Featured Work"
          title="Selected products and engineered systems."
          subtitle="Real-world platforms spanning AI travel orchestration, RAG-grounded academic evaluation, and multi-portal local commerce."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  enableTilt
                  className="p-6 sm:p-8 lg:p-10"
                  spotlightColor={
                    project.id === 'didactic-ai'
                      ? 'rgba(139, 92, 246, 0.14)'
                      : 'rgba(56, 189, 248, 0.13)'
                  }
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    {/* Project Details */}
                    <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : ''}`}>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-slate-500">{project.index}</span>
                        <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                          {project.category}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${project.badgeColor}`}
                        >
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-base leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-slate-400">
                        <span className="font-mono text-slate-300">Role:</span> {project.role}
                      </p>

                      {/* Tech Stack Badges */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-800/90 bg-obsidian-950/75 px-3 py-1 font-mono text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-cobalt-400"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Project</span>
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-obsidian-950/80 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cobalt-400/50 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-obsidian-900/60 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-cobalt-400"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Visual Architecture Preview */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : ''}`}>
                      <ProjectVisualPreview project={project} />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

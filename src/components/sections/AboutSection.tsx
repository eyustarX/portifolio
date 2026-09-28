import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Cpu, Database, GraduationCap, Layers, MapPin } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../../config/site';
import { aboutFocusAreas } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

export function AboutSection() {
  const [selectedFocusId, setSelectedFocusId] = useState<string>(aboutFocusAreas[0].id);
  const activeFocus = aboutFocusAreas.find((f) => f.id === selectedFocusId) ?? aboutFocusAreas[0];

  return (
    <section id="about" className="relative border-t border-slate-900/80 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering systems with clarity, depth, and real-world purpose."
          subtitle="Software Engineering student at Addis Ababa Science and Technology University (AASTU), building at the intersection of backend architecture, applied AI, and product entrepreneurship."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative & Engineering Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-7 sm:p-9">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-cobalt-400 uppercase">
                <Compass className="h-4 w-4" />
                <span>Engineering Perspective</span>
              </div>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
                <p>
                  I&apos;m <strong className="font-semibold text-slate-50">Eyob Tamiru</strong>, a
                  Software Engineering student at{' '}
                  <span className="text-slate-100">{siteConfig.university}</span> (Class of{' '}
                  {siteConfig.graduationYear}) based in {siteConfig.location}.
                </p>
                <p className="text-slate-400">
                  I&apos;m deeply curious about how reliable software systems work beneath the
                  surface—from relational and geospatial database modeling to clean API contracts
                  and deterministic state transitions. On top of that backend foundation, I build
                  applied AI and Retrieval-Augmented Generation (RAG) workflows that solve concrete
                  problems in education, tourism, and local commerce.
                </p>
                <p className="text-slate-400">
                  Alongside product development, I ground my engineering in Data Structures &amp;
                  Algorithms, teach Python fundamentals, and lead technical teams—aiming to build
                  impactful software products and technology companies that matter.
                </p>
              </div>

              {/* Compact Verified Metadata Row */}
              <div className="mt-8 grid gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800/70 bg-obsidian-950/60 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 text-cobalt-400" />
                    <span>Education</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-medium text-slate-100">
                    AASTU · BSc SE
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {siteConfig.educationPeriod} · CGPA {siteConfig.cgpa}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800/70 bg-obsidian-950/60 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" />
                    <span>Based In</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-medium text-slate-100">
                    Addis Ababa
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">Ethiopia</p>
                </div>

                <div className="rounded-xl border border-slate-800/70 bg-obsidian-950/60 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Cpu className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Core Focus</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-medium text-slate-100">
                    Backend &amp; AI
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">Full-Stack Systems</p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Interactive Focus Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              className="flex h-full flex-col justify-between p-7 sm:p-8"
              spotlightColor="rgba(139, 92, 246, 0.12)"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-wider text-violet-400 uppercase">
                    How I Build
                  </span>
                  <Layers className="h-4 w-4 text-slate-500" />
                </div>

                {/* Selector Buttons */}
                <div className="mt-5 grid grid-cols-1 gap-2">
                  {aboutFocusAreas.map((area) => {
                    const isSelected = area.id === selectedFocusId;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setSelectedFocusId(area.id)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                          isSelected
                            ? 'border-cobalt-400/50 bg-cobalt-500/10 text-slate-50'
                            : 'border-slate-800/70 bg-obsidian-950/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <span className="font-display text-sm font-medium">{area.label}</span>
                        <span
                          className={`font-mono text-[10px] tracking-wider uppercase ${
                            isSelected ? 'text-cobalt-400' : 'text-slate-500'
                          }`}
                        >
                          {area.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Focus Detail */}
              <div className="mt-6 rounded-xl border border-slate-800/80 bg-obsidian-950/80 p-5">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeFocus.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-cobalt-400 uppercase">
                      <Database className="h-3.5 w-3.5" />
                      <span>{activeFocus.tag}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {activeFocus.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeFocus.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-obsidian-900 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

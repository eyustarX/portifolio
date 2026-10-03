import { motion } from 'framer-motion';
import { ArrowUpRight, Binary, Braces, Terminal } from 'lucide-react';
import { craftLinks } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

const ENGINEERING_PRINCIPLES = [
  {
    label: 'Algorithmic Rigor',
    detail: 'Analyzing time and space invariants before writing implementation code.',
  },
  {
    label: 'Systems & Architecture',
    detail: 'Structuring modular APIs, clean database schemas, and reliable state transitions.',
  },
  {
    label: 'Continuous Learning',
    detail: 'Connecting DSA foundations directly to backend throughput and RAG retrieval quality.',
  },
];

export function ProblemSolvingSection() {
  return (
    <section id="craft" className="relative border-t border-slate-900/80 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="Engineering Craft & Foundations"
          title="Sharpening foundations through systems and algorithms."
          subtitle="Continuous growth across Data Structures & Algorithms, academic software engineering, open-source tooling, and applied AI."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Engineering Craft Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              className="flex h-full flex-col justify-between p-6 sm:p-7"
              spotlightColor="rgba(139, 92, 246, 0.13)"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-violet-400">
                    <Terminal className="h-4 w-4" />
                    <span>Problem Solving &amp; Architecture</span>
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-slate-700" />
                    <span className="h-2 w-2 rounded-full bg-slate-700" />
                    <span className="h-2 w-2 rounded-full bg-cobalt-400" />
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  Strong backend and AI engineering starts with clear algorithmic thinking. My
                  training through A2SV and university coursework reinforces clean reasoning across
                  trees, graphs, dynamic programming, and modular Python / C++ execution.
                </p>

                <div className="mt-6 space-y-3">
                  {ENGINEERING_PRINCIPLES.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-800/80 bg-obsidian-950/65 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <Binary className="h-3.5 w-3.5 text-cobalt-400" />
                        <span className="font-display text-sm font-medium text-slate-100">
                          {item.label}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800/70 bg-obsidian-950/80 px-4 py-3 font-mono text-xs text-slate-400">
                <span className="text-cobalt-400">$</span> focus --domains{' '}
                <span className="text-slate-200">&quot;apis, rag, dsa, postgis&quot;</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Verified Engineering & Academic Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {craftLinks.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-950/80">
                        <Braces className="h-4 w-4 text-cobalt-400" />
                      </div>
                      {card.statusNote && (
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                          {card.statusNote}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-100">
                      {card.name}
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
                      {card.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {card.description}
                    </p>
                  </div>

                  {card.url ? (
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-cobalt-400 transition-colors hover:text-slate-100"
                    >
                      <span>{card.linkLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <p className="mt-5 font-mono text-[11px] text-slate-500">
                      Addis Ababa Science &amp; Technology University
                    </p>
                  )}
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

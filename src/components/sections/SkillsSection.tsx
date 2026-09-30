import { motion } from 'framer-motion';
import { BrainCircuit, Code, Database, Globe, Server, Wrench } from 'lucide-react';
import { useState } from 'react';
import { skillCategories } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

const CATEGORY_ICONS: Record<string, typeof Code> = {
  programming: Code,
  frontend: Globe,
  backend: Server,
  databases: Database,
  aiml: BrainCircuit,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="relative border-t border-slate-900/80 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technical Stack"
            title="Tools and architectures I build with."
            subtitle="Focused across backend engineering, modern web interfaces, relational databases, and applied AI workflows."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-12 flex flex-wrap gap-2 md:mb-16"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs transition-all ${
                activeCategory === 'all'
                  ? 'border-cobalt-400/60 bg-cobalt-500/15 text-cobalt-400'
                  : 'border-slate-800 bg-obsidian-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              All
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs transition-all ${
                  activeCategory === cat.id
                    ? 'border-cobalt-400/60 bg-cobalt-500/15 text-cobalt-400'
                    : 'border-slate-800 bg-obsidian-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code;
            const spotlightColor =
              category.accent === 'violet'
                ? 'rgba(139, 92, 246, 0.13)'
                : 'rgba(56, 189, 248, 0.12)';
            const iconColor =
              category.accent === 'violet' ? 'text-violet-400' : 'text-cobalt-400';

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <SpotlightCard className="h-full p-6" spotlightColor={spotlightColor}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-100">
                        {category.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {category.description}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-950/80">
                      <Icon className={`h-4 w-4 ${iconColor}`} />
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {category.items.map((item) => (
                      <div
                        key={`${category.id}-${item.name}`}
                        className="group/item rounded-xl border border-slate-800/70 bg-obsidian-950/60 px-3.5 py-2.5 transition-colors hover:border-slate-700"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-slate-100">
                            {item.name}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-700 transition-colors group-hover/item:bg-cobalt-400" />
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-slate-400">
                          {item.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

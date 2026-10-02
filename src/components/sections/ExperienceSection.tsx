import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { experienceTimeline } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !spineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative border-t border-slate-900/80 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="Experience & Community"
          title="Software leadership, teaching, and community impact."
          subtitle="Combining technical team leadership, hands-on Python & DSA mentorship, and collaborative campus engineering."
        />

        <div ref={sectionRef} className="relative pl-6 sm:pl-10">
          {/* Background Static Rail */}
          <div
            className="absolute bottom-2 left-2 top-2 w-px bg-slate-800/80 sm:left-3.5"
            aria-hidden="true"
          />
          {/* GSAP Animated Progress Spine */}
          <div
            ref={spineRef}
            className="absolute bottom-2 left-2 top-2 w-px origin-top bg-gradient-to-b from-cobalt-400 via-violet-400 to-cobalt-500 sm:left-3.5"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {experienceTimeline.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className="absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cobalt-400/70 bg-obsidian-950 sm:-left-[33px]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cobalt-400" />
                </span>

                <SpotlightCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[11px] tracking-wider text-cobalt-400 uppercase">
                          {item.timeframe}
                        </span>
                        <span className="text-slate-700">·</span>
                        <span className="font-mono text-[11px] text-slate-400">{item.focus}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-slate-100">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-300">
                        {item.organization}
                      </p>
                    </div>

                    {item.link && (
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-obsidian-950/75 px-3.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cobalt-400/50 hover:text-cobalt-400"
                      >
                        <span>{item.link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.description}</p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 rounded-xl border border-slate-800/60 bg-obsidian-950/50 p-3 text-xs leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

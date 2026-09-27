import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Github, Linkedin } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { siteConfig } from '../../config/site';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { HeroFallback } from '../three/HeroFallback';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

export function HeroSection() {
  const { canRender3D, isMobile } = useDeviceCapabilities();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-obsidian-950 pt-24 pb-16"
    >
      {/* Subtle atmospheric background gradients */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-cobalt-600/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-[440px] w-[440px] rounded-full bg-violet-600/10 blur-[140px]"
        aria-hidden="true"
      />
      <div className="bg-grid-architectural pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      {/* 3D Interactive Scene or Optimized Fallback */}
      {canRender3D ? (
        <WebGLErrorBoundary fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <HeroCanvas isMobile={isMobile} />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <HeroFallback />
      )}

      {/* Left readability vignette on desktop */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian-950/90 via-obsidian-950/55 to-transparent md:w-3/4"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-800/90 bg-obsidian-900/75 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs tracking-wide text-slate-300">
              {siteConfig.location} · AASTU Software Engineering &apos;29
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.06]"
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient-accent">Eyob Tamiru.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-xl font-medium tracking-tight text-slate-200 sm:text-2xl lg:text-[1.7rem] lg:leading-snug"
          >
            Building intelligent software and meaningful digital experiences.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Backend-focused full-stack developer and AI systems builder focused on resilient APIs,
            grounded RAG pipelines, algorithmic rigor, and impactful products.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-slate-50 px-6 py-3 text-sm font-semibold text-obsidian-950 shadow-lg shadow-cobalt-500/10 transition-all hover:bg-cobalt-400 hover:text-obsidian-950"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="glass-surface inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-slate-200 transition-all hover:border-cobalt-400/50 hover:text-white"
            >
              <span>Get In Touch</span>
            </button>
          </motion.div>

          {/* Verified Profile Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.72 }}
            className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-800/70 pt-6"
          >
            <span className="font-mono text-[11px] tracking-widest text-slate-500 uppercase">
              Profiles
            </span>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800/80 bg-obsidian-900/60 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-slate-400" />
              <span>GitHub</span>
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800/80 bg-obsidian-900/60 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-cobalt-400" />
              <span>LinkedIn</span>
            </a>
            {siteConfig.resumeUrl ? (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800/80 bg-obsidian-900/60 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-cobalt-400/50 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5 text-cobalt-400" />
                <span>Resume PDF</span>
              </a>
            ) : (
              <span
                title="CV PDF placeholder — configure VITE_RESUME_URL when ready"
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-800 bg-obsidian-900/40 px-3 py-1.5 text-xs text-slate-400"
              >
                <FileText className="h-3.5 w-3.5 text-slate-500" />
                <span>CV PDF · Placeholder</span>
              </span>
            )}
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-slate-800/70 bg-obsidian-900/60 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-slate-400 backdrop-blur-md transition-colors hover:border-slate-700 hover:text-slate-200 sm:inline-flex"
      >
        <span>SCROLL</span>
        <ArrowDown className="h-3 w-3 animate-bounce text-cobalt-400" />
      </motion.button>
    </section>
  );
}

import { CheckCircle2, Compass, FileText, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import type { FeaturedProject } from '../../data/portfolio';

interface ProjectVisualPreviewProps {
  project: FeaturedProject;
}

export function ProjectVisualPreview({ project }: ProjectVisualPreviewProps) {
  if (project.id === 'canopy') {
    return (
      <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-obsidian-950/90 p-5">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cobalt-400/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-cobalt-400" />
            <span className="font-mono text-[11px] tracking-wider text-slate-300 uppercase">
              Canopy · Booking &amp; AI Pipeline
            </span>
          </div>
          <span className="rounded-md border border-cobalt-400/30 bg-cobalt-500/10 px-2 py-0.5 font-mono text-[10px] text-cobalt-400">
            PostGIS + Groq
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="rounded-lg border border-slate-800 bg-obsidian-900/90 px-3.5 py-2.5">
            <p className="font-mono text-[10px] text-slate-500 uppercase">Prompt Input</p>
            <p className="mt-1 text-xs text-slate-300">
              &ldquo;7 days in Ethiopia · history, nature &amp; cultural experiences&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-slate-800/80 bg-obsidian-900/60 p-2.5">
              <span className="font-mono text-[10px] text-cobalt-400">01 / LLM</span>
              <p className="mt-1 text-[11px] font-medium text-slate-200">Itinerary Plan</p>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-obsidian-900/60 p-2.5">
              <span className="font-mono text-[10px] text-violet-400">02 / GEO</span>
              <p className="mt-1 text-[11px] font-medium text-slate-200">Local Operators</p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-2.5">
              <span className="font-mono text-[10px] text-emerald-400">03 / LOCK</span>
              <p className="mt-1 text-[11px] font-medium text-slate-200">Timed Hold</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <MapPin className="h-3.5 w-3.5 text-cobalt-400" />
            Ethiopia Tourism Discovery
          </span>
          <span className="font-mono text-slate-500">Slot-Conflict Safe</span>
        </div>
      </div>
    );
  }

  if (project.id === 'didactic-ai') {
    return (
      <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-obsidian-950/90 p-5">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span className="font-mono text-[11px] tracking-wider text-slate-300 uppercase">
              Didactic AI · Evaluation Engine
            </span>
          </div>
          <span className="rounded-md border border-violet-400/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-400">
            RAG + Pydantic
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-obsidian-900/90 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-violet-400" />
              <div>
                <p className="text-xs font-medium text-slate-200">Course Lecture Corpus</p>
                <p className="font-mono text-[10px] text-slate-500">PDF · PPTX · DOCX Chunking</p>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400">Indexed</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-800/80 bg-obsidian-900/60 p-2.5">
              <p className="font-mono text-[10px] text-violet-400 uppercase">Rubric Synthesis</p>
              <p className="mt-1 text-xs font-medium text-slate-200">Normalized 100% Weights</p>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-obsidian-900/60 p-2.5">
              <p className="font-mono text-[10px] text-cobalt-400 uppercase">Grading Agent</p>
              <p className="mt-1 text-xs font-medium text-slate-200">Verbatim Evidence Cites</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            118 Automated Pytest Suite
          </span>
          <span className="font-mono text-slate-500">Prometheus /metrics</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-obsidian-950/90 p-5">
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-[11px] tracking-wider text-slate-300 uppercase">
            TrustNear · Business Owner Portal
          </span>
        </div>
        <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
          React + Vite
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-800 bg-obsidian-900/90 p-2.5">
            <p className="font-mono text-[10px] text-slate-500 uppercase">Surface</p>
            <p className="mt-1 text-xs font-medium text-slate-200">Owner Web</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-obsidian-900/90 p-2.5">
            <p className="font-mono text-[10px] text-slate-500 uppercase">Claims</p>
            <p className="mt-1 text-xs font-medium text-slate-200">Doc Verify</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-obsidian-900/90 p-2.5">
            <p className="font-mono text-[10px] text-slate-500 uppercase">Visibility</p>
            <p className="mt-1 text-xs font-medium text-slate-200">Promotions</p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800/80 bg-obsidian-900/60 px-3.5 py-2.5">
          <p className="font-mono text-[10px] text-emerald-400 uppercase">My Module</p>
          <p className="mt-1 text-xs text-slate-300">
            Analytics tracking, business profile management, review responses &amp; promotion setup.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span className="font-mono">25 Domain Use Cases · PostGIS</span>
        <span className="font-mono text-slate-500">Group System</span>
      </div>
    </div>
  );
}

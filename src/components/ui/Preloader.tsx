import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { siteConfig } from '../../config/site';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setVisible(false);
      onComplete();
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const duration = 560; // Snappy, non-blocking intro transition

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 120);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian-950 px-6"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800/80 bg-obsidian-900/90 shadow-lg shadow-cobalt-500/5">
              <span className="font-display text-lg font-semibold tracking-wider text-slate-100">
                {siteConfig.initials}
              </span>
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-cobalt-400 animate-pulse" />
            </div>

            <div className="w-44 overflow-hidden rounded-full bg-slate-800/60 p-[1px]">
              <div
                className="h-1 rounded-full bg-gradient-to-r from-cobalt-400 to-violet-400 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
              <span>Initializing Workspace</span>
              <span className="text-cobalt-400">{String(progress).padStart(3, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

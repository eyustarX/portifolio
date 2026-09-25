export function HeroFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden md:justify-end md:pr-[10%]"
      aria-hidden="true"
    >
      <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
        {/* Atmospheric backdrop glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cobalt-600/20 via-violet-500/15 to-cobalt-400/20 blur-3xl" />

        {/* Outer orbital ring */}
        <div className="absolute inset-2 rounded-full border border-cobalt-400/20 animate-spin-slow">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cobalt-400 shadow-[0_0_12px_#38BDF8]" />
        </div>

        {/* Inner tilted orbital ring */}
        <div className="absolute inset-10 rounded-full border border-violet-400/25 rotate-45 animate-spin-reverse-slow">
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_10px_#A78BFA]" />
        </div>

        {/* Sculptural geometric SVG core */}
        <svg viewBox="0 0 200 200" className="relative h-44 w-44 sm:h-56 sm:w-56 opacity-90">
          <defs>
            <radialGradient id="coreGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#090D18" stopOpacity="0.95" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="64" fill="url(#coreGrad)" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1" />
          <polygon
            points="100,28 162,64 162,136 100,172 38,136 38,64"
            fill="none"
            stroke="#8B5CF6"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <polygon
            points="100,44 148,100 100,156 52,100"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.3"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    </div>
  );
}

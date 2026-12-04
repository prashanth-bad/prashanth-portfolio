export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20 lg:px-10">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      {/* Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm text-zinc-400">
              Building intelligent connected systems
            </span>
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan-400">
            Computer Science × IoT
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
            Engineering
            <br />
            <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
              intelligent
            </span>
            <br />
            systems.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            I&apos;m Prashanth, a Computer Science & IoT engineer exploring
            the intersection of IoT, AI/ML, software engineering and cloud
            technologies.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="group rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Explore Projects
              <span className="ml-2 transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#ai-lab"
              className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-center text-sm font-semibold text-white backdrop-blur transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              Enter AI Lab
            </a>
          </div>

          <div className="mt-20 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-sm text-zinc-500">
            <span>IoT</span>
            <span>AI / ML</span>
            <span>Python</span>
            <span>Cloud</span>
            <span>Cybersecurity</span>
            <span>Software Engineering</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-zinc-600 sm:flex">
        <span>SCROLL TO EXPLORE</span>
        <span className="text-lg">↓</span>
      </div>
    </section>
  );
}
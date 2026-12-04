"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { researchData, ResearchPaper } from "@/data/researchData";

export default function Research() {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);

  useEffect(() => {
    if (!selectedPaper) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPaper(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPaper]);

  return (
    <section id="research" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          03 / Research
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Applied Engineering <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">& Applied Research</span>.
        </h2>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {researchData.subheadline}
        </p>
      </div>

      {/* Research Papers Showcase */}
      <div className="mt-16 space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">
            Featured Research Papers
          </h3>
          <span className="text-xs font-mono text-cyan-400">
            {researchData.papers.length} Verified Papers
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {researchData.papers.map((paper) => (
            <article
              key={paper.id}
              className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05]"
            >
              <div>
                {/* Header Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    {paper.category}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      paper.statusType === "presented"
                        ? "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                        : "border border-cyan-400/25 bg-cyan-400/10 text-cyan-200"
                    }`}
                  >
                    {paper.status}
                  </span>
                </div>

                {/* Paper Title */}
                <h4 className="mt-6 text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300">
                  {paper.title}
                </h4>

                {/* Abstract Preview */}
                <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-zinc-400">
                  {paper.abstract}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {paper.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {paper.technologies.length > 5 && (
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-zinc-500">
                      +{paper.technologies.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedPaper(paper)}
                  className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  <span>View Full Abstract & Architecture</span>
                  <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                </button>

                {paper.slug && (
                  <Link
                    href={`/projects/${paper.slug}`}
                    className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-zinc-300 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white"
                  >
                    View Project Detail
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal View for Deep-Dive Research Details */}
      {selectedPaper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedPaper(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#080808] p-8 text-white shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                  {selectedPaper.category}
                </span>
                <h3 id="research-modal-title" className="mt-4 text-2xl font-bold sm:text-3xl">
                  {selectedPaper.title}
                </h3>
                <p className="mt-2 text-xs font-mono text-zinc-400">
                  Status: {selectedPaper.status}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPaper(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                aria-label="Close Modal"
              >
                ✕
              </button>
            </div>

            {/* Abstract */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Abstract
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {selectedPaper.abstract}
              </p>
            </div>

            {/* Architecture Summary */}
            <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                Architecture Data Flow
              </h4>
              <p className="mt-2 font-mono text-xs text-cyan-200">
                {selectedPaper.architectureSummary}
              </p>
            </div>

            {/* Key Contributions & Methodology */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Key Contributions
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedPaper.keyContributions.map((kc, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="text-cyan-400">✓</span>
                      <span>{kc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Methodology Steps
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedPaper.methodology.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="text-cyan-400 font-mono">[{idx + 1}]</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technologies */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Technologies & Tools
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedPaper.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedPaper(null)}
                className="rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-semibold text-black hover:bg-cyan-300"
              >
                Close Deep Dive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Research Focus Areas Grid */}
      <div className="mt-32">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Core Inquiry Domains
          </p>
          <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Research Focus Areas
          </h3>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {researchData.focusAreas.map((focus) => (
            <div
              key={focus.id}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05]"
            >
              <h4 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                {focus.title}
              </h4>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {focus.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-4">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Applications & Focus
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {focus.applications.map((app) => (
                    <span
                      key={app}
                      className="rounded-md border border-white/5 bg-white/[0.02] px-2 py-1 text-[11px] text-zinc-300"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Research Methodology Pipeline */}
      <div className="mt-32">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Systematic Approach
          </p>
          <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Research & Development Pipeline
          </h3>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {researchData.methodologySteps.map((step) => (
            <div
              key={step.step}
              className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
            >
              <span className="text-4xl font-extrabold text-cyan-500/20 font-mono">
                {step.step}
              </span>
              <h4 className="mt-2 text-lg font-bold text-white">
                {step.title}
              </h4>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
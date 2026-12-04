"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";

export default function ProjectDetailsSections({ project }: { project: Project }) {
  const [activeLayer, setActiveLayer] = useState(0);
  const [activeCapability, setActiveCapability] = useState(0);

  return (
    <>
      {/* Architecture & Pipeline */}
      {project.architecture && project.architecture.length > 0 && (
        <section className="mt-24">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
              System Architecture
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              How the pipeline works.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
              Select a stage below to inspect the processing responsibilities inside{" "}
              {project.title}.
            </p>
          </div>

          <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center">
            {project.architecture.map((stage, index) => {
              const isActive = activeLayer === index;
              return (
                <div key={stage.title} className="flex w-full flex-col items-center">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveLayer(index)}
                    onClick={() => setActiveLayer(index)}
                    className={`w-full rounded-3xl border p-6 text-left transition-all duration-500 ${
                      isActive
                        ? "border-cyan-400/50 bg-cyan-400/[0.06] shadow-[0_0_40px_rgba(34,211,238,0.08)]"
                        : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                          Stage {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3
                          className={`mt-2 text-xl font-semibold ${
                            isActive ? "text-cyan-300" : "text-white"
                          }`}
                        >
                          {stage.title}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-400">{stage.subtitle}</p>
                      </div>
                      <span
                        className={`text-2xl transition-transform duration-300 ${
                          isActive ? "rotate-90 text-cyan-300" : "text-zinc-600"
                        }`}
                      >
                        →
                      </span>
                    </div>

                    {isActive && (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                        {stage.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>

                  {index < project.architecture!.length - 1 && (
                    <div className="relative flex h-12 w-px items-center justify-center bg-white/15">
                      <span className="absolute -bottom-1 text-xs text-cyan-400">↓</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {project.pipelineSummary && (
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Data Flow</p>
              <p className="mt-3 font-mono text-sm leading-7 text-cyan-200">
                {project.pipelineSummary}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Key Capabilities */}
      {project.capabilities && project.capabilities.length > 0 && (
        <section className="mt-24">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
              Key Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              What the system provides.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {project.capabilities.map((cap, index) => {
              const isActive = activeCapability === index;
              return (
                <button
                  type="button"
                  key={cap.number}
                  onMouseEnter={() => setActiveCapability(index)}
                  onClick={() => setActiveCapability(index)}
                  className={`group rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-cyan-400/50 bg-cyan-400/[0.06]"
                      : "border-white/15 bg-white/[0.03] hover:border-cyan-400/30 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs tracking-[0.2em] ${
                        isActive ? "text-cyan-400" : "text-zinc-500"
                      }`}
                    >
                      {cap.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? "bg-cyan-300" : "bg-zinc-700"
                      }`}
                    />
                  </div>
                  <h3
                    className={`mt-5 text-xl font-semibold ${
                      isActive ? "text-cyan-300" : "text-white"
                    }`}
                  >
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{cap.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cap.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-zinc-300"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Challenges & Future Scope */}
      {((project.challenges && project.challenges.length > 0) ||
        (project.futureScope && project.futureScope.length > 0)) && (
        <section className="mt-24">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
              Challenges & Future Scope
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Engineering considerations.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {project.challenges?.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Challenge
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-0.5 text-[11px] text-zinc-400">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
              </div>
            ))}

            {project.futureScope?.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-cyan-400/20 bg-cyan-950/10 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-cyan-400">
                    Future Scope
                  </span>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] text-cyan-300">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Outcome */}
      {project.outcome && (
        <section className="mt-24">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-8 sm:p-12">
            <div className="flex items-center justify-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
                Project Summary
              </p>
            </div>

            <h2 className="mt-4 text-center text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {project.outcome.headline}
            </h2>

            <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center">
              {project.outcome.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-8 text-zinc-300">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-y border-white/10 py-6">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {project.outcome.pipelineSteps.map((step, index) => (
                  <div key={step} className="flex items-center gap-2 sm:gap-3">
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 sm:text-sm">
                      {step}
                    </span>
                    {index < project.outcome!.pipelineSteps.length - 1 && (
                      <span className="text-sm text-cyan-400/70">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {project.outcome.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-xs text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

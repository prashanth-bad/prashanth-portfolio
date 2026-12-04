"use client";

import { useState } from "react";
import Link from "next/link";
import { aiLabData } from "@/data/aiLabData";
import RAGChatbot from "@/components/RAGChatbot";

export default function AILab() {
  const [filter, setFilter] = useState<"All" | "Active" | "Future">("All");

  const filteredExperiments = aiLabData.experiments.filter((exp) => {
    if (filter === "Active") {
      return exp.badgeType === "completed" || exp.badgeType === "research";
    }
    if (filter === "Future") {
      return exp.badgeType === "coming-soon" || exp.badgeType === "concept";
    }
    return true;
  });

  return (
    <section id="ai-lab" className="relative mx-auto max-w-7xl px-6 py-32 lg:px-10">
      
      {/* Background visual glow */}
      <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Experimental Laboratory</span>
        </div>

        <p className="mt-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          04 / AI Lab
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Artificial Intelligence & <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">Machine Learning</span> Workspace.
        </h2>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {aiLabData.subheadline}
        </p>
      </div>

      {/* Disclaimer / System Note Banner */}
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md">
        <div className="flex items-start gap-3">
          <span className="text-cyan-400 font-mono text-sm">ℹ</span>
          <p className="text-xs leading-relaxed text-zinc-400">
            {aiLabData.disclaimer}
          </p>
        </div>
      </div>

      {/* AI Learning & Research Domains */}
      <div className="mt-20">
        <h3 className="text-2xl font-bold text-white">
          AI / ML Focus Areas
        </h3>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aiLabData.learningDomains.map((domain) => (
            <div
              key={domain.id}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <h4 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                {domain.title}
              </h4>
              <p className="mt-3 text-xs text-zinc-400 leading-relaxed">
                {domain.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {domain.keyConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-full border border-white/5 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-zinc-300"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Experiments & Future Labs Grid */}
      <div className="mt-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h3 className="text-3xl font-bold text-white sm:text-4xl">
              Research & Experimentation Showcase
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Explore active models and upcoming experimental modules.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {(["All", "Active", "Future"] as const).map((tab) => (
              <button
                type="button"
                aria-pressed={filter === tab}
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  filter === tab
                    ? "bg-cyan-400 text-black font-semibold shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {tab === "Active" ? "Active Modules" : tab === "Future" ? "Future Labs (Planned)" : "All Labs"}
              </button>
            ))}
          </div>
        </div>

        {/* Experiment Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredExperiments.map((exp) => (
            <article
              key={exp.id}
              className={`relative flex flex-col justify-between rounded-3xl border p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1 ${
                exp.badgeType === "coming-soon"
                  ? "border-cyan-500/30 bg-cyan-950/[0.1] shadow-[0_0_30px_rgba(34,211,238,0.05)]"
                  : exp.badgeType === "completed" || exp.badgeType === "research"
                  ? "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
                  : "border-white/5 bg-white/[0.015]"
              }`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-medium text-cyan-400">
                    {exp.category}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      exp.badgeType === "completed"
                        ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : exp.badgeType === "research"
                        ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                        : exp.badgeType === "coming-soon"
                        ? "border border-amber-400/40 bg-amber-400/10 text-amber-300 animate-pulse"
                        : "border border-zinc-700 bg-zinc-800/40 text-zinc-400"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>

                {/* Title */}
                <h4 className="mt-6 text-2xl font-bold text-white">
                  {exp.title}
                </h4>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {exp.description}
                </p>

                {/* Coming Soon Notice */}
                {exp.comingSoonNotice && (
                  <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-200">
                    <span className="font-semibold uppercase tracking-wider text-amber-400">Notice: </span>
                    {exp.comingSoonNotice}
                  </div>
                )}

                {/* Features */}
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-4">
                  {exp.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="mt-0.5 text-cyan-400">›</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies & Action Footer */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.slug ? (
                  <Link
                    href={`/projects/${exp.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 py-2.5 text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-400 hover:text-black"
                  >
                    <span>View Project Case Study</span>
                    <span>→</span>
                  </Link>
                ) : exp.id === "ai-chatbot-assistant" ? (
                  <a
                    href="#ai-assistant"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 py-2.5 text-xs font-semibold text-emerald-300 transition-all hover:bg-emerald-400 hover:text-black"
                  >
                    <span>Try Assistant Below</span>
                    <span>↓</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full cursor-not-allowed rounded-full border border-white/10 bg-white/[0.02] py-2.5 text-center text-xs font-medium text-zinc-500"
                  >
                    {exp.badgeType === "coming-soon" ? "Chatbot Model In Development" : "Planned Module"}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* RAG AI Assistant */}
      <div
        id="ai-assistant"
        className="mt-20 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02] px-6 py-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
              Interactive RAG Module
            </p>
            <h3 className="mt-1 text-xl font-bold text-white">
              My AI Assistant
            </h3>
          </div>
          <p className="text-xs text-zinc-400">
            Grounded in verified portfolio, education, project, and research data
          </p>
        </div>
        <div className="h-[460px]">
          <RAGChatbot />
        </div>
      </div>
    </section>
  );
}
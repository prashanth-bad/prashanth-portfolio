"use client";

import { useState } from "react";
import { aboutData } from "@/data/aboutData";

export default function About() {
  const [activeTab, setActiveTab] = useState<"All" | "Education" | "Engineering" | "Research">("All");

  const filteredTimeline = activeTab === "All"
    ? aboutData.journeyTimeline
    : aboutData.journeyTimeline.filter((item) => item.category === activeTab);

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          01 / About Me
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Building at the intersection of <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">IoT, Mechatronics</span> & Software.
        </h2>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {aboutData.subheadline}
        </p>
      </div>

      {/* Main Bio Grid */}
      <div className="mt-16 grid gap-8 lg:grid-cols-12">
        
        {/* Left Column: Bio Card */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition duration-500 hover:border-cyan-400/30">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Engineering Background
            </div>

            <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
              {aboutData.headline}
            </h3>

            <div className="mt-6 space-y-4 text-zinc-300 leading-relaxed">
              {aboutData.introduction.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Education Quick Summary */}
          <div id="education" className="mt-8 border-t border-white/10 pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Education
            </h4>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {aboutData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                        {edu.status}
                      </span>
                      <span className="font-mono text-xs text-zinc-400">
                        CGPA: <strong className="text-white">{edu.cgpa}</strong>
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-white">
                      {edu.degree}
                    </p>
                    <p className="mt-1 text-xs font-medium text-cyan-200/80">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-zinc-400">
                      {"period" in edu && edu.period ? `${edu.period}` : ""}
                      {"graduation" in edu && edu.graduation ? ` • ${edu.graduation}` : ""}
                      {"completionYear" in edu && edu.completionYear
                        ? `Completed ${edu.completionYear}`
                        : ""}
                    </p>
                  </div>

                  <p className="mt-3 border-t border-white/5 pt-2.5 text-xs leading-relaxed text-zinc-400">
                    <span className="text-zinc-500">Focus:</span> {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Career Focus & Specializations */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white">
              Career & Technical Interests
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Areas where I apply my hardware-software engineering focus:
            </p>

            <div className="mt-6 space-y-4">
              {aboutData.careerInterests.map((interest, idx) => (
                <div key={idx} className="group rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05]">
                  <h4 className="text-base font-semibold text-white transition-colors group-hover:text-cyan-300">
                    {interest.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-400 leading-normal">
                    {interest.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Mindset Pillars */}
      <div className="mt-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Engineering Mindset
          </p>
          <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Core Principles Driving My Work
          </h3>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.mindset.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05]"
            >
              <span className="inline-block rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-xs font-mono text-cyan-300">
                {item.tag}
              </span>
              <h4 className="mt-4 text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                {item.title}
              </h4>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Learning Journey Timeline */}
      <div className="mt-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Learning Journey
            </p>
            <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Technical Evolution & Milestones
            </h3>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {(["All", "Education", "Engineering", "Research"] as const).map((tab) => (
              <button
                type="button"
                key={tab}
                aria-pressed={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === tab
                    ? "bg-cyan-400 text-black font-semibold shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Items */}
        <div className="relative mt-12 space-y-8 before:absolute before:left-4 before:top-3 before:h-[calc(100%-24px)] before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-cyan-500/30 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
          {filteredTimeline.map((item, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col gap-6 md:flex-row ${
                idx % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Center Node Dot */}
              <div className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-cyan-400 bg-[#050505] shadow-[0_0_10px_rgba(34,211,238,0.5)] md:left-1/2" />

              {/* Card Container */}
              <div className="ml-10 md:ml-0 md:w-1/2 md:px-8">
                <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                      {item.period}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-zinc-400">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-zinc-400">
                    {item.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-zinc-400">
                        <span className="mt-1 text-cyan-400">›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categorized Skills Highlight */}
      <div id="skills" className="mt-32">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Technical Arsenal
          </p>
          <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Skills & Tooling Matrix
          </h3>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {aboutData.skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition duration-300 hover:border-cyan-400/30"
            >
              <h4 className="text-lg font-bold text-white">
                {cat.title}
              </h4>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-all hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}